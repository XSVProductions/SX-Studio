import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/src/player/player_source.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

import 'sx_show_frames.dart';
import 'test_show.dart';

/// A show with what can go wrong in it: a chase with fades and a light
/// that isn't patched, a broken scene, an empty one, movements with shift and
/// jumps, one with nobody patched, one with nothing ticked, a missing file,
/// and a button whose name differs in case from its file.
Directory _show() {
  final d = Directory.systemTemp.createTempSync('sx_show_');
  void put(String rel, String text) {
    File(p.join(d.path, rel))
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(text);
  }

  put('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nid = 100\r\n\r\n[Fixture2]\r\naddress = 20\r\nid = 200\r\n');
  String scene(String steps) => '<?xml version="1.0" encoding="UTF-8"?>\n<Scene><Steps>$steps</Steps></Scene>';
  String fx(String id, String chans) => '<Fixture id="$id">$chans</Fixture>';
  put('scenes/RED.scex', scene('<Step length="100">${fx('100', '<Channel index="0" value="255"/>')}</Step>'));
  put(
    'scenes/CHASE.scex',
    scene(
      '<Step length="3">${fx('100', '<Channel index="0" value="40" fade="1"/><Channel index="5" value="300"/>')}${fx('999', '<Channel index="0" value="1"/>')}</Step>'
      '<Step length="23">${fx('100', '<Channel index="0" value="220" fade="1"/>')}${fx('200', '<Channel index="2" value="90"/><Channel index="x" value="5"/>')}</Step>'
      '<Step length="nope">${fx('200', '<Channel index="2" value="10" fade="1"/>')}</Step>',
    ),
  );
  put('scenes/BROKEN.scex', '<Scene><Steps><Step length="10">');
  put('scenes/EMPTY.scex', '<Scene></Scene>');
  put('scenes/SPARE.scex', scene('<Step length="50">${fx('200', '<Channel index="0" value="7"/>')}</Step>'));
  put('scenes/ODD.sce', scene('<Step length="20">${fx('100', '<Channel index="3" value="60"/>')}</Step>'));
  const heads =
      '[Params]\nPanTiltShift = 0.0\n[Fixture_0]\nID = 100\nName = A\nChannels = pan,upan,tilt,utilt,dimmer\nReversePan = 0\nReverseTilt = 0\n'
      'OffsetPan = 0\nOffsetTilt = 0\nZoomPan = 0\nZoomTilt = 0\n[Fixture_1]\nID = 200\nName = A #2\nChannels = pan, upan ,tilt,utilt,,dimmer\n'
      'ReversePan = 1\nReverseTilt = 0\nOffsetPan = 300\nOffsetTilt = -150.5\nZoomPan = 20\nZoomTilt = -10\n';
  put(
    'Editor/Generator/projects/CIRCLE.gpj',
    '﻿$heads[Pan/Tilt/uPan/uTilt]\nSelected = 1\nTransition = 2\nDuration = 40\nShift = 12.5\n'
        'Point_0 = 20000,50000\nPoint_2 = 26000,52000\nPoint_1 = 30000,41000\nPoint_3 = 21000,44000\n'
        '[dimmer]\nSelected = 1\nTransition = 0\nDuration = 20\nShift = 30.0\nPoint_0 = 40000,65535\nPoint_1 = 0,10000\nPoint_2 = 20000,30000\n',
  );
  put(
    'Editor/Generator/projects/LINES.gpj',
    '$heads[Pan/Tilt/uPan/uTilt]\nSelected = 1\nTransition = 1\nDuration = 0.5\nShift = -25\nPoint_0 = 0,0\nPoint_1 = 65535,65535\n'
        '[dimmer]\nSelected = 0\nPoint_0 = 0,0\n',
  );
  put('Editor/Generator/projects/NOBODY.gpj', '[Fixture_0]\nID = 999\nChannels = dimmer\n[dimmer]\nSelected = 1\nPoint_0 = 0,100\n');
  put('Editor/Generator/projects/NOTHING.gpj', '$heads[dimmer]\nSelected = 0\nPoint_0 = 0,100\n');
  put('auto_show.json', '{"bpm": 128}');
  var n = 0;
  String button(String name, {String extra = ''}) =>
      '[page1_button${++n}]\r\nline = 1\r\ncolumn = $n\r\nname = $name\r\ntitle = ${name.split('.').first}\r\ntrigger_keyboard = $n\r\n$extra\r\n';
  final buttons = [
    button('RED.scex'),
    button('CHASE.scex', extra: 'speed = auto_bpm\r\nbeats = 2\r\nmasterspeedfader = 1\r\n'),
    for (final f in ['BROKEN.scex', 'EMPTY.scex', 'CIRCLE.gpj', 'LINES.gpj', 'NOBODY.gpj', 'NOTHING.gpj', 'GONE.scex', 'circle.gpj', 'ODD.sce']) button(f),
  ];
  put(
    'Live/live.ini',
    '[live]\r\nmaster_faders = 1\r\n\r\n[master_faders]\r\ncaption_fader0 = SPEED\r\ntype_fader0 = 1\r\n\r\n'
        '[page1]\r\nname = ALL\r\n\r\n${buttons.join()}',
  );
  return d;
}

void main() {
  late Directory show;
  late Directory store;
  setUp(() {
    show = _show();
    store = Directory.systemTemp.createTempSync('sx_show_store_');
  });
  tearDown(() {
    show.deleteSync(recursive: true);
    store.deleteSync(recursive: true);
  });

  Map<String, int> filesIn(Directory d) => {for (final f in d.listSync(recursive: true).whereType<File>()) p.relative(f.path, from: d.path): f.lengthSync()};

  test('an .sxshow plays every button exactly as the files do', () {
    final sx = importSxShow(ShowEnv(show.path));
    expect(sx.board.buttons, hasLength(11));
    expect(sx.files.keys, containsAll(['scenes/spare.scex', 'editor/generator/projects/circle.gpj']), reason: 'files no button uses are in it too');
    expect(sx.files['scenes/broken.scex']!.error, isNotNull);
    expect(sx.files['scenes/empty.scex']!.error, 'the scene has no steps');
    expect(sx.startBpm, 128);
    expect(framesDiffer(show.path, sx), isEmpty);

    // and it would see one wrong value in one step, or a changed message
    final j = sx.toJson();
    final chase = ((j['files']! as Map<String, Object?>)['scenes/chase.scex']! as Map<String, Object?>)['scene']! as Map<String, Object?>;
    (((chase['steps']! as List<Object?>)[1]! as List<Object?>)[1]! as List<Object?>)[2] = 221;
    ((j['files']! as Map<String, Object?>)['scenes/empty.scex']! as Map<String, Object?>)['error'] = 'other';
    expect(framesDiffer(show.path, SxShow.fromJson(j)), [
      startsWith('CHASE: frame at '),
      'EMPTY: pressing says "EMPTY: the scene has no steps" from the files, "EMPTY: other" from the .sxshow',
    ]);
  });

  test('read back, it is what was written and plays the same', () {
    final path = p.join(store.path, 'Show.sxshow');
    final sx = importSxShow(ShowEnv(show.path))..write(path);
    final back = SxShow.read(path);
    expect(jsonEncode(back.toJson()), jsonEncode(sx.toJson()));
    expect(framesDiffer(show.path, back), isEmpty);
    final j = jsonDecode(File(path).readAsStringSync()) as Map<String, Object?>;
    expect(j['report'], {
      'buttons': 11,
      'scenes': 4,
      'movements': 4,
      'broken': ['scenes/BROKEN.scex', 'scenes/EMPTY.scex'],
      'fixtures': 2,
      'models': 0,
      'groups': 0,
      'notes': [],
    });
  });

  test('playing from the show file is on unless it was turned off', () {
    expect(readPlayFromShowFile(store.path), isTrue, reason: 'no setting yet');
    writePlayFromShowFile(store.path, false);
    expect(readPlayFromShowFile(store.path), isFalse);
    writePlayFromShowFile(store.path, true);
    expect(readPlayFromShowFile(store.path), isTrue);
    showFileSetting(store.path).writeAsStringSync('{damaged');
    expect(readPlayFromShowFile(store.path), isTrue, reason: 'a damaged setting means the default');
  });

  test('numbers JSON has no word for survive the trip', () {
    for (final v in [double.nan, double.infinity, double.negativeInfinity, -0.0, 1.0, 0.1 + 0.2, 1e300]) {
      final back = numOfJson(jsonDecode(jsonEncode(numJson(v))));
      expect(back.isNaN ? 'NaN' : back, v.isNaN ? 'NaN' : v);
      expect(back.isNegative, v.isNegative);
    }
  });

  test('another version, or not an .sxshow, is refused', () {
    final j = importSxShow(ShowEnv(show.path)).toJson()..['version'] = sxShowVersion + 1;
    expect(() => SxShow.fromJson(j), throwsFormatException);
    expect(() => SxShow.fromJson({'format': 'other'}), throwsFormatException);
  });

  test('built again when a file it was read from changes, comes or goes, and only then', () {
    final env = ShowEnv(show.path);
    final path = p.join(store.path, 'Show.sxshow');
    final first = ensureSxShow(env, path);
    expect(File(path).existsSync(), isTrue);
    // nothing changed: the file as written is still good (a read that fails, as
    // it can under heavy load, builds it again, so builtAt alone can't say)
    expect(sxShowStale(SxShow.read(path), env), isFalse);
    expect(SxShow.read(path).builtAt, first.builtAt);
    bool stale(void Function() change) {
      final before = importSxShow(env);
      change();
      return sxShowStale(before, env);
    }

    File f(String rel) => File(p.join(show.path, rel));
    expect(stale(() {}), isFalse);
    expect(stale(() => f('df_aim_state.json').writeAsStringSync('{}')), isFalse, reason: 'not a file it reads');
    expect(stale(() => f('rig_state.json').writeAsStringSync('{}')), isTrue, reason: 'the rig part reads it');
    expect(stale(() => f('scenes/RED.scex').writeAsStringSync('${f('scenes/RED.scex').readAsStringSync()} ')), isTrue);
    expect(stale(() => f('scenes/NEW.scex').writeAsStringSync('<Scene/>')), isTrue);
    expect(stale(() => f('scenes/SPARE.scex').deleteSync()), isTrue);
    expect(stale(() => f('Editor/Generator/projects/LINES.gpj').writeAsStringSync('[Fixture_0]\n')), isTrue);
    expect(stale(() => f('Live/live.ini').writeAsStringSync('${f('Live/live.ini').readAsStringSync()}\r\n')), isTrue);
    expect(stale(() => f('fixtures.ini').writeAsStringSync('${f('fixtures.ini').readAsStringSync()}\r\n')), isTrue);
    expect(stale(() => f('auto_show.json').deleteSync()), isTrue);
    expect(sxShowStale(importSxShow(env), ShowEnv(store.path)), isTrue, reason: 'another show folder');

    // and ensureSxShow plays the new file
    f('scenes/RED.scex').writeAsStringSync('<Scene><Steps><Step length="10"><Fixture id="100"><Channel index="0" value="9"/></Fixture></Step></Steps></Scene>');
    final again = ensureSxShow(env, path);
    expect(again.files['scenes/red.scex']!.scene!.steps.single.fixtures.single.$2.single, (0, 9, false));
    expect(framesDiffer(show.path, again), isEmpty);
    // a file that can't be read is built again, not a failure
    File(path).writeAsStringSync('{not json');
    expect(ensureSxShow(env, path).files, isNotEmpty);
  });

  test("reads only: the show folder isn't touched", () {
    final before = filesIn(show);
    ensureSxShow(ShowEnv(show.path), p.join(store.path, 'Show.sxshow'));
    expect(filesIn(show), before);
  });

  test("a show without fixtures.ini is refused as the player refuses it", () {
    File(p.join(show.path, 'fixtures.ini')).deleteSync();
    expect(
      () => importSxShow(ShowEnv(show.path)),
      throwsA(isA<PlayerError>().having((e) => e.message, 'message', "The show's fixture list (fixtures.ini) was not found.")),
    );
  });

  test('a file outside the show folder still plays from disk; a missing one inside says so', () {
    final sx = importSxShow(ShowEnv(show.path));
    final src = SxShowSource(sx, show.path);
    final outside = File(p.join(store.path, 'OUT.scex'))..writeAsStringSync('<Scene><Steps><Step length="10"/></Steps></Scene>');
    expect(src.scene(outside.path).steps, hasLength(1));
    final gone = '${show.path}/scenes/NOT HERE.scex';
    expect(() => src.stamp(gone), throwsA(isA<PlayerError>().having((e) => e.message, 'message', "Could not find file '$gone'.")));
    // with Windows slashes and another case, as the SX Player screen may send
    final red = p.join(show.path.toUpperCase(), 'scenes', 'red.scex').replaceAll('/', r'\');
    expect(src.scene(red).steps, hasLength(1));
  });

  test('the SX Player plays from an .sxshow', () async {
    final path = p.join(store.path, 'Show.sxshow');
    ensureSxShow(ShowEnv(show.path), path);
    // the files change after it was built: the player plays what it holds
    File(p.join(show.path, 'scenes', 'RED.scex')).deleteSync();
    final log = File(p.join(store.path, '_dmx_frame.txt'));
    final pl = await SxPlayer.start(PlayerConfig(show: show.path, dmx: FakeDmxSpec(log.path), sxShow: path));
    addTearDown(pl.stop);
    pl.send(const PressCommand('page1_button1'));
    await until(() => frameOf(log)[1] == 255, reason: 'RED on');
    await pl.stop();
  });

  test("an .sxshow that can't be read stops the player with a reason", () async {
    final path = p.join(store.path, 'Show.sxshow');
    File(path).writeAsStringSync('{}');
    final log = File(p.join(store.path, '_dmx_frame.txt'));
    await expectLater(
      SxPlayer.start(PlayerConfig(show: show.path, dmx: FakeDmxSpec(log.path), sxShow: path)),
      throwsA(predicate((Object e) => '$e'.contains('Could not read the show file'))),
    );
  });
}
