import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/foundation.dart' show mapEquals;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../page_store.dart';
import '../../sx_control.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../cues/cues_screen.dart' show NightRail;
import '../cues/hotkeys.dart';
import '../drop/drop_card.dart';
import '../rig/control_help.dart';
import '../viz/live_viz_dock.dart';
import 'busking_strip.dart';
import 'hand_later.dart';
import 'lab_board.dart';
import 'lab_dialogs.dart';
import 'lab_grid.dart';
import 'lab_live.dart';
import 'player_help.dart';

/// Debug only: a board and status the screen draws instead of asking the
/// engine, for looking at the screen before the player routes exist. See
/// `lab_fixture_main.dart`. The tab never passes one.
class LabFixture {
  const LabFixture({required this.board, this.layout = const PlayerLayout(), this.status = const LabStatus(running: false)});

  final LabBoard board;
  final PlayerLayout layout;
  final LabStatus status;
}

/// SX Player: plays the show without ShowXpress. A live board of the show's
/// pages and the player's own, speed faders, tempo, blackout, start, stop
/// and hand-over to ShowXpress. Ports the old page's Lab section.
class LabScreen extends StatefulWidget {
  const LabScreen(BuildContext _, {super.key, this.fixture});

  final LabFixture? fixture;

  @override
  State<LabScreen> createState() => _LabScreenState();
}

/// A tap the screen already shows before the engine confirms it.
///
/// It goes when a status agrees. When the engine disagrees, the second
/// status polled after the command was answered wins: the player rewrites
/// its status file five times a second, so the first one can be older than
/// the command.
class _Pending {
  _Pending(this.on);

  final bool on;

  /// The last poll started when the command was answered, or null before.
  int? ackPoll;

  /// Statuses seen from polls started after that.
  var seen = 0;

  /// Whether this status settles it: agrees, or is the second one after the answer.
  bool settledBy(bool actual, int poll) {
    if (actual == on) return true;
    if (ackPoll case final a? when poll > a) seen++;
    return seen >= 2;
  }
}

class _LabScreenState extends State<LabScreen> {
  late final AppState _app = AppScope.read(context);
  SxClient get _client => _app.client;

  LabBoard? _board;
  var _boardError = '';
  var _loaded = false;
  var _lay = const PlayerLayout();

  var _running = false;
  LabPlayerStatus? _st;

  /// Bumped on start, stop and hand-over, so a poll sent before doesn't undo them (LBgen).
  var _gen = 0;

  /// The last event shown, null until the first poll has seen one (LBev).
  int? _ev;
  var _evSeen = false;

  /// The message under the controls (LBerr).
  Note? _err;
  var _lastPlayErr = '';
  var _reopen = false;

  /// When the engine hands over to ShowXpress by itself, '' when it won't.
  var _handAt = '';

  /// A phone or tablet runs this screen (the old PH, from `/api/settings`).
  /// ShowXpress is the laptop's, so the phone doesn't offer to reopen it.
  var _phone = false;
  var _test = false;
  var _arranging = false;
  var _editingPhone = false;
  PlayerGrid? _gridDraft;
  final _gridUndo = <PlayerGrid>[], _gridRedo = <PlayerGrid>[];
  final _gridCanvasKey = GlobalKey();
  static const _dockPreference = 'sxh_live_show_3d';
  PageStore? _pageStore;
  var _show3d = false;
  var _dockPreferenceChanged = false;
  String? _busy;

  Timer? _poll;
  var _visible = false;

  /// Counts polls, so a tap can tell which statuses came after its answer.
  var _pollSeq = 0;

  final _live = LabLive();
  final _bpmInput = TextEditingController();
  final _bpmFocus = FocusNode();
  final _pending = <String, _Pending>{};
  _Pending? _boPending;
  final _fdTouched = <int, DateTime>{};
  final _fdWant = <int, int>{};
  final _fdTimer = <int, Timer>{};
  GigSafetySnapshot _safety = const GigSafetySnapshot();
  final _pendingSafety = <String>{};
  final _grpDimTimer = <String, Timer>{};
  final _grpDimTouched = <String, DateTime>{};

  @override
  void initState() {
    super.initState();
    unawaited(_loadDockPreference());
    HardwareKeyboard.instance.addHandler(_onKey);
    final f = widget.fixture;
    if (f != null) {
      _board = f.board;
      _lay = f.layout;
      _running = f.status.running;
      _st = f.status.status;
      _loaded = true;
      WidgetsBinding.instance.addPostFrameCallback((_) => _draw());
      return;
    }
    _made = _app.madeScenes.length;
    _app.addListener(_onApp);
    _onApp();
  }

  Future<void> _loadDockPreference() async {
    final PageStore store;
    try {
      store = await openPageStore();
    } on Exception {
      return;
    }
    if (!mounted) return;
    _pageStore = store;
    if (_dockPreferenceChanged) {
      store.set(_dockPreference, _show3d ? '1' : '0');
    } else if (store.get(_dockPreference) == '1') {
      setState(() => _show3d = true);
    }
  }

  void _toggleDock() {
    setState(() => _show3d = !_show3d);
    _dockPreferenceChanged = true;
    _pageStore?.set(_dockPreference, _show3d ? '1' : '0');
  }

  @override
  void dispose() {
    _poll?.cancel();
    for (final t in _fdTimer.values) {
      t.cancel();
    }
    for (final t in _grpDimTimer.values) {
      t.cancel();
    }
    HardwareKeyboard.instance.removeHandler(_onKey);
    _app.removeListener(_onApp);
    _live.dispose();
    _bpmInput.dispose();
    _bpmFocus.dispose();
    super.dispose();
  }

  /// Polls only while the tab is on show. Showing it again loads the board
  /// the first time and polls straight away after that.
  void _onApp() {
    _takeMade();
    final v = _app.tab == 'lab';
    if (v == _visible) return;
    _visible = v;
    if (!v) {
      _poll?.cancel();
      _poll = null;
    } else if (_board == null && !_loaded) {
      _load();
    } else {
      unawaited(_loadSafety());
      unawaited(_refreshBoard());
      _pollNow();
    }
  }

  /// Coming back to the tab picks up buttons added or renamed in the show
  /// meanwhile, without the Loading screen. Only while stopped and not
  /// editing the layout: a running player keeps the board it started with.
  Future<void> _refreshBoard() async {
    if (_running || _arranging || widget.fixture != null) return;
    try {
      final next = await _client.lab();
      if (!mounted || _running || _arranging) return;
      setState(() {
        _board = next;
        _boardError = '';
      });
    } on ApiException {
      // Keep the board on screen; Reload the show says what is wrong.
    }
  }

  /// How many looks the Looks tab had made when the board last took them.
  var _made = 0;

  /// A look made on the Looks tab is a scene file the player's own pages can
  /// use now (old `LB.files.push`).
  void _takeMade() {
    final made = _app.madeScenes;
    if (made.length == _made) return;
    final add = made.sublist(_made);
    _made = made.length;
    final b = _board;
    if (b == null) return;
    setState(() => _board = LabBoard(show: b.show, pages: b.pages, faders: b.faders, files: [...b.files, ...add]));
  }

  static Note _plain(String t) => (text: t, tone: Tone.dim);
  static Note _amber(String t) => (text: t, tone: Tone.amber);

  // ---- loading and polling

  /// Reads the board, the layout and the status (loadLab).
  Future<void> _load() async {
    setState(() => _loaded = false);
    try {
      _board = await _client.lab();
      _boardError = '';
    } on ApiException catch (e) {
      _board = null;
      _boardError = e.message;
    }
    try {
      final info = await _client.settings();
      _lay = info.settings.playerLayout;
      _phone = info.phone;
    } on ApiException {
      // Keep the layout we have.
    }
    try {
      final s = await _client.labStatus();
      _running = s.running;
      _st = s.status;
    } on ApiException {
      // The poll tries again.
    } on FormatException {
      // Same.
    }
    if (!mounted) return;
    setState(() => _loaded = true);
    unawaited(_loadSafety());
    _draw();
    _pollNow();
  }

  Future<void> _loadSafety() async {
    if (widget.fixture != null) return;
    try {
      final snap = await _client.gigSafety();
      if (!mounted) return;
      setState(() => _safety = snap);
    } on ApiException {
      // Older or stubbed test engines may not serve /api/lab/safety.
    }
  }

  void _updateSafetyState(GigSafetyState next) {
    final parked = next.parkedIds.toSet();
    setState(() {
      _safety = GigSafetySnapshot(
        safety: next,
        groups: _safety.groups,
        heads: [for (final h in _safety.heads) SafetyHeadInfo(id: h.id, name: h.name, model: h.model, addr: h.addr, parked: parked.contains(h.id))],
      );
    });
  }

  /// MC Duck and Photo lock change what the room sees, so the button only
  /// shows ON once the engine says it is; until then it reads as waiting.
  Future<void> _confirmToggle(String key, Future<GigSafetyState> Function() send) async {
    if (_pendingSafety.contains(key)) return;
    setState(() => _pendingSafety.add(key));
    try {
      final next = await send();
      if (mounted) _updateSafetyState(next);
      unawaited(_app.refresh());
    } on ApiException catch (e) {
      if (mounted) _toast(_amber(e.message));
    } finally {
      if (mounted) setState(() => _pendingSafety.remove(key));
    }
  }

  Future<void> _toggleMcDuck() => _confirmToggle('mcDuck', () => _client.setMcDuck(on: !_safety.safety.mcDuck));

  Future<void> _togglePhotoLock() => _confirmToggle('photoLock', () => _client.setPhotoLock(on: !_safety.safety.photoLock));

  /// Flash mode and speed show at once, and go back if the engine refuses.
  Future<void> _setFlashMode(String mode) async {
    final before = _safety.safety;
    _updateSafetyState(before.copyWith(flash: mode));
    try {
      final next = await _client.setFlash(mode);
      if (mounted) _updateSafetyState(next);
    } on ApiException catch (e) {
      if (mounted) {
        _updateSafetyState(_safety.safety.copyWith(flash: before.flash));
        _toast(_amber(e.message));
      }
    }
  }

  Future<void> _setSpeedMaster(double speed) async {
    final before = _safety.safety;
    _updateSafetyState(before.copyWith(speed: speed));
    try {
      final next = await _client.setSpeedMaster(speed);
      if (mounted) _updateSafetyState(next);
    } on ApiException catch (e) {
      if (mounted) {
        _updateSafetyState(_safety.safety.copyWith(speed: before.speed));
        _toast(_amber(e.message));
      }
    }
  }

  void _setGroupDimmer(String group, double level) {
    final nextMap = Map<String, double>.of(_safety.safety.groupDimmers);
    if (level >= 0.999) {
      nextMap.remove(group);
    } else {
      nextMap[group] = level;
    }
    _grpDimTouched[group] = DateTime.now();
    _updateSafetyState(_safety.safety.copyWith(groupDimmers: Map.unmodifiable(nextMap)));
    _grpDimTimer[group]?.cancel();
    _grpDimTimer[group] = Timer(const Duration(milliseconds: 50), () async {
      try {
        final next = await _client.setGroupDimmer(group, level);
        if (mounted) _updateSafetyState(next);
      } on ApiException catch (e) {
        if (!mounted) return;
        // Show what the engine really has, not the slider position it refused.
        _grpDimTouched.remove(group);
        _toast(_amber(e.message));
        unawaited(_loadSafety());
      }
    });
  }

  Future<void> _resetGroupDimmers() async {
    for (final t in _grpDimTimer.values) {
      t.cancel();
    }
    _grpDimTimer.clear();
    _grpDimTouched.clear();
    _updateSafetyState(_safety.safety.copyWith(groupDimmers: const {}));
    try {
      final next = await _client.resetGroupDimmers();
      if (mounted) _updateSafetyState(next);
    } on ApiException catch (e) {
      if (!mounted) return;
      _toast(_amber(e.message));
      unawaited(_loadSafety());
    }
  }

  Future<void> _openSafetyDialog() async {
    await _loadSafety();
    if (!mounted) return;
    await showDialog<void>(
      context: context,
      builder: (_) => GigSafetyDialog(
        client: _client,
        initial: _safety,
        onUpdated: (snap) {
          if (mounted) setState(() => _safety = snap);
          unawaited(_app.refresh());
        },
      ),
    );
  }

  void _schedule(Duration d) {
    _poll?.cancel();
    _poll = (_visible && widget.fixture == null) ? Timer(d, _pollNow) : null;
  }

  /// One status poll (labPoll). Every 400 ms while the player runs, as the
  /// old page did, and every 2 s while it doesn't.
  Future<void> _pollNow() async {
    _poll?.cancel();
    _poll = null;
    if (!_visible || widget.fixture != null) return;
    final g = _gen;
    final was = _running;
    final seq = ++_pollSeq;
    LabStatus? r;
    try {
      r = await _client.labStatus();
    } on ApiException {
      r = null;
    } on FormatException {
      r = null;
    }
    if (!mounted) return;
    if (r != null && g == _gen) {
      _running = r.running;
      _st = r.status;
      if (r.handAt != _handAt) {
        _handAt = r.handAt;
        setState(() {});
      }
      final before = _ev;
      _event(r.event);
      if (r.status?.safety case final liveSafety?) {
        final now = DateTime.now();
        final mergedDimmers = Map<String, double>.of(liveSafety.groupDimmers);
        for (final MapEntry(:key, value: at) in _grpDimTouched.entries) {
          if (now.difference(at).inMilliseconds < 600) {
            final local = _safety.safety.groupDimmers[key];
            if (local == null) {
              mergedDimmers.remove(key);
            } else {
              mergedDimmers[key] = local;
            }
          }
        }
        final synced = liveSafety.copyWith(groupDimmers: Map.unmodifiable(mergedDimmers));
        if (synced.mcDuck != _safety.safety.mcDuck ||
            synced.photoLock != _safety.safety.photoLock ||
            synced.flash != _safety.safety.flash ||
            synced.speed != _safety.safety.speed ||
            synced.breakdownHolding != _safety.safety.breakdownHolding ||
            synced.parkedIds.length != _safety.safety.parkedIds.length ||
            !mapEquals(synced.groupDimmers, _safety.safety.groupDimmers)) {
          _updateSafetyState(synced);
        }
      }
      if (was != _running) {
        if (was && _ev == before) _err = _amber('The player stopped. SX Studio lost it.');
        setState(() {});
      }
      _draw(poll: seq);
    }
    if (_poll == null) _schedule(Duration(milliseconds: _running ? 400 : 2000));
  }

  /// Shows a new player event once (lbEvent). The first one seen only sets the mark.
  void _event(LabEvent? e) {
    if (e == null) return;
    if (!_evSeen) {
      _evSeen = true;
      _ev = e.n;
      return;
    }
    if (e.n == _ev) return;
    _ev = e.n;
    final n = (
      text: e.text,
      tone: switch (e.kind) {
        LabEventKind.back => Tone.green,
        LabEventKind.lost || LabEventKind.gone => Tone.red,
        _ => Tone.amber,
      },
    );
    _toast(n);
    if (e.kind == LabEventKind.handoff || e.kind == LabEventKind.gone || e.kind == LabEventKind.restart) _err = n;
  }

  /// Puts the latest status on screen (drawLab). Only the notifiers whose
  /// value changed rebuild anything.
  ///
  /// [poll] is the poll whose status this is, or null for a redraw.
  void _draw({int? poll}) {
    final b = _board;
    if (b == null || !mounted) return;
    final st = _running ? _st : null;
    final on = {for (final p in st?.on ?? const <LabPlay>[]) p.slot: p};
    final now = DateTime.now();
    if (poll != null && st != null) {
      _pending.removeWhere((sec, p) => p.settledBy(on.containsKey(sec), poll));
      if (_boPending?.settledBy(st.bo, poll) ?? false) _boPending = null;
    }
    for (final page in placedPages(b, _lay, arranging: true)) {
      var playing = 0;
      for (final t in page.tiles) {
        final p = _pending[t.sec];
        final x = on[t.sec];
        final isOn = p?.on ?? x != null;
        if (isOn) playing++;
        _live.tile(t).value = (on: isOn, text: isOn ? (x == null ? 'on' : playText(x)) : t.label);
      }
      _live.pageOn(page.page.id).value = page.collapsed ? playing : 0;
    }

    _live.bo.value = _boPending?.on ?? st?.bo ?? false;

    if (st != null) {
      for (final (k, v) in st.fd.indexed) {
        final t = _fdTouched[k];
        if (t != null && now.difference(t).inMilliseconds < 1500) continue;
        final n = (v * 127).round();
        if (_live.fader(k).value.$1 != n) _live.fader(k).value = (n, faderText(v));
      }
      _live.midi.value = st.midi.isNotEmpty
          ? (text: '${st.midi} connected. Pads, pad lights and faders work.', dot: Tone.green, hollow: false)
          : _test
          ? (text: 'Test copy: no MIDI (the APC is left alone).', dot: null, hollow: false)
          : (text: 'No APC mini found. Plug it in, then stop and start the player.', dot: Tone.amber, hollow: false);
      _drawTempo(st, now);
    }

    final playErr = st != null && st.err.isNotEmpty ? "Couldn't play ${st.err}" : '';
    if (playErr.isNotEmpty && playErr != _lastPlayErr) _toast((text: playErr, tone: Tone.red));
    _lastPlayErr = playErr;
    _live.lost.value = st?.lost ?? false;
    _live.noDmx.value = st?.noDmx ?? false;
    _live.warn.value = (st?.warn ?? const []).join('\n');
    _live.msg.value = playErr.isNotEmpty ? (text: playErr, tone: Tone.red) : _err;
  }

  /// The tempo card's part of [_draw] (lbBpmDraw).
  void _drawTempo(LabPlayerStatus st, DateTime now) {
    final c = _live.clock.value;
    final keep = c.bpm == st.bpm && (beatAt(c, now) - st.beat).abs() < .6;
    if (!keep) _live.clock.value = (bpm: st.bpm, beat: st.beat, at: now);
    final bpm = _oneDecimal(st.bpm);
    _live.tempo.value = (
      bpm,
      switch (st.src) {
        'VirtualDJ' => 'from VirtualDJ',
        'tap' => 'tapped',
        _ => 'set by hand',
      },
    );
    if (!_bpmFocus.hasFocus && _bpmInput.text != bpm) _bpmInput.text = bpm;
    _live.os2l.value = st.os2l.isNotEmpty
        ? (text: 'VirtualDJ is connected (${st.os2l}). The beat follows the music.', dot: Tone.green, hollow: false)
        : st.os2lPort != 0
        ? (_test
              ? (text: 'Test copy: VirtualDJ link on test port ${st.os2lPort} (not announced).', dot: null, hollow: false)
              : (
                  text:
                      'Waiting for VirtualDJ (OS2L, port ${st.os2lPort}). With OS2L on in VirtualDJ it finds SX Studio by itself, on this computer or another one on the same Wi-Fi.',
                  dot: Tone.dim,
                  hollow: true,
                ))
        : (
            text:
                "VirtualDJ link off${st.os2lErr.isNotEmpty
                    ? ': ${st.os2lErr}.'
                    : _app.standalone
                    ? '.'
                    : " (OS2L is turned off in ShowXpress's settings)."}",
            dot: Tone.amber,
            hollow: false,
          );
  }

  /// 120 for 120.0, 123.5 for 123.46: JavaScript's `String(Math.round(x*10)/10)`.
  static String _oneDecimal(double x) {
    final r = (x * 10).round() / 10;
    return r == r.truncateToDouble() ? '${r.toInt()}' : '$r';
  }

  /// The old page's `.lbtoast`, for four seconds.
  void _toast(Note n) {
    if (!mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          behavior: SnackBarBehavior.floating,
          duration: const Duration(seconds: 4),
          backgroundColor: Sx.card,
          width: math.min(520, MediaQuery.sizeOf(context).width - 24),
          padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 11),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12),
            side: BorderSide(color: Sx.line2),
          ),
          content: Text(n.text, style: TextStyle(color: n.tone == Tone.dim ? Sx.text : n.tone.color, fontSize: 13.5)),
        ),
      );
  }

  void _setBusy(String? text) {
    if (mounted) setState(() => _busy = text);
  }

  // ---- commands

  /// Sends one command (lbCmd). A [quiet] command that works changes nothing
  /// on screen; any other answer redraws and polls soon.
  Future<LabCmdResult> _cmd(LabCmd c, {bool quiet = false, void Function(LabCmdResult r)? settle}) async {
    LabCmdResult r;
    try {
      r = await _client.labCmd(c);
    } on ApiException {
      r = const LabCmdResult(ok: false, error: 'Lost connection to SX Studio.');
    }
    if (!mounted) return r;
    settle?.call(r);
    if (quiet && r.ok) return r;
    if (!r.ok) {
      _err = _amber(r.error);
      _toast(_err!);
      if (r.gone) {
        _gen++;
        _running = false;
        _st = null;
        setState(() {});
        _draw();
        return r;
      }
    }
    _draw();
    _schedule(const Duration(milliseconds: 120));
    return r;
  }

  /// Shows [secs] as on or off straight away, then sends [c]. See [_Pending].
  Future<void> _optimistic(Map<String, bool> secs, LabCmd c) async {
    final mine = {for (final e in secs.entries) e.key: _Pending(e.value)};
    _pending.addAll(mine);
    _draw();
    await _cmd(
      c,
      settle: (r) {
        for (final MapEntry(key: s, value: p) in mine.entries) {
          if (!identical(_pending[s], p)) continue;
          if (r.ok) {
            p.ackPoll = _pollSeq;
          } else {
            _pending.remove(s);
          }
        }
      },
    );
  }

  /// A tap on a tile (the old page's click handler).
  void _press(LabTile t) {
    if (_arranging) return;
    _err = null;
    if (t.missing) {
      _err = _amber('${t.title}: its file is missing.');
      _toast(_err!);
      _draw();
      return;
    }
    if (!_running) {
      _go(first: t.sec);
      return;
    }
    final on = _live.tile(t).value.on;
    final page = allPages(_board!, _lay).where((p) => p.tiles.any((x) => x.sec == t.sec)).firstOrNull;
    _optimistic({
      if (!on && page != null && page.swap)
        for (final x in page.tiles)
          if (x.sec != t.sec) x.sec: false,
      t.sec: !on,
    }, LabCmd.press(t.sec));
  }

  void _releaseAll() => _optimistic({
    for (final p in allPages(_board!, _lay))
      for (final t in p.tiles)
        if (_live.tile(t).value.on) t.sec: false,
  }, LabCmd.allOff);

  void _blackout() {
    final p = _boPending = _Pending(!_live.bo.value);
    _live.bo.value = p.on;
    _cmd(
      LabCmd.blackout(p.on),
      settle: (r) {
        if (!identical(_boPending, p)) return;
        if (r.ok) {
          p.ackPoll = _pollSeq;
        } else {
          _boPending = null;
        }
      },
    );
  }

  /// A fader moved. Sends at most one value per fader every 60 ms, the latest.
  void _moveFader(int k, int pos) {
    _fdTouched[k] = DateTime.now();
    _fdWant[k] = pos;
    _live.fader(k).value = (pos, faderText(pos / 127));
    _fdTimer[k] ??= Timer(const Duration(milliseconds: 60), () {
      _fdTimer.remove(k);
      if (mounted) _cmd(LabCmd.fader(k, _fdWant[k]! / 127), quiet: true);
    });
  }

  void _setBpm(double v) {
    v = ((v * 10).round() / 10).clamp(40, 250).toDouble();
    _bpmInput.text = _oneDecimal(v);
    _cmd(LabCmd.bpm(v), quiet: true);
  }

  void _tap() {
    final c = _live.clock.value;
    final now = DateTime.now();
    _live.clock.value = (bpm: c.bpm, beat: beatAt(c, now).roundToDouble(), at: now);
    _cmd(LabCmd.tap, quiet: true);
  }

  /// A key on the laptop's keyboard plays the button with that trigger
  /// while the player runs, unless a text field has the keyboard.
  bool _onKey(KeyEvent e) {
    if (e is! KeyDownEvent || !_visible || !_running || _busy != null) return false;
    final kb = HardwareKeyboard.instance;
    if (kb.isControlPressed || kb.isAltPressed || kb.isMetaPressed) return false;
    if (FocusManager.instance.primaryFocus?.context?.findAncestorWidgetOfExactType<EditableText>() != null) return false;
    if (ModalRoute.of(context)?.isCurrent == false) return false;
    final k = (e.character ?? '').toLowerCase();
    if (!RegExp(r'^[a-z0-9]$').hasMatch(k)) return false;
    // An SX Studio hotkey wins (HotkeysCard takes it). Only Studio mode has
    // hotkeys: in ShowXpress mode every show key plays its button.
    if (_app.standalone && hotkeysInUse.contains(k)) return false;
    if (!(_board?.pages.any((p) => p.buttons.any((b) => b.key.toLowerCase() == k)) ?? false)) return false;
    _cmd(LabCmd.key(k));
    return true;
  }

  // ---- start, stop, hand over

  /// Closes ShowXpress first when it is open (the old page's sxCloseLive).
  Future<({bool go, bool reo})> _closeSx(List<String> carry) async {
    const no = (go: false, reo: false);
    if (!_app.sxOpen) return (go: true, reo: false);
    final ok = await askUser(
      context,
      'Close ShowXpress to start the player?',
      'Only one program can use the DMX interface, so ShowXpress closes while the SX Player runs. Save your show first if you changed anything. If ShowXpress asks, answer it there.'
          '${carry.isEmpty ? '' : '\n\nThe player carries on with what ShowXpress is playing now: ${carry.join(', ')}.'}'
          '\n\nIt can open again when you stop, or straight away with Hand over to ShowXpress.',
      'Close and start',
    );
    if (!ok || !mounted) return no;
    ToolResult r;
    try {
      r = await _client.sxClose(live: true);
    } on ApiException {
      r = const ToolResult.failed('Lost connection.');
    }
    if (!mounted) return no;
    if (!r.ok) {
      await showFailure(context, r.error, out: r.out);
      return no;
    }
    _setBusy('Waiting for ShowXpress to close… (save it if it asks)');
    final t0 = DateTime.now();
    var open = true;
    while (DateTime.now().difference(t0).inSeconds < 120) {
      await Future<void>.delayed(const Duration(seconds: 1));
      try {
        open = (await _client.status()).open;
      } on ApiException {
        // Ask again next second.
      }
      if (!open || !mounted) break;
    }
    if (!mounted) return no;
    if (open) {
      _setBusy(null);
      try {
        await _client.liveStop();
      } on ApiException {
        // Nothing more to do.
      }
      if (mounted) await showFailure(context, 'ShowXpress is still open. Close it (save if it asks), then press Start the player again.');
      return no;
    }
    _setBusy('ShowXpress closed. Waiting for it to let go of the interface…');
    await Future<void>.delayed(const Duration(milliseconds: 2500));
    return (go: true, reo: true);
  }

  Future<LabStart> _start({bool stopNova = false}) async {
    try {
      return await _client.labStart(stopNova: stopNova);
    } on ApiException {
      return const LabStart(ok: false, error: 'Lost connection.');
    }
  }

  /// Starts the player, and plays [first] when a tile started it (lbGo).
  Future<void> _go({String? first}) async {
    if (_running || _busy != null) return;
    // The old page checked its own LV, CP, SEP, MVP and LKP. Here those are
    // other screens, and all of them hold the engine's live output.
    await _app.refresh();
    if (!mounted) return;
    if (_app.status?.live ?? false) {
      _toast(_amber('Aim live, the colour preview or an editor or Looks preview is using the DMX interface. Finish that first.'));
      return;
    }
    if (_app.standalone && _app.sxOpen) {
      await showFailure(context, 'Close ShowXpress before starting the SX Player.');
      return;
    }
    var carry = const <String>[];
    if (_app.sxOpen) {
      try {
        carry = await _client.labSnap();
      } on ApiException {
        // Start without carrying anything on.
      }
    }
    if (!mounted) return;
    final c = await _closeSx(carry);
    if (!c.go || !mounted) return;
    _setBusy('Connecting to the DMX interface…');
    var r = await _start();
    _setBusy(null);
    if (!mounted) return;
    if (!r.ok &&
        r.nova &&
        await askUser(
          context,
          'NovaStar is using the DMX interface',
          'The NovaStar LED-screen software (NovaLCT) has a USB scanner that grabs the DMX interface. Pause it while the player runs? NovaLCT starts it again by itself. Your LED screens are not touched.',
          'Pause it and continue',
        )) {
      _setBusy('Pausing NovaStar and connecting…');
      r = await _start(stopNova: true);
      _setBusy(null);
    }
    if (!mounted) return;
    if (!r.ok) {
      final more = c.reo ? ' ShowXpress is closed now. Press Launch ShowXpress at the top to open it again.' : '';
      await showFailure(context, '${r.error}$more', out: r.out);
      return;
    }
    _gen++;
    _reopen = c.reo;
    _test = r.test;
    _running = true;
    _st = null;
    _boPending = null;
    _pending.clear();
    var msg = r.test
        ? 'Test copy: no real interface. The output goes to _dmx_frame.txt.'
        : r.noDmx
        ? 'Playing to the 3D View. Tap a button to start or stop it.'
        : 'Playing on ${r.iface.isEmpty ? 'the DMX interface' : r.iface}. Tap a button to start or stop it.';
    if (r.list != null) {
      _board = r.list;
    } else if (_board == null || _board!.pages.every((p) => p.buttons.isEmpty)) {
      await _load();
    }
    if (r.carried.isNotEmpty) msg += ' Carried on from ShowXpress: ${r.carried.join(', ')}.';
    _err = _plain(msg);
    if (!mounted) return;
    setState(() {});
    _draw();
    unawaited(_app.refresh());
    final b = _board;
    final t = first == null || b == null ? null : allPages(b, _lay).expand((p) => p.tiles).where((x) => x.sec == first).firstOrNull;
    if (t != null && !r.carried.contains(t.title)) await _optimistic({t.sec: true}, LabCmd.press(t.sec));
    _pollNow();
  }

  bool get _autoRunning => _app.status?.auto?.running ?? false;

  /// Sets when the player hands over to ShowXpress by itself.
  Future<void> _setLater() async {
    final pick = await showDialog<HandLater>(context: context, builder: (_) => const HandLaterDialog());
    if (pick == null || !mounted) return;
    ToolResult r;
    try {
      r = await _client.labHandAt(mins: pick.mins, at: pick.at);
    } on ApiException catch (e) {
      r = ToolResult.failed(e.message);
    }
    if (!mounted) return;
    if (!r.ok) {
      await showFailure(context, r.error);
      return;
    }
    _pollNow();
  }

  /// The player keeps playing until someone hands over.
  Future<void> _cancelLater() async {
    try {
      await _client.labHandAt();
    } on ApiException {
      // the next poll shows what the engine has
    }
    _pollNow();
  }

  /// Hand over later, or once one is set, its time and Cancel.
  Widget _later() {
    final at = DateTime.tryParse(_handAt)?.toLocal();
    if (at == null) return handLaterTip.wrap(MiniButton('Hand over later', icon: Icons.schedule, onPressed: _setLater));
    // a Wrap, so on a phone Cancel goes under the time instead of off the edge
    return handAtTip.wrap(
      Wrap(
        spacing: 6,
        runSpacing: 6,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            decoration: Sx.tint(Sx.amber, radius: 99),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(Icons.schedule, size: 15, color: Sx.amber),
                const SizedBox(width: 6),
                Text(
                  'Hands over at ${clockOf(at)}',
                  style: TextStyle(color: Sx.amber, fontSize: 12.5, fontWeight: FontWeight.w600),
                ),
              ],
            ),
          ),
          MiniButton('Cancel', onPressed: _cancelLater),
        ],
      ),
    );
  }

  /// Stops the player (lbStop). Asks first while something plays.
  Future<void> _stop() async {
    final reo = !_app.standalone && !_phone && _reopen;
    final st = _st;
    final autoHere = _autoRunning && _app.status?.auto?.target == 'player';
    if ((st != null && st.on.isNotEmpty) || autoHere) {
      final ok = await askUser(
        context,
        'Stop the player?',
        'The lights go out.${reo ? ' ShowXpress opens again.' : ''}'
            '${_app.standalone ? '' : '\n\nTo keep the show going, use Hand over to ShowXpress instead.'}',
        'Stop the player',
      );
      if (!ok) return;
    }
    _gen++;
    _setBusy('Stopping the player…');
    try {
      await _client.labStop();
    } on ApiException {
      // The poll shows what happened.
    }
    if (!mounted) return;
    _busy = null;
    _running = false;
    _st = null;
    _boPending = null;
    _pending.clear();
    _err = _plain('Stopped. The lights are out.');
    setState(() {});
    _draw();
    _pollNow();
    if (reo) await launchSx(context);
  }

  /// Stops the player and opens ShowXpress, which carries on (lbHandoff).
  Future<void> _handoff() async {
    final ok = await askUser(
      context,
      'Hand over to ShowXpress?',
      'The player stops and ShowXpress opens straight away. It carries on with what is playing now${_autoRunning ? ' (the Auto Show moves over to it)' : ''}.'
          '\n\nThe lights are dark for a few seconds while ShowXpress starts.',
      'Hand over',
    );
    if (!ok) return;
    _gen++;
    _evSeen = false;
    _setBusy('Handing over to ShowXpress…');
    LabHandoff r;
    try {
      r = await _client.labHandoff();
    } on ApiException {
      r = const LabHandoff(ok: false, error: 'Lost connection.');
    }
    if (!mounted) return;
    _busy = null;
    _running = false;
    _st = null;
    _boPending = null;
    _pending.clear();
    _err = r.ok
        ? _plain(
            '${r.test ? '(test copy) ' : ''}Handed over: ShowXpress is starting'
            '${r.auto
                ? ' and the Auto Show carries on in it.'
                : r.titles.isNotEmpty
                ? ". It will play ${r.titles.join(', ')} once it's ready."
                : '.'}',
          )
        : (text: "The player stopped, but ShowXpress didn't open: ${r.error} Press Launch ShowXpress at the top.", tone: Tone.red);
    setState(() {});
    _draw();
    _pollNow();
    unawaited(_app.refresh());
  }

  // ---- arrange

  /// Saves the layout. The screen shows it straight away (lbSaveLayout).
  Future<void> _saveLayout(PlayerLayout lay) async {
    setState(() => _lay = lay);
    _draw();
    if (widget.fixture != null) return;
    try {
      final r = await _client.settingsSet(SettingsChange(playerLayout: lay));
      if (!mounted) return;
      setState(() => _lay = r.playerLayout);
      _draw();
    } on ApiException catch (e) {
      _toast(_amber("The layout wasn't saved. ${e.message}"));
    }
  }

  Future<void> _newPage() async {
    if (_lay.custom.length >= 40) {
      _toast(_amber("That's the most pages the player can have (40)."));
      return;
    }
    final f = await askPageForm(context, title: 'New page', yes: 'Make the page');
    if (f == null) return;
    final id = nextPageId(_lay);
    final name = cleanName(f.$1);
    await _saveLayout(
      _lay.copyWith(
        custom: [
          ..._lay.custom,
          PlayerPage(id: id, name: name.isEmpty ? 'NEW PAGE' : name, swap: f.$2),
        ],
        pages: [
          ...placedPages(_board!, _lay, arranging: _arranging).map((p) => p.page.id),
          id,
        ],
      ),
    );
    await _addButtons(id);
  }

  Future<void> _addButtons(String id) async {
    final page = _lay.custom.where((c) => c.id == id).firstOrNull;
    if (page == null || !mounted) return;
    final pick = await askAddButtons(context, page.name, addItems(_board!));
    if (pick.isEmpty) return;
    final (lay, full) = addToPage(_lay, id, pick);
    await _saveLayout(lay);
    if (full) _toast(_amber("A page holds 64 buttons. The rest weren't added."));
  }

  Future<void> _editPage(PlayerPage c) async {
    final f = await askPageForm(context, title: 'Page settings', yes: 'Save', name: c.name, swap: c.swap);
    if (f == null) return;
    final name = cleanName(f.$1);
    await _saveLayout(
      _lay.copyWith(
        custom: [for (final x in _lay.custom) x.id == c.id ? x.copyWith(name: name.isEmpty ? c.name : name, swap: f.$2) : x],
      ),
    );
  }

  Future<void> _deletePage(PlayerPage c) async {
    final n = c.buttons.length;
    final ok = await askUser(
      context,
      'Delete ${c.name}?',
      'The page and its $n button${n == 1 ? '' : 's'} go from the SX Player. The scenes themselves stay in the show.',
      'Delete the page',
    );
    if (!ok || !mounted) return;
    bool keep(String x) => x != c.id;
    await _saveLayout(
      _lay.copyWith(
        custom: _lay.custom.where((x) => x.id != c.id).toList(),
        pages: _lay.pages.where(keep).toList(),
        hidden: _lay.hidden.where(keep).toList(),
        collapsed: _lay.collapsed.where(keep).toList(),
      ),
    );
  }

  void _deleteButton(String page, String sec) =>
      _saveLayout(_lay.copyWith(custom: [for (final c in _lay.custom) c.id == page ? c.copyWith(buttons: c.buttons.where((b) => b.id != sec).toList()) : c]));

  // ---- building

  void _editGrid() {
    final board = _board;
    if (board == null || _arranging) return;
    final width = MediaQuery.sizeOf(context).width - 2 * sxSide(context);
    setState(() {
      _editingPhone = sxPhone(context);
      clearLabGridResize(_gridCanvasKey);
      _gridDraft = labGrid(board, _lay, phone: _editingPhone, width: width);
      _gridUndo.clear();
      _gridRedo.clear();
      _arranging = true;
    });
  }

  void _gridChange(PlayerGrid grid) {
    final current = _gridDraft;
    if (current == null || identical(current, grid)) return;
    setState(() {
      _gridUndo.add(current);
      if (_gridUndo.length > 30) _gridUndo.removeAt(0);
      _gridRedo.clear();
      _gridDraft = grid;
    });
    _app.setDirty('lab', true);
  }

  void _gridStep(List<PlayerGrid> from, List<PlayerGrid> to) {
    if (from.isEmpty || _gridDraft == null) return;
    setState(() {
      to.add(_gridDraft!);
      _gridDraft = from.removeLast();
    });
    _app.setDirty('lab', _gridUndo.isNotEmpty);
  }

  void _endGrid() {
    setState(() {
      clearLabGridResize(_gridCanvasKey);
      _gridDraft = null;
      _arranging = false;
    });
    _app.setDirty('lab', false);
  }

  /// Cancel asks first when the layout has changes, so a stray tap doesn't
  /// throw away a long rearrange.
  Future<void> _cancelGrid() async {
    if (_gridUndo.isNotEmpty &&
        !await askUser(context, 'Discard layout changes?', 'The changes to the layout since you pressed Edit layout are lost.', 'Discard changes')) {
      return;
    }
    if (mounted) _endGrid();
  }

  void _preset(String preset) {
    final current = _gridDraft;
    if (current == null) return;
    final ordered = current.sections.toList()..sort((a, b) => (a.y * current.gridCols + a.x).compareTo(b.y * current.gridCols + b.x));
    var bottom = 0;
    final columns = [0, 0, 0];
    var index = 0;
    final next = <PlayerGridSection>[];
    for (final section in ordered) {
      if (preset == 'Board and 3D' && section.id == 'widget_3d') {
        next.add(section.copyWith(x: 8, y: 0, w: 4, h: 7));
      } else if (preset == 'Three columns') {
        final col = index++ % 3;
        next.add(section.copyWith(x: col * 4, y: columns[col], w: 4));
        columns[col] += section.h;
      } else {
        next.add(section.copyWith(x: 0, y: bottom, w: preset == 'Board and 3D' ? 8 : current.gridCols));
        bottom += section.h;
      }
    }
    _gridChange(PlayerGrid(current.gridCols, next));
  }

  Future<void> _saveGrid() async {
    if (_gridDraft == null || _busy != null) return;
    final width = MediaQuery.sizeOf(context).width - 2 * sxSide(context);
    final local = _editingPhone ? _lay.copyWith(phone: _gridDraft) : _lay.copyWith(desktop: _gridDraft);
    final grid = labGrid(_board!, local, phone: _editingPhone, width: width);
    setState(() => _busy = 'Saving layout.');
    try {
      final saved = widget.fixture != null ? local : await _client.savePlayerGrid(grid, phone: _editingPhone);
      if (!mounted) return;
      _lay = saved;
      _endGrid();
    } on ApiException catch (error) {
      if (mounted) _toast(_amber(error.message));
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<void> _saveLiveGrid(PlayerGrid grid, bool phone) async {
    if (widget.fixture != null) {
      setState(() => _lay = phone ? _lay.copyWith(phone: grid) : _lay.copyWith(desktop: grid));
      return;
    }
    try {
      final saved = await _client.savePlayerGrid(grid, phone: phone);
      if (mounted) setState(() => _lay = saved);
    } on ApiException catch (error) {
      if (mounted) _toast(_amber(error.message));
    }
  }

  List<Widget> _gridPageActions(PlacedPage page) {
    final custom = _lay.custom.where((c) => c.id == page.page.id).firstOrNull;
    if (custom == null) return const [];
    return [MiniButton('Buttons', onPressed: () => _addButtons(custom.id)), MiniButton('Settings', onPressed: () => _editPage(custom))];
  }

  Widget? _gridDeletePage(PlacedPage page) {
    final custom = _lay.custom.where((c) => c.id == page.page.id).firstOrNull;
    return custom == null ? null : MiniButton('Delete page', danger: true, onPressed: () => _deletePage(custom));
  }

  Widget _pinnedPlayback() {
    final master = _board?.faders.where((fader) => fader.type == '0').firstOrNull;
    return Material(
      color: Sx.panel,
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              if (master != null && sxPhone(context))
                ValueListenableBuilder(
                  valueListenable: _live.fader(master.k),
                  builder: (context, value, _) => Row(
                    children: [
                      Text('Master', style: Sx.sub),
                      Expanded(
                        child: masterFaderTip.wrap(
                          Slider(
                            label: 'Master',
                            value: value.$1.toDouble().clamp(0, 127),
                            min: 0,
                            max: 127,
                            divisions: 127,
                            onChanged: (position) => _moveFader(master.k, position.round()),
                          ),
                        ),
                      ),
                    ],
                  ),
                ),
              Wrap(
                alignment: WrapAlignment.center,
                spacing: 8,
                runSpacing: 4,
                children: [
                  ValueListenableBuilder(
                    valueListenable: _live.bo,
                    builder: (context, blackout, _) =>
                        blackoutTip.wrap(MiniButton(blackout ? 'Blackout is ON' : 'Blackout', danger: true, on: blackout, onPressed: _blackout)),
                  ),
                  releaseAllTip.wrap(MiniButton('Release all', onPressed: _releaseAll)),
                  tapTempoTip.wrap(MiniButton('Tap tempo', onPressed: _tap)),
                  MiniButton('Stop', key: const ValueKey('pinned-stop'), icon: Icons.stop, onPressed: _stop),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Future<void> _popOutDock(String tier) async {
    final app = _app;
    if (_phone || app.vizPoppedOut) return;
    final scene = app.vizScene;
    app.setVizPoppedOut(true);
    try {
      final result = await _client.vizWindow(tier, venueId: scene.venueId, rigId: scene.rigId);
      if (!result.ok) throw ApiException(result.error);
    } on ApiException catch (error) {
      app.setVizPoppedOut(false);
      if (mounted) _toast(_amber(error.message));
    }
  }

  Future<void> _returnDock() async {
    try {
      final result = await _client.closeVizWindow();
      if (!result.ok) throw ApiException(result.error);
      _app.setVizPoppedOut(false);
    } on ApiException catch (error) {
      if (mounted) _toast(_amber(error.message));
    }
  }

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final docked = _show3d && app.tab == 'lab' && !app.vizPoppedOut;
    return Stack(
      children: [
        // The board is cut into rows of tiles, so it needs its width before
        // [ScreenBody] lays it out.
        LayoutBuilder(
          builder: (context, box) {
            final width = box.maxWidth - 2 * sxSide(context);
            final boardData = _board;
            final phone = _arranging ? _editingPhone : sxPhone(context);
            final profile = phone ? _lay.phone ?? _lay.desktop : _lay.desktop;
            final useGrid = boardData != null && (_arranging || profile != null);
            final beside = !useGrid && docked && width >= 940;
            final boardWidth = beside ? (width - 16) * .6 : width;
            final board = _boardCard(boardWidth - 40);
            final scene = app.vizScene;
            final dock = docked && !useGrid
                ? SizedBox(
                    key: const ValueKey('live-viz-dock'),
                    height: beside ? 460 : (width * .75).clamp(240.0, 430.0),
                    child: LiveVizDock(key: ValueKey(scene), client: app.client, venueId: scene.venueId, rigId: scene.rigId),
                  )
                : null;
            final tempo = BpmCard(live: _live, input: _bpmInput, focus: _bpmFocus, onTap: _tap, onSet: _setBpm, onSync: () => _cmd(LabCmd.sync, quiet: true));
            final faders = boardData == null ? null : FadersCard(live: _live, faders: boardData.faders, onMove: _moveFader);
            final draft = _arranging ? (phone ? _lay.copyWith(phone: _gridDraft) : _lay.copyWith(desktop: _gridDraft)) : _lay;
            final grid = useGrid ? labGrid(boardData, draft, phone: phone, width: width) : null;
            final gridPages = grid == null || boardData == null
                ? const <String, PlacedPage>{}
                : {for (final page in placedPages(boardData, _lay, arranging: true)) page.page.id: page};
            final body = ScreenBody(
              bar: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  if (_arranging && grid != null) ...[
                    LabGridTray(grid, gridPages),
                    Material(
                      color: Sx.panel,
                      child: SizedBox(
                        width: double.infinity,
                        child: Padding(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                          child: Wrap(
                            alignment: WrapAlignment.end,
                            spacing: 7,
                            runSpacing: 5,
                            children: [
                              MiniButton('Undo', onPressed: _gridUndo.isEmpty ? null : () => _gridStep(_gridUndo, _gridRedo)),
                              MiniButton('Redo', onPressed: _gridRedo.isEmpty ? null : () => _gridStep(_gridRedo, _gridUndo)),
                              MiniButton('Cancel', onPressed: _cancelGrid),
                              MiniButton('Save layout', primary: true, onPressed: _saveGrid),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ],
                  if (!_arranging)
                    BuskingStrip(
                      snapshot: _safety,
                      pending: _pendingSafety,
                      onMcDuck: () => unawaited(_toggleMcDuck()),
                      onPhotoLock: () => unawaited(_togglePhotoLock()),
                      onFlash: (m) => unawaited(_setFlashMode(m)),
                      onSpeed: (s) => unawaited(_setSpeedMaster(s)),
                      onGroupDimmer: _setGroupDimmer,
                      onResetDimmers: () => unawaited(_resetGroupDimmers()),
                      onOpenSafety: () => unawaited(_openSafetyDialog()),
                    ),
                  if (_running && (!_arranging || sxPhone(context))) _pinnedPlayback(),
                ],
              ),
              children: [
                // Live first: the player controls, then the show buttons, then the extras.
                if (!_arranging || !sxPhone(context)) _top(),
                if (_arranging) _arrangeBar(),
                if (grid != null && boardData != null)
                  LabGridCanvas(
                    grid: grid,
                    width: width,
                    canvasKey: _gridCanvasKey,
                    editing: _arranging,
                    onEdit: _arranging ? _gridChange : (grid) => _saveLiveGrid(grid, phone),
                    liveTile: _tile,
                    pageActions: _gridPageActions,
                    deletePageAction: _gridDeletePage,
                    removeButton: _deleteButton,
                    pages: gridPages,
                    widgets: {
                      if (_running) 'widget_tempo': tempo,
                      if (_running && faders != null) 'widget_faders': faders,
                      if (app.standalone) 'widget_hotkeys': const HotkeysCard(tab: 'lab'),
                      if (!sxPhone(context)) 'widget_drop': const DropCard(compact: true),
                      if (docked && !_arranging)
                        'widget_3d': LiveVizDock(
                          key: ValueKey(scene),
                          client: app.client,
                          venueId: scene.venueId,
                          rigId: scene.rigId,
                          onPopOut: _phone ? null : _popOutDock,
                        ),
                    },
                  )
                else if (beside && dock != null)
                  SliverCrossAxisGroup(
                    slivers: [
                      SliverCrossAxisExpanded(flex: 3, sliver: board is SxListCard ? board : SliverToBoxAdapter(child: board)),
                      const SliverConstrainedCrossAxis(maxExtent: 16, sliver: SliverToBoxAdapter()),
                      SliverCrossAxisExpanded(
                        flex: 2,
                        sliver: SliverToBoxAdapter(child: RepaintBoundary(child: dock)),
                      ),
                    ],
                  )
                else ...[
                  board,
                  ?dock,
                ],
                if (!useGrid && _running && faders != null) ...[SxCard(child: tempo), SxCard(child: faders)],
                // Run the night and hotkeys use Cues, which only the SX Studio workspace has.
                if (!_arranging && boardData != null && app.standalone) const NightRail(tab: 'lab'),
                if (!useGrid && boardData != null && app.standalone) const HotkeysCard(tab: 'lab'),
                if (!_arranging && (sxPhone(context) || (!useGrid && boardData != null))) const DropCard(),
              ],
            );
            if (!_arranging) return body;
            return CallbackShortcuts(
              bindings: {
                const SingleActivator(LogicalKeyboardKey.keyZ, control: true): () => _gridStep(_gridUndo, _gridRedo),
                const SingleActivator(LogicalKeyboardKey.keyZ, control: true, shift: true): () => _gridStep(_gridRedo, _gridUndo),
                const SingleActivator(LogicalKeyboardKey.keyZ, meta: true): () => _gridStep(_gridUndo, _gridRedo),
                const SingleActivator(LogicalKeyboardKey.keyZ, meta: true, shift: true): () => _gridStep(_gridRedo, _gridUndo),
              },
              child: Focus(autofocus: true, child: body),
            );
          },
        ),
        // The old page's busy veil, without its spinner.
        if (_busy != null)
          Positioned.fill(
            child: ColoredBox(
              color: Sx.bg.withValues(alpha: .7),
              child: Center(
                child: SxCard(
                  child: Text(_busy!, style: TextStyle(fontSize: 15, color: Sx.text)),
                ),
              ),
            ),
          ),
      ],
    );
  }

  Widget _top() => SxCard(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SxHeader(
          'SX Player',
          actions: [
            ControlHelp('SX Player controls', [
              playerAboutTip,
              _app.standalone ? atGigStudioTip : atGigSxTip,
              blackoutTip,
              releaseAllTip,
              if (!_app.standalone) ...[handOverTip, handLaterTip, handAtTip],
              if (_app.standalone) nightRailTip,
              autoShowTip,
              showKeysTip,
              editButtonTip,
              tapTempoTip,
              beatOneTip,
              speedFadersTip,
              masterFaderTip,
              show3dTip,
              if (_app.vizPoppedOut && !_phone) dock3dTip,
              editLayoutTip,
              if (!_app.standalone) ...[startWithSxTip, if (!_phone) reopenTip],
            ], key: const ValueKey('player-help')),
            if (!sxPhone(context)) _show3dButton(),
            editLayoutTip.wrap(
              MiniButton(
                _arranging ? 'Editing layout' : 'Edit layout',
                icon: _arranging ? Icons.check : Icons.swap_vert,
                on: _arranging,
                onPressed: _board == null || _arranging ? null : _editGrid,
              ),
            ),
          ],
        ),
        if (sxPhone(context)) Align(alignment: Alignment.centerLeft, child: _show3dButton()),
        const SizedBox(height: 6),
        _controls(),
        _messages(),
      ],
    ),
  );

  Widget _show3dButton() => _app.vizPoppedOut && !_phone
      ? dock3dTip.wrap(MiniButton('Dock 3D', onPressed: _returnDock))
      : show3dTip.wrap(MiniButton('Show 3D', icon: Icons.view_in_ar, on: _show3d, onPressed: _toggleDock));

  Widget _startTip(Widget button) => _app.standalone ? button : startWithSxTip.wrap(button);

  Widget _controls() {
    final busy = _busy != null;
    if (!_running) {
      return Wrap(
        alignment: WrapAlignment.spaceBetween,
        crossAxisAlignment: WrapCrossAlignment.center,
        spacing: 8,
        runSpacing: 8,
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              _startTip(
                FilledButton.icon(
                  onPressed: _board == null || busy ? null : () => _go(),
                  icon: const Icon(Icons.play_arrow, size: 18),
                  label: const Text('Start the player'),
                ),
              ),
              Text('Or tap a scene below to start the player and play it. Hold a button to edit it.', style: TextStyle(fontSize: 13, color: Sx.dim)),
            ],
          ),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              // before a gig on the player: the gear, the laptop and what takes over if it stops
              MiniButton('Pre-show check', icon: Icons.checklist, onPressed: () => AppScope.read(context).go('pre')),
              MiniButton('Reload the show', onPressed: busy ? null : _load),
            ],
          ),
        ],
      );
    }
    return Wrap(
      alignment: WrapAlignment.spaceBetween,
      crossAxisAlignment: WrapCrossAlignment.center,
      spacing: 8,
      runSpacing: 8,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: Sx.tint(Sx.green, radius: 99),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Dot(Tone.green),
                  Text(
                    'Playing',
                    style: TextStyle(color: Sx.green, fontSize: 12.5, fontWeight: FontWeight.w600),
                  ),
                ],
              ),
            ),
          ],
        ),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            if (!_app.standalone && !_phone)
              reopenTip.wrap(
                InkWell(
                  onTap: () => setState(() => _reopen = !_reopen),
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      SizedBox(
                        width: 28,
                        height: 28,
                        child: Checkbox(value: _reopen, onChanged: (v) => setState(() => _reopen = v ?? false)),
                      ),
                      const SizedBox(width: 4),
                      Flexible(
                        child: Text('Open ShowXpress again when I stop', style: TextStyle(color: Sx.dim, fontSize: 13)),
                      ),
                    ],
                  ),
                ),
              ),
            if (!_app.standalone) _later(),
            if (!_app.standalone) handOverTip.wrap(MiniButton('Hand over to ShowXpress', icon: Icons.swap_horiz, onPressed: _handoff)),
            MiniButton('Stop the player', icon: Icons.stop, danger: true, onPressed: _stop),
          ],
        ),
      ],
    );
  }

  Widget _messages() => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      ValueListenableBuilder(
        valueListenable: _live.lost,
        builder: (context, lost, _) => !lost
            ? const SizedBox.shrink()
            : Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text.rich(
                  TextSpan(
                    children: [
                      WidgetSpan(
                        alignment: PlaceholderAlignment.middle,
                        child: Padding(
                          padding: const EdgeInsets.only(right: 6),
                          child: Icon(Icons.warning_amber_rounded, size: 16, color: Sx.red),
                        ),
                      ),
                      const TextSpan(
                        text:
                            "The DMX interface is unplugged. The lights aren't getting the show. Plug its USB cable back in: the player carries on by itself.",
                      ),
                    ],
                  ),
                  style: TextStyle(color: Sx.red, fontWeight: FontWeight.w600, fontSize: 13),
                ),
              ),
      ),
      ValueListenableBuilder(
        valueListenable: _live.noDmx,
        builder: (context, none, _) => !none
            ? const SizedBox.shrink()
            : Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text(
                  'No DMX interface is plugged in, so the show plays to the 3D View only. Plug the interface in and the lights join in by themselves.',
                  style: TextStyle(color: Sx.amberText, fontWeight: FontWeight.w600, fontSize: 13),
                ),
              ),
      ),
      ValueListenableBuilder(
        valueListenable: _live.msg,
        builder: (context, m, _) => m == null || m.text.isEmpty
            ? const SizedBox.shrink()
            : Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text(m.text, style: TextStyle(color: m.tone.color, fontSize: 13)),
              ),
      ),
      ValueListenableBuilder(valueListenable: _live.warn, builder: (context, w, _) => w.isEmpty ? const SizedBox.shrink() : _WarnList(w.split('\n'))),
    ],
  );

  /// The old page's `.arrbar`.
  Widget _arrangeBar() => Container(
    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
    decoration: Sx.tint(Sx.accent, radius: 12),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text.rich(
          TextSpan(
            children: [
              TextSpan(
                text: _editingPhone ? 'Editing phone layout. ' : 'Editing desktop layout. ',
                style: TextStyle(fontWeight: FontWeight.w700, color: Sx.text),
              ),
              const TextSpan(
                text:
                    'Drag a section title to move it or its corner to resize it. Drag buttons to any cell in their section. Tapping the layout will not trigger lights.',
              ),
            ],
          ),
          style: TextStyle(fontSize: 13, color: Sx.text2, height: 1.4),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            MiniButton('New page', icon: Icons.add, onPressed: _newPage),
            PopupMenuButton<String>(
              tooltip: 'Apply a ready-made layout to this draft.',
              onSelected: _preset,
              itemBuilder: (context) => [
                const PopupMenuItem(value: 'Classic stack', child: Text('Classic stack')),
                if (!_editingPhone) ...[
                  const PopupMenuItem(value: 'Board and 3D', child: Text('Board and 3D')),
                  const PopupMenuItem(value: 'Three columns', child: Text('Three columns')),
                ],
              ],
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
                child: Text('Presets', style: Sx.sub),
              ),
            ),
          ],
        ),
      ],
    ),
  );

  /// The board: each page's heading and each row of its tiles is one child
  /// of an [SxListCard], so only the rows on screen are built. [inner] is
  /// the width inside the card.
  Widget _boardCard(double inner) {
    final b = _board;
    if (b == null) {
      return SxCard(
        child: Text(
          !_loaded ? 'Loading…' : (_boardError.isEmpty ? 'Could not read the show.' : _boardError),
          style: TextStyle(fontSize: 13, color: _loaded ? Sx.red : Sx.dim),
        ),
      );
    }
    final placed = placedPages(b, _lay, arranging: _arranging);
    final ids = {for (final p in allPages(b, _lay)) p.id};
    final nh = _lay.hidden.where(ids.contains).length;
    // `.lbb{flex:1 1 150px;min-width:140px;max-width:230px}` with 8 px gaps.
    final cols = math.max(inner >= 2 * 140 + 8 ? 2 : 1, ((inner + 8) / (150 + 8)).floor());
    final w = math.min(230.0, (inner - 8 * (cols - 1)) / cols);
    return SxListCard(
      children: [
        if (placed.isEmpty) Text('No live buttons in the show.', style: Sx.sub),
        for (final (i, p) in placed.indexed) ..._page(p, w, cols, first: i == 0),
        if (!_arranging && nh > 0)
          Padding(
            padding: const EdgeInsets.only(top: 14),
            child: Text(
              nh == 1 ? '1 page is hidden. Use Edit layout to show it again.' : '$nh pages are hidden. Use Edit layout to show them again.',
              style: Sx.sub,
            ),
          ),
      ],
    );
  }

  /// A page's rows: its heading, then its tiles [cols] to a row.
  List<Widget> _page(PlacedPage p, double w, int cols, {required bool first}) {
    final id = p.page.id;
    final tiles = p.tiles;
    final head = Wrap(
      spacing: 6,
      runSpacing: 4,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        InkWell(
          onTap: () => _saveLayout(_lay.copyWith(collapsed: toggled(_lay.collapsed, id))),
          child: Tooltip(
            message: p.collapsed ? 'Open this page' : 'Collapse this page',
            child: Padding(
              padding: const EdgeInsets.symmetric(vertical: 4),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(p.collapsed ? Icons.arrow_right : Icons.arrow_drop_down, size: 18, color: Sx.dim),
                  const SizedBox(width: 2),
                  Text(p.page.title.toUpperCase(), style: Sx.label),
                ],
              ),
            ),
          ),
        ),
        if (p.page.custom)
          Tooltip(message: _app.standalone ? 'Custom page in the SX Player' : 'Only in the SX Player, not in ShowXpress', child: const _Tag('SX PLAYER')),
        ValueListenableBuilder(
          valueListenable: _live.pageOn(id),
          builder: (context, n, _) => n == 0
              ? const SizedBox.shrink()
              : Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(Icons.play_arrow, size: 13, color: Sx.green),
                    Text(
                      '$n PLAYING',
                      style: Sx.label.copyWith(color: Sx.green, fontWeight: FontWeight.w600, letterSpacing: .5),
                    ),
                  ],
                ),
        ),
      ],
    );
    return [
      Padding(
        padding: EdgeInsets.only(top: first ? 0 : 16, bottom: 6),
        child: head,
      ),
      if (!p.collapsed)
        for (var r = 0; r < tiles.length; r += cols)
          Padding(
            padding: EdgeInsets.only(top: r == 0 ? 0 : 8),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (final (j, t) in tiles.skip(r).take(cols).indexed) ...[if (j > 0) const SizedBox(width: 8), _tile(t, w)],
              ],
            ),
          ),
      if (!p.collapsed && p.page.custom && tiles.isEmpty) Text('No buttons yet. Use Edit layout to add buttons.', style: Sx.sub),
    ];
  }

  Widget _tile(LabTile t, double w) =>
      TileView(key: ValueKey(t.sec), tile: t, state: _live.tile(t), width: w, idle: !_running, onTap: () => _press(t), onMenu: (at) => _menu(t, at));

  /// The button's menu at [at], the old right-click and long-press `ctxOpen`:
  /// opens its scene or movement in that editor (lbEditFile).
  Future<void> _menu(LabTile t, Offset at) async {
    final tab = editorTab(t.file);
    // The Movement Editor is a ShowXpress-mode tab: in a Studio project the
    // item says so instead of doing nothing.
    final away = tab != null && !_app.allowsTab(tab);
    final off = t.missing || away;
    final overlay = Overlay.of(context).context.findRenderObject()! as RenderBox;
    final edit = await showMenu<bool>(
      context: context,
      position: RelativeRect.fromRect(at & Size.zero, Offset.zero & overlay.size),
      color: Sx.panel,
      surfaceTintColor: Colors.transparent,
      // `box-shadow: 0 10px 28px rgba(0,0,0,.45)`: dark in both themes.
      shadowColor: Sx.isLight ? Sx.text : Sx.bg,
      elevation: 10,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(10),
        side: BorderSide(color: Sx.line2),
      ),
      constraints: const BoxConstraints(minWidth: 190, maxWidth: 284),
      menuPadding: const EdgeInsets.all(4),
      items: [
        PopupMenuItem(
          enabled: false,
          height: 0,
          padding: const EdgeInsets.fromLTRB(12, 6, 12, 4),
          child: Text(
            t.title,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(fontSize: 11, color: Sx.mute, fontWeight: FontWeight.w600, letterSpacing: .5),
          ),
        ),
        PopupMenuItem(
          value: true,
          enabled: !off && tab != null,
          height: 34,
          padding: const EdgeInsets.symmetric(horizontal: 12),
          child: Row(
            children: [
              Icon(Icons.edit, size: 14, color: off ? Sx.mute : Sx.text),
              const SizedBox(width: 8),
              Flexible(
                child: Text(
                  'Edit ${tab == 'move' ? 'movement' : 'scene'}${t.missing
                      ? ' (file missing)'
                      : away
                      ? ' (in ShowXpress mode)'
                      : ''}',
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(fontSize: 13, color: off ? Sx.mute : Sx.text),
                ),
              ),
            ],
          ),
        ),
      ],
    );
    if (edit == true && tab != null && mounted) _app.openFile(tab, t.file);
  }
}

/// A page's tag (`.pgtag`).
class _Tag extends StatelessWidget {
  const _Tag(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
    decoration: BoxDecoration(
      border: Border.all(color: Sx.line2),
      borderRadius: BorderRadius.circular(6),
    ),
    child: Text(text, style: Sx.label.copyWith(fontSize: 9.5, letterSpacing: 1, color: Sx.mute)),
  );
}

/// "Show check: 3 problems in the show", opening to the list.
class _WarnList extends StatefulWidget {
  const _WarnList(this.lines);

  final List<String> lines;

  @override
  State<_WarnList> createState() => _WarnListState();
}

class _WarnListState extends State<_WarnList> {
  var _open = false;

  @override
  Widget build(BuildContext context) {
    final n = widget.lines.length;
    final style = TextStyle(color: Sx.amber, fontSize: 13);
    return Padding(
      padding: const EdgeInsets.only(top: 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          InkWell(
            onTap: () => setState(() => _open = !_open),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(_open ? Icons.arrow_drop_down : Icons.arrow_right, size: 18, color: Sx.amber),
                Flexible(child: Text('Show check: $n problem${n > 1 ? 's' : ''} in the show', style: style)),
              ],
            ),
          ),
          if (_open)
            for (final l in widget.lines) Text(l, style: style),
        ],
      ),
    );
  }
}
