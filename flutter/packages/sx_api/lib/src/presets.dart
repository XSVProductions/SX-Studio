import 'client.dart';
import 'color.dart';
import 'effects.dart';
import 'json.dart';
import 'looks.dart';

// PRESETS: named colours, positions and beam looks. Cues, hotkeys and the drop
// engine point at a preset instead of holding DMX numbers, so changing the
// preset once (a new venue, a new couple colour) changes everything that uses
// it. Kept per show in sx_presets.json. New in SX Studio.

/// The kinds of preset, by key, with the name the screen shows.
const presetKinds = {'color': 'Colour', 'position': 'Position', 'beam': 'Beam'};

/// The built-in colour presets' ids. They can't be changed or deleted.
const presetWhite = 'white', presetTonight = 'tonight';

/// The beam channels a beam preset can hold, by key, with the name the screen shows.
const presetBeamParts = {'zoom': 'Zoom', 'focus': 'Focus', 'prism': 'Prism', 'prism2': 'Second prism', 'gobo': 'Gobo', 'frost': 'Frost', 'shutter': 'Shutter'};

int _u16(int v) => v.clamp(0, 65535).toInt();
int _u8(int v) => v.clamp(0, 255).toInt();

/// A head's pan and tilt, 16 bit each (coarse * 256 + fine).
class PresetPos {
  const PresetPos(this.pan, this.tilt);

  factory PresetPos.fromJson(Object? j) {
    if (j is List && j.length >= 2 && j[0] is num && j[1] is num) return PresetPos(_u16((j[0] as num).round()), _u16((j[1] as num).round()));
    return const PresetPos(0, 0);
  }

  final int pan, tilt;

  Object toJson() => [pan, tilt];

  @override
  bool operator ==(Object other) => other is PresetPos && other.pan == pan && other.tilt == tilt;

  @override
  int get hashCode => Object.hash(pan, tilt);
}

/// A point in a 3D venue, in the venue's units, that a position preset aims at.
/// Kept so the preset can be aimed again when heads move or the venue changes.
class PresetTarget {
  const PresetTarget({required this.venueId, required this.x, required this.y, required this.z});

  factory PresetTarget.fromJson(Json j) => PresetTarget(venueId: j.str('venueId'), x: j.number('x'), y: j.number('y'), z: j.number('z'));

  final String venueId;
  final double x, y, z;

  Json toJson() => {'venueId': venueId, 'x': x, 'y': y, 'z': z};

  @override
  bool operator ==(Object other) => other is PresetTarget && other.venueId == venueId && other.x == x && other.y == y && other.z == z;

  @override
  int get hashCode => Object.hash(venueId, x, y, z);
}

bool _sameMap<K, V>(Map<K, V> a, Map<K, V> b) => a.length == b.length && a.entries.every((e) => b.containsKey(e.key) && b[e.key] == e.value);

bool _sameBeam(Map<String, Map<String, int>> a, Map<String, Map<String, int>> b) =>
    a.length == b.length && a.entries.every((e) => b[e.key] != null && _sameMap(e.value, b[e.key]!));

/// One preset. Which fields matter depends on [kind]:
/// - `color`: [hex].
/// - `position`: [heads], and [target] when it was aimed at a point in 3D.
/// - `beam`: [beam], per fixture model.
class Preset {
  const Preset({
    required this.id,
    this.name = '',
    this.kind = 'color',
    this.group = '',
    this.hex = 'ffffff',
    this.heads = const {},
    this.target,
    this.sourceScene,
    this.beam = const {},
    this.builtIn = false,
  });

  factory Preset.fromJson(Json j) {
    final kind = presetKinds.containsKey(j.str('kind')) ? j.str('kind') : 'color';
    final hex = j.str('hex').replaceFirst(RegExp('^#+'), '').toLowerCase();
    final heads = j.objOrNull('heads') ?? const <String, Object?>{};
    final beam = j.objOrNull('beam') ?? const <String, Object?>{};
    return Preset(
      id: j.str('id'),
      name: j.str('name').trim(),
      kind: kind,
      group: j.str('group'),
      hex: RegExp(r'^[0-9a-f]{6}$').hasMatch(hex) ? hex : 'ffffff',
      heads: {for (final e in heads.entries) e.key: PresetPos.fromJson(e.value)},
      target: j.objOrNull('target') == null ? null : PresetTarget.fromJson(j.obj('target')),
      sourceScene: j.strOrNull('sourceScene'),
      beam: {
        for (final e in beam.entries)
          if (e.value is Map)
            e.key: {
              for (final c in (e.value as Map).entries)
                if (c.key is String && presetBeamParts.containsKey(c.key) && c.value is num) c.key as String: _u8((c.value as num).round()),
            },
      },
      builtIn: j.boolean('builtIn'),
    );
  }

  /// Stays the same when the preset is renamed: `p1`, `p2` and so on, or a built-in's id.
  final String id;
  final String name;

  /// A key of [presetKinds].
  final String kind;

  /// The Effects tab group it applies to (`movers`, `left`, `color`, `model:<name>` ...).
  /// Empty: every head the preset can work on.
  final String group;

  /// For `color`: `rrggbb`. Heads with a colour wheel take the nearest slot.
  final String hex;

  /// For `position`: fixture id to its pan and tilt.
  final Map<String, PresetPos> heads;

  /// For `position`: the 3D point it was aimed at, or null when it was taken from a scene or the rig.
  final PresetTarget? target;

  /// Scene name recorded when a position was captured from its first step.
  final String? sourceScene;

  /// For `beam`: fixture model to the parts it sets (keys of [presetBeamParts]) and their DMX values.
  final Map<String, Map<String, int>> beam;

  /// White and Tonight's Color: always there, can't be changed or deleted.
  final bool builtIn;

  Preset copyWith({
    String? id,
    String? name,
    String? group,
    String? hex,
    Map<String, PresetPos>? heads,
    PresetTarget? target,
    bool clearTarget = false,
    String? sourceScene,
    bool clearSourceScene = false,
    Map<String, Map<String, int>>? beam,
  }) => Preset(
    id: id ?? this.id,
    name: name ?? this.name,
    kind: kind,
    group: group ?? this.group,
    hex: hex ?? this.hex,
    heads: heads ?? this.heads,
    target: clearTarget ? null : (target ?? this.target),
    sourceScene: clearSourceScene ? null : (sourceScene ?? this.sourceScene),
    beam: beam ?? this.beam,
    builtIn: builtIn,
  );

  Json toJson() => {
    'id': id,
    'name': name,
    'kind': kind,
    'group': group,
    if (kind == 'color') 'hex': hex,
    if (kind == 'position') 'heads': {for (final e in heads.entries) e.key: e.value.toJson()},
    if (kind == 'position' && target != null) 'target': target!.toJson(),
    if (kind == 'position' && sourceScene != null) 'sourceScene': sourceScene,
    if (kind == 'beam') 'beam': beam,
    if (builtIn) 'builtIn': true,
  };

  @override
  bool operator ==(Object other) =>
      other is Preset &&
      other.id == id &&
      other.name == name &&
      other.kind == kind &&
      other.group == group &&
      other.hex == hex &&
      _sameMap(other.heads, heads) &&
      other.target == target &&
      other.sourceScene == sourceScene &&
      _sameBeam(other.beam, beam) &&
      other.builtIn == builtIn;

  @override
  int get hashCode => Object.hash(id, name, kind, group, hex, heads.length, target, sourceScene, beam.length, builtIn);
}

/// One group and preset ID, resolved at playback against the current preset book.
class PresetRef {
  const PresetRef(this.group, this.preset);
  factory PresetRef.fromJson(Json json) => PresetRef(json.str('group'), json.str('preset'));
  final String group, preset;
  Json toJson() => {'group': group, 'preset': preset};
  @override
  bool operator ==(Object other) => other is PresetRef && other.group == group && other.preset == preset;
  @override
  int get hashCode => Object.hash(group, preset);
}

/// What the Presets screen shows: every preset (built-ins first), the groups a
/// preset can apply to, and the revision a save must match.
class PresetBook {
  const PresetBook({this.rev = 0, this.presets = const [], this.groups = const [], this.starters = const [], this.error = ''});

  factory PresetBook.fromJson(Json j) => PresetBook(
    rev: j.integer('rev'),
    presets: j.list('presets', Preset.fromJson),
    groups: j.list('groups', FxGroup.fromJson),
    starters: j.strList('starters'),
    error: j.str('error'),
  );

  /// Goes up by one with every save. A save sent with an older one is refused,
  /// so two screens can't overwrite each other's changes.
  final int rev;
  final List<Preset> presets;
  final List<FxGroup> groups;

  /// Names of the starter presets the show can still add (from its BEAM scenes).
  final List<String> starters;
  final String error;

  Preset? byId(String id) => presets.where((p) => p.id == id).firstOrNull;

  Json toJson() => {
    'rev': rev,
    'presets': [for (final p in presets) p.toJson()],
    'groups': [for (final g in groups) g.toJson()],
    'starters': starters,
    'error': error,
  };
}

/// What a preset puts out on the rig now: DMX channel (1-based) to value, and
/// the heads of its group it can't work on.
class PresetOutput {
  const PresetOutput({this.channels = const {}, this.skipped = const []});

  factory PresetOutput.fromJson(Json j) => PresetOutput(
    channels: {
      for (final e in (j.objOrNull('channels') ?? const <String, Object?>{}).entries)
        if (int.tryParse(e.key) != null && e.value is num) int.parse(e.key): _u8((e.value as num).round()),
    },
    skipped: j.strList('skipped'),
  );

  final Map<int, int> channels;
  final List<String> skipped;

  Json toJson() => {
    'channels': {for (final e in channels.entries) '${e.key}': e.value},
    'skipped': skipped,
  };
}

/// Additional editor data from the show fixture definitions and saved usage.
class PresetEditorInfo {
  const PresetEditorInfo({this.models = const {}, this.wheels = const {}, this.usedBy = const {}, this.scenes = const [], this.sceneLinks = const {}});

  factory PresetEditorInfo.fromJson(Json json) => PresetEditorInfo(
    models: {for (final entry in json.obj('models').entries) entry.key: ModelCaps.fromJson((entry.value as Map).cast<String, Object?>())},
    wheels: {for (final id in json.obj('wheels').keys) id: json.obj('wheels').list(id, WheelColor.fromJson)},
    usedBy: {for (final id in json.obj('usedBy').keys) id: json.obj('usedBy').strList(id)},
    scenes: json.strList('scenes'),
    sceneLinks: {for (final id in json.obj('sceneLinks').keys) id: json.obj('sceneLinks').list(id, PresetSceneLink.fromJson)},
  );
  final Map<String, ModelCaps> models;
  final Map<String, List<WheelColor>> wheels;
  final Map<String, List<String>> usedBy;
  final List<String> scenes;
  final Map<String, List<PresetSceneLink>> sceneLinks;
}

/// A ShowXpress scene that follows a saved preset for one group of heads.
class PresetSceneLink {
  const PresetSceneLink(this.scene, this.group);

  factory PresetSceneLink.fromJson(Json json) => PresetSceneLink(json.str('scene'), json.str('group'));

  final String scene, group;

  Json toJson() => {'scene': scene, 'group': group};

  @override
  bool operator ==(Object other) => other is PresetSceneLink && other.scene == scene && other.group == group;

  @override
  int get hashCode => Object.hash(scene, group);
}

extension PresetsApi on SxClient {
  Future<PresetBook> presets() => get('/api/presets', PresetBook.fromJson);

  /// Adds [preset] (an empty id makes a new one) or changes it. [rev] is the book's revision it was edited from.
  Future<PresetBook> presetSave(int rev, Preset preset) => post('/api/presets/save', {'rev': rev, 'preset': preset.toJson()}, PresetBook.fromJson);

  /// Prepares the list and diff of files a linked preset save would change.
  Future<Json> presetSceneReview(int rev, Preset preset, List<PresetSceneLink> links) =>
      post('/api/presets/showxpress/review', _presetSceneBody(rev, preset, links), (reply) => reply);

  /// Saves the reviewed bytes now or queues them until ShowXpress closes.
  Future<ToolResult> presetSceneApply(int rev, Preset preset, List<PresetSceneLink> links, String review) =>
      run('/api/presets/showxpress/apply', {..._presetSceneBody(rev, preset, links), 'review': review, 'queue': true});

  Future<PresetBook> presetDelete(int rev, String id) => post('/api/presets/delete', {'rev': rev, 'id': id}, PresetBook.fromJson);

  /// Adds the starter presets named (all of them when empty) from the show's BEAM scenes.
  Future<PresetBook> presetStarters(int rev, [List<String> names = const []]) =>
      post('/api/presets/starters', {'rev': rev, 'names': names}, PresetBook.fromJson);

  /// A new, unsaved preset of [kind] for [group], taken from step 1 of [scene].
  Future<Preset> presetFromScene(String kind, String group, String scene) =>
      post('/api/presets/capture', {'kind': kind, 'group': group, 'scene': scene}, Preset.fromJson);

  Future<PresetEditorInfo> presetEditor() => get('/api/presets/editor', PresetEditorInfo.fromJson);

  Future<Preset> presetFromPlaying(String group) => post('/api/presets/capture-playing', {'group': group}, Preset.fromJson);

  Future<Preset> presetAimPosition(String group, PresetTarget target, {String? rigId}) =>
      post('/api/presets/aim', {'group': group, 'target': target.toJson(), 'rigId': ?rigId}, Preset.fromJson);

  /// Starts or renews a short preview lease. Null releases this editor's lease.
  Future<Json> presetPreview(String owner, Preset? preset) => post('/api/presets/preview', {'owner': owner, 'preset': preset?.toJson()}, (j) => j);

  /// What [preset] puts out on the rig now (it need not be saved).
  Future<PresetOutput> presetOutput(Preset preset) => post('/api/presets/output', {'preset': preset.toJson()}, PresetOutput.fromJson);
}

Json _presetSceneBody(int rev, Preset preset, List<PresetSceneLink> links) => {
  'rev': rev,
  'preset': preset.toJson(),
  'links': [for (final link in links) link.toJson()],
};
