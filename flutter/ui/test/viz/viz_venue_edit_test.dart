import 'dart:convert';
import 'dart:math' as math;

import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/viz/viz_stream.dart';
import 'package:sx_studio/screens/viz/viz_units.dart';
import 'package:sx_studio/screens/viz/viz_venue_edit.dart';

void close(double a, double b, [double eps = 1e-6]) => expect((a - b).abs() < eps, isTrue, reason: '$a is not $b');

Json roundTrip(Json j) => jsonDecode(jsonEncode(j)) as Json;

void main() {
  group('lengths', () {
    test('feet are the default, and both units read back', () {
      expect(vizLength(3.048), '10 ft');
      expect(vizLength(3.5, feet: false), '3.5 m');
      expect(vizLength(0), '0 ft');
      close(vizParseLength('10')!, 3.048);
      close(vizParseLength('10', feet: false)!, 10);
      close(vizParseLength("12'6\"")!, 12.5 * vizFootM);
      close(vizParseLength("12' 6")!, 12.5 * vizFootM);
      close(vizParseLength('12 ft 6 in')!, 12.5 * vizFootM);
      close(vizParseLength('150 in')!, 12.5 * vizFootM);
      close(vizParseLength('3.5 m')!, 3.5);
      close(vizParseLength('350 cm')!, 3.5);
      close(vizParseLength('-4')!, -4 * vizFootM);
      close(vizParseLength("-4' 6")!, -4.5 * vizFootM);
      expect(vizParseLength('tall'), isNull);
      expect(vizParseLength(''), isNull);
    });

    test('a typed length survives the box', () {
      for (final m in [.25, 3.5, 4.572, 18.288]) {
        close(vizParseLength(vizLengthField(m))!, m, .002);
      }
    });

    test('DMX address as universe and channel', () {
      expect(vizAddress(1), 'U1 1');
      expect(vizAddress(512), 'U1 512');
      expect(vizAddress(513), 'U2 1');
      expect(vizAddress(0), '');
    });
  });

  group('venue', () {
    final venue = vizNewVenue(id: vizNewId(math.Random(1)), name: 'Hall A', patchBinding: 'abc');

    test('a new venue is a valid document the engine accepts', () {
      expect(RegExp(r'^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$').hasMatch(venue.id), isTrue);
      final back = VizVenue.fromJson(roundTrip(venue.toJson()));
      expect(back.name, 'Hall A');
      expect(back.rigs.single.patchBinding, 'abc');
      close(back.room.width, 60 * vizFootM);
      close(back.room.height, 15 * vizFootM);
    });

    test('a smaller room shrinks the dance floor and moves the cameras', () {
      final v = vizWithRoom(venue, const VizRoom(6, 8, 3, 20, 20));
      close(v.room.danceFloorWidth, 6);
      close(v.room.danceFloorLength, 8);
      final foh = v.cameras.firstWhere((c) => c.id == 'foh');
      close(foh.position.z, -3.5);
      VizVenue.fromJson(roundTrip(v.toJson()));
    });

    VizVenue withTruss({double turn = 0}) =>
        vizPutTruss(venue, vizTruss(id: 'front', name: 'Front', length: 20 * vizFootM, height: 12 * vizFootM, z: 2, turnDeg: turn));

    test('a row spreads evenly along the truss, hung below it facing the stage', () {
      final v = withTruss();
      final ids = [for (var i = 0; i < 4; i++) (fixtureId: 'm$i', member: 0)];
      final rig = vizHangRow(v, vizRig(v)!, ids, 'front', drop: .3);
      final xs = [for (final id in ids) vizPlacementWorld(v, rig.placements[id]!)!];
      final len = 20 * vizFootM;
      for (var i = 0; i < 4; i++) {
        close(xs[i].position.x, -len / 2 + len * (i + .5) / 4);
        close(xs[i].position.y, 12 * vizFootM - .3);
        close(xs[i].position.z, 2);
        expect(vizIsStanding(xs[i].rotation), isFalse);
        close(vizTurnDeg(xs[i].rotation), 0);
      }
      // and it saves
      VizVenue.fromJson(roundTrip(vizWithRig(v, rig).toJson()));
    });

    test('spacing keeps the row centred; reverse and face back', () {
      final v = withTruss();
      final ids = [for (var i = 0; i < 3; i++) (fixtureId: 'm$i', member: 0)];
      final rig = vizHangRow(v, vizRig(v)!, ids, 'front', spacing: 4 * vizFootM, faceBack: true, reverse: true);
      final x0 = vizPlacementWorld(v, rig.placements[ids[0]]!)!;
      final x2 = vizPlacementWorld(v, rig.placements[ids[2]]!)!;
      close(x0.position.x, 4 * vizFootM);
      close(x2.position.x, -4 * vizFootM);
      close(vizTurnDeg(x0.rotation).abs(), 180);
      expect(() => vizHangRow(v, vizRig(v)!, ids, 'front', spacing: 20 * vizFootM), throwsFormatException);
    });

    test('a turned truss carries its row with it', () {
      final v = withTruss(turn: 90);
      final id = (fixtureId: 'a', member: 0);
      final rig = vizHangRow(v, vizRig(v)!, [id], 'front');
      final w = vizPlacementWorld(v, rig.placements[id]!)!;
      close(w.position.x, 0);
      close(w.position.z, 2);
      close(vizTurnDeg(w.rotation), 90);
    });

    test('a longer truss keeps fixtures in proportion; removing it leaves them in place', () {
      var v = withTruss();
      final id = (fixtureId: 'a', member: 1);
      v = vizWithRig(v, vizHangRow(v, vizRig(v)!, [id, (fixtureId: 'b', member: 0)], 'front'));
      close(vizRig(v)!.placements[id]!.attachment!.distance, 5 * vizFootM);
      v = vizPutTruss(v, vizTruss(id: 'front', name: 'Front', length: 40 * vizFootM, height: 12 * vizFootM, z: 2));
      close(vizRig(v)!.placements[id]!.attachment!.distance, 10 * vizFootM);
      final before = vizPlacementWorld(v, vizRig(v)!.placements[id]!)!;
      v = vizRemoveStructure(v, 'front');
      final p = vizRig(v)!.placements[id]!;
      expect(p.attachment, isNull);
      close(p.pose.position.x, before.position.x);
      close(p.pose.position.y, before.position.y);
      VizVenue.fromJson(roundTrip(v.toJson()));
    });

    test('upright tilt keeps its base on the floor and its top fixture follows a world pose', () {
      const base = VizStructure('base', 'Base plate', VizStructureKind.other, null, VizPose((x: 1, y: .1, z: 2), vizNoTurn), (x: 1, y: .2, z: 1), []);
      final upright = vizTruss(id: 'totem', name: 'Totem', length: 2, height: .2, upright: true);
      final child = VizStructure(upright.id, upright.name, upright.kind, base.id, upright.pose, upright.size, upright.mounts);
      var v = vizCopy(venue, structures: [base, child]);
      final tilted = vizEditTruss(v, child, tilt: 20);
      v = vizPutTruss(v, tilted);
      final w = vizStructureWorld(v, child.id)!;
      close(vizTrussAngles(tilted, w.rotation).tilt, 20);
      close(w.position.y - vizTrussHalfHeight(tilted.size, w.rotation), .3);
      const member = (fixtureId: 'a', member: 0);
      final top = vizMountPoint(v, child.id, 'top', 0)!;
      final standing = top.compose(const VizPose((x: 0, y: .02, z: 0), vizStanding));
      v = vizWithRig(v, vizFromGizmo(v, vizRig(v)!, member, standing, parentId: child.id, distanceAlong: 0));
      final p = vizRig(v)!.placements[member]!;
      expect(p.attachment!.mountId, 'top');
      final across = vizTrussAt(v, tilted, VizPose((x: 3, y: w.position.y, z: w.position.z), w.rotation));
      v = vizPutTruss(v, across);
      close(vizStructureWorld(v, child.id)!.position.x, 3);
      close(vizPlacementWorld(v, p)!.position.x - standing.position.x, 2);
      expect(vizRig(v)!.placements[member]!.attachment!.mountId, 'top');
    });

    test('a fixture placed by numbers, hung or standing, turned', () {
      final id = (fixtureId: 'up', member: 0);
      final rig = vizPlaceAt(vizRig(venue)!, id, (x: 3, y: .1, z: -4), vizFixtureRotation(-90, standing: true));
      final p = rig.placements[id]!;
      expect(vizIsStanding(p.pose.rotation), isTrue);
      close(vizTurnDeg(p.pose.rotation), -90);
      expect(vizIsStanding(vizFixtureRotation(45)), isFalse);
      close(vizTurnDeg(vizFixtureRotation(45)), 45);
    });

    test('a fixture dropped on a truss by the view handles is hung there', () {
      final v = withTruss();
      final id = (fixtureId: 'a', member: 0);
      final world = VizPose((x: 1, y: 12 * vizFootM - .25, z: 2), vizNoTurn);
      final rig = vizFromGizmo(v, vizRig(v)!, id, world, parentId: 'front', distanceAlong: 10 * vizFootM + 1);
      final p = rig.placements[id]!;
      expect(p.attachment!.structureId, 'front');
      close(p.pose.position.y, -.25);
      final w = vizPlacementWorld(v, p)!;
      close(w.position.x, 1);
      close(w.position.y, world.position.y);
      // not on a truss: placed in the room
      final free = vizFromGizmo(v, vizRig(v)!, id, world);
      expect(free.placements[id]!.attachment, isNull);
    });

    test('the preview shows the unsaved venue over the engine scene', () {
      final base = {
        'type': 'scene',
        'version': 1,
        'generation': 4,
        'scene': {
          'venueId': null,
          'name': 'Sample room',
          'room': {'width': 18, 'length': 24, 'height': 4.5, 'danceFloorWidth': 8, 'danceFloorLength': 8},
          'structures': <Object>[],
          'fixtures': [
            {
              'fixtureId': 'a',
              'member': 0,
              'name': 'A',
              'modelId': 'm',
              'address': 1,
              'groups': <Object>[],
              'placement': 'approximate',
              'visible': true,
              'position': [0, 3, 0],
              'rotation': [0, 0, 0, 1],
            },
            {
              'fixtureId': 'b',
              'member': 0,
              'name': 'B',
              'modelId': 'm',
              'address': 20,
              'groups': <Object>[],
              'placement': 'approximate',
              'visible': true,
              'position': [1, 3, 0],
              'rotation': [0, 0, 0, 1],
            },
          ],
          'models': <Object>[],
          'focusPoints': <Object>[],
          'cameras': <Object>[],
          'patchBinding': 'abc',
          'diagnostics': <Object>[],
        },
      };
      var v = withTruss();
      v = vizWithRig(v, vizHangRow(v, vizRig(v)!, [(fixtureId: 'a', member: 0)], 'front'));
      final env = roundTrip(vizPreviewEnvelope(base, v, vizRig(v)));
      expect(env['generation'], 4);
      final info = VizSceneInfo.fromEnvelope(env);
      expect(info.venueId, v.id);
      expect(info.patchBinding, 'abc');
      final a = info.fixtures.first, b = info.fixtures.last;
      expect(a.placement, 'placed');
      close(a.pose.position.z, 2);
      expect(b.placement, 'approximate');
      close(b.pose.position.x, 1);
      final scene = env['scene']! as Json;
      expect((scene['structures']! as List).length, 1);
      close(((scene['room']! as Json)['width']! as num).toDouble(), 60 * vizFootM);
    });
  });

  group('stream tickets', () {
    testWidgets('asks once, backs off after failures, never while hidden', (tester) async {
      var asks = 0;
      final opened = <String>[];
      var fail = true;
      final t = VizTicketer(
        fetch: () async {
          asks++;
          if (fail) throw ApiException('no');
          return '/api/viz/stream?ticket=x';
        },
        open: opened.add,
        onError: (_) {},
      );
      t.request();
      expect(asks, 0, reason: 'hidden: nothing fetched');
      t.setActive(true);
      t.request();
      t.request();
      await tester.pump();
      // first ask goes at once; its failure queues the next after 1 s
      expect(asks, 1);
      await tester.pump(const Duration(milliseconds: 900));
      expect(asks, 1);
      await tester.pump(const Duration(milliseconds: 200));
      expect(asks, 2);
      // next waits 2 s; hiding cancels it
      t.setActive(false);
      await tester.pump(const Duration(seconds: 5));
      expect(asks, 2);
      fail = false;
      t.setActive(true);
      t.request();
      await tester.pump(const Duration(seconds: 5));
      expect(asks, 3);
      expect(opened, ['/api/viz/stream?ticket=x']);
      // connected: the next drop asks at once
      t.connected();
      t.request();
      await tester.pump();
      expect(asks, 4);
      t.dispose();
    });
  });
}
