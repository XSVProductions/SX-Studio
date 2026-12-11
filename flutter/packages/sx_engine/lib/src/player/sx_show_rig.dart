import 'dart:convert';
import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../ps_compat.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../tools/apc40.dart';
import '../tools/rig.dart';

// The rig part of an .sxshow (version 2): every fixture with its own id, the
// profile of each model it uses, the groups, where each head is in the 2D
// and 3D views and which are hung tonight, and the APC40 pages. Read from
// the show's ShowXpress files and SX Studio's apc40.json. Nothing here is
// written back: the show file is still a copy (phase 1 of the show file v2
// plan). The SX Player doesn't use it yet; it keeps playing from the patch.
//
// New in SX Studio.

/// One `[FixtureN]` of fixtures.ini. Its [id] stays the same when the head
/// is given another DMX address, and scenes and movements point at it.
class SxFixture {
  const SxFixture({
    required this.id,
    required this.section,
    required this.name,
    required this.model,
    required this.address,
    this.quantity = 1,
    this.groups = '',
    this.offsetPan = 0,
    this.offsetTilt = 0,
    this.zoomPan = 0,
    this.zoomTilt = 0,
    this.view2d,
    this.view3d,
  });

  /// `id =`, the fixture's own number. Empty when the section has none.
  final String id;

  /// The section's name in fixtures.ini (`Fixture3`).
  final String section;
  final String name, model;

  /// DMX address, 1-based. 0 = not patched.
  final int address;
  final int quantity;

  /// `group =`: one letter per group it is in (`Editor/groups.ini`).
  final String groups;

  /// Aim offsets and size, as fixtures.ini has them.
  final double offsetPan, offsetTilt, zoomPan, zoomTilt;

  /// Where its icon is in ShowXpress's 2D view, or null when it isn't there.
  final SxView2d? view2d;

  /// Where it is in the 3D view, or null when it isn't there.
  final SxView3d? view3d;

  /// For an .sxshow file.
  Json toJson() => {
    'id': id,
    'section': section,
    'name': name,
    'model': model,
    'address': address,
    'quantity': quantity,
    'groups': groups,
    'offsetPan': offsetPan,
    'offsetTilt': offsetTilt,
    'zoomPan': zoomPan,
    'zoomTilt': zoomTilt,
    'view2d': ?view2d?.toJson(),
    'view3d': ?view3d?.toJson(),
  };

  /// Reads what [toJson] wrote.
  factory SxFixture.fromJson(Json j) => SxFixture(
    id: j.str('id'),
    section: j.str('section'),
    name: j.str('name'),
    model: j.str('model'),
    address: j.integer('address'),
    quantity: j.integer('quantity'),
    groups: j.str('groups'),
    offsetPan: j.number('offsetPan'),
    offsetTilt: j.number('offsetTilt'),
    zoomPan: j.number('zoomPan'),
    zoomTilt: j.number('zoomTilt'),
    view2d: j.objOrNull('view2d') == null ? null : SxView2d.fromJson(j.obj('view2d')),
    view3d: j.objOrNull('view3d') == null ? null : SxView3d.fromJson(j.obj('view3d')),
  );
}

/// A fixture's icon in ShowXpress's 2D view (`Editor/2DView/fixtures.ini`).
class SxView2d {
  const SxView2d(this.x, this.y, {this.hidden = false, this.image = ''});

  final int x, y;

  /// Hidden in the 2D view (`Hidden = 1`), as Tonight's Rig does for a head that isn't hung.
  final bool hidden;

  /// `Image =`, when the 2D view has its own picture for it.
  final String image;

  /// For an .sxshow file.
  Json toJson() => {'x': x, 'y': y, 'hidden': hidden, 'image': image};

  /// Reads what [toJson] wrote.
  factory SxView2d.fromJson(Json j) => SxView2d(j.integer('x'), j.integer('y'), hidden: j.boolean('hidden'), image: j.str('image'));
}

/// A fixture in ShowXpress's 3D view (`3DView/fixtures.ini`).
class SxView3d {
  const SxView3d({required this.position, required this.orientation, required this.scale, this.removed = false});

  /// x, y, z. Empty when the view doesn't say.
  final List<double> position, orientation, scale;

  /// Taken out of the 3D view by Tonight's Rig (not hung), with where it was
  /// kept in rig_layout.json, so it goes back there when it is hung again.
  final bool removed;

  /// For an .sxshow file.
  Json toJson() => {'position': position, 'orientation': orientation, 'scale': scale, 'removed': removed};

  /// Reads what [toJson] wrote.
  factory SxView3d.fromJson(Json j) =>
      SxView3d(position: _numbers(j, 'position'), orientation: _numbers(j, 'orientation'), scale: _numbers(j, 'scale'), removed: j.boolean('removed'));

  static List<double> _numbers(Json j, String key) => [
    for (final v in j[key] is List ? j[key]! as List : const <Object?>[])
      if (v is num) v.toDouble() else throw FormatException('"$key" should be a list of numbers'),
  ];
}

/// One channel of a fixture profile: its name and its named value ranges.
class SxChannel {
  const SxChannel(this.name, this.ranges);

  /// As the profile writes it (`pan`, `upan`, `color`). Two channels can share a name.
  final String name;
  final List<({String name, int lo, int hi})> ranges;

  /// For an .sxshow file.
  Json toJson() => {
    'name': name,
    'ranges': [
      for (final r in ranges) [r.name, r.lo, r.hi],
    ],
  };

  /// Reads what [toJson] wrote.
  factory SxChannel.fromJson(Json j) => SxChannel(j.str('name'), [
    for (final r in j['ranges'] is List ? j['ranges']! as List : const <Object?>[])
      if (r is List && r.length == 3 && r[0] is String && r[1] is int && r[2] is int)
        (name: r[0] as String, lo: r[1] as int, hi: r[2] as int)
      else
        throw const FormatException('a channel range should be [name, lo, hi]'),
  ]);
}

/// A fixture profile (`fixtures/<model>.txt`): its view settings and its
/// channels in DMX order, so channel n of the fixture is [channels] n.
class SxProfile {
  const SxProfile(this.model, this.view, this.channels);

  final String model;

  /// The lines before the first channel (`ViewType`, `ViewAnglePan`, ...), as written.
  final Map<String, String> view;
  final List<SxChannel> channels;

  /// For an .sxshow file.
  Json toJson() => {
    'model': model,
    'view': view,
    'channels': [for (final c in channels) c.toJson()],
  };

  /// Reads what [toJson] wrote.
  factory SxProfile.fromJson(Json j) =>
      SxProfile(j.str('model'), {for (final MapEntry(:key, :value) in j.obj('view').entries) key: '$value'}, j.list('channels', SxChannel.fromJson));
}

/// A group from `Editor/groups.ini`, with the ids of the fixtures in it.
class SxGroup {
  const SxGroup(this.key, this.name, this.fixtures);

  /// Its letter, as fixtures.ini's `group =` uses it.
  final String key;
  final String name;
  final List<String> fixtures;

  /// For an .sxshow file.
  Json toJson() => {'key': key, 'name': name, 'fixtures': fixtures};

  /// Reads what [toJson] wrote.
  factory SxGroup.fromJson(Json j) => SxGroup(j.str('key'), j.str('name'), j.strList('fixtures'));
}

/// The rig part of an .sxshow.
class SxRig {
  const SxRig({this.fixtures = const [], this.profiles = const {}, this.groups = const [], this.hung, this.apc40, this.notes = const []});

  /// In fixtures.ini's order.
  final List<SxFixture> fixtures;

  /// By model, for the models [fixtures] use that have a profile.
  final Map<String, SxProfile> profiles;
  final List<SxGroup> groups;

  /// The heads hung tonight (rig_state.json), or null for all of them.
  final List<String>? hung;

  /// The APC40 pages and faders (SX Studio's apc40.json), or null when there is none.
  final Apc40Layout? apc40;

  /// What is missing or odd, for the Show file card.
  final List<String> notes;

  /// For an .sxshow file.
  Json toJson() => {
    'fixtures': [for (final f in fixtures) f.toJson()],
    'profiles': {for (final MapEntry(:key, :value) in profiles.entries) key: value.toJson()},
    'groups': [for (final g in groups) g.toJson()],
    'hung': hung,
    'apc40': apc40?.toJson(),
    'notes': notes,
  };

  /// Reads what [toJson] wrote.
  factory SxRig.fromJson(Json j) => SxRig(
    fixtures: j.list('fixtures', SxFixture.fromJson),
    profiles: {
      for (final MapEntry(:key, :value) in j.obj('profiles').entries)
        key: value is Map<String, Object?> ? SxProfile.fromJson(value) : throw FormatException('profile "$key" should be an object'),
    },
    groups: j.list('groups', SxGroup.fromJson),
    hung: j['hung'] == null ? null : j.strList('hung'),
    apc40: j.objOrNull('apc40') == null ? null : Apc40Layout.fromJson(j.obj('apc40')),
    notes: j.strList('notes'),
  );
}

/// The files [importSxRig] reads from the show folder, relative with `/`.
/// The profiles come on top, one per model used.
const sxRigFiles = ['Editor/groups.ini', 'Editor/2DView/fixtures.ini', '3DView/fixtures.ini', 'rig_state.json', 'rig_layout.json'];

/// The profile file of [model], relative with `/`.
String sxProfileFile(String model) => 'fixtures/$model.txt';

/// Reads the rig of the show at [env], and the APC40 pages from [settings]
/// when given. Reads only. Whatever can't be read becomes a note, never an
/// error: the player doesn't need any of it yet.
SxRig importSxRig(ShowEnv env, {String? settings}) {
  final notes = <String>[];
  final view2d = _view2d(env);
  final view3d = _view3d(env, notes);
  final fixtures = <SxFixture>[];
  for (final (section, k) in _sections(env.file('fixtures.ini'))) {
    if (!RegExp(r'^Fixture\d+$', caseSensitive: false).hasMatch(section)) continue;
    final id = k['id'] ?? '', name = k['name'] ?? '';
    fixtures.add(
      SxFixture(
        id: id,
        section: section,
        name: name,
        model: k['model'] ?? '',
        address: int.tryParse(k['address'] ?? '') ?? 0,
        quantity: int.tryParse(k['quantity'] ?? '') ?? 1,
        groups: k['group'] ?? '',
        offsetPan: double.tryParse(k['offset_pan'] ?? '') ?? 0,
        offsetTilt: double.tryParse(k['offset_tilt'] ?? '') ?? 0,
        zoomPan: double.tryParse(k['zoom_pan'] ?? '') ?? 0,
        zoomTilt: double.tryParse(k['zoom_tilt'] ?? '') ?? 0,
        view2d: view2d[name],
        view3d: view3d[id],
      ),
    );
  }
  final seen = <String>{};
  for (final f in fixtures) {
    if (f.id.isEmpty) {
      notes.add('${f.name} has no id in fixtures.ini.');
    } else if (!seen.add(f.id)) {
      notes.add('${f.name} has the same id as another fixture (${f.id}).');
    }
  }

  final profiles = <String, SxProfile>{};
  for (final model in {for (final f in fixtures) f.model}) {
    if (model.isEmpty) continue;
    final file = env.file(sxProfileFile(model));
    if (file.existsSync()) {
      profiles[model] = _profile(model, file);
    } else {
      notes.add('No profile for $model (${sxProfileFile(model)}).');
    }
  }

  final groups = <SxGroup>[];
  for (final (section, k) in _sections(env.file('Editor/groups.ini'))) {
    if (!psEq(section, 'Groups')) continue;
    for (final MapEntry(key: letter, value: name) in k.entries) {
      groups.add(
        SxGroup(letter, name, [
          for (final f in fixtures)
            if (f.groups.toLowerCase().contains(letter.toLowerCase())) f.id,
        ]),
      );
    }
  }

  List<String>? hung;
  try {
    final h = readRigStateFile(env.file('rig_state.json'))?['hung'];
    if (psTruthy(h)) {
      hung = [
        for (final x in h is List ? h : [h]) '$x',
      ];
    }
  } on FormatException {
    notes.add("rig_state.json can't be read, so every head counts as hung.");
  }

  Apc40Layout? apc40;
  if (settings != null && apc40LayoutFile(settings).existsSync()) {
    try {
      apc40 = readApc40Layout(apc40LayoutFile(settings), onError: notes.add);
    } on ToolError catch (e) {
      notes.add(e.message);
    }
  }
  return SxRig(fixtures: fixtures, profiles: profiles, groups: groups, hung: hung, apc40: apc40, notes: notes);
}

/// An ini file's sections in order, each with its `key = value` lines.
/// Keys are lower case for fixtures.ini's sake; a later key wins. Empty when
/// the file isn't there.
List<(String, Map<String, String>)> _sections(File f) {
  if (!f.existsSync()) return const [];
  final out = <(String, Map<String, String>)>[];
  final header = RegExp(r'^\s*\[(.+)\]\s*$');
  for (final l in readLines(f.path)) {
    final h = header.firstMatch(l);
    if (h != null) {
      out.add((h[1]!, <String, String>{}));
      continue;
    }
    final eq = l.indexOf('=');
    if (out.isEmpty || eq < 0) continue;
    final key = l.substring(0, eq).trim();
    out.last.$2[key.toLowerCase()] = l.substring(eq + 1).trim();
  }
  return out;
}

/// Fixture name to its 2D view icon. Names ignore case, as ShowXpress's do.
Map<String, SxView2d> _view2d(ShowEnv env) {
  final out = psMap<SxView2d>();
  final pos = RegExp(r'^(-?\d+),(-?\d+)');
  for (final (name, k) in _sections(env.file('Editor/2DView/fixtures.ini'))) {
    final m = pos.firstMatch(k['position'] ?? '');
    if (m == null) continue;
    out[name] = SxView2d(int.parse(m[1]!), int.parse(m[2]!), hidden: k['hidden'] == '1', image: k['image'] ?? '');
  }
  return out;
}

/// Fixture id to its place in the 3D view, the heads Tonight's Rig took out
/// (kept in rig_layout.json) included.
Map<String, SxView3d> _view3d(ShowEnv env, List<String> notes) {
  final out = <String, SxView3d>{};
  void add(String id, Map<String, String> k, {bool removed = false}) =>
      out[id] = SxView3d(position: _triple(k['position']), orientation: _triple(k['orientation']), scale: _triple(k['scale']), removed: removed);
  for (final (id, k) in _sections(env.file('3DView/fixtures.ini'))) {
    add(id, k);
  }
  final f = env.file('rig_layout.json');
  if (f.existsSync()) {
    try {
      final j = jsonDecode(readText(f.path));
      final removed = j is Map ? j['removed3d'] : null;
      if (removed is Map) {
        for (final MapEntry(:key, :value) in removed.entries) {
          if (value is! List || out.containsKey('$key')) continue;
          final lines = [for (final l in value) '$l'];
          final k = <String, String>{};
          for (final l in lines) {
            final eq = l.indexOf('=');
            if (eq > 0) k[l.substring(0, eq).trim().toLowerCase()] = l.substring(eq + 1).trim();
          }
          add('$key', k, removed: true);
        }
      }
    } on FormatException {
      notes.add("rig_layout.json can't be read, so the heads taken out of the 3D view aren't in the show file.");
    }
  }
  return out;
}

List<double> _triple(String? s) {
  if (s == null) return const [];
  final n = [for (final x in s.split(',')) double.tryParse(x.trim())];
  return n.contains(null) ? const [] : [for (final x in n) x!];
}

/// Reads a profile: the view lines, then each `Channel = name` with the
/// ranges on the line after it (none when that line is empty).
SxProfile _profile(String model, File f) {
  final view = <String, String>{};
  final channels = <SxChannel>[];
  final channel = RegExp(r'^Channel = (.*?)\s*$', caseSensitive: false), range = RegExp(r'([^,]+?),(\d+),(\d+)');
  for (final l in readLines(f.path)) {
    final m = channel.firstMatch(l);
    if (m != null) {
      channels.add(SxChannel(m[1]!, []));
      continue;
    }
    if (l.trim().isEmpty) continue;
    if (channels.isEmpty) {
      final eq = l.indexOf('=');
      if (eq > 0) view[l.substring(0, eq).trim()] = l.substring(eq + 1).trim();
    } else if (channels.last.ranges.isEmpty) {
      channels.last.ranges.addAll([for (final r in range.allMatches(l)) (name: r[1]!.trim(), lo: int.parse(r[2]!), hi: int.parse(r[3]!))]);
    }
  }
  return SxProfile(model, view, channels);
}

/// The profile files [rig] was read from, relative with `/`.
Iterable<String> sxRigProfileFiles(SxRig rig) => {
  for (final f in rig.fixtures)
    if (f.model.isNotEmpty) sxProfileFile(f.model),
};

/// Every fixture of fixtures.ini with where it sits in ShowXpress's 2D view,
/// for the Scene and Movement editors' 2D head picker. Lighter than
/// [importSxRig]: no profiles, groups or 3D view. A head with no icon in the
/// 2D view, or one hidden there, comes back without x and y.
SceneView2d sxView2dHeads(ShowEnv env) {
  final view2d = _view2d(env);
  return SceneView2d(
    heads: [
      for (final (section, k) in _sections(env.file('fixtures.ini')))
        if (RegExp(r'^Fixture\d+$', caseSensitive: false).hasMatch(section) && (k['id'] ?? '').isNotEmpty)
          switch (view2d[k['name'] ?? '']) {
            final SxView2d v when !v.hidden => SceneView2dHead(id: k['id']!, name: k['name'] ?? '', model: k['model'] ?? '', x: v.x, y: v.y),
            _ => SceneView2dHead(id: k['id']!, name: k['name'] ?? '', model: k['model'] ?? ''),
          },
    ],
  );
}
