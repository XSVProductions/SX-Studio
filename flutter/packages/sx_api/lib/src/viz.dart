import 'dart:convert';
import 'dart:math' as math;

import 'client.dart';
import 'json.dart';

/// A point or dimension in metres in the visualiser coordinate system.
typedef VizVec = ({double x, double y, double z});

/// A normalized rotation in XYZW order.
typedef VizQuaternion = ({double x, double y, double z, double w});

/// An SX patch member's stable identity.
typedef VizMemberId = ({String fixtureId, int member});

/// Reads a fixture reference sent by a visualiser viewer.
VizMemberId vizMemberId(Json json) => (fixtureId: _name(json, 'fixtureId'), member: _whole(json, 'member', max: 8191));

/// Encodes a fixture reference for selection and aiming.
Json vizMemberJson(VizMemberId fixture) => {'fixtureId': fixture.fixtureId, 'member': fixture.member};

/// Identity pose used for a new room anchor.
const vizIdentity = VizPose((x: 0, y: 0, z: 0), (x: 0, y: 0, z: 0, w: 1));

/// Reads a finite vector with exactly three components.
VizVec vizVector(Json json, String key) {
  final v = _components(json, key, 3);
  return (x: v[0], y: v[1], z: v[2]);
}

/// Serializes a vector in XYZ order.
List<double> vizVectorJson(VizVec value) => [value.x, value.y, value.z];

List<double> _components(Json json, String key, int length) {
  final value = json[key];
  if (value is! List<Object?> || value.length != length) throw FormatException('$key needs $length components.');
  if (value.any((v) => v is! num || !v.isFinite)) throw FormatException('$key needs finite numbers.');
  return [for (final v in value) (v as num).toDouble()];
}

String _name(Json json, String key) {
  if (json[key] is! String) throw FormatException('$key needs text.');
  final value = json.str(key).trim();
  if (value.isEmpty || value.length > 160) throw FormatException('$key needs 1 to 160 characters.');
  return value;
}

int _whole(Json json, String key, {int min = 0, int max = 0xffffffff}) {
  final value = json[key];
  if (value is! int || value < min || value > max) throw FormatException('$key needs a whole number between $min and $max.');
  return json.integer(key);
}

double _range(Json json, String key, double min, double max) {
  if (json[key] is! num) throw FormatException('$key needs a number.');
  final value = json.number(key);
  if (!value.isFinite || value < min || value > max) throw FormatException('$key needs a number between $min and $max.');
  return value;
}

List<T> _list<T>(Json json, String key, T Function(Json) parse) {
  if (json[key] is! List<Object?>) throw FormatException('$key needs an array.');
  return List.unmodifiable(json.list(key, parse));
}

/// A local or resolved world pose.
class VizPose {
  const VizPose(this.position, this.rotation);

  factory VizPose.fromJson(Json json) {
    final q = _components(json, 'rotation', 4);
    final norm = math.sqrt(q.fold<double>(0, (sum, v) => sum + v * v));
    if (!norm.isFinite || norm < 1e-9) throw const FormatException('Rotation needs a nonzero quaternion.');
    return VizPose(vizVector(json, 'position'), (x: q[0] / norm, y: q[1] / norm, z: q[2] / norm, w: q[3] / norm));
  }

  final VizVec position;
  final VizQuaternion rotation;

  /// Applies a child pose in this pose's local coordinate system.
  VizPose compose(VizPose local) {
    final a = rotation, b = local.rotation, v = local.position;
    final tx = 2 * (a.y * v.z - a.z * v.y), ty = 2 * (a.z * v.x - a.x * v.z), tz = 2 * (a.x * v.y - a.y * v.x);
    return VizPose(
      (
        x: position.x + v.x + a.w * tx + a.y * tz - a.z * ty,
        y: position.y + v.y + a.w * ty + a.z * tx - a.x * tz,
        z: position.z + v.z + a.w * tz + a.x * ty - a.y * tx,
      ),
      (
        x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
        y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
        z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
        w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
      ),
    );
  }

  Json toJson() => {
    'position': vizVectorJson(position),
    'rotation': [rotation.x, rotation.y, rotation.z, rotation.w],
  };
}

/// Dimensions for an SX-owned room and dance floor.
class VizRoom {
  const VizRoom(this.width, this.length, this.height, this.danceFloorWidth, this.danceFloorLength);

  factory VizRoom.fromJson(Json j) {
    final width = _range(j, 'width', .1, 1000), length = _range(j, 'length', .1, 1000);
    return VizRoom(width, length, _range(j, 'height', .1, 1000), _range(j, 'danceFloorWidth', .1, width), _range(j, 'danceFloorLength', .1, length));
  }

  final double width, length, height, danceFloorWidth, danceFloorLength;

  Json toJson() => {'width': width, 'length': length, 'height': height, 'danceFloorWidth': danceFloorWidth, 'danceFloorLength': danceFloorLength};
}

/// Kinds of venue structures available to the P1 setup editor.
enum VizStructureKind { truss, totem, pipe, stage, booth, table, other }

/// A point or a line along the mount's local positive X axis.
class VizMount {
  const VizMount(this.id, this.pose, this.length);

  factory VizMount.fromJson(Json j) {
    final length = switch (j.str('kind')) {
      'point' => 0.0,
      'line' => _range(j, 'length', .001, 1000),
      _ => throw const FormatException('A mount must be a point or a line.'),
    };
    return VizMount(_name(j, 'id'), VizPose.fromJson(j), length);
  }

  final String id;
  final VizPose pose;
  final double length;

  Json toJson() => {'id': id, 'kind': length == 0 ? 'point' : 'line', ...pose.toJson(), if (length != 0) 'length': length};
}

/// A structure measured in its parent's space, or in the room if unparented.
class VizStructure {
  const VizStructure(this.id, this.name, this.kind, this.parentId, this.pose, this.size, this.mounts, {this.tier});

  factory VizStructure.fromJson(Json j) {
    final size = vizVector(j, 'size');
    if ([size.x, size.y, size.z].any((v) => v <= 0 || v > 1000)) throw const FormatException('A structure needs positive dimensions.');
    final kind = VizStructureKind.values.asNameMap()[j.str('kind')];
    if (kind == null) throw const FormatException('Unknown structure kind.');
    return VizStructure(
      _name(j, 'id'),
      _name(j, 'name'),
      kind,
      j.strOrNull('parentId'),
      VizPose.fromJson(j),
      size,
      _list(j, 'mounts', VizMount.fromJson),
      tier: _optionalTier(j),
    );
  }

  final String id, name;
  final VizStructureKind kind;
  final String? parentId;
  final VizPose pose;
  final VizVec size;
  final List<VizMount> mounts;

  /// Lowest package tier ID this structure belongs to, or null for the base tier.
  final String? tier;

  /// Both styles of box truss can be edited in the truss inspector.
  bool get isTruss => kind == VizStructureKind.truss || kind == VizStructureKind.totem;

  /// A totem's long axis is its local Y axis.
  bool get upright => kind == VizStructureKind.totem;

  /// Length along the main axis, including trusses imported along local Z.
  double get span => upright ? size.y : math.max(size.x, size.z);

  Json worldJson(VizPose world) => {
    'id': id,
    'name': name,
    'kind': kind.name,
    'size': vizVectorJson(size),
    if (tier != null && tier!.isNotEmpty) 'tier': tier,
    ...world.toJson(),
  };

  Json toJson() => {
    ...worldJson(pose),
    'parentId': parentId,
    'mounts': [for (final mount in mounts) mount.toJson()],
  };
}

/// Offset in metres from a structure mount, along its local X axis.
class VizAttachment {
  const VizAttachment(this.structureId, this.mountId, this.distance);

  factory VizAttachment.fromJson(Json j) => VizAttachment(_name(j, 'structureId'), _name(j, 'mountId'), _range(j, 'distance', 0, 1000));

  final String structureId, mountId;
  final double distance;

  Json toJson() => {'structureId': structureId, 'mountId': mountId, 'distance': distance};
}

/// A member's measured mount, local pose and optional visual calibration.
class VizPlacement {
  const VizPlacement(this.member, this.pose, this.attachment, this.calibration, {this.tier});

  factory VizPlacement.fromJson(Json j) => VizPlacement(
    _whole(j, 'member', max: 8191),
    VizPose.fromJson(j),
    j.objOrNull('attachment') == null ? null : VizAttachment.fromJson(j.obj('attachment')),
    j.objOrNull('calibration') == null ? null : VizPose.fromJson(j.obj('calibration')),
    tier: _optionalTier(j),
  );

  final int member;
  final VizPose pose;
  final VizAttachment? attachment;
  final VizPose? calibration;

  /// Lowest package tier ID this placed fixture belongs to, or null for base.
  final String? tier;

  Json toJson() => {
    'member': member,
    ...pose.toJson(),
    'attachment': attachment?.toJson(),
    'calibration': calibration?.toJson(),
    if (tier != null && tier!.isNotEmpty) 'tier': tier,
  };
}

/// The venue geometry is reusable across show patches and rig configurations.
class VizRig {
  const VizRig(this.id, this.name, this.patchBinding, this.placements);

  factory VizRig.fromJson(Json j) {
    final byId = j.obj('placements');
    final placements = <VizMemberId, VizPlacement>{};
    for (final fixtureId in byId.keys) {
      if (fixtureId.isEmpty || fixtureId.length > 160) throw const FormatException('Invalid fixture ID.');
      for (final placement in _list(byId, fixtureId, VizPlacement.fromJson)) {
        final key = (fixtureId: fixtureId, member: placement.member);
        if (placements.containsKey(key)) throw const FormatException('A fixture member is placed twice.');
        placements[key] = placement;
      }
    }
    return VizRig(_name(j, 'id'), _name(j, 'name'), _name(j, 'patchBinding'), Map.unmodifiable(placements));
  }

  final String id, name, patchBinding;
  final Map<VizMemberId, VizPlacement> placements;

  Json toJson() {
    final byId = <String, List<Json>>{};
    placements.forEach((id, placement) => (byId[id.fixtureId] ??= []).add(placement.toJson()));
    return {'id': id, 'name': name, 'patchBinding': patchBinding, 'placements': byId};
  }
}

/// A precise point such as the centre of the dance floor.
class VizFocusPoint {
  const VizFocusPoint(this.id, this.name, this.position);

  factory VizFocusPoint.fromJson(Json j) => VizFocusPoint(_name(j, 'id'), _name(j, 'name'), vizVector(j, 'position'));

  final String id, name;
  final VizVec position;
  Json toJson() => {'id': id, 'name': name, 'position': vizVectorJson(position)};
}

/// A named perspective or orthographic camera with its look target.
class VizCamera {
  const VizCamera(this.id, this.name, this.position, this.target, this.orthographic, this.fovDeg, this.orthoScaleM);

  factory VizCamera.fromJson(Json j) {
    final orthographic = switch (j.str('projection')) {
      'perspective' => false,
      'orthographic' => true,
      _ => throw const FormatException('Unknown camera projection.'),
    };
    return VizCamera(
      _name(j, 'id'),
      _name(j, 'name'),
      vizVector(j, 'position'),
      vizVector(j, 'target'),
      orthographic,
      _range(j, 'fovDeg', 1, 179),
      _range(j, 'orthoScaleM', .01, 1000),
    );
  }

  final String id, name;
  final VizVec position, target;
  final bool orthographic;
  final double fovDeg, orthoScaleM;
  Json toJson() => {
    'id': id,
    'name': name,
    'position': vizVectorJson(position),
    'target': vizVectorJson(target),
    'projection': orthographic ? 'orthographic' : 'perspective',
    'fovDeg': fovDeg,
    'orthoScaleM': orthoScaleM,
  };
}

/// The revisioned venue's independent model, placement and optional tint.
class VizObject {
  const VizObject(this.id, this.name, this.modelRef, this.pose, this.scale, {this.color, this.visible = true, this.preserveModelOrigin = false, this.tier});

  factory VizObject.fromJson(Json j) {
    final ref = _name(j, 'modelRef');
    if (!_builtin.hasMatch(ref) && !vizUploadRef.hasMatch(ref)) throw const FormatException('Invalid object model reference.');
    final pose = VizPose.fromJson({
      'rotation': const [0, 0, 0, 1],
      ...j,
    });
    final scale = j.containsKey('scale') ? vizVector(j, 'scale') : (x: 1.0, y: 1.0, z: 1.0);
    if ([scale.x, scale.y, scale.z].any((n) => n < .001 || n > 1000)) {
      throw const FormatException('Object scale must be between 0.001 and 1000.');
    }
    final color = j['color'];
    if (color != null && (color is! String || !vizObjectColor.hasMatch(color))) throw const FormatException('Object colour needs six hex digits.');
    final visible = j['visible'];
    if (visible != null && visible is! bool) throw const FormatException('Object visibility needs true or false.');
    return VizObject(
      _name(j, 'id'),
      _name(j, 'name'),
      ref,
      pose,
      scale,
      color: (color as String?)?.toLowerCase(),
      visible: visible != false,
      preserveModelOrigin: j.boolean('preserveModelOrigin'),
      tier: _optionalTier(j),
    );
  }

  static final _builtin = RegExp(r'^[a-z][a-z0-9_]{0,79}$');
  final String id, name, modelRef;
  final VizPose pose;
  final VizVec scale;
  final String? color;
  final bool visible;
  final bool preserveModelOrigin;
  final String? tier;

  Json toJson() => {
    'id': id,
    'name': name,
    'modelRef': modelRef,
    ...pose.toJson(),
    'scale': vizVectorJson(scale),
    'color': ?color,
    if (!visible) 'visible': false,
    if (preserveModelOrigin) 'preserveModelOrigin': true,
    if (tier != null && tier!.isNotEmpty) 'tier': tier,
  };
}

String? _optionalTier(Json j) {
  final raw = j['tier'];
  if (raw == null) return null;
  if (raw is! String) throw const FormatException('Package tier must be text.');
  final trimmed = raw.trim();
  if (trimmed.isEmpty) return null;
  if (trimmed.length > 80) throw const FormatException('Package tier ID is too long.');
  return trimmed;
}

/// A relative reference to an engine-owned floor-plan image upload.
final vizFloorPlanRef = RegExp(r'^floorplan/([a-f0-9]{32}\.(?:png|jpg|jpeg|webp))$');

/// Maximum floor-plan image upload size in bytes (fits within 4 MB phone limit after base64).
const vizFloorPlanMaxBytes = 2816 * 1024;

/// A portable imported floor-plan image returned by `POST /api/viz/floorplan/import`.
class VizFloorPlanFile {
  const VizFloorPlanFile(this.imageRef, this.name, this.imageWidth, this.imageHeight);

  factory VizFloorPlanFile.fromJson(Json j) {
    final ref = _name(j, 'imageRef');
    if (!vizFloorPlanRef.hasMatch(ref)) throw const FormatException('Invalid floor-plan image reference.');
    return VizFloorPlanFile(ref, _name(j, 'name'), _whole(j, 'imageWidth', min: 1, max: 32768), _whole(j, 'imageHeight', min: 1, max: 32768));
  }

  final String imageRef, name;
  final int imageWidth, imageHeight;

  Json toJson() => {'imageRef': imageRef, 'name': name, 'imageWidth': imageWidth, 'imageHeight': imageHeight};
}

/// Floor-plan image underlay aligned beneath the 3D venue floor (F4.1).
class VizFloorPlan {
  const VizFloorPlan({
    required this.imageRef,
    required this.name,
    this.imageWidth = 1000,
    this.imageHeight = 1000,
    required this.widthM,
    required this.lengthM,
    this.offsetX = 0.0,
    this.offsetZ = 0.0,
    this.rotationDeg = 0.0,
    this.opacity = 0.65,
    this.visible = true,
    this.showInPresentation = false,
  });

  factory VizFloorPlan.fromJson(Json j) {
    final ref = _name(j, 'imageRef');
    if (!vizFloorPlanRef.hasMatch(ref)) throw const FormatException('Invalid floor-plan image reference.');
    return VizFloorPlan(
      imageRef: ref,
      name: _name(j, 'name'),
      imageWidth: j.containsKey('imageWidth') ? _whole(j, 'imageWidth', min: 1, max: 32768) : 1000,
      imageHeight: j.containsKey('imageHeight') ? _whole(j, 'imageHeight', min: 1, max: 32768) : 1000,
      widthM: _range(j, 'widthM', 0.1, 500),
      lengthM: _range(j, 'lengthM', 0.1, 500),
      offsetX: j.containsKey('offsetX') ? _range(j, 'offsetX', -500, 500) : 0.0,
      offsetZ: j.containsKey('offsetZ') ? _range(j, 'offsetZ', -500, 500) : 0.0,
      rotationDeg: j.containsKey('rotationDeg') ? _range(j, 'rotationDeg', -180, 180) : 0.0,
      opacity: j.containsKey('opacity') ? _range(j, 'opacity', 0.05, 1.0) : 0.65,
      visible: j['visible'] is bool ? j.boolean('visible') : true,
      showInPresentation: j.boolean('showInPresentation'),
    );
  }

  final String imageRef, name;
  final int imageWidth, imageHeight;
  final double widthM, lengthM, offsetX, offsetZ, rotationDeg, opacity;
  final bool visible, showInPresentation;

  /// Public engine URL used by the embedded or standalone 3D renderer.
  String get url => '/viz/floorplans/${imageRef.substring('floorplan/'.length)}';

  VizFloorPlan copyWith({
    String? name,
    double? widthM,
    double? lengthM,
    double? offsetX,
    double? offsetZ,
    double? rotationDeg,
    double? opacity,
    bool? visible,
    bool? showInPresentation,
  }) => VizFloorPlan(
    imageRef: imageRef,
    name: name ?? this.name,
    imageWidth: imageWidth,
    imageHeight: imageHeight,
    widthM: widthM ?? this.widthM,
    lengthM: lengthM ?? this.lengthM,
    offsetX: offsetX ?? this.offsetX,
    offsetZ: offsetZ ?? this.offsetZ,
    rotationDeg: rotationDeg ?? this.rotationDeg,
    opacity: opacity ?? this.opacity,
    visible: visible ?? this.visible,
    showInPresentation: showInPresentation ?? this.showInPresentation,
  );

  Json toJson() => {
    'imageRef': imageRef,
    'name': name,
    'imageWidth': imageWidth,
    'imageHeight': imageHeight,
    'widthM': widthM,
    'lengthM': lengthM,
    'offsetX': offsetX,
    'offsetZ': offsetZ,
    'rotationDeg': rotationDeg,
    'opacity': opacity,
    'visible': visible,
    'showInPresentation': showInPresentation,
  };

  Json sceneJson() => {...toJson(), 'url': url};
}

/// Named package visibility tier (lowest to highest, cumulative) for F4.2.
class VizPackageTier {
  const VizPackageTier(this.id, this.name);

  factory VizPackageTier.fromJson(Json j) => VizPackageTier(_name(j, 'id'), _name(j, 'name'));

  final String id, name;

  Json toJson() => {'id': id, 'name': name};

  @override
  bool operator ==(Object other) => other is VizPackageTier && other.id == id && other.name == name;

  @override
  int get hashCode => Object.hash(id, name);
}

/// Default cumulative package tiers for a venue.
const vizDefaultTiers = [VizPackageTier('base', 'Base'), VizPackageTier('gold', 'Gold'), VizPackageTier('platinum', 'Platinum')];

/// A relative reference to an engine-owned upload.
final vizUploadRef = RegExp(r'^upload/([a-f0-9]{32}\.(?:glb|gltf|obj))$');

/// Six hexadecimal digits with a leading hash.
final vizObjectColor = RegExp(r'^#[a-fA-F0-9]{6}$');

/// Leaves room for base64 and JSON within the phone listener's upload limit.
const vizModelMaxBytes = 2816 * 1024;

/// A reusable imported model in the visualiser library.
class VizModelFile {
  const VizModelFile(this.modelRef, this.name);

  factory VizModelFile.fromJson(Json j) {
    final ref = _name(j, 'modelRef');
    if (!vizUploadRef.hasMatch(ref)) throw const FormatException('Invalid uploaded model reference.');
    return VizModelFile(ref, _name(j, 'name'));
  }

  final String modelRef, name;
  Json toJson() => {'modelRef': modelRef, 'name': name};
}

/// An MVR fixture retained alongside a venue, including unpatched devices.
class VizMvrFixture {
  const VizMvrFixture(
    this.uuid,
    this.name,
    this.pose, {
    this.address,
    this.otherAddresses = const {},
    this.patchMember,
    this.fixtureNumber,
    this.fixtureNumberNumeric,
    this.gdtfSpec,
    this.gdtfMode,
  });

  factory VizMvrFixture.fromJson(Json j) => VizMvrFixture(
    _name(j, 'uuid'),
    _name(j, 'name'),
    VizPose.fromJson(j),
    address: j.containsKey('address') ? _whole(j, 'address', min: 1, max: 0xffffffff) : null,
    otherAddresses: _readOtherAddresses(j.obj('otherAddresses')),
    patchMember: j.objOrNull('patchMember') == null ? null : vizMemberId(j.obj('patchMember')),
    fixtureNumber: j.strOrNull('fixtureNumber'),
    fixtureNumberNumeric: j.integerOrNull('fixtureNumberNumeric'),
    gdtfSpec: j.strOrNull('gdtfSpec'),
    gdtfMode: j.strOrNull('gdtfMode'),
  );

  final String uuid, name;
  final VizPose pose;
  final int? address, fixtureNumberNumeric;
  final Map<int, int> otherAddresses;
  final VizMemberId? patchMember;
  final String? fixtureNumber, gdtfSpec, gdtfMode;

  Json toJson() => {
    'uuid': uuid,
    'name': name,
    ...pose.toJson(),
    'address': ?address,
    if (otherAddresses.isNotEmpty) 'otherAddresses': {for (final entry in otherAddresses.entries) '${entry.key}': entry.value},
    if (patchMember case final member?) 'patchMember': vizMemberJson(member),
    'fixtureNumber': ?fixtureNumber,
    'fixtureNumberNumeric': ?fixtureNumberNumeric,
    'gdtfSpec': ?gdtfSpec,
    'gdtfMode': ?gdtfMode,
  };

  static Map<int, int> _readOtherAddresses(Json json) => {
    for (final key in json.keys)
      if (int.tryParse(key) case final id? when id > 0 && id <= 0xffffffff) id: _whole(json, key, min: 1, max: 0xffffffff),
  };
}

/// The independently saved venue, including its room, rig placements and views.
class VizVenue {
  const VizVenue(
    this.id,
    this.name,
    this.revision,
    this.room,
    this.structures,
    this.rigs,
    this.focusPoints,
    this.cameras, {
    this.objects = const [],
    this.mvrFixtures = const [],
    this.floorPlan,
    this.tiers = const [],
  });

  factory VizVenue.fromJson(Json j) {
    _whole(j, 'schemaVersion', min: 1, max: 1);
    final rawTiers = j.containsKey('tiers') ? _list(j, 'tiers', VizPackageTier.fromJson) : const <VizPackageTier>[];
    if (rawTiers.length > 12) throw const FormatException('A venue can have at most 12 package tiers.');
    final seenTiers = <String>{};
    for (final t in rawTiers) {
      if (!seenTiers.add(t.id)) throw FormatException('Duplicate package tier ID ${t.id}.');
    }
    return VizVenue(
      _name(j, 'id'),
      _name(j, 'name'),
      _whole(j, 'revision'),
      VizRoom.fromJson(j.obj('room')),
      _list(j, 'structures', VizStructure.fromJson),
      _list(j, 'rigs', VizRig.fromJson),
      _list(j, 'focusPoints', VizFocusPoint.fromJson),
      _list(j, 'cameras', VizCamera.fromJson),
      objects: j.containsKey('objects') ? _list(j, 'objects', VizObject.fromJson) : const [],
      mvrFixtures: j.containsKey('mvrFixtures') ? _list(j, 'mvrFixtures', VizMvrFixture.fromJson) : const [],
      floorPlan: j.objOrNull('floorPlan') == null ? null : VizFloorPlan.fromJson(j.obj('floorPlan')),
      tiers: rawTiers,
    );
  }

  final String id, name;
  final int revision;
  final VizRoom room;
  final List<VizStructure> structures;
  final List<VizRig> rigs;
  final List<VizFocusPoint> focusPoints;
  final List<VizCamera> cameras;
  final List<VizObject> objects;
  final List<VizMvrFixture> mvrFixtures;
  final VizFloorPlan? floorPlan;
  final List<VizPackageTier> tiers;

  /// Effective ordered package tiers (defaults to Base, Gold, Platinum).
  List<VizPackageTier> get effectiveTiers => tiers.isEmpty ? vizDefaultTiers : tiers;

  /// A copy with the revision assigned by the laptop.
  VizVenue atRevision(int value) =>
      VizVenue(id, name, value, room, structures, rigs, focusPoints, cameras, objects: objects, mvrFixtures: mvrFixtures, floorPlan: floorPlan, tiers: tiers);

  Json toJson() => {
    'schemaVersion': 1,
    'id': id,
    'name': name,
    'revision': revision,
    'room': room.toJson(),
    'structures': [for (final s in structures) s.toJson()],
    'rigs': [for (final r in rigs) r.toJson()],
    'focusPoints': [for (final f in focusPoints) f.toJson()],
    'cameras': [for (final c in cameras) c.toJson()],
    if (objects.isNotEmpty) 'objects': [for (final object in objects) object.toJson()],
    if (mvrFixtures.isNotEmpty) 'mvrFixtures': [for (final fixture in mvrFixtures) fixture.toJson()],
    if (floorPlan != null) 'floorPlan': floorPlan!.toJson(),
    if (tiers.isNotEmpty) 'tiers': [for (final tier in tiers) tier.toJson()],
  };
}

/// Where the visualiser reads DMX. Auto prefers the running SX Player.
enum VizInputMode { player, artnet, sacn, auto }

/// Protocol universes in patch order. The first maps to patch universe 1.
class VizInputSettings {
  const VizInputSettings({this.mode = VizInputMode.player, this.artnetUniverses = const [0], this.sacnUniverses = const [1], this.merge = false});

  factory VizInputSettings.fromJson(Json json) {
    final mode = VizInputMode.values.asNameMap()[json.str('mode')];
    if (mode == null) throw const FormatException('Choose a visualiser input.');
    List<int> universes(String key, int first, int last) {
      final raw = json[key];
      if (raw is! List<Object?> || raw.isEmpty || raw.length > 16 || raw.any((n) => n is! int || n < first || n > last)) {
        throw FormatException('Enter 1 to 16 universes between $first and $last.');
      }
      final values = raw.cast<int>();
      if (values.toSet().length != values.length) throw const FormatException('Each input universe must be different.');
      return List.unmodifiable(values);
    }

    return VizInputSettings(
      mode: mode,
      artnetUniverses: universes('artnetUniverses', 0, 32767),
      sacnUniverses: universes('sacnUniverses', 1, 63999),
      merge: json.boolean('merge'),
    );
  }

  final VizInputMode mode;
  final List<int> artnetUniverses, sacnUniverses;
  final bool merge;

  Json toJson() => {'mode': mode.name, 'artnetUniverses': artnetUniverses, 'sacnUniverses': sacnUniverses, 'merge': merge};
}

/// Current Blind Preview state reported by `/api/viz/blind`.
class VizBlindState {
  const VizBlindState({this.active = false, this.kind = '', this.label = '', this.runnerActive = false});

  factory VizBlindState.fromJson(Json json) =>
      VizBlindState(active: json.boolean('active'), kind: json.str('kind'), label: json.str('label'), runnerActive: json.boolean('runnerActive'));

  final bool active;
  final String kind;
  final String label;
  final bool runnerActive;

  Json toJson() => {'active': active, if (kind.isNotEmpty) 'kind': kind, if (label.isNotEmpty) 'label': label, 'runnerActive': runnerActive};
}

/// The shared SX client calls for the visualiser.
extension VizClient on SxClient {
  Future<VizInputSettings> vizInput() => get('/api/viz/input', (j) => VizInputSettings.fromJson(j.obj('settings')));
  Future<VizInputSettings> saveVizInput(VizInputSettings settings) =>
      post('/api/viz/input/save', {'settings': settings.toJson()}, (j) => VizInputSettings.fromJson(j.obj('settings')));
  Future<VizBlindState> vizBlind() => get('/api/viz/blind', (j) => VizBlindState.fromJson(j.obj('blind')));
  Future<VizBlindState> setVizBlind(Json body) => post('/api/viz/blind/set', body, (j) => VizBlindState.fromJson(j.obj('blind')));
  Future<VizBlindState> clearVizBlind() => post('/api/viz/blind/clear', const {}, (j) => VizBlindState.fromJson(j.obj('blind')));
  Future<Json> vizVenues() => get('/api/viz/venues', (j) => j);
  Future<Json> vizVenue(String id) => get('/api/viz/venue', (j) => j, query: {'id': id});
  Future<Json> vizScene({String? venueId, String? rigId}) => get('/api/viz/scene', (j) => j, query: {'venueId': ?venueId, 'rigId': ?rigId});
  Future<Json> saveVizVenue(VizVenue venue, int expectedRevision) =>
      post('/api/viz/venue/save', {'venue': venue.toJson(), 'expectedRevision': expectedRevision}, (j) => j);
  Future<Json> deleteVizVenue(String id, int expectedRevision) => post('/api/viz/venue/delete', {'id': id, 'expectedRevision': expectedRevision}, (j) => j);
  Future<Json> vizTicket({String? venueId, String? rigId}) =>
      post('/api/viz/stream/ticket', {'version': 1, 'source': 'player', 'venueId': ?venueId, 'rigId': ?rigId}, (j) => j);

  /// The models available to add in Setup.
  Future<List<VizModelFile>> vizModels() => get('/api/viz/models', (j) => j.list('models', VizModelFile.fromJson));

  /// Copies a portable, self-contained model into the laptop's model library.
  Future<VizModelFile> importVizModel(String name, List<int> bytes) =>
      post('/api/viz/models/import', {'name': name, 'data': base64Encode(bytes)}, (j) => VizModelFile.fromJson(j.obj('model')));

  /// Copies a PNG, JPG, or WebP floor plan image into the venue floor-plan library.
  Future<VizFloorPlanFile> importVizFloorPlan(String name, List<int> bytes) =>
      post('/api/viz/floorplan/import', {'name': name, 'data': base64Encode(bytes)}, (j) => VizFloorPlanFile.fromJson(j.obj('floorPlan')));
}

/// Authenticated calls for shared fixture selection and the aim programmer.
extension VizAimClient on SxClient {
  Future<Json> vizSelection() => get('/api/viz/selection', (j) => j);
  Future<Json> setVizSelection(List<VizMemberId> fixtures) => post('/api/viz/selection/set', {'fixtures': fixtures.map(vizMemberJson).toList()}, (j) => j);
  Future<Json> vizAim({required String venueId, String? rigId, required VizVec target, List<VizMemberId>? fixtures, bool commit = false}) => post(
    '/api/viz/aim',
    {'version': 1, 'venueId': venueId, 'rigId': ?rigId, 'target': vizVectorJson(target), 'fixtures': ?fixtures?.map(vizMemberJson).toList(), 'commit': commit},
    (j) => j,
  );
  Future<Json> releaseVizAim() => post('/api/viz/aim/release', {}, (j) => j);
}
