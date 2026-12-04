import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/file_edits.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../tools/rig.dart';
import '../tools/rig_layout.dart';
import '../tools/rig_scope.dart';
import 'exchange_archive.dart';
import 'scene.dart';
import 'venue_store.dart';

typedef _Layout = ({VizVenue venue, VizRig rig});
const _foot = .3048;

/// One venue rig per show supplies the room grid and the legacy ShowXpress
/// layout. The link is stored in SX Studio settings.
class VizRigLayout {
  VizRigLayout(this.venues, this.settings, this.patch, {this.documentIdentity});

  final VizVenueStore venues;
  final String Function(ShowEnv)? documentIdentity;
  final String settings;
  final VizPatch Function() patch;

  /// Runs the combined rig plan against a temporary copy before writing any
  /// ShowXpress file. The linked venue, if changed, joins the same commit.
  String applyTogether(
    ShowEnv env,
    String Function(ShowEnv show, VizRigLayout layout) plan, {
    bool preview = false,
    void Function(List<FileEdit>)? review,
    List<FileEdit> extra = const [],
  }) {
    if (!preview) env.requireSxClosed();
    final temp = Directory.systemTemp.createTempSync('sx_rig_save_');
    try {
      final stage = Directory(p.join(temp.path, 'show'))..createSync();
      final draft = ShowEnv(stage.path, now: env.now);
      final draftSettings = p.join(temp.path, 'settings');
      final layout = VizRigLayout(VizVenueStore(draftSettings), draftSettings, () => VizPatch.read(draft));
      final before = <String, List<int>>{};
      for (final rel in _rigInputs(env)) {
        final bytes = env.file(rel).readAsBytesSync();
        before[rel] = bytes;
        final copy = draft.file(rel)..parent.createSync(recursive: true);
        copy.writeAsBytesSync(bytes);
      }
      final old = _connected(env);
      final linkBefore = fileBytes(_link(env).path);
      final String? venuePath;
      final List<int>? venueBefore;
      if (old != null) {
        venuePath = p.join(settings, 'viz', 'venues', '${old.venue.id}.json');
        venueBefore = fileBytes(venuePath);
        final copy = File(p.join(draftSettings, 'viz', 'venues', '${old.venue.id}.json'))..parent.createSync(recursive: true);
        copy.writeAsBytesSync(venueBefore!);
        final link = layout._link(draft)..parent.createSync(recursive: true);
        link.writeAsBytesSync(linkBefore!);
      } else {
        venuePath = null;
        venueBefore = null;
      }
      final out = plan(draft, layout);
      if (!preview) env.requireSxClosed();
      if (fileDigest(fileBytes(_link(env).path)) != fileDigest(linkBefore)) {
        throw ToolError("The linked venue changed while Tonight's Rig was being checked.");
      }
      final now = _rigInputs(env);
      if (now.length != before.length || now.any((rel) => !before.containsKey(rel) || fileDigest(fileBytes(env.path(rel))) != fileDigest(before[rel]))) {
        throw ToolError("The show changed while Tonight's Rig was being checked. Review it and try again.");
      }
      final files = [
        for (final rel in ({...before.keys, ..._rigInputs(draft)}.toList()..sort()))
          if (rel != 'fixtures.ini') FileEdit(env.path(rel), before[rel], fileBytes(draft.path(rel))),
      ];
      final newVenue = old == null ? null : layout.venues.read(old.venue.id);
      final venueEdit = newVenue != null && newVenue.revision != old!.venue.revision
          ? FileEdit(venuePath!, venueBefore, fileBytes(p.join(draftSettings, 'viz', 'venues', '${newVenue.id}.json')))
          : null;
      review?.call([...files, ?venueEdit, ...extra]);
      if (preview) return out;
      if (newVenue != null && venueEdit != null) {
        venues.save(
          newVenue,
          old!.venue.revision,
          write: (path, text) {
            applyFileEdits([...files, FileEdit(venueEdit.path, venueEdit.before, utf8.encode(text)), ...extra]);
          },
        );
      } else {
        applyFileEdits([...files, ...extra]);
      }
      return out;
    } finally {
      temp.deleteSync(recursive: true);
    }
  }

  File _link(ShowEnv env) {
    final key = sha256.convert(utf8.encode(documentIdentity?.call(env) ?? env.root));
    return File(p.join(settings, 'viz', 'rig-layout', '$key.json'));
  }

  _Layout? _connected(ShowEnv env) {
    final file = _link(env);
    if (!file.existsSync()) return null;
    final Object? body = jsonDecode(readText(file.path));
    return body is Json ? _find(body.str('venueId'), rigId: body.str('rigId')) : null;
  }

  _Layout? _find(String venueId, {String? rigId, String? binding}) {
    final venue = venues.read(venueId);
    if (venue == null) return null;
    final rig = venue.rigs.where((r) => (rigId == null || r.id == rigId) && (binding == null || r.patchBinding == binding)).firstOrNull;
    return rig == null ? null : (venue: venue, rig: rig);
  }

  /// Current connection and grid places. A GET does not migrate files.
  Json places(ShowEnv env) {
    final legacy = rigPlaces(env);
    final layout = _connected(env);
    if (layout == null) return {'ok': true, 'unlinked': true, 'heads': legacy.map((p) => p.toJson()).toList()};
    if (layout.rig.patchBinding != patch().binding) throw ToolError('Confirm the rig in 3D View after this patch change.');
    return _grid(layout, legacy);
  }

  /// The saved venue to reopen when starting the 3D tab.
  Json linked(ShowEnv env) {
    final layout = _connected(env);
    return {'ok': true, if (layout != null) 'venueId': layout.venue.id, if (layout != null) 'rigId': layout.rig.id};
  }

  /// Establishes the link, migrating legacy positions into unplaced heads
  /// only on first use. An existing measured placement always takes priority.
  Json connect(ShowEnv env, {String? venueId, String? rigId}) {
    final current = patch();
    final legacy = rigPlaces(env);
    final old = _connected(env);
    if (venueId == null && old != null) {
      if (old.rig.patchBinding != current.binding) throw ToolError('Confirm the rig in 3D View after this patch change.');
      return _grid(old, legacy);
    }
    if (old != null && old.venue.id == venueId && (rigId == null || old.rig.id == rigId) && old.rig.patchBinding == current.binding) {
      return _grid(old, legacy);
    }
    _Layout? layout;
    if (venueId != null) {
      layout = _find(venueId, rigId: rigId, binding: current.binding);
      if (layout == null) throw ToolError('Choose a saved venue rig that matches the current patch.');
    } else {
      final saved = venues.list().list('venues', (j) => j.str('id'));
      for (final id in saved) {
        layout = _find(id, binding: current.binding);
        if (layout != null) break;
      }
    }
    if (layout == null) {
      final rig = VizRig('main', 'Main', current.binding, const {});
      final venue = VizVenue(vizExchangeId(), 'Tonight\'s Rig', 0, const VizRoom(18.288, 24.384, 4.572, 10, 12), const [], [rig], const [], const []);
      layout = (venue: venue, rig: rig);
    }
    final file = _link(env);
    final writer = RigWrites();
    if (!file.existsSync()) {
      final patched = {for (final slot in current.slots) slot.id};
      final imported = Map<VizMemberId, VizPlacement>.of(layout.rig.placements);
      for (final head in legacy) {
        final key = (fixtureId: head.id, member: 0);
        if (head.x == null || head.y == null || !patched.contains(key)) continue;
        final feet = (x: (head.x! - 448) / 56, y: head.h, z: -10 + head.y! / roomDepth * 10);
        imported.putIfAbsent(key, () => VizPlacement(0, VizPose(_metres(feet), vizIdentity.rotation), null, null));
      }
      layout = _replaced(layout, imported);
      file.parent.createSync(recursive: true);
      final linkText = '${jsonEncode({'venueId': layout.venue.id, 'rigId': layout.rig.id})}\n';
      final saved = venues.save(
        layout.venue,
        layout.venue.revision,
        write: (path, text) {
          writer
            ..add(path, text, bom: false)
            ..add(file.path, linkText, bom: false)
            ..commit();
        },
      );
      layout = (venue: saved, rig: layout.rig);
    } else if (layout.venue.revision > 0) {
      writeTextSafely(file.path, '${jsonEncode({'venueId': layout.venue.id, 'rigId': layout.rig.id})}\n', bom: false);
    } else {
      throw ToolError('Choose a saved venue in 3D View to reconnect the room layout.');
    }
    return _grid(layout, legacy);
  }

  /// The connected rig to sync after a 3D venue edit, if it is still bound.
  String? rigToSync(ShowEnv env, VizVenue draft) {
    final layout = _connected(env);
    if (layout?.venue.id != draft.id) return null;
    final binding = patch().binding;
    final rig = draft.rigs.where((r) => r.id == layout!.rig.id && r.patchBinding == binding).firstOrNull;
    if (rig == null) return null;
    final heads = rigPlaces(env);
    final was = _positions(layout!, heads);
    final now = _positions((venue: draft, rig: rig), heads);
    for (var i = 0; i < now.length; i++) {
      if (now[i].positionFeet != was[i].positionFeet || now[i].x != was[i].x || now[i].y != was[i].y) return rig.id;
    }
    return null;
  }

  /// Save on the 3D side with the ShowXpress files in the same journal.
  VizVenue saveVenue(ShowEnv env, VizVenue venue, int revision, String rigId) {
    final rig = venue.rigs.firstWhere((r) => r.id == rigId);
    final moves = _positions((venue: venue, rig: rig), rigPlaces(env));
    return venues.save(
      venue,
      revision,
      write: (path, text) {
        final writer = RigWrites();
        _compat(env, _hung(env), moves, journal: writer, scope: RigSceneChoices(env, settings).scope);
        writer
          ..add(path, text, bom: false)
          ..commit();
      },
    );
  }

  /// Reapplies the latest venue after a queued 3D layout edit.
  ({String out, Set<String> scenes})? sync(ShowEnv env, {List<String>? hung, RigSceneScope? scope}) {
    final layout = _connected(env);
    if (layout == null) return null;
    if (layout.rig.patchBinding != patch().binding) throw ToolError('Confirm the rig in 3D View after this patch change.');
    return _compat(env, hung ?? _hung(env), _positions(layout, rigPlaces(env)), scope: scope ?? RigSceneChoices(env, settings).scope);
  }

  /// Stale grid edits are refused before Tonight's Rig writes other changes.
  void checkRevision(ShowEnv env, Json source) {
    final layout = _connected(env);
    if (layout == null || layout.venue.id != source['venueId'] || layout.rig.id != source['rigId'] || layout.venue.revision != source['revision']) {
      throw ToolError('The venue layout changed. Refresh Tonight\'s Rig and try again.');
    }
  }

  /// Moves heads against the saved venue rig, retaining legacy pixel requests.
  ({String out, Set<String> scenes})? move(ShowEnv env, List<String> hung, List<RigPlace> places, {RigSceneScope? scope}) {
    final layout = _connected(env);
    if (layout == null) return null;
    final currentPatch = patch();
    if (layout.rig.patchBinding != currentPatch.binding) throw ToolError('Confirm the rig in 3D View after this patch change.');
    final legacy = rigPlaces(env);
    final known = legacy.map((head) => head.id).toSet();
    final patched = currentPatch.slots.map((slot) => slot.id).toSet();
    final room = layout.venue.room;
    final geometry = VizVenueGeometry(layout.venue);
    final placements = Map<VizMemberId, VizPlacement>.of(layout.rig.placements);
    for (final head in places) {
      final key = (fixtureId: head.id, member: 0);
      if (!known.contains(head.id) || !patched.contains(key)) throw ToolError('This head is no longer in the venue patch.');
      final x = head.x;
      final y = head.y;
      final feet =
          head.positionFeet ??
          (x == null || y == null
              ? null
              : (
                  x: (x.clamp(0, roomWidth) / roomWidth - .5) * room.width / _foot,
                  y: head.h,
                  z: (y.clamp(0, roomDepth) / roomDepth - .5) * room.length / _foot,
                ));
      if (feet == null) throw ToolError('A moved head needs its position in feet.');
      final at = _metres(feet);
      if (at.x.abs() > room.width / 2 + 1e-8 || at.z.abs() > room.length / 2 + 1e-8 || at.y < 0 || at.y > room.height + 1e-8) {
        throw ToolError('Move heads to a position inside the venue.');
      }
      final old = placements[key];
      final oldWorld = old == null ? vizIdentity : geometry.placementPose(old);
      if (old?.attachment != null && (oldWorld.position.x - at.x).abs() < 1e-8 && (oldWorld.position.z - at.z).abs() < 1e-8) {
        final basis = geometry.placementPose(VizPlacement(0, vizIdentity, old!.attachment, null)).rotation;
        final inverted = VizPose(vizIdentity.position, (x: -basis.x, y: -basis.y, z: -basis.z, w: basis.w));
        final local = inverted.compose(VizPose((x: 0, y: at.y - oldWorld.position.y, z: 0), vizIdentity.rotation)).position;
        final from = old.pose.position;
        placements[key] = VizPlacement(
          0,
          VizPose((x: from.x + local.x, y: from.y + local.y, z: from.z + local.z), old.pose.rotation),
          old.attachment,
          old.calibration,
        );
      } else {
        placements[key] = VizPlacement(0, VizPose(at, oldWorld.rotation), null, null);
      }
    }
    final draft = _replaced(layout, placements);
    final moves = _positions(draft, legacy);
    late ({String out, Set<String> scenes}) result;
    venues.save(
      draft.venue,
      draft.venue.revision,
      write: (path, text) {
        final writer = RigWrites();
        result = _compat(env, hung, moves, journal: writer, scope: scope);
        writer
          ..add(path, text, bom: false)
          ..commit();
      },
    );
    return result;
  }
}

Set<String> _rigInputs(ShowEnv env) => {
  for (final rel in [
    'fixtures.ini',
    'Live/live.ini',
    'Editor/2DView/fixtures.ini',
    '3DView/fixtures.ini',
    'Editor/groups.ini',
    'rig_state.json',
    'rig_layout.json',
    'flip_state.json',
    'rig_test.json',
  ])
    if (env.file(rel).existsSync()) rel,
  for (final dir in ['fixtures', 'scenes', 'Editor/Generator/projects'])
    if (Directory(env.path(dir)).existsSync())
      for (final file in Directory(env.path(dir)).listSync(followLinks: false).whereType<File>())
        if (dir == 'fixtures' || const {'.scex', '.gpj'}.contains(p.extension(file.path).toLowerCase())) p.relative(file.path, from: env.root),
};

_Layout _replaced(_Layout layout, Map<VizMemberId, VizPlacement> places) {
  final v = layout.venue;
  final r = VizRig(layout.rig.id, layout.rig.name, layout.rig.patchBinding, places);
  return (
    venue: VizVenue(
      v.id,
      v.name,
      v.revision,
      v.room,
      v.structures,
      [for (final rig in v.rigs) rig.id == r.id ? r : rig],
      v.focusPoints,
      v.cameras,
      objects: v.objects,
      mvrFixtures: v.mvrFixtures,
    ),
    rig: r,
  );
}

List<String> _hung(ShowEnv env) => RigState.read(env).hung ?? rigPlaces(env).map((head) => head.id).toList();
VizVec _metres(VizVec feet) => (x: feet.x * _foot, y: feet.y * _foot, z: feet.z * _foot);

List<RigPlace> _positions(_Layout layout, List<RigPlace> legacy) {
  final room = layout.venue.room;
  final geometry = VizVenueGeometry(layout.venue);
  return [
    for (final old in legacy)
      if (layout.rig.placements[(fixtureId: old.id, member: 0)] case final placement?)
        () {
          final at = geometry.placementPose(placement).position;
          return RigPlace(
            id: old.id,
            label: old.label,
            x: ((at.x / room.width + .5) * roomWidth).round().clamp(0, roomWidth),
            y: ((at.z / room.length + .5) * roomDepth).round().clamp(0, roomDepth),
            h: at.y / _foot,
            hung: old.hung,
            positionFeet: (x: at.x / _foot, y: at.y / _foot, z: at.z / _foot),
          );
        }()
      else
        RigPlace(id: old.id, label: old.label, hung: old.hung, h: math.min(defaultHeight, room.height / _foot)),
  ];
}

Json _grid(_Layout layout, List<RigPlace> legacy) => {
  'ok': true,
  'layout': {
    'venueId': layout.venue.id,
    'venueName': layout.venue.name,
    'rigId': layout.rig.id,
    'revision': layout.venue.revision,
    'room': layout.venue.room.toJson(),
  },
  'heads': _positions(layout, legacy).map((p) => p.toJson()).toList(),
};

({String out, Set<String> scenes}) _compat(ShowEnv env, List<String> hung, List<RigPlace> moves, {RigWrites? journal, RigSceneScope? scope}) => rigLayoutApply(
  env,
  hung,
  places: env.file('Editor/2DView/fixtures.ini').existsSync()
      ? [
          for (final m in moves)
            if (m.x != null && m.y != null) (id: m.id, x: m.x!, y: m.y!, h: m.h),
        ]
      : null,
  positionsFeet: {for (final m in moves) m.id: ?m.positionFeet},
  roughHeads: {
    for (final m in moves)
      if (m.positionFeet == null) m.id,
  },
  selected: scope?.selected,
  allMovers: scope?.allMovers ?? const {},
  journal: journal,
);
