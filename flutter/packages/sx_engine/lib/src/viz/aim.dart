import 'dart:math' as math;

import 'package:sx_api/sx_api.dart';

import '../player/sx_player.dart';
import '../show/movers.dart';
import '../show/show_env.dart';
import 'frame.dart';
import 'scene.dart';
import 'stream.dart';
import 'venue_store.dart';

/// Shared choice of fixtures and the 3D view's live programmer commands.
class VizAim {
  VizAim({required this.scene, required this.show, required this.player});

  final VizScene Function(VizSelection) scene;
  final ShowEnv Function() show;
  final SxPlayer? Function() player;
  List<VizMemberId> _selected = const [];
  int _revision = 0;

  /// Returns the last selection published by an authenticated viewer.
  Json get selection => {'ok': true, 'revision': _revision, 'fixtures': _selected.map(vizMemberJson).toList()};

  /// Updates the shared selection after validating it against the current patch.
  Json setSelection(Json request) {
    final chosen = vizAimFixtures(request);
    if (chosen.indexed.every((entry) => entry.$1 < _selected.length && _selected[entry.$1] == entry.$2) && chosen.length == _selected.length) {
      return selection;
    }
    if (chosen.isNotEmpty) {
      final patched = scene((venueId: null, rigId: null)).patch.slots.map((slot) => slot.id).toSet();
      if (!patched.containsAll(chosen)) throw ToolError('A selected fixture is no longer in the patch.');
    }
    _selected = chosen;
    _revision++;
    return selection;
  }

  /// Calculates reachable pan and tilt. Live requests replace the aim override.
  Future<Json> aim(Json request) async {
    if (request['version'] != vizProtocolVersion) throw ToolError('Unsupported visualiser aim version.');
    final commit = request['commit'];
    if (commit != null && commit is! bool) throw const FormatException('Commit must be true or false.');
    final target = vizVector(request, 'target');
    final venueId = request.strOrNull('venueId');
    if (venueId == null || venueId.isEmpty) throw ToolError('Choose a saved venue before aiming fixtures.');
    final selected = request.containsKey('fixtures') ? vizAimFixtures(request) : _selected;
    if (selected.isEmpty) throw ToolError('Select at least one placed moving fixture.');
    final current = scene((venueId: venueId, rigId: request.strOrNull('rigId')));
    final output = commit == true ? player() : null;
    final env = show();
    if (commit == true) {
      if (output == null || !output.running) throw ToolError('Start SX Player before applying an aim.');
      if (env.sxRunning()) throw ToolError('Close ShowXpress before applying an aim.');
      if (!current.patch.matches(output.patch)) throw ToolError('Restart SX Player to use the current patch before aiming.');
    }
    final (aimed: aimed, writes: writes) = solve(current, env, target, selected);
    if (output != null && !await output.setAimOverride(writes)) throw ToolError('SX Player could not apply the aim. Check that the output is available.');
    return {'ok': true, 'target': vizVectorJson(target), 'applied': output != null, 'aimed': aimed};
  }

  /// Shared by the live programmer and the Aim Movers scene editor.
  ({List<Json> aimed, Map<int, int> writes}) solve(VizScene current, ShowEnv env, VizVec target, List<VizMemberId> selected) {
    final venue = current.venue;
    final rig = current.rig;
    if (venue == null || rig == null || rig.patchBinding != current.patch.binding) throw ToolError('Confirm the venue rig against the current fixture patch.');
    checkVizAimTarget(venue.room, target);
    if (selected.isEmpty) throw ToolError('Select at least one placed moving fixture.');
    final flips = FlipState.read(env);
    final geometry = VizVenueGeometry(venue);
    final slots = {for (final slot in current.patch.slots) slot.id: slot};
    final writes = <int, int>{}, aimed = <Json>[];
    for (final id in selected) {
      final slot = slots[id];
      final placement = rig.placements[id];
      if (slot == null || placement == null) throw ToolError('Place the selected fixture in this venue before aiming.');
      if (!slot.visible) throw ToolError('${slot.row.name} is off in Tonight\'s Rig.');
      final profile = slot.profile;
      if (!profile.canAim) throw ToolError('${slot.row.name} has no usable pan and tilt profile.');
      final pose = geometry.placementPose(placement);
      final angles = aimAngles(pose, target, panRange: profile.panRange, tiltRange: profile.tiltRange);
      if (angles == null) throw ToolError('The target is outside the range of ${slot.row.name}.');
      final reverse = flips.heads[id.fixtureId];
      final channels = profile.aimWrites(
        current.patch.addresses[id.fixtureId] ?? 0,
        angles.pan,
        angles.tilt,
        reversePan: reverse?.pan ?? false,
        reverseTilt: reverse?.tilt ?? false,
      );
      for (final MapEntry(key: address, :value) in channels.entries) {
        if (writes.putIfAbsent(address, () => value) != value) throw ToolError('Selected fixtures need different values on a shared DMX address.');
      }
      aimed.add({
        ...vizMemberJson(id),
        'panDeg': angles.pan,
        'tiltDeg': angles.tilt,
        'channels': [
          for (final MapEntry(key: address, :value) in channels.entries) {'address': address, 'value': value},
        ],
      });
    }
    return (aimed: aimed, writes: writes);
  }

  /// Releases just the visualiser's movement override, if it is still held.
  Future<Json> release() async {
    if (player() case final output?) {
      if (!await output.setAimOverride(const {})) throw ToolError('SX Player did not acknowledge Release.');
    }
    return {'ok': true};
  }
}

List<VizMemberId> vizAimFixtures(Json request) {
  final items = request['fixtures'];
  if (items is! List<Object?> || items.length > vizMaxFixtures) throw const FormatException('Fixtures must be a list from the patch.');
  final ids = <VizMemberId>{};
  for (final item in items) {
    if (item is! Json) throw const FormatException('Each selected fixture needs an ID and member.');
    ids.add(vizMemberId(item));
  }
  return ids.toList(growable: false);
}

void checkVizAimTarget(VizRoom room, VizVec at) {
  const tolerance = .05;
  if (at.x.abs() > room.width * .5 + tolerance || at.z.abs() > room.length * .5 + tolerance || at.y < -tolerance || at.y > room.height + tolerance) {
    throw ToolError('Choose a point on a surface inside the venue.');
  }
}

/// Inverse pan and tilt from a resolved fixture pose to a world target.
/// With a hung neutral axis pointing down, either yoke orientation can aim
/// at the point. Prefer the feasible solution closest to neutral pan.
({double pan, double tilt})? aimAngles(VizPose pose, VizVec target, {required double panRange, required double tiltRange}) {
  final q = pose.rotation;
  final inverse = VizPose((x: 0, y: 0, z: 0), (x: -q.x, y: -q.y, z: -q.z, w: q.w));
  final origin = pose.position;
  final delta = VizPose((x: target.x - origin.x, y: target.y - origin.y, z: target.z - origin.z), vizIdentity.rotation);
  final local = inverse.compose(delta).position;
  final horizontal = math.sqrt(local.x * local.x + local.z * local.z);
  if (horizontal + local.y.abs() < 1e-8) return null;
  final pan = horizontal < 1e-8 ? 0.0 : math.atan2(local.x, local.z) * 180 / math.pi;
  final tilt = math.atan2(horizontal, -local.y) * 180 / math.pi;
  if (tilt > tiltRange * .5) return null;
  final alternatePan = pan >= 0 ? pan - 180 : pan + 180;
  if (alternatePan.abs() < pan.abs() && alternatePan.abs() <= panRange * .5) return (pan: alternatePan, tilt: -tilt);
  return pan.abs() <= panRange * .5 ? (pan: pan, tilt: tilt) : null;
}
