import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/audio/music_runner.dart';
import 'package:sx_engine/src/player/player_show.dart';
import 'package:sx_engine/src/show/file_edits.dart';
import 'package:sx_engine/src/show/show_transfer.dart';
import 'package:sx_engine/src/tools/drop_control.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

class _Output implements SxApp {
  @override
  bool running = true;
  int closed = 0;

  @override
  Future<ToolResult> close({bool force = false}) async {
    expect(force, isFalse);
    closed++;
    running = false;
    return const ToolResult(ok: true);
  }

  @override
  Future<ToolResult> launch() async => throw StateError('The mode switch must not launch output.');
}

void main() {
  test('mode change guards active output, keeps the folder untouched and reloads independent data', () async {
    // Resolved, because the engine reports canonical paths (Windows 8.3 names, Mac /private/var).
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_modes_test_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n');
    write('scenes/RED.scex', '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="255"/></Fixture></Step></Steps></Scene>');
    final project = p.join(tmp.path, 'Project.sxshow');
    importSxShow(show).write(project);
    final output = _Output();
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: show.root, dmx: const FakeDmxSpec()),
      sx: output,
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    final stale = SxClient(client.base, token: 'test');
    addTearDown(client.close);
    addTearDown(stale.close);

    final before = (await client.status()).workspace!;
    expect(before.mode, WorkspaceMode.showXpress);
    expect(before.name, 'Legacy show');
    client.workspaceRevision = stale.workspaceRevision = before.revision;
    await client.settingsSet(const SettingsChange(tabHidden: ['scene'], autoUpd: false));
    final legacy = {for (final file in Directory(show.root).listSync(recursive: true).whereType<File>()) file.path: file.readAsBytesSync()};
    await expectLater(client.switchWorkspace(WorkspaceMode.studio, path: project), throwsA(isA<ApiException>()));
    expect(output.closed, 0);
    final native = await client.switchWorkspace(WorkspaceMode.studio, path: project, stop: 'ShowXpress');
    expect(output.closed, 1);
    expect(native.name, 'Project');
    expect(native.revision, isNot(before.revision));
    expect(p.equals(engine.show().root, show.root), isFalse);
    // A new project starts from the ShowXpress side's tabs.
    expect((await client.settings()).settings.tabHidden, ['scene']);
    expect((await client.settings()).settings.autoUpd, isFalse);
    await client.settingsSet(const SettingsChange(tabHidden: ['fx']));
    await expectLater(stale.presetSave(0, const Preset(id: '', name: 'Wrong workspace')), throwsA(isA<ApiException>()));
    await expectLater(client.run('/api/sx/launch'), throwsA(isA<ApiException>()));
    final book = await client.presetSave(0, const Preset(id: '', name: 'Native colour', hex: 'ff0000'));
    expect(book.presets.last.name, 'Native colour');
    expect(SxShow.read(project).raw, contains('sx_presets.json'));

    final returned = await client.switchWorkspace(WorkspaceMode.showXpress);
    expect(returned.path, show.root);
    expect((await client.settings()).settings.tabHidden, ['scene']);
    expect((await client.presets()).presets.any((preset) => preset.name == 'Native colour'), isFalse);
    expect({for (final file in Directory(show.root).listSync(recursive: true).whereType<File>()) file.path: file.readAsBytesSync()}, legacy);
    final reopened = await client.switchWorkspace(WorkspaceMode.studio);
    expect(reopened.path, project);
    expect((await client.settings()).settings.tabHidden, ['fx']);
    expect((await client.presets()).presets.last.name, 'Native colour');
  });

  test('a Studio project starts from the ShowXpress setup once, and Settings can copy it again', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_setup_copy_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n');
    final project = p.join(tmp.path, 'Project.sxshow');
    importSxShow(show).write(project);
    final settings = Directory(p.join(tmp.path, 'settings'))..createSync();
    const keys = '{"lists":[],"keys":[{"key":"g","name":"","does":"looks","looks":["RED"],"list":"","fade":0.0,"only":false}]}';
    const pads = '{"pages":[{"name":"Dance Floor","pads":{"0":"RED"}}]}';
    File(p.join(settings.path, 'cues.json')).writeAsStringSync(keys);
    File(p.join(settings.path, 'apc40.json')).writeAsStringSync(pads);
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: show.root, settingsDir: settings.path, dmx: const FakeDmxSpec()),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);
    client.workspaceRevision = (await client.status()).workspace!.revision;
    await client.settingsSet(const SettingsChange(tabHidden: ['health']));

    await client.switchWorkspace(WorkspaceMode.studio, path: project);
    final own = engine.workspace.preferences;
    expect(p.isWithin(settings.path, own), isTrue);
    expect(File(p.join(own, 'cues.json')).readAsStringSync(), keys, reason: 'hotkeys come along');
    expect(File(p.join(own, 'apc40.json')).readAsStringSync(), pads, reason: 'the APC40 layout comes along');
    expect((await client.settings()).settings.tabHidden, ['health']);

    // The project's own changes stay: the copy runs only the first time.
    File(p.join(own, 'cues.json')).writeAsStringSync('{"lists":[],"keys":[]}');
    await client.settingsSet(const SettingsChange(tabHidden: ['fx']));
    await client.switchWorkspace(WorkspaceMode.showXpress);
    await client.switchWorkspace(WorkspaceMode.studio);
    expect(File(p.join(own, 'cues.json')).readAsStringSync(), '{"lists":[],"keys":[]}');
    expect((await client.settings()).settings.tabHidden, ['fx']);

    // Copy again from Settings: replaced, with the project's own kept.
    final before = client.workspaceRevision;
    final copied = await client.copySetupFromShowXpress();
    expect(copied.out, contains('hotkeys and cue lists'));
    expect(copied.out, contains('APC40 layout'));
    expect(copied.workspace.revision, isNot(before));
    expect(File(p.join(own, 'cues.json')).readAsStringSync(), keys);
    expect((await client.settings()).settings.tabHidden, ['health']);
    final kept = Directory(own).listSync().whereType<Directory>().where((d) => p.basename(d.path).startsWith('before-copy-')).single;
    expect(File(p.join(kept.path, 'cues.json')).readAsStringSync(), '{"lists":[],"keys":[]}');
    expect(File(p.join(settings.path, 'cues.json')).readAsStringSync(), keys, reason: 'the ShowXpress side is never changed');

    await client.switchWorkspace(WorkspaceMode.showXpress);
    await expectLater(client.copySetupFromShowXpress(), throwsA(isA<ApiException>()));
  });

  test('Studio PlayerDevices seeds once from ShowXpress param.ini and persists in workspace preferences', () {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_dev_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    // ShowXpress layout: <tlc>/param.ini sits two levels above <tlc>/LightShows/<show>
    final tlc = Directory(p.join(tmp.path, 'TheLightingController'))..createSync(recursive: true);
    final showRoot = Directory(p.join(tlc.path, 'LightShows', 'MyShow'))..createSync(recursive: true);
    File(p.join(tlc.path, 'param.ini')).writeAsStringSync(
      'MIDIINDEVICE = APC mini mk2\n'
      'MIDIOUTDEVICE = APC mini mk2\n'
      'OS2LPORT = 7399\n',
    );
    final prefs = p.join(tmp.path, 'prefs');

    final seeded = PlayerDevices.readForWorkspace(prefs, legacyRoot: showRoot.path);
    expect(seeded.midiIn, 'APC mini mk2');
    expect(seeded.midiOut, 'APC mini mk2');
    expect(seeded.os2lPort, 7399);
    expect(File(p.join(prefs, 'player_devices.json')).existsSync(), isTrue);

    // Changing legacy param.ini does not overwrite the saved Studio choices.
    File(p.join(tlc.path, 'param.ini')).writeAsStringSync('MIDIENABLE = no\nOS2LENABLE = no\n');
    final persisted = PlayerDevices.readForWorkspace(prefs, legacyRoot: showRoot.path);
    expect(persisted.midiIn, 'APC mini mk2');
    expect(persisted.midiOut, 'APC mini mk2');
    expect(persisted.os2lPort, 7399);
  });

  test('Studio mode exposes Music Detector OS2L port and enables os2lOn when SX Player runs', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_music_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final tlc = Directory(p.join(tmp.path, 'TheLightingController'))..createSync(recursive: true);
    File(p.join(tlc.path, 'param.ini')).writeAsStringSync('OS2LPORT = 7388\n');
    final show = ShowEnv(p.join(tlc.path, 'LightShows', 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n');
    final project = p.join(tmp.path, 'Project.sxshow');
    importSxShow(show).write(project);
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: show.root, dmx: const FakeDmxSpec()),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    final studio = await client.switchWorkspace(WorkspaceMode.studio, path: project);
    client.workspaceRevision = studio.revision;

    final before = await client.music();
    expect(before.os2lPort, 7388);
    expect(before.os2lOn, isFalse);

    expect((await client.run('/api/lab/start')).ok, isTrue);
    final running = await client.music();
    expect(running.os2lOn, isTrue);
    expect(running.os2lPort, 47350);
    await client.run('/api/lab/stop');
  });

  test('in a Studio project the SX Player starts without a DMX interface and plays to the 3D View', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_no_dmx_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'TheLightingController', 'LightShows', 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n');
    final project = p.join(tmp.path, 'Project.sxshow');
    importSxShow(show).write(project);
    final dmx = Directory(p.join(tmp.path, 'dmx'))..createSync();
    File(p.join(dmx.path, '_iface_missing')).writeAsStringSync('');
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', settingsDir: p.join(tmp.path, 'cfg'), showPath: show.root, dmx: FakeDmxSpec(p.join(dmx.path, '_dmx_frame.txt'))),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    final refused = await client.labStart();
    expect(refused.ok, isFalse, reason: 'the ShowXpress side still needs the interface');
    expect(refused.error, 'The test interface is not plugged in.');

    final studio = await client.switchWorkspace(WorkspaceMode.studio, path: project);
    client.workspaceRevision = studio.revision;
    final started = await client.labStart();
    expect(started.ok, isTrue, reason: started.error);
    expect(started.noDmx, isTrue);
    expect(started.iface, noDmxName);
    final status = await client.labStatus();
    expect(status.status?.noDmx, isTrue);
    await client.labStop();
  });

  test('ShowXpress mode keeps the SX Player and its hand-over, but not Effects or Cues', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_player_sx_mode_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n');
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', settingsDir: p.join(tmp.path, 'cfg'), showPath: show.root, dmx: FakeDmxSpec(p.join(tmp.path, '_dmx_frame.txt'))),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    final info = (await client.status()).workspace!;
    expect(info.mode, WorkspaceMode.showXpress);
    // The app sends the workspace header once it has opened the workspace.
    client.workspaceRevision = info.revision;

    final started = await client.labStart();
    expect(started.ok, isTrue, reason: started.error);
    expect((await client.labStatus()).running, isTrue);
    expect((await client.status()).workspace!.output, 'SX Player');
    final later = await client.run('/api/lab/handat', {'mins': 30});
    expect(later.ok, isTrue, reason: later.error);
    expect((await client.run('/api/lab/handat', {})).ok, isTrue);
    await client.labStop();
    expect((await client.labStatus()).running, isFalse);

    await expectLater(client.run('/api/effects/on', {'on': true}), throwsA(predicate((e) => '$e'.contains('This action belongs to the SX Studio workspace.'))));
  });

  test('Studio mode ignores ShowXpress preset scene links so presets are never deadlocked', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_preset_links_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n[page1_button1]\ntitle = RED\nname = RED.scex\n');
    write('scenes/RED.scex', '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="255"/></Fixture></Step></Steps></Scene>');
    write('sx_presets.json', '{"rev":1,"next":2,"presets":[{"id":"p1","kind":"color","name":"Warm","hex":"ffaa00"}]}');
    write('sx_preset_links.json', '{"links":{"p1":[{"scene":"RED.scex","group":""}]}}');
    final project = p.join(tmp.path, 'Project.sxshow');
    final transfer = reviewShowTransfer(TransferKind.importShow, show.root, project);
    transfer.apply(transfer.report.revision);
    expect(SxShow.read(project).raw.containsKey('sx_preset_links.json'), isFalse);

    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: show.root, dmx: const FakeDmxSpec()),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    // ShowXpress mode still enforces the linked-scene guard.
    final sxBook = await client.presets();
    await expectLater(client.presetSave(sxBook.rev, const Preset(id: 'p1', name: 'Edited', hex: 'ff0000')), throwsA(isA<ApiException>()));

    // In Studio mode, even if sx_preset_links.json exists in the working folder, save and delete succeed.
    final studio = await client.switchWorkspace(WorkspaceMode.studio, path: project);
    client.workspaceRevision = studio.revision;
    final created = await client.presetSave(0, const Preset(id: '', name: 'Studio Warm', hex: 'ffaa00'));
    final pId = created.presets.last.id;
    engine.show().file('sx_preset_links.json').writeAsStringSync('{"links":{"$pId":[{"scene":"RED.scex","group":""}]}}');

    final meta = await client.get('/api/presets/editor', (j) => j);
    expect(meta.obj('sceneLinks'), isEmpty);

    final saved = await client.presetSave(created.rev, Preset(id: pId, name: 'Studio Warm 2', hex: 'ff8800'));
    expect(saved.presets.any((p) => p.id == pId && p.name == 'Studio Warm 2'), isTrue);
    final deleted = await client.presetDelete(saved.rev, pId);
    expect(deleted.presets.any((p) => p.id == pId), isFalse);
  });

  test('Studio mode isolates player watchdog, scene impact/revert, Auto Show errors, and Drop music prefs', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_isolation_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n[page1_button1]\ntitle = RED\nname = RED.scex\n');
    write('scenes/RED.scex', '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="255"/></Fixture></Step></Steps></Scene>');
    final project = p.join(tmp.path, 'Project.sxshow');
    final transfer = reviewShowTransfer(TransferKind.importShow, show.root, project);
    transfer.apply(transfer.report.revision);

    final sx = _Output()..running = false;
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', settingsDir: p.join(tmp.path, 'cfg'), showPath: show.root, dmx: const FakeDmxSpec()),
      sx: sx,
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    final studio = await client.switchWorkspace(WorkspaceMode.studio, path: project);
    client.workspaceRevision = studio.revision;

    // 1. Opening ShowXpress while SX Player runs on non-Chauvet DMX in Studio mode does NOT stop the player.
    expect((await client.run('/api/lab/start')).ok, isTrue);
    final lab = engine.find<LabPlayer>()!;
    expect(lab.running, isTrue);
    sx.running = true;
    await lab.watch();
    expect(lab.running, isTrue);
    await client.run('/api/lab/stop');

    // 2. AutoShow direct start in Studio mode without SX Player gives a Studio message (never ShowXpress remote).
    final autoAnswer = await engine.find<AutoShow>()!.start();
    expect(autoAnswer.ok, isFalse);
    expect(autoAnswer.error, 'Start the SX Player first to run Auto Show.');

    // 3. Scene impact reads Studio workspace's APC40 layout, and Scene Revert works in Studio even when ShowXpress is open.
    saveApc40Layout(apc40LayoutFile(engine.workspace.preferences), {
      'pages': [
        {
          'name': 'Studio Pads',
          'pads': {'0': 'RED'},
        },
      ],
    });
    final impact = await client.get('/api/scene/impact', (j) => j, query: {'f': 'RED.scex'});
    final items = impact.list('items', (j) => j);
    expect(items.any((it) => it.str('area') == 'APC40' && it.str('detail').contains('Studio Pads')), isTrue);

    final opened = await client.get('/api/scene', SceneOpen.fromJson, query: {'f': 'RED.scex'});
    final savedScene = await client.run(
      '/api/scene/save',
      SceneChanges(scene: 'RED.scex', sha: opened.sha, steps: [const SceneStepChange(src: 0, len: 200)]).toJson(),
    );
    expect(savedScene.ok, isTrue);
    final backups = await client.get('/api/scene/backups', (j) => j, query: {'f': 'RED.scex'});
    final backupId = backups.list('backups', (j) => j).first.str('id');
    final reverted = await client.run('/api/scene/revert', {'f': 'RED.scex', 'id': backupId});
    expect(reverted.ok, isTrue);

    // 4. DropControl reads reserved music titles from engine.workspace.preferences (not root settingsFolder).
    writeMusicSettings(musicSettingsFile(engine.workspace.preferences), MusicSettings.fromJson({...const MusicSettings().toJson(), 'drop': 'RED'}));
    final dropInfo = engine.find<DropControl>()!.info(includePresets: true);
    final sxButtons = dropInfo.list('sxButtons', (j) => j);
    expect(sxButtons.any((b) => b.str('title') == 'RED'), isFalse);
  });

  test('stable .sxshow projectId never writes on open, stamps and migrates prefs on first save, and survives moves', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_project_id_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final show = ShowEnv(p.join(tmp.path, 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n[page1_button1]\ntitle = RED\nname = RED.scex\n');
    write('scenes/RED.scex', '<Scene><Steps><Step length="100"><Fixture id="100"><Channel index="0" value="255"/></Fixture></Step></Steps></Scene>');

    // 1. Imported .sxshow gets a stable projectId, migrates any existing path-hash prefs on open
    // without touching the file, preserves projectId across saves, and keeps prefs when moved/renamed.
    final wedding = p.join(tmp.path, 'Wedding.sxshow');
    final transfer = reviewShowTransfer(TransferKind.importShow, show.root, wedding);
    transfer.apply(transfer.report.revision);
    final initialId = SxShow.read(wedding).projectId;
    expect(initialId, isNotEmpty);

    final settingsDir = p.join(tmp.path, 'cfg');
    final weddingLegacyDir = p.join(settingsDir, 'projects', fileEditRevision(File(wedding).resolveSymbolicLinksSync(), const []));
    Directory(weddingLegacyDir).createSync(recursive: true);
    File(p.join(weddingLegacyDir, 'settings.json')).writeAsStringSync('{"tabHidden":["fx"]}');
    saveApc40Layout(apc40LayoutFile(weddingLegacyDir), {
      'pages': [
        {'name': 'Wedding Pads'},
      ],
    });
    final weddingBeforeBytes = File(wedding).readAsBytesSync();
    File(wedding).setLastModifiedSync(DateTime.utc(2025, 1, 1, 12));
    final weddingBeforeMtime = File(wedding).lastModifiedSync();

    final engine = Engine(
      EngineConfig(port: 0, token: 'test', settingsDir: settingsDir, showPath: show.root, dmx: const FakeDmxSpec()),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    final w1 = await client.switchWorkspace(WorkspaceMode.studio, path: wedding);
    client.workspaceRevision = w1.revision;
    expect(File(wedding).readAsBytesSync(), weddingBeforeBytes);
    expect(File(wedding).lastModifiedSync(), weddingBeforeMtime);
    expect(Directory(weddingLegacyDir).existsSync(), isFalse);
    expect((await client.settings()).settings.tabHidden, ['fx']);
    expect(readApc40Layout(apc40LayoutFile(engine.workspace.preferences)).pages.first.name, 'Wedding Pads');
    await client.presetSave(0, const Preset(id: '', name: 'Gold', hex: 'ffcc00'));
    expect(SxShow.read(wedding).projectId, initialId, reason: 'saving the project preserves its stable projectId');

    // Switch away, move and rename the .sxshow file, then reopen at the new path.
    final back = await client.switchWorkspace(WorkspaceMode.showXpress);
    client.workspaceRevision = back.revision;
    final movedDir = Directory(p.join(tmp.path, 'Moved'))..createSync();
    final reception = p.join(movedDir.path, 'Reception.sxshow');
    File(wedding).renameSync(reception);

    final w2 = await client.switchWorkspace(WorkspaceMode.studio, path: reception);
    client.workspaceRevision = w2.revision;
    expect((await client.settings()).settings.tabHidden, ['fx']);
    expect(readApc40Layout(apc40LayoutFile(engine.workspace.preferences)).pages.first.name, 'Wedding Pads');

    // 2. Opening an id-less .sxshow NEVER writes to the file (bytes and mtime unchanged) and uses the path hash.
    final back2 = await client.switchWorkspace(WorkspaceMode.showXpress);
    client.workspaceRevision = back2.revision;
    final oldShow = p.join(tmp.path, 'OldFormat.sxshow');
    importSxShow(show).write(oldShow);
    expect(SxShow.read(oldShow).projectId, isEmpty);
    File(oldShow).setLastModifiedSync(DateTime.utc(2025, 2, 2, 12));
    final oldBeforeBytes = File(oldShow).readAsBytesSync();
    final oldBeforeMtime = File(oldShow).lastModifiedSync();

    final legacyPrefsDir = p.join(settingsDir, 'projects', fileEditRevision(File(oldShow).resolveSymbolicLinksSync(), const []));
    Directory(legacyPrefsDir).createSync(recursive: true);
    File(p.join(legacyPrefsDir, 'settings.json')).writeAsStringSync('{"tabHidden":["cues"]}');
    saveApc40Layout(apc40LayoutFile(legacyPrefsDir), {
      'pages': [
        {'name': 'Legacy Pads'},
      ],
    });

    final w3 = await client.switchWorkspace(WorkspaceMode.studio, path: oldShow);
    client.workspaceRevision = w3.revision;
    expect(File(oldShow).readAsBytesSync(), oldBeforeBytes, reason: 'opening an id-less .sxshow must not modify its bytes');
    expect(File(oldShow).lastModifiedSync(), oldBeforeMtime, reason: 'opening an id-less .sxshow must not change its mtime');
    expect(SxShow.read(oldShow).projectId, isEmpty);
    expect(p.equals(engine.workspace.preferences, legacyPrefsDir), isTrue);
    expect((await client.settings()).settings.tabHidden, ['cues']);
    expect(readApc40Layout(apc40LayoutFile(engine.workspace.preferences)).pages.first.name, 'Legacy Pads');

    // First real save stamps a projectId, moves the prefs folder, keeps SX Player running,
    // and points future preference writes at the new id folder (not the old path-hash folder).
    expect((await client.run('/api/lab/start')).ok, isTrue);
    await client.presetSave(0, const Preset(id: '', name: 'Stamped', hex: '00ff88'));
    expect(engine.dmx.playerOn(), isTrue, reason: 'stamping projectId on save must not stop SX Player');
    final stampedId = SxShow.read(oldShow).projectId;
    expect(stampedId, isNotEmpty);
    final newPrefsDir = p.join(settingsDir, 'projects', stampedId);
    expect(p.equals(engine.workspace.preferences, newPrefsDir), isTrue);
    expect(Directory(newPrefsDir).existsSync(), isTrue);
    expect(Directory(legacyPrefsDir).existsSync(), isFalse);
    expect((await client.settings()).settings.tabHidden, ['cues']);
    expect(readApc40Layout(apc40LayoutFile(engine.workspace.preferences)).pages.first.name, 'Legacy Pads');

    // Future preference saves write to the new ID folder, not the old path-hash folder.
    await client.settingsSet(const SettingsChange(tabHidden: ['cues', 'fx']));
    expect(Directory(legacyPrefsDir).existsSync(), isFalse);
    expect(File(p.join(newPrefsDir, 'settings.json')).readAsStringSync(), contains('fx'));
    await client.run('/api/lab/stop');

    // Moving and renaming the stamped file preserves all migrated + updated prefs.
    final back3 = await client.switchWorkspace(WorkspaceMode.showXpress);
    client.workspaceRevision = back3.revision;
    final oldMoved = p.join(movedDir.path, 'OldMoved.sxshow');
    File(oldShow).renameSync(oldMoved);
    final w4 = await client.switchWorkspace(WorkspaceMode.studio, path: oldMoved);
    client.workspaceRevision = w4.revision;
    expect((await client.settings()).settings.tabHidden, ['cues', 'fx']);
    expect(readApc40Layout(apc40LayoutFile(engine.workspace.preferences)).pages.first.name, 'Legacy Pads');

    // 3. A read-only id-less .sxshow still opens cleanly and works on the path hash.
    final back4 = await client.switchWorkspace(WorkspaceMode.showXpress);
    client.workspaceRevision = back4.revision;
    final roShow = p.join(tmp.path, 'ReadOnlyOld.sxshow');
    importSxShow(show).write(roShow);
    File(roShow).setLastModifiedSync(DateTime.utc(2025, 3, 3, 12));
    final roBytes = File(roShow).readAsBytesSync();
    final roMtime = File(roShow).lastModifiedSync();
    final roLegacyDir = p.join(settingsDir, 'projects', fileEditRevision(File(roShow).resolveSymbolicLinksSync(), const []));
    Directory(roLegacyDir).createSync(recursive: true);
    File(p.join(roLegacyDir, 'settings.json')).writeAsStringSync('{"tabHidden":["apc40"]}');
    if (Platform.isWindows) {
      Process.runSync('attrib', ['+R', roShow]);
      addTearDown(() => Process.runSync('attrib', ['-R', roShow]));
    } else {
      Process.runSync('chmod', ['444', roShow]);
      addTearDown(() => Process.runSync('chmod', ['644', roShow]));
    }

    final w5 = await client.switchWorkspace(WorkspaceMode.studio, path: roShow);
    client.workspaceRevision = w5.revision;
    expect(File(roShow).readAsBytesSync(), roBytes);
    expect(File(roShow).lastModifiedSync(), roMtime);
    expect(p.equals(engine.workspace.preferences, roLegacyDir), isTrue);
    expect((await client.settings()).settings.tabHidden, ['apc40']);

    // 4. Path-traversal projectId values are rejected.
    expect(SxShow.read(oldMoved).withProjectId('../escape').projectId, isEmpty);
    expect(SxShow.read(oldMoved).withProjectId('valid_id-123456').projectId, 'valid_id-123456');
  });

  test('Studio MIDI and OS2L device routes read/write player_devices.json without touching ShowXpress param.ini', () async {
    final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_dev_routes_').resolveSymbolicLinksSync());
    addTearDown(() => tmp.deleteSync(recursive: true));
    final tlc = Directory(p.join(tmp.path, 'TheLightingController'))..createSync(recursive: true);
    final paramFile = File(p.join(tlc.path, 'param.ini'))..writeAsStringSync('MIDIINDEVICE = APC mini\nMIDIOUTDEVICE = APC mini\nOS2LPORT = 7360\n');
    final paramBefore = paramFile.readAsBytesSync();
    final show = ShowEnv(p.join(tlc.path, 'LightShows', 'Legacy show'));
    void write(String rel, String value) => show.file(rel)
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(value);
    write('fixtures.ini', '[Fixture1]\r\naddress = 1\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 100\r\n');
    write('fixtures/PAR.txt', 'Channel = red\n\nChannel = green\n\nChannel = blue\n');
    write('Live/live.ini', '[live]\nmaster_faders = 0\n[page1]\nname = Main\n');
    final project = p.join(tmp.path, 'Studio.sxshow');
    importSxShow(show).write(project);

    final engine = Engine(
      EngineConfig(port: 0, token: 'test', settingsDir: p.join(tmp.path, 'cfg'), showPath: show.root, dmx: const FakeDmxSpec()),
      sx: NoSxApp(),
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(client.close);

    // Refused in ShowXpress mode.
    await expectLater(client.studioDevices(), throwsA(isA<ApiException>()));

    final studio = await client.switchWorkspace(WorkspaceMode.studio, path: project);
    client.workspaceRevision = studio.revision;

    final initial = await client.studioDevices();
    expect(initial.settings.midiIn, 'APC mini');
    expect(initial.settings.midiOut, 'APC mini');
    expect(initial.settings.os2lPort, 7360);
    expect(initial.canMidi, Platform.isWindows);
    expect(initial.playerRunning, isFalse);

    final saved = await client.studioDevicesSave(const StudioDevices(midiIn: 'APC mini mk2', midiOut: 'APC mini mk2', os2lPort: 7377));
    expect(saved.settings, const StudioDevices(midiIn: 'APC mini mk2', midiOut: 'APC mini mk2', os2lPort: 7377));
    expect(saved.message, 'Saved for this project.');
    expect(paramFile.readAsBytesSync(), paramBefore, reason: 'ShowXpress param.ini must never be touched');

    // Out-of-range OS2L port refused.
    await expectLater(
      client.post('/api/studio/devices/save', {
        'settings': {'os2lPort': 70000},
      }, StudioDevicesInfo.fromJson),
      throwsA(isA<ApiException>()),
    );

    // Saving while SX Player runs keeps player running and says it applies on next start.
    expect((await client.run('/api/lab/start')).ok, isTrue);
    final whilePlaying = await client.studioDevicesSave(const StudioDevices(midiIn: '', midiOut: '', os2lPort: 0));
    expect(whilePlaying.playerRunning, isTrue);
    expect(whilePlaying.message, 'Saved. Changes apply the next time the SX Player starts.');
    expect(engine.dmx.playerOn(), isTrue);
    await client.run('/api/lab/stop');
  });
}
