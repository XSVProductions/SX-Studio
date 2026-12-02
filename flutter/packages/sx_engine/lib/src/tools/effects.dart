import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../player/effects.dart';
import '../player/player_links.dart';
import '../show/live_ini.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'beam_layout.dart';
import 'looks.dart';

// THE EFFECTS TAB: 8 effect slots the SX Player runs on top of the scenes
// (see `player/effects.dart`). The slots are kept in the settings folder,
// all off at each start. The player is sent them whenever one changes and
// when it starts. ShowXpress can't play them, so they stop when the show
// goes back to ShowXpress. New in SX Studio.

/// How many effect slots: one per APC40 column.
const fxSlotCount = 8;

/// The effects file in the settings folder.
File effectsFile(String settingsFolder) => File(p.join(settingsFolder, 'effects.json'));

/// The show's heads as the effects see them, and the groups offered: all of
/// them, the moving heads, the colour mixing ones, and each model. A group
/// of several fixtures with no ids of their own is left out, as Looks does.
(FxRig, List<FxGroup>) effectsRig(ShowEnv env, {String? settingsFolder}) {
  final rig = looksRig(env);
  ModelCaps? capsOf(String model) => rig.models[model] ?? rig.models.entries.where((e) => e.key.toLowerCase() == model.toLowerCase()).firstOrNull?.value;
  final heads = <FxHead>[];
  final models = <String, List<int>>{};
  for (final h in rig.heads) {
    final caps = capsOf(h.model);
    if (caps == null) continue;
    final byName = <String, List<int>>{};
    for (final c in caps.chans) {
      final base = c.name.replaceFirst(RegExp(r'#\d+$'), '').trim().toLowerCase();
      byName.putIfAbsent(base, () => []).add(h.addr - 1 + c.ix);
    }
    int one(List<String> names) {
      for (final n in names) {
        final v = byName[n];
        if (v != null && v.isNotEmpty) return v.first;
      }
      return -1;
    }

    List<int> all(String n) => [...?byName[n]];
    final head = FxHead(
      id: h.id,
      pan: one(['pan']),
      upan: one(['upan', 'pan_fine', 'pan fine']),
      tilt: one(['tilt']),
      utilt: one(['utilt', 'tilt_fine', 'tilt fine']),
      dim: one(['dimmer', 'master_dimmer', 'intensity']),
      udim: one(['udimmer', 'dimmer_fine', 'dimmer fine']),
      red: all('red'),
      green: all('green'),
      blue: all('blue'),
      white: all('white'),
    );
    if (!head.dims && !head.moves) continue;
    models.putIfAbsent(h.model, () => []).add(heads.length);
    heads.add(head);
  }
  final groups = <String, List<int>>{};
  final out = <FxGroup>[];
  void add(String key, String name, List<int> ix) {
    if (ix.isEmpty) return;
    groups[key] = ix;
    out.add(FxGroup(key: key, name: name, heads: ix.length, moves: ix.any((i) => heads[i].moves), color: ix.any((i) => heads[i].color)));
  }

  final every = [for (var i = 0; i < heads.length; i++) i];
  final movers = [
    for (final i in every)
      if (heads[i].moves) i,
  ];
  final byId = {for (final i in every) heads[i].id: i};
  final moverIds = {for (final i in movers) heads[i].id};
  final layout = readBeamLayout(env, rig.heads.where((h) => moverIds.contains(h.id)), settingsFolder: settingsFolder);
  List<int> indices(List<String> ids) => [for (final id in ids) ?byId[id]];
  add('all', 'Every head', every);
  add('movers', 'Moving heads', movers);
  add('left', 'Left', indices(layout.left));
  add('right', 'Right', indices(layout.right));
  add('extras', 'Extras', indices(layout.extras));
  add('color', 'Colour mixing heads', [
    for (final i in every)
      if (heads[i].color) i,
  ]);
  for (final MapEntry(:key, :value) in models.entries) {
    add('model:$key', key, value);
  }
  final around = indices(layout.around), ordered = around.toSet();
  final aroundGroups = <String, List<int>>{};
  for (final MapEntry(:key, :value) in groups.entries) {
    final members = value.toSet();
    aroundGroups[key] = [
      for (final i in around)
        if (members.contains(i)) i,
      for (final i in value)
        if (!ordered.contains(i)) i,
    ];
  }
  return (FxRig(heads: heads, groups: groups, masters: _masters(env, rig, capsOf), rightSide: layout.rightSide, aroundGroups: aroundGroups), out);
}

/// The show's dimmer master faders (type 0 in live.ini): fader to the
/// channels it dims. live.ini lists each as `<fixture id>,<channel name>|...`
/// (`v8_master_fader<k>`). A fixture or channel the rig lacks is skipped.
Map<int, List<int>> _masters(ShowEnv env, LookRig rig, ModelCaps? Function(String) capsOf) {
  final LiveInfo info;
  try {
    info = LiveInfo.read(env);
  } on Exception {
    return const {};
  }
  final mf = info.ini.keys('master_faders');
  final byId = {for (final h in rig.heads) h.id: h};
  final out = <int, List<int>>{};
  for (final f in info.faders) {
    if (f.type != '0') continue;
    final chans = <int>{};
    for (final e in (mf['v8_master_fader${f.k}'] ?? '').split('|')) {
      final i = e.indexOf(',');
      if (i <= 0) continue;
      final h = byId[e.substring(0, i).trim()];
      final caps = h == null ? null : capsOf(h.model);
      if (h == null || caps == null) continue;
      final name = e.substring(i + 1).trim().toLowerCase();
      final c = caps.chans.where((c) => c.name.toLowerCase() == name).firstOrNull;
      if (c != null) chans.add(h.addr - 1 + c.ix);
    }
    if (chans.isNotEmpty) out[f.k] = chans.toList()..sort();
  }
  return out;
}

/// The Effects tab's state and the link to the player.
class EffectsControl implements PlayerEffectsLink {
  EffectsControl({required this.show, required this.settingsFolder, required this.player}) {
    _slots = _read();
  }

  /// The show. Throws `ToolError` when there is none.
  final ShowEnv Function() show;
  final String settingsFolder;

  /// The SX Player, or null when the area isn't there.
  final PlayerControl? Function() player;

  late List<FxSlot> _slots;
  FxRig? _rig;
  var _groups = const <FxGroup>[];
  var _rigError = '';
  String _rigKey = '';

  List<FxSlot> get slots => List.unmodifiable(_slots);

  /// The groups' keys in order, for the APC40's heads knob.
  List<String> get groupKeys {
    if (_rigKey.isEmpty) _loadRig();
    return [for (final g in _groups) g.key];
  }

  List<FxSlot> _read() {
    final out = List<FxSlot>.filled(fxSlotCount, const FxSlot());
    try {
      final j = jsonDecode(readText(effectsFile(settingsFolder).path));
      if (j is Map<String, Object?>) {
        final saved = j.list('slots', FxSlot.fromJson);
        for (var i = 0; i < fxSlotCount && i < saved.length; i++) {
          out[i] = saved[i].copyWith(on: false); // all off at each start
        }
      }
    } on Object {
      // none yet, or unreadable: the defaults
    }
    return out;
  }

  void _save() {
    _saveTimer?.cancel();
    Directory(settingsFolder).createSync(recursive: true);
    final j = {
      'slots': [for (final s in _slots) s.copyWith(on: false).toJson()],
    };
    writeTextSafely(effectsFile(settingsFolder).path, const JsonEncoder.withIndent('  ').convert(j), bom: false);
  }

  /// The rig, read again when its patch or placement files change.
  /// Returns true when it is new.
  bool _loadRig() {
    String key;
    ShowEnv env;
    try {
      env = show();
      final ini = env.file('fixtures.ini'), live = env.file('Live/live.ini');
      final dir = Directory(env.path('fixtures'));
      final venues = Directory(p.join(settingsFolder, 'viz', 'venues'));
      final stamps = [
        if (ini.existsSync()) ini.lastModifiedSync().microsecondsSinceEpoch,
        if (live.existsSync()) live.lastModifiedSync().microsecondsSinceEpoch,
        if (dir.existsSync())
          for (final f in dir.listSync().whereType<File>()) f.lastModifiedSync().microsecondsSinceEpoch,
        for (final rel in ['Editor/2DView/fixtures.ini', 'rig_state.json', 'rig_test.json', 'rig_layout.json'])
          if (env.file(rel).existsSync()) env.file(rel).lastModifiedSync().microsecondsSinceEpoch,
        if (venues.existsSync())
          for (final file in venues.listSync(followLinks: false).whereType<File>()) file.lastModifiedSync().microsecondsSinceEpoch,
      ];
      key = '${env.root}|${stamps.join(',')}';
    } on ToolError catch (e) {
      _rig = null;
      _groups = const [];
      _rigError = e.message;
      _rigKey = '';
      return false;
    }
    if (key == _rigKey && _rig != null) return false;
    try {
      final (rig, groups) = effectsRig(env, settingsFolder: settingsFolder);
      _rig = rig;
      _groups = groups;
      _rigError = groups.isEmpty ? 'The show has no heads the effects can use.' : '';
    } on ToolError catch (e) {
      _rig = null;
      _groups = const [];
      _rigError = e.message;
    }
    _rigKey = key;
    return true;
  }

  /// What the Effects tab shows.
  FxInfo info() {
    if (_loadRig()) _push(withRig: true);
    return FxInfo(slots: slots, groups: _groups, playing: player()?.running ?? false, error: _rigError);
  }

  /// Sets slot [n]. Throws `ToolError` for a slot that isn't there.
  FxInfo set(int n, FxSlot slot) {
    if (n < 0 || n >= fxSlotCount) throw ToolError('There is no effect ${n + 1}.');
    final was = _slots[n];
    _slots[n] = slot;
    if (was.copyWith(on: false) != slot.copyWith(on: false)) _save();
    final fresh = _loadRig();
    _push(withRig: fresh);
    return info();
  }

  /// Changes slot [n] with [change], for the APC40's knobs and pads. A knob
  /// sends many changes a second: the file is written once it stops.
  void change(int n, FxSlot Function(FxSlot) change) {
    if (n < 0 || n >= fxSlotCount) return;
    final was = _slots[n];
    final now = _slots[n] = change(was);
    if (now == was) return;
    if (was.copyWith(on: false) != now.copyWith(on: false)) {
      _saveTimer?.cancel();
      _saveTimer = Timer(const Duration(seconds: 1), _save);
    }
    if (!_rigSent) _loadRig();
    _push(withRig: false);
  }

  Timer? _saveTimer;

  /// Turns every effect off.
  FxInfo off() {
    for (var i = 0; i < _slots.length; i++) {
      _slots[i] = _slots[i].copyWith(on: false);
    }
    _push(withRig: false);
    return info();
  }

  void _push({required bool withRig}) {
    final pl = player();
    if (pl == null || !pl.running) {
      _rigSent = false;
      return;
    }
    if (pl.effects(slots, withRig || !_rigSent ? (_rig ?? const FxRig()) : null)) _rigSent = true;
  }

  /// The player has the rig as it is now.
  var _rigSent = false;

  @override
  void playerStarted() {
    _rigSent = false;
    _loadRig();
    _push(withRig: true);
  }
}
