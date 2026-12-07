import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/show/file_edits.dart';
import 'package:sx_engine/src/show/show_transfer.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _scene = '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="255"/></Fixture></Step></Steps></Scene>';
const _movement = '''[Fixture_0]
ID = 100
Channels = dimmer,red
[dimmer]
Selected = 1
Duration = 2
Transition = 1
Point_0 = 0,0
Point_1 = 65535,65535
''';

void main() {
  late Directory scratch, source;
  void put(String rel, String text) => File(p.join(source.path, rel))
    ..parent.createSync(recursive: true)
    ..writeAsStringSync(text);

  setUp(() {
    scratch = Directory.systemTemp.createTempSync('sx_transfer_test_');
    source = Directory(p.join(scratch.path, 'Legacy copy'));
    put('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\ngroup = A\r\n');
    put('fixtures/PAR.txt', 'Channel = dimmer\r\n\r\nChannel = red\r\n');
    put('Editor/groups.ini', '[groups]\r\nA = Washes\r\n');
    put('scenes/RED.scex', _scene);
    put('scenes/BROKEN.scex', '<Scene>');
    put('param.ini', 'keep this source-only file');
    put('Timeline/movie.mov', 'unsupported');
    put('Live/live.ini', '''[live]
master_faders = 0
allow_live_mobile = yes
live_mobile_password = do-not-copy
[page1]
name = Main
nb_buttons = 4
[page1_button1]
name = movie.mov
title = Film
[page1_button2]
name = red.scex
title = MIDI description
trigger_note = 32
[page1_button3]
name = BROKEN.scex
title = Broken
[page1_button4]
name = ../unrelated.scex
title = Outside
''');
  });
  tearDown(() => scratch.deleteSync(recursive: true));

  Map<String, String> hashes(Directory folder) => {
    for (final f in folder.listSync(recursive: true, followLinks: false).whereType<File>())
      p.relative(f.path, from: folder.path): fileDigest(f.readAsBytesSync()),
  };

  test('reviewed import and export only write new destinations and preserve playback inputs', () async {
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: source.path, dmx: const FakeDmxSpec()),
      sx: const NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);
    final before = hashes(source);
    final show = p.join(scratch.path, 'Studio copy.sxshow');
    final review = await client.reviewTransfer(TransferKind.importShow, source.path, show);
    expect(File(show).existsSync(), isFalse);
    expect(
      review.items.where((item) => item.disposition == TransferDisposition.skipped).map((item) => item.path),
      containsAll(['param.ini', 'Timeline/movie.mov', 'scenes/BROKEN.scex', 'Live: Main, Outside']),
    );
    expect((await client.applyTransfer(TransferKind.importShow, review)).ok, isTrue);
    final imported = SxShow.read(show);
    expect(imported.patch, {'100': 1});
    expect(imported.files.keys, ['scenes/red.scex']);
    expect(imported.board.buttons.single.title, 'MIDI description');
    expect(utf8.decode(imported.bytesOf('Live/live.ini')!), isNot(contains('do-not-copy')));
    expect(hashes(source), before);
    await expectLater(client.reviewTransfer(TransferKind.importShow, source.path, show), throwsA(isA<ApiException>()));

    final destination = p.join(scratch.path, 'New ShowXpress copy');
    final export = await client.reviewTransfer(TransferKind.exportShow, show, destination);
    expect(Directory(destination).existsSync(), isFalse);
    expect(export.items.singleWhere((item) => item.path == 'fixtures.ini').disposition, TransferDisposition.skipped);
    expect(export.items.any((item) => item.disposition == TransferDisposition.native), isTrue);
    expect((await client.applyTransfer(TransferKind.exportShow, export)).ok, isTrue);
    final converted = hashes(Directory(destination));
    expect(converted.keys, containsAll([p.join('scenes', 'RED.scex'), 'sx_transfer.json']));
    expect(converted, isNot(contains('fixtures.ini')));
    expect(converted, isNot(contains('param.ini')));
    expect(hashes(source), before);
    final inside = p.join(source.path, 'Shadow copy');
    await expectLater(client.reviewTransfer(TransferKind.exportShow, show, inside), throwsA(isA<ApiException>()));
    expect(Directory(inside).existsSync(), isFalse);
  });

  test('keeps editable GPJ by default and can review the same loop baked into scene steps', () async {
    put('scenes/FADE.gpj', _movement);
    put('Editor/Generator/projects/UNPLAYABLE.gpj', '[Params]\nUnrecognised = 1\n');
    put('Live/live.ini', '[page1]\nname = Main\nnb_buttons = 1\n[page1_button1]\nname = fade.gpj\ntitle = Fade\n');
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: source.path, dmx: const FakeDmxSpec()),
      sx: const NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);
    final editable = p.join(scratch.path, 'Editable.sxshow');
    final mapped = await client.reviewTransfer(TransferKind.importShow, source.path, editable);
    expect(mapped.items.singleWhere((item) => item.path == 'scenes/FADE.gpj').disposition, TransferDisposition.mapped);
    expect(mapped.items.singleWhere((item) => item.path.endsWith('UNPLAYABLE.gpj')).disposition, TransferDisposition.skipped);
    expect((await client.applyTransfer(TransferKind.importShow, mapped)).ok, isTrue);
    expect(SxShow.read(editable).board.buttons.single.rel, 'scenes/FADE.gpj');

    final output = p.join(scratch.path, 'Baked.sxshow');
    final review = await client.reviewTransfer(TransferKind.importShow, source.path, output, bakeMovements: true);
    expect(review.items.singleWhere((item) => item.path == 'scenes/FADE baked.scex').disposition, TransferDisposition.baked);
    expect(File(output).existsSync(), isFalse);
    expect((await client.applyTransfer(TransferKind.importShow, review)).ok, isTrue);
    final baked = SxShow.read(output);
    expect(baked.rig.groups.single.fixtures, ['100']);
    expect(baked.board.buttons.single.rel, 'scenes/FADE baked.scex');
    expect(baked.bytesOf('scenes/FADE.gpj'), isNull);
    final steps = baked.files['scenes/fade baked.scex']!.scene!.steps;
    expect(steps.map((step) => step.cs), [5, 5, 5, 5]);
    expect(steps.map((step) => step.fixtures.single.$2.single.$2), [0, 64, 128, 191]);
  });

  test('a stale review writes nothing and a divergent previous project stays intact', () {
    final first = p.join(scratch.path, 'First.sxshow'), next = p.join(scratch.path, 'Next.sxshow');
    final original = reviewShowTransfer(TransferKind.importShow, source.path, first);
    original.apply(original.report.revision);
    final prevFile = File(first);
    final archive = SxShow.read(first).toJson();
    final changed = utf8.encode(_scene.replaceFirst('255', '164'));
    archive['raw'] = {...archive.obj('raw'), 'scenes/RED.scex': base64Encode(gzip.encode(changed))};
    archive['hashes'] = {...archive.obj('hashes'), 'scenes/RED.scex': fileDigest(changed)};
    prevFile.writeAsStringSync(jsonEncode(archive));
    final before = prevFile.readAsBytesSync();

    put('scenes/RED.scex', _scene.replaceFirst('255', '63'));
    final review = reviewShowTransfer(TransferKind.importShow, source.path, next, previous: first);
    expect(review.report.items.singleWhere((item) => item.path == 'scenes/RED.scex').disposition, TransferDisposition.conflict);
    put('scenes/RED.scex', _scene.replaceFirst('255', '39'));
    final newPlan = reviewShowTransfer(TransferKind.importShow, source.path, next, previous: first);
    expect(() => newPlan.apply(review.report.revision), throwsA(isA<ToolError>()));
    expect(File(next).existsSync(), isFalse);
    newPlan.apply(newPlan.report.revision);
    expect(prevFile.readAsBytesSync(), before);
    expect(utf8.decode(SxShow.read(next).bytesOf('scenes/RED.scex')!), contains('value="39"'));
  });
}
