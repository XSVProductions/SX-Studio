import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:args/args.dart';
import 'package:path/path.dart' as p;
import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart' as shelf_io;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/dmx/artnet.dart';
import 'package:sx_engine/src/player/player_files.dart' show readPlayerPatch;
import 'package:sx_engine/src/viz/stream.dart';
import 'package:sx_engine/src/viz/venue_store.dart';
import 'package:sx_engine/sx_engine.dart';

const _tickUs = 25000;

/// Summarizes timestamps of successive packets on the 25 ms player cadence.
/// A gap estimates missed periods by rounding to the nearest nominal tick.
({double p50, double p95, double p99, double max, int missedTicks}) summarizeTiming(List<int> timestampsUs) {
  if (timestampsUs.length < 2) throw ArgumentError('At least two packet timestamps are required.');
  final intervals = <int>[];
  var missed = 0;
  for (var i = 1; i < timestampsUs.length; i++) {
    final gap = timestampsUs[i] - timestampsUs[i - 1];
    if (gap < 0) throw ArgumentError('Packet timestamps must be in arrival order.');
    intervals.add(gap);
    final periods = (gap / _tickUs).round();
    if (periods > 1) missed += periods - 1;
  }
  intervals.sort();
  double percentile(double fraction) => intervals[(intervals.length * fraction).ceil() - 1] / 1000;
  return (p50: percentile(.50), p95: percentile(.95), p99: percentile(.99), max: intervals.last / 1000, missedTicks: missed);
}

/// Runs the SX Player with a loopback-only output and logs its send cadence.
Future<void> main(List<String> args) async {
  final parser = ArgParser()
    ..addFlag('help', abbr: 'h', negatable: false, help: 'Show options.')
    ..addOption('show', valueHelp: 'path', help: 'Required. Path to a disposable show copy.')
    ..addOption('sxshow', valueHelp: 'path', help: 'Optional .sxshow inside the show copy to play from.')
    ..addOption('seconds', defaultsTo: '60', help: 'Measurement duration, after a two-second warm-up.')
    ..addFlag('stream-viewer', negatable: false, help: 'Connect a loopback viewer to the actual P1 WebSocket and acknowledge each decoded frame.')
    ..addMultiOption('look', splitCommas: false, help: 'Optional SX Player button title to turn on. Repeat for several looks.');
  try {
    final options = parser.parse(args);
    if (options.flag('help')) {
      stdout.writeln(parser.usage);
      return;
    }
    final show = options.option('show');
    final seconds = int.tryParse(options.option('seconds')!);
    if (options.rest.isNotEmpty || show == null || show.isEmpty || seconds == null || seconds <= 0) {
      throw const FormatException('Pass --show and a positive whole number of --seconds.');
    }
    await _measure(
      p.normalize(p.absolute(show)),
      options.option('sxshow'),
      Duration(seconds: seconds),
      options.multiOption('look'),
      streamViewer: options.flag('stream-viewer'),
    );
  } on Object catch (error) {
    stderr.writeln(error);
    exitCode = 1;
  }
}

Future<void> _measure(String show, String? showFile, Duration duration, List<String> looks, {required bool streamViewer}) async {
  final patchFile = p.join(show, 'fixtures.ini');
  if (!File(patchFile).existsSync()) throw const FormatException('The show copy has no fixtures.ini.');
  final sxShow = showFile == null ? null : p.normalize(p.absolute(showFile));
  if (sxShow != null && !p.isWithin(show, sxShow)) throw const FormatException('--sxshow must be inside the show copy.');
  final patch = sxShow == null ? readPlayerPatch(patchFile) : SxShow.read(sxShow).patch;
  final fixture = patch.entries.where((entry) => entry.value > 0 && entry.value < dmxFrameSize && entry.value % 512 != 0).firstOrNull;
  if (fixture == null) throw const FormatException('The show copy needs a fixture address with two consecutive slots in one universe.');
  final universe = (fixture.value - 1) ~/ 512;

  final socket = await RawDatagramSocket.bind(InternetAddress.loopbackIPv4, 0);
  Directory? temp;
  SxPlayer? player;
  _TimingViewer? viewer;
  try {
    temp = await Directory.systemTemp.createTemp('sx-viz-timing-');
    final scene = File(p.join(temp.path, 'timing_probe.scex'));
    await scene.writeAsString(_probeScene(fixture.key));

    final clock = Stopwatch()..start();
    final timestamps = <int>[];
    var startsAt = 0;
    var endsAt = 0;
    var previousSequence = 0;
    var sequenceGaps = 0;
    var warmupPackets = 0;
    final receive = socket.listen((event) {
      if (event != RawSocketEvent.read) return;
      while (true) {
        final packet = socket.receive();
        if (packet == null) break;
        final now = clock.elapsedMicroseconds;
        final frame = parseArtDmx(packet.data);
        if (frame == null) continue;
        if (endsAt == 0 || now < startsAt) {
          if (frame.universe == universe) warmupPackets++;
          continue;
        }
        if (now >= endsAt) continue;
        if (frame.universe == universe) timestamps.add(now);
        final sequence = packet.data[12];
        if (previousSequence > 0 && sequence > 0) {
          sequenceGaps += (sequence - previousSequence - 1) % 255;
        }
        previousSequence = sequence;
      }
    });

    try {
      player = await SxPlayer.start(
        PlayerConfig(
          show: show,
          sxShow: sxShow,
          dmx: ArtNetSpec(host: InternetAddress.loopbackIPv4.address, count: universe + 1, port: socket.port),
        ),
      );
      for (final look in looks) {
        player.send(TitleOnCommand(look));
        await _waitForCommand(player);
      }
      const slot = 'x999_b1';
      player.send(
        AddButtonCommand(
          ExtraButton(sec: slot, group: 1999, swap: false, fader: -1, bpm: false, flash: false, beats: 0, path: scene.path, title: 'P0 Timing Probe'),
        ),
      );
      player.send(const SetOnCommand(slot));
      await _waitForCommand(player);
      if (streamViewer) viewer = await _TimingViewer.connect(player, show, temp.path);

      stdout.writeln('Loopback Art-Net timing, universe ${universe + 1}, ${duration.inSeconds}s after warm-up. No lighting interface opened.');
      final beforeWarmup = warmupPackets;
      await Future<void>.delayed(const Duration(seconds: 2));
      if (warmupPackets - beforeWarmup < 10) {
        throw StateError('The probe is not changing DMX. Check the player status and the show copy.');
      }
      startsAt = clock.elapsedMicroseconds;
      endsAt = startsAt + duration.inMicroseconds;
      final initialFrames = viewer?.frames ?? 0;
      await Future<void>.delayed(duration);

      final timing = summarizeTiming(timestamps);
      stdout.writeln('Packets: ${timestamps.length} / about ${duration.inMicroseconds ~/ _tickUs} expected; intervals: ${timestamps.length - 1}');
      stdout.writeln(
        'p50 ${timing.p50.toStringAsFixed(3)} ms, p95 ${timing.p95.toStringAsFixed(3)} ms, '
        'p99 ${timing.p99.toStringAsFixed(3)} ms, max ${timing.max.toStringAsFixed(3)} ms',
      );
      stdout.writeln('Missed ticks (estimated from long gaps): ${timing.missedTicks}; UDP sequence gaps: $sequenceGaps');
      if (viewer case final current?) {
        final viewed = current.frames - initialFrames;
        if (viewed == 0) throw StateError('The WebSocket viewer got no fixture frames.');
        stdout.writeln('Visualiser WebSocket: $viewed full frames acknowledged, ${current.slots} fixture slots.');
      }
    } finally {
      await receive.cancel();
    }
  } finally {
    try {
      await viewer?.stop();
    } finally {
      try {
        await player?.stop();
      } finally {
        socket.close();
        await temp?.delete(recursive: true);
      }
    }
  }
}

class _TimingViewer {
  _TimingViewer(this._server, this._stream, this._socket);

  final HttpServer _server;
  final VizStream _stream;
  final WebSocket _socket;
  int slots = 0, frames = 0;
  bool _stopping = false;

  static Future<_TimingViewer> connect(SxPlayer player, String show, String temp) async {
    final stream = VizStream(VizVenueStore(temp), show: () => ShowEnv(show), player: () => player, touch: () {});
    final server = await shelf_io.serve(
      (request) => '/${request.url.path}' == VizStream.path ? stream.upgrade(request, phone: false) : Response.notFound(''),
      InternetAddress.loopbackIPv4,
      0,
    );
    try {
      final ticket = stream.mint((venueId: null, rigId: null), phone: false);
      final base = Uri.parse('http://127.0.0.1:${server.port}');
      final uri = base.resolve(ticket.str('streamPath')).replace(scheme: 'ws');
      final socket = await WebSocket.connect(uri.toString(), headers: {'Origin': base.origin});
      final viewer = _TimingViewer(server, stream, socket);
      socket.listen(viewer._accept);
      return viewer;
    } on Object {
      stream.stop();
      await server.close(force: true);
      rethrow;
    }
  }

  void _accept(Object? value) {
    if (_stopping) return;
    if (value case final String text) {
      final Object? decoded = jsonDecode(text);
      if (decoded is! Json || decoded['type'] != 'scene') return;
      slots = decoded.obj('scene').list('fixtures', (j) => j).length;
      _socket.add(jsonEncode({'type': 'scene.ack', 'generation': decoded['generation'], 'patchRevision': decoded['patchRevision']}));
    } else if (value case final List<int> incoming when incoming.length >= 32) {
      final bytes = incoming is Uint8List ? incoming : Uint8List.fromList(incoming);
      final frame = ByteData.sublistView(bytes);
      if (frame.getUint32(0, Endian.little) != 0x5a565853 || bytes.length != 32 + slots * 64) return;
      frames++;
      _socket.add(jsonEncode({'type': 'frame.ack', 'sequence': frame.getUint32(8, Endian.little), 'generation': frame.getUint32(22, Endian.little)}));
    }
  }

  Future<void> stop() async {
    _stopping = true;
    _stream.stop();
    await _socket.close();
    await _server.close(force: true);
  }
}

Future<void> _waitForCommand(SxPlayer player) async {
  final wait = Stopwatch()..start();
  while (!player.caughtUp && player.running && wait.elapsed < const Duration(seconds: 3)) {
    await Future<void>.delayed(const Duration(milliseconds: 20));
  }
  if (!player.running || !player.caughtUp) throw StateError('The SX Player did not acknowledge a timing command.');
  final error = player.status?['err'];
  if (error is String && error.isNotEmpty) throw StateError(error);
}

// Art-Net sends changed values and otherwise sends a periodic keep-alive.
// A two-channel triangle changes each scheduled tick, including at corners.
String _probeScene(String numericId) {
  final steps = [
    for (final (x, y) in [(255, 0), (255, 255), (0, 0)])
      '<Step length="20"><Fixture id="$numericId">'
          '<Channel index="0" value="$x" fade="1"/><Channel index="1" value="$y" fade="1"/>'
          '</Fixture></Step>',
  ].join();
  return '<Scene><Steps>$steps</Steps></Scene>';
}
