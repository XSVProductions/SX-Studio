import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart' show dmxFrameSize;
import '../library/ofl_library.dart';
import '../tools/pixel_map.dart';
import 'frame.dart';
import 'gdtf.dart';

/// A single inclusive range in an SX fixture function table.
typedef VizFunction = ({String name, int lower, int upper});

/// One channel at its original offset in the patch profile.
typedef VizChannel = ({String name, List<VizFunction> ranges});

/// The fixture's supported continuous attributes, shutters and wheel slots.
/// Physical dimensions and unnamed colour values are display estimates.
class VizProfile {
  VizProfile._(
    this.name,
    this.channels,
    this.category,
    this.fixtureType,
    this.weightKg,
    this.powerWatts,
    this.panRange,
    this.tiltRange,
    this.minBeam,
    this.maxBeam,
    this._physical, {
    VizGdtf? gdtf,
    required bool reversePan,
    required bool reverseTilt,
  }) : _gdtf = gdtf,
       _reversePan = reversePan,
       _reverseTilt = reverseTilt,
       _wheels = [
         for (final (ix, channel) in channels.indexed)
           if (RegExp(r'^(color|colour)(?:_?[12])?$').hasMatch(channel.name)) _Wheel(ix, channel.ranges, gdtf?.wheels[ix]),
       ].take(2).toList() {
    for (final (index, channel) in channels.indexed) {
      (_offsets[channel.name] ??= []).add(index);
    }
    _pan = _first(const ['pan']);
    _panFine = _first(const ['upan', 'pan_fine', 'fine_pan', 'pan_16bit']);
    _tilt = _first(const ['tilt']);
    _tiltFine = _first(const ['utilt', 'tilt_fine', 'fine_tilt', 'tilt_16bit']);
    _dim = _first(const ['dimmer', 'intensity', 'master_dimmer']);
    _dimFine = _first(const ['udimmer', 'dimmer_fine', 'fine_dimmer']);
    _zoom = _first(const ['zoom', 'beam_zoom']);
    _shutter = _first(const ['shutter', 'strobe', 'strobe_dimmer', 'strobe_effect', 'rgb_mode_strobe_speed']);
    _prisms = _Prism.fromChannels(channels, gdtf?.prisms ?? const []);
    mixer = ['cyan', 'magenta', 'yellow'].any(_offsets.containsKey) && !['red', 'green', 'blue'].any(_offsets.containsKey)
        ? 'cmy'
        : ['red', 'green', 'blue', 'white', 'amber', 'uv'].any(_offsets.containsKey)
        ? 'rgb'
        : 'none';
    final primaries = mixer == 'cmy' ? const ['cyan', 'magenta', 'yellow'] : const ['red', 'green', 'blue'];
    _mix = [
      for (final name in [...primaries, 'white', 'amber', 'uv']) _offsets[name] ?? const [],
    ];
    pixelCount = math.max(1, _mix.map((indexes) => indexes.length).reduce(math.max));
    pixelCellCount = math.min(_mix[0].length, math.min(_mix[1].length, _mix[2].length));
    pixelShape = pixelCellCount >= 2 ? inferPixelShape(name, name, pixelCellCount) : null;
  }

  /// Reads channel occurrences in order. Duplicate names retain their offsets.
  factory VizProfile.parse(String name, List<String> lines, {OflFixture? physical, VizGdtf? gdtf}) {
    final channels = <VizChannel>[], attributes = <String, String>{};
    for (final line in lines) {
      final property = _property.firstMatch(line);
      if (property != null) {
        final key = property[1]!.trim().toLowerCase(), value = property[2]!.trim();
        if (key == 'channel') {
          channels.add((name: value.toLowerCase().replaceAll(RegExp(r'\s+'), '_'), ranges: <VizFunction>[]));
        } else if (channels.isEmpty) {
          attributes[key] = value;
        }
      } else if (channels.isNotEmpty) {
        for (final match in _range.allMatches(line)) {
          final lo = int.parse(match[2]!), hi = int.parse(match[3]!);
          if (lo <= hi && hi <= 255) channels.last.ranges.add((name: match[1]!.trim().toLowerCase(), lower: lo, upper: hi));
        }
      }
    }
    final lower = name.toLowerCase();
    final moving = channels.any((c) => c.name == 'pan' || c.name == 'tilt');
    final segmented = channels.where((c) => c.name == 'red').length > 1;
    final viewType = attributes['viewtype']?.toLowerCase();
    final types = physical?.categories ?? const <String>[];
    final category = moving
        ? 'moving_head'
        : lower.contains('strobe') || viewType == 'view_type_strobe' || types.contains('Strobe')
        ? 'strobe'
        : lower.contains('uplight')
        ? 'uplight'
        : segmented || viewType == 'view_type_color_tube' || types.contains('Pixel Bar')
        ? 'pixel_bar'
        : 'wash';
    double? rating(String key) {
      final n = double.tryParse(attributes[key] ?? '');
      return n != null && n.isFinite && n > 0 ? n : null;
    }

    final fixtureType = switch (category) {
      'moving_head' when lower.contains('hybrid') => 'hybrid',
      'moving_head' when lower.contains('wash') || viewType == 'view_type_head_wash' => 'moving_wash',
      'wash' when RegExp(r'ovation e[- ]?\d|ellipsoidal|leko|source four').hasMatch(lower) => 'ellipsoidal',
      'wash' when viewType == 'view_type_par_can' || types.contains('PAR') => 'par',
      _ => null,
    };
    double angle(String key, double fallback, double max) {
      final value = double.tryParse(attributes[key] ?? '');
      return value != null && value.isFinite && value > 0 && value <= max ? value : fallback;
    }

    final beam = gdtf?.beam ?? physical?.beamAngle ?? angle('viewanglebeam', moving ? 24 : 35, 160);
    // The single nominal angle in an SX profile does not give a zoom range.
    final zoom = channels.any((c) => c.name == 'zoom' || c.name == 'beam_zoom');
    final gdtfZoom = gdtf?.zoom;
    final matchingZoom = gdtfZoom != null && channels.indexWhere((c) => c.name == 'zoom' || c.name == 'beam_zoom') == gdtfZoom.offset;
    final minBeam = matchingZoom
        ? math.min(gdtfZoom.from, gdtfZoom.to)
        : zoom && physical?.minBeamAngle != beam
        ? physical?.minBeamAngle ?? math.min(beam, 4)
        : beam;
    return VizProfile._(
      name,
      channels,
      category,
      fixtureType,
      rating('weightkg') ?? rating('viewweightkg') ?? physical?.weightKg,
      rating('powerwatts') ?? rating('viewpowerwatts') ?? physical?.powerWatts,
      physical?.panAngle ?? angle('viewanglepan', 540, 1440),
      physical?.tiltAngle ?? angle('viewangletilt', 270, 720),
      minBeam,
      matchingZoom ? math.max(gdtfZoom.from, gdtfZoom.to) : beam,
      physical,
      gdtf: gdtf,
      reversePan: const ['true', '1', 'yes'].contains(attributes['viewreversepan']?.toLowerCase()),
      reverseTilt: const ['true', '1', 'yes'].contains(attributes['viewreversetilt']?.toLowerCase()),
    );
  }

  static final _property = RegExp(r'^\s*([^=,]+?)\s*=\s*(.*?)\s*$');
  static final _range = RegExp(r'([^,]+?),\s*(\d{1,3}),\s*(\d{1,3})(?=\s|$)');

  final String name, category;
  final String? fixtureType;
  final List<VizChannel> channels;
  final double panRange, tiltRange, minBeam, maxBeam;
  final double? weightKg, powerWatts;
  final bool _reversePan, _reverseTilt;
  final List<_Wheel> _wheels;
  late final List<_Prism> _prisms;
  final OflFixture? _physical;
  final VizGdtf? _gdtf;
  final _offsets = <String, List<int>>{};
  late final int? _pan, _panFine, _tilt, _tiltFine, _dim, _dimFine, _zoom, _shutter;
  late final String mixer;
  late final int pixelCount;
  late final int pixelCellCount;
  late final String? pixelShape;
  late final List<List<int>> _mix;

  /// True for a profiled pan and tilt fixture with positive ranges.
  bool get canAim => _pan != null && _tilt != null && panRange > 0 && tiltRange > 0;

  /// The Aim Movers scene writer stores the original ShowXpress four-channel layout.
  bool get canSaveAimScene => canAim && _pan == 0 && _panFine == 1 && _tilt == 2 && _tiltFine == 3;

  /// Encodes physical angles to 1-based patched DMX writes. The fixture
  /// profile and the per-head rig reversal each apply once on the way out.
  Map<int, int> aimWrites(int address, double pan, double tilt, {required bool reversePan, required bool reverseTilt}) {
    if (!canAim || address < 1 || address + channels.length - 1 > dmxFrameSize) {
      throw const FormatException('The fixture has no usable pan and tilt patch.');
    }
    final bytes = <int, int>{};
    void write(int coarse, int? fine, double degrees, double range, bool inverted) {
      final half = fine == null ? 128 : 32768;
      final max = 2 * half - 1;
      final fraction = (degrees / (range * .5)).clamp(-1, 1);
      final raw = half + ((fraction < 0 ? half : half - 1) * fraction).round();
      final sent = inverted ? max - raw : raw;
      bytes[address + coarse] = fine == null ? sent : sent >> 8;
      if (fine != null) bytes[address + fine] = sent & 255;
    }

    write(_pan!, _panFine, pan, panRange, _reversePan != reversePan);
    write(_tilt!, _tiltFine, tilt, tiltRange, _reverseTilt != reverseTilt);
    return bytes;
  }

  int? _first(List<String> names) {
    for (final name in names) {
      if (_offsets[name] case final found?) return found.first;
    }
    return null;
  }

  List<double> get _size {
    if (_gdtf?.size case final size?) return vizVectorJson(size);
    if (_physical?.sizeMm case final size?) return [size.x / 1000, size.y / 1000, size.z / 1000];
    return switch (category) {
      'moving_head' => [.36, .60, .34],
      'uplight' => [.17, .21, .17],
      'pixel_bar' => [1.0, .18, .16],
      'strobe' => [.40, .27, .24],
      _ => [.27, .35, .29],
    };
  }

  /// Metadata shared by all slots using this fixture mode.
  Json modelJson(String id) => {
    'id': id,
    'name': name,
    'category': category,
    if (fixtureType != null) 'fixtureType': fixtureType,
    'size': _size,
    'panRangeDeg': _pan == null ? 0 : panRange,
    'tiltRangeDeg': _tilt == null ? 0 : tiltRange,
    'minBeamDeg': minBeam,
    'maxBeamDeg': maxBeam,
    'maxFlux': _gdtf?.lumens ?? _physical?.lumens ?? (category == 'moving_head' ? 14000 : 3100),
    'rangeM': category == 'moving_head' ? 30 : 14,
    'castsShadow': category == 'moving_head' || category == 'wash',
    'throwsLight': channels.isNotEmpty,
    'pixelCount': pixelCount,
    if (pixelShape != null) 'pixelShape': pixelShape,
    'mixer': mixer,
    'source': _gdtf != null
        ? 'gdtf'
        : _physical == null || [_physical.sizeMm, _physical.lumens, _physical.beamAngle, _physical.panAngle, _physical.tiltAngle].every((v) => v == null)
        ? 'fallback'
        : 'ofl',
    if (_gdtf case final fixture?)
      'gdtf': {
        'name': fixture.name,
        'mode': fixture.mode,
        'beamAngleDeg': ?fixture.beam,
        'weightKg': ?fixture.kilograms,
        'powerWatts': ?fixture.watts,
        'meshes': fixture.meshes,
        'geometry': ?fixture.geometry?.toJson(panRange: _pan == null ? 0 : panRange, tiltRange: _tilt == null ? 0 : tiltRange),
      },
    'wheel1': _wheels.isEmpty ? [] : _wheels[0].appearance,
    'wheel2': _wheels.length < 2 ? [] : _wheels[1].appearance,
  };

  /// Interprets the bytes after the player's output processing. Pan/tilt
  /// inversion and position offsets are already in the scene/movement bytes.
  FixtureState decode(Uint8List frame, int address, bool visible, VizShutterClock clock, double nowMs) {
    final start = address - 1;
    final valid = channels.isNotEmpty && start >= 0 && start + channels.length <= frame.length;
    final flags =
        (valid ? VizFlags.valid : 0) |
        VizFlags.approximate |
        (visible ? 0 : VizFlags.hidden) |
        (_shutter == null ? 0 : VizFlags.shutter) |
        (_dim == null ? 0 : VizFlags.dimmer);
    if (!valid) return FixtureState(flags: flags, beamDeg: maxBeam);
    int get(int i) => frame[start + i];
    double fraction(int coarse, int? fine) => fine == null ? get(coarse) / 255 : ((get(coarse) << 8) | get(fine)) / 65535;
    double axis(int? coarse, int? fine, double range) {
      if (coarse == null) return 0;
      final value = fine == null ? get(coarse) - 128 : ((get(coarse) << 8) | get(fine)) - 32768;
      return range * .5 * value / (value < 0 ? (fine == null ? 128 : 32768) : (fine == null ? 127 : 32767));
    }

    final shutter = _shutter == null ? _open : _shutterAt(channels[_shutter], get(_shutter));
    final anchor = clock.update(shutter.mode, shutter.rate, nowMs);
    final zoom = _zoom;
    final gdtfZoom = _gdtf?.zoom;
    _PrismSetting? prism;
    for (final channel in _prisms) {
      prism = channel.at(get);
      if (prism != null) break;
    }
    final pixels = pixelCellCount >= 2 ? _decodePixels(get) : const <int>[];
    return FixtureState(
      flags: flags,
      panDeg: axis(_pan, _panFine, panRange),
      tiltDeg: axis(_tilt, _tiltFine, tiltRange),
      dimmer: _dim == null ? 1 : fraction(_dim, _dimFine),
      mix: [for (final offsets in _mix) offsets.isEmpty ? 0 : offsets.fold(0, (sum, index) => sum + get(index)) / (255 * offsets.length)],
      beamDeg: zoom == null
          ? maxBeam
          : gdtfZoom != null && gdtfZoom.offset == zoom
          ? gdtfZoom.from + (gdtfZoom.to - gdtfZoom.from) * fraction(zoom, null)
          : maxBeam + (minBeam - maxBeam) * fraction(zoom, null),
      wheel1: _wheels.isEmpty ? vizNoWheel : _wheels[0].at(get(_wheels[0].offset)),
      wheel2: _wheels.length < 2 ? vizNoWheel : _wheels[1].at(get(_wheels[1].offset)),
      shutter: shutter.mode,
      rateHz: shutter.rate,
      duty: shutter.duty,
      anchorMs: anchor,
      prismFacets: prism?.facets ?? 0,
      prismLinear: prism?.linear ?? false,
      prismSpreadDeg: prism?.spread ?? 0,
      prismSpinRpm: prism?.rpm ?? 0,
      pixels: pixels,
    );
  }

  List<int> _decodePixels(int Function(int i) get) {
    final count = math.min(pixelCellCount, vizMaxPixelsPerFixture);
    final out = Uint8List(count * 3);
    final c0 = _mix[0], c1 = _mix[1], c2 = _mix[2];
    final white = _mix[3], amber = _mix[4], uv = _mix[5];
    final hasW = white.length >= count;
    final hasA = amber.length >= count;
    final hasU = uv.length >= count;
    final isCmy = mixer == 'cmy';
    for (var i = 0; i < count; i++) {
      final v0 = get(c0[i]) / 255.0;
      final v1 = get(c1[i]) / 255.0;
      final v2 = get(c2[i]) / 255.0;
      final w = hasW ? get(white[i]) / 255.0 : 0.0;
      final a = hasA ? get(amber[i]) / 255.0 : 0.0;
      final u = hasU ? get(uv[i]) / 255.0 : 0.0;
      final double r, g, b;
      if (isCmy) {
        r = ((1.0 - v0) + w * 0.35 + a * 0.45).clamp(0.0, 1.0);
        g = ((1.0 - v1) + w * 0.35 + a * 0.20).clamp(0.0, 1.0);
        b = ((1.0 - v2) + w * 0.35 + u * 0.45).clamp(0.0, 1.0);
      } else {
        r = (v0 + w * 0.92 + a * 1.00 + u * 0.35).clamp(0.0, 1.0);
        g = (v1 + w * 0.92 + a * 0.55 + u * 0.05).clamp(0.0, 1.0);
        b = (v2 + w * 0.92 + u * 0.95).clamp(0.0, 1.0);
      }
      final base = i * 3;
      out[base] = (r * 255).round();
      out[base + 1] = (g * 255).round();
      out[base + 2] = (b * 255).round();
    }
    return out;
  }
}

typedef _PrismSetting = ({int facets, bool linear, double spread, int rpm});

class _Prism {
  _Prism(this.offset, VizChannel channel, this.spinOffset, VizChannel? spinChannel, List<GdtfPrism> gdtf) {
    final channelName = snake(channel.name);
    final named = channel.ranges.map((range) => snake(range.name)).where(_facetToken.hasMatch).firstOrNull;
    final defaultLinear = channelName.contains('linear') || (named?.contains('linear') ?? false);
    final defaultFacets = _facets(channelName) ?? (named == null ? null : _facets(named)) ?? (defaultLinear ? 6 : 8);
    for (final range in gdtf.isEmpty ? channel.ranges : const <VizFunction>[]) {
      final name = snake(range.name);
      final facets = _facets(name) ?? defaultFacets;
      if (_off.hasMatch(name) || facets < 2 || !_inserted.hasMatch(name)) continue;
      final linear = name.contains('linear') || (defaultLinear && !name.contains('circular') && !name.contains('round'));
      final spread = double.tryParse(_spread.firstMatch(range.name)?[1] ?? '') ?? 0;
      for (var value = range.lower; value <= range.upper; value++) {
        _settings[value] = (facets: facets, linear: linear, spread: spread, rpm: _rpm(name, range, value));
      }
    }
    for (final range in gdtf) {
      for (var value = range.low; value <= range.high; value++) {
        _settings[value] = (facets: range.facets, linear: range.linear, spread: range.spread, rpm: 0);
      }
    }
    for (final range in spinChannel?.ranges ?? const <VizFunction>[]) {
      final name = snake(range.name);
      for (var value = range.lower; value <= range.upper; value++) {
        _spin[value] = _rpm(name, range, value);
      }
    }
  }

  static final _prism = RegExp(r'(?:^|_)prism(?:[0-9]+|_|$)');
  static final _rotation = RegExp(r'(?:^|_)(?:rotate|rotation|spin)[0-9]*(?:_|$)');
  static final _fine = RegExp(r'(?:^|_)fine[0-9]*(?:_|$)');
  static final _facetToken = RegExp(r'(?:^|_)([0-9]+)_facets?(?:_|$)|(?:^|_)prism_([0-9]+)(?:_|$)');
  static final _off = RegExp(r'^(?:open|off|out|none|clear|no_function|no_effect|no_prism|prism_off|prism_out|stop)(?:_|$)');
  static final _inserted = RegExp(r'prism|prsim|facet|insert|rotate|rotation|^on$|^index(?:_|$)');
  static final _spread = RegExp(r'(\d+(?:\.\d+)?)\s*[_ ]?\s*(?:degrees?|deg)\b');
  static final _reverse = RegExp(r'left|counter_?clockwise|ccw|reverse');
  static final _explicitRpm = RegExp(r'(?:^|_)([0-9]+)_?rpm(?:_|$)');

  static int? _facets(String name) {
    final match = _facetToken.firstMatch(name);
    return match == null ? null : int.tryParse(match[1] ?? match[2]!);
  }

  static int _rpm(String name, VizFunction range, int value) {
    if (_off.hasMatch(name) || !_rotation.hasMatch(name)) return 0;
    final sign = _reverse.hasMatch(name) ? -1 : 1;
    final fixed = int.tryParse(_explicitRpm.firstMatch(name)?[1] ?? '');
    final fraction = range.lower == range.upper ? .5 : (value - range.lower) / (range.upper - range.lower);
    final estimate = 1 + (59 * (name.contains('fast_to_slow') ? 1 - fraction : fraction)).round();
    return sign * (fixed ?? estimate);
  }

  static List<_Prism> fromChannels(List<VizChannel> channels, List<GdtfPrism> gdtf) {
    final inserts = <int>[], rotations = <int>[];
    for (final (index, channel) in channels.indexed) {
      if (!_prism.hasMatch(channel.name) || _fine.hasMatch(channel.name)) continue;
      (_rotation.hasMatch(channel.name) ? rotations : inserts).add(index);
    }
    return [
      for (final (index, offset) in inserts.indexed)
        _Prism(offset, channels[offset], rotations.elementAtOrNull(index), index < rotations.length ? channels[rotations[index]] : null, [
          for (final range in gdtf)
            if (range.offset == offset) range,
        ]),
    ];
  }

  final int offset;
  final int? spinOffset;
  final _settings = List<_PrismSetting?>.filled(256, null);
  final _spin = List<int>.filled(256, 0);

  _PrismSetting? at(int Function(int) read) {
    final setting = _settings[read(offset)];
    final spin = spinOffset;
    if (setting == null || spin == null || setting.rpm != 0) return setting;
    return (facets: setting.facets, linear: setting.linear, spread: setting.spread, rpm: _spin[read(spin)]);
  }
}

typedef _Gate = ({VizShutter mode, double rate, double duty});
const _open = (mode: VizShutter.open, rate: 0.0, duty: 1.0), _closed = (mode: VizShutter.closed, rate: 0.0, duty: 0.0);
final _pulsed = RegExp(r'pulse|slow.open|slow.close|fast.open|fast.close');
final _steady = RegExp(r'^(open|off|no[ _]?(function|effect)|stop)$');

_Gate _shutterAt(VizChannel channel, int value) {
  for (final r in channel.ranges) {
    if (value < r.lower || value > r.upper) continue;
    if (r.name == 'closed' || r.name == 'close' || r.name == 'blackout') return _closed;
    if (_steady.hasMatch(r.name)) return _open;
    final mode = r.name.contains('random')
        ? VizShutter.random
        : _pulsed.hasMatch(r.name)
        ? VizShutter.pulse
        : r.name.contains('strobe') || r.name.contains('speed')
        ? VizShutter.strobe
        : VizShutter.open;
    if (mode == VizShutter.open) return _open;
    final rate = r.lower == r.upper ? 6.0 : 1 + (value - r.lower) * 19 / (r.upper - r.lower);
    return (mode: mode, rate: rate, duty: mode == VizShutter.pulse ? .5 : .25);
  }
  return _open;
}

/// Maintains an epoch-relative phase anchor across equivalent shutter states.
class VizShutterClock {
  VizShutter _mode = VizShutter.open;
  double _rate = 0;
  int _anchor = 0;

  /// Anchors a mode change or a material change in strobe speed.
  int update(VizShutter mode, double rate, double nowMs) {
    if (mode != _mode || (rate - _rate).abs() >= .5) {
      _mode = mode;
      _rate = rate;
      _anchor = nowMs.floor() & 0xffffffff;
    }
    return _anchor;
  }
}

class _Wheel {
  _Wheel(this.offset, List<VizFunction> ranges, List<GdtfColor>? gdtf) {
    if (gdtf != null) {
      for (final range in gdtf) {
        _add(range.rgb, null, range.low, range.high);
      }
      return;
    }
    for (final range in ranges) {
      final names = range.name.split(RegExp(r'[/+]'));
      final firstNamed = _colour(names.first);
      final first = firstNamed ?? _colour(names.last);
      if (first == null) continue;
      final second = names.length > 1 && firstNamed != null ? _colour(names.last) : null;
      _add(first, second, range.lower, range.upper);
    }
  }

  final int offset;
  final appearance = <Json>[];
  final _map = List.filled(256, vizNoWheel);

  int at(int value) => _map[value];

  void _add(List<double> first, List<double>? second, int low, int high) {
    final id = appearance.length;
    appearance.add({'id': id, 'colorA': first, 'colorB': second ?? first, 'splitMix': second == null ? 0 : .5});
    for (var i = low; i <= high; i++) {
      _map[i] = id;
    }
  }
}

const _white = [1.0, 1.0, 1.0];
const _colours = <String, List<double>>{
  'white': _white,
  'open': _white,
  'clear': _white,
  'natural_white': [1, .91, .79],
  'cold_white': [.71, .85, 1],
  'red': [1, .025, .01],
  'orange': [1, .19, .015],
  'amber': [1, .32, .04],
  'yellow': [1, .87, .03],
  'dark_yellow': [.9, .6, .02],
  'green': [.02, 1, .04],
  'light_green': [.35, 1, .1],
  'blue': [.03, .09, 1],
  'cyan': [.03, .9, 1],
  'pastel_sky_blue': [.27, .7, 1],
  'purple': [.37, .035, 1],
  'magenta': [1, .04, .65],
  'pink': [1, .26, .60],
  'uv': [.15, .015, .62],
};

List<double>? _colour(String name) => _colours[name.trim().replaceAll(' ', '_')];
