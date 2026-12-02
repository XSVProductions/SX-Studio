import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

class _FakeOpener implements Opener {
  final opened = <String>[];

  @override
  Future<void> open(String target) async => opened.add(target);
}

void main() {
  late Directory tmp;
  late Engine engine;
  late SxClient laptop;
  late _FakeOpener opener;

  setUp(() async {
    tmp = Directory.systemTemp.createTempSync('sx_viz_window_');
    engine = Engine(EngineConfig(port: 0, token: 't', settingsDir: p.join(tmp.path, 'cfg'), showPath: tmp.path, appVersion: '2.0.0'));
    opener = _FakeOpener();
    engine.provide<Opener>(opener);
    await engine.start();
    laptop = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 't');
  });

  tearDown(() async {
    laptop.close();
    await engine.stop();
    tmp.deleteSync(recursive: true);
  });

  test('opens the 3D page on this engine at the quality asked for', () async {
    final r = await laptop.vizWindow('ultra');
    expect(r.ok, isTrue);
    expect(opener.opened, ['http://127.0.0.1:${engine.port}/viz/index.html?mock=1&tier=ultra&host=window']);
  });

  test('an unknown quality opens at auto, so nothing else reaches the address', () async {
    await laptop.vizWindow('x&y=1');
    expect(opener.opened.single, endsWith('tier=auto&host=window'));
  });
}
