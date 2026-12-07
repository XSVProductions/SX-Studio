import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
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
}
