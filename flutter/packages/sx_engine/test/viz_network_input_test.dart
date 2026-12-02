import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart' as shelf;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/dmx/artnet.dart';
import 'package:sx_engine/src/dmx/artnet_origins.dart';
import 'package:sx_engine/src/dmx/sacn.dart';
import 'package:sx_engine/src/viz/frame.dart';
import 'package:sx_engine/src/viz/network_input.dart';
import 'package:sx_engine/src/viz/stream.dart';
import 'package:sx_engine/src/viz/venue_store.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  late ArtNetOrigins origins;
  late VizNetworkInput network;
  late RawDatagramSocket a, b;
  final loopback = InternetAddress.loopbackIPv4;

  setUp(() async {
    origins = ArtNetOrigins();
    network = VizNetworkInput(ownsArtNetPort: origins.contains, artPort: 0, streamingPort: 0);
    a = await RawDatagramSocket.bind(loopback, 0);
    b = await RawDatagramSocket.bind(loopback, 0);
  });

  tearDown(() {
    a.close();
    b.close();
    network.close();
    origins.close();
  });

  test('Art-Net maps selected universes in order and filters this application, not a same-laptop console', () async {
    await network.listen(const VizInputSettings(mode: VizInputMode.artnet, artnetUniverses: [31, 8]));
    final port = network.boundPort(VizInputMode.artnet)!;
    final output = await ArtNetDmx.open(host: loopback.address, first: 31, count: 1, port: port, originRelay: origins.relay);
    addTearDown(output.close);
    output.send(Uint8List(dmxFrameSize)..[0] = 230);
    a.send(artDmxPacket(Uint8List.fromList([99, 0]), universe: 10), loopback, port);
    await Future<void>.delayed(const Duration(milliseconds: 60));
    expect(network.frame(VizInputMode.artnet), isNull);

    a.send(artDmxPacket(Uint8List.fromList([55, 60]), universe: 8, sequence: 1), loopback, port);
    await _waitFor(() => network.frame(VizInputMode.artnet)?.universeMask == 2);
    a.send(artDmxPacket(Uint8List.fromList([120, 44]), universe: 31, sequence: 2), loopback, port);
    await _waitFor(() => network.frame(VizInputMode.artnet)?.universeMask == 3);
    b.send(artDmxPacket(Uint8List.fromList([128, 255]), universe: 31), loopback, port);
    a.send(artDmxPacket(Uint8List.fromList([1, 2]), universe: 31, sequence: 1), loopback, port);
    await Future<void>.delayed(const Duration(milliseconds: 60));
    final frame = network.frame(VizInputMode.artnet)!;
    expect(frame.name, 'Art-Net 127.0.0.1');
    expect(frame.bytes.sublist(0, 2), [120, 44]);
    expect(frame.bytes.sublist(512, 514), [55, 60]);
  });

  test('sACN shows the source, uses priority, merges on request and honours stream termination', () async {
    await network.listen(const VizInputSettings(mode: VizInputMode.sacn, sacnUniverses: [7], merge: true));
    final port = network.boundPort(VizInputMode.sacn)!;
    a.send(_sacn([255, 255], cid: sacnCid(), name: 'Our other label', priority: 200), loopback, port);
    a.send(_sacn([255, 255], cid: sacnCid('different'), name: sacnSourceName, priority: 200), loopback, port);
    a.send(_sacn([10, 130], cid: sacnCid('a'), name: 'Desk A', priority: 130), loopback, port);
    b.send(_sacn([110, 7], cid: sacnCid('b'), name: 'Desk B', priority: 130), loopback, port);
    b.send(_sacn([255, 255], cid: sacnCid('lower'), name: 'Lower', priority: 120), loopback, port);
    await _waitFor(() {
      final name = network.frame(VizInputMode.sacn)?.name ?? '';
      return name.contains('Desk A') && name.contains('Desk B');
    });
    expect(network.frame(VizInputMode.sacn)!.bytes.sublist(0, 2), [110, 130]);
    b.send(_sacn([0, 0], cid: sacnCid('b'), name: 'Desk B', priority: 130, terminated: true), loopback, port);
    await _waitFor(() => network.frame(VizInputMode.sacn)?.name == 'sACN Desk A');
    expect(network.frame(VizInputMode.sacn)!.bytes.sublist(0, 2), [10, 130]);
  });

  test('the external listener can share a port with another sharing socket', () async {
    final shared = await RawDatagramSocket.bind(InternetAddress.anyIPv4, 0, reuseAddress: true, reusePort: Platform.isMacOS);
    addTearDown(shared.close);
    final receiver = VizNetworkInput(ownsArtNetPort: origins.contains, artPort: shared.port);
    addTearDown(receiver.close);
    await receiver.listen(const VizInputSettings(mode: VizInputMode.artnet));
    expect(receiver.boundPort(VizInputMode.artnet), shared.port);
    expect(receiver.errorFor(VizInputMode.artnet), isNull);
    await receiver.listen(const VizInputSettings());
    expect(receiver.boundPort(VizInputMode.artnet), isNull);
    expect(shared.port, greaterThan(0));
  });

  test('external DMX publishes after scene ACK without a player and leaves unreceived universes dark', () async {
    final root = Directory.systemTemp.createTempSync('sx_viz_external_');
    addTearDown(() => root.deleteSync(recursive: true));
    Directory(p.join(root.path, 'fixtures')).createSync();
    File(p.join(root.path, 'fixtures', 'LED.txt')).writeAsStringSync('Channel = dimmer\n');
    File(p.join(root.path, 'fixtures.ini')).writeAsStringSync('''
[Fixture1]
address = 1
id = 100
model = LED
name = Front
[Fixture2]
address = 513
id = 200
model = LED
name = Back
''');
    final stream = VizStream(
      VizVenueStore(root.path),
      show: () => ShowEnv(root.path),
      player: () => null,
      touch: () {},
      network: network,
      input: const VizInputSettings(mode: VizInputMode.artnet, artnetUniverses: [3, 5]),
    );
    final server = await shelf.serve((Request request) => stream.upgrade(request, phone: false), loopback, 0);
    addTearDown(() async {
      stream.stop();
      await server.close(force: true);
    });
    final ticket = stream.mint((venueId: null, rigId: null), phone: false);
    final base = Uri.parse('http://127.0.0.1:${server.port}');
    final ws = await WebSocket.connect(base.resolve(ticket.str('streamPath')).replace(scheme: 'ws').toString(), headers: {'Origin': base.origin});
    final messages = StreamIterator<Object?>(ws);
    addTearDown(() async {
      await messages.cancel();
      await ws.close();
    });
    final idle = await _message(messages, 'scene');
    _ack(ws, idle);
    expect((await _message(messages, 'status')).str('message'), 'Waiting for Art-Net.');
    await _waitFor(() => network.boundPort(VizInputMode.artnet) != null);
    a.send(artDmxPacket(Uint8List.fromList([127, 0]), universe: 5), loopback, network.boundPort(VizInputMode.artnet)!);
    final live = await _message(messages, 'scene');
    expect(live.integer('generation'), isNot(idle.integer('generation')));
    _ack(ws, live);
    expect((await _message(messages, 'status')).str('message'), 'Art-Net 127.0.0.1');
    while (await messages.moveNext().timeout(const Duration(seconds: 3))) {
      final value = messages.current;
      if (value is! List<int>) continue;
      final binary = ByteData.sublistView(Uint8List.fromList(value));
      expect(binary.getUint32(32, Endian.little) & VizFlags.valid, 0);
      expect(binary.getUint32(96, Endian.little) & VizFlags.valid, VizFlags.valid);
      expect(binary.getFloat32(108, Endian.little), closeTo(127 / 255, .0001));
      return;
    }
    fail('No binary external frame.');
  });

  test('the viz input API saves to settings and defaults to SX Player', () async {
    final root = Directory.systemTemp.createTempSync('sx_viz_input_settings_');
    addTearDown(() => root.deleteSync(recursive: true));
    final settings = p.join(root.path, 'settings');
    final engine = Engine(EngineConfig(port: 0, token: 'test', showPath: root.path, settingsDir: settings, dmx: const FakeDmxSpec()));
    await engine.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(() async {
      client.close();
      await engine.stop();
    });
    expect((await client.vizInput()).mode, VizInputMode.player);
    expect((await client.vizInput()).merge, false);
    final chosen = await client.saveVizInput(const VizInputSettings(mode: VizInputMode.auto, artnetUniverses: [8, 3]));
    expect(chosen.artnetUniverses, [8, 3]);
    expect(chosen.mode, VizInputMode.auto);
    expect(File(p.join(settings, 'viz', 'input.json')).existsSync(), true);
    expect(File(p.join(root.path, 'fixtures.ini')).existsSync(), false);
    await expectLater(client.saveVizInput(const VizInputSettings(sacnUniverses: [0])), throwsA(isA<ApiException>()));
    expect((await client.vizInput()).mode, VizInputMode.auto);
  });
}

Uint8List _sacn(List<int> bytes, {required List<int> cid, required String name, required int priority, bool terminated = false}) {
  final packet = sacnPacket(Uint8List.fromList(bytes), universe: 7, cid: cid, terminated: terminated);
  final text = utf8.encode(name);
  return packet
    ..fillRange(44, 108, 0)
    ..setRange(44, 44 + text.length, text)
    ..[108] = priority;
}

void _ack(WebSocket ws, Json scene) => ws.add(jsonEncode({'type': 'scene.ack', 'generation': scene['generation'], 'patchRevision': scene['patchRevision']}));

Future<Json> _message(StreamIterator<Object?> stream, String type) async {
  while (await stream.moveNext().timeout(const Duration(seconds: 3))) {
    if (stream.current case final String text) {
      final message = jsonDecode(text) as Json;
      if (message['type'] == type) return message;
    }
  }
  throw StateError('No $type message.');
}

Future<void> _waitFor(bool Function() condition) async {
  final timeout = Stopwatch()..start();
  while (!condition()) {
    if (timeout.elapsedMilliseconds > 2000) fail('Expected network state did not arrive.');
    await Future<void>.delayed(const Duration(milliseconds: 10));
  }
}
