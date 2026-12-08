import 'dart:async';
import 'dart:developer' show Timeline;
import 'dart:io';
import 'dart:isolate';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:path/path.dart' as p;

import '../dmx/dmx_output.dart';
import '../dmx/efk_dmx.dart';
import '../dmx/helper_dmx.dart';
import '../show/show_env.dart';
import 'midi_mac.dart';
import 'midi_winmm.dart';
import 'mini_effects.dart';
import 'os2l.dart';
import 'player_commands.dart';
import 'player_core.dart';
import 'player_files.dart';
import 'player_midi.dart';
import 'player_show.dart';
import 'sx_show.dart';
import 'win32.dart' as win;

/// How to start the player. A plain value, so it can go to the isolate.
class PlayerConfig {
  const PlayerConfig({
    required this.show,
    required this.dmx,
    this.midi = false,
    this.midiIn,
    this.midiOut,
    this.os2lPort = 0,
    this.announce = false,
    this.sxShow,
    this.artNetOriginRelay,
    this.withoutDmx = false,
  });

  /// The show folder.
  final String show;
  final DmxSpec dmx;

  /// Play even when the interface can't be opened: the frames then only go
  /// to the 3D View, and the interface is tried again every few seconds
  /// until it is plugged in. SX Studio projects use this.
  final bool withoutDmx;

  /// The visualiser's registry for distinguishing the player's Art-Net output.
  final SendPort? artNetOriginRelay;

  /// Open the APC mini (ShowXpress's MIDI devices): winmm on Windows, the
  /// app's CoreMIDI calls on a Mac.
  final bool midi;

  /// Explicit MIDI device names (when non-null, skips reading ShowXpress param.ini).
  final String? midiIn, midiOut;

  /// Listen for VirtualDJ on this port. 0 = don't.
  final int os2lPort;

  /// Announce the OS2L port through Bonjour.
  final bool announce;

  /// Play from this .sxshow (`sxShowPath`) instead of the show's ShowXpress
  /// files: its patch, buttons, start BPM, scenes and movements. MIDI and OS2L
  /// settings still come from ShowXpress. Null plays from the files.
  final String? sxShow;
}

/// One sample of the final bytes sent by the player, with its monotonic time.
class PlayerFrameSample {
  const PlayerFrameSample(this.clockMs, this.bytes);

  final double clockMs;
  final Uint8List bytes;
}

/// The SX Player: plays the show's scenes and movements straight to the DMX
/// interface, 40 frames a second, with ShowXpress closed.
///
/// It runs on its own isolate, so a slow file tool on the engine's isolate
/// can never stall the lights. The old player was a child process kept alive
/// by a line from the server every second, and one slow request could starve
/// that keep-alive and black out the rig. This one has no keep-alive: it
/// plays until it is told to stop or the app quits.
///
/// The old player ran on Windows only. This one also runs on a Mac. On both
/// the frames go out through the helper program live aim uses ([HelperDmx]).
///
/// Port of `player.ps1` (the running part) and `SxPlayer.Run`.
class SxPlayer {
  SxPlayer._(this.iface, this.patch, this._commands, this._events, this._exit, this._isolate, this.dmxWarning);

  /// Opens the show and the interface and starts playing. Throws [DmxError]
  /// with the old player's `ERR` message when it can't.
  static Future<SxPlayer> start(PlayerConfig config) async {
    final events = ReceivePort();
    final exit = ReceivePort();
    final it = StreamIterator(events);
    final isolate = await Isolate.spawn(_playerMain, (config, events.sendPort), onExit: exit.sendPort, onError: events.sendPort, errorsAreFatal: true);
    final first = await it.moveNext() ? it.current : null;
    if (first is! _Ready) {
      events.close();
      exit.close();
      throw DmxError(first is String ? first : "The DMX output didn't start: $first");
    }
    final player = SxPlayer._(first.iface, Map.unmodifiable(first.patch), first.commands, events, exit, isolate, first.dmxWarning);
    unawaited(player._listen(it));
    exit.listen((_) => player._ended());
    return player;
  }

  /// The interface's name, as the old player's `OK` line had it.
  final String iface;

  /// Non-empty when a saved local network adapter was missing and fell back to Automatic.
  final String dmxWarning;

  /// The actual fixture IDs and addresses used by this player run.
  final Map<String, int> patch;

  final SendPort _commands;
  final ReceivePort _events, _exit;
  final Isolate _isolate;
  final _done = Completer<void>();
  bool _stopping = false;
  Map<String, Object?>? _status;
  final _statusListeners = <void Function(Map<String, Object?>)>[];
  var _sent = 0, _applied = 0;
  Completer<PlayerFrameSample?>? _frameRequest;

  /// Asks for one final frame. Concurrent callers share one outstanding sample.
  /// Null means the output is lost or the player has stopped.
  Future<PlayerFrameSample?> sampleFrame() {
    if (!running || _stopping) return Future.value(null);
    if (_frameRequest case final pending?) return pending.future;
    final next = _frameRequest = Completer<PlayerFrameSample?>();
    _commands.send(const _SampleFrame());
    return next.future;
  }

  void _completeFrame(PlayerFrameSample? sample) {
    final pending = _frameRequest;
    _frameRequest = null;
    pending?.complete(sample);
  }

  /// False once the player has stopped, asked to or not.
  bool get running => !_done.isCompleted;

  /// True when it stopped without being asked (a crash).
  bool get stoppedByItself => _done.isCompleted && !_stopping;

  /// Completes when the player has stopped and let go of the interface.
  Future<void> get done => _done.future;

  /// The latest status, key for key the old status file. Null until the
  /// first one arrives and after the player stopped.
  Map<String, Object?>? get status => running ? _status : null;

  /// Called with every new status, on the engine's isolate.
  void onStatus(void Function(Map<String, Object?>) f) => _statusListeners.add(f);

  void Function(MiniEffectEdit)? onMiniEffect;

  /// True when the latest status came after every command [send] sent so far
  /// was applied. One sent a moment before can arrive after new commands
  /// went out, and doesn't show them yet. New in SX Studio.
  bool get caughtUp => _applied >= _sent;

  Future<void> _listen(StreamIterator<Object?> it) async {
    while (await it.moveNext()) {
      final m = it.current;
      if (m case (final int applied, final Map<String, Object?> st)) {
        _applied = applied;
        _status = st;
        for (final f in _statusListeners) {
          f(st);
        }
      } else if (m case final MiniEffectEdit edit) {
        onMiniEffect?.call(edit);
      } else if (m case _FrameResult(:final clockMs, :final data)) {
        _completeFrame(data == null ? null : PlayerFrameSample(clockMs, data.materialize().asUint8List()));
      }
    }
  }

  /// Applies a command between two frames. Returns false when the player has
  /// stopped, as the old server's `Send-Player` did.
  bool send(PlayerCommand c) {
    if (!running) return false;
    _commands.send(c);
    _sent++;
    return true;
  }

  /// Applies or releases the visualiser programmer between output frames.
  /// Acknowledges receipt on the isolate that owns the outgoing frame.
  Future<bool> setAimOverride(Map<int, int> channels) async {
    if (!running || _stopping) return channels.isEmpty;
    if (channels.entries.any((entry) => entry.key < 1 || entry.key > dmxFrameSize || entry.value < 0 || entry.value > 255)) return false;
    final reply = ReceivePort();
    const timeout = Duration(seconds: 1);
    try {
      _commands.send((AimOverrideCommand(channels), reply.sendPort, Timeline.now + timeout.inMicroseconds));
      return await reply.first.timeout(timeout, onTimeout: () => false) == true;
    } finally {
      reply.close();
    }
  }

  /// Lights out, pads dark, interface released.
  Future<void> stop() async {
    if (!running) return;
    _stopping = true;
    _commands.send(const _Quit());
    await _done.future.timeout(const Duration(seconds: 4), onTimeout: kill);
  }

  /// Ends the player at once, without putting the lights out. For a player
  /// that doesn't answer [stop]. The engine's watchdog sees it as stopped by
  /// itself unless [stop] was called first.
  void kill() {
    _isolate.kill(priority: Isolate.immediate);
    _ended();
  }

  void _ended() {
    _exit.close();
    _events.close();
    _completeFrame(null);
    if (!_done.isCompleted) _done.complete();
  }
}

class _Ready {
  const _Ready(this.iface, this.commands, this.patch, this.dmxWarning);
  final String iface;
  final SendPort commands;
  final Map<String, int> patch;
  final String dmxWarning;
}

class _SampleFrame {
  const _SampleFrame();
}

class _FrameResult {
  const _FrameResult(this.clockMs, this.data);
  final double clockMs;
  final TransferableTypedData? data;
}

class _Quit {
  const _Quit();
}

Future<void> _playerMain((PlayerConfig, SendPort) args) async {
  final (cfg, owner) = args;
  final PlayerCore core;
  final double startBpm;
  if (cfg.sxShow case final path?) {
    final SxShow show;
    try {
      show = SxShow.read(path);
    } on Exception catch (e) {
      return owner.send('Could not read the show file ($path): ${errorText(e)}');
    }
    if (show.patch.isEmpty) return owner.send("No fixtures found in the show's fixtures.ini.");
    core = PlayerCore(PlayerFiles(show.patch, SxShowSource(show, cfg.show)));
    loadBoard(core, show.board, cfg.show);
    startBpm = show.startBpm;
  } else {
    final fixtures = p.join(cfg.show, 'fixtures.ini');
    if (!File(fixtures).existsSync()) return owner.send("The show's fixture list (fixtures.ini) was not found.");
    final patch = readPlayerPatch(fixtures);
    if (patch.isEmpty) return owner.send("No fixtures found in the show's fixtures.ini.");
    core = PlayerCore(PlayerFiles(patch));
    try {
      loadPlayerBoard(core, ShowEnv(cfg.show));
    } on Exception catch (e) {
      return owner.send("Could not read the show's live pages: ${errorText(e)}");
    }
    startBpm = playerStartBpm(cfg.show);
  }
  DmxOutput out;
  // no interface yet: the show plays to the 3D View only, see [PlayerConfig.withoutDmx]
  var noDmx = false;
  try {
    out = await openDmx(cfg.dmx, artNetOriginRelay: cfg.artNetOriginRelay);
  } on DmxError catch (e) {
    if (!cfg.withoutDmx) return owner.send(e.message);
    out = const NoDmx();
    noDmx = true;
  }
  final clock = Stopwatch()..start();
  double now() => clock.elapsedMicroseconds / 1000.0;
  core.setBpm(startBpm, 0, 'manual');
  core.checkShow();

  // watch the interface: unplugged -> stop sending, plugged back -> open it again.
  // Windows says whether the device is there. A Mac can't be asked, so there
  // the helper ending is the only sign. Opening again starts a new helper.
  // An Enttec Pro shows it by a write failing, Art-Net never goes away.
  EfkDevice? findDevice() => !noDmx && efkPart(cfg.dmx) != null ? EfkDevice.find(efkName(out) ?? out.name) : null;
  var device = findDevice();
  bool plugged() => switch (cfg.dmx) {
    FakeDmxSpec(:final logPath?) => !File(p.join(p.dirname(logPath), '_iface_unplugged')).existsSync(),
    _ => device?.present() ?? true,
  };
  bool helperEnded() => dmxEnded(out);

  final isWindows = Platform.isWindows && isRealDmx(cfg.dmx);
  // No sleep and the screen stays on while the player runs. Windows is asked
  // again every 30 seconds below. A Mac is held awake by `caffeinate`, which
  // ends with the app if the player never gets to stop it.
  Process? awake;
  if (Platform.isMacOS && isRealDmx(cfg.dmx)) {
    try {
      awake = await Process.start('/usr/bin/caffeinate', ['-d', '-i', '-w', '$pid']);
    } on ProcessException {
      // the Mac may sleep: the lights still play
    }
  }
  PlayerMidi? midi;
  // a Mac reads it through the app's CoreMIDI calls, there only when the app runs
  if (cfg.midi && (isWindows || (Platform.isMacOS && isRealDmx(cfg.dmx) && macMidiAvailable))) {
    try {
      final dev = cfg.midiIn != null || cfg.midiOut != null
          ? PlayerDevices(midiIn: cfg.midiIn ?? '', midiOut: cfg.midiOut ?? '')
          : PlayerDevices.read(cfg.show);
      void onMessage(int m) {
        try {
          core.midi(m, now());
        } on Exception catch (e) {
          core.lastError = errorText(e);
        }
      }

      final opened = isWindows ? WinMidi.open(dev.midiIn, dev.midiOut, onMessage) : MacMidi.open(dev.midiIn, dev.midiOut, onMessage);
      midi = opened;
      core.midiName = opened.name;
      core.miniEffects.hardware = RegExp(r'apc mini.*mk ?2', caseSensitive: false).hasMatch(opened.name);
      core.miniEffects.edit = owner.send;
    } on Object {
      // no MIDI: the board still plays
    }
  }

  Os2lListener? os2l;
  if (cfg.os2lPort > 0) {
    os2l = await Os2lListener.start(
      cfg.os2lPort,
      announce: cfg.announce,
      loopbackOnly: cfg.dmx is FakeDmxSpec,
      onMessage: (j) {
        try {
          core.os2lMessage(j, now());
        } on Exception catch (e) {
          core.lastError = errorText(e);
        }
      },
    );
  }

  final commands = ReceivePort();
  var run = true, applied = 0;
  var sampleRequested = false;
  Timer? timer;
  var lost = false, reopening = false;
  var lastStat = -1000.0, lastDev = -1000.0, backAt = -1.0, retryAt = 0.0, lastAwake = -1e9;

  void sendStatus() {
    core
      ..lost = lost
      ..os2lPeer = os2l?.peer ?? ''
      ..os2lErr = os2l?.err ?? ''
      ..os2lPort = os2l?.port ?? 0;
    // with how many commands it has applied, for [SxPlayer.caughtUp]
    owner.send((applied, core.status()));
  }

  Future<void> reopen() async {
    // the interface came back: open it again
    if (cfg.dmx is FakeDmxSpec) {
      lost = false;
      core.reconnects++;
      return;
    }
    reopening = true;
    await out.close();
    await Future<void>.delayed(const Duration(milliseconds: 300));
    try {
      out = await openDmx(cfg.dmx, artNetOriginRelay: cfg.artNetOriginRelay);
      lost = false;
      core.reconnects++;
    } on DmxError {
      retryAt = now() + 2000;
    }
    reopening = false;
  }

  // no interface at the start: try to open it now and then, and play on it once it is there
  Future<void> connect() async {
    reopening = true;
    retryAt = now() + 5000;
    try {
      final real = await openDmx(cfg.dmx, artNetOriginRelay: cfg.artNetOriginRelay);
      if (!run) {
        await real.close();
        return;
      }
      out = real;
      noDmx = false;
      core.noDmx = false;
      device = findDevice();
      lastDev = now();
      core.reconnects++;
    } on DmxError {
      // still not there: the next try is in a few seconds
    } finally {
      reopening = false;
    }
  }

  Future<void> shutDown() async {
    run = false;
    timer?.cancel();
    commands.close();
    // an interface being opened right now is closed below, not left open
    for (var i = 0; i < 60 && reopening; i++) {
      await Future<void>.delayed(const Duration(milliseconds: 50));
    }
    // lights out, then let ShowXpress have the interface again
    core.allOff();
    await os2l?.stop();
    try {
      core.syncLeds(true, midi?.send); // pads back to their "off" colours
      await Future<void>.delayed(const Duration(milliseconds: 20));
    } on Object {
      // pads stay as they are
    }
    midi?.close();
    final dark = Uint8List(dmxFrameSize);
    for (var i = 0; i < 3; i++) {
      if (!lost && !reopening) out.send(dark, force: true);
      await Future<void>.delayed(const Duration(milliseconds: 30));
    }
    await out.close();
    if (isWindows) win.fineTimers(false);
    awake?.kill();
    Isolate.exit();
  }

  commands.listen((m) {
    if (!run) return;
    if (m is _Quit) {
      unawaited(shutDown());
      return;
    }
    if (m is _SampleFrame) {
      sampleRequested = true;
      return;
    }
    if (m case (final AimOverrideCommand aim, final SendPort reply, final int deadline)) {
      final allowed = aim.channels.isEmpty || (!lost && !reopening && Timeline.now < deadline);
      if (allowed) core.apply(aim, now());
      reply.send(allowed);
      return;
    }
    core.apply(m as PlayerCommand, now());
    applied++;
    if (m is! DropMusicCommand && m is! AudioLevelCommand) sendStatus();
  });

  if (isWindows) win.fineTimers(true);
  core.noDmx = noDmx;
  if (noDmx) retryAt = now() + 5000;
  var next = now();
  void tick() {
    if (!run) return;
    final t = now();
    final o = core.frame(t);
    if (noDmx) {
      if (!reopening && t >= retryAt) unawaited(connect());
    } else if (t - lastDev > 500) {
      lastDev = t;
      final there = plugged();
      if (!there || helperEnded()) {
        lost = true;
        backAt = -1;
        // a helper that ended never comes back by itself: start a new one
        if (there && !reopening && t >= retryAt) unawaited(reopen());
      } else if (lost && !reopening) {
        if (backAt < 0) backAt = t;
        if (t - backAt > 1500 && t >= retryAt) unawaited(reopen());
      }
    }
    final outputReady = !noDmx && !lost && !reopening;
    if (outputReady) out.send(o);
    if (sampleRequested) {
      sampleRequested = false;
      // without an interface the 3D View still sees the show
      owner.send(_FrameResult(t, outputReady || noDmx ? TransferableTypedData.fromList([o]) : null));
    }
    try {
      core.syncLeds(false, midi?.send);
    } on Object {
      // a pad light that didn't go out is not worth stopping for
    }
    if (t - lastStat > 200) {
      lastStat = t;
      sendStatus();
    }
    if (isWindows && t - lastAwake > 30000) {
      lastAwake = t;
      win.keepAwake(); // no sleep, screen stays on, while the player runs
    }
    next += 25; // 40 frames a second, on a steady clock
    var w = next - now();
    if (w < -200) {
      next = now();
      w = 0;
    }
    timer = Timer(Duration(microseconds: (math.max(0.0, w) * 1000).round()), tick);
  }

  owner.send(_Ready(out.name, commands.sendPort, core.files.patch, dmxWarning(out)));
  tick();
}
