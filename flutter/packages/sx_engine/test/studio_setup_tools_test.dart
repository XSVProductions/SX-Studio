import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/show/movers.dart';
import 'package:test/test.dart';

import 'parity/aim_helpers.dart';
import 'parity/parity.dart' show realShowPath;

// Aim Movers, Tonight's Color, Rig Test and Tonight's Rig in SX Studio mode:
// they work on the project's own copy, every change is saved into the
// .sxshow, and the ShowXpress folder is never touched. On a copy of the real
// show; skipped when the show isn't on this machine.

Map<String, List<int>> _files(String root) => {
  for (final f in Directory(root).listSync(recursive: true).whereType<File>()) p.relative(f.path, from: root): f.readAsBytesSync(),
};

void main() {
  test(
    'the setup tools work on an SX Studio project and save into it',
    () async {
      final tmp = Directory(Directory.systemTemp.createTempSync('sx_studio_setup_').resolveSymbolicLinksSync());
      addTearDown(() => tmp.deleteSync(recursive: true));
      final show = p.join(tmp.path, 'show');
      for (final e in Directory(realShowPath!).listSync(recursive: true, followLinks: false)) {
        final to = p.join(show, p.relative(e.path, from: realShowPath!));
        if (e is Directory) Directory(to).createSync(recursive: true);
        if (e is File) (File(to)..parent.createSync(recursive: true)).writeAsBytesSync(e.readAsBytesSync());
      }
      goodFloorAims(ShowEnv(show));
      final project = p.join(tmp.path, 'Project.sxshow');
      importSxShow(ShowEnv(show)).write(project);
      final legacy = _files(show);
      final heads = showMovers(ShowEnv(show));

      final engine = Engine(
        EngineConfig(port: 0, token: 'k', showPath: show, settingsDir: p.join(tmp.path, 'settings'), dmx: FakeDmxSpec(p.join(tmp.path, 'frame.txt'))),
        sx: NoSxApp(),
      );
      await engine.start();
      addTearDown(engine.stop);
      final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'k');
      addTearDown(client.close);
      client.workspaceRevision = (await client.status()).workspace!.revision;
      await client.switchWorkspace(WorkspaceMode.studio, path: project);
      List<int>? saved(String rel) => SxShow.read(project).hashes.containsKey(rel) ? SxShow.read(project).hashes[rel]!.codeUnits : null;

      // Tonight's Color
      expect((await client.color()).show, isNotEmpty);
      final color = await client.colorApply('#f4a6b8', 'Pink');
      expect(color.ok, isTrue, reason: color.error);
      expect(saved('tonights_color.json'), isNotNull);

      // Aim Movers: the aim, its size and the scene list are the project's own
      expect((await client.aimPreview(AimMode.floor)).show, isNotEmpty);
      final before = SxShow.read(project).hashes;
      final first = await client.reviewAim(AimMode.floor, w: 110, d: 110, home: false, force: true);
      final keep = (first['scenes'] as List).cast<String>().where((s) => s.endsWith('.gpj')).first;
      final review = await client.reviewAim(AimMode.floor, w: 110, d: 110, home: false, force: true, scenes: [keep]);
      final aim = await client.aimApply(AimMode.floor, w: 110, d: 110, force: true, review: review['revision'] as String, scenes: [keep]);
      expect(aim.ok, isTrue, reason: '${aim.error} ${aim.out}');
      final after = SxShow.read(project).hashes;
      expect(after.keys.where((k) => k.endsWith('.gpj') && after[k] != before[k]), isNotEmpty, reason: 'the movement got the aim');
      expect(after, contains('df_aim_state.json'));
      expect(Directory(p.join(engine.workspace.preferences, 'aim-scope')).listSync().map((f) => p.basename(f.path)), contains('project-floor.json'));

      // Live aim, with four corners: saved into the project, ShowXpress not reopened
      final h = (await client.liveStart()).info!.heads.firstWhere((x) => x.is140);
      final c = h.c, fl = (h.c.$1 - 2578, h.c.$2 - 165);
      final more = [(c.$1 + 85, c.$2 - 5145), (c.$1 + 2578, c.$2 + 165), (c.$1 - 85, c.$2 + 5145)];
      final scene = SxShow.read(project).hashes['scenes/DF AIM (ADJUST).scex'];
      final live = await client.liveSave(
        mode: AimMode.floor,
        aims: {h.id: LiveAim(c: c, k: fl, more: more)},
        apply: false,
        w: 100,
        d: 100,
        reopen: true,
      );
      expect((live.ok, live.saved, live.reopened), (true, true, false));
      expect(SxShow.read(project).hashes['scenes/DF AIM (ADJUST).scex'], isNot(scene));
      expect(engine.dmx.liveOn, isFalse);
      expect((await client.aimPreview(AimMode.floor)).heads.firstWhere((x) => x.label == h.label).four, isTrue);

      // Rig Test: the ID scene and button, then the heads on the truss
      expect((await client.rtInstall()).ok, isTrue);
      final rt = await client.rtApply({'tl-l': heads.first.id}, extra: false, rig: true);
      expect(rt.ok, isTrue, reason: '${rt.error}\n${rt.out}');
      expect(saved('rig_test.json'), isNotNull);
      expect(saved('Editor/2DView/fixtures.ini'), isNotNull);

      // Reopening the project keeps it all
      await client.switchWorkspace(WorkspaceMode.showXpress);
      await client.switchWorkspace(WorkspaceMode.studio);
      expect(File(engine.show().path('tonights_color.json')).existsSync(), isTrue);
      expect(File(engine.show().path('rig_test.json')).existsSync(), isTrue);
      expect((await client.reviewAim(AimMode.floor, w: 110, d: 110, home: false, force: true))['selected'], [keep]);

      expect(_files(show), legacy, reason: 'the ShowXpress folder is never touched');
    },
    timeout: const Timeout(Duration(minutes: 3)),
    skip: realShowPath == null ? 'the real show is not on this machine' : false,
  );
}
