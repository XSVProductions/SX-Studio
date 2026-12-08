import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/viz/frame.dart';
import 'package:sx_engine/src/viz/profile.dart';
import 'package:sx_engine/src/viz/scene.dart';
import 'package:sx_engine/src/viz/venue_store.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _venueId = 'cbcf2e18-71e5-4e11-bb4a-db56e63a17cf';
const _fixture = (fixtureId: '100', member: 1);
const _profile = '''
ViewAnglePan = 540
ViewAngleTilt = 270
Channel = pan
Channel = upan
Channel = tilt
Channel = utilt
Channel = dimmer
Channel = color
 open,0,7 red/blue,8,19 rotate,20,255
Channel = color
 open,0,127 green,128,255
Channel = red
Channel = red
Channel = blue
Channel = shutter
 closed,0,3 strobe,4,127 pulse_strobe,128,191 random_strobe,192,223 open,224,255
Channel = zoom
''';

void main() {
  late Directory root;
  late String show;

  setUp(() {
    root = Directory.systemTemp.createTempSync('sx_viz_test_');
    show = p.join(root.path, 'show');
    Directory(p.join(show, 'fixtures')).createSync(recursive: true);
    Directory(p.join(show, 'Live')).createSync();
    _write(show, 'Live/live.ini', '[Live]\n');
    _write(show, 'fixtures/Hybrid.txt', _profile);
    _write(show, 'fixtures/UPLIGHT.txt', 'Channel = red\n');
    _write(show, 'fixtures.ini', '''
[Fixture1]
address = 8
id = 100
model = Hybrid
name = Truss head
quantity = 2
group = ad
[Fixture2]
address = 120
id = 200
model = UPLIGHT
name = Uplight
quantity = 1
group = Front, Dance floor
''');
  });

  tearDown(() => root.deleteSync(recursive: true));

  test('v1 encoder matches the shared little-endian frame byte for byte', () {
    final expected = jsonDecode(File('test/viz_golden/expected.json').readAsStringSync()) as Json;
    final states = expected.list(
      'records',
      (j) => FixtureState(
        flags: j.integer('flags'),
        panDeg: j.number('panDeg'),
        tiltDeg: j.number('tiltDeg'),
        dimmer: j.number('dimmer'),
        mix: (j['mix'] as List<Object?>).map((v) => (v as num).toDouble()).toList(),
        beamDeg: j.number('beamDeg'),
        wheel1: j.integer('wheel1'),
        wheel2: j.integer('wheel2'),
        shutter: VizShutter.values[j.integer('shutter')],
        rateHz: j.number('rateHz'),
        duty: j.number('duty'),
        anchorMs: j.integer('anchorMs'),
      ),
    );
    expect(
      encodeVizFrame(sequence: 17, clockMs: 1250.125, generation: 4, patchRevision: 9, states: states),
      File('test/viz_golden/frame.bin').readAsBytesSync(),
    );
  });

  test('ordered profiles retain repeats, keep fine bytes and hold shutter phase', () {
    final profile = VizProfile.parse('Hybrid', const LineSplitter().convert(_profile));
    final values = Uint8List.fromList([0, 128, 1, 127, 255, 128, 12, 130, 255, 0, 64, 66, 255]);
    final phase = VizShutterClock();
    final state = profile.decode(values, 2, false, phase, 800);
    expect(state.flags, VizFlags.valid | VizFlags.approximate | VizFlags.hidden | VizFlags.shutter | VizFlags.dimmer);
    expect(state.panDeg, closeTo(270 / 32767, .00001));
    expect(state.tiltDeg, closeTo(-135 / 32768, .00001));
    expect(state.dimmer, 128 / 255);
    expect(state.mix, [.5, 0, 64 / 255, 0, 0, 0]);
    expect(state.wheel1, 1);
    expect(state.wheel2, 1);
    expect(state.beamDeg, 4);
    expect(state.shutter, VizShutter.strobe);
    expect(state.anchorMs, 800);
    expect(profile.decode(values, 2, true, phase, 900).anchorMs, 800);
    values[11] = 0;
    final closed = profile.decode(values, 2, true, phase, 1000);
    expect(closed.shutter, VizShutter.closed);
    expect(closed.dimmer, state.dimmer);
    expect(closed.duty, 0);
    expect(profile.decode(values, 3, true, phase, 1000).flags & VizFlags.valid, 0);
  });

  test('prism fixture functions encode v1 bytes for circular, linear, static, spinning and off', () {
    final profile = VizProfile.parse(
      'Hybrid',
      const LineSplitter().convert('''
Channel = 8 facet prism
 no_function,0,7 8 facet prsim,8,12 right_rotate,13,130 left_rotate,131,247 8 facet prism,248,255
Channel = linear prism
 stop,0,7 6 facet linear prism 12.5_deg,8,12 right_rotate,13,130 left_rotate,131,247 6 facet linear prism,248,255
'''),
    );
    final clock = VizShutterClock();
    List<int> prism(int circular, int linear, {int address = 2}) {
      final state = profile.decode(Uint8List.fromList([255, circular, linear]), address, true, clock, 0);
      return encodeVizFrame(sequence: 1, clockMs: 0, generation: 1, patchRevision: 1, states: [state]).sublist(81, 84);
    }

    expect(prism(7, 0), [0, 0, 0]);
    expect(prism(8, 0), [8, 0, 0]);
    expect(prism(130, 0), [8, 0, 60]);
    expect(prism(247, 0), [8, 0, 196]);
    expect(prism(0, 8), [0x86, 50, 0]);
    expect(prism(0, 247), [0x86, 0, 196]);
    expect(prism(8, 8), [8, 0, 0]);
    expect(prism(8, 8, address: 3), [0, 0, 0]);
  });

  test('separate prism rotation applies only to an inserted prism', () {
    final profile = VizProfile.parse(
      'Spot',
      const LineSplitter().convert('''
Channel = prism
 open,0,7 prism_5,8,255
Channel = prism_rotate
 index,0,127 left_rotate_24rpm,128,255
'''),
    );
    final clock = VizShutterClock();
    FixtureState decode(int insert, int rotation) => profile.decode(Uint8List.fromList([insert, rotation]), 1, true, clock, 0);
    expect(decode(7, 255).prismFacets, 0);
    expect(decode(7, 255).prismSpinRpm, 0);
    expect(decode(8, 127).prismSpinRpm, 0);
    expect(decode(8, 128).prismFacets, 5);
    expect(decode(8, 128).prismSpinRpm, -24);
  });

  test('offline OFL dimensions and zoom do not replace the patched channel order', () {
    final ofl = OflFixture.parse('maker/hybrid', 'Maker', {
      'name': 'Hybrid',
      'physical': {
        'dimensions': [356, 610, 291],
        'bulb': {'lumens': 10250},
        'lens': {
          'degreesMinMax': [5, 32],
        },
      },
    });
    final profile = VizProfile.parse('Hybrid', const LineSplitter().convert(_profile), physical: ofl);
    final model = profile.modelJson('hybrid');
    expect(model['source'], 'ofl');
    expect(model['size'], [.356, .61, .291]);
    expect(model['maxFlux'], 10250);
    expect(model['minBeamDeg'], 5);
    expect(model['maxBeamDeg'], 32);
    expect(profile.channels[1].name, 'upan');
  });

  test('models distinguish hybrid, moving wash, profile spot and multi-cell strobe housings', () {
    Json model(String name, String profile) => VizProfile.parse(name, const LineSplitter().convert(profile)).modelJson('test');
    final hybrid = model('Intimidator Hybrid 140SR', 'Channel = pan\nChannel = tilt');
    expect(hybrid['category'], 'moving_head');
    expect(hybrid['fixtureType'], 'hybrid');
    expect(model('Head', 'ViewType = VIEW_TYPE_HEAD_WASH\nChannel = pan')['fixtureType'], 'moving_wash');
    expect(model('Ovation E-910FC (12CH)', 'Channel = dimmer')['fixtureType'], 'ellipsoidal');
    expect(model('RGBW Strobe', 'Channel = red\nChannel = red')['category'], 'strobe');
    expect(model('RGB Bar', 'Channel = red\nChannel = red')['category'], 'pixel_bar');
  });

  test('the SX patch supplies shared addresses and no ShowXpress position data', () {
    _write(show, 'flip_state.json', '{"heads":{"100":{"pan":true}}}');
    final patch = VizPatch.read(ShowEnv(show));
    final scene = VizScene(patch, null, null, 4);
    final metadata = scene.toJson().obj('scene');
    final slots = metadata.list('fixtures', (j) => j);
    expect(slots.map((j) => (j.str('fixtureId'), j.integer('member'), j.integer('address'))), [('100', 0, 8), ('100', 1, 8), ('200', 0, 120)]);
    expect(slots[0]['groups'], ['a', 'd']);
    expect(slots[2]['groups'], ['Front', 'Dance floor']);
    expect(slots[2]['rotation'], [1, 0, 0, 0]);
    expect(slots[2]['position'], [-18.288 * .46, 0, 0]);
    final structures = metadata.list('structures', (j) => j);
    expect(structures.map((structure) => structure.str('kind')), ['truss', 'truss', 'stage', 'booth']);
    for (var i = 0; i < 2; i++) {
      final truss = vizVector(structures[i], 'position'), size = vizVector(structures[i], 'size');
      expect(slots[i]['position'], [truss.x, truss.y - size.y / 2, truss.z]);
      expect(slots[i].str('placement'), 'approximate');
    }
    final bytes = Uint8List(dmxFrameSize)..[7] = 200;
    final states = scene.decode(bytes, 100);
    expect(states[0], same(states[1]));
    expect(states[0].panDeg, greaterThan(0), reason: 'Final DMX is already after any flip.');
    expect(patch.matches({'100': 8, '200': 120}), true);
    expect(patch.matches({'100': 19, '200': 120}), false);
  });

  test('venue round-trips measured placements and deletes recoverably', () {
    final store = VizVenueStore(root.path);
    final venue = _venue();
    expect(store.generation, 0);
    expect(store.list().list('venues', (j) => j), isEmpty);
    final saved = store.save(venue, 0);
    expect(saved.revision, 1);
    final reopened = store.read(_venueId)!;
    expect(reopened.toJson(), saved.toJson());
    final world = VizVenueGeometry(reopened).placementPose(reopened.rigs.single.placements[_fixture]!);
    expect(world.position.x, closeTo(2, 1e-9));
    expect(world.position.y, closeTo(2.8, 1e-9));
    expect(world.position.z, closeTo(-4, 1e-9));
    final patch = VizPatch.read(ShowEnv(show));
    final scene = VizScene(patch, reopened, reopened.rigs.single, 1).toJson().obj('scene');
    expect(scene.list('structures', (j) => j.str('id')), ['bar']);
    expect(scene.list('fixtures', (j) => j)[1]['position'], world.toJson()['position']);
    expect(() => store.save(venue, 0), throwsA(isA<VizRevisionConflict>()));
    expect(() => store.delete(_venueId, 0), throwsA(isA<VizRevisionConflict>()));
    expect(() => store.read('../other'), throwsFormatException);
    expect(store.generation, 1);
    expect(store.save(venue, 1).revision, 2);
    expect(store.read(_venueId)!.revision, 2);
    store.delete(_venueId, 2);
    expect(store.read(_venueId), isNull);
    expect(Directory(p.join(root.path, 'viz', 'venues', 'trash')).listSync(recursive: true).whereType<File>().single.path, endsWith('$_venueId.json'));
  });

  test('a cycle, a missing parent and an off-truss placement are rejected', () {
    final store = VizVenueStore(root.path);
    expect(() => store.save(_venue(parent: 'bar'), 0), throwsFormatException);
    expect(() => store.save(_venue(parent: 'missing'), 0), throwsFormatException);
    expect(() => store.save(_venue(distance: 10.1), 0), throwsFormatException);
    expect(store.list().list('venues', (j) => j), isEmpty);
  });

  test('routes isolate settings, and stream authenticates, gates samples and recovers from patch changes', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'viz-test', showPath: show, dmx: const FakeDmxSpec()));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'viz-test');
    final lab = e.find<LabPlayer>()!;
    addTearDown(() async {
      client.close();
      await e.stop();
    });
    writePlayFromShowFile(e.settingsFolder, false);
    final venue = _venue();
    final saved = await client.saveVizVenue(venue, 0);
    expect(saved.obj('venue').integer('revision'), 1);
    expect((await client.vizVenue(_venueId)).obj('venue').str('name'), 'Measured room');
    await expectLater(client.saveVizVenue(venue, 0), throwsA(isA<ApiException>().having((e) => e.message, 'message', contains('revision'))));
    expect((await client.vizScene(venueId: _venueId)).obj('scene').str('name'), 'Measured room');

    final ticket = await client.vizTicket(venueId: _venueId);
    final path = ticket.str('streamPath');
    final wsUri = client.base.resolve(path).replace(scheme: 'ws');
    await expectLater(WebSocket.connect(wsUri.toString(), headers: {'Origin': 'http://wrong.example'}), throwsA(isA<WebSocketException>()));
    final ws = await WebSocket.connect(wsUri.toString(), headers: {'Origin': client.base.origin});
    final messages = StreamIterator<Object?>(ws);
    addTearDown(() async {
      await messages.cancel();
      await ws.close();
    });
    expect((await _nextJson(messages, 'hello')).integer('tickHz'), 20);
    final first = await _nextJson(messages, 'scene');
    await expectLater(WebSocket.connect(wsUri.toString(), headers: {'Origin': client.base.origin}), throwsA(isA<WebSocketException>()));
    expect((await _nextJson(messages, 'status')).str('state'), 'idle');
    _sceneAck(ws, first);

    expect((await lab.start(show))['ok'], true);
    final player = lab.player!;
    final credit = player.sampleFrame();
    expect(player.sampleFrame(), same(credit));
    final sample = await credit;
    expect(sample!.bytes, hasLength(dmxFrameSize));
    expect(player.patch, {'100': 8, '200': 120});
    final running = await _nextJson(messages, 'scene');
    expect(running.integer('generation'), isNot(first.integer('generation')));
    final afterScene = messages.moveNext();
    final quiet = Object();
    expect(
      await Future.any<Object?>([afterScene.then((more) => more ? messages.current : null), Future.delayed(const Duration(milliseconds: 120), () => quiet)]),
      same(quiet),
      reason: 'A new generation must wait for scene.ack.',
    );
    _sceneAck(ws, running);
    expect(await afterScene.timeout(const Duration(seconds: 4)), true);
    expect((jsonDecode(messages.current! as String) as Json).str('state'), 'live');
    final frame = ByteData.sublistView(await _nextFrame(messages));
    expect(frame.getUint16(20, Endian.little), 3);
    expect(frame.getUint32(22, Endian.little), running.integer('generation'));
    await Future<void>.delayed(const Duration(milliseconds: 180));
    ws.add(jsonEncode({'type': 'frame.ack', 'generation': running.integer('generation'), 'sequence': frame.getUint32(8, Endian.little)}));
    final latest = ByteData.sublistView(await _nextFrame(messages));
    expect(latest.getUint32(8, Endian.little), greaterThan(frame.getUint32(8, Endian.little) + 1));

    final ini = File(p.join(show, 'fixtures.ini'));
    ini.writeAsStringSync(ini.readAsStringSync().replaceFirst('address = 8', 'address = 19'));
    final changed = await _nextJson(messages, 'scene');
    expect(changed.integer('patchRevision'), isNot(running.integer('patchRevision')));
    expect((await _nextJson(messages, 'status')).str('state'), 'patchMismatch');
    await lab.stop();
    expect(await player.sampleFrame(), isNull);
  });

  test('saving the pixel map sends viewers a fresh scene', () async {
    Directory(p.join(show, 'scenes')).createSync();
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'viz-test', showPath: show, dmx: const FakeDmxSpec()));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'viz-test');
    addTearDown(() async {
      client.close();
      await e.stop();
    });
    final ticket = await client.vizTicket();
    final wsUri = client.base.resolve(ticket.str('streamPath')).replace(scheme: 'ws');
    final ws = await WebSocket.connect(wsUri.toString(), headers: {'Origin': client.base.origin});
    final messages = StreamIterator<Object?>(ws);
    addTearDown(() async {
      await messages.cancel();
      await ws.close();
    });
    await _nextJson(messages, 'hello');
    final first = await _nextJson(messages, 'scene');
    _sceneAck(ws, first);

    final map = await client.pixelMap();
    await client.pixelMapReset(baseRevision: map.revision);
    final again = await _nextJson(messages, 'scene');
    expect(again.integer('generation'), isNot(first.integer('generation')));
  });

  test('the idle sample sends one virtual look and passes black through when the player starts', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'viz-test', showPath: show, dmx: const FakeDmxSpec()));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'viz-test');
    final lab = e.find<LabPlayer>()!;
    addTearDown(() async {
      client.close();
      await e.stop();
    });
    writePlayFromShowFile(e.settingsFolder, false);
    final ticket = await client.vizTicket();
    final uri = client.base.resolve(ticket.str('streamPath')).replace(scheme: 'ws');
    final ws = await WebSocket.connect(uri.toString(), headers: {'Origin': client.base.origin});
    final messages = StreamIterator<Object?>(ws);
    addTearDown(() async {
      await messages.cancel();
      await ws.close();
    });
    final scene = await _nextJson(messages, 'scene');
    final status = await _nextJson(messages, 'status');
    expect(status.str('state'), 'idle');
    expect(status.str('message'), contains('Sample lighting preview'));
    expect(lab.player, isNull);
    _sceneAck(ws, scene);
    final frame = ByteData.sublistView(await _nextFrame(messages));
    expect(frame.getUint32(22, Endian.little), scene.integer('generation'));
    expect(frame.getFloat32(32 + 12, Endian.little), closeTo(.65, .00001));
    ws.add(jsonEncode({'type': 'frame.ack', 'generation': scene.integer('generation'), 'sequence': frame.getUint32(8, Endian.little)}));
    final next = messages.moveNext();
    expect(await Future.any([next, Future.delayed(const Duration(milliseconds: 150), () => null)]), isNull);

    expect((await lab.start(show))['ok'], true);
    expect(await next.timeout(const Duration(seconds: 4)), true);
    final liveScene = jsonDecode(messages.current! as String) as Json;
    expect(liveScene.str('type'), 'scene');
    expect(liveScene.integer('generation'), isNot(scene.integer('generation')));
    _sceneAck(ws, liveScene);
    expect((await _nextJson(messages, 'status')).str('state'), 'live');
    final liveFrame = ByteData.sublistView(await _nextFrame(messages));
    expect(liveFrame.getFloat32(32 + 12, Endian.little), 0);
  });

  test('unpairing and disabling phone access revoke upgraded phone connections', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'viz-test', showPath: show, dmx: const FakeDmxSpec()));
    await e.start();
    e.phones.setOn(true);
    await e.setPhoneListener(true);
    addTearDown(e.stop);
    final laptop = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'viz-test');
    final phone = SxClient(Uri.parse('http://127.0.0.1:${e.phonePort}'), token: e.phones.key);
    addTearDown(laptop.close);
    addTearDown(phone.close);
    Future<WebSocket> connect(SxClient c) async {
      final ticket = await c.vizTicket();
      final uri = c.base.resolve(ticket.str('streamPath')).replace(scheme: 'ws');
      return WebSocket.connect(uri.toString(), headers: {'Origin': c.base.origin});
    }

    final phoneTicket = await phone.vizTicket();
    final wrong = laptop.base.resolve(phoneTicket.str('streamPath')).replace(scheme: 'ws');
    await expectLater(WebSocket.connect(wrong.toString(), headers: {'Origin': laptop.base.origin}), throwsA(isA<WebSocketException>()));
    final localView = await connect(laptop), phoneView = await connect(phone);
    final phoneClose = phoneView.drain<void>();
    final localMessages = StreamIterator<Object?>(localView);
    addTearDown(() async {
      await localMessages.cancel();
      await localView.close();
    });
    expect((await laptop.post('/api/phone/unpair', {}, (j) => j))['ok'], true);
    await phoneClose.timeout(const Duration(seconds: 3));
    expect(phoneView.closeCode, 4008);
    expect((await _nextJson(localMessages, 'hello')).str('source'), 'player');
    phone.token = e.phones.key;
    final fresh = await connect(phone), done = fresh.drain<void>();
    e.phones.setOn(false);
    await e.setPhoneListener(false);
    await done.timeout(const Duration(seconds: 3));
    expect(fresh.closeCode, 4008);
  });
}

void _write(String root, String relative, String content) => File(p.join(root, relative)).writeAsStringSync(content);

VizVenue _venue({String? parent, double distance = 4}) {
  const rotationY90 = (x: 0.0, y: .7071067811865476, z: 0.0, w: .7071067811865476);
  return VizVenue(
    _venueId,
    'Measured room',
    0,
    const VizRoom(18, 24, 4.5, 8, 8),
    [
      VizStructure(
        'bar',
        'Truss',
        VizStructureKind.truss,
        parent,
        const VizPose((x: 2, y: 3, z: 0), rotationY90),
        (x: 10, y: .3, z: .3),
        [const VizMount('line', vizIdentity, 10)],
      ),
    ],
    [
      VizRig('main', 'Main', 'sample', {
        _fixture: VizPlacement(1, const VizPose((x: 0, y: -.2, z: 0), (x: 0, y: 0, z: 0, w: 1)), VizAttachment('bar', 'line', distance), null),
      }),
    ],
    const [],
    const [],
  );
}

void _sceneAck(WebSocket ws, Json scene) =>
    ws.add(jsonEncode({'type': 'scene.ack', 'generation': scene['generation'], 'patchRevision': scene['patchRevision']}));

Future<Json> _nextJson(StreamIterator<Object?> stream, String type) async {
  while (await stream.moveNext().timeout(const Duration(seconds: 4))) {
    if (stream.current case final String text) {
      final value = jsonDecode(text) as Json;
      if (value['type'] == type) return value;
    }
  }
  throw StateError('Socket closed before $type.');
}

Future<Uint8List> _nextFrame(StreamIterator<Object?> stream) async {
  while (await stream.moveNext().timeout(const Duration(seconds: 4))) {
    if (stream.current case final List<int> bytes) return Uint8List.fromList(bytes);
  }
  throw StateError('Socket closed before a frame.');
}
