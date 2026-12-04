import 'dart:async';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/dmx/artnet.dart';
import 'package:sx_engine/src/show/file_edits.dart';
import 'package:test/test.dart';

import '../player/test_show.dart';

Uint8List frame(Map<int, int> ch) {
  final f = Uint8List(512);
  ch.forEach((k, v) => f[k - 1] = v);
  return f;
}

/// The player test show inside ShowXpress's folders, so param.ini sits two levels up.
({Directory tmp, String root, bool Function() open, void Function(bool) setOpen}) sxLayout() {
  final src = makeTestShow();
  final tmp = Directory.systemTemp.createTempSync('sx_compare_');
  final root = p.join(tmp.path, 'TheLightingController', 'LightShows', 'T');
  Directory(root).createSync(recursive: true);
  for (final f in src.listSync(recursive: true).whereType<File>()) {
    final to = File(p.join(root, p.relative(f.path, from: src.path)))..parent.createSync(recursive: true);
    f.copySync(to.path);
  }
  src.deleteSync(recursive: true);
  File(
    p.join(tmp.path, 'TheLightingController', 'param.ini'),
  ).writeAsBytesSync([0xEF, 0xBB, 0xBF, ...'[Other]\r\nPROJECT = T\r\n[Network]\r\nLIVEMOBILEENABLE = yes\r\nARTNETPORT = 6454\r\n'.codeUnits]);
  var open = false;
  return (tmp: tmp, root: root, open: () => open, setOpen: (v) => open = v);
}

class FakeArtNet implements ArtNetSource {
  final _c = StreamController<({int universe, Uint8List data})>.broadcast();
  void send(Map<int, int> ch, {int universe = 0}) => _c.add((universe: universe, data: frame(ch)));

  @override
  Stream<({int universe, Uint8List data})> get frames => _c.stream;

  @override
  Future<void> close() => _c.close();
}

void main() {
  group('recordings', () {
    test('read and written in the old tool\'s format', () {
      const text = '# RED  recorded 2026-11-23T19:06:54  universe 0\r\n# pressed\r\n700 1=255 2=0\r\n750 2=10\r\n';
      final r = DmxRecording.parse(text);
      expect(r.title, 'RED');
      expect(r.when, '2026-11-23T19:06:54');
      expect(r.frames.map((f) => f.ms), [700, 750]);
      expect(r.frames[1].dmx[0], 255, reason: 'a channel keeps its value until it changes');
      expect(r.frames[1].dmx[1], 10);
      final again = DmxRecording.parse(r.format());
      expect(again.frames.length, 2);
      expect(again.frames[1].dmx.sublist(0, 3), [255, 10, 0]);
    });

    test('a bad frame line is refused', () {
      expect(() => DmxRecording.parse('# pressed\n10 1=300\n'), throwsFormatException);
    });

    test('a file name never has characters Windows refuses', () {
      expect(DmxRecording(title: 'A/B: C?', frames: const []).fileName, 'A_B_ C_.rec');
    });
  });

  test('ArtDmx packets read back as sent, other packets are not DMX', () {
    final d = frame({1: 9, 512: 7});
    final back = parseArtDmx(artDmxPacket(d, universe: 3))!;
    expect(back.universe, 3);
    expect(back.data[0], 9);
    expect(back.data[511], 7);
    expect(parseArtDmx(Uint8List.fromList('Art-Net'.codeUnits + [0, 0, 0x20, 0, 14])), isNull, reason: 'an ArtPoll');
    expect(parseArtDmx(Uint8List(30)), isNull);
  });

  group('comparing', () {
    DmxRecording rec(List<(int, Map<int, int>)> rows) => DmxRecording(title: 'X', frames: [for (final (ms, ch) in rows) RecordedFrame(ms, frame(ch))]);

    test('the same output matches, however late ShowXpress started sending', () {
      final r = rec([
        (800, {1: 100}),
        (1300, {1: 200}),
      ]);
      final c = compareRecording(
        r,
        () =>
            (ms) => frame({1: ms < 500 ? 100 : 200}),
      );
      expect(c.match, isTrue);
      expect(c.firstMs, 800);
    });

    test('a channel that is off is named, with both values at the end', () {
      final r = rec([
        (800, {1: 100, 5: 50}),
      ]);
      final c = compareRecording(
        r,
        () =>
            (ms) => frame({1: 100, 5: 80}),
        where: (ch) => 'ch $ch here',
      );
      expect(c.match, isFalse);
      expect(c.diffs.single.ch, 5);
      expect(c.diffs.single.sxEnd, 50);
      expect(c.diffs.single.playerEnd, 80);
      expect(c.report(), contains('ch 5 (ch 5 here): max 30'));
    });

    test('ShowXpress running a little behind the player is found and allowed for', () {
      // a ramp that starts after a hold, so the start lines up either way
      int ramp(double t) => t < 300 ? 30 : (t ~/ 10).clamp(30, 255);
      final r = rec([
        for (var t = 0; t <= 2000; t += 50) (t, {1: ramp(t.toDouble())}),
      ]);
      final c = compareRecording(
        r,
        () =>
            (ms) => frame({1: ramp(ms + 100)}),
      );
      expect(c.shift, 100);
      expect(c.match, isTrue);
    });

    test('ignored channels are not judged', () {
      final r = rec([
        (0, {2: 0}),
      ]);
      expect(
        compareRecording(
          r,
          () =>
              (ms) => frame({2: 200}),
          ignore: {1},
        ).match,
        isTrue,
      );
    });

    test('nothing recorded is not a match', () {
      final c = compareRecording(
        rec(const []),
        () =>
            (ms) => frame(const {}),
      );
      expect(c.match, isFalse);
      expect(c.report(), contains('NOT COMPARED'));
    });

    test('the SX Player plays the show\'s own button', () {
      final s = sxLayout();
      addTearDown(() => s.tmp.deleteSync(recursive: true));
      final pl = PlayerUnderTest(s.root);
      expect(pl.kindOf('RED'), 'scene');
      expect(pl.kindOf('BEAT'), 'beat');
      expect(pl.kindOf('NOPE'), '');
      final red = DmxRecording(
        title: 'RED',
        frames: [
          RecordedFrame(700, frame({1: 255})),
        ],
      );
      expect(pl.compare(red).match, isTrue);
      final wrong = DmxRecording(
        title: 'RED',
        frames: [
          RecordedFrame(700, frame({1: 100})),
        ],
      );
      expect(pl.compare(wrong).diffs.single.where, startsWith('@1 '));
    });
  });

  group('ShowXpress Art-Net setup', () {
    late ({Directory tmp, String root, bool Function() open, void Function(bool) setOpen}) s;
    late String settings;
    late ShowEnv env;
    late String param, fixtures;
    late List<int> paramBefore, fixturesBefore;
    setUp(() {
      s = sxLayout();
      settings = Directory(p.join(s.tmp.path, 'settings')).path;
      env = ShowEnv(s.root, sxRunning: s.open);
      param = paramIniPath(env);
      fixtures = p.join(s.root, 'fixtures.ini');
      File(fixtures).writeAsStringSync('[Fixture1]\r\naddress = 1\r\nid = 100\r\n[Fixture2]\r\naddress = 20\r\nid = 101\r\n');
      paramBefore = File(param).readAsBytesSync();
      fixturesBefore = File(fixtures).readAsBytesSync();
    });
    tearDown(() => s.tmp.deleteSync(recursive: true));

    test('reviewed setup is read-only until applied and puts back only the same unedited show', () {
      final on = sxArtNetPlan(env, settings, on: true);
      expect(on.files.map((file) => file['path']), [param, fixtures]);
      expect(on.revision, sxArtNetPlan(env, settings, on: true).revision);
      expect(File(param).readAsBytesSync(), paramBefore);
      expect(File(fixtures).readAsBytesSync(), fixturesBefore);
      applyFileEdits(on.edits);
      expect(sxSendsArtNet(env), isTrue);
      final other = ShowEnv(p.join(p.dirname(s.root), 'Another show'));
      expect(() => sxArtNetPlan(other, settings, on: false), throwsA(isA<ToolError>()));
      final off = sxArtNetPlan(env, settings, on: false);
      File(fixtures).writeAsStringSync('External fixture edit', mode: FileMode.append);
      expect(() => sxArtNetPlan(env, settings, on: false), throwsA(isA<ToolError>()));
      expect(() => applyFileEdits(off.edits), throwsA(isA<ToolError>()));
      expect(sxArtNetChanged(settings), isTrue);
    });

    test('turned on and put back byte for byte', () {
      expect(sxSendsArtNet(env), isFalse);
      sxArtNetOn(env, settings);
      expect(sxSendsArtNet(env), isTrue);
      expect(sxArtNetChanged(settings), isTrue);
      expect(
        File(fixtures).readAsStringSync(),
        '[Fixture1]\r\naddress = 1\r\nartnet_ip = 127.0.0.1\r\nid = 100\r\n[Fixture2]\r\naddress = 20\r\nartnet_ip = 127.0.0.1\r\nid = 101\r\n',
      );
      expect(File(param).readAsBytesSync().take(3), [0xEF, 0xBB, 0xBF], reason: 'the byte order mark is kept');
      expect(File(param).readAsStringSync(), contains('[Network]\r\nARTNETENABLE = yes\r\n'));
      expect(
        Directory(p.join(s.root)).listSync(recursive: true).where((f) => f.path.contains('sxtmp') || f.path.endsWith('.bak')),
        isEmpty,
        reason: 'no copies in the show',
      );
      sxArtNetPutBack(env, settings);
      expect(File(param).readAsBytesSync(), paramBefore);
      expect(File(fixtures).readAsBytesSync(), fixturesBefore);
      expect(sxArtNetChanged(settings), isFalse);
      expect(sxArtNetPutBack(env, settings), contains('nothing to put back'));
    });

    test('a change made in ShowXpress in between is kept when putting back', () {
      sxArtNetOn(env, settings);
      File(fixtures).writeAsStringSync('${File(fixtures).readAsStringSync()}[Fixture3]\r\naddress = 40\r\nid = 102\r\n');
      sxArtNetPutBack(env, settings);
      expect(
        File(fixtures).readAsStringSync(),
        '[Fixture1]\r\naddress = 1\r\nid = 100\r\n[Fixture2]\r\naddress = 20\r\nid = 101\r\n[Fixture3]\r\naddress = 40\r\nid = 102\r\n',
      );
      expect(File(param).readAsBytesSync(), paramBefore);
    });

    test('nothing is changed while ShowXpress is open', () {
      s.setOpen(true);
      expect(() => sxArtNetOn(env, settings), throwsA(isA<ToolError>()));
      expect(File(fixtures).readAsBytesSync(), fixturesBefore);
      expect(File(param).readAsBytesSync(), paramBefore);
    });

    test('already on: nothing to change', () {
      sxArtNetOn(env, settings);
      expect(sxArtNetOn(env, settings), contains('nothing to change'));
    });
  });

  group('a run', () {
    late ({Directory tmp, String root, bool Function() open, void Function(bool) setOpen}) s;
    late FakeArtNet net;
    late List<String> presses;
    late CompareRunner runner;
    var busy = '';
    var noArtNet = false;
    var answersAfter = 0; // state polls before ShowXpress answers, once launched
    var launched = false;

    setUp(() {
      s = sxLayout();
      final env = ShowEnv(s.root, sxRunning: s.open);
      sxArtNetOn(env, p.join(s.tmp.path, 'settings'));
      s.setOpen(true);
      net = FakeArtNet();
      presses = [];
      busy = '';
      noArtNet = false;
      answersAfter = 0;
      launched = false;
      runner = CompareRunner(
        show: () => env,
        settingsFolder: p.join(s.tmp.path, 'settings'),
        busy: () => busy,
        listen: (port) async {
          presses.add('listen $port');
          return net;
        },
        launch: () async {
          presses.add('launch');
          launched = true;
          return const ToolResult(ok: true);
        },
        settle: const Duration(milliseconds: 20),
        openWait: const Duration(milliseconds: 300),
        warm: Duration.zero,
        retry: const Duration(milliseconds: 10),
        press: (action, titles, {solo = false}) async {
          if (action == RemoteAction.state) {
            if (!launched || answersAfter-- > 0) return const RemoteState();
            presses.add('state');
            s.setOpen(true);
            return const RemoteState(connected: true);
          }
          presses.add('${action.name} ${titles.join(',')}');
          if (action == RemoteAction.press && !noArtNet) {
            final t = titles.single;
            // ShowXpress answers a moment later, BLUE wrongly
            Timer(const Duration(milliseconds: 30), () => net.send(t == 'RED' ? {1: 255} : {2: 99}));
          }
          return RemoteState(connected: true, missing: titles.where((t) => t == 'NOPE').toList());
        },
      );
    });
    tearDown(() => s.tmp.deleteSync(recursive: true));

    test('each button pressed on its own, recorded, compared and saved', () async {
      final info = runner.info();
      expect(info.buttons.map((b) => '${b.title} ${b.kind}'), ['RED scene', 'BLUE scene', 'BEAT beat']);
      await runner.start(['RED', 'BLUE', 'NOPE'], 3);
      expect(runner.info().running, isTrue);
      await runner.done;
      final done = runner.info();
      expect(done.running, isFalse);
      expect(done.error, '');
      expect(done.results.map((r) => '${r.title} ${r.verdict}'), ['RED MATCH', 'BLUE DIFFERENT', 'NOPE NOT COMPARED']);
      expect(presses, ['listen 6454', 'off ', 'press RED', 'release RED', 'off ', 'press BLUE', 'release BLUE', 'off ', 'press NOPE', 'release NOPE', 'off ']);
      expect(File(p.join(done.folder, 'RED.rec')).readAsStringSync(), contains('# pressed'));
      expect(File(p.join(done.folder, 'report.txt')).readAsStringSync(), contains('1 match, 1 different, 1 not compared'));
      // after a restart the last results are still there
      final again = CompareRunner(
        show: runner.show,
        settingsFolder: runner.settingsFolder,
        busy: () => '',
        press: (a, t, {solo = false}) async => const RemoteState(),
      );
      expect(again.info().results.length, 3);
    }, timeout: const Timeout(Duration(seconds: 30)));

    test('no Art-Net at all stops the run with the reason', () async {
      noArtNet = true;
      await runner.start(['RED', 'BLUE'], 3);
      await runner.done;
      final i = runner.info();
      expect(i.results.length, 1);
      expect(i.error, contains('No Art-Net came from ShowXpress'));
    }, timeout: const Timeout(Duration(seconds: 30)));

    test('refused while something else plays the lights', () async {
      busy = 'The Auto Show is running. Stop it first.';
      expect(runner.start(['RED'], 3), throwsA(isA<ToolError>()));
      expect(presses, isEmpty);
    });

    test('with ShowXpress closed it listens first, then opens ShowXpress and waits for it to answer', () async {
      s.setOpen(false);
      answersAfter = 3;
      await runner.start(['RED'], 3);
      await runner.done;
      final i = runner.info();
      expect(i.error, '');
      expect(i.results.map((r) => '${r.title} ${r.verdict}'), ['RED MATCH']);
      expect(presses, ['listen 6454', 'launch', 'state', 'off ', 'press RED', 'release RED', 'off ']);
    }, timeout: const Timeout(Duration(seconds: 30)));

    test('a ShowXpress that never answers stops the run with the reason, and nothing is pressed', () async {
      s.setOpen(false);
      answersAfter = 1 << 30;
      await runner.start(['RED'], 3);
      await runner.done;
      final i = runner.info();
      expect(i.error, contains("ShowXpress didn't answer"));
      expect(i.results, isEmpty);
      expect(presses.where((x) => x.startsWith('press')), isEmpty);
    }, timeout: const Timeout(Duration(seconds: 30)));

    test('stopping needs no show, so the engine stops cleanly on a computer without one', () async {
      final none = CompareRunner(
        show: () => throw ToolError("Can't find the show."),
        settingsFolder: p.join(Directory.systemTemp.path, 'sx_compare_noshow'),
        busy: () => '',
        press: (a, t, {solo = false}) async => const RemoteState(),
      );
      none.stop();
      await none.done;
    });
  });
}
