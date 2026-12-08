import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

// THE EFFECTS LAYER: up to 8 effects the SX Player runs on top of whatever
// scenes are playing, locked to its beat. They change what the scenes put
// out, never more: a dimmer effect only dips a light that is on, a movement
// swings a head around where the scene aimed it, a rainbow only colours a
// light that is lit. ShowXpress can't play them. New in SX Studio.

/// One head as the effects see it: where its channels are on the DMX line
/// (0-based), -1 for a channel it doesn't have.
class FxHead {
  const FxHead({
    required this.id,
    this.firstChannel = -1,
    this.channelCount = 0,
    this.pan = -1,
    this.upan = -1,
    this.tilt = -1,
    this.utilt = -1,
    this.zoom = -1,
    this.focus = -1,
    this.prism = -1,
    this.colourWheel = -1,
    this.colourWheelOpen = 0,
    this.shutter = -1,
    this.shutterOpen = 255,
    this.shutterClosed = 0,
    this.strobe = -1,
    this.dim = -1,
    this.udim = -1,
    this.red = const [],
    this.green = const [],
    this.blue = const [],
    this.white = const [],
    this.amber = const [],
    this.uv = const [],
  });

  /// The fixture's id in fixtures.ini.
  final String id;

  /// The head's 0-based start channel and channel count on the DMX line, or
  /// -1 / 0 when only individual channels are known.
  final int firstChannel, channelCount;
  final int pan, upan, tilt, utilt, dim, udim;
  final int zoom, focus, prism, colourWheel, colourWheelOpen, shutter, shutterOpen, shutterClosed, strobe;
  final List<int> red, green, blue, white, amber, uv;

  bool get moves => pan >= 0 && tilt >= 0;
  bool get color => red.isNotEmpty && green.isNotEmpty && blue.isNotEmpty;

  /// It can be dimmed: by a dimmer channel, or by its colour channels.
  bool get dims => dim >= 0 || red.isNotEmpty || green.isNotEmpty || blue.isNotEmpty || white.isNotEmpty;
}

/// The show's heads and the groups the Effects tab offers, by key.
class FxRig {
  const FxRig({this.heads = const [], this.groups = const {}, this.masters = const {}, this.rightSide = const {}, this.aroundGroups = const {}});

  final List<FxHead> heads;

  /// Group key to the heads in it, as places in [heads], in rig order.
  final Map<String, List<int>> groups;

  /// IDs whose pan excursion is reflected when a slot has Mirror enabled.
  final Set<String> rightSide;

  /// Precomputed clockwise order for each group, with unplaced fixtures last.
  final Map<String, List<int>> aroundGroups;

  /// The show's dimmer master faders (ShowXpress type 0): fader (0-based)
  /// to the channels it dims, 0-based, as live.ini lists them.
  final Map<int, List<int>> masters;
}

/// Dims [f] by the dimmer master faders: each of a fader's channels times
/// its level (0 to 1). A fader at the top changes nothing, like ShowXpress.
void applyMasters(Uint8List f, Map<int, List<int>> masters, double Function(int k) level) {
  for (final MapEntry(key: k, value: chans) in masters.entries) {
    final l = level(k);
    if (l >= 1) continue;
    for (final c in chans) {
      if (c >= 0 && c < f.length) f[c] = (f[c] * l).round();
    }
  }
}

/// How far a movement swings at size 1, in coarse DMX steps either way
/// (about 70 degrees of pan on a 540 degree head).
const fxSwing = 34.0;

/// Runs every slot that is on over frame [f] at beat [beat], in slot order.
/// Heads in [parkedIds] are excluded before phase spread and mirror math so
/// the remaining unparked heads stay evenly balanced.
void applyEffects(Uint8List f, double beat, FxRig rig, List<FxSlot> slots, {Set<int> protectedColours = const {}, Set<String> parkedIds = const {}}) {
  for (final s in slots) {
    if (!s.on || s.size <= 0) continue;
    final ix = (s.spreadOrder == 'around' ? rig.aroundGroups[s.group] : null) ?? rig.groups[s.group];
    if (ix == null) continue;
    final heads = [
      for (final i in ix)
        if (i >= 0 && i < rig.heads.length && !parkedIds.contains(rig.heads[i].id) && _fits(s.kind, rig.heads[i])) rig.heads[i],
    ];
    final n = heads.length;
    for (var k = 0; k < n; k++) {
      // where this head is in its cycle, 0 to 1. Spread puts the heads
      // evenly behind one another; the first head leads
      final ph = _frac(beat / s.rate - s.spread * k / n);
      final head = heads[k];
      if (s.kind == 'rainbow' && head.red.any(protectedColours.contains)) continue;
      _one(f, head, s, ph, s.mirror && rig.rightSide.contains(head.id) ? -1 : 1);
    }
  }
}

bool _fits(String kind, FxHead h) => switch (kind) {
  'pulse' || 'chase' => h.dims,
  'rainbow' => h.color,
  _ => h.moves,
};

double _frac(double v) => v - v.floorToDouble();

void _one(Uint8List f, FxHead h, FxSlot s, double ph, int panSign) {
  final a = 2 * math.pi * ph;
  switch (s.kind) {
    case 'pulse':
      _dim(f, h, 1 - s.size * (0.5 - 0.5 * math.cos(a)));
    case 'chase':
      // full at the start of its turn, fading out over the cycle
      final w = (1 - ph) * (1 - ph);
      _dim(f, h, 1 - s.size * (1 - w));
    case 'circle':
      _move(f, h, panSign * s.size * math.sin(a), s.size * math.cos(a));
    case 'pan':
      _move(f, h, panSign * s.size * math.sin(a), 0);
    case 'tilt':
      _move(f, h, 0, s.size * math.sin(a));
    case 'eight':
      _move(f, h, panSign * s.size * math.sin(a), 0.5 * s.size * math.sin(2 * a));
    case 'rainbow':
      _rainbow(f, h, ph, s.size);
  }
}

/// Scales the head's light by [k] (0 to 1): its dimmer when it has one,
/// else its colour channels.
void _dim(Uint8List f, FxHead h, double k) {
  if (h.dim >= 0) {
    final v = (f[h.dim] << 8 | (h.udim >= 0 ? f[h.udim] : 0)) * k;
    final x = v.round().clamp(0, 65535);
    f[h.dim] = x >> 8;
    if (h.udim >= 0) f[h.udim] = x & 255;
    return;
  }
  for (final c in [...h.red, ...h.green, ...h.blue, ...h.white]) {
    f[c] = (f[c] * k).round().clamp(0, 255);
  }
}

/// Swings pan and tilt by [x] and [y] (-1 to 1) of [fxSwing] around where
/// the scene put them, 16 bit when the head has fine channels.
void _move(Uint8List f, FxHead h, double x, double y) {
  void axis(int c, int fine, double d) {
    if (d == 0) return;
    final v = (f[c] << 8 | (fine >= 0 ? f[fine] : 0)) + d * fxSwing * 256;
    final o = v.round().clamp(0, 65535);
    f[c] = o >> 8;
    if (fine >= 0) f[fine] = o & 255;
  }

  axis(h.pan, h.upan, x);
  axis(h.tilt, h.utilt, y);
}

/// Mixes a rainbow colour at [hue] (0 to 1) into the head's red, green and
/// blue, as bright as the scene had it. [mix] 1 is all rainbow.
void _rainbow(Uint8List f, FxHead h, double hue, double mix) {
  var level = 0;
  for (final c in [...h.red, ...h.green, ...h.blue]) {
    level = math.max(level, f[c]);
  }
  if (level == 0) return;
  final (r, g, b) = hueRgb(hue);
  void put(List<int> cs, double t) {
    for (final c in cs) {
      f[c] = (f[c] * (1 - mix) + t * level * mix).round().clamp(0, 255);
    }
  }

  put(h.red, r);
  put(h.green, g);
  put(h.blue, b);
}

/// Full-saturation colour at [hue] (0 to 1) as red, green, blue, 0 to 1.
(double, double, double) hueRgb(double hue) {
  final h = _frac(hue) * 6;
  final x = 1 - (h % 2 - 1).abs();
  return switch (h.floor()) {
    0 => (1.0, x, 0.0),
    1 => (x, 1.0, 0.0),
    2 => (0.0, 1.0, x),
    3 => (0.0, x, 1.0),
    4 => (x, 0.0, 1.0),
    _ => (1.0, 0.0, x),
  };
}
