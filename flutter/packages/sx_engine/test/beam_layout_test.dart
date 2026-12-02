import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/tools/beam_layout.dart';
import 'package:sx_engine/src/viz/scene.dart';
import 'package:sx_engine/src/viz/venue_store.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  test('old effect slots default to the existing rig order and no mirror', () {
    final old = FxSlot.fromJson({'kind': 'circle', 'group': 'movers', 'rate': 4, 'size': .75, 'spread': .5});
    expect(old.mirror, false);
    expect(old.spreadOrder, 'rig');
    final saved = old.copyWith(mirror: true, spreadOrder: 'around');
    expect(FxSlot.fromJson(saved.toJson()), saved);
    expect(saved, isNot(old));
  });

  test('the room loop moves up the left then down the right and keeps each extra', () {
    final positions = {for (var i = 1; i <= 5; i++) 'L$i': (x: -5.0, z: (i - 3) * 2.0), for (var i = 1; i <= 5; i++) 'R$i': (x: 5.0, z: (i - 3) * 2.0)};
    final result = BeamLayout.fromPoints(positions, centerX: 0);
    expect(result.left, ['L1', 'L2', 'L3', 'L4']);
    expect(result.right, ['R1', 'R2', 'R3', 'R4']);
    expect(result.extras, ['L5', 'R5']);
    expect(result.around, ['L1', 'L2', 'L3', 'L4', 'L5', 'R5', 'R4', 'R3', 'R2', 'R1']);
    expect(result.rightSide, {'R1', 'R2', 'R3', 'R4', 'R5'});
  });

  test('mirror reverses only the right pan offset and the room order changes spread', () {
    const rig = FxRig(
      heads: [
        FxHead(id: 'L', pan: 0, upan: 1, tilt: 2, utilt: 3),
        FxHead(id: 'R', pan: 4, upan: 5, tilt: 6, utilt: 7),
      ],
      groups: {
        'movers': [0, 1],
      },
      aroundGroups: {
        'movers': [1, 0],
      },
      rightSide: {'R'},
    );
    Uint8List neutral() => Uint8List.fromList([128, 0, 128, 0, 128, 0, 128, 0]);
    final f = neutral();
    const circle = FxSlot(kind: 'circle', group: 'movers', on: true, size: 1);
    applyEffects(f, .5, rig, [circle.copyWith(mirror: true)]);
    int axis(Uint8List frame, int i) => frame[i] * 256 + frame[i + 1];
    expect(axis(f, 0) + axis(f, 4), 65536);
    expect(axis(f, 2), axis(f, 6));
    final plain = neutral(), around = neutral();
    applyEffects(plain, .5, rig, [circle.copyWith(spread: 1)]);
    applyEffects(around, .5, rig, [circle.copyWith(spread: 1, spreadOrder: 'around')]);
    expect(axis(plain, 0), axis(around, 4));
    expect(axis(plain, 4), axis(around, 0));
  });

  test('a saved matching 3D mount takes precedence and 2D is the fallback', () {
    final tmp = Directory.systemTemp.createTempSync('sx_beam_layout_');
    addTearDown(() => tmp.deleteSync(recursive: true));
    final root = p.join(tmp.path, 'show');
    final env = ShowEnv(root);
    env.file('fixtures.ini')
      ..createSync(recursive: true)
      ..writeAsStringSync('''
[Fixture1]
address = 1
id = 100
name = First
model = M
[Fixture2]
address = 10
id = 200
name = Second
model = M
''');
    env.file('Editor/2DView/fixtures.ini')
      ..createSync(recursive: true)
      ..writeAsStringSync('[First]\nPosition = 20,60\n[Second]\nPosition = 200,60\n');
    const heads = [LookHead(id: '100', name: 'First', model: 'M', addr: 1), LookHead(id: '200', name: 'Second', model: 'M', addr: 10)];
    expect(readBeamLayout(env, heads, settingsFolder: tmp.path).rightSide, {'200'});
    const mount = VizAttachment('truss', 'line', 3);
    final venue = VizVenue(
      'cbcf2e18-71e5-4e11-bb4a-db56e63a17cf',
      'Room',
      0,
      const VizRoom(18, 24, 4.5, 8, 8),
      const [
        VizStructure('truss', 'Truss', VizStructureKind.truss, null, vizIdentity, (x: 10, y: .3, z: .3), [VizMount('line', vizIdentity, 10)]),
      ],
      [
        VizRig('main', 'Main rig', VizPatch.read(env).binding, const {
          (fixtureId: '100', member: 0): VizPlacement(0, vizIdentity, mount, null),
          (fixtureId: '200', member: 0): VizPlacement(0, VizPose((x: -4, y: 3, z: 0), (x: 0, y: 0, z: 0, w: 1)), null, null),
        }),
      ],
      const [],
      const [],
    );
    VizVenueStore(tmp.path).save(venue, 0);
    expect(readBeamLayout(env, heads, settingsFolder: tmp.path).rightSide, {'100'});
  });
}
