import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/tools/aim/aim_show.dart';
import 'package:sx_engine/src/viz/aim.dart';
import 'package:sx_engine/src/viz/profile.dart';
import 'package:sx_engine/src/viz/scene.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _a = (fixtureId: '100', member: 0), _other = (fixtureId: '100', member: 1);
const _venue = 'cbcf2e18-71e5-4e11-bb4a-db56e63a17cf';
const _target = (x: 0.0, y: 0.0, z: 3.0);

void main() {
  test('3D center and corner use the aim scene writer and recheck a queued venue revision', () async {
    final root = Directory.systemTemp.createTempSync('sx_viz_point_');
    addTearDown(() => root.deleteSync(recursive: true));
    void write(String relative, String body) {
      final file = File(p.join(root.path, relative));
      file.parent.createSync(recursive: true);
      file.writeAsStringSync(body);
    }

    write('Live/live.ini', '[Live]\n');
    write('fixtures.ini', '[Fixture1]\naddress = 1\nid = 100\nmodel = $model140\nname = Truss head\nquantity = 1\n');
    write('scenes/CENTER SPOT.scex', '<Scene><Fixtures><Fixture id="100" model="$model140" name="Truss head"/></Fixtures></Scene>');
    write('fixtures/$model140.txt', '''
ViewAnglePan = 540
ViewAngleTilt = 180
ViewReversePan = TRUE
Channel = pan
Channel = upan
Channel = tilt
Channel = utilt
''');
    write('flip_state.json', '{"heads":{"100":{"tilt":true}}}');
    write('Editor/Generator/projects/AROUND ROOM.gpj', '[Pan/Tilt/uPan/uTilt]\nPoint_0 = 28000,24000\nPoint_1 = 35000,40000\n[Fixture1]\nID = 100\n');
    final sx = _TestSx();
    final engine = Engine(
      EngineConfig(port: 0, token: 'point', showPath: root.path, dmx: const FakeDmxSpec()),
      sx: sx,
    );
    await engine.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'point');
    addTearDown(() async {
      client.close();
      await engine.stop();
    });
    final env = ShowEnv(root.path);
    final venue = VizVenue(
      _venue,
      'Hall',
      0,
      const VizRoom(18, 24, 4.5, 10, 12),
      const [],
      [
        VizRig('main', 'Main', VizPatch.read(env).binding, {_a: VizPlacement(0, VizPose((x: 0, y: 3, z: 0), vizIdentity.rotation), null, null)}),
      ],
      const [],
      const [],
    );
    var saved = VizVenue.fromJson((await client.saveVizVenue(venue, 0)).obj('venue'));
    final click = await client.vizAim(venueId: _venue, rigId: 'main', target: _target, fixtures: [_a]);
    final clickBytes = click.list('aimed', (j) => j).single.list('channels', (j) => j.integer('value'));
    const target = PresetTarget(venueId: _venue, x: 0, y: 0, z: 3);
    final preset = await client.presetAimPosition('movers', target, rigId: 'main');
    expect(preset.target, target);
    expect(preset.heads['100'], PresetPos(clickBytes[0] * 256 + clickBytes[1], clickBytes[2] * 256 + clickBytes[3]));
    expect(env.file('sx_presets.json').existsSync(), isFalse, reason: 'floor picking returns an unsaved preset');

    AimPoint point(AimMode mode, {bool corner = false, bool confirmed = true}) => AimPoint(
      mode: mode,
      show: (engine.show()).root,
      venueId: _venue,
      rigId: 'main',
      revision: saved.revision,
      fixtures: const [_a],
      target: mode == AimMode.floor ? _target : (x: 1, y: 2, z: 4),
      corner: corner,
      offsetM: confirmed ? (x: .15, y: 0, z: 0) : null,
    );
    final available = await client.aimPointFixtures(AimMode.room, _venue);
    expect(available.list('fixtures', vizMemberId), [_a]);
    expect((await client.saveAimPoint(point(AimMode.floor, confirmed: false))).error, contains('Confirm the calibration mark'));
    final preview = await client.previewAimPoint(point(AimMode.floor));
    final sent = preview.list('aimed', (j) => j).single.list('channels', (j) => j.integer('value'));
    final floor = AimShow(env, AimMode.floor);
    expect(floor.sceneExists, isFalse);
    final savedCenter = await client.saveAimPoint(point(AimMode.floor));
    expect(savedCenter.ok, isTrue, reason: savedCenter.error);
    final center = floor.readAimScene().center['100']!;
    expect(center, (sent[0] * 256 + sent[1], 65535 - (sent[2] * 256 + sent[3])));

    final room = AimShow(env, AimMode.room);
    sx.running = true;
    await client.status();
    expect((await client.saveAimPoint(point(AimMode.room, corner: true))).extra['queued'], isTrue);
    expect(room.sceneExists, isFalse);
    saved = VizVenue.fromJson((await client.saveVizVenue(saved, saved.revision)).obj('venue'));
    sx.running = false;
    await engine.queue.run(reopen: false);
    expect(room.sceneExists, isFalse);
    expect(engine.queue.info(), containsPair('done', containsPair('results', [containsPair('error', contains('venue rig changed'))])));

    sx.running = true;
    await client.status();
    final corner = point(AimMode.room, corner: true);
    final roomPreview = await client.previewAimPoint(corner);
    final roomBytes = roomPreview.list('aimed', (j) => j).single.list('channels', (j) => j.integer('value'));
    expect((await client.saveAimPoint(corner)).extra['queued'], isTrue);
    sx.running = false;
    await engine.queue.run(reopen: false);
    expect(room.readAimScene().corner['100'], (roomBytes[0] * 256 + roomBytes[1], 65535 - (roomBytes[2] * 256 + roomBytes[3])));
    expect(room.readAimScene().center['100'], room.home(room.movers.single));
    expect(floor.readAimScene().center['100'], center);
  });

  test('world targets resolve against a hung, yawed or upright mount', () {
    const center = (x: 0.0, y: 3.0, z: 0.0);
    const hung = VizPose(center, (x: 0, y: 0, z: 0, w: 1));
    const q = .7071067811865476;
    const yawed = VizPose(center, (x: 0, y: q, z: 0, w: q));
    const upright = VizPose((x: 0, y: 0, z: 0), (x: 1, y: 0, z: 0, w: 0));
    final forward = aimAngles(hung, _target, panRange: 540, tiltRange: 180)!;
    expect(forward.pan, closeTo(0, 1e-9));
    expect(forward.tilt, closeTo(45, 1e-9));
    final behind = aimAngles(hung, (x: 0, y: 0, z: -3), panRange: 180, tiltRange: 180)!;
    expect(behind.pan, closeTo(0, 1e-9));
    expect(behind.tilt, closeTo(-45, 1e-9));
    final turned = aimAngles(yawed, (x: 3, y: 0, z: 0), panRange: 540, tiltRange: 180)!;
    expect(turned.pan, closeTo(0, 1e-9));
    expect(turned.tilt, closeTo(45, 1e-9));
    expect(aimAngles(upright, (x: 0, y: 3, z: 0), panRange: 540, tiltRange: 180)!.tilt, 0);
    expect(aimAngles(hung, center, panRange: 540, tiltRange: 180), isNull);
    expect(aimAngles(hung, (x: 0, y: 4, z: 0), panRange: 540, tiltRange: 270), isNull);
  });

  test('pan and tilt write the fixture offsets with coarse resolution and XOR inversion', () {
    final profile = VizProfile.parse('Spot', ['ViewReversePan = TRUE', 'Channel = tilt', 'Channel = dimmer', 'Channel = pan']);
    expect(profile.aimWrites(511, 0, 0, reversePan: false, reverseTilt: true), {513: 127, 511: 127});
    expect(profile.aimWrites(511, 0, 0, reversePan: true, reverseTilt: false), {513: 128, 511: 128});
  });

  test('selection is shared and live aim overrides movement only until Release', () async {
    final root = Directory.systemTemp.createTempSync('sx_viz_aim_');
    addTearDown(() => root.deleteSync(recursive: true));
    void write(String relative, String body) {
      final file = File(p.join(root.path, relative));
      file.parent.createSync(recursive: true);
      file.writeAsStringSync(body);
    }

    write('fixtures/$model140.txt', '''
ViewAnglePan = 540
ViewAngleTilt = 180
ViewReversePan = TRUE
Channel = pan
Channel = upan
Channel = tilt
Channel = utilt
Channel = dimmer
''');
    write('fixtures.ini', '''
[Fixture1]
address = 1
id = 100
model = $model140
name = Truss head
quantity = 2
''');
    write('flip_state.json', '{"heads":{"100":{"tilt":true}}}');
    write('Live/live.ini', '[Live]\n');
    write('scenes/running.scex', '''
<Scene><Steps><Step length="100"><Fixture id="100">
<Channel index="0" value="31"/><Channel index="1" value="77"/>
<Channel index="2" value="63"/><Channel index="3" value="88"/>
<Channel index="4" value="170"/>
</Fixture></Step></Steps></Scene>
''');
    final showFiles = {for (final entity in root.listSync(recursive: true).whereType<File>()) entity.path: entity.readAsBytesSync()};
    final sx = _TestSx();
    final engine = Engine(
      EngineConfig(port: 0, token: 'aim-test', showPath: root.path, dmx: const FakeDmxSpec()),
      sx: sx,
    );
    final opener = _Opener();
    engine.provide<Opener>(opener);
    await engine.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'aim-test');
    final other = SxClient(client.base, token: 'aim-test');
    addTearDown(() async {
      client.close();
      other.close();
      await engine.stop();
    });
    final patch = VizPatch.read(ShowEnv(root.path));
    const rotation = (x: 0.0, y: 0.0, z: 0.0, w: 1.0);
    final venue = VizVenue(
      _venue,
      'Hall',
      0,
      const VizRoom(18, 24, 4.5, 10, 12),
      const [],
      [
        VizRig('main', 'Main', patch.binding, const {
          _a: VizPlacement(0, VizPose((x: 0, y: 3, z: 0), rotation), null, null),
          _other: VizPlacement(1, VizPose((x: 5, y: 3, z: 0), rotation), null, null),
        }),
      ],
      const [],
      const [],
    );
    await client.saveVizVenue(venue, 0);
    final first = await client.setVizSelection([_a]);
    expect(first.integer('revision'), 1);
    expect((await other.vizSelection()).list('fixtures', vizMemberId), [_a]);
    expect((await other.setVizSelection([_a])).integer('revision'), 1);

    final dry = await other.vizAim(venueId: _venue, target: _target);
    expect(dry.boolean('applied'), false);
    final aimed = dry.list('aimed', (j) => j).single;
    expect(aimed.number('tiltDeg'), closeTo(45, .0001));
    expect(aimed.list('channels', (j) => (j.integer('address'), j.integer('value'))), [(1, 127), (2, 255), (3, 63), (4, 255)]);
    await expectLater(other.vizAim(venueId: _venue, target: _target, fixtures: [_a, _other]), throwsA(_errorContaining('shared DMX address')));
    await expectLater(other.vizAim(venueId: _venue, target: _target, commit: true), throwsA(_errorContaining('Start SX Player')));
    await expectLater(other.vizAim(venueId: _venue, target: (x: 50, y: 0, z: 0)), throwsA(_errorContaining('inside the venue')));

    final lab = engine.find<LabPlayer>()!;
    writePlayFromShowFile(engine.settingsFolder, false);
    expect((await lab.start(root.path))['ok'], true);
    final player = lab.player!;
    Future<List<int>> output() async => (await player.sampleFrame())!.bytes.sublist(0, 5);
    player.send(PlayOn('current', p.join(root.path, 'scenes', 'running.scex')));
    const current = [31, 77, 63, 88, 170];
    expect(await output(), current);
    expect((await client.vizAim(venueId: _venue, target: _target, commit: true))['applied'], true);
    const programmed = [127, 255, 63, 255, 170];
    expect(await output(), programmed);
    player.send(const BlackoutCommand(true));
    expect(await output(), [0, 0, 0, 0, 0]);
    player.send(const BlackoutCommand(false));
    expect(await output(), programmed);
    await other.releaseVizAim();
    expect(await output(), current);
    await other.releaseVizAim();
    expect(await output(), current);

    expect((await client.vizWindow('balanced', venueId: _venue, rigId: 'main')).ok, true);
    final query = Uri.parse(opener.url).queryParameters;
    final socket = await WebSocket.connect(
      client.base.replace(scheme: 'ws', path: '/api/viz/stream', queryParameters: {'ticket': query['ticket']}).toString(),
      headers: {'Origin': client.base.origin},
    );
    final messages = StreamIterator<Object?>(socket);
    addTearDown(() async {
      await messages.cancel();
      await socket.close();
    });
    expect(await messages.moveNext(), true);
    expect(await messages.moveNext(), true);
    final scene = (jsonDecode(messages.current! as String) as Map).cast<String, Object?>();
    expect(scene.obj('scene').str('venueId'), _venue);
    expect(scene.obj('scene').str('rigId'), 'main');
    socket.add(jsonEncode({'type': 'scene.ack', 'generation': scene['generation'], 'patchRevision': scene['patchRevision']}));
    final headers = {'Origin': client.base.origin, 'X-Sx-Viz-Window': query['ticket']!, 'Content-Type': 'application/json'};
    final http = HttpClient();
    addTearDown(() => http.close(force: true));
    Future<Json> windowPost(String route, Json body) async {
      final request = await http.postUrl(client.base.resolve(route));
      headers.forEach(request.headers.set);
      request.write(jsonEncode(body));
      final response = await request.close();
      expect(response.statusCode, 200);
      return (jsonDecode(await utf8.decoder.bind(response).join()) as Map).cast<String, Object?>();
    }

    expect(
      (await windowPost('/api/viz/selection/set', {
        'fixtures': [vizMemberJson(_other)],
      }))['ok'],
      true,
    );
    expect((await client.vizSelection()).list('fixtures', vizMemberId), [_other]);
    final windowAim = await windowPost('/api/viz/aim', {
      'version': 1,
      'venueId': 'ignored',
      'rigId': 'ignored',
      'target': vizVectorJson(_target),
      'fixtures': [vizMemberJson(_a)],
      'commit': true,
    });
    expect(windowAim['applied'], true);
    expect(await output(), programmed);
    expect((await windowPost('/api/viz/aim/release', {}))['ok'], true);
    expect(await output(), current);
    expect((await client.closeVizWindow()).ok, true);
    await client.setVizSelection([_a]);

    for (final MapEntry(:key, :value) in showFiles.entries) {
      expect(File(key).readAsBytesSync(), value);
    }
    sx.running = true;
    await expectLater(client.vizAim(venueId: _venue, target: _target, commit: true), throwsA(_errorContaining('Close ShowXpress')));
    sx.running = false;
    write('rig_state.json', '{"hung":["200"]}');
    await expectLater(client.vizAim(venueId: _venue, target: _target, commit: true), throwsA(_errorContaining("Tonight's Rig")));
    expect(await output(), current);
  });
}

Matcher _errorContaining(String text) => isA<ApiException>().having((error) => error.message, 'message', contains(text));

class _Opener implements Opener {
  late String url;

  @override
  Future<void> open(String target) async => url = target;
}

class _TestSx implements SxApp {
  @override
  bool running = false;

  @override
  Future<ToolResult> launch() async => const ToolResult(ok: true);

  @override
  Future<ToolResult> close({bool force = false}) async => const ToolResult(ok: true);
}
