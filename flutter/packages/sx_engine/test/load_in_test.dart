import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  late Directory tmp;
  late String root;
  late List<Map<int, int>> sent;
  var playing = true, sx = false, takes = true;
  var now = 0.0;

  LoadInWalk walk() => LoadInWalk(
    show: () => ShowEnv(root, sxRunning: () => sx),
    clock: () => now,
    output: () => playing
        ? (channels) async {
            sent.add(channels);
            return takes;
          }
        : null,
  );

  setUp(() {
    sent = [];
    playing = true;
    sx = false;
    takes = true;
    now = 0;
    tmp = Directory.systemTemp.createTempSync('sx_loadin_');
    root = p.join(tmp.path, 'show');
    Directory(p.join(root, 'fixtures')).createSync(recursive: true);
    Directory(p.join(root, 'scenes')).createSync(recursive: true);
    // Mover A at 1: pan 0, upan 1, tilt 2, utilt 3, colour 4, dimmer 5 (0-based).
    File(p.join(root, 'fixtures', 'MOVER.txt')).writeAsStringSync(
      'ViewType = VIEW_TYPE_HEAD\r\n\r\nChannel = pan\r\n\r\nChannel = upan\r\n\r\nChannel = tilt\r\n\r\nChannel = utilt\r\n\r\n'
      'Channel = color\r\n white,0,9 red,10,19 \r\n\r\nChannel = dimmer\r\n dimmer,0,255 \r\n\r\n',
    );
    // Par at 20: dimmer 19, red 20, green 21, blue 22.
    File(
      p.join(root, 'fixtures', 'PAR.txt'),
    ).writeAsStringSync('ViewType = VIEW_TYPE_PAR_CAN\r\n\r\nChannel = dimmer\r\n\r\nChannel = red\r\n\r\nChannel = green\r\n\r\nChannel = blue\r\n\r\n');
    File(p.join(root, 'fixtures.ini')).writeAsStringSync(
      '[Fixture1]\r\naddress = 1\r\nname = Mover A\r\nmodel = MOVER\r\nquantity = 1\r\nid = 11\r\n'
      '[Fixture2]\r\naddress = 7\r\nname = Mover B\r\nmodel = MOVER\r\nquantity = 1\r\nid = 12\r\n'
      '[Fixture3]\r\naddress = 20\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 13\r\n',
    );
    // SX Studio reverses 140SR and 251SR heads: Mover B counts as one here.
    File(
      p.join(root, 'scenes', 'CENTER SPOT.scex'),
    ).writeAsStringSync('<Scene><Fixtures><Fixture name="Hybrid #1" model="Intimidator Hybrid 140SR (19ch)" id="12"/></Fixtures></Scene>');
  });

  tearDown(() => tmp.deleteSync(recursive: true));

  test('needs SX Player running and ShowXpress closed, and writes nothing', () async {
    final before = File(p.join(root, 'fixtures.ini')).readAsStringSync();
    playing = false;
    await expectLater(walk().start(), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('Start SX Player'))));
    playing = true;
    sx = true;
    await expectLater(walk().start(), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('Close ShowXpress'))));
    expect(sent, isEmpty);
    expect(File(p.join(root, 'fixtures.ini')).readAsStringSync(), before);
    expect(File(p.join(root, 'flip_state.json')).existsSync(), isFalse);
  });

  test('lights one head white, the others dark, and walks with OK and Dead', () async {
    final w = walk();
    var info = await w.start();
    expect(info.on, isTrue);
    expect(
      [for (final h in info.heads) '${h.name} ${h.address} ${h.moves} ${h.canFlip}'],
      ['Mover A 1 true false', 'Mover B 7 true true', 'Par 20 false false'],
    );
    expect(info.current!.where, 'Universe 1, address 1');
    final first = sent.last;
    expect(first[6], 255, reason: 'Mover A dimmer up');
    expect(first[1], 88, reason: 'the sweep starts at one side');
    expect(first[12], 0, reason: 'Mover B dark');
    expect([first[20], first[21], first[22], first[23]], [0, 0, 0, 0], reason: 'the par dark');

    now = 1.5; // a quarter through the sweep: half way across
    expect(w.frame(now)[1], 128);
    expect(w.frame(4.5)[3], 168, reason: 'then it tilts');
    w.frame(0);

    info = await w.mark('ok');
    expect(info.at, 1);
    expect(sent.last[12], 255);
    expect(sent.last[6], 0);
    info = await w.mark('dead');
    expect(info.at, 2);
    final par = sent.last;
    expect([par[20], par[21], par[22], par[23]], [255, 255, 255, 255]);
    expect(par.containsKey(1), isFalse, reason: 'movers dark, not moved');
    info = await w.mark('ok');
    expect(info.on, isFalse, reason: 'the last mark ends the walk');
    expect(sent.last, isEmpty, reason: 'and lets go of the heads');
    expect(info.dead.map((h) => h.name), ['Mover B']);
    expect(info.checked, 3);
  });

  test('flips switch the axis live and only on heads SX Studio can reverse', () async {
    File(p.join(root, 'flip_state.json')).writeAsStringSync('{"heads":{"12":{"pan":true}}}');
    final w = walk();
    await w.start();
    await expectLater(w.flip('pan'), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('140SR and 251SR'))));
    await w.go(1);
    expect(sent.last[7], 255 - 88, reason: 'the show reverses its pan already');
    var info = await w.flip('pan');
    expect(info.current!.flip, (pan: true, tilt: false));
    expect(sent.last[7], 88, reason: 'flipped back, live');
    info = await w.flip('tilt');
    expect(info.flips.single.flip, (pan: true, tilt: true));
    await expectLater(w.flip('roll'), throwsA(isA<ToolError>()));
    await w.end();
    expect(File(p.join(root, 'flip_state.json')).readAsStringSync(), '{"heads":{"12":{"pan":true}}}', reason: 'saving goes through Tonight\'s Rig');
  });

  test('says so when SX Player stops or does not take the channels', () async {
    final w = walk();
    takes = false;
    final info = await w.start();
    expect(info.error, contains('did not take'));
    playing = false;
    await w.go(1);
    expect(w.info().on, isFalse);
    expect(w.info().error, contains('SX Player stopped'));
    await expectLater(w.mark('ok'), throwsA(isA<ToolError>()));
  });

  test('the sweep pans one way, tilts, then comes back', () {
    expect(LoadInWalk.sweep(0), (88, 128));
    expect(LoadInWalk.sweep(3), (168, 128));
    expect(LoadInWalk.sweep(4.5), (168, 168));
    expect(LoadInWalk.sweep(6), (88, 128));
  });
}
