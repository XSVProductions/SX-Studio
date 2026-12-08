import 'client.dart';
import 'effects.dart';
import 'json.dart';
import 'presets.dart';

// CUES (tab id `cues`): lists of looks stepped through with GO, each fading
// in over its own time, for the formalities, and hotkeys that turn several
// buttons on together. The SX Player plays them:
// ShowXpress has no cue lists. New in SX Studio.

/// The longest fade and wait a cue can have, in seconds.
const cueMaxSeconds = 600.0;

double _secs(double v) => v.isNaN ? 0 : v.clamp(0, cueMaxSeconds).toDouble();

/// One cue: the buttons that make its look, by title, and how it comes in.
class Cue {
  const Cue({this.name = '', this.looks = const [], this.presets = const [], this.fade = 2, this.wait = 0, this.only = true});

  factory Cue.fromJson(Json j) => Cue(
    name: j.str('name').trim(),
    looks: [
      for (final t in j.strList('looks'))
        if (t.trim().isNotEmpty) t.trim(),
    ],
    presets: j.list('presets', PresetRef.fromJson),
    fade: _secs(j.numberOrNull('fade') ?? 2),
    wait: _secs(j.number('wait')),
    only: j['only'] == null || j.boolean('only'),
  );

  final String name;

  /// Titles of the show's buttons (or the player's own) that are on in this cue.
  final List<String> looks;
  final List<PresetRef> presets;

  /// Seconds to fade from the look before into this one. 0 snaps.
  final double fade;

  /// Seconds after this cue's GO before the next cue goes by itself. 0 waits for GO.
  final double wait;

  /// True: every other button goes off, so the cue is the whole look. False:
  /// only the buttons the cue before turned on go off, and anything pressed
  /// by hand stays.
  final bool only;

  Cue copyWith({String? name, List<String>? looks, List<PresetRef>? presets, double? fade, double? wait, bool? only}) => Cue(
    name: name ?? this.name,
    looks: looks ?? this.looks,
    presets: presets ?? this.presets,
    fade: fade ?? this.fade,
    wait: wait ?? this.wait,
    only: only ?? this.only,
  );

  Json toJson() => {
    'name': name,
    'looks': looks,
    if (presets.isNotEmpty) 'presets': [for (final ref in presets) ref.toJson()],
    'fade': fade,
    'wait': wait,
    'only': only,
  };

  @override
  bool operator ==(Object other) =>
      other is Cue &&
      other.name == name &&
      _same(other.looks, looks) &&
      _same(other.presets, presets) &&
      other.fade == fade &&
      other.wait == wait &&
      other.only == only;

  @override
  int get hashCode => Object.hash(name, Object.hashAll(looks), Object.hashAll(presets), fade, wait, only);
}

bool _same<T>(List<T> a, List<T> b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}

/// A cue list: its cues in order.
class CueList {
  const CueList({required this.id, this.name = '', this.cues = const [], this.loop = false});

  factory CueList.fromJson(Json j) => CueList(id: j.str('id'), name: j.str('name').trim(), cues: j.list('cues', Cue.fromJson), loop: j.boolean('loop'));

  /// Stays the same when the list is renamed: `c1`, `c2` and so on.
  final String id;
  final String name;
  final List<Cue> cues;

  /// After the last cue, GO goes back to the first.
  final bool loop;

  CueList copyWith({String? name, List<Cue>? cues, bool? loop}) => CueList(id: id, name: name ?? this.name, cues: cues ?? this.cues, loop: loop ?? this.loop);

  Json toJson() => {
    'id': id,
    'name': name,
    'cues': [for (final c in cues) c.toJson()],
    'loop': loop,
  };

  @override
  bool operator ==(Object other) => other is CueList && other.id == id && other.name == name && _same(other.cues, cues) && other.loop == loop;

  @override
  int get hashCode => Object.hash(id, name, Object.hashAll(cues), loop);
}

/// What a hotkey does, by key, with the name the screen shows.
const hotkeyDoes = {
  'looks': 'Buttons on and off',
  'go': 'GO a cue list',
  'back': 'Back a cue',
  'release': 'Release the cue list',
  'effect': 'Toggle an effect',
  'dropArm': 'Arm or disarm the drop',
  'dropFire': 'Fire the drop now',
  'nightNext': 'Next moment of the night',
  'nightBack': 'Previous moment of the night',
  'mcDuck': 'MC duck on and off',
  'photoLock': 'Photo lock on and off',
};

/// What a moment of the night can do while it is the current one.
const nightDoes = {
  'looks': 'Buttons and presets',
  'go': 'GO a cue list',
  'effect': 'Turn an effect on',
  'mcDuck': 'MC duck',
  'photoLock': 'Photo lock',
  'release': 'Release the cue list',
};

/// The keys a hotkey can be: a letter, a digit, space, F1 to F12, or a key a
/// foot pedal or page turner sends (Page Up, Page Down, the arrows, Enter).
final hotkeyRx = RegExp(r'^([a-z0-9]|space|f([1-9]|1[0-2])|pageup|pagedown|left|right|up|down|enter)$');

const _keyNames = {
  'space': 'Space',
  'pageup': 'Page Up',
  'pagedown': 'Page Down',
  'left': 'Left arrow',
  'right': 'Right arrow',
  'up': 'Up arrow',
  'down': 'Down arrow',
  'enter': 'Enter',
};

/// How a key reads: "A", "7", "Space", "F5", "Page Down".
String hotkeyText(String k) => _keyNames[k] ?? k.toUpperCase();

/// A key on the laptop's keyboard (or a pad on the screen) that turns several
/// buttons on together, or works a cue list. Pressed again, buttons go off.
class Hotkey {
  const Hotkey({
    required this.key,
    this.name = '',
    this.does = 'looks',
    this.looks = const [],
    this.presets = const [],
    this.list = '',
    this.effectId = '',
    this.fade = 0,
    this.only = false,
  });

  factory Hotkey.fromJson(Json j) => Hotkey(
    key: j.str('key').toLowerCase(),
    name: j.str('name').trim(),
    does: hotkeyDoes.containsKey(j.str('does')) ? j.str('does') : 'looks',
    looks: [
      for (final t in j.strList('looks'))
        if (t.trim().isNotEmpty) t.trim(),
    ],
    presets: j.list('presets', PresetRef.fromJson),
    list: j.str('list'),
    effectId: j.str('effectId'),
    fade: _secs(j.number('fade')),
    only: j.boolean('only'),
  );

  /// One of [hotkeyRx].
  final String key;
  final String name;

  /// A key of [hotkeyDoes].
  final String does;

  /// For `looks`: the titles of the buttons it turns on together.
  final List<String> looks;

  /// For `looks`: presets played alongside the buttons.
  final List<PresetRef> presets;

  /// For `go` and `back`: the cue list's id.
  final String list;

  /// For `effect`: its permanent slot ID.
  final String effectId;

  /// For `looks`: seconds to fade in and out. 0 snaps.
  final double fade;

  /// For `looks`: every other button goes off. False stacks them on top of what plays.
  final bool only;

  Hotkey copyWith({
    String? key,
    String? name,
    String? does,
    List<String>? looks,
    List<PresetRef>? presets,
    String? list,
    String? effectId,
    double? fade,
    bool? only,
  }) => Hotkey(
    key: key ?? this.key,
    name: name ?? this.name,
    does: does ?? this.does,
    looks: looks ?? this.looks,
    presets: presets ?? this.presets,
    list: list ?? this.list,
    effectId: effectId ?? this.effectId,
    fade: fade ?? this.fade,
    only: only ?? this.only,
  );

  Json toJson() => {
    'key': key,
    'name': name,
    'does': does,
    'looks': looks,
    if (presets.isNotEmpty) 'presets': [for (final ref in presets) ref.toJson()],
    'list': list,
    if (effectId.isNotEmpty) 'effectId': effectId,
    'fade': fade,
    'only': only,
  };

  @override
  bool operator ==(Object other) =>
      other is Hotkey &&
      other.key == key &&
      other.name == name &&
      other.does == does &&
      _same(other.looks, looks) &&
      _same(other.presets, presets) &&
      other.list == list &&
      other.effectId == effectId &&
      other.fade == fade &&
      other.only == only;

  @override
  int get hashCode => Object.hash(key, name, does, Object.hashAll(looks), Object.hashAll(presets), list, effectId, fade, only);
}

/// Where the player is in a cue list.
class CueNow {
  const CueNow({required this.list, required this.n, this.fade = 1, this.next = -1});

  factory CueNow.fromJson(Json j) => CueNow(list: j.str('list'), n: j.integer('n'), fade: j.numberOrNull('fade') ?? 1, next: j.numberOrNull('next') ?? -1);

  /// The list's id.
  final String list;

  /// The cue playing, 0-based.
  final int n;

  /// How far its fade is, 0 to 1.
  final double fade;

  /// Seconds until the next cue goes by itself, or -1 when it waits for GO.
  final double next;

  Json toJson() => {'list': list, 'n': n, 'fade': fade, 'next': next};
}

/// A page of buttons a cue can turn on, for the picker.
class CuePage {
  const CuePage({required this.name, required this.titles});

  factory CuePage.fromJson(Json j) => CuePage(name: j.str('name'), titles: j.strList('titles'));

  final String name;
  final List<String> titles;

  Json toJson() => {'name': name, 'titles': titles};
}

/// The Cues tab: the lists, where the player is, the buttons a cue can use
/// and the ones playing now (to store as a cue).
class CuesInfo {
  const CuesInfo({
    this.lists = const [],
    this.keys = const [],
    this.now,
    this.playing = false,
    this.pages = const [],
    this.effects = const [],
    this.presetNames = const {},
    this.presetKeysOn = const [],
    this.playingPresets = const [],
    this.on = const [],
    this.error = '',
    this.revision = '',
  });

  factory CuesInfo.fromJson(Json j) => CuesInfo(
    lists: j.list('lists', CueList.fromJson),
    keys: j.list('keys', Hotkey.fromJson),
    now: j.objOrNull('now') == null ? null : CueNow.fromJson(j.obj('now')),
    playing: j.boolean('playing'),
    pages: j.list('pages', CuePage.fromJson),
    effects: j.list('effects', FxSlot.fromJson),
    presetNames: {for (final e in j.obj('presetNames').entries) e.key: e.value.toString()},
    presetKeysOn: j.strList('presetKeysOn'),
    playingPresets: j.list('playingPresets', PresetRef.fromJson),
    on: j.strList('on'),
    error: j.str('error'),
    revision: j.str('revision'),
  );

  final List<CueList> lists;
  final List<Hotkey> keys;

  /// The cue playing, or null when no list is running.
  final CueNow? now;

  /// The SX Player is running. Cues only play on it.
  final bool playing;

  /// The show's pages and the player's own, with their button titles.
  final List<CuePage> pages;
  final List<FxSlot> effects;
  final Map<String, String> presetNames;
  final List<String> presetKeysOn;
  final List<PresetRef> playingPresets;

  /// Titles of the buttons playing now, oldest first.
  final List<String> on;

  /// The player's last refusal (a cue's button that isn't in the show), or ''.
  final String error;
  final String revision;

  Json toJson() => {
    'ok': true,
    if (revision.isNotEmpty) 'revision': revision,
    'lists': [for (final l in lists) l.toJson()],
    'keys': [for (final k in keys) k.toJson()],
    if (now case final n?) 'now': n.toJson(),
    'playing': playing,
    'pages': [for (final p in pages) p.toJson()],
    'on': on,
    if (effects.isNotEmpty) 'effects': [for (final effect in effects) effect.toJson()],
    if (presetNames.isNotEmpty) 'presetNames': presetNames,
    if (presetKeysOn.isNotEmpty) 'presetKeysOn': presetKeysOn,
    if (playingPresets.isNotEmpty) 'playingPresets': [for (final ref in playingPresets) ref.toJson()],
    'error': error,
  };
}

/// The Cues tab's calls. Phones reach them too, so someone at the side can run the cues.
extension CuesApi on SxClient {
  Future<CuesInfo> cues() => get('/api/cues', CuesInfo.fromJson);

  /// Saves every list and hotkey.
  Future<CuesInfo> cuesSave(List<CueList> lists, List<Hotkey> keys, {required String baseRevision}) => post('/api/cues/save', {
    'baseRevision': baseRevision,
    'lists': [for (final l in lists) l.toJson()],
    'keys': [for (final k in keys) k.toJson()],
  }, CuesInfo.fromJson);

  /// Presses hotkey [key].
  Future<CuesInfo> cueKey(String key) => post('/api/cues/key', {'key': key}, CuesInfo.fromJson);

  /// GO: the next cue of list [list], or cue [n] (0-based).
  Future<CuesInfo> cueGo(String list, [int? n]) => post('/api/cues/go', {'list': list, 'n': ?n}, CuesInfo.fromJson);

  /// Back one cue.
  Future<CuesInfo> cueBack(String list) => post('/api/cues/back', {'list': list}, CuesInfo.fromJson);

  /// Stops the list: its buttons fade out.
  Future<CuesInfo> cueRelease() => post('/api/cues/release', const {}, CuesInfo.fromJson);
}
