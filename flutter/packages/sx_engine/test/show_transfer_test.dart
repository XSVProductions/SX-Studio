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
    // Resolved, because the engine reports canonical paths (Windows 8.3 names, Mac /private/var).
    scratch = Directory(Directory.systemTemp.createTempSync('sx_transfer_test_').resolveSymbolicLinksSync());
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
        final mergedLive = File(p.join(source.path, 'Live', 'live.ini')).readAsStringSync();
        expect(mergedLive, contains('allow_live_mobile = yes'));
        expect(mergedLive, contains('live_mobile_password = do-not-copy'));
        expect(mergedLive, contains('[page1_button2]'));
        expect(mergedLive, contains('trigger_note = 32'));
        expect(mergedLive, contains('[page1_button5]'));
        assertNoDuplicateCells(LiveInfo.read(ShowEnv(source.path)));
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
      assertNoDuplicateCells(LiveInfo.read(ShowEnv(source.path)));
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
      assertNoDuplicateCells(LiveInfo.read(ShowEnv(source.path)));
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

    test('merges Live/live.ini in place keeping triggers, MIDI, OS2L, mobile, section names, and skipping unmergeable pages', () {
      final dest = Directory(p.join(scratch.path, 'dest_live_merge'));
      void writeDest(String rel, String text) => File(p.join(dest.path, rel))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(text);
      writeDest('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\ngroup = A\r\n');
      writeDest('fixtures/PAR.txt', 'Channel = dimmer\r\n\r\nChannel = red\r\n');
      writeDest('Editor/groups.ini', '[groups]\r\nA = Washes\r\n');
      writeDest('scenes/RED.scex', _scene);
      writeDest('scenes/GREEN.scex', _sceneBlue);
      writeDest('scenes/EXTRA.scex', _scene);
      writeDest('param.ini', 'keep-param-intact');
      const richLive =
          '[live]\r\n'
          'master_faders = 1\r\n'
          'fader1_midi_device = 0\r\n'
          'fader1_midi_channel = 1\r\n'
          'fader1_midi_type = 1\r\n'
          'fader1_midi_note = 48\r\n'
          'allow_live_mobile = yes\r\n'
          'live_mobile_password = keep-secret\r\n'
          'os2l_enabled = yes\r\n'
          '[page]\r\n'
          'number = 1\r\n'
          '[page1]\r\n'
          'name = Main\r\n'
          'swap = yes\r\n'
          'live_mobile = yes\r\n'
          'nb_buttons = 3\r\n'
          '[page1_button1]\r\n'
          'line = 1\r\n'
          'column = 1\r\n'
          'name = RED.scex\r\n'
          'title = Red\r\n'
          'trigger_midi_device = 0\r\n'
          'trigger_midi_channel = 1\r\n'
          'trigger_midi_type = 0\r\n'
          'trigger_midi_note = 11\r\n'
          'trigger_midiout_device = 0\r\n'
          'trigger_midiout_channel = 7\r\n'
          'trigger_midiout_type = 0\r\n'
          'trigger_midiout_note = 11\r\n'
          'trigger_midiout_data = 3\r\n'
          'trigger_midiout_data_off = 1\r\n'
          '[page1_button2]\r\n'
          'line = 1\r\n'
          'column = 2\r\n'
          'name = GREEN.scex\r\n'
          'title = Green\r\n'
          'trigger_midi_device = 0\r\n'
          'trigger_midi_channel = 1\r\n'
          'trigger_midi_type = 0\r\n'
          'trigger_midi_note = 12\r\n'
          'trigger_midiout_note = 12\r\n'
          'trigger_os2l = green_cue\r\n'
          '[page1_button3]\r\n'
          'line = 1\r\n'
          'column = 3\r\n'
          'name = EXTRA.scex\r\n'
          'title = Extra\r\n'
          'trigger_midi_device = 0\r\n'
          'trigger_midi_channel = 1\r\n'
          'trigger_midi_type = 0\r\n'
          'trigger_midi_note = 13\r\n'
          'trigger_midiout_note = 13\r\n';
      writeDest('Live/live.ini', richLive);

      final beforeApcPreview = apcPreview(ShowEnv(dest.path));
      final beforeApc = beforeApcPreview.pads.map((b) => '${b.sec}:${b.note}:${b.outNote}').toList();
      final beforeFaders = beforeApcPreview.faders.map((f) => '${f.n}:${f.cc}').toList();

      // 1. Exact round trip (import -> .sxshow -> export back) keeps live.ini 100% byte-identical.
      final roundTripShow = p.join(scratch.path, 'RoundTrip.sxshow');
      final imported = reviewShowTransfer(TransferKind.importShow, dest.path, roundTripShow);
      imported.apply(imported.report.revision);
      final roundTripExport = reviewShowTransfer(TransferKind.exportShow, roundTripShow, dest.path, destinationMode: TransferDestination.existing);
      final rtLive = roundTripExport.report.items.singleWhere((i) => i.path == 'Live/live.ini');
      expect(rtLive.action, TransferFileAction.unchanged);
      expect(rtLive.beforeSha, rtLive.afterSha);

      // 2. Modified .sxshow: Red unchanged, Green file changed to GREEN_V2.scex (matched by title),
      // Extra omitted from source (must NOT be deleted), Blue added as new button.
      final editedSrc = Directory(p.join(scratch.path, 'edited_live_src'));
      void writeEdited(String rel, String text) => File(p.join(editedSrc.path, rel))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(text);
      writeEdited('fixtures.ini', File(p.join(dest.path, 'fixtures.ini')).readAsStringSync());
      writeEdited('fixtures/PAR.txt', File(p.join(dest.path, 'fixtures', 'PAR.txt')).readAsStringSync());
      writeEdited('Editor/groups.ini', '[groups]\r\nA = Washes\r\n');
      writeEdited('scenes/RED.scex', _scene);
      writeEdited('scenes/GREEN_V2.scex', _sceneBlue);
      writeEdited('scenes/BLUE.scex', _sceneBlue);
      writeEdited(
        'Live/live.ini',
        '[live]\r\nmaster_faders = 1\r\n[page1]\r\nname = Main\r\nswap = yes\r\nnb_buttons = 3\r\n'
            '[page1_button1]\r\nname = RED.scex\r\ntitle = Red\r\n'
            '[page1_button2]\r\nname = GREEN_V2.scex\r\ntitle = Green\r\n'
            '[page1_button3]\r\nname = BLUE.scex\r\ntitle = Blue\r\n',
      );
      final editedShow = p.join(scratch.path, 'EditedMerge.sxshow');
      final impEdited = reviewShowTransfer(TransferKind.importShow, editedSrc.path, editedShow);
      impEdited.apply(impEdited.report.revision);

      final mergeReview = reviewShowTransfer(TransferKind.exportShow, editedShow, dest.path, destinationMode: TransferDestination.existing);
      final mergeLive = mergeReview.report.items.singleWhere((i) => i.path == 'Live/live.ini');
      expect(mergeLive.action, TransferFileAction.replace);
      expect(mergeReview.report.items.any((i) => i.path.contains('page1_button1') && i.detail.contains('Unchanged button')), isTrue);
      expect(mergeReview.report.items.any((i) => i.path.contains('page1_button2') && i.detail.contains('Changed file: GREEN.scex to GREEN_V2.scex')), isTrue);
      expect(mergeReview.report.items.any((i) => i.path.contains('page1_button3') && i.detail.contains('Left alone, not in the source')), isTrue);
      expect(mergeReview.report.items.any((i) => i.path.contains('page1_button4') && i.detail.contains('Added button for BLUE.scex')), isTrue);

      final journalDir = p.join(scratch.path, 'journals_merge');
      mergeReview.apply(mergeReview.report.revision, settingsFolder: journalDir);
      final afterText = File(p.join(dest.path, 'Live', 'live.ini')).readAsStringSync();
      expect(afterText, contains('fader1_midi_note = 48'));
      expect(afterText, contains('allow_live_mobile = yes'));
      expect(afterText, contains('live_mobile_password = keep-secret'));
      expect(afterText, contains('os2l_enabled = yes'));
      expect(afterText, contains('live_mobile = yes'));
      expect(afterText, contains('swap = yes'));
      expect(afterText, contains('nb_buttons = 4'));
      expect(afterText, contains('trigger_os2l = green_cue'));
      expect(afterText, contains('trigger_midiout_data = 3'));
      final parsedAfter = LiveInfo.read(ShowEnv(dest.path));
      expect(parsedAfter.buttons.singleWhere((b) => b.sec == 'page1_button1').name, 'RED.scex');
      expect(parsedAfter.buttons.singleWhere((b) => b.sec == 'page1_button2').name, 'GREEN_V2.scex');
      expect(parsedAfter.buttons.singleWhere((b) => b.sec == 'page1_button3').name, 'EXTRA.scex');
      expect(parsedAfter.buttons.singleWhere((b) => b.sec == 'page1_button4').name, 'BLUE.scex');
      assertNoDuplicateCells(parsedAfter);
      final afterApcPreview = apcPreview(ShowEnv(dest.path));
      final afterApc = afterApcPreview.pads.map((b) => '${b.sec}:${b.note}:${b.outNote}').toList();
      final afterFaders = afterApcPreview.faders.map((f) => '${f.n}:${f.cc}').toList();
      expect(afterApc, containsAll(beforeApc));
      expect(afterFaders, beforeFaders);

      // 3. Unmergeable destination page (ambiguous duplicate buttons on same page) skips Live/live.ini cleanly
      // while other valid scene updates still apply.
      writeDest('Live/live.ini', '$richLive[page1_button4]\r\nname = RED.scex\r\ntitle = Red\r\n');
      File(p.join(dest.path, 'scenes', 'BLUE.scex')).deleteSync();
      final beforeSkipBytes = File(p.join(dest.path, 'Live', 'live.ini')).readAsBytesSync();
      final skippedReview = reviewShowTransfer(TransferKind.exportShow, editedShow, dest.path, destinationMode: TransferDestination.existing);
      final skippedLive = skippedReview.report.items.singleWhere((i) => i.path == 'Live/live.ini');
      expect(skippedLive.action, TransferFileAction.skipped);
      expect(skippedLive.detail, contains('could not be merged cleanly'));
      skippedReview.apply(skippedReview.report.revision, settingsFolder: journalDir);
      expect(File(p.join(dest.path, 'Live', 'live.ini')).readAsBytesSync(), beforeSkipBytes);
      expect(File(p.join(dest.path, 'scenes', 'BLUE.scex')).existsSync(), isTrue);
    });

    test('round trip on a temp copy of the real show preserves live.ini and all trigger/midi/os2l/mobile lines and APC mappings', () {
      String realPath;
      try {
        realPath = findShow();
      } on ToolError {
        return; // Real show not installed on this machine (e.g. CI).
      }
      final realLive = File(p.join(realPath, 'Live', 'live.ini'));
      if (!realLive.existsSync()) return;

      // Copy ONLY the real show into a temp folder; never write to realPath.
      final tempShow = Directory(p.join(scratch.path, 'real_show_copy'));
      for (final entity in Directory(realPath).listSync(recursive: true, followLinks: false)) {
        if (entity is! File) continue;
        final rel = p.relative(entity.path, from: realPath);
        final out = File(p.join(tempShow.path, rel));
        out.parent.createSync(recursive: true);
        out.writeAsBytesSync(entity.readAsBytesSync());
      }

      final origBytes = File(p.join(tempShow.path, 'Live', 'live.ini')).readAsBytesSync();
      final origLines = const LineSplitter().convert(utf8.decode(origBytes, allowMalformed: true));
      final localRx = RegExp(r'^\s*(?:trigger_(?!keyboard\s*=)[^=]+|[^=]*(?:midi|os2l)[^=]*|live_mobile[^=]*|allow_live_mobile)\s*=', caseSensitive: false);
      final origLocalLines = origLines.where(localRx.hasMatch).toList();
      final origApcPreview = apcPreview(ShowEnv(tempShow.path));
      final origApc = origApcPreview.pads.map((b) => '${b.sec}:${b.title}:${b.note}:${b.outNote}').toList();
      final origFaders = origApcPreview.faders.map((f) => '${f.n}:${f.cc}').toList();

      // 1. Exact round trip: import temp copy to .sxshow, export back into temp copy -> byte-identical live.ini.
      final sxshowPath = p.join(scratch.path, 'RealRoundTrip.sxshow');
      final imp = reviewShowTransfer(TransferKind.importShow, tempShow.path, sxshowPath);
      imp.apply(imp.report.revision);
      final rtReview = reviewShowTransfer(TransferKind.exportShow, sxshowPath, tempShow.path, destinationMode: TransferDestination.existing);
      final rtLive = rtReview.report.items.singleWhere((i) => i.path == 'Live/live.ini');
      expect(rtLive.action, TransferFileAction.unchanged);
      expect(rtLive.beforeSha, rtLive.afterSha);

      // 2. Add one new scene and one new button on page 1 in the .sxshow, export into temp copy:
      // zero trigger/midi/os2l/mobile line losses, existing sections kept, new button appended, APC mappings intact, revert restores byte-for-byte.
      final archive = SxShow.read(sxshowPath).toJson();
      final raw = Map<String, Object?>.from(archive.obj('raw'));
      final archiveHashes = Map<String, Object?>.from(archive.obj('hashes'));
      final newSceneBytes = utf8.encode(_sceneBlue);
      raw['scenes/E3_MERGE_NEW.scex'] = base64Encode(gzip.encode(newSceneBytes));
      archiveHashes['scenes/E3_MERGE_NEW.scex'] = fileDigest(newSceneBytes);
      final stagedLiveIni = utf8.decode(gzip.decode(base64Decode(raw['Live/live.ini']! as String)), allowMalformed: true);
      final srcEnv = Directory(p.join(scratch.path, 'real_src_edit'))..createSync(recursive: true);
      File(p.join(srcEnv.path, 'Live', 'live.ini'))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(stagedLiveIni);
      final editIni = LiveIni.read(ShowEnv(srcEnv.path));
      final p1Btns = LiveInfo.read(ShowEnv(srcEnv.path), editIni).buttons.where((b) => b.page == 1).toList();
      final nextBtn = p1Btns.fold(0, (m, b) => b.btn > m ? b.btn : m) + 1;
      final lastSec = p1Btns.isEmpty ? 'page1' : p1Btns.last.sec;
      final endIdx = editIni.findSection(lastSec)!.$2;
      editIni.lines.insertAll(endIdx, ['[page1_button$nextBtn]', 'name = E3_MERGE_NEW.scex', 'title = E3 MERGE NEW']);
      editIni.setKey('page1', 'nb_buttons', '$nextBtn');
      final editedLiveBytes = utf8.encode(editIni.lines.join(editIni.nl));
      raw['Live/live.ini'] = base64Encode(gzip.encode(editedLiveBytes));
      archiveHashes['Live/live.ini'] = fileDigest(editedLiveBytes);
      archive['raw'] = raw;
      archive['hashes'] = archiveHashes;
      File(sxshowPath).writeAsStringSync(jsonEncode(archive));

      final mergeReview = reviewShowTransfer(TransferKind.exportShow, sxshowPath, tempShow.path, destinationMode: TransferDestination.existing);
      expect(mergeReview.report.items.singleWhere((i) => i.path == 'Live/live.ini').action, TransferFileAction.replace);
      expect(mergeReview.report.items.any((i) => i.detail.contains('Added button for E3_MERGE_NEW.scex')), isTrue);
      final journalDir = p.join(scratch.path, 'journals_real_merge');
      final applied = mergeReview.apply(mergeReview.report.revision, settingsFolder: journalDir);

      final afterBytes = File(p.join(tempShow.path, 'Live', 'live.ini')).readAsBytesSync();
      final afterLines = const LineSplitter().convert(utf8.decode(afterBytes, allowMalformed: true));
      final afterLocalLines = afterLines.where(localRx.hasMatch).toList();
      expect(afterLocalLines, origLocalLines, reason: 'every trigger, midi, os2l and live_mobile line must survive export');
      final afterApcPreview = apcPreview(ShowEnv(tempShow.path));
      final afterApc = afterApcPreview.pads.map((b) => '${b.sec}:${b.title}:${b.note}:${b.outNote}').toList();
      final afterFaders = afterApcPreview.faders.map((f) => '${f.n}:${f.cc}').toList();
      expect(afterApc, containsAll(origApc));
      expect(afterFaders, origFaders);
      final realMergedInfo = LiveInfo.read(ShowEnv(tempShow.path));
      assertNoDuplicateCells(realMergedInfo);
      final appendedReal = realMergedInfo.buttons.singleWhere((b) => b.name == 'E3_MERGE_NEW.scex');
      expect(int.tryParse((appendedReal.keys['line'] ?? '').trim()), greaterThanOrEqualTo(1));
      expect(int.tryParse((appendedReal.keys['column'] ?? '').trim()), greaterThanOrEqualTo(1));

      // Revert restores live.ini byte-for-byte.
      revertTransferJournal(journalDir, applied.journalId);
      expect(File(p.join(tempShow.path, 'Live', 'live.ini')).readAsBytesSync(), origBytes);
    });

    test('live.ini merge resolves grid cell collisions, places missing positions, and prevents keyboard trigger clashes', () {
      final dest = Directory(p.join(scratch.path, 'dest_grid_kbd'));
      void writeDest(String rel, String text) => File(p.join(dest.path, rel))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(text);
      writeDest('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\ngroup = A\r\n');
      writeDest('fixtures/PAR.txt', 'Channel = dimmer\r\n\r\nChannel = red\r\n');
      writeDest('Editor/groups.ini', '[groups]\r\nA = Washes\r\n');
      writeDest('scenes/RED.scex', _scene);
      writeDest('scenes/GREEN.scex', _sceneBlue);
      writeDest('scenes/OTHER.scex', _scene);
      writeDest('scenes/P2.scex', _scene);
      writeDest(
        'Live/live.ini',
        '[live]\r\nmaster_faders = 0\r\n'
            '[page]\r\nnumber = 2\r\n'
            '[page1]\r\nname = Main\r\nnb_buttons = 3\r\n'
            '[page1_button1]\r\nline = 1\r\ncolumn = 1\r\nname = RED.scex\r\ntitle = Red\r\ntrigger_keyboard = A\r\n'
            '[page1_button2]\r\nline = 1\r\ncolumn = 2\r\nname = GREEN.scex\r\ntitle = Green\r\ntrigger_keyboard = G\r\n'
            '[page1_button3]\r\nline = 2\r\ncolumn = 1\r\nname = OTHER.scex\r\ntitle = Other\r\n'
            '[page2]\r\nname = Utility\r\nnb_buttons = 1\r\n'
            '[page2_button1]\r\nline = 1\r\ncolumn = 1\r\nname = P2.scex\r\ntitle = Util\r\ntrigger_keyboard = F1\r\n',
      );
      final destBefore = LiveInfo.read(ShowEnv(dest.path));
      final destBeforePos = {for (final b in destBefore.buttons) b.sec: ('${b.keys['line']}', '${b.keys['column']}')};

      final src = Directory(p.join(scratch.path, 'src_grid_kbd'));
      void writeSrc(String rel, String text) => File(p.join(src.path, rel))
        ..parent.createSync(recursive: true)
        ..writeAsStringSync(text);
      writeSrc('fixtures.ini', File(p.join(dest.path, 'fixtures.ini')).readAsStringSync());
      writeSrc('fixtures/PAR.txt', File(p.join(dest.path, 'fixtures', 'PAR.txt')).readAsStringSync());
      writeSrc('Editor/groups.ini', '[groups]\r\nA = Washes\r\n');
      writeSrc('scenes/RED.scex', _scene);
      writeSrc('scenes/GREEN.scex', _sceneBlue);
      writeSrc('scenes/P2.scex', _scene);
      writeSrc('scenes/COLLIDE1.scex', _sceneBlue);
      writeSrc('scenes/FREECELL.scex', _sceneBlue);
      writeSrc('scenes/NOPOS.scex', _sceneBlue);
      writeSrc('scenes/COLLIDE2.scex', _sceneBlue);
      // On page 1:
      // - RED matched, unchanged (keeps trigger_keyboard = A)
      // - GREEN matched, tries to steal 'f1' (case-insensitive clash with page2_button1 'F1') -> must keep 'G'
      // - COLLIDE1 appended at occupied (1, 1) with clashing key 'a' (clash with page1_button1 'A') -> moved to (3, 1), key omitted
      // - FREECELL appended at free (2, 2) with unique key 'K' -> keeps (2, 2) and key 'K'
      // - NOPOS appended with missing line/column -> placed at (3, 2)
      // - COLLIDE2 appended at occupied (2, 2) (taken by FREECELL in this merge!) -> wraps to (4, 1) since rowWidth = 2
      writeSrc(
        'Live/live.ini',
        '[live]\r\nmaster_faders = 0\r\n'
            '[page]\r\nnumber = 2\r\n'
            '[page1]\r\nname = Main\r\nnb_buttons = 6\r\n'
            '[page1_button1]\r\nline = 1\r\ncolumn = 1\r\nname = RED.scex\r\ntitle = Red\r\ntrigger_keyboard = A\r\n'
            '[page1_button2]\r\nline = 1\r\ncolumn = 2\r\nname = GREEN.scex\r\ntitle = Green\r\ntrigger_keyboard = f1\r\n'
            '[page1_button3]\r\nline = 1\r\ncolumn = 1\r\nname = COLLIDE1.scex\r\ntitle = Collide 1\r\ntrigger_keyboard = a\r\n'
            '[page1_button4]\r\nline = 2\r\ncolumn = 2\r\nname = FREECELL.scex\r\ntitle = Free Cell\r\ntrigger_keyboard = K\r\n'
            '[page1_button5]\r\nname = NOPOS.scex\r\ntitle = No Pos\r\n'
            '[page1_button6]\r\nline = 2\r\ncolumn = 2\r\nname = COLLIDE2.scex\r\ntitle = Collide 2\r\n'
            '[page2]\r\nname = Utility\r\nnb_buttons = 1\r\n'
            // no keyboard key in the source: the destination's F1 must stay
            '[page2_button1]\r\nline = 1\r\ncolumn = 1\r\nname = P2.scex\r\ntitle = Util\r\n',
      );

      final sxshow = p.join(scratch.path, 'GridKbd.sxshow');
      final imp = reviewShowTransfer(TransferKind.importShow, src.path, sxshow);
      imp.apply(imp.report.revision);

      final review = reviewShowTransfer(TransferKind.exportShow, sxshow, dest.path, destinationMode: TransferDestination.existing);
      expect(
        review.report.items.any(
          (i) => i.path.contains('page1_button2') && i.detail.contains('keyboard key f1 left off, already used by Utility, page2_button1'),
        ),
        isTrue,
      );
      expect(
        review.report.items.any(
          (i) =>
              i.path.contains('page1_button4') &&
              i.detail.contains('Added button for COLLIDE1.scex (moved to line 3, column 1, its spot was taken)') &&
              i.detail.contains('keyboard key a left off, already used by Main, page1_button1'),
        ),
        isTrue,
      );
      expect(review.report.items.any((i) => i.path.contains('page1_button5') && i.detail == 'Added button for FREECELL.scex.'), isTrue);
      expect(
        review.report.items.any(
          (i) => i.path.contains('page1_button7') && i.detail.contains('Added button for COLLIDE2.scex (moved to line 4, column 1, its spot was taken)'),
        ),
        isTrue,
      );

      final journalDir = p.join(scratch.path, 'journals_grid_kbd');
      review.apply(review.report.revision, settingsFolder: journalDir);

      final after = LiveInfo.read(ShowEnv(dest.path));
      assertNoDuplicateCells(after);

      // Existing destination buttons kept their exact positions.
      for (final entry in destBeforePos.entries) {
        final b = after.buttons.singleWhere((x) => x.sec == entry.key);
        expect(('${b.keys['line']}', '${b.keys['column']}'), entry.value, reason: '${entry.key} position must stay identical');
      }
      // Matched button kept its own keyboard trigger when source clashed.
      expect(after.buttons.singleWhere((b) => b.sec == 'page1_button2').keys['trigger_keyboard'], 'G');
      // A destination keyboard key stays when the source button has none.
      expect(after.buttons.singleWhere((b) => b.sec == 'page2_button1').keys['trigger_keyboard'], 'F1');

      // Appended buttons: occupied cell moved, free cell kept, missing cell placed, second collision wrapped row.
      final collide1 = after.buttons.singleWhere((b) => b.name == 'COLLIDE1.scex');
      expect((collide1.keys['line'], collide1.keys['column']), ('3', '1'));
      expect(collide1.keys.containsKey('trigger_keyboard'), isFalse);

      final freeCell = after.buttons.singleWhere((b) => b.name == 'FREECELL.scex');
      expect((freeCell.keys['line'], freeCell.keys['column']), ('2', '2'));
      expect(freeCell.keys['trigger_keyboard'], 'K');

      final noPos = after.buttons.singleWhere((b) => b.name == 'NOPOS.scex');
      expect((noPos.keys['line'], noPos.keys['column']), ('3', '2'));

      final collide2 = after.buttons.singleWhere((b) => b.name == 'COLLIDE2.scex');
      expect((collide2.keys['line'], collide2.keys['column']), ('4', '1'));
    });
  });
}

void assertNoDuplicateCells(LiveInfo info) {
  final seen = <(int, int, int), String>{};
  for (final b in info.buttons) {
    final line = int.tryParse((b.keys['line'] ?? '').trim());
    final col = int.tryParse((b.keys['column'] ?? '').trim());
    if (line == null || col == null || line < 1 || col < 1) continue;
    final key = (b.page, line, col);
    expect(seen.containsKey(key), isFalse, reason: 'Duplicate cell $key shared by ${seen[key]} and ${b.sec}');
    seen[key] = b.sec;
  }
}
