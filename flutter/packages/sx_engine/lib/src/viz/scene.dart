import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../library/ofl_library.dart';
import '../player/player_files.dart';
import '../show/movers.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../tools/fixture_list.dart';
import '../tools/rig.dart';
import 'frame.dart';
import 'gdtf.dart';
import 'profile.dart';
import 'venue_store.dart';

/// A visual patch slot. Quantity members all point to the same row address.
class VizSlot {
  const VizSlot(this.id, this.row, this.profile, this.visible);

  final VizMemberId id;
  final FixtureRow row;
  final VizProfile profile;
  final bool visible;

  String get modelId => row.model.isEmpty ? 'unknown' : row.model.toLowerCase();
}

/// Profile-bound patch and stable slot order. There is no dependency on SX 3D.
class VizPatch {
  VizPatch._(this.binding, this.revision, this.addresses, this.slots, this.diagnostics);

  /// Loads just the patch and the fixture definition channels used by it.
  factory VizPatch.read(ShowEnv env, {OflLibrary? library, VizGdtfStore? gdtf, Set<String> parkedIds = const {}}) {
    final diagnostics = <String>[], slots = <VizSlot>[];
    final ini = env.file('fixtures.ini');
    if (!ini.existsSync()) return VizPatch.empty('No fixture patch was found.');
    final addresses = readPlayerPatch(ini.path);
    final rows = readFixturePatch(env);
    final profiles = <String, VizProfile>{}, profileTexts = <String, String>{};
    final profileDir = Directory(env.path('fixtures'));
    final available = profileDir.existsSync()
        ? {for (final f in profileDir.listSync(followLinks: false).whereType<File>()) p.basename(f.path).toLowerCase(): f.path}
        : const <String, String>{};
    final hungValue = readRigStateFile(env.file('rig_state.json'))?['hung'] ?? readRigStateFile(env.file('rig_test.json'))?['hung'];
    final hung = switch (hungValue) {
      List<Object?> values when values.isNotEmpty => {for (final value in values) '$value'},
      String value when value.isNotEmpty => {value},
      int value => {'$value'},
      _ => null,
    };
    final seen = <String>{};
    for (final row in rows) {
      if (row.id.isEmpty || !seen.add(row.id)) {
        diagnostics.add('Skipped a fixture with a missing or duplicate ID.');
        continue;
      }
      final key = row.model.toLowerCase();
      final profile = profiles.putIfAbsent(key, () {
        final file = available['$key.txt'];
        final text = profileTexts[key] = file == null ? '' : readText(file);
        if (text.isEmpty) diagnostics.add('No channel profile for ${row.model.isEmpty ? row.name : row.model}.');
        return VizProfile.parse(
          row.model.isEmpty ? row.name : row.model,
          const LineSplitter().convert(text),
          physical: library == null ? null : _physical(library, row.model),
          gdtf: gdtf?.read(key)?.fixture,
        );
      });
      final managedMover = key == model140.toLowerCase() || key == model251.toLowerCase();
      final visible = (hung == null || !managedMover || hung.contains(row.id)) && !parkedIds.contains(row.id);
      final remaining = vizMaxFixtures - slots.length;
      final requested = math.max(1, row.quantity);
      for (var member = 0; member < math.min(remaining, requested); member++) {
        slots.add(VizSlot((fixtureId: row.id, member: member), row, profile, visible));
      }
      if (requested > remaining) {
        diagnostics.add('Only the first $vizMaxFixtures fixture members fit the stream.');
        break;
      }
    }
    final identities = [for (final row in rows) (row.id, row.model.toLowerCase(), row.quantity)];
    identities.sort((a, b) => a.$1.compareTo(b.$1));
    final binding = _hash([
      for (final (id, model, quantity) in identities) [id, model, quantity],
    ]);
    final fingerprint = _hash([
      addresses,
      profileTexts,
      [for (final MapEntry(:key, :value) in profiles.entries) value.modelJson(key)],
      (hung?.toList() ?? [])..sort(),
      parkedIds.toList()..sort(),
      for (final row in rows) [row.id, row.name, row.groups, row.address, row.quantity],
    ]);
    return VizPatch._(binding, int.parse(fingerprint.substring(0, 8), radix: 16), addresses, slots, diagnostics);
  }

  /// An empty scene can still be used to measure and save a venue.
  factory VizPatch.empty(String message) => VizPatch._('empty', 0, const {}, const [], [message]);

  final String binding;
  final int revision;
  final Map<String, int> addresses;
  final List<VizSlot> slots;
  final List<String> diagnostics;

  static String _hash(Object value) => sha256.convert(utf8.encode(jsonEncode(value))).toString();

  static OflFixture? _physical(OflLibrary library, String model) {
    String normalize(String value) => value.toLowerCase().replaceAll(RegExp(r'[^a-z0-9]+'), '');
    final name = normalize(model.replaceFirst(RegExp(r'\s*\([^()]*\)\s*$'), ''));
    if (name.isEmpty) return null;
    final matches = library.entries.where((e) => name == normalize(e.name) || name == normalize('${e.maker} ${e.name}')).take(2).toList();
    if (matches.length != 1) return null;
    try {
      final fixture = library.fixture(matches.single.key);
      if (fixture == null) return null;
      return fixture;
    } on FormatException {
      return null;
    }
  }

  /// Compares with the immutable patch snapshot of the running player.
  bool matches(Map<String, int> activePatch) =>
      activePatch.length == addresses.length && addresses.entries.every((entry) => activePatch[entry.key] == entry.value);
}

/// The v1 scene and the decoder mapping used to build it.
class VizScene {
  VizScene(this.patch, this.venue, this.rig, this.generation, {this.pixelLayouts = const {}})
    : _clocks = List.generate(patch.slots.length, (_) => VizShutterClock());

  static const _sampleRoom = VizRoom(18.288, 24.384, 4.57, 12.2, 16);
  static final _sampleStructures = [
    VizStructure('left-truss', 'Left truss', VizStructureKind.truss, null, VizPose((x: -8.544, y: 3.75, z: 0), vizIdentity.rotation), (
      x: .3,
      y: .3,
      z: 14,
    ), []),
    VizStructure('right-truss', 'Right truss', VizStructureKind.truss, null, VizPose((x: 8.544, y: 3.75, z: 0), vizIdentity.rotation), (
      x: .3,
      y: .3,
      z: 14,
    ), []),
    VizStructure('stage', 'Stage', VizStructureKind.stage, null, VizPose((x: 0, y: 0, z: 9.9), vizIdentity.rotation), (x: 5.4, y: .36, z: 2.6), []),
    VizStructure('booth', 'DJ booth', VizStructureKind.booth, null, VizPose((x: 0, y: .36, z: 10.15), vizIdentity.rotation), (x: 2.4, y: 1.05, z: .78), []),
  ];
  static const _sampleCameras = [
    VizCamera('foh', 'Front of house', (x: 0, y: 3, z: -10), (x: 0, y: 1.8, z: 2), false, 48, 19),
    VizCamera('booth', 'DJ booth', (x: 0, y: 1.7, z: 8), (x: 0, y: 1.3, z: 0), false, 52, 19),
    VizCamera('floor', 'Dance floor', (x: 0, y: 1.65, z: -2), (x: 0, y: 2, z: 5), false, 56, 19),
    VizCamera('overhead', 'Overhead', (x: 0, y: 10, z: .01), (x: 0, y: 0, z: 0), true, 45, 26),
  ];

  final VizPatch patch;
  final VizVenue? venue;
  final VizRig? rig;
  final int generation;
  final Map<String, PixelFixtureLayout> pixelLayouts;
  final List<VizShutterClock> _clocks;

  /// A static sample-room look for viewers when the SX Player is stopped.
  /// These synthesized states never become player or DMX input.
  late final List<FixtureState>? sampleLighting = _sampleLighting();

  List<FixtureState>? _sampleLighting() {
    if (venue != null) return null;
    var movers = 0, uplights = 0;
    final states = <FixtureState>[];
    for (final slot in patch.slots) {
      final profile = slot.profile;
      const flags = VizFlags.valid | VizFlags.approximate;
      if (slot.visible && profile.category == 'moving_head' && movers < 10) {
        final pair = movers++ ~/ 2;
        states.add(
          FixtureState(
            flags: flags,
            panDeg: (pair - 2) * (movers.isOdd ? 7.0 : -7.0),
            tiltDeg: math.min(profile.tiltRange * .5, 63),
            dimmer: .65,
            beamDeg: 8.0.clamp(math.min(profile.minBeam, profile.maxBeam), profile.maxBeam),
            mix: profile.mixer == 'cmy' ? const [0, 0, 0, 0, 0, 0] : const [.45, .62, 1, 0, 0, 0],
          ),
        );
      } else if (slot.visible && profile.category == 'uplight' && profile.channels.isNotEmpty && uplights < 4) {
        uplights++;
        states.add(FixtureState(flags: flags, dimmer: .35, beamDeg: profile.maxBeam, mix: const [.36, .12, 1, 0, 0, 0]));
      } else {
        states.add(FixtureState(flags: flags | (slot.visible ? 0 : VizFlags.hidden)));
      }
    }
    return movers == 0 && uplights == 0 ? null : states;
  }

  Map<VizMemberId, VizPose> _approximate(VizRoom room) {
    final floor = <VizSlot>[], overhead = <VizSlot>[];
    for (final slot in patch.slots) {
      (slot.profile.category == 'uplight' ? floor : overhead).add(slot);
    }
    final poses = <VizMemberId, VizPose>{};
    void placeRows(List<VizSlot> fixtures, double x, double y, double halfLength, {required bool onFloor}) {
      const halfTurn = (x: 1.0, y: 0.0, z: 0.0, w: 0.0);
      const yaw = .7071067811865476;
      for (final (index, slot) in fixtures.indexed) {
        final left = index.isEven;
        final count = (fixtures.length + (left ? 1 : 0)) ~/ 2;
        final fraction = count == 1 ? .5 : (index ~/ 2) / (count - 1);
        poses[slot.id] = VizPose((x: left ? -x : x, y: y, z: halfLength * (2 * fraction - 1)), onFloor ? halfTurn : (x: 0, y: left ? yaw : -yaw, z: 0, w: yaw));
      }
    }

    final truss = _sampleStructures.first;
    final sample = venue == null;
    final x = sample ? truss.pose.position.x.abs() : room.width * .43;
    final trim = sample ? truss.pose.position.y - truss.size.y * .5 : math.min(3.6, room.height * .77);
    final halfRow = sample ? truss.size.z * .5 - .4 : room.length * .27;
    placeRows(overhead, x, trim, halfRow, onFloor: false);
    placeRows(floor, room.width * .46, 0, room.length * .38, onFloor: true);
    return poses;
  }

  static List<String> _groups(String text) {
    final value = text.trim();
    if (value.isEmpty) return const [];
    // ShowXpress stores compact group letters, e.g. "ad". Preserve names
    // when an imported patch instead uses a list of named groups.
    return RegExp(r'^[a-z]+$').hasMatch(value)
        ? value.split('')
        : value.split(RegExp(r'[,;\r\n]+')).map((name) => name.trim()).where((name) => name.isNotEmpty).toList();
  }

  /// The complete metadata packet with world poses and ordered fixtures.
  Json toJson() {
    final venue = this.venue, rig = this.rig;
    final room = venue?.room ?? _sampleRoom;
    final approximate = _approximate(room);
    final geometry = venue == null ? null : VizVenueGeometry(venue);
    final models = <String, Json>{}, fixtures = <Json>[];
    final bound = rig == null || rig.patchBinding == patch.binding;
    for (final slot in patch.slots) {
      final id = slot.modelId;
      models.putIfAbsent(id, () => slot.profile.modelJson(id));
      final placement = rig?.placements[slot.id];
      final pose = placement != null && geometry != null ? geometry.placementPose(placement) : approximate[slot.id]!;
      final pxLayout = slot.profile.pixelCellCount >= 2 ? pixelLayouts[slot.id.fixtureId] : null;
      fixtures.add({
        'fixtureId': slot.id.fixtureId,
        'member': slot.id.member,
        'name': slot.row.name.isEmpty ? slot.profile.name : slot.row.name,
        'modelId': id,
        'address': patch.addresses[slot.id.fixtureId] ?? 0,
        'groups': _groups(slot.row.groups),
        'placement': placement == null ? 'approximate' : (bound ? 'placed' : 'needsReview'),
        'visible': slot.visible,
        if (placement?.tier case final tier? when tier.isNotEmpty) 'tier': tier,
        if (pxLayout != null) 'pixelShape': pxLayout.shape,
        if (pxLayout != null && pxLayout.cols > 0) 'pixelCols': pxLayout.cols,
        if (pxLayout != null && pxLayout.rows > 0) 'pixelRows': pxLayout.rows,
        if (pxLayout != null && pxLayout.serpentine) 'pixelSerpentine': true,
        if (pxLayout != null && pxLayout.reverse) 'pixelReverse': true,
        ...pose.toJson(),
      });
    }
    final hasAnyTierTag =
        venue != null &&
        (venue.tiers.isNotEmpty ||
            venue.structures.any((s) => s.tier != null && s.tier!.isNotEmpty) ||
            venue.objects.any((o) => o.tier != null && o.tier!.isNotEmpty) ||
            (rig?.placements.values.any((p) => p.tier != null && p.tier!.isNotEmpty) ?? false));
    return {
      'type': 'scene',
      'version': vizProtocolVersion,
      'generation': generation,
      'patchRevision': patch.revision,
      'sceneRevision': venue?.revision ?? 0,
      'scene': {
        'venueId': venue?.id,
        'rigId': rig?.id,
        'name': venue?.name ?? 'Sample room',
        'room': room.toJson(),
        'structures': geometry == null
            ? [for (final structure in _sampleStructures) structure.worldJson(structure.pose)]
            : [for (final structure in venue!.structures) structure.worldJson(geometry.structurePose(structure.id))],
        'fixtures': fixtures,
        'models': models.values.toList(),
        'focusPoints': [for (final point in venue?.focusPoints ?? const <VizFocusPoint>[]) point.toJson()],
        'cameras': [for (final camera in venue?.cameras ?? _sampleCameras) camera.toJson()],
        if (venue case final v? when v.objects.isNotEmpty) 'objects': [for (final object in v.objects) object.toJson()],
        if (venue?.floorPlan case final floorPlan?) 'floorPlan': floorPlan.sceneJson(),
        if (hasAnyTierTag) 'tiers': [for (final tier in venue.effectiveTiers) tier.toJson()],
        'patchBinding': patch.binding,
        'diagnostics': [
          ...patch.diagnostics,
          if (venue == null) 'Sample room and approximate fixture positions.',
          if (!bound) 'This rig was saved with a different patch. Review its fixture positions.',
        ],
      },
    };
  }

  /// Interprets each patch row once. Multiple bodies share the same row state.
  List<FixtureState> decode(Uint8List bytes, double clockMs, {int universeMask = 0xffff}) {
    final rows = <String, FixtureState>{};
    FixtureState decodeSlot(int index, VizSlot slot) {
      final address = patch.addresses[slot.id.fixtureId] ?? 0;
      final available = address > 0 && address <= bytes.length && universeMask & (1 << ((address - 1) ~/ 512)) != 0;
      return slot.profile.decode(bytes, available ? address : 0, slot.visible, _clocks[index], clockMs);
    }

    return [for (final (i, slot) in patch.slots.indexed) rows.putIfAbsent(slot.id.fixtureId, () => decodeSlot(i, slot))];
  }
}
