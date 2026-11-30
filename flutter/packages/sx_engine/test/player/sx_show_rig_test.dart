import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

import 'sx_show_frames.dart';

/// A show with a rig: two movers of one model (one taken out of the 3D view
/// and hidden in the 2D view), an uplight whose model has no profile, a
/// fixture that shares an id, groups, the hung heads, and an APC40 layout
/// in the settings folder.
(Directory, Directory) _show() {
  final d = Directory.systemTemp.createTempSync('sx_rig_');
  final settings = Directory.systemTemp.createTempSync('sx_rig_settings_');
  void put(String rel, String text, {Directory? into}) {
    File(p.join((into ?? d).path, rel))
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(text);
  }

  String fixture(int n, int address, String id, String name, String model, String group, {String offsetPan = '0'}) =>
      '[Fixture$n]\r\naddress = $address\r\nname = $name\r\nmodel = $model\r\nquantity = 1\r\ngroup = $group\r\nid = $id\r\n'
      'offset_pan = $offsetPan\r\noffset_tilt = -2.5\r\nzoom_pan = 10\r\nzoom_tilt = 0\r\n';
  put(
    'fixtures.ini',
    '﻿${fixture(1, 1, '100', 'HEAD', 'Head 3ch', 'ab', offsetPan: '12.5')}${fixture(2, 4, '200', 'HEAD #2', 'Head 3ch', 'a')}'
        '${fixture(3, 0, '300', 'UPLIGHT', 'Par', '')}${fixture(4, 9, '300', 'COPY', 'Par', '')}',
  );
  put(
    'fixtures/Head 3ch.txt',
    '﻿ViewType = VIEW_TYPE_HEAD\r\nViewAnglePan = 540\r\n2DViewImage = \r\n\r\nChannel = pan\r\n dimmer,0,255 \r\n\r\n'
        'Channel = gobo\r\n open,0,9 Miscellaneous/gobo1,10,19 \r\n\r\nChannel = gobo\r\n\r\nChannel = shutter\r\n closed,0,7 open,8,255 \r\n',
  );
  put('Editor/groups.ini', '﻿\r\n[Groups]\r\na = ALL MOVERS\r\nb = FRONT\r\n[NotUsedInLC]\r\na = 0\r\nb = 0\r\n');
  put('Editor/2DView/fixtures.ini', '﻿\r\n[HEAD]\r\nPosition = 0,592\r\nImage = a.png\r\n[head #2]\r\nPosition = -10,294\r\nHidden = 1\r\n');
  put('3DView/fixtures.ini', '﻿\r\n[100]\r\nName = HEAD\r\nPosition = -8.00,9.00,0.00\r\nOrientation = 0,88,0\r\nScale = 1.68,1.19,1.68\r\n');
  put(
    'rig_layout.json',
    jsonEncode({
      'scenes': <String, Object?>{},
      'removed3d': {
        '200': ['[200]', 'Name = HEAD #2', 'Position = 6.00,0.00,0.50', 'Orientation = 0,88,0', 'Scale = 1,1,1'],
      },
    }),
  );
  put('rig_state.json', jsonEncode({'hung': '100', 'scenes': <String, Object?>{}}));
  put('Live/live.ini', '[live]\r\n\r\n[page1]\r\nname = ALL\r\n');
  put(
    'apc40.json',
    jsonEncode({
      'pages': [
        {
          'name': 'Dance Floor',
          'pads': {'0': 'RED', '3': 'BLUE'},
        },
      ],
      'faders': {'1': 0},
    }),
    into: settings,
  );
  return (d, settings);
}

void main() {
  late Directory show, settings, store;
  setUp(() {
    (show, settings) = _show();
    store = Directory.systemTemp.createTempSync('sx_rig_store_');
  });
  tearDown(() {
    for (final d in [show, settings, store]) {
      d.deleteSync(recursive: true);
    }
  });

  test('the rig: fixtures with their ids, profiles, groups, places, hung heads and APC40 pages', () {
    final rig = importSxShow(ShowEnv(show.path), settings: settings.path).rig;
    expect(
      [for (final f in rig.fixtures) '${f.section} ${f.id} ${f.address} ${f.name} ${f.model} ${f.groups}'],
      ['Fixture1 100 1 HEAD Head 3ch ab', 'Fixture2 200 4 HEAD #2 Head 3ch a', 'Fixture3 300 0 UPLIGHT Par ', 'Fixture4 300 9 COPY Par '],
    );
    final head = rig.fixtures.first;
    expect([head.offsetPan, head.offsetTilt, head.zoomPan], [12.5, -2.5, 10]);
    expect(head.view2d!.toJson(), {'x': 0, 'y': 592, 'hidden': false, 'image': 'a.png'});
    expect(head.view3d!.toJson(), {
      'position': [-8, 9, 0],
      'orientation': [0, 88, 0],
      'scale': [1.68, 1.19, 1.68],
      'removed': false,
    });
    // names in the 2D view ignore case, as ShowXpress's do; a head taken out of the 3D view keeps its place
    final second = rig.fixtures[1];
    expect(second.view2d!.toJson(), {'x': -10, 'y': 294, 'hidden': true, 'image': ''});
    expect(second.view3d!.position, [6, 0, 0.5]);
    expect(second.view3d!.removed, isTrue);
    expect(rig.fixtures[2].view2d, isNull);
    expect(rig.fixtures[2].view3d, isNull);

    // every channel in DMX order, a name used twice and one with no ranges included
    final prof = rig.profiles['Head 3ch']!;
    expect(prof.view, {'ViewType': 'VIEW_TYPE_HEAD', 'ViewAnglePan': '540', '2DViewImage': ''});
    expect([for (final c in prof.channels) c.name], ['pan', 'gobo', 'gobo', 'shutter']);
    expect(prof.channels[1].ranges, [(name: 'open', lo: 0, hi: 9), (name: 'Miscellaneous/gobo1', lo: 10, hi: 19)]);
    expect(prof.channels[2].ranges, isEmpty);
    expect(rig.profiles.keys, ['Head 3ch']);

    expect([for (final g in rig.groups) '${g.key} ${g.name} ${g.fixtures}'], ['a ALL MOVERS [100, 200]', 'b FRONT [100]']);
    expect(rig.hung, ['100'], reason: 'one head on its own, as PowerShell writes it');
    expect(rig.apc40!.pages.single.name, 'Dance Floor');
    expect(rig.apc40!.pages.single.pads, {0: 'RED', 3: 'BLUE'});
    expect(rig.notes, ['COPY has the same id as another fixture (300).', 'No profile for Par (fixtures/Par.txt).']);
  });

  test('read back, the rig is what was written', () {
    final path = p.join(store.path, 'Show.sxshow');
    final sx = importSxShow(ShowEnv(show.path), settings: settings.path)..write(path);
    final back = SxShow.read(path);
    expect(jsonEncode(back.rig.toJson()), jsonEncode(sx.rig.toJson()));
    final report = (jsonDecode(File(path).readAsStringSync()) as Map<String, Object?>)['report']! as Map<String, Object?>;
    expect([report['fixtures'], report['models'], report['groups']], [4, 1, 2]);
  });

  test('without the views, groups, rig files or settings: an empty rig part, never an error', () {
    for (final rel in ['Editor', '3DView', 'fixtures', 'rig_layout.json', 'rig_state.json']) {
      final t = p.join(show.path, rel);
      FileSystemEntity.isDirectorySync(t) ? Directory(t).deleteSync(recursive: true) : File(t).deleteSync();
    }
    final rig = importSxShow(ShowEnv(show.path)).rig;
    expect(rig.fixtures, hasLength(4));
    expect(rig.fixtures.every((f) => f.view2d == null && f.view3d == null), isTrue);
    expect([rig.profiles, rig.groups, rig.hung, rig.apc40], [isEmpty, isEmpty, isNull, isNull]);
    expect(rig.notes, contains('No profile for Head 3ch (fixtures/Head 3ch.txt).'));
  });

  test("a rig file that can't be read is a note", () {
    File(p.join(show.path, 'rig_state.json')).writeAsStringSync('{broken');
    File(p.join(show.path, 'rig_layout.json')).writeAsStringSync('{broken');
    final rig = importSxShow(ShowEnv(show.path)).rig;
    expect(rig.hung, isNull);
    expect(rig.fixtures[1].view3d, isNull);
    expect(rig.notes, containsAll([startsWith("rig_state.json can't be read"), startsWith("rig_layout.json can't be read")]));
  });

  test('built again when a rig file or the APC40 layout changes, and only then', () {
    final env = ShowEnv(show.path);
    bool stale(void Function() change) {
      final before = importSxShow(env, settings: settings.path);
      change();
      return sxShowStale(before, env, settings: settings.path);
    }

    File f(String rel) => File(p.join(show.path, rel));
    void touch(File x) => x.writeAsStringSync('${x.readAsStringSync()}\r\n');
    expect(stale(() {}), isFalse);
    for (final rel in [
      'fixtures/Head 3ch.txt',
      'Editor/groups.ini',
      'Editor/2DView/fixtures.ini',
      '3DView/fixtures.ini',
      'rig_layout.json',
      'rig_state.json',
    ]) {
      expect(stale(() => touch(f(rel))), isTrue, reason: rel);
    }
    expect(stale(() => f('fixtures/Par.txt').writeAsStringSync('Channel = dimmer\r\n')), isTrue, reason: 'a profile that was missing came');
    expect(stale(() => touch(File(p.join(settings.path, 'apc40.json')))), isTrue, reason: 'the APC40 pages');
    expect(stale(() => File(p.join(settings.path, 'apc40.json')).deleteSync()), isTrue);
    expect(stale(() => f('fixtures/Unused.txt').writeAsStringSync('Channel = dimmer\r\n')), isFalse, reason: 'a profile no fixture uses');
    expect(stale(() => File(p.join(settings.path, 'other.json')).writeAsStringSync('{}')), isFalse);
  });

  test("reads only: the show folder and the settings folder aren't touched", () {
    Map<String, String> files(Directory d) => {
      for (final f in d.listSync(recursive: true).whereType<File>()) p.relative(f.path, from: d.path): base64Encode(f.readAsBytesSync()),
    };
    final (showBefore, settingsBefore) = (files(show), files(settings));
    importSxShow(ShowEnv(show.path), settings: settings.path).write(p.join(store.path, 'Show.sxshow'));
    expect(files(show), showBefore);
    expect(files(settings), settingsBefore);
  });

  final real = Platform.environment['SX_SHOW'];
  test(
    'the real show: every patched fixture is in the rig at its address, it reads back the same and plays the same',
    () {
      final sx = importSxShow(ShowEnv(real!));
      expect(sx.rig.fixtures, isNotEmpty);
      for (final MapEntry(key: id, value: address) in sx.patch.entries) {
        expect(sx.rig.fixtures.where((f) => f.id == id).map((f) => f.address), [address], reason: id);
      }
      for (final f in sx.rig.fixtures) {
        expect(sx.rig.profiles.containsKey(f.model) || sx.rig.notes.any((n) => n.contains(f.model)), isTrue, reason: f.model);
      }
      final path = p.join(store.path, 'Real.sxshow');
      sx.write(path);
      expect(jsonEncode(SxShow.read(path).toJson()), jsonEncode(sx.toJson()));
      expect(framesDiffer(real, sx), isEmpty);
    },
    skip: real == null ? 'SX_SHOW is not set' : false,
    timeout: const Timeout(Duration(minutes: 5)),
  );
}
