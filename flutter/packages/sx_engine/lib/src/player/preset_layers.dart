import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart';
import '../show/show_env.dart';
import '../tools/presets.dart';

/// An address and optional fine byte, both zero-based.
typedef _Field = (int coarse, int fine);
typedef _Mix = ({double gain, double offset});
const _identity = (gain: 1.0, offset: 0.0);

/// Fades an override on top of a changing scene. An unowned channel is the
/// live input for the frame, including throughout a release.
class _Track {
  Map<_Field, _Mix> _from = const {}, _to = const {};
  double _at = 0, _ms = 0;
  Set<int> snap = const {};
  bool get active => _from.isNotEmpty || _to.isNotEmpty;

  void set(Map<_Field, _Mix> target, double now, double fadeS) {
    if (target.length == _to.length && target.entries.every((e) => _to[e.key] == e.value)) return;
    _from = fadeS > 0 ? _atTime(now) : const {};
    _to = target;
    _at = now;
    _ms = fadeS * 1000;
  }

  void clear() {
    _from = _to = const {};
    _ms = 0;
  }

  Map<_Field, _Mix> _atTime(double now) {
    if (_ms <= 0 || now - _at >= _ms) {
      _from = const {};
      return _to;
    }
    final t = ((now - _at) / _ms).clamp(0.0, 1.0);
    final out = <_Field, _Mix>{};
    for (final key in {..._from.keys, ..._to.keys}) {
      final a = _from[key] ?? _identity, b = _to[key] ?? _identity;
      if (snap.contains(key.$1)) {
        out[key] = t < .5 ? a : b;
        continue;
      }
      out[key] = (gain: a.gain + (b.gain - a.gain) * t, offset: a.offset + (b.offset - a.offset) * t);
    }
    return out;
  }

  void apply(Uint8List frame, double now, {List<List<int>> directColour = const []}) {
    final values = _atTime(now);
    if (values.isEmpty) return;
    int peak(List<int> group) => group.fold(0, (peak, ch) => math.max(peak, frame[ch]));
    final colourLevels = [
      for (final group in directColour)
        if (group.any((ch) => values.containsKey((ch, -1)))) (group, peak(group)),
    ];
    for (final e in values.entries) {
      final (coarse, fine) = e.key;
      final combined = fine < 0 ? frame[coarse] : (frame[coarse] << 8) | frame[fine];
      final value = (combined * e.value.gain + e.value.offset).round().clamp(0, fine < 0 ? 255 : 65535);
      frame[coarse] = fine < 0 ? value : value >> 8;
      if (fine >= 0) frame[fine] = value & 255;
    }
    // Some RGB fixtures have no intensity channel. Keep their scene brightness
    // when changing palette, so idle colour hold cannot light a dark fixture.
    for (final (group, level) in colourLevels) {
      final after = peak(group);
      if (after <= 0 || after == level) continue;
      for (final ch in group) {
        frame[ch] = (frame[ch] * level / after).round();
      }
    }
  }
}

/// A player's preset catalog is sent across the isolate boundary as data.
/// All filesystem reads happen on the engine isolate.
class PresetPlayback {
  PresetPlayback(this.rig, this.book, {this.zoomAtTight = const {}});

  final PresetRig rig;
  final Map<String, Preset> book;
  final Map<int, int> zoomAtTight;

  late final _pairs = <int, int>{
    for (final h in rig.heads) ...{
      for (final axis in [
        (['pan'], ['upan', 'pan_fine', 'pan fine']),
        (['tilt'], ['utilt', 'tilt_fine', 'tilt fine']),
        (['dimmer', 'master_dimmer', 'intensity'], ['udimmer', 'dimmer_fine', 'dimmer fine']),
      ])
        if (presetChannel(h.caps, axis.$1) case final coarse when coarse >= 0)
          if (presetChannel(h.caps, axis.$2) case final fine when fine >= 0) h.addr + coarse: h.addr + fine,
    },
  };

  late final _directColour = <List<int>>[
    for (final h in rig.heads)
      if (presetChannel(h.caps, ['dimmer', 'master_dimmer', 'intensity']) < 0)
        [
          for (final offset in h.caps.rgb.values.expand((channels) => channels).toSet())
            if (h.addr + offset > 0 && h.addr + offset <= dmxFrameSize) h.addr + offset - 1,
        ],
  ];

  late final snapChannels = {
    for (final h in rig.heads)
      for (final ix in [h.caps.wheel, ...h.caps.gobos, for (final prism in h.caps.prisms) prism.ix, h.caps.shut?.ix ?? -1])
        if (ix >= 0) h.addr + ix - 1,
  };

  Map<_Field, _Mix> _fields(Map<int, int> channels) {
    final out = <_Field, _Mix>{}, consumed = <int>{};
    for (final MapEntry(key: coarse, value: fine) in _pairs.entries) {
      if (coarse < 1 || coarse > dmxFrameSize || fine < 1 || fine > dmxFrameSize) continue;
      if (channels[coarse] case final high?) {
        if (channels[fine] case final low?) {
          out[(coarse - 1, fine - 1)] = (gain: 0, offset: (high * 256 + low).toDouble());
          consumed.addAll([coarse, fine]);
        }
      }
    }
    for (final MapEntry(key: ch, :value) in channels.entries) {
      if (ch >= 1 && ch <= dmxFrameSize && !consumed.contains(ch)) out[(ch - 1, -1)] = (gain: 0, offset: value.toDouble());
    }
    return out;
  }

  Map<int, int> resolve(Preset preset) {
    try {
      return presetOutput(rig, preset).channels;
    } on ToolError {
      // A group that disappeared from the current rig contributes no channels.
      return const {};
    }
  }
}

/// The preset, preview and drop overlays, between scene fades and live effects.
class PlayerPresetLayers {
  PresetPlayback _catalog = PresetPlayback((heads: [], groups: {}), {});
  final _cues = _Track(), _preview = _Track(), _drop = _Track(), _levels = _Track();
  List<PresetRef> _cueRefs = const [];
  final _hotkeys = <String, List<PresetRef>>{};
  List<String> get hotkeysOn => _hotkeys.keys.toList();
  List<PresetRef> get playing => [
    for (final ref in [..._cueRefs, ..._hotkeys.values.expand((refs) => refs)])
      if (_catalog.book.containsKey(ref.preset)) ref,
  ];
  Preset? _draft;
  double _previewUntil = 0;
  DropState _dropState = const DropState();
  Set<int> _palette = const {};
  Set<int> _dropLitDirect = const {};

  bool get active => _cues.active || _preview.active || _drop.active || _levels.active;
  Set<int> get paletteChannels => _palette;

  void catalog(PresetPlayback next, double now) {
    _catalog = next;
    _cues.snap = _drop.snap = next.snapChannels;
    _refreshCue(now, 0);
    _refreshDrop(now, 0);
    if (_draft case final draft?) _preview.set(_catalog._fields(_catalog.resolve(draft)), now, 0);
  }

  void cue(List<PresetRef> refs, double now, double fadeS) {
    _cueRefs = refs;
    _refreshCue(now, fadeS);
  }

  /// Toggles a hotkey's own preset overlay. A later hotkey wins on shared channels.
  bool? hotkey(String key, List<PresetRef> refs, double now, double fadeS, {bool? on}) {
    final wasOn = _hotkeys.remove(key) != null;
    final turningOff = on == null ? wasOn : !on;
    if (!turningOff) {
      if (!refs.any((ref) => _catalog.book.containsKey(ref.preset))) return null;
      _hotkeys[key] = refs;
    }
    _refreshCue(now, fadeS);
    return turningOff;
  }

  void syncHotkeys(List<Hotkey> keys, double now) {
    final refs = {
      for (final key in keys)
        if (key.does == 'looks' && key.presets.isNotEmpty) key.key: key.presets,
    };
    // a moment of the night keeps its presets until the night moves on
    _hotkeys.removeWhere((key, _) => !key.startsWith(nightStackPrefix) && !refs.containsKey(key));
    _hotkeys.updateAll((key, old) => refs[key] ?? old);
    _refreshCue(now, 0);
  }

  void _refreshCue(double now, double fadeS) => _cues.set(
    _catalog._fields({
      for (final ref in playing)
        if (_catalog.book[ref.preset] case final preset?) ..._catalog.resolve(ref.group.isEmpty ? preset : preset.copyWith(group: ref.group)),
    }),
    now,
    fadeS,
  );

  void preview(Preset? draft, double now, {required int leaseMs}) {
    _draft = draft;
    _previewUntil = now + leaseMs;
    _preview.set(draft == null ? const {} : _catalog._fields(_catalog.resolve(draft)), now, 0);
  }

  void drop(DropState state, double now) {
    _dropState = state;
    _refreshDrop(now, state.fadeS);
  }

  Iterable<PresetHead> _dropHeads(DropState state) {
    final groups = <String>[
      if (_catalog.book[state.position] case final preset? when preset.kind == 'position') preset.group,
      if (_catalog.book[state.beam] case final preset? when preset.kind == 'beam') preset.group,
    ];
    if (groups.isEmpty) {
      final colour = _catalog.book[state.colour];
      if (colour != null && colour.kind == 'color' && colour.group.isNotEmpty) {
        groups.add(colour.group);
      } else if (_catalog.rig.groups.containsKey('movers')) {
        groups.add('movers');
      } else {
        return _catalog.rig.heads;
      }
    }
    if (groups.any((group) => group.isEmpty)) return _catalog.rig.heads;
    final ids = {for (final group in groups) ...?_catalog.rig.groups[group]};
    return _catalog.rig.heads.where((head) => ids.contains(head.id));
  }

  void _refreshDrop(double now, double fadeS) {
    Map<int, int> channels(String id, String kind, {bool everyHead = false}) {
      final preset = _catalog.book[id];
      if (preset == null || preset.kind != kind) return const {};
      return _catalog.resolve(everyHead ? preset.copyWith(group: '') : preset);
    }

    final state = _dropState;
    final color = channels(!state.idle && state.white ? presetWhite : state.colour, 'color', everyHead: true);
    _palette = {for (final ch in color.keys) ch - 1};
    final map = _catalog._fields({if (!state.idle) ...channels(state.position, 'position'), if (!state.idle) ...channels(state.beam, 'beam'), ...color});
    final scale = <_Field, _Mix>{};
    final litDirect = <int>{};
    if (state.phase == 'drop' && state.level >= 1) {
      for (final h in _dropHeads(state)) {
        final dim = presetChannel(h.caps, ['dimmer', 'master_dimmer', 'intensity']);
        if (dim >= 0) {
          final channel = h.addr + dim;
          if (channel >= 1 && channel <= dmxFrameSize) {
            final fine = _catalog._pairs[channel];
            if (fine != null && fine > 0 && fine <= dmxFrameSize) {
              map[(channel - 1, fine - 1)] = (gain: 0, offset: 65535);
            } else {
              map[(channel - 1, -1)] = (gain: 0, offset: 255);
            }
          }
        } else {
          for (final offset in h.caps.rgb.values.expand((chs) => chs)) {
            final channel = h.addr + offset;
            if (channel >= 1 && channel <= dmxFrameSize) litDirect.add(channel - 1);
          }
        }
        if (h.caps.shut case final shut?) {
          final channel = h.addr + shut.ix;
          if (channel >= 1 && channel <= dmxFrameSize && !map.containsKey((channel - 1, -1))) {
            map[(channel - 1, -1)] = (gain: 0, offset: shut.open.toDouble());
          }
        }
      }
    }
    _dropLitDirect = litDirect;
    if (!state.idle) {
      for (final h in _catalog.rig.heads) {
        final zoom = h.addr + h.caps.zoom;
        if (state.tighten > 0 && h.caps.zoom >= 0 && zoom > 0 && zoom <= dmxFrameSize) {
          map[(zoom - 1, -1)] = (gain: 1 - state.tighten, offset: state.tighten * (_catalog.zoomAtTight[zoom] ?? 255));
        }
        if (state.level < 1) {
          final dim = presetChannel(h.caps, ['dimmer', 'master_dimmer', 'intensity']);
          final addresses = dim >= 0 ? [dim] : h.caps.rgb.values.expand((channels) => channels);
          for (final address in addresses) {
            final channel = h.addr + address;
            if (channel < 1 || channel > dmxFrameSize) continue;
            final fine = _catalog._pairs[channel];
            scale[(channel - 1, fine != null && fine > 0 && fine <= dmxFrameSize ? fine - 1 : -1)] = (gain: state.level, offset: 0);
          }
        }
      }
    }
    _drop.set(map, now, fadeS);
    _levels.set(scale, now, fadeS);
  }

  void apply(Uint8List frame, double now) {
    if (_draft != null && now >= _previewUntil) {
      _draft = null;
      _preview.clear();
    }
    _cues.apply(frame, now, directColour: _catalog._directColour);
    final dropDirect = _dropLitDirect.isEmpty
        ? _catalog._directColour
        : [
            for (final group in _catalog._directColour)
              if (!group.any(_dropLitDirect.contains)) group,
          ];
    _drop.apply(frame, now, directColour: dropDirect);
    _levels.apply(frame, now);
    _preview.apply(frame, now, directColour: _catalog._directColour);
  }

  void clear() {
    _cueRefs = const [];
    _hotkeys.clear();
    _dropState = const DropState();
    _draft = null;
    _palette = const {};
    _dropLitDirect = const {};
    _cues.clear();
    _preview.clear();
    _drop.clear();
    _levels.clear();
  }
}
