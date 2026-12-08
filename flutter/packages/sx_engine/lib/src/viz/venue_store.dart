import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../show/text_files.dart';

/// Signals that a different editor saved or removed the venue first.
class VizRevisionConflict implements Exception {
  const VizRevisionConflict(this.revision);

  final int revision;
}

/// Validates geometry references and resolves local chains to world coordinates.
class VizVenueGeometry {
  VizVenueGeometry(VizVenue venue) {
    final structures = _indexed(venue.structures, (s) => s.id);
    final visiting = <String>{};

    VizPose resolve(String id) {
      if (_poses[id] case final pose?) return pose;
      if (visiting.length >= 128) throw const FormatException('Structures are nested too deeply.');
      if (!visiting.add(id)) throw const FormatException('Structures form a parent cycle.');
      final structure = structures[id];
      if (structure == null) throw FormatException('Missing parent structure $id.');
      final parent = structure.parentId;
      final pose = parent == null ? structure.pose : resolve(parent).compose(structure.pose);
      visiting.remove(id);
      return _poses[id] = pose;
    }

    for (final structure in venue.structures) {
      final pose = resolve(structure.id);
      for (final mount in _indexed(structure.mounts, (m) => m.id).values) {
        _mounts[(structure.id, mount.id)] = (pose: pose.compose(mount.pose), length: mount.length);
      }
    }
    _indexed(venue.rigs, (r) => r.id);
    _indexed(venue.focusPoints, (f) => f.id);
    _indexed(venue.cameras, (c) => c.id);
    _indexed(venue.objects, (object) => object.id);
    _indexed(venue.mvrFixtures, (fixture) => fixture.uuid);
    final tierIds = {for (final tier in venue.effectiveTiers) tier.id};
    void checkTier(String? tier) {
      if (tier != null && tier.isNotEmpty && !tierIds.contains(tier)) {
        throw FormatException('Unknown package tier $tier.');
      }
    }

    for (final structure in venue.structures) {
      checkTier(structure.tier);
    }
    for (final object in venue.objects) {
      checkTier(object.tier);
    }
    for (final rig in venue.rigs) {
      for (final placement in rig.placements.values) {
        placementPose(placement);
        checkTier(placement.tier);
      }
    }
  }

  final _poses = <String, VizPose>{};
  final _mounts = <(String, String), ({VizPose pose, double length})>{};

  static Map<String, T> _indexed<T>(List<T> items, String Function(T) key) {
    final index = <String, T>{};
    for (final item in items) {
      final id = key(item);
      if (index.containsKey(id)) throw FormatException('Duplicate venue ID $id.');
      index[id] = item;
    }
    return index;
  }

  /// The pose of the structure in room coordinates.
  VizPose structurePose(String id) => _poses[id]!;

  /// A fixture pose, including mounting offset and optional calibration.
  VizPose placementPose(VizPlacement placement) {
    var pose = placement.pose;
    if (placement.attachment case final attachment?) {
      final mount = _mounts[(attachment.structureId, attachment.mountId)];
      if (mount == null) throw const FormatException('A fixture mount no longer exists.');
      if (!attachment.distance.isFinite || attachment.distance < 0 || attachment.distance > mount.length) {
        throw const FormatException('A fixture distance is outside its mount.');
      }
      final offset = VizPose((x: attachment.distance, y: 0, z: 0), vizIdentity.rotation);
      pose = mount.pose.compose(offset).compose(pose);
    }
    if (placement.calibration case final calibration?) pose = pose.compose(calibration);
    return pose;
  }
}

/// Saves SX-owned venues separately from every live show and every DMX source.
class VizVenueStore {
  VizVenueStore(String settingsFolder) : _directory = Directory(p.join(settingsFolder, 'viz', 'venues'));

  static final _uuid = RegExp(r'^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$');
  final Directory _directory;
  int _generation = 0;

  /// Increments after each successful document mutation.
  int get generation => _generation;

  File _file(String id) {
    if (!_uuid.hasMatch(id)) throw const FormatException('A venue ID must be a lowercase UUID.');
    return File(p.join(_directory.path, '$id.json'));
  }

  /// Reads a venue, or null when nothing has been saved under that ID.
  VizVenue? read(String id) {
    final file = _file(id);
    if (FileSystemEntity.typeSync(file.path, followLinks: false) == FileSystemEntityType.notFound) return null;
    if (FileSystemEntity.typeSync(file.path, followLinks: false) != FileSystemEntityType.file) {
      throw const FormatException('The venue path is not a regular file.');
    }
    final j = jsonDecode(readText(file.path));
    if (j is! Map<String, Object?>) throw const FormatException('Venue data must be an object.');
    final venue = VizVenue.fromJson(j);
    if (venue.id != id) throw const FormatException('The venue ID does not match the filename.');
    return venue;
  }

  /// Lists readable venues and reports broken documents without hiding the rest.
  Json list() {
    final venues = <VizVenue>[], diagnostics = <String>[];
    if (_directory.existsSync()) {
      for (final entry in _directory.listSync(followLinks: false).whereType<File>()) {
        if (p.extension(entry.path) != '.json') continue;
        final id = p.basenameWithoutExtension(entry.path);
        try {
          final venue = read(id);
          if (venue != null) venues.add(venue);
        } on Exception {
          diagnostics.add('Could not read venue $id.');
        }
      }
    }
    venues.sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
    return {
      'ok': true,
      'venues': [
        for (final v in venues)
          {
            'id': v.id,
            'name': v.name,
            'revision': v.revision,
            'rigs': [
              for (final r in v.rigs) {'id': r.id, 'name': r.name, 'patchBinding': r.patchBinding},
            ],
          },
      ],
      'diagnostics': diagnostics,
    };
  }

  /// Replaces one document after a revision and geometry check. A caller can
  /// write it with the show layout in the same rollback journal.
  VizVenue save(VizVenue venue, int expectedRevision, {void Function(String path, String text)? write}) {
    final file = _file(venue.id);
    final revision = read(venue.id)?.revision ?? 0;
    if (expectedRevision != revision) throw VizRevisionConflict(revision);
    VizVenueGeometry(venue);
    final saved = venue.atRevision(revision + 1);
    _directory.createSync(recursive: true);
    final text = '${jsonEncode(saved)}\n';
    if (write == null) {
      writeTextSafely(file.path, text, bom: false);
    } else {
      write(file.path, text);
    }
    _generation++;
    return saved;
  }

  /// Moves a document into a recoverable trash folder.
  void delete(String id, int expectedRevision) {
    final current = read(id);
    final revision = current?.revision ?? 0;
    if (expectedRevision != revision) throw VizRevisionConflict(revision);
    if (current == null) throw ToolError('Venue not found.');
    final root = Directory(p.join(_directory.path, 'trash'))..createSync();
    final removed = root.createTempSync('$id-');
    _file(id).renameSync(p.join(removed.path, '$id.json'));
    _generation++;
  }
}
