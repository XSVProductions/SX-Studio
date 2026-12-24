import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../player/effects.dart';
import '../player/player_links.dart';
import '../ps_compat.dart';
import '../server/edit_revision.dart';
import '../show/live_ini.dart';
import '../show/movers.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'beam_layout.dart';
import 'color.dart';
import 'looks.dart';
import 'pixel_map.dart';

// THE EFFECTS TAB: effect slots the SX Player runs on top of the scenes
// (see `player/effects.dart`). The slots are kept in the settings folder,
// all off at each start. The player is sent them whenever one changes and
// when it starts. ShowXpress can't play them, so they stop when the show
// goes back to ShowXpress. New in SX Studio.

final _effectId = RegExp(r'^fx_\d{2,12}$');

/// The effects file in the settings folder.
File effectsFile(String settingsFolder) => File(p.join(settingsFolder, 'effects.json'));

const _fxSlotHex = [
  ('uv', '5a00ff'),
  ('cto', 'ffc27a'),
  ('warm', 'ffc27a'),
  ('lavender', 'b48cff'),
  ('magenta', 'ff00ff'),
  ('purple', '8a2be2'),
  ('violet', '8a2be2'),
  ('pink', 'ff3fa4'),
  ('cyan', '00ffff'),
  ('light blue', '7fd4ff'),
  ('sky', '7fd4ff'),
  ('blue', '0030ff'),
  ('light green', '90ff90'),
  ('green', '00ff00'),
  ('amber', 'ffb000'),
  ('orange', 'ff7a00'),
  ('yellow', 'ffee00'),
  ('red', 'ff0000'),
  ('white', 'ffffff'),
  ('open', 'ffffff'),
];

String _tonightsHex(ShowEnv env) {
  final f = env.file('tonights_color.json');
  if (!f.existsSync()) return '';
  try {
    final j = jsonDecode(readText(f.path));
    final hex = j is Map ? '${j['hex'] ?? ''}'.trim().replaceFirst(RegExp(r'^#+'), '').toLowerCase() : '';
    return RegExp(r'^[0-9a-f]{6}$').hasMatch(hex) ? hex : '';
  } on Object {
    return '';
  }
}

int _tonightsWheelSlot(String model, ModelCaps caps, String hex) {
  final target = hex.isEmpty ? 'ffaa55' : hex;
  final List<WheelColor> wheel;
  if (psEq(model, model140)) {
    wheel = wheel140;
  } else if (psEq(model, model251)) {
    wheel = wheel251;
  } else {
    wheel = [
      for (final s in caps.slots)
        if (_fxSlotHex.where((e) => s.n.toLowerCase().contains(e.$1)).firstOrNull case final e?) WheelColor(name: s.n, value: s.v, hex: e.$2),
    ];
  }
  return nearestWheel(wheel, target)?.value ?? -1;
}

/// The show's heads as the effects see them, and the groups offered: all of
/// them, the moving heads, the colour mixing ones, multi-cell pixel fixtures,
/// and each model. A group of several fixtures with no ids of their own is
/// left out, as Looks does.
(FxRig, List<FxGroup>) effectsRig(ShowEnv env, {String? settingsFolder}) {
  final rig = looksRig(env);
  final tonight = _tonightsHex(env);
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

    int openWheelSlot() {
      for (final slot in caps.slots) {
        final name = slot.n.toLowerCase();
        if (name.contains('open') || name.contains('white')) return slot.v;
      }
      return 0;
    }

    List<int> all(String n) => [...?byName[n]];
    final firstPrism = caps.prisms.isEmpty ? null : caps.prisms.first;
    final head = FxHead(
      id: h.id,
      firstChannel: h.addr - 1,
      channelCount: caps.chans.length,
      pan: one(['pan']),
      upan: one(['upan', 'pan_fine', 'pan fine']),
      tilt: one(['tilt']),
      utilt: one(['utilt', 'tilt_fine', 'tilt fine']),
      zoom: caps.zoom < 0 ? -1 : h.addr - 1 + caps.zoom,
      focus: caps.focus < 0 ? -1 : h.addr - 1 + caps.focus,
      prism: firstPrism == null ? -1 : h.addr - 1 + firstPrism.ix,
      prismOn: firstPrism?.on ?? 128,
      prismOff: 0,
      colourWheel: caps.wheel < 0 ? -1 : h.addr - 1 + caps.wheel,
      colourWheelOpen: openWheelSlot(),
      colourWheelTonight: caps.wheel < 0 ? -1 : _tonightsWheelSlot(h.model, caps, tonight),
      shutter: caps.shut == null ? one(['shutter']) : h.addr - 1 + caps.shut!.ix,
      shutterOpen: caps.shut?.open ?? 255,
      shutterClosed: caps.shut?.closed ?? 0,
      strobe: one(['strobe', 'strobe_dimmer', 'strobe_effect']),
      dim: one(['dimmer', 'master_dimmer', 'intensity']),
      udim: one(['udimmer', 'dimmer_fine', 'dimmer fine']),
      red: all('red'),
      green: all('green'),
      blue: all('blue'),
      white: all('white'),
      amber: all('amber'),
      uv: all('uv'),
    );
    if (!head.dims && !head.moves && head.shutter < 0) continue;
    models.putIfAbsent(h.model, () => []).add(heads.length);
    heads.add(head);
  }
  final groups = <String, List<int>>{};
  final out = <FxGroup>[];
  void add(String key, String name, List<int> ix) {
    if (ix.isEmpty) return;
    groups[key] = ix;
    out.add(
      FxGroup(
        key: key,
        name: name,
        heads: ix.length,
        moves: ix.any((i) => heads[i].moves),
        color: ix.any((i) => heads[i].color),
        wheel: ix.any((i) => heads[i].hasWheel),
        zoom: ix.any((i) => heads[i].hasZoom),
        prism: ix.any((i) => heads[i].hasPrism),
        pixels: ix.any((i) => heads[i].hasPixels),
      ),
    );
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
  add('pixels', 'Multi-cell pixels', [
    for (final i in every)
      if (heads[i].hasPixels) i,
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
  final pixelCells = settingsFolder == null ? const <String, List<({double x, double y})>>{} : resolvePixelCells(env, settingsFolder);
  return (
    FxRig(
      heads: heads,
      groups: groups,
      masters: _masters(env, rig, capsOf),
      rightSide: layout.rightSide,
      aroundGroups: aroundGroups,
      tonightsHex: tonight,
      pixelCells: pixelCells,
    ),
    out,
  );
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
  EffectsControl({required this.show, required String settingsFolder, required this.player, this.workspaceSettings}) : _settingsFolder = settingsFolder {
    reloadWorkspace();
  }

  /// Reloads the configured effects and invalidates the fixture group cache.
  void reloadWorkspace() {
    _next = fxLegacySlotCount + 1;
    _rigKey = '';
    _slots = _read();
  }

  /// The show. Throws `ToolError` when there is none.
  final ShowEnv Function() show;
  final String _settingsFolder;
  final String Function()? workspaceSettings;
  String get settingsFolder => workspaceSettings?.call() ?? _settingsFolder;

  /// The SX Player, or null when the area isn't there.
  final PlayerControl? Function() player;

  late List<FxSlot> _slots;
  int _next = fxLegacySlotCount + 1;
  FxRig? _rig;
  var _groups = const <FxGroup>[];
  var _rigError = '';
  String _rigKey = '';

  List<FxSlot> get slots => List.unmodifiable(_slots);

  FxSlot? slotById(String id) => _slots.where((slot) => slot.id == id).firstOrNull;

  List<FxSlot?> get legacyBank => [for (var i = 1; i <= fxLegacySlotCount; i++) slotById(fxSlotId(i))];

  /// The groups' keys in order, for the APC40's heads knob.
  List<String> get groupKeys {
    if (_rigKey.isEmpty) _loadRig();
    return [for (final g in _groups) g.key];
  }

  List<FxSlot> _read() {
    final out = [for (var i = 1; i <= fxLegacySlotCount; i++) FxSlot(id: fxSlotId(i))];
    try {
      final j = jsonDecode(readText(effectsFile(settingsFolder).path));
      if (j is Map<String, Object?>) {
        final saved = j.list('slots', FxSlot.fromJson);
        if (j.integer('version') == 2) {
          final slots = <FxSlot>[];
          final ids = <String>{};
          for (final slot in saved.take(fxMaxSlots)) {
            if (!_effectId.hasMatch(slot.id) || !ids.add(slot.id)) continue;
            final number = int.parse(slot.id.substring(3));
            if (number >= _next) _next = number + 1;
            slots.add(slot.copyWith(on: false));
          }
          if (j.integer('next') > _next) _next = j.integer('next');
          return slots;
        }
        for (var i = 0; i < out.length && i < saved.length; i++) {
          out[i] = saved[i].copyWith(id: out[i].id, on: false);
        }
      }
    } on Object {
      // none yet, or unreadable: the defaults
    }
    return out;
  }

  void _save() => _write(_slots, _next);

  void _write(List<FxSlot> nextSlots, int nextId) {
    Directory(settingsFolder).createSync(recursive: true);
    final j = _config(nextSlots, nextId);
    writeTextSafely(effectsFile(settingsFolder).path, const JsonEncoder.withIndent('  ').convert(j), bom: false);
    _saveTimer?.cancel();
  }

  Json _config(List<FxSlot> slots, int nextId) => {
    'version': 2,
    'next': nextId,
    'slots': [for (final s in slots) s.copyWith(on: false).toJson()],
  };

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
          for (final f in dir.listSync().whereType<File>().where(isShowInput)) f.lastModifiedSync().microsecondsSinceEpoch,
        for (final rel in ['Editor/2DView/fixtures.ini', 'rig_state.json', 'rig_test.json', 'rig_layout.json', 'tonights_color.json'])
          if (env.file(rel).existsSync()) env.file(rel).lastModifiedSync().microsecondsSinceEpoch,
        if (pixelMapFile(settingsFolder).existsSync()) pixelMapFile(settingsFolder).lastModifiedSync().microsecondsSinceEpoch,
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

  /// Forces a rig reload (e.g. after Tonight's Color or 2D pixel map edits)
  /// and pushes the updated rig to the running SX Player.
  void refreshRig() {
    _rigKey = '';
    if (_loadRig()) _push(withRig: true);
  }

  /// What the Effects tab shows.
  FxInfo info() {
    if (_loadRig()) _push(withRig: true);
    return FxInfo(
      slots: slots,
      groups: _groups,
      playing: player()?.running ?? false,
      error: _rigError,
      revision: configurationRevision(_config(_slots, _next)),
    );
  }

  int _index(Object? target) {
    final id = switch (target) {
      final String id => id,
      final int n when n >= 0 && n < fxLegacySlotCount => fxSlotId(n + 1),
      _ => '',
    };
    return _slots.indexWhere((slot) => slot.id == id);
  }

  FxInfo _replace(List<FxSlot> value, {int? next, bool save = true}) {
    final nextId = next ?? _next;
    if (save) _write(value, nextId);
    _slots = value;
    _next = nextId;
    final fresh = _loadRig();
    _push(withRig: fresh);
    return info();
  }

  FxInfo add() {
    if (_slots.length >= fxMaxSlots) throw ToolError('At most $fxMaxSlots effects can be saved.');
    return _replace([..._slots, FxSlot(id: fxSlotId(_next))], next: _next + 1);
  }

  FxInfo delete(String id) {
    if (slotById(id) == null) throw ToolError('This effect was removed. Reload the Effects tab.');
    return _replace(_slots.where((slot) => slot.id != id).toList());
  }

  FxInfo reorder(List<String> ids) {
    final byId = {for (final slot in _slots) slot.id: slot};
    if (ids.length != byId.length || ids.toSet().length != ids.length || !byId.keys.toSet().containsAll(ids)) {
      throw ToolError('The effect slots changed. Reload the Effects tab.');
    }
    return _replace([for (final id in ids) byId[id]!]);
  }

  /// Numeric requests refer to the migrated slots, even after a reorder.
  FxInfo set(Object? target, FxSlot slot, {bool keepOn = false}) {
    final n = _index(target);
    if (n < 0) throw ToolError('This effect was removed. Reload the Effects tab.');
    final was = _slots[n];
    final now = slot.copyWith(id: was.id, on: keepOn ? was.on : slot.on);
    return _replace([..._slots]..[n] = now, save: was.copyWith(on: false) != now.copyWith(on: false));
  }

  /// Changes slot [target] with [change], for the APC40's knobs and pads. A knob
  /// sends many changes a second: the file is written once it stops.
  void change(Object? target, FxSlot Function(FxSlot) change) {
    final n = _index(target);
    if (n < 0) return;
    final was = _slots[n];
    final now = _slots[n] = change(was).copyWith(id: was.id);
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
