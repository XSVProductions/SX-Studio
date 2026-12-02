import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _venueId = 'cbcf2e18-71e5-4e11-bb4a-db56e63a17cf';
const _obj = 'v 0 0 0\nv 0 1 0\nv 1 0 0\nf 1 2 3\n';
const _gltf = '{"asset":{"version":"2.0"},"scenes":[{"nodes":[]}],"scene":0}';

void main() {
  const venue = VizVenue(_venueId, 'Venue', 0, VizRoom(18, 24, 5, 8, 8), [], [], [], []);

  test('old documents round-trip and object appearances have defaults', () {
    expect(VizVenue.fromJson(venue.toJson()).toJson(), venue.toJson());
    final object = VizObject.fromJson({
      'id': 'one',
      'name': 'Object',
      'modelRef': 'mirror_ball',
      'position': [0, 3, 0],
    });
    expect(object.scale, (x: 1, y: 1, z: 1));
    expect(object.pose.rotation, vizIdentity.rotation);
    expect(object.visible, isTrue);
    expect(() => VizObject.fromJson({...object.toJson(), 'modelRef': '../private'}), throwsFormatException);
    expect(
      () => VizObject.fromJson({
        ...object.toJson(),
        'scale': [1, 0, 1],
      }),
      throwsFormatException,
    );
  });

  late Engine engine;
  late SxClient laptop;
  late HttpClient browser;
  setUp(() async {
    final directory = Directory.systemTemp.createTempSync('sx_viz_objects_');
    final web = Directory(p.join(directory.path, 'web'))..createSync();
    final assets = Directory(p.join(web.path, 'viz', 'assets'))..createSync(recursive: true);
    for (final extension in ['webp', 'hdr', 'glb']) {
      File(p.join(assets.path, 'fixture.$extension')).writeAsBytesSync([1, 2, 3, 4]);
    }
    engine = Engine(EngineConfig(port: 0, token: 'test', showPath: directory.path, webDir: web.path, dmx: const FakeDmxSpec()));
    await engine.start();
    laptop = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    browser = HttpClient();
    addTearDown(() async {
      browser.close(force: true);
      laptop.close();
      await engine.stop();
      directory.deleteSync(recursive: true);
    });
  });

  Future<HttpClientResponse> get(String path) async => (await browser.getUrl(laptop.base.resolve(path))).close();

  test('imports three formats, serves their exact bytes, and persists objects in the scene', () async {
    final files = {
      'prop.OBJ': (utf8.encode(_obj), 'text/plain'),
      'prop.gltf': (utf8.encode(_gltf), 'model/gltf+json'),
      'prop.glb': (_glb(), 'model/gltf-binary'),
    };
    final objects = <VizObject>[];
    for (final MapEntry(key: name, value: (bytes, mime)) in files.entries) {
      final model = await laptop.importVizModel(name, bytes);
      expect(model.name, name);
      expect(vizUploadRef.hasMatch(model.modelRef), isTrue);
      final response = await get('/viz/models/${model.modelRef.substring(7)}');
      expect(response.statusCode, 200);
      expect(response.headers.contentType?.mimeType, mime);
      expect(response.headers.value('cache-control'), contains('immutable'));
      expect(await response.expand((b) => b).toList(), bytes);
      objects.add(VizObject(name, name, model.modelRef, vizIdentity, (x: 2, y: 1, z: 1), color: '#123abc', visible: false));
    }
    expect((await laptop.vizModels()).map((model) => model.modelRef), unorderedEquals(objects.map((object) => object.modelRef)));
    final document = VizVenue.fromJson({...venue.toJson(), 'objects': objects.map((object) => object.toJson()).toList()});
    expect((await laptop.saveVizVenue(document, 0)).boolean('ok'), isTrue);
    final saved = (await laptop.vizVenue(_venueId)).obj('venue');
    expect(saved['objects'], document.toJson()['objects']);
    expect((await laptop.vizScene(venueId: _venueId)).obj('scene')['objects'], saved['objects']);
    final duplicate = VizVenue.fromJson({
      ...saved,
      'objects': [objects.first.toJson(), objects.first.toJson()],
    });
    await expectLater(laptop.saveVizVenue(duplicate, 1), throwsA(isA<ApiException>()));
  });

  test('rejects oversized and nonportable files and denies unknown model URLs', () async {
    await expectLater(laptop.importVizModel('large.obj', Uint8List(vizModelMaxBytes + 1)), throwsA(isA<ApiException>()));
    await expectLater(laptop.importVizModel('bad.glb', [1, 2, 3]), throwsA(isA<ApiException>()));
    await expectLater(laptop.importVizModel('bad.obj', utf8.encode('mtllib external.mtl\n$_obj')), throwsA(isA<ApiException>()));
    await expectLater(
      laptop.importVizModel('external.gltf', utf8.encode('{"asset":{"version":"2.0"},"buffers":[{"uri":"external.bin"}]}')),
      throwsA(isA<ApiException>()),
    );
    expect(await laptop.vizModels(), isEmpty);
    final response = await get('/viz/models/unknown.glb');
    expect(response.statusCode, 404);
    await response.drain<void>();
  });

  test('sets content types for the offline bundled renderer assets', () async {
    for (final MapEntry(key: extension, value: mime) in {'webp': 'image/webp', 'hdr': 'application/octet-stream', 'glb': 'model/gltf-binary'}.entries) {
      final response = await get('/viz/assets/fixture.$extension');
      expect(response.statusCode, 200);
      expect(response.headers.contentType?.mimeType, mime);
      expect(await response.expand((b) => b).toList(), [1, 2, 3, 4]);
    }
  });
}

Uint8List _glb() {
  final json = utf8.encode(_gltf.padRight((_gltf.length + 3) ~/ 4 * 4));
  final header = ByteData(20);
  final words = [0x46546c67, 2, 20 + json.length, json.length, 0x4e4f534a];
  for (final (index, value) in words.indexed) {
    header.setUint32(index * 4, value, Endian.little);
  }
  return Uint8List.fromList([...header.buffer.asUint8List(), ...json]);
}
