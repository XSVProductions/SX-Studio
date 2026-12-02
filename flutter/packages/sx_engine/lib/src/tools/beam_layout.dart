import 'dart:io';
import 'dart:math' as math;

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../show/text_files.dart';
import '../viz/scene.dart';
import '../viz/venue_store.dart';

/// Floor-plane fixture coordinates. Positive X is the room's right.
typedef BeamPoint = ({double x, double z});

/// Left and right rows, optional extra heads, and a phase order around them.
class BeamLayout {
  const BeamLayout(this.left, this.right, this.extras, this.around, this.rightSide);

  /// Assigns fixture IDs from mounted coordinates. Each side needs more
  /// than four placed heads before one is treated as an extra.
  factory BeamLayout.fromPoints(Map<String, BeamPoint> points, {required double centerX}) {
    final leftSide = <String>[], rightSide = <String>[], center = <String>[];
    for (final MapEntry(:key, :value) in points.entries) {
      (value.x < centerX
              ? leftSide
              : value.x > centerX
              ? rightSide
              : center)
          .add(key);
    }
    int backToFront(String a, String b) {
      final z = points[a]!.z.compareTo(points[b]!.z);
      return z == 0 ? a.compareTo(b) : z;
    }

    leftSide.sort(backToFront);
    rightSide.sort(backToFront);
    center.sort(backToFront);
    final extras = <String>[];
    List<String> row(List<String> side) {
      if (side.length <= 4) return side;
      final basis = points[side.first]!.z;
      final end = points[side.last]!.z;
      final middle = (basis + end) * .5;
      final outer = [...side]
        ..sort((a, b) {
          final far = (points[b]!.z - middle).abs().compareTo((points[a]!.z - middle).abs());
          return far == 0 ? backToFront(b, a) : far;
        });
      final extra = outer.take(side.length - 4).toSet();
      extras.addAll(side.where(extra.contains));
      return side.where((id) => !extra.contains(id)).toList();
    }

    final left = row(leftSide), right = row(rightSide);
    return BeamLayout(left, right, extras, [...leftSide, ...rightSide.reversed, ...center], rightSide.toSet());
  }

  final List<String> left, right, extras, around;
  final Set<String> rightSide;
}

/// Gets a known fixture's world placement in the venue's confirmed patch.
Map<String, VizPose> beamWorldPoses(VizVenue venue, VizRig rig) {
  final geometry = VizVenueGeometry(venue);
  return {
    for (final MapEntry(:key, :value) in rig.placements.entries)
      if (key.member == 0) key.fixtureId: geometry.placementPose(value),
  };
}

/// Reads measured SX placements for this patch, or the existing 2D positions
/// when no matching venue contains any of these heads.
BeamLayout readBeamLayout(ShowEnv env, Iterable<LookHead> movers, {String? settingsFolder}) {
  final byName = {for (final head in movers) head.name.toLowerCase(): head.id};
  if (byName.isEmpty) return const BeamLayout([], [], [], [], {});
  if (settingsFolder != null) {
    final ids = byName.values.toSet();
    final positions = _latestVenue(env, settingsFolder, ids);
    if (positions.isNotEmpty) {
      return BeamLayout.fromPoints({for (final MapEntry(:key, :value) in positions.entries) key: (x: value.position.x, z: value.position.z)}, centerX: 0);
    }
  }
  final points = _twoDimensional(env, byName);
  final xs = points.values.map((pos) => pos.x);
  return BeamLayout.fromPoints(points, centerX: points.isEmpty ? 0 : (xs.reduce(math.min) + xs.reduce(math.max)) * .5);
}

Map<String, VizPose> _latestVenue(ShowEnv env, String settings, Set<String> ids) {
  final directory = Directory(p.join(settings, 'viz', 'venues'));
  if (!directory.existsSync()) return const {};
  final files = [
    for (final entity in directory.listSync(followLinks: false).whereType<File>())
      if (p.extension(entity.path) == '.json') (file: entity, modified: entity.lastModifiedSync()),
  ]..sort((a, b) => b.modified.compareTo(a.modified));
  if (files.isEmpty) return const {};
  final patch = VizPatch.read(env);
  final visible = {
    for (final slot in patch.slots)
      if (slot.visible) slot.id.fixtureId,
  };
  final store = VizVenueStore(settings);
  for (final entry in files) {
    try {
      final venue = store.read(p.basenameWithoutExtension(entry.file.path));
      if (venue == null) continue;
      for (final rig in venue.rigs.where((r) => r.patchBinding == patch.binding)) {
        final positions = beamWorldPoses(venue, rig)..removeWhere((id, _) => !ids.contains(id) || !visible.contains(id));
        if (positions.isNotEmpty) return positions;
      }
    } on Exception {
      // A damaged saved venue cannot change the effects rig.
    }
  }
  return const {};
}

Map<String, BeamPoint> _twoDimensional(ShowEnv env, Map<String, String> byName) {
  final file = env.file('Editor/2DView/fixtures.ini');
  if (!file.existsSync()) return const {};
  final header = RegExp(r'^\s*\[(.+)\]\s*$');
  final position = RegExp(r'^\s*position\s*=\s*(-?\d+)\s*,\s*(-?\d+)\s*$', caseSensitive: false);
  final hidden = RegExp(r'^\s*hidden\s*=\s*(1|true|yes)\s*$', caseSensitive: false);
  final points = <String, BeamPoint>{}, hiddenIds = <String>{};
  String? id;
  for (final line in readLines(file.path)) {
    if (header.firstMatch(line) case final section?) {
      id = byName[section[1]!.toLowerCase()];
    } else if (id != null) {
      if (hidden.hasMatch(line)) hiddenIds.add(id);
      if (position.firstMatch(line) case final match?) {
        points[id] = (x: double.parse(match[1]!), z: double.parse(match[2]!));
      }
    }
  }
  points.removeWhere((id, _) => hiddenIds.contains(id));
  return points;
}
