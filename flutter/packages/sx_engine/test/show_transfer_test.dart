import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/show/change_history.dart';
import 'package:sx_engine/src/show/file_edits.dart';
import 'package:sx_engine/src/show/show_transfer.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _scene = '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="255"/></Fixture></Step></Steps></Scene>';
const _sceneBlue = '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="128"/></Fixture></Step></Steps></Scene>';

class _FakeSx implements SxApp {
  @override
  bool running = false;

  @override
  Future<ToolResult> launch() async => const ToolResult(ok: true);

  @override
  Future<ToolResult> close({bool force = false}) async {
    running = false;
    return const ToolResult(ok: true);
  }
}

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

  group('E3 existing ShowXpress folder export', () {
    /// Builds a standalone .sxshow with modified RED, new BLUE, unchanged PAR.txt and modified fixtures.ini.
    String buildModifiedStandalone(String targetDir) {
      final staged = Directory(p.join(scratch.path, 'studio_src_${DateTime.now().microsecondsSinceEpoch}'));
      void writeStaged(String rel, String text) => File(p.join(staged.path, rel))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(text);
      writeStaged('fixtures.ini', '[Fixture1]\r\naddress = 17\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\ngroup = A\r\n');
      writeStaged('fixtures/PAR.txt', 'Channel = dimmer\r\n\r\nChannel = red\r\n');
      writeStaged('Editor/groups.ini', '[groups]\r\nA = Washes\r\n');
      writeStaged('scenes/RED.scex', _scene.replaceFirst('255', '180'));
      writeStaged('scenes/BLUE.scex', _sceneBlue);
      writeStaged('Live/live.ini', '''[live]
master_faders = 0
[page1]
name = Main
nb_buttons = 2
[page1_button1]
name = RED.scex
title = Red
[page1_button2]
name = BLUE.scex
title = Blue
''');
      final sxshow = p.join(scratch.path, 'Edited_${DateTime.now().microsecondsSinceEpoch}.sxshow');
      final review = reviewShowTransfer(TransferKind.importShow, staged.path, sxshow);
      review.apply(review.report.revision);
      return sxshow;
    }

    test(
      'reviews create/replace/unchanged/skipped with hashes, writes external journal, keeps param.ini and fixtures.ini untouched by default, and reverts cleanly',
      () async {
        final settingsDir = p.join(scratch.path, 'settings');
        final sx = _FakeSx();
        final engine = Engine(
          EngineConfig(port: 0, token: 'test', showPath: source.path, settingsDir: settingsDir, dmx: const FakeDmxSpec()),
          sx: sx,
        );
        await engine.start();
        addTearDown(engine.stop);
        final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
        addTearDown(client.close);

        final before = hashes(source);
        final sxshow = buildModifiedStandalone(source.path);
        final review = await client.reviewTransfer(TransferKind.exportShow, sxshow, source.path, destinationMode: TransferDestination.existing);
        expect(review.isExisting, isTrue);
        expect(review.includeFixtures, isFalse);
        expect(review.sxOpen, isFalse);
        expect(hashes(source), before, reason: 'review must be strictly read-only');

        final red = review.items.singleWhere((i) => i.path == 'scenes/RED.scex');
        final blue = review.items.singleWhere((i) => i.path == 'scenes/BLUE.scex');
        final par = review.items.singleWhere((i) => i.path == 'fixtures/PAR.txt');
        final patch = review.items.singleWhere((i) => i.path == 'fixtures.ini');
        final param = review.items.singleWhere((i) => i.path == 'param.ini');
        expect(red.action, TransferFileAction.replace);
        expect(red.beforeSha, before[p.join('scenes', 'RED.scex')]);
        expect(red.afterSha, isNot(red.beforeSha));
        expect(blue.action, TransferFileAction.create);
        expect(blue.beforeSha, '-');
        expect(blue.afterSha, isNot('-'));
        expect(par.action, TransferFileAction.unchanged);
        expect(par.beforeSha, par.afterSha);
        expect(patch.action, TransferFileAction.skipped);
        expect(patch.beforeSha, before['fixtures.ini']);
        expect(patch.afterSha, patch.beforeSha);
        expect(param.action, TransferFileAction.skipped);
        expect(param.beforeSha, before['param.ini']);

        final applied = await client.applyTransfer(TransferKind.exportShow, review);
        expect(applied.ok, isTrue, reason: applied.error);
        final journalId = '${applied.extra['journalId']}';
        final journalPath = '${applied.extra['journalPath']}';
        expect(journalId, isNotEmpty);
        expect(File(journalPath).existsSync(), isTrue);
        expect(p.isWithin(source.path, journalPath), isFalse, reason: 'journal must be outside the show folder');
        expect(p.isWithin(settingsDir, journalPath), isTrue);
        expect(File(p.join(source.path, 'sx_transfer.json')).existsSync(), isFalse);
        expect(File(p.join(source.path, 'scenes', 'RED.scex')).readAsStringSync(), contains('value="180"'));
        expect(File(p.join(source.path, 'scenes', 'BLUE.scex')).existsSync(), isTrue);
        expect(hashes(source)['param.ini'], before['param.ini']);
        expect(hashes(source)['fixtures.ini'], before['fixtures.ini']);

        final journals = await client.transferJournals(destination: source.path);
        expect(journals, hasLength(1));
        expect(journals.single.id, journalId);
        expect(journals.single.finished, isTrue);
        expect(journals.single.reverted, isFalse);

        // Change history also recorded the live export.
        final history = engine.find<ShowChangeHistory>()!.list();
        expect(history.list('entries', (j) => j).first['action'], 'ShowXpress export');

        // Revert from external journal restores replaced files and removes created ones.
        final reverted = await client.revertTransfer(journalId);
        expect(reverted.ok, isTrue, reason: reverted.error);
        expect(hashes(source), before);
        expect((await client.transferJournals(destination: source.path)).single.reverted, isTrue);
      },
    );

    test('open ShowXpress requires queueing, hash drift stops queued export, and matching hashes let it drain cleanly', () async {
      final settingsDir = p.join(scratch.path, 'settings_q');
      final sx = _FakeSx()..running = true;
      final engine = Engine(
        EngineConfig(port: 0, token: 'test', showPath: source.path, settingsDir: settingsDir, dmx: const FakeDmxSpec()),
        sx: sx,
      );
      await engine.start();
      addTearDown(engine.stop);
      final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
      addTearDown(client.close);

      final sxshow = buildModifiedStandalone(source.path);
      // Switch to SX Studio mode too so we prove queueing works from Studio mode.
      await client.switchWorkspace(WorkspaceMode.studio, path: sxshow, stop: 'ShowXpress');
      sx.running = true;

      final before = hashes(source);
      final review = await client.reviewTransfer(TransferKind.exportShow, sxshow, source.path, destinationMode: TransferDestination.existing);
      expect(review.sxOpen, isTrue);

      // Direct apply while ShowXpress is open is refused.
      final direct = await client.applyTransfer(TransferKind.exportShow, review, queue: false);
      expect(direct.ok, isFalse);
      expect(direct.error, contains('ShowXpress is open'));
      expect(hashes(source), before);

      // Queue apply while ShowXpress is open.
      final queued = await client.applyTransfer(TransferKind.exportShow, review, queue: true);
      expect(queued.ok, isTrue, reason: queued.error);
      expect(queued.extra['queued'], isTrue);
      expect(engine.queue.isEmpty, isFalse);
      expect(hashes(source), before);

      // Drift a target file before ShowXpress closes: queued export MUST stop without overwriting.
      File(p.join(source.path, 'scenes', 'RED.scex')).writeAsStringSync(_scene.replaceFirst('255', '99'));
      final drifted = hashes(source);
      sx.running = false;
      await engine.queue.run(reopen: false);
      expect(hashes(source), drifted);
      expect(engine.queue.done!.list('results', (j) => j).single['ok'], isFalse);
      expect(engine.queue.done!.list('results', (j) => j).single['error'], contains('changed while this export was waiting'));

      // Re-review with current disk hashes while ShowXpress is open, queue again, close without drift -> drains and writes!
      sx.running = true;
      final freshReview = await client.reviewTransfer(TransferKind.exportShow, sxshow, source.path, destinationMode: TransferDestination.existing);
      final queuedOk = await client.applyTransfer(TransferKind.exportShow, freshReview, queue: true);
      expect(queuedOk.extra['queued'], isTrue);
      sx.running = false;
      await engine.queue.run(reopen: false);
      expect(engine.queue.done!.list('results', (j) => j).single['ok'], isTrue);
      expect(File(p.join(source.path, 'scenes', 'RED.scex')).readAsStringSync(), contains('value="180"'));
      expect(File(p.join(source.path, 'scenes', 'BLUE.scex')).existsSync(), isTrue);
      expect((await client.transferJournals(destination: source.path)), hasLength(1));
    });

    test('hash drift stops direct apply and fixtures.ini only writes with explicit opt-in while param.ini stays untouched', () async {
      final settingsDir = p.join(scratch.path, 'settings_patch');
      final sx = _FakeSx();
      final engine = Engine(
        EngineConfig(port: 0, token: 'test', showPath: source.path, settingsDir: settingsDir, dmx: const FakeDmxSpec()),
        sx: sx,
      );
      await engine.start();
      addTearDown(engine.stop);
      final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
      addTearDown(client.close);

      final sxshow = buildModifiedStandalone(source.path);
      final review = await client.reviewTransfer(
        TransferKind.exportShow,
        sxshow,
        source.path,
        destinationMode: TransferDestination.existing,
        includeFixtures: true,
      );
      final patchItem = review.items.singleWhere((i) => i.path == 'fixtures.ini');
      expect(patchItem.action, TransferFileAction.replace);
      expect(patchItem.beforeSha, isNot(patchItem.afterSha));
      expect(review.items.singleWhere((i) => i.path == 'param.ini').action, TransferFileAction.skipped);

      // Mutate an unchanged target file before direct apply -> base revision check stops it!
      final parPath = p.join(source.path, 'fixtures', 'PAR.txt');
      final originalPar = File(parPath).readAsStringSync();
      File(parPath).writeAsStringSync('$originalPar\r\n# drifted\r\n');
      final driftedBefore = hashes(source);
      final staleApply = await client.applyTransfer(TransferKind.exportShow, review);
      expect(staleApply.ok, isFalse);
      expect(staleApply.error, contains('changed since review'));
      expect(hashes(source), driftedBefore);

      // Fresh review with includeFixtures: true updates fixtures.ini, leaves param.ini untouched, and reverts cleanly!
      final beforeParam = hashes(source)['param.ini'];
      final beforePatch = File(p.join(source.path, 'fixtures.ini')).readAsStringSync();
      final fresh = await client.reviewTransfer(
        TransferKind.exportShow,
        sxshow,
        source.path,
        destinationMode: TransferDestination.existing,
        includeFixtures: true,
      );
      final applied = await client.applyTransfer(TransferKind.exportShow, fresh);
      expect(applied.ok, isTrue, reason: applied.error);
      expect(File(p.join(source.path, 'fixtures.ini')).readAsStringSync(), contains('address = 17'));
      expect(hashes(source)['param.ini'], beforeParam);

      // External edit after export blocks revert so user changes are never clobbered.
      final redPath = p.join(source.path, 'scenes', 'RED.scex');
      final exportedRed = File(redPath).readAsStringSync();
      File(redPath).writeAsStringSync(_scene.replaceFirst('255', '77'));
      final blockedRevert = await client.revertTransfer('${applied.extra['journalId']}');
      expect(blockedRevert.ok, isFalse);
      expect(blockedRevert.error, contains('changed after this export'));

      // Once RED.scex matches exported bytes again, revert restores fixtures.ini too.
      File(redPath).writeAsStringSync(exportedRed);
      final okRevert = await client.revertTransfer('${applied.extra['journalId']}');
      expect(okRevert.ok, isTrue, reason: okRevert.error);
      expect(File(p.join(source.path, 'fixtures.ini')).readAsStringSync(), beforePatch);
      expect(hashes(source)['param.ini'], beforeParam);
    });
  });
}
