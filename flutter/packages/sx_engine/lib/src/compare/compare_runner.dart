import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../dmx/artnet.dart';
import '../show/live_ini.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../sx/sx_remote.dart';
import 'dmx_recording.dart';
import 'output_compare.dart';
import 'sx_artnet.dart';

// THE OUTPUT COMPARISON RUN: for each button, all off in ShowXpress, a pause,
// the button pressed on its own, its Art-Net recorded for a while, released.
// Then the SX Player plays the same button and the two are compared
// (output_compare.dart). Recordings and the report go in SX Studio's settings
// folder, one folder per run, never in the show.
//
// New in the Flutter app. Port of the 2026-11-23 dev tool `artnet_rec.ps1`.

/// Art-Net frames as they arrive: the port-address and its 512 channels.
abstract interface class ArtNetSource {
  Stream<({int universe, Uint8List data})> get frames;
  Future<void> close();
}

/// Art-Net from the network, on UDP [port].
///
/// ShowXpress listens on the same port once its Art-Net is on, and holds it
/// for itself: whichever program opens the port first gets it. So SX Studio
/// opens it before ShowXpress starts, and ShowXpress shows a harmless
/// "ArtNet listen error" and sends anyway.
class UdpArtNetSource implements ArtNetSource {
  UdpArtNetSource._(this._socket) {
    _socket.listen((ev) {
      if (ev != RawSocketEvent.read) return;
      final d = _socket.receive();
      if (d == null) return;
      final f = parseArtDmx(d.data);
      if (f != null) _out.add(f);
    });
  }

  /// Throws a [ToolError] when the port can't be opened.
  static Future<ArtNetSource> bind(int port) async {
    try {
      return UdpArtNetSource._(await RawDatagramSocket.bind(InternetAddress.anyIPv4, port, reuseAddress: true));
    } on SocketException catch (e) {
      final code = e.osError?.errorCode ?? 0;
      // 10013 and 10048 on Windows, 48 (macOS) and 98 (Linux): someone else holds the port
      if (const {10013, 10048, 48, 98}.contains(code)) throw ToolError(portTaken);
      throw ToolError("SX Studio can't listen for Art-Net on port $port: ${e.osError?.message ?? e.message}");
    }
  }

  /// The refusal when ShowXpress got the port first.
  static const portTaken =
      'ShowXpress opened before SX Studio could listen, so it holds the Art-Net port. '
      'Close ShowXpress (save first) and press Start again: SX Studio listens first, then opens ShowXpress itself.';

  final RawDatagramSocket _socket;
  final _out = StreamController<({int universe, Uint8List data})>.broadcast();

  @override
  Stream<({int universe, Uint8List data})> get frames => _out.stream;

  @override
  Future<void> close() async {
    _socket.close();
    await _out.close();
  }
}

/// Presses or releases ShowXpress buttons. [RemoteAction.off] releases everything.
typedef SxPress = Future<RemoteState> Function(RemoteAction action, List<String> titles, {bool solo});

/// Runs output comparisons one at a time and keeps the last one's results.
class CompareRunner {
  CompareRunner({
    required this.show,
    required this.settingsFolder,
    required this.press,
    required this.busy,
    this.launch = _noLaunch,
    this.listen = UdpArtNetSource.bind,
    this.settle = const Duration(seconds: 2),
    this.openWait = const Duration(minutes: 3),
    this.warm = const Duration(seconds: 5),
    this.retry = const Duration(seconds: 2),
    this.keepRuns = 5,
  });

  static Future<ToolResult> _noLaunch() async => const ToolResult.failed('ShowXpress is not installed on this computer.');

  final ShowEnv Function() show;
  final String settingsFolder;
  final SxPress press;

  /// Why a run can't start now (something else plays the lights), '' when it can.
  final String Function() busy;
  final Future<ArtNetSource> Function(int port) listen;

  /// Opens ShowXpress, after SX Studio holds the Art-Net port.
  final Future<ToolResult> Function() launch;

  /// How long ShowXpress gets to open and answer the remote, how long it
  /// then gets to start its DMX, and how often it is asked meanwhile.
  final Duration openWait, warm, retry;

  /// The pause after all off, before each press.
  final Duration settle;

  /// How many runs' folders are kept.
  final int keepRuns;

  bool _running = false, _stop = false;
  String _now = '', _stage = '', _error = '', _when = '', _folder = '';
  int _done = 0, _total = 0, _secs = 20;
  List<CompareResult>? _results;
  Future<void>? _run;

  String get _runs => p.join(settingsFolder, 'compare', 'runs');

  List<CompareButton> _buttons = const [];
  String _buttonsKey = '';

  /// [compareButtons], read again only when live.ini or fixtures.ini changed.
  List<CompareButton> _buttonsOf(ShowEnv env) {
    String stamp(String rel) {
      final f = env.file(rel);
      return f.existsSync() ? '${f.lastModifiedSync().millisecondsSinceEpoch}' : '-';
    }

    final key = '${env.root}|${stamp('Live/live.ini')}|${stamp('fixtures.ini')}';
    if (key != _buttonsKey) {
      _buttons = compareButtons(env);
      _buttonsKey = key;
    }
    return _buttons;
  }

  /// The run going on now, for tests.
  Future<void> get done => _run ?? Future.value();

  /// What the screen shows.
  CompareInfo info() {
    final env = show();
    if (_results == null) _loadLast();
    return CompareInfo(
      sxOpen: env.sxRunning(),
      artNetOn: sxSendsArtNet(env),
      artNetChanged: sxArtNetChanged(settingsFolder),
      running: _running,
      now: _now,
      stage: _stage,
      done: _done,
      total: _total,
      error: _error,
      secs: _secs,
      buttons: _buttonsOf(env),
      results: _results ?? const [],
      when: _when,
      folder: _folder,
    );
  }

  /// Starts comparing [titles], [secs] seconds each. Throws a [ToolError]
  /// when it can't start.
  Future<CompareInfo> start(List<String> titles, int secs) async {
    if (_running) throw ToolError('A comparison is already running.');
    final env = show();
    final why = busy();
    if (why.isNotEmpty) throw ToolError(why);
    if (!sxSendsArtNet(env)) throw ToolError('ShowXpress is not set to send Art-Net yet. Set it up here first, with ShowXpress closed.');
    final want = [for (final t in titles) t.trim()].where((t) => t.isNotEmpty).toList();
    if (want.isEmpty) throw ToolError('Pick at least one button.');
    final player = PlayerUnderTest(env.root); // throws when the show has no fixtures
    final source = await listen(_artNetPort(env));
    final open = env.sxRunning();
    _running = true;
    _stop = false;
    _error = '';
    _now = '';
    _done = 0;
    _total = want.length;
    _secs = secs.clamp(3, 120);
    _results = [];
    final now = env.now();
    _when = now.toIso8601String().substring(0, 19);
    final stamp = _when.replaceAll(':', '').replaceAll('T', '_');
    _folder = p.join(_runs, stamp);
    Directory(_folder).createSync(recursive: true);
    _run = _go(player, source, want, launchFirst: !open).whenComplete(() async {
      await source.close();
      _running = false;
      _now = '';
      _stage = '';
      _prune();
    });
    return info();
  }

  /// Stops after the button being recorded now. Needs no show, so the
  /// engine can call it when it stops, with or without one.
  void stop() => _stop = true;

  /// Opens ShowXpress and waits until it answers the remote, then gives it
  /// [warm] to start its DMX. False when [_error] says why not.
  Future<bool> _openSx() async {
    _stage = 'Opening ShowXpress. If it shows an ArtNet listen error, click OK there.';
    final r = await launch();
    if (!r.ok) {
      _error = r.error.isEmpty ? "ShowXpress didn't open." : r.error;
      return false;
    }
    final sw = Stopwatch()..start();
    while (!_stop) {
      final s = await press(RemoteAction.state, const []);
      if (s.connected) break;
      if (sw.elapsed >= openWait) {
        _error = "ShowXpress didn't answer within ${openWait.inMinutes} minutes. If it shows a message, click OK there, then press Start again.";
        return false;
      }
      await Future<void>.delayed(retry);
    }
    if (_stop) return false;
    _stage = 'ShowXpress is open. Starting.';
    await Future<void>.delayed(warm);
    _stage = '';
    return true;
  }

  Future<void> _go(PlayerUnderTest player, ArtNetSource source, List<String> titles, {bool launchFirst = false}) async {
    final last = <int, Uint8List>{};
    final frames = <int, List<RecordedFrame>>{};
    var recording = false, heard = 0;
    final sw = Stopwatch();
    final sub = source.frames.listen((f) {
      heard++;
      final before = last[f.universe];
      last[f.universe] = f.data;
      if (!recording) return;
      if (before != null && _same(before, f.data) && (frames[f.universe]?.isNotEmpty ?? false)) return;
      (frames[f.universe] ??= []).add(RecordedFrame(sw.elapsedMilliseconds, f.data));
    });
    try {
      if (launchFirst && !await _openSx()) {
        _save();
        return;
      }
      for (final t in titles) {
        if (_stop) break;
        _now = t;
        final off = await press(RemoteAction.off, const []);
        if (!off.connected) {
          _error = off.error.isEmpty ? "ShowXpress isn't answering." : off.error;
          break;
        }
        await Future<void>.delayed(settle);
        frames.clear();
        sw
          ..reset()
          ..start();
        recording = true;
        final pressed = press(RemoteAction.press, [t], solo: true);
        await Future<void>.delayed(Duration(seconds: _secs));
        recording = false;
        final r = await pressed;
        await press(RemoteAction.release, [t]);
        if (r.missing.isNotEmpty) {
          _results!.add(CompareResult(title: t, verdict: 'NOT COMPARED', note: 'ShowXpress has no button called $t.'));
        } else {
          _results!.add(_judge(player, t, frames));
        }
        _done++;
        _save();
        if (heard == 0) {
          _error = 'No Art-Net came from ShowXpress. Check that its DMX interface is plugged in, and that it was opened after Art-Net was set up.';
          break;
        }
      }
    } on Object catch (e) {
      _error = e is ToolError ? e.message : 'The comparison stopped: $e';
    } finally {
      await sub.cancel();
      try {
        await press(RemoteAction.off, const []);
      } on Object {
        // ShowXpress went away; nothing to release
      }
      _save();
    }
  }

  CompareResult _judge(PlayerUnderTest player, String title, Map<int, List<RecordedFrame>> frames) {
    final universes = frames.keys.toList()..sort();
    final when = _when.isEmpty ? '-' : _when;
    final parts = <OutputComparison>[];
    for (final u in universes) {
      final rec = DmxRecording(title: title, frames: frames[u]!, universe: u, when: when);
      final name = universes.length == 1 ? rec.fileName : '${rec.fileName.substring(0, rec.fileName.length - 4)} u$u.rec';
      writeTextSafely(p.join(_folder, name), rec.format(), bom: false);
      if (u < player.universes) parts.add(player.compare(rec));
    }
    if (parts.isEmpty) {
      return CompareResult(
        title: title,
        verdict: 'NOT COMPARED',
        note: 'ShowXpress sent nothing after the press: the button changes no channel, or Art-Net is not reaching SX Studio.',
      );
    }
    final verdict = parts.any((c) => c.frames == 0)
        ? 'NOT COMPARED'
        : parts.every((c) => c.diffs.isEmpty)
        ? 'MATCH'
        : 'DIFFERENT';
    return CompareResult(
      title: title,
      verdict: verdict,
      channels: parts.fold(0, (n, c) => n + c.diffs.length),
      note: parts.map((c) => c.note).firstWhere((n) => n.isNotEmpty, orElse: () => ''),
      report: parts.map((c) => c.report()).join('\n'),
    );
  }

  void _save() {
    if (_folder.isEmpty || _results == null) return;
    final res = _results!;
    writeTextSafely(
      p.join(_folder, 'results.json'),
      jsonEncode({
        'when': _when,
        'secs': _secs,
        'error': _error,
        'results': [for (final r in res) r.toJson()],
      }),
      bom: false,
    );
    final txt = StringBuffer('SX Player against ShowXpress, $_when, $_secs s per button\r\n');
    final m = res.where((r) => r.verdict == 'MATCH').length, d = res.where((r) => r.verdict == 'DIFFERENT').length;
    txt.write('$m match, $d different, ${res.length - m - d} not compared\r\n');
    if (_error.isNotEmpty) txt.write('Stopped: $_error\r\n');
    for (final r in res) {
      txt.write('\r\n${r.report.isEmpty ? '${r.title}: ${r.verdict}\n  ${r.note}\n' : r.report}'.replaceAll(RegExp(r'(?<!\r)\n'), '\r\n'));
    }
    writeTextSafely(p.join(_folder, 'report.txt'), txt.toString(), bom: false);
  }

  /// The last run's results, read back after a restart.
  void _loadLast() {
    _results = [];
    final d = Directory(_runs);
    if (!d.existsSync()) return;
    final runs = d.listSync().whereType<Directory>().toList()..sort((a, b) => a.path.compareTo(b.path));
    for (final r in runs.reversed) {
      final f = File(p.join(r.path, 'results.json'));
      if (!f.existsSync()) continue;
      try {
        final j = jsonDecode(f.readAsStringSync());
        if (j is! Map) continue;
        final json = j.cast<String, Object?>();
        _results = json.list('results', CompareResult.fromJson);
        _when = json.str('when');
        _secs = json.integer('secs') == 0 ? 20 : json.integer('secs');
        _error = json.str('error');
        _folder = r.path;
        return;
      } on Object {
        continue;
      }
    }
  }

  void _prune() {
    final d = Directory(_runs);
    if (!d.existsSync()) return;
    final runs = d.listSync().whereType<Directory>().toList()..sort((a, b) => a.path.compareTo(b.path));
    for (final r in runs.take(math.max(0, runs.length - keepRuns))) {
      try {
        r.deleteSync(recursive: true);
      } on FileSystemException {
        // in use; next time
      }
    }
  }
}

/// The live buttons, in board order, with what kind of thing each plays.
List<CompareButton> compareButtons(ShowEnv env) {
  final List<LiveButton> buttons;
  try {
    buttons = LiveInfo.read(env).buttons;
  } on Object {
    return const [];
  }
  PlayerUnderTest? player;
  try {
    player = PlayerUnderTest(env.root);
  } on Object {
    player = null;
  }
  final seen = <String>{};
  return [
    for (final b in buttons)
      if (b.title.trim().isNotEmpty && seen.add(b.title.trim().toLowerCase()))
        CompareButton(title: b.title.trim(), page: b.pageName, kind: player?.kindOf(b.title.trim()) ?? ''),
  ];
}

int _artNetPort(ShowEnv env) {
  try {
    final m = RegExp(r'^ARTNETPORT = (\d+)', multiLine: true, caseSensitive: false).firstMatch(readText(p.join(p.dirname(p.dirname(env.root)), 'param.ini')));
    return m == null ? 6454 : int.parse(m[1]!);
  } on FileSystemException {
    return 6454;
  }
}

bool _same(Uint8List a, Uint8List b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
