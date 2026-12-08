/// What the 3D View setup does to a venue, as plain functions on the
/// `sx_api` venue types: a new venue, the room size, trusses, a row of
/// fixtures hung on one truss, a fixture placed by exact numbers, and the
/// scene the view previews before the venue is saved.
///
/// Everything here is in metres, room coordinates: +Y up, +Z towards the
/// stage or DJ, origin on the floor at the dance floor centre. Fixtures use
/// the hung convention (PROTOCOL.md addendum): identity rotation points the
/// beam down, front is +Z, a fixture standing on the floor carries a 180
/// degree turn about X.
library;

import 'dart:math' as math;

import 'package:sx_api/sx_api.dart';

import 'viz_units.dart';

/// A fixture as the scene lists it: one per patch member.
class VizSceneFixture {
  const VizSceneFixture({
    required this.fixtureId,
    required this.member,
    required this.name,
    required this.modelId,
    required this.address,
    required this.groups,
    required this.placement,
    required this.visible,
    required this.pose,
  });

  factory VizSceneFixture.fromJson(Json j) => VizSceneFixture(
    fixtureId: j.str('fixtureId'),
    member: j.integerOrNull('member') ?? 0,
    name: j.str('name'),
    modelId: j.str('modelId'),
    address: j.integerOrNull('address') ?? 0,
    groups: j.strList('groups'),
    placement: j.str('placement'),
    visible: j['visible'] != false,
    pose: VizPose.fromJson(j),
  );

  final String fixtureId;
  final int member;
  final String name, modelId;

  /// Flat 1-based DMX address, 0 when unpatched.
  final int address;
  final List<String> groups;

  /// `placed`, `approximate` (the engine guessed) or `needsReview` (saved
  /// with a different patch).
  final String placement;

  /// False when Tonight's Rig says this head isn't hung.
  final bool visible;

  /// Where it is in the room.
  final VizPose pose;

  VizMemberId get id => (fixtureId: fixtureId, member: member);

  /// The name with the member for a fixture patched more than once.
  String label(int count) => count > 1 ? '$name (${member + 1})' : name;
}

/// The parts of a model the screen shows.
class VizSceneModel {
  const VizSceneModel(this.id, this.name, this.category, this.source);

  factory VizSceneModel.fromJson(Json j) => VizSceneModel(j.str('id'), j.str('name'), j.str('category'), j.str('source'));

  final String id, name, category, source;

  /// The category in words.
  String get kind => switch (category) {
    'moving_head' => 'Moving head',
    'wash' => 'Wash',
    'uplight' => 'Uplight',
    'strobe' => 'Strobe',
    'pixel_bar' => 'Pixel bar',
    _ => category,
  };
}

/// One `GET /api/viz/scene` answer, read for the list and the inspector.
/// [envelope] keeps the whole answer, for the preview.
class VizSceneInfo {
  VizSceneInfo._(this.envelope, this.venueId, this.rigId, this.name, this.patchBinding, this.fixtures, this.models, this.diagnostics);

  factory VizSceneInfo.fromEnvelope(Json envelope) {
    final s = envelope.obj('scene');
    final fixtures = s.list('fixtures', VizSceneFixture.fromJson);
    return VizSceneInfo._(envelope, s.strOrNull('venueId'), s.strOrNull('rigId'), s.str('name'), s.strOrNull('patchBinding') ?? '', fixtures, {
      for (final m in s.list('models', VizSceneModel.fromJson)) m.id: m,
    }, s.strList('diagnostics'));
  }

  final Json envelope;
  final String? venueId, rigId;
  final String name;

  /// The engine's fingerprint of the patch, which a rig is saved against.
  final String patchBinding;
  final List<VizSceneFixture> fixtures;
  final Map<String, VizSceneModel> models;
  final List<String> diagnostics;

  /// How many members each fixture id has, for labels.
  late final Map<String, int> memberCount = () {
    final m = <String, int>{};
    for (final f in fixtures) {
      m[f.fixtureId] = (m[f.fixtureId] ?? 0) + 1;
    }
    return m;
  }();

  VizSceneFixture? fixture(VizMemberId id) {
    for (final f in fixtures) {
      if (f.fixtureId == id.fixtureId && f.member == id.member) return f;
    }
    return null;
  }

  String label(VizSceneFixture f) => f.label(memberCount[f.fixtureId] ?? 1);
}

// ---------------------------------------------------------------- rotations

/// Identity rotation.
const VizQuaternion vizNoTurn = (x: 0, y: 0, z: 0, w: 1);

/// Half a turn about X: a hung fixture stood on the floor.
const VizQuaternion vizStanding = (x: 1, y: 0, z: 0, w: 0);

VizQuaternion _mul(VizQuaternion a, VizQuaternion b) => (
  x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
  y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
  z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
);

VizQuaternion _conj(VizQuaternion q) => (x: -q.x, y: -q.y, z: -q.z, w: q.w);

/// [v] turned by [q].
VizVec vizRotate(VizQuaternion q, VizVec v) {
  final r = _mul(_mul(q, (x: v.x, y: v.y, z: v.z, w: 0)), _conj(q));
  return (x: r.x, y: r.y, z: r.z);
}

/// A turn of [deg] degrees about the vertical, seen from above anticlockwise.
VizQuaternion vizYaw(double deg) {
  final h = deg * math.pi / 360;
  return (x: 0, y: math.sin(h), z: 0, w: math.cos(h));
}

/// A fixture's rotation from the two numbers the inspector edits: its turn
/// about the vertical and whether it stands on the floor.
VizQuaternion vizFixtureRotation(double turnDeg, {bool standing = false}) => standing ? _mul(vizYaw(turnDeg), vizStanding) : vizYaw(turnDeg);

/// Whether a fixture at [q] points its beam up at rest (stands on the floor).
bool vizIsStanding(VizQuaternion q) => vizRotate(q, (x: 0, y: -1, z: 0)).y > 0;

/// The turn about the vertical of a fixture at [q], in degrees from -180 to
/// 180: which way its front faces, 0 towards the stage.
double vizTurnDeg(VizQuaternion q) {
  final f = vizRotate(q, (x: 0, y: 0, z: vizIsStanding(q) ? -1 : 1));
  if (f.x.abs() < 1e-9 && f.z.abs() < 1e-9) return 0;
  return math.atan2(f.x, f.z) * 180 / math.pi;
}

/// The pose that, composed under [parent], lands on [world].
VizPose vizRelative(VizPose parent, VizPose world) {
  final inv = _conj(parent.rotation);
  final d = (x: world.position.x - parent.position.x, y: world.position.y - parent.position.y, z: world.position.z - parent.position.z);
  return VizPose(vizRotate(inv, d), _mul(inv, world.rotation));
}

// ------------------------------------------------------------------- venue

/// A lowercase random UUID, the form the engine wants for a venue id.
String vizNewId([math.Random? random]) {
  final r = random ?? math.Random.secure();
  final b = [for (var i = 0; i < 16; i++) r.nextInt(256)];
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  final h = [for (final x in b) x.toRadixString(16).padLeft(2, '0')].join();
  return '${h.substring(0, 8)}-${h.substring(8, 12)}-${h.substring(12, 16)}-${h.substring(16, 20)}-${h.substring(20)}';
}

/// The room a new venue starts with: 60 by 80 ft, 15 ft ceiling, a 24 ft
/// square dance floor.
const vizDefaultRoom = VizRoom(60 * vizFootM, 80 * vizFootM, 15 * vizFootM, 24 * vizFootM, 24 * vizFootM);

/// The id of the one rig a new venue has.
const vizMainRig = 'main';

/// The cameras a venue gets, sized to its room: front of house and overhead.
List<VizCamera> vizDefaultCameras(VizRoom room) => [
  VizCamera(
    'foh',
    'Front of house',
    (x: 0, y: math.min(room.height * .7, 3.2), z: -room.length / 2 + .5),
    (x: 0, y: 1.2, z: 2),
    false,
    50,
    math.max(room.width, room.length) * 1.1,
  ),
  VizCamera('overhead', 'Overhead', (x: 0, y: room.height + 8, z: .01), (x: 0, y: 0, z: 0), true, 45, math.max(room.width, room.length) * 1.1),
];

/// A new venue named [name], with one empty rig bound to [patchBinding].
VizVenue vizNewVenue({required String id, required String name, required String patchBinding, VizRoom room = vizDefaultRoom}) => VizVenue(
  id,
  name,
  0,
  room,
  const [],
  [VizRig(vizMainRig, 'Main rig', patchBinding.isEmpty ? 'empty' : patchBinding, const {})],
  const [VizFocusPoint('dance-floor', 'Dance floor', (x: 0, y: 0, z: 0))],
  vizDefaultCameras(room),
);

/// [v] with the supplied venue properties replaced.
VizVenue vizCopy(
  VizVenue v, {
  String? name,
  VizRoom? room,
  List<VizStructure>? structures,
  List<VizRig>? rigs,
  List<VizCamera>? cameras,
  List<VizObject>? objects,
  VizFloorPlan? floorPlan,
  bool clearFloorPlan = false,
  List<VizPackageTier>? tiers,
}) => VizVenue(
  v.id,
  name ?? v.name,
  v.revision,
  room ?? v.room,
  structures ?? v.structures,
  rigs ?? v.rigs,
  v.focusPoints,
  cameras ?? v.cameras,
  objects: objects ?? v.objects,
  mvrFixtures: v.mvrFixtures,
  floorPlan: clearFloorPlan ? null : (floorPlan ?? v.floorPlan),
  tiers: tiers ?? v.tiers,
);

/// Removes package tier [tierId] from [v] (keeping at least one tier) and
/// resets any structure, object, or placed fixture tagged with [tierId] to base.
VizVenue vizRemoveTier(VizVenue v, String tierId) {
  final current = v.effectiveTiers;
  if (current.length <= 1) return v;
  final nextTiers = [
    for (final t in current)
      if (t.id != tierId) t,
  ];
  if (nextTiers.isEmpty) return v;
  final structures = [for (final s in v.structures) s.tier == tierId ? VizStructure(s.id, s.name, s.kind, s.parentId, s.pose, s.size, s.mounts) : s];
  final objects = [
    for (final o in v.objects)
      o.tier == tierId
          ? VizObject(o.id, o.name, o.modelRef, o.pose, o.scale, color: o.color, visible: o.visible, preserveModelOrigin: o.preserveModelOrigin)
          : o,
  ];
  final rigs = [
    for (final r in v.rigs)
      _rigWith(r, {
        for (final MapEntry(key: k, value: p) in r.placements.entries) k: p.tier == tierId ? VizPlacement(p.member, p.pose, p.attachment, p.calibration) : p,
      }),
  ];
  return vizCopy(v, structures: structures, objects: objects, rigs: rigs, tiers: nextTiers);
}

/// Scales [plan] proportionally so [measuredM] on the current underlay matches
/// [realDistanceM] metres.
VizFloorPlan vizScaleFloorPlan(VizFloorPlan plan, {required double measuredM, required double realDistanceM}) {
  if (!measuredM.isFinite || !realDistanceM.isFinite || measuredM <= 1e-4 || realDistanceM <= 1e-4) return plan;
  final factor = realDistanceM / measuredM;
  return plan.copyWith(widthM: (plan.widthM * factor).clamp(0.1, 500.0).toDouble(), lengthM: (plan.lengthM * factor).clamp(0.1, 500.0).toDouble());
}

/// [v] with a new room. The default cameras follow the room; the dance floor
/// shrinks to fit when the room gets smaller than it.
VizVenue vizWithRoom(VizVenue v, VizRoom room) {
  final fitted = VizRoom(room.width, room.length, room.height, math.min(room.danceFloorWidth, room.width), math.min(room.danceFloorLength, room.length));
  final defaults = {for (final c in vizDefaultCameras(fitted)) c.id: c};
  return vizCopy(v, room: fitted, cameras: [for (final c in v.cameras) defaults[c.id] ?? c]);
}

/// The rig with [id], or the first one.
VizRig? vizRig(VizVenue v, [String? id]) {
  for (final r in v.rigs) {
    if (r.id == id) return r;
  }
  return v.rigs.isEmpty ? null : v.rigs.first;
}

/// [v] with [rig] in place of the rig with the same id.
VizVenue vizWithRig(VizVenue v, VizRig rig) => vizCopy(v, rigs: [for (final r in v.rigs) r.id == rig.id ? rig : r]);

VizRig _rigWith(VizRig rig, Map<VizMemberId, VizPlacement> placements, {String? binding}) =>
    VizRig(rig.id, rig.name, binding ?? rig.patchBinding, Map.unmodifiable(placements));

/// [rig] bound to [binding]: saving the venue confirms its positions for
/// the patch the show has now.
VizRig vizBind(VizRig rig, String binding) => binding.isEmpty ? rig : _rigWith(rig, rig.placements, binding: binding);

// ------------------------------------------------------------------ trusses

/// The id of the bar a truss hangs fixtures from.
const vizTrussBar = 'bar';
const _totemTop = 'top';

/// The default truss thickness, a 12 inch box.
const vizTrussSize = vizFootM;

/// A truss [length] long at ([x], [z]), turned [turnDeg] about the vertical.
/// [height] measures to the base of a totem or the centre of a horizontal truss.
VizStructure vizTruss({
  required String id,
  required String name,
  required double length,
  required double height,
  double x = 0,
  double z = 0,
  double turnDeg = 0,
  bool upright = false,
}) => VizStructure(
  id,
  name,
  upright ? VizStructureKind.totem : VizStructureKind.truss,
  null,
  VizPose((x: x, y: upright ? height + length / 2 : height, z: z), vizYaw(turnDeg)),
  (x: upright ? vizTrussSize : length, y: upright ? length : vizTrussSize, z: vizTrussSize),
  _trussMounts(length, upright: upright),
);

List<VizMount> _trussMounts(double length, {required bool upright}) => [
  if (upright) ...[
    VizMount(vizTrussBar, VizPose((x: 0, y: -length / 2, z: 0), _trussRoll(90)), length),
    VizMount(_totemTop, VizPose((x: 0, y: length / 2, z: 0), vizNoTurn), 0),
  ] else
    VizMount(vizTrussBar, VizPose((x: -length / 2, y: 0, z: 0), vizNoTurn), length),
];

VizQuaternion _trussRoll(double deg) {
  final half = deg * math.pi / 360;
  return (x: 0, y: 0, z: math.sin(half), w: math.cos(half));
}

/// Distance from the truss centre to its lowest point at this rotation.
double vizTrussHalfHeight(VizVec size, VizQuaternion rotation) =>
    (vizRotate(rotation, (x: size.x, y: 0, z: 0)).y.abs() +
        vizRotate(rotation, (x: 0, y: size.y, z: 0)).y.abs() +
        vizRotate(rotation, (x: 0, y: 0, z: size.z)).y.abs()) /
    2;

/// Heading and signed tilt for the inspector, in world space.
({double heading, double tilt}) vizTrussAngles(VizStructure t, VizQuaternion rotation) {
  final heading = vizTurnDeg(rotation);
  final unturned = _mul(vizYaw(-heading), rotation);
  final upright = t.upright;
  if (upright) {
    final axis = vizRotate(unturned, (x: 0, y: 1, z: 0));
    return (heading: heading, tilt: math.atan2(-axis.x, axis.y) * 180 / math.pi);
  }
  final axis = vizRotate(unturned, t.size.x >= t.size.z ? (x: 1, y: 0, z: 0) : (x: 0, y: 0, z: 1));
  return (heading: heading, tilt: math.asin(axis.y.clamp(-1, 1)) * 180 / math.pi);
}

/// Replaces only the structure's local pose; mounts and attachment IDs follow.
VizStructure vizTrussAt(VizVenue v, VizStructure t, VizPose world) {
  final parent = t.parentId == null ? null : vizStructureWorld(v, t.parentId!);
  return VizStructure(t.id, t.name, t.kind, t.parentId, parent == null ? world : vizRelative(parent, world), t.size, t.mounts, tier: t.tier);
}

/// Adjusts a truss by world measurements. For a totem, height is the base.
VizStructure vizEditTruss(
  VizVenue v,
  VizStructure t, {
  String? name,
  double? length,
  double? height,
  double? x,
  double? z,
  double? turn,
  double? tilt,
  bool? upright,
  String? tier,
  bool clearTier = false,
}) {
  final world = vizStructureWorld(v, t.id) ?? t.pose;
  final standing = upright ?? t.upright;
  final changingKind = standing != t.upright;
  final oldAngles = vizTrussAngles(t, world.rotation);
  var size = t.size;
  var mounts = t.mounts;
  final span = length ?? (changingKind && standing ? math.min(t.span, v.room.height) : t.span);
  if (changingKind) {
    final cross = t.upright ? t.size.x : math.min(t.size.x, t.size.z);
    size = standing ? (x: cross, y: span, z: t.size.y) : (x: span, y: cross, z: t.size.z);
    final bar = vizBar(t);
    mounts = [
      for (final mount in _trussMounts(span, upright: standing))
        if (mount.id == vizTrussBar && bar != null) VizMount(bar.id, mount.pose, mount.length) else mount,
    ];
  } else if (length != null) {
    final alongX = !standing && t.size.x >= t.size.z;
    final alongZ = !standing && !alongX;
    size = (x: alongX ? span : size.x, y: standing ? span : size.y, z: alongZ ? span : size.z);
    final scale = span / t.span;
    mounts = [
      for (final mount in mounts)
        VizMount(
          mount.id,
          VizPose((
            x: mount.pose.position.x * (alongX ? scale : 1),
            y: mount.pose.position.y * (standing ? scale : 1),
            z: mount.pose.position.z * (alongZ ? scale : 1),
          ), mount.pose.rotation),
          mount.length * scale,
        ),
    ];
  }
  final yawDelta = vizYaw((turn ?? oldAngles.heading) - oldAngles.heading);
  var rotation = _mul(yawDelta, world.rotation);
  if (tilt != null) {
    final heading = vizYaw(turn ?? oldAngles.heading);
    final half = (tilt - oldAngles.tilt) * math.pi / 360;
    final roll = standing || size.x >= size.z ? _trussRoll(tilt - oldAngles.tilt) : (x: -math.sin(half), y: 0.0, z: 0.0, w: math.cos(half));
    rotation = _mul(_mul(_mul(heading, roll), _conj(heading)), rotation);
  }
  final base = height ?? (changingKind && standing ? 0 : world.position.y - (t.upright && standing ? vizTrussHalfHeight(t.size, world.rotation) : 0));
  final y = standing ? base + vizTrussHalfHeight(size, rotation) : base;
  final kind = standing ? VizStructureKind.totem : VizStructureKind.truss;
  return vizTrussAt(
    v,
    VizStructure(t.id, name ?? t.name, kind, t.parentId, t.pose, size, mounts, tier: clearTier ? null : (tier ?? t.tier)),
    VizPose((x: x ?? world.position.x, y: y, z: z ?? world.position.z), rotation),
  );
}

/// A structure id not used yet in [v]: `truss-1`, `truss-2`, ...
String vizFreeStructureId(VizVenue v, [String prefix = 'truss']) {
  final used = {for (final s in v.structures) s.id};
  var i = 1;
  while (used.contains('$prefix-$i')) {
    i++;
  }
  return '$prefix-$i';
}

/// The structure with [id] in [v].
VizStructure? vizStructure(VizVenue v, String id) {
  for (final s in v.structures) {
    if (s.id == id) return s;
  }
  return null;
}

/// The bar a structure hangs fixtures from: its first line mount.
VizMount? vizBar(VizStructure s) {
  for (final m in s.mounts) {
    if (m.length > 0) return m;
  }
  return null;
}

/// [v] with truss [t] added, or replacing the structure with its id. A
/// longer or shorter truss keeps its fixtures in proportion along it.
VizVenue vizPutTruss(VizVenue v, VizStructure t) {
  final old = vizStructure(v, t.id);
  final structures = old == null ? [...v.structures, t] : [for (final s in v.structures) s.id == t.id ? t : s];
  final rigs = old == null || identical(t.mounts, old.mounts)
      ? v.rigs
      : [for (final r in v.rigs) _rigWith(r, r.placements.map((id, p) => MapEntry(id, _resizeMount(v, old, t, p))))];
  return vizCopy(v, structures: structures, rigs: rigs);
}

VizPlacement _resizeMount(VizVenue v, VizStructure old, VizStructure t, VizPlacement p) {
  final attachment = p.attachment;
  if (attachment == null || attachment.structureId != t.id) return p;
  final before = old.mounts.where((m) => m.id == attachment.mountId).firstOrNull;
  final after = t.mounts.where((m) => m.id == attachment.mountId).firstOrNull;
  if (after == null) return VizPlacement(p.member, vizPlacementWorld(v, p) ?? p.pose, null, null, tier: p.tier);
  if (before?.length == after.length) return p;
  final fraction = before == null || before.length == 0 ? 0.0 : attachment.distance / before.length;
  return VizPlacement(p.member, p.pose, VizAttachment(t.id, after.id, (after.length * fraction).clamp(0, after.length)), p.calibration, tier: p.tier);
}

/// [v] without the structure [id]. Fixtures hung on it stay where they are
/// in the room, no longer attached to anything.
VizVenue vizRemoveStructure(VizVenue v, String id) {
  final rigs = [
    for (final r in v.rigs)
      _rigWith(r, {
        for (final MapEntry(key: k, value: p) in r.placements.entries)
          k: p.attachment?.structureId == id ? VizPlacement(p.member, vizPlacementWorld(v, p) ?? p.pose, null, null, tier: p.tier) : p,
      }),
  ];
  return vizCopy(
    v,
    structures: [
      for (final s in v.structures)
        if (s.id != id) s,
    ],
    rigs: rigs,
  );
}

// ----------------------------------------------------------------- poses

/// Where structure [id] is in the room, following its parents. Null when it
/// is missing or its parents loop.
VizPose? vizStructureWorld(VizVenue v, String id, [Set<String>? seen]) {
  final s = vizStructure(v, id);
  if (s == null) return null;
  final visiting = seen ?? <String>{};
  if (!visiting.add(id)) return null;
  final parent = s.parentId;
  if (parent == null) return s.pose;
  return vizStructureWorld(v, parent, visiting)?.compose(s.pose);
}

/// The room pose of the point [distance] along mount [mountId] of
/// structure [structureId].
VizPose? vizMountPoint(VizVenue v, String structureId, String mountId, double distance) {
  final s = vizStructure(v, structureId);
  final world = vizStructureWorld(v, structureId);
  if (s == null || world == null) return null;
  for (final m in s.mounts) {
    if (m.id == mountId) return world.compose(m.pose).compose(VizPose((x: distance, y: 0, z: 0), vizNoTurn));
  }
  return null;
}

/// Where a placement puts its fixture in the room, as the engine works it
/// out (`VizVenueGeometry.placementPose`). Null when its mount is gone.
VizPose? vizPlacementWorld(VizVenue v, VizPlacement p) {
  var pose = p.pose;
  final a = p.attachment;
  if (a != null) {
    final at = vizMountPoint(v, a.structureId, a.mountId, a.distance);
    if (at == null) return null;
    pose = at.compose(pose);
  }
  final c = p.calibration;
  return c == null ? pose : pose.compose(c);
}

// --------------------------------------------------------------- placing

/// [rig] with [ids] hung in a row on the bar of truss [structureId], in the
/// order given (left end first, or right end first when [reverse]).
/// Spread evenly over the bar, or [spacing] apart around its middle. Each
/// hangs [drop] below the bar, front towards the stage, or away from it
/// when [faceBack]. Throws [FormatException] when the truss has no bar or
/// the row doesn't fit.
VizRig vizHangRow(
  VizVenue v,
  VizRig rig,
  List<VizMemberId> ids,
  String structureId, {
  double? spacing,
  double drop = .25,
  bool faceBack = false,
  bool reverse = false,
}) {
  final s = vizStructure(v, structureId);
  if (s == null) throw const FormatException('That truss is not in this venue.');
  final bar = vizBar(s);
  if (bar == null) throw const FormatException('That truss has nothing to hang fixtures from.');
  final n = ids.length;
  if (n == 0) return rig;
  final len = bar.length;
  final order = reverse ? ids.reversed.toList() : ids;
  final List<double> at;
  if (spacing == null) {
    at = [for (var i = 0; i < n; i++) len * (i + .5) / n];
  } else {
    final span = spacing * (n - 1);
    if (spacing < 0 || span > len + 1e-9) throw const FormatException('The row is longer than the truss.');
    final start = (len - span) / 2;
    at = [for (var i = 0; i < n; i++) math.min(len, math.max(0.0, start + i * spacing))];
  }
  final pose = VizPose((x: 0, y: -drop, z: 0), faceBack ? vizYaw(180) : vizNoTurn);
  final placements = Map.of(rig.placements);
  for (var i = 0; i < n; i++) {
    final id = order[i];
    placements[id] = VizPlacement(id.member, pose, VizAttachment(structureId, bar.id, at[i]), null, tier: rig.placements[id]?.tier);
  }
  return _rigWith(rig, placements);
}

/// [rig] with [id] set at an exact room position and rotation, attached to
/// nothing.
VizRig vizPlaceAt(VizRig rig, VizMemberId id, VizVec position, VizQuaternion rotation) =>
    _rigWith(rig, {...rig.placements, id: VizPlacement(id.member, VizPose(position, rotation), null, null, tier: rig.placements[id]?.tier)});

/// [rig] with [id]'s lowest package tier updated (null or empty for base tier).
VizRig vizSetPlacementTier(VizRig rig, VizMemberId id, String? tier) {
  final p = rig.placements[id];
  if (p == null) return rig;
  final clean = tier == null || tier.trim().isEmpty ? null : tier.trim();
  return _rigWith(rig, {...rig.placements, id: VizPlacement(p.member, p.pose, p.attachment, p.calibration, tier: clean)});
}

/// [rig] with [id], hung on a truss, moved to [distance] along its bar and
/// [drop] below it, turned [turnDeg] relative to the truss.
VizRig vizSetHung(VizRig rig, VizMemberId id, {required double distance, required double drop, required double turnDeg}) {
  final p = rig.placements[id];
  final a = p?.attachment;
  if (p == null || a == null) return rig;
  return _rigWith(rig, {
    ...rig.placements,
    id: VizPlacement(
      id.member,
      VizPose((x: p.pose.position.x, y: -drop, z: p.pose.position.z), vizFixtureRotation(turnDeg, standing: vizIsStanding(p.pose.rotation))),
      VizAttachment(a.structureId, a.mountId, math.max(0, distance)),
      p.calibration,
      tier: p.tier,
    ),
  });
}

/// [rig] without a saved position for [id]: the engine places it roughly.
VizRig vizUnplace(VizRig rig, VizMemberId id) => _rigWith(rig, {...rig.placements}..remove(id));

/// [rig] after the view's move or rotate handles dropped [id] at [world].
/// When the view snapped it to a truss ([parentId], [distanceAlong]) it is
/// hung there, keeping its offset from the bar; otherwise it is placed at
/// [world] in the room.
VizRig vizFromGizmo(VizVenue v, VizRig rig, VizMemberId id, VizPose world, {String? parentId, double? distanceAlong}) {
  if (parentId != null && distanceAlong != null) {
    final s = vizStructure(v, parentId);
    final bar = s == null
        ? null
        : s.upright && vizIsStanding(world.rotation)
        ? s.mounts.where((m) => m.id == _totemTop).firstOrNull ?? vizBar(s)
        : vizBar(s);
    if (bar != null) {
      final d = math.min(bar.length, math.max(0.0, distanceAlong));
      final at = vizMountPoint(v, parentId, bar.id, d);
      if (at != null) {
        return _rigWith(rig, {
          ...rig.placements,
          id: VizPlacement(id.member, vizRelative(at, world), VizAttachment(parentId, bar.id, d), null, tier: rig.placements[id]?.tier),
        });
      }
    }
  }
  return vizPlaceAt(rig, id, world.position, world.rotation);
}

// --------------------------------------------------------------- preview

/// The scene [base] (an engine answer) redrawn with the unsaved venue [v]
/// and its [rig]: its room, its trusses, and every placed fixture where the
/// rig puts it. Fixtures the rig doesn't place keep the engine's rough spot.
/// The view loads it with `scene.load`; the live stream keeps going.
Json vizPreviewEnvelope(Json base, VizVenue v, VizRig? rig) {
  final s = base.obj('scene');
  final fixtures = <Json>[];
  for (final raw in s['fixtures'] is List ? s['fixtures']! as List : const []) {
    if (raw is! Map) continue;
    final f = raw.cast<String, Object?>();
    final id = (fixtureId: f.str('fixtureId'), member: f.integerOrNull('member') ?? 0);
    final p = rig?.placements[id];
    final world = p == null ? null : vizPlacementWorld(v, p);
    if (world == null) {
      fixtures.add(f);
    } else {
      final next = <String, Object?>{...f, ...world.toJson(), 'placement': 'placed'};
      if (p?.tier case final tier? when tier.isNotEmpty) {
        next['tier'] = tier;
      } else {
        next.remove('tier');
      }
      fixtures.add(next);
    }
  }
  final hasAnyTierTag =
      v.tiers.isNotEmpty ||
      v.structures.any((st) => st.tier != null && st.tier!.isNotEmpty) ||
      v.objects.any((o) => o.tier != null && o.tier!.isNotEmpty) ||
      (rig?.placements.values.any((p) => p.tier != null && p.tier!.isNotEmpty) ?? false);
  final nextScene = <String, Object?>{
    ...s,
    'venueId': v.id,
    'rigId': rig?.id,
    'name': v.name,
    'room': v.room.toJson(),
    'structures': [
      for (final st in v.structures)
        if (vizStructureWorld(v, st.id) case final w?) st.worldJson(w),
    ],
    'fixtures': fixtures,
    'objects': [for (final object in v.objects) object.toJson()],
    'focusPoints': [for (final f in v.focusPoints) f.toJson()],
    'cameras': [for (final c in v.cameras) c.toJson()],
  };
  if (v.floorPlan case final fp?) {
    nextScene['floorPlan'] = fp.sceneJson();
  } else {
    nextScene.remove('floorPlan');
  }
  if (hasAnyTierTag) {
    nextScene['tiers'] = [for (final tier in v.effectiveTiers) tier.toJson()];
  } else {
    nextScene.remove('tiers');
  }
  return {...base, 'scene': nextScene};
}
