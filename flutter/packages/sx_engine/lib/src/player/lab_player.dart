import 'dart:async';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_hub.dart';
import '../dmx/dmx_output.dart';
import '../dmx/efk_dmx.dart';
import '../dmx/nova.dart';
import '../ps_compat.dart';
import '../server/engine.dart';
import '../show/show_env.dart';
import '../tools/drop_control.dart';
import '../tools/preset_player.dart';
import 'effects.dart';
import 'gig_safety_control.dart';
import 'player_commands.dart';
import 'player_files.dart' show PlayerError;
import 'player_links.dart';
import 'player_show.dart';
import 'sx_player.dart';
import 'sx_show.dart';
import 'sx_show_master.dart';

/// A title ShowXpress's remote control can press.
final titleRx = RegExp(r'^[^"|\r\n]{1,80}$');

/// A button on one of the player's own pages.
final extraButtonRx = RegExp(r'^x\d{1,3}_b\d{1,3}$', caseSensitive: false);
final _liveButtonRx = RegExp(r'^page\d+_button\d+$', caseSensitive: false);
final _fileRx = RegExp(r'^[^\\/:*?"<>|\x00-\x1f]{1,120}\.(scex|gpj)$', caseSensitive: false);

const _pendingLabel = 'what the SX Player was playing';

/// One thing the SX Player screen should tell the user about: the interface
/// was unplugged or is back, the player restarted itself, or it handed over
/// to ShowXpress. [n] counts up so the screen shows each one once.
class PlayEvent {
  PlayEvent(this.n, this.kind, this.text, this.at);

  final int n;

  /// lost, back, restart, gone, handoff, or soon (a set handover is under a minute away).
  final String kind;
  final String text;

  /// When, as `(Get-Date).ToString('o')` wrote it.
  final String at;

  Json toJson() => {'n': n, 'kind': kind, 'text': text, 'at': at};
}

/// `DateTime.ToString("o")` for a local time: 7 decimals and the offset.
String roundTripDate(DateTime t) {
  String two(int v) => v.toString().padLeft(2, '0');
  final o = t.timeZoneOffset;
  final sign = o.isNegative ? '-' : '+';
  final frac = (t.millisecond * 10000 + t.microsecond * 10).toString().padLeft(7, '0');
  return '${t.year.toString().padLeft(4, '0')}-${two(t.month)}-${two(t.day)}T${two(t.hour)}:${two(t.minute)}:${two(t.second)}.$frac'
      '$sign${two(o.inHours.abs())}:${two(o.inMinutes.abs() % 60)}';
}

/// "8:30 PM", as the screen shows times.
String clockText(DateTime t) => '${t.hour % 12 == 0 ? 12 : t.hour % 12}:${t.minute.toString().padLeft(2, '0')} ${t.hour < 12 ? 'AM' : 'PM'}';

/// A button the player can be asked to play: one from `-List`, or one on
/// the player's own pages.
class LabButton {
  LabButton(this.sec, this.title, this.path, this.kind);

  factory LabButton.fromList(Json b) => LabButton('${b['sec']}', '${b['title']}', '${b['path']}', '${b['kind']}');

  final String sec, title, path;

  /// scex, gpj or missing.
  final String kind;
}

/// The SX Player as the engine runs it: start and stop, the watchdog that
/// restarts it and hands over to ShowXpress, the events the screen shows,
/// and the buttons on the player's own pages.
///
/// Port of the SX PLAYER block of `df_aim_gui.ps1` (`Start-Player`,
/// `Stop-Player`, `Invoke-Handoff`, `Step-PlayerWatch`, `Sync-PlayerExtras`
/// and friends). The keep-alive (`Step-PlayerKeep`) is gone: the player
/// lives on the engine's own process and needs none.
class LabPlayer implements PlayerControl, LabPlayerHooks {
  LabPlayer(this.e) {
    e.dmx.playerOn = () => running;
    e.dmx.stopPlayer = stop;
  }

  final Engine e;

  SxPlayer? _player;

  /// The player while it is meant to run, even if it has just stopped by itself.
  SxPlayer? get player => _player;
  String _root = '';

  /// The show the running player opened.
  String get activeShowRoot => _root;
  Map<String, Object?>? _snap;
  final _tries = <DateTime>[];
  Timer? _watch;
  PlayEvent? event;
  int _evN = 0;

  /// When the player hands over to ShowXpress by itself, for a warm-up hour
  /// or a formalities segment, or null. Set from the screen ([handOverAt]),
  /// gone after any handover, a new start or Stop.
  DateTime? get handAt => _handAt;
  DateTime? _handAt;
  var _warned = false;

  /// Hands over to ShowXpress at [at], or never when null.
  void handOverAt(DateTime? at) {
    _handAt = at;
    _warned = false;
  }

  /// The .sxshow the player plays from, and what it holds, or null when it
  /// plays the show's own files (Settings > Show file).
  String? _sxPath;
  SxShow? _sxShow;
  var _sxCheckedAt = DateTime(0);

  /// The master show file's time and size when the player last read it.
  String? _sxMasterStamp;

  /// What ShowXpress was playing just before it closed for the player.
  ({DateTime at, List<String> titles})? _carry;

  /// Button section (any case) to button, from the last `-List`.
  var labMap = psMap<LabButton>();

  /// The buttons on the player's own pages, and what was last sent for each.
  var _labX = psMap<LabButton>();
  var _labXSent = <String, ExtraButton>{};

  /// True when the engine runs on fake DMX, which is the old app's test mode.
  bool get test => e.dmx.spec is FakeDmxSpec;

  /// True when ShowXpress is running and conflicts with this player's DMX
  /// output (always in ShowXpress mode, or in Studio mode when using Chauvet's
  /// USB interface).
  bool get _sxConflict => e.sx.running && (!e.workspace.studio || efkPart(e.dmx.spec) != null);

  @override
  bool get running => _player?.running ?? false;

  int _os2lPort = 0;

  /// The OS2L port the running player is listening on, or 0 when stopped/off.
  int get os2lPort => running ? _os2lPort : 0;

  /// Non-empty when the running player fell back from a missing network adapter.
  String get dmxWarning => running ? (_player?.dmxWarning ?? '') : '';

  @override
  PlayerStatus? get status {
    final s = _player?.status;
    return s == null ? null : PlayerStatus(s);
  }

  Map<String, Object?>? get statusJson => _player?.status;

  @override
  bool titleOn(String title) => send(TitleOnCommand(title));

  @override
  bool titleOff(String title) => send(TitleOffCommand(title));

  @override
  bool setBpm(double bpm) => send(BpmCommand(bpm));

  @override
  bool sync() => send(const SyncCommand());

  @override
  bool tap() => send(const TapCommand());

  @override
  bool effects(List<FxSlot> slots, [FxRig? rig]) => send(EffectsCommand(slots, rig));

  /// `Send-Player`.
  @override
  bool send(PlayerCommand c) => _player?.send(c) ?? false;

  void _setEvent(String kind, String text) => event = PlayEvent(++_evN, kind, text, roundTripDate(DateTime.now()));

  /// Port of `Start-Player`. Answers `{ok, iface, out, error}`. The old one
  /// refused on a Mac ("the Mac part comes in a later stage"). This one plays
  /// there too.
  Future<Json> start(String root) async {
    await stop();
    final spec = e.dmx.spec;
    final fake = spec is FakeDmxSpec;
    String legacyRoot() {
      try {
        return e.workspace.legacyRoot();
      } on ToolError {
        return '';
      }
    }

    final dev = fake
        ? const PlayerDevices()
        : e.workspace.studio
        ? PlayerDevices.readForWorkspace(e.workspace.preferences, legacyRoot: legacyRoot())
        : PlayerDevices.read(root);
    // the test copy listens on 47350 and doesn't announce itself, so it never meets the real VirtualDJ
    // Settings > Show file: play from the .sxshow, made again first when a ShowXpress file changed
    String? sxPath;
    _sxShow = null;
    _sxMasterStamp = null;
    if (e.workspace.studio || readPlayFromShowFile(e.settingsFolder)) {
      try {
        final (to, show) = _showFileFor(root);
        sxPath = to;
        _sxShow = show;
      } on PlayerError catch (err) {
        return {'ok': false, 'error': err.message, 'out': ''};
      } on FileSystemException catch (err) {
        return {'ok': false, 'error': 'Could not make the show file: ${err.message}', 'out': ''};
      }
    }
    _sxPath = sxPath;
    _sxCheckedAt = DateTime.now();
    final config = PlayerConfig(
      show: root,
      dmx: spec,
      midi: !fake,
      midiIn: dev.midiIn,
      midiOut: dev.midiOut,
      os2lPort: fake ? 47350 : dev.os2lPort,
      announce: !fake,
      sxShow: sxPath,
      artNetOriginRelay: e.dmx.artNetOrigins.relay,
      // an SX Studio project plays to the 3D View when no interface is plugged in
      withoutDmx: e.workspace.studio,
    );
    String why = '';
    for (var attempt = 0; attempt < 3; attempt++) {
      // right after ShowXpress closes the interface can take a moment to be free
      if (attempt > 0) await Future<void>.delayed(const Duration(milliseconds: 1500));
      try {
        final pl = await SxPlayer.start(config);
        _player = pl;
        _os2lPort = config.os2lPort;
        _root = root;
        _snap = null;
        _seen = null;
        // what the watchdog carries over after a crash: only a status that
        // shows every command sent, so one sent just before a restart's
        // re-presses can't make it forget what was playing
        pl.onStatus((s) {
          if (pl.caughtUp) _snap = s;
        });
        _watch ??= Timer.periodic(const Duration(seconds: 1), (_) => unawaited(watch()));
        _labXSent = {};
        syncExtras();
        e.find<PlayerEffectsLink>()?.playerStarted();
        final mini = e.find<PlayerMiniEffectsLink>();
        pl.onMiniEffect = mini?.miniEdit;
        mini?.playerStarted();
        e.find<PresetPlayer>()?.playerStarted();
        e.find<DropControl>()?.playerStarted(root);
        e.find<PlayerCuesLink>()?.playerStarted();
        e.find<GigSafetyControl>()?.playerStarted();
        if (pl.dmxWarning.isNotEmpty) _setEvent('warn', pl.dmxWarning);
        return {
          'ok': true,
          'iface': pl.iface,
          if (pl.iface == noDmxName) 'noDmx': true,
          if (pl.dmxWarning.isNotEmpty) 'warning': pl.dmxWarning,
          'out': '',
          'error': '',
        };
      } on DmxError catch (err) {
        why = err.message;
        if (why != dmxNotFound && !isRetryableDmxOpenError(err)) break;
      }
    }
    return {'ok': false, 'error': why, 'out': ''};
  }

  /// Port of `Stop-Player`.
  Future<void> stop() async {
    final pl = _player;
    _player = null;
    _os2lPort = 0;
    _watch?.cancel();
    _watch = null;
    if (pl != null) await pl.stop();
  }

  /// Stops the player and lets ShowXpress carry on with what was playing.
  /// The Auto Show goes back to ShowXpress by itself. Port of `Invoke-Handoff`.
  ///
  /// [last] is what was playing when the player is already gone: the status
  /// it sent last.
  Future<Json> handoff({required bool launch, required String why, Map<String, Object?>? last}) async {
    if (e.workspace.studio) {
      handOverAt(null);
      await stop();
      _setEvent('gone', 'The SX Player stopped.');
      return {'ok': true};
    }
    handOverAt(null);
    final titles = <String>[];
    final st = _player?.status ?? last;
    if (st != null) {
      for (final o in (st['on'] as List?) ?? const []) {
        final slot = '${(o as Map)['slot']}';
        var b = labMap[slot];
        if (b == null) {
          // a copy on one of the player's own pages: ShowXpress plays the show's button with the same title, if there is one
          final x = _labX[slot];
          if (x != null && labMap.values.any((m) => psEq(m.title, x.title))) b = x;
        }
        if (b != null && titleRx.hasMatch(b.title) && !titles.any((t) => psEq(t, b!.title))) titles.add(b.title);
      }
    }
    final auto = e.find<PlayerAutoShowLink>();
    final wasAuto = (auto?.running ?? false) && auto!.onPlayer;
    await stop();
    if (wasAuto) {
      await auto.restart();
    } else if (titles.isNotEmpty) {
      e.find<PlayerShowXpressLink>()?.setPendingPress(titles, _pendingLabel);
    }
    final sx = launch ? await e.sx.launch() : const ToolResult(ok: true);
    _setEvent('handoff', why);
    return {'ok': sx.ok, 'error': sx.error, 'out': sx.out, 'titles': titles, 'auto': wasAuto, 'test': test};
  }

  bool _watching = false;

  /// Once a second while the player is meant to run. Port of `Step-PlayerWatch`.
  Future<void> watch() async {
    if (_watching) return;
    _watching = true;
    try {
      await _watchOnce();
    } finally {
      _watching = false;
    }
  }

  Future<void> _watchOnce() async {
    if (running) {
      // ShowXpress opened while the player plays: both would fight over the interface - hand over to it
      if (_sxConflict) {
        await handoff(launch: false, why: 'ShowXpress was opened, so the SX Player stopped and handed over to it.');
        return;
      }
      if (_handAt case final at?) {
        final left = at.difference(DateTime.now());
        if (left <= Duration.zero) {
          final r = await handoff(launch: true, why: 'Handed over to ShowXpress at ${clockText(at)}, as set.');
          if (r['ok'] != true) {
            _setEvent(
              'gone',
              'It was time to hand over, but ShowXpress did not open, so the lights are dark. Open ShowXpress, or start the SX Player again. ${r['error']}'
                  .trim(),
            );
          }
          return;
        }
        if (!_warned && left <= const Duration(minutes: 1)) {
          _warned = true;
          _setEvent('soon', 'Handing over to ShowXpress at ${clockText(at)}, in under a minute.');
        }
      }
      _followShowFile();
      final s = _player?.status;
      if (s != null) {
        final o = _seen;
        if (s['iface'] == 'lost' && (o == null || o['iface'] != 'lost')) {
          _setEvent('lost', 'The DMX interface was unplugged. Plug it back in - the player carries on by itself.');
        }
        if (o != null && psInt(s['reconn']) > psInt(o['reconn'])) {
          _setEvent(
            'back',
            o['iface'] == 'none'
                ? 'The DMX interface is plugged in. The lights play the show now too.'
                : 'The DMX interface is back - the lights are playing again.',
          );
        }
        _seen = s;
      }
      return;
    }
    if (_player == null) return; // stopped on purpose
    // the player stopped by itself: start it again and put back what was playing
    _player = null;
    final snap = _snap;
    final now = DateTime.now();
    _tries.removeWhere((t) => now.difference(t).inSeconds >= 60);
    if (_sxConflict || e.dmx.liveOn || _root.isEmpty) {
      _watch?.cancel();
      _watch = null;
      _setEvent(
        'gone',
        e.workspace.studio
            ? 'The SX Player stopped and could not be started again. Start it again.'
            : 'The SX Player stopped and could not be started again. Start it again, or hand over to ShowXpress.',
      );
      return;
    }
    if (_tries.length >= 3) {
      await _safetyHandoff(snap, '');
      return;
    }
    _tries.add(now);
    final r = await start(_root);
    if (r['ok'] != true) {
      await _safetyHandoff(snap, '${r['error']}');
      return;
    }
    // a player that stops again before it says anything still hands over what was playing
    _snap ??= snap;
    if (snap != null) {
      final fd = (snap['fd'] as List?) ?? const [];
      for (var f = 0; f < 16 && f < fd.length; f++) {
        send(FaderCommand(f, _round((fd[f] as num).toDouble(), 4)));
      }
      final bpm = snap['bpm'];
      if (snap['src'] != 'VirtualDJ' && bpm is num && bpm != 0) send(BpmCommand(_round(bpm.toDouble(), 2)));
      final auto = e.find<PlayerAutoShowLink>();
      if (!((auto?.running ?? false) && auto!.onPlayer)) {
        for (final o in (snap['on'] as List?) ?? const []) {
          final slot = '${(o as Map)['slot']}';
          if (_liveButtonRx.hasMatch(slot) || (extraButtonRx.hasMatch(slot) && _labX.containsKey(slot))) send(SetOnCommand(slot));
        }
      }
      if (snap['bo'] == true) send(const BlackoutCommand(true));
    }
    _setEvent('restart', 'The SX Player stopped by itself and was started again - the lights were dark for a few seconds.');
  }

  /// Playing from the .sxshow: every 2 seconds, when a ShowXpress file
  /// changed (a scene saved in the Scene Editor, say), makes it again and
  /// hands it to the player, so the next press plays the new version, as it
  /// does when playing from the show's own files.
  ///
  /// With the master show file in the show folder (phase C) it follows that
  /// file instead: a save in SX Studio writes it straight after, and a
  /// change made in ShowXpress isn't played until it is kept. Taken out or
  /// put in while playing, the player moves to the other one.
  void _followShowFile() {
    final path = _sxPath, show = _sxShow;
    if (path == null || show == null) return;
    final now = DateTime.now();
    if (now.difference(_sxCheckedAt) < const Duration(seconds: 2)) return;
    _sxCheckedAt = now;
    final env = ShowEnv(_root);
    try {
      final masterPath = sxMasterPath(_root);
      final masterStamp = _stampOf(masterPath);
      if (masterStamp != null || path == masterPath) {
        if (path == masterPath && masterStamp == _sxMasterStamp) return;
        final (to, s) = _showFileFor(_root);
        _sxPath = to;
        _sxShow = s;
        send(ShowFileCommand(s));
        return;
      }
      if (!sxShowStale(show, env, settings: e.workspace.preferences)) return;
      final s = importSxShow(env, settings: e.workspace.preferences)..write(path);
      _sxShow = s;
      send(ShowFileCommand(s));
    } on Exception {
      // carries on with the one it has, and tries again in 2 seconds
    }
  }

  /// The show file to play for the show at [root], and what it holds: the
  /// master in the show folder when there is one (made again from the
  /// ShowXpress files only when it can't be read), else the one in the
  /// settings folder, made again first when a ShowXpress file changed.
  (String, SxShow) _showFileFor(String root) {
    final env = ShowEnv(root);
    if (e.workspace.studio) {
      final path = env.path('.player.sxshow');
      _sxMasterStamp = null;
      return (path, ensureSxShow(env, path, settings: e.workspace.preferences));
    }
    final master = sxMasterPath(root);
    if (File(master).existsSync()) {
      SxShow? s;
      try {
        s = readSxMaster(env);
      } on FormatException {
        s = null;
      } on FileSystemException {
        s = null;
      }
      s ??= importSxShow(env, settings: e.settingsFolder)..write(master);
      _sxMasterStamp = _stampOf(master);
      return (master, s);
    }
    _sxMasterStamp = null;
    final path = sxShowPath(root, dir: e.settingsFolder);
    return (path, ensureSxShow(env, path, settings: e.settingsFolder));
  }

  static String? _stampOf(String path) {
    final f = File(path);
    if (!f.existsSync()) return null;
    final s = f.statSync();
    return '${s.modified.millisecondsSinceEpoch}:${s.size}';
  }

  /// The player stopped and won't start again: open ShowXpress so the room
  /// doesn't stay dark, and let it carry on with [last]'s buttons. Only when
  /// ShowXpress can't open either is the user left to act. [why] is the
  /// last start's error, if it had one.
  Future<void> _safetyHandoff(Map<String, Object?>? last, String why) async {
    final r = await handoff(
      launch: true,
      last: last,
      why: 'The SX Player stopped and could not be started again, so SX Studio opened ShowXpress to carry on. The lights are dark until it starts.',
    );
    if (r['ok'] == true) return;
    final err = '${r['error']}'.isEmpty ? why : '${r['error']}';
    _setEvent('gone', 'The SX Player stopped and could not be started again, and ShowXpress did not open. Open it yourself.${err.isEmpty ? '' : ' $err'}');
  }

  /// The status the watchdog saw last (`$script:playSnap` as the watchdog uses it).
  Map<String, Object?>? _seen;

  /// Before ShowXpress closes for the player: remember what it is playing,
  /// so the player carries on with it. Answers the titles.
  Future<List<String>> snap() async {
    _carry = null;
    final auto = e.find<PlayerAutoShowLink>();
    final remote = e.find<PlayerShowXpressLink>();
    if (!e.workspace.studio && e.sx.running && !(auto?.running ?? false) && remote != null) {
      final pressed = await remote.pressed();
      if (pressed != null) {
        final titles = <String>[];
        for (final b in pressed) {
          if (RegExp(r'^\s*setup\s*$', caseSensitive: false).hasMatch(b.page) || !titleRx.hasMatch(b.title)) continue;
          if (!titles.contains(b.title)) titles.add(b.title);
        }
        _carry = (at: DateTime.now(), titles: titles);
      }
    }
    return _carry?.titles ?? const [];
  }

  /// Port of `/api/lab/start`.
  Future<Json> startFromScreen({required bool stopNova}) async {
    handOverAt(null);
    if (_sxConflict) {
      return {
        'ok': false,
        'sxopen': true,
        'error': 'ShowXpress is open - it has to be closed while the SX Player plays (only one program can use the DMX interface).',
        'out': '',
      };
    }
    if (e.dmx.liveOn) return {'ok': false, 'error': 'Aim live or the colour preview is using the DMX interface. Finish that first.', 'out': ''};
    final Json j;
    try {
      j = playerList(e.show());
    } on ToolError catch (err) {
      return {'ok': false, 'error': err.message.isNotEmpty ? err.message : 'Could not read the show.', 'out': ''};
    }
    labMap = psMap<LabButton>();
    for (final pg in j['pages']! as List) {
      for (final b in (pg as Map)['buttons'] as List) {
        final lb = LabButton.fromList((b as Map).cast<String, Object?>());
        labMap[lb.sec] = lb;
      }
    }
    final windows = Platform.isWindows;
    if (stopNova && windows) {
      await pauseNova();
    }
    final s = await start('${j['show']}');
    if (s['ok'] != true && windows && '${s['error']}'.toLowerCase().contains('was not found') && await novaRunning()) {
      s['nova'] = true;
      s['error'] =
          'The NovaStar LED-screen software (NovaLCT) is holding the DMX interface. Its USB scanner can be paused while the player runs - NovaLCT starts it again by itself.';
    }
    s['test'] = test;
    final ok = s['ok'] == true;
    // an Auto Show waiting for ShowXpress carries on on the player (same look)
    final auto = e.find<PlayerAutoShowLink>();
    if (ok && (auto?.running ?? false) && !auto!.onPlayer) {
      await auto.restart();
      s['auto'] = true;
    }
    // carry on with what ShowXpress was playing (snapshot from /api/lab/snap, taken just before it closed)
    final carried = <String>[];
    final carry = _carry;
    if (ok && s['auto'] != true && carry != null && DateTime.now().difference(carry.at).inSeconds < 300) {
      for (final t in carry.titles) {
        if (send(TitleOnCommand(t))) carried.add(t);
      }
    }
    s['carried'] = carried;
    if (ok) {
      s['list'] = j; // the window redraws its buttons from this: edits saved in ShowXpress show up on every start
      _carry = null;
      e.find<PlayerShowXpressLink>()?.clearPendingPress(_pendingLabel);
    }
    return s;
  }

  /// A button from the screen: a live.ini one, or one on the player's own pages.
  LabButton? labButton(String sec) => labMap[sec] ?? (extraButtonRx.hasMatch(sec) ? _labX[sec] : null);

  /// Is [b] something the player can be asked to play?
  bool isPlayable(LabButton? b) => b != null && (_liveButtonRx.hasMatch(b.sec) || extraButtonRx.hasMatch(b.sec));

  /// Port of `Sync-PlayerExtras`: the buttons on the player's own pages go to
  /// the player, only the ones that changed, so a playing button isn't
  /// restarted when the layout is saved.
  @override
  void syncExtras() {
    if (!running) return;
    final want = <String, ExtraButton>{};
    final map = psMap<LabButton>();
    for (final c in e.find<PlayerLayoutSource>()?.customPages ?? const <PlayerPageSpec>[]) {
      final g = 1000 + (int.tryParse(c.id.substring(1)) ?? 0);
      for (final b in c.buttons) {
        final path = _playerFilePath(_root, b.file);
        want[b.id] = ExtraButton(
          sec: b.id,
          group: g,
          swap: c.swap,
          fader: b.fader,
          bpm: b.bpm,
          flash: b.flash,
          beats: _round(b.beats, 4),
          path: path,
          title: b.title,
        );
        map[b.id] = LabButton(b.id, b.title, path, path.isEmpty ? 'missing' : (path.toLowerCase().endsWith('.gpj') ? 'gpj' : 'scex'));
      }
    }
    for (final k in _labXSent.keys.toList()) {
      if (!want.containsKey(k)) {
        send(RemoveButtonCommand(k));
        _labXSent.remove(k);
      }
    }
    for (final MapEntry(:key, :value) in want.entries) {
      if (_labXSent[key] != value && send(AddButtonCommand(value))) _labXSent[key] = value;
    }
    _labX = map;
  }
}

/// `Get-PlayerFilePath`: a file of the show a button on the player's own
/// pages can play, as a full path, or '' when it isn't there.
String _playerFilePath(String root, String file) {
  if (root.isEmpty || !_fileRx.hasMatch(file)) return '';
  final c = file.toLowerCase().endsWith('.gpj') ? ['$root/Editor/Generator/projects/$file', '$root/scenes/$file'] : ['$root/scenes/$file'];
  for (final f in c) {
    if (File(f).existsSync()) return p.normalize(File(f).absolute.path);
  }
  return '';
}

/// What `ToString('0.####')` and back does to a number.
double _round(double v, int digits) => double.parse(v.toStringAsFixed(digits));
