import 'dart:io';

import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  test('conditional saves reject stale Cues and Effects requests over HTTP', () async {
    final dir = Directory.systemTemp.createTempSync('sx-edit-revision-');
    final engine = Engine(
      EngineConfig(port: 0, token: 'test', showPath: '${dir.path}/show', settingsDir: '${dir.path}/cfg', dmx: const FakeDmxSpec()),
      sx: const NoSxApp(),
    );
    await engine.start();
    final base = Uri.parse('http://127.0.0.1:${engine.port}');
    final laptop = SxClient(base, token: 'test');
    final second = SxClient(base, token: 'test');
    try {
      final cueBase = (await laptop.cues()).revision;
      final a = await second.cuesSave(
        [const CueList(id: 'c1', name: 'First save')],
        [],
        baseRevision: cueBase,
      );
      expect(a.revision, isNot(cueBase));
      ApiException? conflict;
      try {
        await laptop.cuesSave(
          [const CueList(id: 'c1', name: 'Draft')],
          [],
          baseRevision: cueBase,
        );
      } on ApiException catch (error) {
        conflict = error;
      }
      expect(conflict?.status, 409);
      expect(conflict?.body['code'], 'edit_conflict');
      expect(conflict?.body['serverRevision'], a.revision);
      expect(conflict?.body['updatedBy'], 'Computer');
      expect(DateTime.tryParse(conflict!.body.str('updatedAt')), isNotNull);
      expect(CuesInfo.fromJson(conflict.body.obj('serverState')).lists.single.name, 'First save');

      await second.cuesSave(
        [const CueList(id: 'c1', name: 'Third device')],
        [],
        baseRevision: a.revision,
      );
      await expectLater(
        laptop.cuesSave(
          [const CueList(id: 'c1', name: 'Draft')],
          [],
          baseRevision: a.revision,
        ),
        throwsA(isA<ApiException>().having((e) => e.status, 'HTTP status', 409)),
      );
      expect((await laptop.cues()).lists.single.name, 'Third device');

      final original = await laptop.effects();
      final one = original.slots.first;
      final edited = await second.effectSet(one.id, one.copyWith(size: 0.2), baseRevision: original.revision);
      expect(edited.slots.first.size, 0.2);
      await expectLater(laptop.effectDelete(one.id, baseRevision: original.revision), throwsA(isA<ApiException>().having((e) => e.status, 'HTTP status', 409)));
      expect((await second.effectOn(one.id, true)).revision, edited.revision);
      final retry = await laptop.effectSet(one.id, one.copyWith(spread: 0.2, size: 0.2), baseRevision: edited.revision);
      expect(retry.slots.first.on, isTrue, reason: 'settings edits preserve the latest live state');
      expect(retry.slots.first.spread, 0.2);
      expect(retry.slots.first.size, 0.2);
    } finally {
      laptop.close();
      second.close();
      await engine.stop();
      dir.deleteSync(recursive: true);
    }
  });
}
