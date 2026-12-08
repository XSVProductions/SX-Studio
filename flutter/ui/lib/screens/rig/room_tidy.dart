import 'dart:math' as math;

import 'package:sx_api/sx_api.dart';

/// Minimum horizontal separation in feet for a head to count as spaced out
/// rather than crowded.
const tidyClearanceFt = 4.0;

/// Maximum heads placed in a single tidy row.
const tidyMaxPerRow = 8;

/// Spacing in feet between adjacent heads in a row.
const tidyColGapFt = 6.0;

/// Spacing in feet between consecutive rows inside a block.
const tidyRowGapFt = 6.0;

/// Spacing in feet between the 140 block (towards the back) and the 251 block
/// (in front of it).
const tidyBlockGapFt = 8.0;

/// One hung head passed into [tidyRoomLayout].
typedef TidyHead = ({String id, int num, bool is140, VizVec? positionFeet});

/// Arranged floor position in feet returned by [tidyRoomLayout].
typedef TidySpot = ({double x, double z});

class _Row {
  _Row(this.heads, this.xs, this.z);

  final List<TidyHead> heads;
  List<double> xs;
  double z;
}

/// Arranges crowded or unplaced hung heads into neat, centered rows inside a
/// room of [widthFt] by [lengthFt] feet.
///
/// Heads that already sit on the grid with no other hung head within
/// [tidyClearanceFt] feet stay where they are and are omitted from the returned
/// map. Every other head is placed into two centered blocks (140s towards the
/// back, 251s in front, [tidyBlockGapFt] ft apart), sorted by head number, left
/// to right, up to [tidyMaxPerRow] per row, [tidyColGapFt] ft across and
/// [tidyRowGapFt] ft between rows, clamped inside the room. If an arranged row
/// lands within [tidyClearanceFt] ft of a kept head, the whole row is nudged
/// towards the middle of the room until clear.
Map<String, TidySpot> tidyRoomLayout(List<TidyHead> heads, {required double widthFt, required double lengthFt}) {
  if (heads.isEmpty) return const {};

  final kept = <TidySpot>[];
  final toArrange = <TidyHead>[];

  for (var i = 0; i < heads.length; i++) {
    final h = heads[i];
    final pos = h.positionFeet;
    if (pos == null) {
      toArrange.add(h);
      continue;
    }
    var crowded = false;
    for (var j = 0; j < heads.length; j++) {
      if (i == j) continue;
      final other = heads[j].positionFeet;
      if (other == null) continue;
      if (_dist2(pos.x, pos.z, other.x, other.z) < tidyClearanceFt * tidyClearanceFt - 1e-9) {
        crowded = true;
        break;
      }
    }
    if (crowded) {
      toArrange.add(h);
    } else {
      kept.add((x: pos.x, z: pos.z));
    }
  }

  if (toArrange.isEmpty) return const {};

  final halfW = math.max(0.0, widthFt / 2);
  final halfL = math.max(0.0, lengthFt / 2);
  final perRow = math.min(tidyMaxPerRow, math.max(1, (widthFt / tidyColGapFt).floor() + 1));

  final group140 = [
    for (final h in toArrange)
      if (h.is140) h,
  ]..sort(_byNum);
  final group251 = [
    for (final h in toArrange)
      if (!h.is140) h,
  ]..sort(_byNum);

  final rows140 = _chunk(group140, perRow);
  final rows251 = _chunk(group251, perRow);

  final rawRows = <List<TidyHead>>[...rows140, ...rows251];
  final rawZ = <double>[];
  for (var i = 0; i < rows140.length; i++) {
    rawZ.add(i * tidyRowGapFt);
  }
  final start251 = rows140.isEmpty ? 0.0 : (rows140.length - 1) * tidyRowGapFt + tidyBlockGapFt;
  for (var i = 0; i < rows251.length; i++) {
    rawZ.add(start251 + i * tidyRowGapFt);
  }

  final totalZ = rawZ.isEmpty ? 0.0 : rawZ.last;
  final zScale = totalZ > lengthFt && totalZ > 0 ? lengthFt / totalZ : 1.0;

  final rows = <_Row>[];
  for (var i = 0; i < rawRows.length; i++) {
    final rowHeads = rawRows[i];
    final span = (rowHeads.length - 1) * tidyColGapFt;
    final xs = [for (var col = 0; col < rowHeads.length; col++) (-span / 2 + col * tidyColGapFt).clamp(-halfW, halfW).toDouble()];
    final z = ((rawZ[i] - totalZ / 2) * zScale).clamp(-halfL, halfL).toDouble();
    rows.add(_Row(rowHeads, xs, z));
  }

  // Nudge any row that lands within clearance of a kept head (or another row)
  // towards the middle of the room.
  for (var i = 0; i < rows.length; i++) {
    final row = rows[i];
    final obstacles = <TidySpot>[
      ...kept,
      for (var j = 0; j < rows.length; j++)
        if (j != i)
          for (final x in rows[j].xs) (x: x, z: rows[j].z),
    ];
    if (_rowClear(row.xs, row.z, obstacles)) continue;

    final moved = _nudgeRow(row.xs, row.z, obstacles, halfW: halfW, halfL: halfL);
    if (moved != null) {
      row.xs = moved.xs;
      row.z = moved.z;
    }
  }

  return {
    for (final row in rows)
      for (var k = 0; k < row.heads.length; k++) row.heads[k].id: (x: row.xs[k], z: row.z),
  };
}

int _byNum(TidyHead a, TidyHead b) => a.num != b.num ? a.num.compareTo(b.num) : a.id.compareTo(b.id);

List<List<TidyHead>> _chunk(List<TidyHead> list, int size) => [for (var i = 0; i < list.length; i += size) list.sublist(i, math.min(i + size, list.length))];

double _dist2(double ax, double az, double bx, double bz) {
  final dx = ax - bx;
  final dz = az - bz;
  return dx * dx + dz * dz;
}

bool _rowClear(List<double> xs, double z, List<TidySpot> obstacles) {
  const minD2 = tidyClearanceFt * tidyClearanceFt - 1e-9;
  for (final x in xs) {
    for (final o in obstacles) {
      if (_dist2(x, z, o.x, o.z) < minD2) return false;
    }
  }
  return true;
}

({List<double> xs, double z})? _nudgeRow(List<double> xs, double z, List<TidySpot> obstacles, {required double halfW, required double halfL}) {
  const step = 0.5;
  double primaryDir;
  if (z < -1e-9) {
    primaryDir = 1.0; // back half -> nudge towards middle (0)
  } else if (z > 1e-9) {
    primaryDir = -1.0; // front half -> nudge towards middle (0)
  } else {
    // Already at z == 0: nudge away from the nearest conflicting obstacle.
    var sumZ = 0.0;
    for (final x in xs) {
      for (final o in obstacles) {
        if (_dist2(x, z, o.x, o.z) < tidyClearanceFt * tidyClearanceFt - 1e-9) sumZ += o.z;
      }
    }
    primaryDir = sumZ >= 0 ? -1.0 : 1.0;
  }

  final maxStepsZ = ((halfL * 2) / step).ceil();
  // First search along primaryDir (towards the middle), then fallback away from middle.
  for (final dir in [primaryDir, -primaryDir]) {
    for (var s = 1; s <= maxStepsZ; s++) {
      final candZ = z + dir * s * step;
      if (candZ < -halfL - 1e-9 || candZ > halfL + 1e-9) break;
      final clampedZ = candZ.clamp(-halfL, halfL).toDouble();
      if (_rowClear(xs, clampedZ, obstacles)) return (xs: xs, z: clampedZ);
    }
  }

  // Fallback: shift row horizontally + vertically within room bounds if a wide
  // obstacle blocks pure Z nudges.
  if (xs.isEmpty) return null;
  final minX = xs.first;
  final maxX = xs.last;
  final minDx = -halfW - minX;
  final maxDx = halfW - maxX;
  final maxStepsX = ((maxDx - minDx) / step).ceil();
  for (var sx = 1; sx <= maxStepsX; sx++) {
    for (final dxSign in [1.0, -1.0]) {
      final dx = dxSign * sx * step;
      if (dx < minDx - 1e-9 || dx > maxDx + 1e-9) continue;
      final shiftedXs = [for (final x in xs) (x + dx).clamp(-halfW, halfW).toDouble()];
      if (_rowClear(shiftedXs, z, obstacles)) return (xs: shiftedXs, z: z);
      for (final dir in [primaryDir, -primaryDir]) {
        for (var sz = 1; sz <= maxStepsZ; sz++) {
          final candZ = z + dir * sz * step;
          if (candZ < -halfL - 1e-9 || candZ > halfL + 1e-9) break;
          final clampedZ = candZ.clamp(-halfL, halfL).toDouble();
          if (_rowClear(shiftedXs, clampedZ, obstacles)) return (xs: shiftedXs, z: clampedZ);
        }
      }
    }
  }
  return null;
}
