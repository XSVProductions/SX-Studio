import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

// THE EFFECTS LAYER: live effects the SX Player runs on top of whatever
// scenes are playing, locked to its beat. They change what the scenes put
// out, never more: a dimmer effect only dips a light that is on, a movement
// swings a head around where the scene aimed it, colour and pixel effects
// only colour a light that is lit. ShowXpress can't play them. New in SX Studio.

/// Fallback Tonight's Color (warm champagne gold) when no color is saved yet.
const _defaultTonightsHex = 'ffaa55';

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
    this.prismOn = 128,
    this.prismOff = 0,
    this.colourWheel = -1,
    this.colourWheelOpen = 0,
    this.colourWheelTonight = -1,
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
  final int zoom, focus, prism, prismOn, prismOff, colourWheel, colourWheelOpen, colourWheelTonight;
  final int shutter, shutterOpen, shutterClosed, strobe;
  final List<int> red, green, blue, white, amber, uv;

  bool get moves => pan >= 0 && tilt >= 0;
  bool get color => red.isNotEmpty && green.isNotEmpty && blue.isNotEmpty;
  bool get hasWheel => colourWheel >= 0;
  bool get hasZoom => zoom >= 0;
  bool get hasPrism => prism >= 0;

  /// Number of complete RGB colour cells on this fixture (1 for a normal head,
  /// > 1 for multi-cell bars, tubes, and uplight rings).
  int get cellCount => math.min(red.length, math.min(green.length, blue.length));
  bool get hasPixels => cellCount > 1;

  /// It can be dimmed: by a dimmer channel, or by its colour channels.
  bool get dims => dim >= 0 || red.isNotEmpty || green.isNotEmpty || blue.isNotEmpty || white.isNotEmpty;
}

/// The show's heads and the groups the Effects tab offers, by key.
class FxRig {
  const FxRig({
    this.heads = const [],
    this.groups = const {},
    this.masters = const {},
    this.rightSide = const {},
    this.aroundGroups = const {},
    this.tonightsHex = '',
    this.pixelCells = const {},
  });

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

  /// Saved Tonight's Color 6-digit hex (no `#`), or empty to use default warm gold.
  final String tonightsHex;

  /// Precomputed normalized 2D `(x, y)` cell coordinates in `[0..1, 0..1]` per
  /// fixture id for pixel-mapped effects.
  final Map<String, List<({double x, double y})>> pixelCells;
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
/// Heads in [parkedIds] are excluded before grouping, phase spread, and mirror
/// math so the remaining unparked heads stay evenly balanced.
///
/// [audioLevel] is an optional real-time normalized audio level (`0.0..1.0`)
/// used by `px_audio`; when null, `px_audio` falls back to a beat-synced pulse.
void applyEffects(
  Uint8List f,
  double beat,
  FxRig rig,
  List<FxSlot> slots, {
  Set<int> protectedColours = const {},
  Set<String> parkedIds = const {},
  double? audioLevel,
}) {
  final tonightRgb = _hexToUnitRgb(rig.tonightsHex.isEmpty ? _defaultTonightsHex : rig.tonightsHex);
  for (final s in slots) {
    if (!s.on || s.size <= 0) continue;
    final ix = (s.spreadOrder == 'around' ? rig.aroundGroups[s.group] : null) ?? rig.groups[s.group];
    if (ix == null) continue;
    final heads = [
      for (final i in ix)
        if (i >= 0 && i < rig.heads.length && !parkedIds.contains(rig.heads[i].id) && _fits(s.kind, rig.heads[i])) rig.heads[i],
    ];
    final n = heads.length;
    if (n == 0) continue;

    if (fxIsPixel(s.kind)) {
      _applyPixelEffect(f, beat, rig, s, heads, tonightRgb, protectedColours, audioLevel);
      continue;
    }

    final bs = s.blockSize.clamp(2, 8);
    for (var k = 0; k < n; k++) {
      final (include, idx, count) = _groupPhaseIndex(s.grouping, k, n, bs);
      if (!include || count <= 0) continue;
      // where this head is in its cycle, 0 to 1. Spread puts the heads
      // evenly behind one another; the first head leads
      final ph = _frac(beat / s.rate - s.spread * idx / count);
      final head = heads[k];
      if ((s.kind == 'rainbow' || s.kind == 'palette') && _isColourProtected(head, protectedColours)) continue;
      _one(f, head, s, ph, s.mirror && rig.rightSide.contains(head.id) ? -1 : 1, tonightRgb);
    }
  }
}

/// Computes whether head [k] of [n] participates under [grouping], and its
/// effective spread index and total slot count.
(bool, int, int) _groupPhaseIndex(String grouping, int k, int n, int blockSize) => switch (grouping) {
  'odd' => (k.isEven, k ~/ 2, (n + 1) ~/ 2),
  'even' => (k.isOdd, k ~/ 2, n ~/ 2),
  'wings' => (true, math.min(k, n - 1 - k), (n + 1) ~/ 2),
  'blocks' => (true, k ~/ blockSize, (n + blockSize - 1) ~/ blockSize),
  _ => (true, k, n),
};

bool _isColourProtected(FxHead h, Set<int> protectedColours) =>
    protectedColours.isNotEmpty && (h.red.any(protectedColours.contains) || (h.hasWheel && protectedColours.contains(h.colourWheel)));

bool _fits(String kind, FxHead h) => switch (kind) {
  'pulse' || 'chase' => h.dims,
  'rainbow' => h.color,
  'palette' => h.color || h.hasWheel,
  'zoom' => h.hasZoom,
  'prism' => h.hasPrism,
  'px_wipe' || 'px_chase' || 'px_audio' => h.color,
  _ => h.moves,
};

double _frac(double v) => v - v.floorToDouble();

void _one(Uint8List f, FxHead h, FxSlot s, double ph, int panSign, (double, double, double) tonightRgb) {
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
    case 'palette':
      _paletteChase(f, h, ph, s.size, tonightRgb);
    case 'zoom':
      _zoomWave(f, h, ph, s.size);
    case 'prism':
      _prismWave(f, h, ph, s.size);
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

/// Two-colour palette chase between Tonight's Color and clean White (no rainbow).
/// On RGB(W) heads, smoothly crossfades Tonight's Color <-> White while
/// preserving scene brightness. On colour-wheel movers, steps cleanly between
/// Tonight's Color wheel slot and White/Open when the head is lit.
void _paletteChase(Uint8List f, FxHead h, double ph, double mix, (double, double, double) tonightRgb) {
  if (h.color) {
    var level = 0;
    for (final c in [...h.red, ...h.green, ...h.blue, ...h.white]) {
      level = math.max(level, f[c]);
    }
    if (level == 0 && h.dim >= 0 && f[h.dim] > 0) level = 255;
    if (level == 0) return;
    // 0 = Tonight's Color, 1 = Clean White
    final whiteBlend = 0.5 - 0.5 * math.cos(2 * math.pi * ph);
    final (tr, tg, tb) = tonightRgb;
    final r = tr + (1.0 - tr) * whiteBlend;
    final g = tg + (1.0 - tg) * whiteBlend;
    final b = tb + (1.0 - tb) * whiteBlend;
    void put(List<int> cs, double target) {
      for (final c in cs) {
        f[c] = (f[c] * (1 - mix) + target * level * mix).round().clamp(0, 255);
      }
    }

    put(h.red, r);
    put(h.green, g);
    put(h.blue, b);
    if (h.white.isNotEmpty) {
      put(h.white, whiteBlend);
    }
    return;
  }
  if (h.hasWheel) {
    if (h.dim >= 0 && f[h.dim] == 0) return;
    final tonightSlot = h.colourWheelTonight >= 0 ? h.colourWheelTonight : h.colourWheelOpen;
    f[h.colourWheel] = ph < 0.5 ? tonightSlot : h.colourWheelOpen;
  }
}

/// Smooth zoom wave around the scene's zoom byte with a full dynamic window
/// clamped to 0..255.
void _zoomWave(Uint8List f, FxHead h, double ph, double size) {
  final base = f[h.zoom].toDouble();
  final span = 255.0 * size;
  final lo = (base - span * 0.5).clamp(0.0, 255.0 - span);
  final v = lo + span * (0.5 - 0.5 * math.cos(2 * math.pi * ph));
  f[h.zoom] = v.round().clamp(0, 255);
}

/// Rhythmic prism wave engaging [FxHead.prismOn] when phase < [size] and
/// releasing to [FxHead.prismOff] otherwise.
void _prismWave(Uint8List f, FxHead h, double ph, double size) {
  f[h.prism] = ph < size ? h.prismOn : h.prismOff;
}

/// Evaluates 2D pixel-mapped colour wipes, chases, and audio pulses across
/// every cell of each participating fixture using its normalized `(x, y)` map.
void _applyPixelEffect(
  Uint8List f,
  double beat,
  FxRig rig,
  FxSlot s,
  List<FxHead> heads,
  (double, double, double) tonightRgb,
  Set<int> protectedColours,
  double? audioLevel,
) {
  final n = heads.length;
  final bs = s.blockSize.clamp(2, 8);
  final phase = _frac(beat / s.rate);
  final energy = (audioLevel ?? math.pow(1.0 - _frac(beat), 2.0).toDouble()).clamp(0.0, 1.0);
  final (tr, tg, tb) = tonightRgb;

  for (var k = 0; k < n; k++) {
    if (s.grouping == 'odd' && k.isOdd) continue;
    if (s.grouping == 'even' && k.isEven) continue;
    final head = heads[k];
    if (_isColourProtected(head, protectedColours)) continue;
    final cells = head.cellCount;
    if (cells <= 0) continue;

    // Preserve dark fixtures dark: heads with a master dimmer require dim > 0;
    // dimmerless heads preserve their peak colour brightness.
    var level = 0;
    if (head.dim >= 0) {
      if (f[head.dim] == 0) continue;
      level = 255;
    } else {
      for (final c in [...head.red, ...head.green, ...head.blue, ...head.white]) {
        level = math.max(level, f[c]);
      }
      if (level == 0) continue;
    }

    final mapped = rig.pixelCells[head.id];
    final hasCellWhite = head.white.length >= cells;
    final blockPhaseOffset = s.grouping == 'blocks' && n > bs ? (k ~/ bs) * 0.15 * s.spread : 0.0;

    for (var ci = 0; ci < cells; ci++) {
      final pos = (mapped != null && ci < mapped.length) ? mapped[ci] : (x: cells <= 1 ? (n <= 1 ? 0.5 : k / (n - 1)) : ci / (cells - 1), y: 0.5);
      var coord = _pixelCoord(pos.x, pos.y, s.pixelDirection);
      if (s.grouping == 'wings') {
        coord = (2.0 * (coord - 0.5)).abs().clamp(0.0, 1.0);
      }

      double r, g, b, w;
      switch (s.kind) {
        case 'px_wipe':
          final p = _frac(phase - blockPhaseOffset);
          final edge = 0.06 + 0.18 * (1.0 - s.spread);
          double t;
          if (p < 0.5) {
            final front = p * 2.0 * (1.0 + edge) - edge * 0.5;
            t = _smoothstep(front - edge, front + edge, coord);
          } else {
            final front = (p - 0.5) * 2.0 * (1.0 + edge) - edge * 0.5;
            t = 1.0 - _smoothstep(front - edge, front + edge, coord);
          }
          // t = 0 -> Tonight's Color, t = 1 -> Clean White
          r = tr + (1.0 - tr) * t;
          g = tg + (1.0 - tg) * t;
          b = tb + (1.0 - tb) * t;
          w = t;
        case 'px_chase':
          final repeats = 1.0 + s.spread * 2.0;
          final d = _frac(phase - blockPhaseOffset - coord * repeats);
          // Crisp comet head leading into Tonight's Color over soft white/low tail
          final headGlow = math.pow(1.0 - d, 2.6).toDouble();
          final whitePeak = math.pow(1.0 - d, 7.0).toDouble();
          final floor = 0.08;
          final amp = floor + (1.0 - floor) * headGlow;
          r = (tr + (1.0 - tr) * whitePeak) * amp;
          g = (tg + (1.0 - tg) * whitePeak) * amp;
          b = (tb + (1.0 - tb) * whitePeak) * amp;
          w = whitePeak * amp;
        case 'px_audio':
        default:
          final span = 0.88 * (1.0 - s.spread * 0.35);
          final scaled = (coord * span).clamp(0.0, 1.0);
          final lit = 1.0 - _smoothstep(energy - 0.06, energy + 0.12, scaled);
          final crest = energy > 0.05 ? _smoothstep(energy * 0.72, energy, scaled) * lit : 0.0;
          r = (tr + (1.0 - tr) * crest) * lit;
          g = (tg + (1.0 - tg) * crest) * lit;
          b = (tb + (1.0 - tb) * crest) * lit;
          w = crest;
      }

      final mix = s.size;
      final ri = head.red[ci];
      final gi = head.green[ci];
      final bi = head.blue[ci];
      f[ri] = (f[ri] * (1 - mix) + r * level * mix).round().clamp(0, 255);
      f[gi] = (f[gi] * (1 - mix) + g * level * mix).round().clamp(0, 255);
      f[bi] = (f[bi] * (1 - mix) + b * level * mix).round().clamp(0, 255);
      if (hasCellWhite) {
        final wi = head.white[ci];
        f[wi] = (f[wi] * (1 - mix) + w * level * mix).round().clamp(0, 255);
      }
    }
  }
}

double _pixelCoord(double x, double y, String dir) => switch (dir) {
  'rl' => (1.0 - x).clamp(0.0, 1.0),
  'bt' => (1.0 - y).clamp(0.0, 1.0),
  'tb' => y.clamp(0.0, 1.0),
  'radial' => (math.sqrt((x - 0.5) * (x - 0.5) + (y - 0.5) * (y - 0.5)) / 0.70710678).clamp(0.0, 1.0),
  _ => x.clamp(0.0, 1.0),
};

double _smoothstep(double e0, double e1, double x) {
  if (e1 <= e0) return x < e0 ? 0.0 : 1.0;
  final t = ((x - e0) / (e1 - e0)).clamp(0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

(double, double, double) _hexToUnitRgb(String hex) {
  final clean = hex.trim().replaceFirst(RegExp(r'^#+'), '');
  if (!RegExp(r'^[0-9a-fA-F]{6}$').hasMatch(clean)) return (1.0, 0.67, 0.33);
  final r = int.parse(clean.substring(0, 2), radix: 16) / 255.0;
  final g = int.parse(clean.substring(2, 4), radix: 16) / 255.0;
  final b = int.parse(clean.substring(4, 6), radix: 16) / 255.0;
  final mx = math.max(r, math.max(g, b));
  if (mx <= 0.001) return (1.0, 1.0, 1.0);
  return (r / mx, g / mx, b / mx);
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
