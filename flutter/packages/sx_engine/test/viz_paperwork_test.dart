import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/viz/paperwork.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _venue = 'cbcf2e18-71e5-4e11-bb4a-db56e63a17cf';
const _position = VizPose((x: 0, y: 4, z: 4), (x: 0, y: 0, z: 0, w: 1));
const _mounted = VizAttachment('front', 'bar', 6);
const _drop = VizAttachment('drop', 'end', 0);

void main() {
  test('only finite and in-range export overrides are accepted', () {
    expect(
      vizPaperRatings({
        'spot': {'weightKg': 0, 'powerWatts': 350},
      }),
      {'spot': (weightKg: 0, powerWatts: 350)},
    );
    expect(
      () => vizPaperRatings({
        'spot': {'weightKg': double.nan},
      }),
      throwsFormatException,
    );
    expect(
      () => vizPaperRatings({
        'spot': {'powerWatts': -1},
      }),
      throwsFormatException,
    );
  });

  test('prints selected rig geometry, DMX patch and rated truss totals', () async {
    final scratch = Directory.systemTemp.createTempSync('sx_viz_paperwork_');
    final fixtures = Directory(p.join(scratch.path, 'fixtures'))..createSync();
    File(p.join(fixtures.path, 'beam.txt')).writeAsStringSync('WeightKg = 12.5\nPowerWatts = 310\nChannel = dimmer\n');
    File(p.join(fixtures.path, 'wash.txt')).writeAsStringSync('Channel = dimmer\n');
    final ini = File(p.join(scratch.path, 'fixtures.ini'))
      ..writeAsStringSync('''
[Fixture1]
address = 1
id = 100
model = beam
name = Front beam
quantity = 2
[Fixture2]
address = 513
id = 200
model = wash
name = Side wash
quantity = 1
[Fixture3]
address = 1027
id = 300
model = wash
name = Floor wash
quantity = 1
''');
    final original = ini.readAsBytesSync();
    final engine = Engine(EngineConfig(port: 0, token: 'test', showPath: scratch.path, dmx: const FakeDmxSpec()));
    await engine.start();
    final laptop = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'test');
    addTearDown(() async {
      laptop.close();
      await engine.stop();
      scratch.deleteSync(recursive: true);
    });
    final patch = (await laptop.vizScene()).obj('scene').str('patchBinding');
    final venue = VizVenue(
      _venue,
      'Harbor Hall',
      0,
      const VizRoom(18, 24, 5.5, 8, 12),
      const [
        VizStructure('front', 'Front truss', VizStructureKind.truss, null, _position, (x: 12, y: .3, z: .3), [VizMount('bar', vizIdentity, 6)]),
        VizStructure(
          'drop',
          'Drop bar',
          VizStructureKind.pipe,
          'front',
          VizPose((x: -4, y: -.6, z: 0), (x: 0, y: 0, z: 0, w: 1)),
          (x: 2, y: .1, z: .1),
          [VizMount('end', vizIdentity, 0)],
        ),
        VizStructure('rear', 'Rear truss', VizStructureKind.truss, null, VizPose((x: 0, y: 3.5, z: -6), (x: 0, y: 0, z: 0, w: 1)), (x: 9, y: .3, z: .3), []),
      ],
      [
        VizRig('empty', 'Empty layout', patch, const {}),
        VizRig('main', 'Main layout', patch, const {
          (fixtureId: '100', member: 0): VizPlacement(0, VizPose((x: -8, y: -.3, z: 0), (x: 0, y: 0, z: 0, w: 1)), _mounted, null),
          (fixtureId: '100', member: 1): VizPlacement(1, VizPose((x: -4, y: -.3, z: 0), (x: 0, y: 0, z: 0, w: 1)), _mounted, null),
          (fixtureId: '200', member: 0): VizPlacement(0, vizIdentity, _drop, null),
        }),
      ],
      const [],
      const [],
    );
    await laptop.saveVizVenue(venue, 0);
    final report = await laptop.vizPaperwork(venueId: _venue, rigId: 'main', ratings: {'wash': (weightKg: 4.5, powerWatts: null)});
    final pdf = utf8.decode(report.bytes);
    expect(report.filename, 'Harbor Hall - 3D paperwork.pdf');
    expect(pdf, startsWith('%PDF-1.4'));
    expect(pdf, contains('/Count 3'));
    expect(pdf, contains('Top view plot'));
    expect(pdf, contains('DMX patch sheet'));
    expect(pdf, contains('Truss weight and power'));
    expect(pdf, contains('Main layout'));
    expect(pdf, contains(r'(Front beam \(2\))'));
    expect(pdf, contains('(29.50)'));
    expect(pdf, contains('(620)'));
    expect(pdf, contains('(Missing power)'));
    expect(pdf, contains('(No truss assignment)'));
    expect(pdf, contains('(3 of 3)'));
    expect(ini.readAsBytesSync(), original);
  });
}
