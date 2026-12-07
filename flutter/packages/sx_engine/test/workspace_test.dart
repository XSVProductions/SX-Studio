import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/player/player_show.dart';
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
    expect((await client.settings()).settings.tabHidden, isEmpty);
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
}
