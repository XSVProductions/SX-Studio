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
  factory VizPatch.read(ShowEnv env, {OflLibrary? library}) {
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
        );
      });
      final managedMover = key == model140.toLowerCase() || key == model251.toLowerCase();
      final visible = hung == null || !managedMover || hung.contains(row.id);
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
      return fixture.sizeMm != null || fixture.beamAngle != null || fixture.panAngle != null || fixture.tiltAngle != null || fixture.lumens != null
          ? fixture
          : null;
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
  VizScene(this.patch, this.venue, this.rig, this.generation) : _clocks = List.generate(patch.slots.length, (_) => VizShutterClock());

  static const _sampleRoom = VizRoom(18, 24, 4.5, 8, 8);
  static const _sampleFront = VizStructure(
    'front-truss',
    'Front truss',
    VizStructureKind.truss,
    null,
    VizPose((x: 0, y: 3.5, z: 4), (x: 0, y: 0, z: 0, w: 1)),
    (x: 10, y: .3, z: .3),
    [],
  );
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
  final List<VizShutterClock> _clocks;

  VizPose _approximate(VizRoom room, VizSlot slot, int index) {
    final halfSpan = math.min(5.0, room.width * .42);
    final count = math.min(12, patch.slots.length);
    final x = count <= 1 ? 0.0 : -halfSpan + 2 * halfSpan * (index % count) / (count - 1);
    final depth = math.min(4.0, room.length * .27);
    final rows = (patch.slots.length / count).ceil();
    final z = rows == 1 ? depth : depth * (1 - 2 * (index ~/ count) / (rows - 1));
    final floor = slot.profile.category == 'uplight';
    final y = floor ? .13 : math.min(3.38, room.height * .77);
    return VizPose((x: x, y: y, z: z), floor ? (x: 1, y: 0, z: 0, w: 0) : vizIdentity.rotation);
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
    final geometry = venue == null ? null : VizVenueGeometry(venue);
    final models = <String, Json>{}, fixtures = <Json>[];
    final bound = rig == null || rig.patchBinding == patch.binding;
    for (final (i, slot) in patch.slots.indexed) {
      final id = slot.modelId;
      models.putIfAbsent(id, () => slot.profile.modelJson(id));
      final placement = rig?.placements[slot.id];
      final pose = placement != null && geometry != null ? geometry.placementPose(placement) : _approximate(room, slot, i);
      fixtures.add({
        'fixtureId': slot.id.fixtureId,
        'member': slot.id.member,
        'name': slot.row.name.isEmpty ? slot.profile.name : slot.row.name,
        'modelId': id,
        'address': patch.addresses[slot.id.fixtureId] ?? 0,
        'groups': _groups(slot.row.groups),
        'placement': placement == null ? 'approximate' : (bound ? 'placed' : 'needsReview'),
        'visible': slot.visible,
        ...pose.toJson(),
      });
    }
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
            ? [_sampleFront.worldJson(_sampleFront.pose)]
            : [for (final structure in venue!.structures) structure.worldJson(geometry.structurePose(structure.id))],
        'fixtures': fixtures,
        'models': models.values.toList(),
        'focusPoints': [for (final point in venue?.focusPoints ?? const <VizFocusPoint>[]) point.toJson()],
        'cameras': [for (final camera in venue?.cameras ?? _sampleCameras) camera.toJson()],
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
  List<FixtureState> decode(Uint8List bytes, double clockMs) {
    final rows = <String, FixtureState>{};
    return [
      for (final (i, slot) in patch.slots.indexed)
        rows.putIfAbsent(slot.id.fixtureId, () => slot.profile.decode(bytes, patch.addresses[slot.id.fixtureId] ?? 0, slot.visible, _clocks[i], clockMs)),
    ];
  }
}
