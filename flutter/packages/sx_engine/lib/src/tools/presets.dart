import 'dart:convert';
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import '../ps_compat.dart';
import '../show/file_edits.dart';
import '../show/movers.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'color.dart';
import 'effects.dart';
import 'looks.dart';
import 'scene_edit/scene_text.dart';

// PRESETS: named colours, positions and beam looks, kept per show in
// sx_presets.json. Cues, hotkeys and the drop engine point at them by id, so
// changing a preset changes everything that uses it. This file keeps the
// book and works out what a preset puts out on the rig; the SX Player plays
// that as a layer over the scenes. ShowXpress never reads the file.
// New in SX Studio.

const presetBookFile = 'sx_presets.json';

/// The starter presets: a name, its kind, and the BEAM scene it is taken from.
const presetStarters = [
  (name: 'FAN', kind: 'position', scene: 'BEAM FAN'),
  (name: 'CURTAIN', kind: 'position', scene: 'BEAM CURTAIN'),
  (name: 'CROSS', kind: 'position', scene: 'BEAM CROSS'),
  (name: 'WALL', kind: 'position', scene: 'BEAM WALL'),
  (name: 'Tight beam', kind: 'beam', scene: 'BEAM FAN'),
  (name: 'Prism wall', kind: 'beam', scene: 'BEAM WALL'),
];

typedef _Book = ({int rev, int next, List<Preset> presets});

_Book _read(ShowEnv env) => _decodeBook(fileBytes(env.path(presetBookFile)));

_Book _decodeBook(List<int>? bytes) {
  final text = bytes == null ? '' : utf8.decode(bytes, allowMalformed: true);
  if (text.trim().isEmpty) return (rev: 0, next: 1, presets: const []);
  try {
    final j = jsonDecode(text);
    if (j is! Map) throw const FormatException();
    final m = j.cast<String, Object?>();
    final items = [
      for (final preset in m.list('presets', Preset.fromJson))
        if (preset.id.isNotEmpty && !preset.builtIn && preset.id != presetWhite && preset.id != presetTonight) preset,
    ];
    var next = m.integer('next');
    for (final item in items) {
      final number = int.tryParse(item.id.startsWith('p') ? item.id.substring(1) : '') ?? 0;
      if (number >= next) next = number + 1;
    }
    return (rev: m.integer('rev'), next: next < 1 ? 1 : next, presets: items);
  } on FormatException {
    throw ToolError("$presetBookFile in the show folder can't be read. NOTHING was changed.");
  }
}

String _bookText(_Book b) => const JsonEncoder.withIndent('  ').convert({
  'rev': b.rev,
  'next': b.next,
  'presets': [for (final p in b.presets) p.toJson()],
});

void _write(ShowEnv env, _Book b) => writeTextSafely(env.path(presetBookFile), _bookText(b), bom: false);

/// Tonight's Color as saved by the Tonight's Color tab, or null.
String? _tonight(ShowEnv env) {
  final f = env.file('tonights_color.json');
  if (!f.existsSync()) return null;
  try {
    final j = jsonDecode(readText(f.path));
    final hex = j is Map ? '${j['hex'] ?? ''}'.toLowerCase() : '';
    return RegExp(r'^[0-9a-f]{6}$').hasMatch(hex) ? hex : null;
  } on FormatException {
    return null;
  }
}

/// The two colour presets every show has.
List<Preset> builtInPresets(ShowEnv env) {
  final t = _tonight(env);
  return [
    const Preset(id: presetWhite, name: 'White', kind: 'color', hex: 'ffffff', builtIn: true),
    Preset(id: presetTonight, name: t == null ? "Tonight's Color (not set yet)" : "Tonight's Color", kind: 'color', hex: t ?? 'ffffff', builtIn: true),
  ];
}

/// Every preset, by id: the built-ins and the show's own.
Map<String, Preset> presetsById(ShowEnv env) => {
  for (final p in [...builtInPresets(env), ..._read(env).presets]) p.id: p,
};

/// What the Presets screen shows. Writes nothing.
PresetBook presetBook(ShowEnv env, {String? settingsFolder}) {
  final b = _read(env);
  var groups = const <FxGroup>[];
  var error = '';
  try {
    groups = effectsRig(env, settingsFolder: settingsFolder).$2;
  } on ToolError catch (e) {
    error = e.message;
  }
  final have = {for (final p in b.presets) '${p.kind}|${p.name.toLowerCase()}'};
  return PresetBook(
    rev: b.rev,
    presets: [...builtInPresets(env), ...b.presets],
    groups: groups,
    starters: [
      for (final s in presetStarters)
        if (!have.contains('${s.kind}|${s.name.toLowerCase()}') && env.file('scenes/${s.scene}.scex').existsSync()) s.name,
    ],
    error: error,
  );
}

_Book _forSave(_Book b, int rev) {
  if (rev != b.rev) throw ToolError('The presets were changed on another screen. Reload to see them. NOTHING was changed.');
  return b;
}

void _checkName(List<Preset> ps, Preset p) {
  if (p.name.isEmpty) throw ToolError('Give the preset a name. NOTHING was changed.');
  final clash = ps.where((o) => o.id != p.id && o.kind == p.kind && o.name.toLowerCase() == p.name.toLowerCase()).firstOrNull;
  if (clash != null) throw ToolError('There is already a ${presetKinds[p.kind]!.toLowerCase()} preset called ${clash.name}. NOTHING was changed.');
}

/// Adds [p] (an empty id makes a new one) or changes the preset with its id.
/// [rev] is the revision the screen edited from: an older one is refused.
PresetBook presetSave(ShowEnv env, int rev, Preset p, {String? settingsFolder}) {
  final draft = presetSaveDraft(env, rev, p);
  applyFileEdits([draft.edit]);
  return presetBook(env, settingsFolder: settingsFolder);
}

/// Stages a validated preset save so it can be reviewed with linked scenes.
({Preset preset, FileEdit edit}) presetSaveDraft(ShowEnv env, int rev, Preset p) {
  final path = env.path(presetBookFile);
  final before = fileBytes(path);
  final b = _forSave(_decodeBook(before), rev);
  if (p.builtIn || p.id == presetWhite || p.id == presetTonight) {
    throw ToolError("${p.name.isEmpty ? 'That preset' : p.name} is built in and can't be changed. NOTHING was changed.");
  }
  final list = [...b.presets];
  var next = b.next;
  final Preset fixed;
  if (p.id.isEmpty) {
    fixed = Preset.fromJson({...p.toJson(), 'id': 'p${next++}'});
    _checkName(list, fixed);
    list.add(fixed);
  } else {
    final i = list.indexWhere((o) => o.id == p.id);
    if (i < 0) throw ToolError('That preset is gone. Reload to see the presets. NOTHING was changed.');
    if (list[i].kind != p.kind) throw ToolError("A preset can't change its kind. NOTHING was changed.");
    fixed = Preset.fromJson(p.toJson());
    _checkName(list, fixed);
    list[i] = fixed;
  }
  return (preset: fixed, edit: FileEdit(path, before, utf8.encode(_bookText((rev: b.rev + 1, next: next, presets: list)))));
}

/// Deletes the preset [id]. Cues that point at it keep the id and show it as missing.
PresetBook presetDelete(ShowEnv env, int rev, String id, {String? settingsFolder}) {
  final b = _forSave(_read(env), rev);
  if (id == presetWhite || id == presetTonight) throw ToolError("Built-in presets can't be deleted. NOTHING was changed.");
  final list = [...b.presets];
  final n = list.length;
  list.removeWhere((p) => p.id == id);
  if (list.length == n) throw ToolError('That preset is gone. Reload to see the presets. NOTHING was changed.');
  _write(env, (rev: b.rev + 1, next: b.next, presets: list));
  return presetBook(env, settingsFolder: settingsFolder);
}

/// Adds the starter presets named in [names] (every one the show can still
/// add when empty), each taken from step 1 of its BEAM scene.
PresetBook presetStartersAdd(ShowEnv env, int rev, List<String> names, {String? settingsFolder}) {
  final b = _forSave(_read(env), rev);
  final book = presetBook(env, settingsFolder: settingsFolder);
  final want = names.isEmpty ? book.starters : [for (final n in names) n];
  final list = [...b.presets];
  final added = <String>[];
  PresetRig? rig;
  var next = b.next;
  for (final s in presetStarters) {
    if (!want.any((n) => n.toLowerCase() == s.name.toLowerCase()) || !book.starters.contains(s.name)) continue;
    var p = presetFromScene(env, s.kind, 'movers', s.scene, settingsFolder: settingsFolder);
    if (s.kind == 'beam' && psEq(s.name, 'Prism wall')) {
      p = _completePrismWall(rig ??= presetRig(env, settingsFolder: settingsFolder), p);
    }
    list.add(p.copyWith(id: 'p${next++}', name: s.name));
    added.add(s.name);
  }
  if (added.isEmpty) throw ToolError('No starter presets to add. NOTHING was changed.');
  _write(env, (rev: b.rev + 1, next: next, presets: list));
  return presetBook(env, settingsFolder: settingsFolder);
}

/// Fills in any mover model in the preset's group that has zoom and a prism
/// using that model's own channel values, so Prism wall covers models absent
/// from BEAM WALL.scex (such as the 251SR).
Preset _completePrismWall(PresetRig rig, Preset p) {
  final beam = {for (final e in p.beam.entries) e.key: Map<String, int>.from(e.value)};
  final refZoom = beam.values.map((m) => m['zoom']).whereType<int>().firstOrNull ?? 243;
  for (final h in _inGroup(rig, p.group)) {
    if (h.caps.zoom < 0 || h.caps.prisms.isEmpty) continue;
    if (beam.keys.any((m) => psEq(m, h.model))) continue;
    beam[h.model] = {
      'zoom': refZoom,
      'prism': h.caps.prisms.first.on,
      if (h.caps.prisms.length > 1) 'prism2': 0,
      if (h.caps.gobo >= 0) 'gobo': 0,
      if (h.caps.frost >= 0) 'frost': 0,
      if (h.caps.shut case final shut?) 'shutter': shut.open,
    };
  }
  return p.copyWith(beam: beam);
}

// ------------------------------------------------------------------ the rig

/// One head as presets see it: its fixture id, model, DMX start address and what its model can do.
typedef PresetHead = ({String id, String model, int addr, ModelCaps caps});

/// The show's heads and the Effects tab's groups (key to head ids).
typedef PresetRig = ({List<PresetHead> heads, Map<String, List<String>> groups});

/// Reads the rig the presets work on.
PresetRig presetRig(ShowEnv env, {String? settingsFolder}) {
  final rig = looksRig(env);
  ModelCaps? capsOf(String model) => rig.models[model] ?? rig.models.entries.where((e) => psEq(e.key, model)).firstOrNull?.value;
  final heads = <PresetHead>[
    for (final h in rig.heads)
      if (capsOf(h.model) case final caps?) (id: h.id, model: h.model, addr: h.addr, caps: caps),
  ];
  final (fx, _) = effectsRig(env, settingsFolder: settingsFolder);
  return (
    heads: heads,
    groups: {
      for (final e in fx.groups.entries) e.key: [for (final i in e.value) fx.heads[i].id],
    },
  );
}

List<PresetHead> _inGroup(PresetRig rig, String group) {
  if (group.isEmpty) return rig.heads;
  final ids = rig.groups[group];
  if (ids == null) throw ToolError('There is no group called $group. NOTHING was changed.');
  final set = ids.toSet();
  return [
    for (final h in rig.heads)
      if (set.contains(h.id)) h,
  ];
}

/// The channel of [caps] with one of [names] (lowercase, `#2` ignored), or -1.
int presetChannel(ModelCaps caps, List<String> names) {
  for (final n in names) {
    for (final c in caps.chans) {
      if (c.name.replaceFirst(RegExp(r'#\d+$'), '').trim().toLowerCase() == n) return c.ix;
    }
  }
  return -1;
}

/// Where each beam part sits on [caps], -1 when the model has none.
Map<String, int> _beamChans(ModelCaps caps) => {
  'zoom': caps.zoom,
  'focus': caps.focus,
  'prism': caps.prisms.isNotEmpty ? caps.prisms[0].ix : -1,
  'prism2': caps.prisms.length > 1 ? caps.prisms[1].ix : -1,
  'gobo': caps.gobo,
  'frost': caps.frost,
  'shutter': caps.shut?.ix ?? -1,
};

/// How a colour-wheel slot's name looks, for models SX Studio has no calibrated wheel for.
const _slotHex = [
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

/// The wheel [h] colours from: SX Studio's calibrated 140SR and 251SR wheels,
/// else the slots of its definition that have a colour name.
List<WheelColor> _wheel(PresetHead h) {
  if (psEq(h.model, model140)) return wheel140;
  if (psEq(h.model, model251)) return wheel251;
  return [
    for (final s in h.caps.slots)
      if (_slotHex.where((e) => s.n.toLowerCase().contains(e.$1)).firstOrNull case final e?) WheelColor(name: s.n, value: s.v, hex: e.$2),
  ];
}

/// What [p] puts out on the rig: DMX channel (1-based) to value, and the
/// heads of its group it can't work on (no wheel or mixing for a colour, no
/// saved spot for a position, nothing saved for its model for a beam).
PresetOutput presetOutput(PresetRig rig, Preset p) {
  final out = <int, int>{}, skipped = <String>[];
  for (final h in _inGroup(rig, p.group)) {
    final base = h.addr; // 1-based channel of the head's channel 0
    final before = out.length;
    switch (p.kind) {
      case 'color':
        final wheel = h.caps.wheel >= 0 ? _wheel(h) : const <WheelColor>[];
        if (wheel.isNotEmpty) {
          out[base + h.caps.wheel] = nearestWheel(wheel, p.hex)!.value;
        } else if (['red', 'green', 'blue'].every((c) => h.caps.rgb[c]?.isNotEmpty ?? false)) {
          final mix = washMix(p.hex, hasWhite: h.caps.rgb['white']?.isNotEmpty ?? false);
          for (final c in ['red', 'green', 'blue', 'white', 'amber', 'uv']) {
            for (final ix in h.caps.rgb[c] ?? const <int>[]) {
              out[base + ix] = mix[c] ?? 0;
            }
          }
        }
      case 'position':
        final pos = p.heads[h.id];
        final pan = presetChannel(h.caps, ['pan']), tilt = presetChannel(h.caps, ['tilt']);
        if (pos != null && pan >= 0 && tilt >= 0) {
          out[base + pan] = pos.pan >> 8;
          out[base + tilt] = pos.tilt >> 8;
          final upan = presetChannel(h.caps, ['upan', 'pan_fine', 'pan fine']), utilt = presetChannel(h.caps, ['utilt', 'tilt_fine', 'tilt fine']);
          if (upan >= 0) out[base + upan] = pos.pan & 255;
          if (utilt >= 0) out[base + utilt] = pos.tilt & 255;
        }
      case 'beam':
        final parts = p.beam.entries.where((e) => psEq(e.key, h.model)).firstOrNull?.value;
        if (parts != null) {
          final at = _beamChans(h.caps);
          for (final MapEntry(key: part, :value) in parts.entries) {
            final ix = at[part] ?? -1;
            if (ix >= 0) out[base + ix] = value;
          }
        }
    }
    if (out.length == before) skipped.add(h.id);
  }
  return PresetOutput(channels: out, skipped: skipped);
}

/// Reads pan and tilt from a sampled output or resolved 3D aim.
Preset presetPosition(PresetRig rig, String group, int? Function(int) read, {PresetTarget? target}) {
  final positions = <String, PresetPos>{};
  for (final h in _inGroup(rig, group)) {
    int? value(List<String> names) {
      final offset = presetChannel(h.caps, names);
      return offset < 0 ? null : read(h.addr + offset);
    }

    final pan = value(['pan']), tilt = value(['tilt']);
    if (pan == null || tilt == null) continue;
    final panFine = value(['upan', 'pan_fine', 'pan fine']), tiltFine = value(['utilt', 'tilt_fine', 'tilt fine']);
    positions[h.id] = PresetPos((pan << 8) + (panFine ?? 0), (tilt << 8) + (tiltFine ?? 0));
  }
  if (positions.isEmpty) throw ToolError('No moving heads in this group have a position.');
  return Preset(id: '', kind: 'position', group: group, heads: positions, target: target);
}

/// Captures the actual output patch rather than assuming current fixture addresses.
Preset presetPositionFromFrame(PresetRig rig, String group, Map<String, int> addresses, Uint8List frame) {
  final patched = (
    heads: [
      for (final h in rig.heads)
        if (addresses[h.id] case final address?) (id: h.id, model: h.model, addr: address, caps: h.caps),
    ],
    groups: rig.groups,
  );
  return presetPosition(patched, group, (address) => address > 0 && address <= frame.length ? frame[address - 1] : null);
}

/// A new, unsaved preset of [kind] for [group], from step 1 of [scene] (its
/// name, with or without `.scex`). A position takes each head's pan and tilt,
/// a beam the first head of each model's beam parts.
Preset presetFromScene(ShowEnv env, String kind, String group, String scene, {String? settingsFolder}) {
  if (kind != 'position' && kind != 'beam') throw ToolError('Only positions and beams can be taken from a scene. NOTHING was changed.');
  final name = scene.trim().replaceFirst(RegExp(r'\.scex$', caseSensitive: false), '');
  if (RegExp(r'[/\\:]').hasMatch(name)) throw ToolError('Choose a scene from the current show.');
  final f = env.file('scenes/$name.scex');
  if (name.isEmpty || !f.existsSync()) throw ToolError("There is no scene called '$name'. NOTHING was changed.");
  final sc = SxsScene.read(readText(f.path));
  if (!sc.ok || sc.steps.isEmpty) throw ToolError("$name can't be read. NOTHING was changed.");
  final step = sc.steps.first;
  final rig = presetRig(env, settingsFolder: settingsFolder);
  final heads = <String, PresetPos>{};
  final beam = <String, Map<String, int>>{};
  for (final h in _inGroup(rig, group)) {
    final fx = step.fx.where((x) => x.id == h.id).firstOrNull;
    if (fx == null) continue;
    int at(int ix) => ix < 0 ? -1 : (fx.ch.where((c) => c.ix == ix).firstOrNull?.v ?? -1);
    if (kind == 'position') {
      final pan = at(presetChannel(h.caps, ['pan'])), tilt = at(presetChannel(h.caps, ['tilt']));
      if (pan < 0 || tilt < 0) continue;
      final upan = at(presetChannel(h.caps, ['upan', 'pan_fine', 'pan fine'])), utilt = at(presetChannel(h.caps, ['utilt', 'tilt_fine', 'tilt fine']));
      heads[h.id] = PresetPos(pan * 256 + (upan < 0 ? 0 : upan), tilt * 256 + (utilt < 0 ? 0 : utilt));
    } else if (!beam.keys.any((m) => psEq(m, h.model))) {
      final parts = <String, int>{
        for (final MapEntry(key: part, value: ix) in _beamChans(h.caps).entries)
          if (at(ix) >= 0) part: at(ix),
      };
      if (parts.isNotEmpty) beam[h.model] = parts;
    }
  }
  if (heads.isEmpty && beam.isEmpty) throw ToolError('$name has nothing for this group on step 1. NOTHING was changed.');
  return Preset(id: '', name: name, kind: kind, group: group, heads: heads, sourceScene: kind == 'position' ? name : null, beam: beam);
}
