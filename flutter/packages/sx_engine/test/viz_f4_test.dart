import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/viz/floorplan_store.dart';
import 'package:sx_engine/src/viz/venue_store.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

Uint8List _fakePng(int width, int height) {
  final out = ByteData(32);
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  for (var i = 0; i < sig.length; i++) {
    out.setUint8(i, sig[i]);
  }
  out.setUint32(8, 13, Endian.big);
  // IHDR
  out.setUint8(12, 0x49);
  out.setUint8(13, 0x48);
  out.setUint8(14, 0x44);
  out.setUint8(15, 0x52);
  out.setUint32(16, width, Endian.big);
  out.setUint32(20, height, Endian.big);
  return out.buffer.asUint8List();
}

Uint8List _fakeJpeg(int width, int height) {
  final out = Uint8List.fromList([
    0xff, 0xd8, // SOI
    0xff, 0xe0, 0x00, 0x04, 0x00, 0x00, // APP0
    0xff, 0xc0, 0x00, 0x0b, 0x08, // SOF0
    (height >> 8) & 0xff, height & 0xff,
    (width >> 8) & 0xff, width & 0xff,
    0x03, 0x01, 0x11, 0x00,
    0xff, 0xd9, // EOI
  ]);
  return out;
}

Uint8List _fakeWebpVp8x(int width, int height) {
  final w = width - 1;
  final h = height - 1;
  return Uint8List.fromList([
    0x52, 0x49, 0x46, 0x46, // RIFF
    0x16, 0x00, 0x00, 0x00,
    0x57, 0x45, 0x42, 0x50, // WEBP
    0x56, 0x50, 0x38, 0x58, // VP8X
    0x0a, 0x00, 0x00, 0x00,
    0x00, 0x00, 0x00, 0x00,
    w & 0xff, (w >> 8) & 0xff, (w >> 16) & 0xff,
    h & 0xff, (h >> 8) & 0xff, (h >> 16) & 0xff,
  ]);
}

void main() {
  late Directory root;
  late String show;

  setUp(() {
    root = Directory.systemTemp.createTempSync('sx_viz_f4_test_');
    show = p.join(root.path, 'show');
    Directory(p.join(show, 'fixtures')).createSync(recursive: true);
    Directory(p.join(show, 'Live')).createSync();
    File(p.join(show, 'Live', 'live.ini')).writeAsStringSync('[Live]\n');
    File(p.join(show, 'fixtures', 'Wash.txt')).writeAsStringSync('Channel = dimmer\nChannel = red\nChannel = green\nChannel = blue\n');
    File(p.join(show, 'fixtures.ini')).writeAsStringSync('''
[Fixture1]
address = 1
id = 100
model = Wash
name = Wash A
quantity = 1
group = Front
[Fixture2]
address = 10
id = 200
model = Wash
name = Wash B
quantity = 1
group = Front
''');
  });

  tearDown(() => root.deleteSync(recursive: true));

  test('VizFloorPlanStore parses PNG, JPEG, and WebP dimensions and rejects invalid uploads', () {
    final pngDims = VizFloorPlanStore.parseImageDimensions('png', _fakePng(1920, 1080));
    expect(pngDims.width, 1920);
    expect(pngDims.height, 1080);

    final jpgDims = VizFloorPlanStore.parseImageDimensions('jpg', _fakeJpeg(1600, 1200));
    expect(jpgDims.width, 1600);
    expect(jpgDims.height, 1200);

    final webpDims = VizFloorPlanStore.parseImageDimensions('webp', _fakeWebpVp8x(2400, 1800));
    expect(webpDims.width, 2400);
    expect(webpDims.height, 1800);

    final store = VizFloorPlanStore(p.join(root.path, 'settings'));
    expect(() => store.import({'name': 'bad.pdf', 'data': base64Encode(_fakePng(100, 100))}), throwsFormatException);
    expect(() => store.import({'name': '../escape.png', 'data': base64Encode(_fakePng(100, 100))}), throwsFormatException);
    expect(() => store.import({'name': 'corrupt.png', 'data': base64Encode(utf8.encode('not-a-png'))}), throwsFormatException);
  });

  test('F4.1 & F4.2 HTTP import, serving, venue persistence, validation, and conditional scene JSON', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'f4-test', showPath: show, dmx: const FakeDmxSpec()));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'f4-test');
    addTearDown(() async {
      client.close();
      await e.stop();
    });

    // Legacy scene with no venue omits floorPlan, tiers, and fixture tier
    final legacyEnv = await client.vizScene();
    final legacyScene = legacyEnv.obj('scene');
    expect(legacyScene.containsKey('floorPlan'), isFalse);
    expect(legacyScene.containsKey('tiers'), isFalse);
    for (final f in legacyScene.list('fixtures', (j) => j)) {
      expect(f.containsKey('tier'), isFalse);
    }

    // Import floor-plan PNG via HTTP route
    final pngBytes = _fakePng(1200, 800);
    final imported = await client.importVizFloorPlan('Grand Ballroom.png', pngBytes);
    expect(imported.imageRef, matches(vizFloorPlanRef));
    expect(imported.name, 'Grand Ballroom.png');
    expect(imported.imageWidth, 1200);
    expect(imported.imageHeight, 800);

    // Ensure nothing was written into the ShowXpress show folder
    expect(Directory(p.join(show, 'viz')).existsSync(), isFalse);
    expect(Directory(p.join(show, 'floorplans')).existsSync(), isFalse);

    // Serve floor plan image over HTTP at its opaque URL
    final httpClient = HttpClient();
    addTearDown(httpClient.close);
    final fpUrl = Uri.parse('http://127.0.0.1:${e.port}/viz/floorplans/${imported.imageRef.substring('floorplan/'.length)}');
    final req = await httpClient.getUrl(fpUrl);
    final resp = await req.close();
    final body = await resp.fold<List<int>>(<int>[], (acc, chunk) => acc..addAll(chunk));
    expect(resp.statusCode, 200);
    expect(resp.headers.contentType?.mimeType, 'image/png');
    expect(body, pngBytes);

    // Path traversal returns 404
    final badReq = await httpClient.getUrl(Uri.parse('http://127.0.0.1:${e.port}/viz/floorplans/../../fixtures.ini'));
    final badResp = await badReq.close();
    await badResp.drain<void>();
    expect(badResp.statusCode, 404);

    // Save venue with floorPlan, custom package tiers, and tagged structure/object/placement
    final venueId = '550e8400-e29b-41d4-a716-446655440001';
    final rigId = '550e8400-e29b-41d4-a716-446655440002';
    final tiers = const [
      VizPackageTier('base', 'Essential'),
      VizPackageTier('gold', 'Signature'),
      VizPackageTier('platinum', 'Luxury'),
      VizPackageTier('tier_4', 'Festival'),
    ];
    final fp = VizFloorPlan(
      imageRef: imported.imageRef,
      name: imported.name,
      imageWidth: imported.imageWidth,
      imageHeight: imported.imageHeight,
      widthM: 18.0,
      lengthM: 12.0,
      offsetX: 1.5,
      offsetZ: -0.75,
      rotationDeg: 90.0,
      opacity: 0.55,
      visible: true,
      showInPresentation: false,
    );
    final truss = VizStructure(
      't-gold',
      'Gold Truss',
      VizStructureKind.truss,
      null,
      const VizPose((x: 0, y: 3.5, z: 0), (x: 0, y: 0, z: 0, w: 1)),
      (x: 4.0, y: 0.3, z: 0.3),
      const [VizMount('m1', VizPose((x: -2, y: 0, z: 0), (x: 0, y: 0, z: 0, w: 1)), 4.0)],
      tier: 'gold',
    );
    final obj = VizObject('o-plat', 'LED Wall', 'led_wall', const VizPose((x: 0, y: 0, z: 4), (x: 0, y: 0, z: 0, w: 1)), (x: 1, y: 1, z: 1), tier: 'platinum');
    final rig = VizRig(rigId, 'Main rig', legacyScene.str('patchBinding'), {
      (fixtureId: '100', member: 0): const VizPlacement(0, VizPose((x: -1, y: 3, z: 1), (x: 0, y: 0, z: 0, w: 1)), null, null, tier: 'gold'),
      (fixtureId: '200', member: 0): const VizPlacement(0, VizPose((x: 1, y: 3, z: 1), (x: 0, y: 0, z: 0, w: 1)), null, null),
    });
    final venue = VizVenue(
      venueId,
      'Grand Ballroom',
      0,
      const VizRoom(20, 26, 5, 8, 8),
      [truss],
      [rig],
      const [],
      const [],
      objects: [obj],
      floorPlan: fp,
      tiers: tiers,
    );

    final saveRes = await client.saveVizVenue(venue, 0);
    expect(saveRes.boolean('ok'), isTrue);

    // Reload venue and verify full persistence
    final loadedRes = await client.vizVenue(venueId);
    final loaded = VizVenue.fromJson(loadedRes.obj('venue'));
    expect(loaded.floorPlan?.imageRef, imported.imageRef);
    expect(loaded.floorPlan?.widthM, 18.0);
    expect(loaded.floorPlan?.lengthM, 12.0);
    expect(loaded.floorPlan?.offsetX, 1.5);
    expect(loaded.floorPlan?.offsetZ, -0.75);
    expect(loaded.floorPlan?.rotationDeg, 90.0);
    expect(loaded.floorPlan?.opacity, 0.55);
    expect(loaded.floorPlan?.showInPresentation, isFalse);
    expect(loaded.tiers.map((t) => '${t.id}:${t.name}').toList(), ['base:Essential', 'gold:Signature', 'platinum:Luxury', 'tier_4:Festival']);
    expect(loaded.structures.single.tier, 'gold');
    expect(loaded.objects.single.tier, 'platinum');
    expect(loaded.rigs.single.placements[(fixtureId: '100', member: 0)]?.tier, 'gold');
    expect(loaded.rigs.single.placements[(fixtureId: '200', member: 0)]?.tier, isNull);

    // Scene JSON emits floorPlan, tiers, and tagged item tiers
    final sceneEnv = await client.vizScene(venueId: venueId, rigId: rigId);
    final scene = sceneEnv.obj('scene');
    expect(scene.obj('floorPlan').str('url'), '/viz/floorplans/${imported.imageRef.substring('floorplan/'.length)}');
    expect(scene.list('tiers', (j) => j.str('name')), ['Essential', 'Signature', 'Luxury', 'Festival']);
    expect(scene.list('structures', (j) => j).single.strOrNull('tier'), 'gold');
    expect(scene.list('objects', (j) => j).single.strOrNull('tier'), 'platinum');
    final fxList = scene.list('fixtures', (j) => j);
    final fx100 = fxList.firstWhere((f) => f.str('fixtureId') == '100');
    final fx200 = fxList.firstWhere((f) => f.str('fixtureId') == '200');
    expect(fx100.strOrNull('tier'), 'gold');
    expect(fx200.containsKey('tier'), isFalse);

    // Invalid tier on structure/object/placement is rejected by VizVenueGeometry
    final badVenue = VizVenue(
      venueId,
      'Grand Ballroom',
      loaded.revision,
      loaded.room,
      [VizStructure('t-bad', 'Bad Truss', VizStructureKind.truss, null, truss.pose, truss.size, truss.mounts, tier: 'nonexistent')],
      loaded.rigs,
      const [],
      const [],
      tiers: tiers,
    );
    expect(() => VizVenueGeometry(badVenue), throwsFormatException);
  });
}
