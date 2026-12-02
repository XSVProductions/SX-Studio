import 'dart:convert';
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import 'zip_reader.dart';

// Open Fixture Library (open-fixture-library.org, MIT licence), read from the
// zip its "download.ofl" link gives. New in SX Studio: the library the
// Fixture list adds fixtures from.

/// One capability of a channel: what a part of its DMX range does, in 8 bit.
class OflCapability {
  const OflCapability({required this.lo, required this.hi, required this.type, required this.label, this.color = ''});

  final int lo, hi;

  /// OFL's capability type ("ShutterStrobe", "WheelSlot"...).
  final String type;

  /// A short lower_case name for ShowXpress ("closed", "strobe", "gobo3").
  final String label;

  /// The color of a ColorIntensity capability ("Red", "Warm White"), or ''.
  final String color;
}

/// One DMX channel of a mode.
class OflChannel {
  const OflChannel({required this.key, required this.name, required this.caps, this.fine = 0, this.coarse = '', this.pixel = false});

  /// OFL's key for it, with the pixel filled in.
  final String key;

  /// OFL's name for it ("Pan fine", "Red 3").
  final String name;

  /// What its range does. Empty for a channel OFL marks as unused.
  final List<OflCapability> caps;

  /// 0 for a coarse channel, 1 for its fine channel, 2 for the one after.
  final int fine;

  /// The coarse channel's key, for a fine channel.
  final String coarse;

  /// One channel of a pixel or pixel group (a matrix insert).
  final bool pixel;

  /// The capability type that covers most of the range, or '' when none.
  String get mainType {
    final width = <String, int>{};
    for (final c in caps) {
      if (c.type == 'NoFunction') continue;
      width[c.type] = (width[c.type] ?? 0) + c.hi - c.lo + 1;
    }
    String? best;
    for (final e in width.entries) {
      if (best == null || e.value > width[best]!) best = e.key;
    }
    return best ?? '';
  }
}

/// One mode of a fixture: its channels in DMX order. A null channel is one
/// OFL leaves unused.
class OflMode {
  const OflMode({required this.name, required this.shortName, required this.channels});

  final String name, shortName;
  final List<OflChannel?> channels;
}

/// One fixture of the library, read in full.
class OflFixture {
  OflFixture({
    required this.key,
    required this.maker,
    required this.name,
    required this.categories,
    required this.modes,
    required this.wheels,
    required this.panAngle,
    required this.tiltAngle,
    required this.beamAngle,
    required this.manual,
    this.minBeamAngle,
    this.sizeMm,
    this.lumens,
    this.weightKg,
    this.powerWatts,
  });

  /// "maker-key/fixture-key", as in OFL's own links.
  final String key;
  final String maker, name;
  final List<String> categories;
  final List<OflMode> modes;

  /// Wheel name to its slot types ("Color", "Gobo", "Open"...), from 1.
  final Map<String, List<String>> wheels;

  /// Degrees, or null when the library doesn't say.
  final double? panAngle, tiltAngle, beamAngle;

  /// Narrow end of the beam range, when available.
  final double? minBeamAngle;

  /// Physical width, height and depth in millimetres.
  final VizVec? sizeMm;

  /// Rated maximum luminous flux, when specified.
  final double? lumens;

  /// Fixture-level weight in kilograms and rated power in watts.
  final double? weightKg, powerWatts;

  /// The first manual link, or ''.
  final String manual;

  /// Reads one fixture file. Throws [FormatException] when it isn't one.
  factory OflFixture.parse(String key, String maker, Json j) {
    final wheels = <String, List<Json>>{
      for (final e in j.obj('wheels').entries)
        if (e.value case final Map<String, Object?> w) e.key: w.list('slots', (s) => s),
    };
    final defs = <String, OflChannel>{};
    // a switching channel ("Speed / Sensitivity") does what another channel's
    // value picks; a profile can only say one, so it says the first
    final switches = <String, String>{};
    double? pan, tilt;

    void addChannel(String chKey, Json ch, {bool pixel = false}) {
      final fines = ch.strList('fineChannelAliases');
      final res = switch (ch.str('dmxValueResolution')) {
        '8bit' => 1,
        '16bit' => 2,
        '24bit' => 3,
        _ => 1 + fines.length,
      };
      final shift = 8 * (res - 1);
      final raw = ch.objOrNull('capability') != null ? [ch.obj('capability')] : ch.list('capabilities', (c) => c);
      final caps = <OflCapability>[];
      for (final c in raw) {
        final range = c.intList('dmxRange');
        final lo = range.length == 2 ? range[0] >> shift : 0;
        final hi = range.length == 2 ? range[1] >> shift : 255;
        final type = c.str('type');
        for (final sw in c.obj('switchChannels').entries) {
          if (sw.value is String) switches.putIfAbsent(sw.key, () => sw.value! as String);
        }
        if (caps.isNotEmpty && caps.last.lo == lo && caps.last.hi == hi && caps.last.type == type) continue;
        caps.add(OflCapability(lo: lo, hi: hi, type: type, label: _label(c, raw.length == 1, chKey, wheels), color: c.str('color')));
        if (type == 'Pan') pan ??= _degrees(c);
        if (type == 'Tilt') tilt ??= _degrees(c);
      }
      final name = ch.str('name').isEmpty ? chKey : ch.str('name');
      defs[chKey] = OflChannel(key: chKey, name: name, caps: caps, pixel: pixel);
      for (var i = 0; i < fines.length; i++) {
        defs[fines[i]] = OflChannel(key: fines[i], name: fines[i], caps: const [], fine: i + 1, coarse: chKey, pixel: pixel);
      }
    }

    for (final e in j.obj('availableChannels').entries) {
      if (e.value case final Map<String, Object?> ch) addChannel(e.key, ch);
    }

    final matrix = _Matrix.parse(j.objOrNull('matrix'));
    for (final e in j.obj('templateChannels').entries) {
      final raw = jsonEncode(e.value);
      for (final p in [...matrix.keys, ...matrix.groups]) {
        final ch = jsonDecode(raw.replaceAll(r'$pixelKey', _jsonInner(p)));
        if (ch is Map<String, Object?>) addChannel(e.key.replaceAll(r'$pixelKey', p), ch, pixel: true);
      }
    }

    for (final sw in switches.entries) {
      final to = defs[sw.value];
      if (to != null && !defs.containsKey(sw.key)) {
        defs[sw.key] = OflChannel(key: sw.key, name: sw.key, caps: to.caps, fine: to.fine, coarse: to.coarse, pixel: to.pixel);
      }
    }

    final modes = <OflMode>[];
    for (final m in j.list('modes', (m) => m)) {
      final out = <OflChannel?>[];
      final raw = m['channels'];
      for (final ref in raw is List ? raw : const []) {
        if (ref == null) {
          out.add(null);
        } else if (ref is String) {
          out.add(defs[ref]);
        } else if (ref is Map<String, Object?> && ref.str('insert') == 'matrixChannels') {
          final pixels = matrix.repeatFor(ref['repeatFor']);
          final templates = <String?>[for (final t in ref['templateChannels'] is List ? ref['templateChannels']! as List : const []) t is String ? t : null];
          final pairs = ref.str('channelOrder') == 'perPixel'
              ? [
                  for (final p in pixels)
                    for (final t in templates) (t, p),
                ]
              : [
                  for (final t in templates)
                    for (final p in pixels) (t, p),
                ];
          for (final (t, p) in pairs) {
            out.add(t == null ? null : defs[t.replaceAll(r'$pixelKey', p)]);
          }
        }
      }
      modes.add(OflMode(name: m.str('name'), shortName: m.str('shortName'), channels: out));
    }

    final physical = j.obj('physical');
    final lens = physical.obj('lens');
    final beam = lens['degreesMinMax'] is List
        ? [
            for (final v in lens['degreesMinMax']! as List)
              if (v is num && v.isFinite && v > 0 && v <= 180) v.toDouble(),
          ]
        : const <double>[];
    final manuals = j.obj('links').strList('manual');
    final dimensions = physical['dimensions'];
    final size = dimensions is List<Object?> && dimensions.length == 3 && dimensions.every((v) => v is num && v.isFinite && v > 0)
        ? (x: (dimensions[0] as num).toDouble(), y: (dimensions[1] as num).toDouble(), z: (dimensions[2] as num).toDouble())
        : null;
    final flux = physical.obj('bulb')['lumens'];
    double? rating(String key) {
      final value = physical[key];
      return value is num && value.isFinite && value > 0 ? value.toDouble() : null;
    }

    return OflFixture(
      key: key,
      maker: maker,
      name: j.str('name'),
      categories: j.strList('categories'),
      modes: modes,
      wheels: {
        for (final e in wheels.entries) e.key: [for (final s in e.value) s.str('type')],
      },
      panAngle: pan,
      tiltAngle: tilt,
      beamAngle: beam.isEmpty ? null : beam.reduce((a, b) => a > b ? a : b),
      minBeamAngle: beam.isEmpty ? null : beam.reduce((a, b) => a < b ? a : b),
      sizeMm: size,
      lumens: flux is num && flux.isFinite && flux > 0 ? flux.toDouble() : null,
      weightKg: rating('weight'),
      powerWatts: rating('power'),
      manual: manuals.isEmpty ? '' : manuals.first,
    );
  }
}

/// A pixel key written inside a JSON string, without the quotes.
String _jsonInner(String s) {
  final e = jsonEncode(s);
  return e.substring(1, e.length - 1);
}

/// "540deg" or 540 as degrees, for a Pan or Tilt capability's end.
double? _degrees(Json c) {
  for (final k in ['angleEnd', 'angle']) {
    final v = c[k];
    if (v is num) return v.toDouble();
    if (v is String) {
      final m = RegExp(r'^(-?\d+(?:\.\d+)?)deg$').firstMatch(v);
      if (m != null) return double.parse(m[1]!);
    }
  }
  return null;
}

/// lower_case_with_underscores, for ShowXpress names.
String snake(String s) => s.toLowerCase().replaceAll(RegExp('[^a-z0-9]+'), '_').replaceAll(RegExp('^_+|_+\$'), '');

/// A short name for one capability, as ShowXpress profiles write them.
String _label(Json c, bool only, String chKey, Map<String, List<Json>> wheels) {
  final type = c.str('type');
  final comment = snake(c.str('comment'));
  String speedName() {
    final s = '${c.str('speed')} ${c.str('speedStart')} ${c.str('speedEnd')}'.toLowerCase();
    if (RegExp(r'\bstop\b').hasMatch(s) && !s.contains('cw')) return 'stop';
    if (s.contains('ccw')) return 'left_rotate';
    if (s.contains('cw')) return 'right_rotate';
    if (c['angleStart'] != null || c['angle'] != null) return 'index';
    return comment.isEmpty ? 'rotate' : comment;
  }

  String slot(Object? n) {
    final named = c['wheel'] is List ? (c['wheel']! as List).map((w) => '$w').firstOrNull ?? '' : c.str('wheel');
    final wheel = wheels[named.isEmpty ? chKey : named] ?? const [];
    if (n is! num) return comment.isEmpty ? 'slot' : comment;
    if (n != n.roundToDouble()) return 'split';
    final i = n.round();
    if (i < 1 || i > wheel.length) return 'slot$i';
    final s = wheel[i - 1];
    final name = snake(s.str('name'));
    return switch (s.str('type')) {
      'Open' => 'open',
      'Closed' => 'closed',
      'Color' => name.isEmpty ? 'color$i' : name,
      'Gobo' => name.isEmpty ? 'gobo${i - 1}' : name,
      _ => name.isEmpty ? snake(s.str('type')) : name,
    };
  }

  final label = switch (type) {
    'NoFunction' => 'no_function',
    'ShutterStrobe' => switch (c.str('shutterEffect')) {
      'Closed' => 'closed',
      'Open' => 'open',
      'Strobe' => c.boolean('randomTiming') ? 'random_strobe' : 'strobe',
      'Pulse' => 'pulse_strobe',
      final e => snake(e),
    },
    'WheelSlot' => slot(c['slotNumber']),
    'WheelShake' => 'shake_${slot(c['slotNumber'])}',
    'WheelRotation' || 'WheelSlotRotation' || 'Rotation' || 'PrismRotation' || 'BladeRotation' || 'BladeSystemRotation' => speedName(),
    'PanContinuous' || 'TiltContinuous' => speedName(),
    'Intensity' || 'Pan' || 'Tilt' || 'PanTiltSpeed' || 'ColorIntensity' when only => 'dimmer',
    'Intensity' => comment.isEmpty ? 'dimmer' : comment,
    'ColorIntensity' => snake(c.str('color')),
    'Effect' => snake(c.str('effectName').isEmpty ? c.str('effectPreset') : c.str('effectName')),
    'Prism' => comment.isEmpty ? 'prism' : comment,
    _ => comment.isEmpty ? (only ? 'dimmer' : snake(type)) : comment,
  };
  final l = label.isEmpty ? snake(type) : label;
  return l.length > 40 ? l.substring(0, 40) : l;
}

/// OFL's pixel matrix: the pixel keys and pixel group keys a mode's inserts
/// repeat their template channels for. Port of OFL's `Matrix.js`.
class _Matrix {
  _Matrix(this.positions, this.groups);

  factory _Matrix.parse(Json? j) {
    if (j == null) return _Matrix(const {}, const []);
    final positions = <String, List<int>>{};
    final keys = j['pixelKeys'];
    if (keys is List) {
      for (var z = 0; z < keys.length; z++) {
        final ys = keys[z];
        if (ys is! List) continue;
        for (var y = 0; y < ys.length; y++) {
          final xs = ys[y];
          if (xs is! List) continue;
          for (var x = 0; x < xs.length; x++) {
            if (xs[x] case final String k) positions[k] = [x + 1, y + 1, z + 1];
          }
        }
      }
    } else {
      final count = j.intList('pixelCount');
      final nx = count.isNotEmpty ? count[0] : 1, ny = count.length > 1 ? count[1] : 1, nz = count.length > 2 ? count[2] : 1;
      final axes = [if (nx > 1) 'X', if (ny > 1) 'Y', if (nz > 1) 'Z'];
      for (var z = 1; z <= nz; z++) {
        for (var y = 1; y <= ny; y++) {
          for (var x = 1; x <= nx; x++) {
            final key = switch (axes.length) {
              1 => '${[x, y, z].reduce((a, b) => a > b ? a : b)}',
              2 => '(${axes.contains('X') ? x : y}, ${axes.contains('Y') ? y : z})',
              _ => '($x, $y, $z)',
            };
            positions[key] = [x, y, z];
          }
        }
      }
    }
    return _Matrix(positions, j.obj('pixelGroups').keys.toList());
  }

  final Map<String, List<int>> positions;
  final List<String> groups;

  /// The pixel keys, 1 < 2 < 10 < alice.
  late final List<String> keys = positions.keys.toList()..sort(naturalCompare);

  /// The pixel keys with [order]'s first axis changing fastest ("XYZ").
  List<String> byOrder(String order) {
    final o = order + ['X', 'Y', 'Z'].where((a) => !order.contains(a)).join();
    int axis(int i) => const {'X': 0, 'Y': 1, 'Z': 2}[o[i]] ?? 0;
    final a = axis(0), b = axis(1), c = axis(2);
    return [...keys]..sort((k1, k2) {
      final p = positions[k1]!, q = positions[k2]!;
      if (p[c] != q[c]) return p[c] - q[c];
      if (p[b] != q[b]) return p[b] - q[b];
      return p[a] - q[a];
    });
  }

  /// What a matrix insert's `repeatFor` names, in DMX order.
  List<String> repeatFor(Object? r) {
    if (r is List) return [for (final k in r) '$k'];
    if (r == 'eachPixelGroup') return groups;
    if (r == 'eachPixelABC') return keys;
    if (r is String && r.startsWith('eachPixel')) return byOrder(r.substring('eachPixel'.length));
    return const [];
  }
}

/// Compares text the way JavaScript's `localeCompare(b, undefined,
/// {numeric: true})` does for pixel keys: runs of digits as numbers, the rest
/// ignoring case.
int naturalCompare(String a, String b) {
  final part = RegExp(r'\d+|\D+');
  final pa = part.allMatches(a).map((m) => m[0]!).toList(), pb = part.allMatches(b).map((m) => m[0]!).toList();
  for (var i = 0; i < pa.length && i < pb.length; i++) {
    final x = pa[i], y = pb[i];
    final nx = int.tryParse(x), ny = int.tryParse(y);
    final c = nx != null && ny != null ? nx.compareTo(ny) : x.toLowerCase().compareTo(y.toLowerCase());
    if (c != 0) return c;
  }
  return pa.length.compareTo(pb.length);
}

/// One fixture in the library's list: enough to pick it.
class OflEntry {
  const OflEntry({required this.key, required this.makerKey, required this.maker, required this.name, required this.categories, required this.modified});

  final String key, makerKey, maker, name;
  final List<String> categories;

  /// OFL's lastModifyDate, "2019-08-22", or ''.
  final String modified;
}

/// The whole library, from one OFL zip. The fixture list is read once; a
/// fixture is read in full when it is picked.
class OflLibrary {
  OflLibrary._(this._files, this.makers, this.entries);

  /// Reads an OFL zip. Throws [FormatException] when it isn't one.
  factory OflLibrary.fromZip(Uint8List bytes) {
    final files = readZip(bytes);
    final makersFile = files['manufacturers.json'];
    if (makersFile == null) throw const FormatException('there is no manufacturers.json in it');
    final makersJson = jsonDecode(utf8.decode(makersFile, allowMalformed: true));
    if (makersJson is! Map<String, Object?>) throw const FormatException('manufacturers.json is not an object');
    final makers = <String, String>{
      for (final e in makersJson.entries)
        if (e.value case final Map<String, Object?> m when !e.key.startsWith(r'$')) e.key: m.str('name').isEmpty ? e.key : m.str('name'),
    };
    final entries = <OflEntry>[];
    for (final e in files.entries) {
      final parts = e.key.split('/');
      if (parts.length != 2 || !parts[1].endsWith('.json')) continue;
      final maker = makers[parts[0]];
      if (maker == null) continue;
      final Object? j;
      try {
        j = jsonDecode(utf8.decode(e.value, allowMalformed: true));
      } on FormatException {
        continue;
      }
      if (j is! Map<String, Object?> || j['name'] is! String) continue;
      entries.add(
        OflEntry(
          key: '${parts[0]}/${parts[1].substring(0, parts[1].length - 5)}',
          makerKey: parts[0],
          maker: maker,
          name: j.str('name'),
          categories: j.strList('categories'),
          modified: j.obj('meta').str('lastModifyDate'),
        ),
      );
    }
    if (entries.isEmpty) throw const FormatException('there are no fixtures in it');
    entries.sort((a, b) {
      final m = a.maker.toLowerCase().compareTo(b.maker.toLowerCase());
      return m != 0 ? m : naturalCompare(a.name, b.name);
    });
    return OflLibrary._(files, makers, entries);
  }

  final Map<String, Uint8List> _files;

  /// Maker key to its name.
  final Map<String, String> makers;

  /// Every fixture, by maker then name.
  final List<OflEntry> entries;

  /// The newest lastModifyDate of any fixture, "2026-11-02", or ''.
  late final String newest = entries.map((e) => e.modified).fold('', (a, b) => b.compareTo(a) > 0 ? b : a);

  /// The fixture with [key] read in full, or null when there is none.
  /// Throws [FormatException] when its file can't be read.
  OflFixture? fixture(String key) {
    final entry = entries.where((e) => e.key == key).firstOrNull;
    if (entry == null) return null;
    final j = jsonDecode(utf8.decode(_files['$key.json']!, allowMalformed: true));
    if (j is! Map<String, Object?>) throw FormatException('$key is not a fixture');
    return OflFixture.parse(key, entry.maker, j);
  }
}
