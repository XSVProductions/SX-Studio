import 'dart:async';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/audio/music_runner.dart';
import 'package:sx_engine/src/tools/drop_control.dart';
import 'package:sx_engine/src/tools/drop_settings.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

class _FakeSx implements SxApp {
  @override
  bool running = false;

  @override
  Future<ToolResult> launch() async => const ToolResult(ok: true);

  @override
  Future<ToolResult> close({bool force = false}) async => const ToolResult(ok: true);
}

void main() {
  group('the old five-minute rule', () {
    var now = DateTime(2026, 11, 25, 20);
    var busy = false;
    late Lifetime life;

    setUp(() {
      now = DateTime(2026, 11, 25, 20);
      busy = false;
      life = Lifetime(busy: () => busy, clock: () => now);
    });

    test('quits only after more than 300 s without a request', () async {
      now = now.add(const Duration(seconds: 300));
      life.step();
      expect(life.quit, isFalse);
      now = now.add(const Duration(seconds: 1));
      life.step();
      expect(life.quit, isTrue);
      expect(await life.quitting, QuitReason.idle);
    });

    test('each request starts the five minutes again', () {
      now = now.add(const Duration(seconds: 299));
      life.touch();
      now = now.add(const Duration(seconds: 299));
      life.step();
      expect(life.quit, isFalse);
    });

    test('stays while busy, and quits as soon as that ends', () {
      busy = true;
      now = now.add(const Duration(hours: 3));
      life.step();
      expect(life.quit, isFalse);
      busy = false;
      life.step();
      expect(life.quit, isTrue);
    });

    test('an update quits at once, and only one reason wins', () async {
      life.quitFor(QuitReason.update);
      now = now.add(const Duration(hours: 1));
      life.step();
      expect(await life.quitting, QuitReason.update);
    });
  });

  group('in the engine', () {
    late Directory tmp;
    late Engine engine;
    late _FakeSx sx;

    setUp(() async {
      tmp = Directory.systemTemp.createTempSync('sx_lifetime_');
      sx = _FakeSx();
      engine = Engine(
        EngineConfig(port: 0, token: 't', settingsDir: p.join(tmp.path, 'cfg'), showPath: tmp.path),
        sx: sx,
      );
      await engine.start();
    });

    tearDown(() async {
      await engine.stop();
      tmp.deleteSync(recursive: true);
    });

    test('a request with the key counts, one without does not', () async {
      final life = engine.lifetime;
      final client = HttpClient();
      Future<int> get(String path, {String? key}) async {
        final req = await client.getUrl(Uri.parse('http://127.0.0.1:${engine.port}$path'));
        if (key != null) req.headers.set('X-SX-Token', key);
        final res = await req.close();
        await res.drain<void>();
        return res.statusCode;
      }

      final start = life.lastRequest;
      await Future<void>.delayed(const Duration(milliseconds: 20));
      expect(await get('/api/settings'), 403);
      expect(life.lastRequest, start);
      expect(await get('/api/settings', key: 't'), 200);
      expect(life.lastRequest.isAfter(start), isTrue);
      client.close(force: true);
    });

    test('the Auto Show, the player and the save queue keep it alive', () {
      final life = engine.lifetime;
      expect(life.busy(), isFalse);
      sx.running = true;
      engine.queue.add(engine.api.find('/api/speed/apply')!, const {'changes': <Object?>[]});
      expect(life.busy(), isTrue);
    });

    test('in-flight save queue run, Music Detector, and ShowXpress Drop keep it alive', () async {
      final life = engine.lifetime;
      expect(life.busy(), isFalse);

      // 1. SaveQueue mid-run (after _items.clear() while handler is still awaited).
      final started = Completer<void>();
      final finish = Completer<void>();
      engine.api.post('/api/_slow_save', queue: const Queueable('Slow save'), (req) async {
        started.complete();
        await finish.future;
        return const {'ok': true};
      });
      engine.queue.add(engine.api.find('/api/_slow_save')!, const {});
      final runFuture = engine.queue.run(reopen: false);
      await started.future;
      expect(engine.queue.isEmpty, isTrue);
      expect(engine.queue.hasWork, isTrue);
      expect(life.busy(), isTrue);
      finish.complete();
      await runFuture;
      expect(life.busy(), isFalse);

      // 2. Music Detector running.
      final wav = p.join(tmp.path, 'silence.wav');
      const fs = 44100, n = fs * 2;
      final b = ByteData(44 + n * 2);
      b.buffer.asUint8List().setAll(0, 'RIFF'.codeUnits);
      b.setUint32(4, 36 + n * 2, Endian.little);
      b.buffer.asUint8List().setAll(8, 'WAVEfmt '.codeUnits);
      b
        ..setUint32(16, 16, Endian.little)
        ..setUint16(20, 1, Endian.little)
        ..setUint16(22, 1, Endian.little)
        ..setUint32(24, fs, Endian.little)
        ..setUint32(28, fs * 2, Endian.little)
        ..setUint16(32, 2, Endian.little)
        ..setUint16(34, 16, Endian.little);
      b.buffer.asUint8List().setAll(36, 'data'.codeUnits);
      b.setUint32(40, n * 2, Endian.little);
      File(wav).writeAsBytesSync(b.buffer.asUint8List());
      final music = engine.find<MusicRunner>()!;
      writeMusicSettings(musicSettingsFile(engine.workspace.preferences), MusicSettings.fromJson({...const MusicSettings().toJson(), 'device': 'file:$wav'}));
      await music.start();
      expect(music.running, isTrue);
      expect(life.busy(), isTrue);
      await music.stop();
      expect(life.busy(), isFalse);

      // 3. ShowXpress Drop active.
      final showDir = Directory(p.join(tmp.path, 'TheLightingController', 'LightShows', 'DropShow'))..createSync(recursive: true);
      File(p.join(tmp.path, 'TheLightingController', 'param.ini')).writeAsStringSync('[Network]\nLIVEMOBILEENABLE = yes\nLIVEMOBILEPORT = 47398\n');
      File(p.join(showDir.path, 'Live', 'live.ini'))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(
          '[live]\nallow_live_mobile = yes\nlive_mobile_password = pw\n[page1]\nname = Main\nlive_mobile = yes\n[page1_button1]\ntitle = DROP LOOK\n',
        );
      final dropEngine = Engine(
        EngineConfig(port: 0, token: 't', settingsDir: p.join(tmp.path, 'cfg2'), showPath: showDir.path),
        sx: sx,
      );
      await dropEngine.start();
      addTearDown(dropEngine.stop);
      writeDropSettings(ShowEnv(showDir.path), const DropSettings(on: true, sx: DropSxSettings(look: 'DROP LOOK')));
      sx.running = true;
      final drop = dropEngine.find<DropControl>()!;
      drop.step();
      expect(drop.active, isTrue);
      expect(dropEngine.lifetime.busy(), isTrue);
      await drop.stop();
      expect(dropEngine.lifetime.busy(), isFalse);
    });
  });

  group('the phone page', () {
    test('a missing web build keeps the phone listener off and says why', () async {
      final tmp = Directory.systemTemp.createTempSync('sx_lifetime_web_');
      final engine = Engine(
        EngineConfig(port: 0, phonePort: 0, token: 't', settingsDir: p.join(tmp.path, 'cfg'), showPath: tmp.path, webDir: p.join(tmp.path, 'web')),
        sx: _FakeSx(),
      );
      await engine.start();
      await engine.setPhoneListener(true);
      expect(engine.phonePort, isNull);
      expect(engine.phoneError, 'The phone page of SX Studio is missing - install SX Studio again.');

      Directory(p.join(tmp.path, 'web')).createSync();
      File(p.join(tmp.path, 'web', 'index.html')).writeAsStringSync('<html></html>');
      await engine.setPhoneListener(true);
      expect(engine.phonePort, isNotNull);
      expect(engine.phoneError, '');
      await engine.stop();
      tmp.deleteSync(recursive: true);
    });
  });
}
