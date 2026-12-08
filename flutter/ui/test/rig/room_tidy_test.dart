import 'dart:math' as math;

import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/rig/room_tidy.dart';

double _dist(double ax, double az, double bx, double bz) {
  final dx = ax - bx;
  final dz = az - bz;
  return math.sqrt(dx * dx + dz * dz);
}

void _expectNoCollisionsAndInRoom(List<TidyHead> input, Map<String, TidySpot> moved, {required double widthFt, required double lengthFt}) {
  final halfW = widthFt / 2;
  final halfL = lengthFt / 2;
  final finalSpots = <String, TidySpot>{};
  for (final h in input) {
    if (moved[h.id] case final spot?) {
      expect(spot.x, inInclusiveRange(-halfW - 1e-9, halfW + 1e-9), reason: '${h.id} x outside room');
      expect(spot.z, inInclusiveRange(-halfL - 1e-9, halfL + 1e-9), reason: '${h.id} z outside room');
      finalSpots[h.id] = spot;
    } else if (h.positionFeet case final pos?) {
      finalSpots[h.id] = (x: pos.x, z: pos.z);
    }
  }
  final ids = finalSpots.keys.toList();
  for (var i = 0; i < ids.length; i++) {
    for (var j = i + 1; j < ids.length; j++) {
      final a = finalSpots[ids[i]]!;
      final b = finalSpots[ids[j]]!;
      expect(_dist(a.x, a.z, b.x, b.z), greaterThanOrEqualTo(tidyClearanceFt - 1e-6), reason: '${ids[i]} and ${ids[j]} closer than 4 ft');
    }
  }
}

void main() {
  test('spread-out heads with no neighbor within 4 ft stay where they are', () {
    final heads = <TidyHead>[
      (id: 'c1', num: 1, is140: true, positionFeet: (x: -25, y: 9, z: -35)),
      (id: 'c2', num: 2, is140: true, positionFeet: (x: 25, y: 9, z: -35)),
      (id: 'c3', num: 1, is140: false, positionFeet: (x: -25, y: 9, z: 35)),
      (id: 'c4', num: 2, is140: false, positionFeet: (x: 25, y: 9, z: 35)),
    ];
    final moved = tidyRoomLayout(heads, widthFt: 60, lengthFt: 80);
    expect(moved, isEmpty);
  });

  test('4 corner heads stay put while 18 crowded center heads arrange into centered 140 and 251 blocks in number order', () {
    final heads = <TidyHead>[
      // 4 deliberately placed corner heads
      (id: 'k1', num: 11, is140: true, positionFeet: (x: -26, y: 12, z: -36)),
      (id: 'k2', num: 12, is140: true, positionFeet: (x: 26, y: 12, z: -36)),
      (id: 'k3', num: 9, is140: false, positionFeet: (x: -26, y: 12, z: 36)),
      (id: 'k4', num: 10, is140: false, positionFeet: (x: 26, y: 12, z: 36)),
      // 10 crowded 140s (given out of number order to verify sorting)
      for (final n in [10, 3, 7, 1, 9, 4, 2, 8, 5, 6]) (id: 'h140_$n', num: n, is140: true, positionFeet: (x: (n - 5) * 0.5, y: 9, z: -2.0)),
      // 8 crowded 251s (given out of number order)
      for (final n in [8, 2, 6, 4, 1, 7, 3, 5]) (id: 'h251_$n', num: n, is140: false, positionFeet: (x: (n - 4) * 0.5, y: 9, z: -1.0)),
    ];

    final moved = tidyRoomLayout(heads, widthFt: 60, lengthFt: 80);
    expect(moved.length, 18);
    // Kept corners are untouched
    for (final k in ['k1', 'k2', 'k3', 'k4']) {
      expect(moved.containsKey(k), isFalse);
    }

    // 140 block: 2 rows (8 then 2) at z = -7 and z = -1; 251 block: 1 row (8) at z = +7 (8 ft gap, centered)
    for (var n = 1; n <= 8; n++) {
      expect(moved['h140_$n']!.z, closeTo(-7.0, 1e-6));
      expect(moved['h140_$n']!.x, closeTo(-21.0 + (n - 1) * 6.0, 1e-6));
    }
    expect(moved['h140_9']!.z, closeTo(-1.0, 1e-6));
    expect(moved['h140_9']!.x, closeTo(-3.0, 1e-6));
    expect(moved['h140_10']!.z, closeTo(-1.0, 1e-6));
    expect(moved['h140_10']!.x, closeTo(3.0, 1e-6));

    for (var n = 1; n <= 8; n++) {
      expect(moved['h251_$n']!.z, closeTo(7.0, 1e-6));
      expect(moved['h251_$n']!.x, closeTo(-21.0 + (n - 1) * 6.0, 1e-6));
    }

    // Left-to-right number order in every row
    for (var n = 1; n < 8; n++) {
      expect(moved['h140_$n']!.x, lessThan(moved['h140_${n + 1}']!.x));
      expect(moved['h251_$n']!.x, lessThan(moved['h251_${n + 1}']!.x));
    }

    _expectNoCollisionsAndInRoom(heads, moved, widthFt: 60, lengthFt: 80);
  });

  test('unplaced heads (null positionFeet) are arranged into rows', () {
    final heads = <TidyHead>[
      (id: 'a', num: 2, is140: true, positionFeet: null),
      (id: 'b', num: 1, is140: true, positionFeet: null),
      (id: 'c', num: 1, is140: false, positionFeet: null),
    ];
    final moved = tidyRoomLayout(heads, widthFt: 60, lengthFt: 80);
    expect(moved.keys, unorderedEquals(['a', 'b', 'c']));
    expect(moved['b']!.x, closeTo(-3.0, 1e-6));
    expect(moved['a']!.x, closeTo(3.0, 1e-6));
    expect(moved['b']!.z, closeTo(-4.0, 1e-6));
    expect(moved['a']!.z, closeTo(-4.0, 1e-6));
    expect(moved['c']!.x, closeTo(0.0, 1e-6));
    expect(moved['c']!.z, closeTo(4.0, 1e-6));
    _expectNoCollisionsAndInRoom(heads, moved, widthFt: 60, lengthFt: 80);
  });

  test('when an arranged spot falls within 4 ft of a kept head, the whole row nudges towards the middle', () {
    // 2 unplaced 140s would land at (-3, -4) and (3, -4); 2 unplaced 251s at (-3, 4) and (3, 4).
    // Place a kept head right at (-3, -4) so the 140 row must nudge towards z = 0!
    final heads = <TidyHead>[
      (id: 'kept', num: 99, is140: true, positionFeet: (x: -3.0, y: 10.0, z: -4.0)),
      (id: 'a1', num: 1, is140: true, positionFeet: null),
      (id: 'a2', num: 2, is140: true, positionFeet: null),
      (id: 'b1', num: 1, is140: false, positionFeet: null),
      (id: 'b2', num: 2, is140: false, positionFeet: null),
    ];
    final moved = tidyRoomLayout(heads, widthFt: 60, lengthFt: 80);
    expect(moved.containsKey('kept'), isFalse);
    // Whole 140 row stays straight (same z) and nudged towards the middle (z = 0)
    expect(moved['a1']!.z, closeTo(moved['a2']!.z, 1e-9));
    expect(moved['a1']!.z, greaterThan(-4.0));
    expect(moved['a1']!.z, closeTo(0.0, 1e-6));
    expect(moved['b1']!.z, closeTo(4.0, 1e-6));
    _expectNoCollisionsAndInRoom(heads, moved, widthFt: 60, lengthFt: 80);
  });

  test('clamps arranged rows inside a smaller room without overlapping', () {
    final heads = <TidyHead>[
      for (var i = 1; i <= 6; i++) (id: 'h140_$i', num: i, is140: true, positionFeet: (x: 0.0, y: 9.0, z: 0.0)),
      for (var i = 1; i <= 4; i++) (id: 'h251_$i', num: i, is140: false, positionFeet: (x: 0.5, y: 9.0, z: 0.0)),
    ];
    // 24 ft x 30 ft room: at 6 ft spacing, at most 5 heads fit across cleanly
    final moved = tidyRoomLayout(heads, widthFt: 24, lengthFt: 30);
    expect(moved.length, 10);
    _expectNoCollisionsAndInRoom(heads, moved, widthFt: 24, lengthFt: 30);
  });
}
