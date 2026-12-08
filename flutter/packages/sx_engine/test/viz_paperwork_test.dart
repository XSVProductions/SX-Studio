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

  test('the mains, breaker and circuit names are checked', () {
    expect(vizPaperPower(null), isNull);
    final p = vizPaperPower({
      'volts': 120,
      'breakerAmps': 20,
      'circuits': {'front': ' A ', 'rear': ''},
    })!;
    expect((p.volts, p.breakerAmps), (120, 20));
    expect(p.circuits, {'front': 'A'});
    expect(() => vizPaperPower({'volts': 12, 'breakerAmps': 20}), throwsFormatException);
    expect(() => vizPaperPower({'volts': 230, 'breakerAmps': 100}), throwsFormatException);
    expect(() => vizPaperPower({'volts': 230, 'breakerAmps': 16.5}), throwsFormatException);
    expect(
      () => vizPaperPower({
        'volts': 230,
        'breakerAmps': 16,
        'circuits': {'front': 'x' * 25},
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
    expect(pdf, isNot(contains('Circuits and amps')));

    // Amps by circuit: the front truss (and its drop bar) on circuit A, the rest on the floor.
    final amps = await laptop.vizPaperwork(venueId: _venue, rigId: 'main', power: (volts: 120, breakerAmps: 15, circuits: {'front': 'A'}));
    final circuits = utf8.decode(amps.bytes);
    expect(circuits, contains('/Count 4'));
    expect(circuits, contains('(Circuits and amps)'));
    expect(circuits, contains('(4 of 4)'));
    expect(circuits, contains('(5.2)'));
    expect(circuits, contains('(34)'));
    expect(circuits, contains('(1 not rated)'));
    expect(circuits, contains('(Floor)'));

    // 2 x 1000 W at 120 V is 16.7 A: over a 15 A breaker, and over 80 percent of a 20 A one.
    final heavy = {'beam': (weightKg: null, powerWatts: 1000.0)};
    final over = utf8.decode(
      (await laptop.vizPaperwork(venueId: _venue, rigId: 'main', ratings: heavy, power: (volts: 120, breakerAmps: 15, circuits: const {}))).bytes,
    );
    expect(over, contains('(Over the breaker)'));
    expect(over, contains('(Front truss)'));
    final near = utf8.decode(
      (await laptop.vizPaperwork(venueId: _venue, rigId: 'main', ratings: heavy, power: (volts: 120, breakerAmps: 20, circuits: const {}))).bytes,
    );
    expect(near, contains('(Over 80 percent)'));
    final mains = utf8.decode(
      (await laptop.vizPaperwork(venueId: _venue, rigId: 'main', ratings: heavy, power: (volts: 230, breakerAmps: 16, circuits: const {}))).bytes,
    );
    expect(mains, isNot(contains('Over')));
    expect(ini.readAsBytesSync(), original);
  });
}
