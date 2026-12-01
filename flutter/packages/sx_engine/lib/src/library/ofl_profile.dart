import 'ofl_library.dart';

// Turns one mode of an Open Fixture Library fixture into a ShowXpress
// profile (fixtures/<model>.txt). New in SX Studio.

/// The ShowXpress model name for [mode] of [f]: "Chauvet DJ Intimidator Spot
/// 260 (14ch)". Safe as a Windows file name.
String sxModelName(OflFixture f, OflMode mode) {
  final m = mode.shortName.isNotEmpty ? mode.shortName : mode.name;
  final raw = '${f.maker} ${f.name} ($m)';
  return raw
      .replaceAll('[', '(')
      .replaceAll(']', ')')
      .replaceAll(RegExp(r'[\\/:*?"<>|=\x00-\x1f]'), ' ')
      .replaceAll(RegExp(r'\s+'), ' ')
      .replaceAll(RegExp(r'[. ]+$'), '')
      .trim();
}

const _colors = {
  'Red': 'red',
  'Green': 'green',
  'Blue': 'blue',
  'White': 'white',
  'Amber': 'amber',
  'UV': 'uv',
  'Cyan': 'cyan',
  'Magenta': 'magenta',
  'Yellow': 'yellow',
  'Lime': 'lime',
  'Indigo': 'indigo',
  'Warm White': 'warm_white',
  'Cold White': 'cold_white',
};

/// The names ShowXpress and SX Studio know channels by, one per channel of
/// [mode] ("pan", "upan", "dimmer", "shutter", "color", "gobo"...). A channel
/// OFL leaves unused is "reserved". Pixel channels keep one name for every
/// pixel, as ShowXpress's own pixel profiles do; other repeats get 2, 3...
List<String> sxChannelNames(OflFixture f, OflMode mode) {
  String base(OflChannel ch) {
    final caps = ch.caps;
    final type = ch.mainType;
    final lower = ch.name.toLowerCase();
    String wheelKind() {
      for (final c in caps) {
        if (!const ['WheelSlot', 'WheelShake', 'WheelRotation'].contains(c.type)) continue;
        final slots = f.wheels[ch.name] ?? f.wheels.entries.where((e) => lower.contains(e.key.toLowerCase())).firstOrNull?.value ?? const [];
        if (slots.contains('Gobo')) return 'gobo';
        if (slots.contains('Color')) return 'color';
        if (slots.contains('Prism')) return 'prism';
      }
      if (lower.contains('gobo')) return 'gobo';
      if (lower.contains('colo')) return 'color';
      return snake(ch.name);
    }

    return switch (type) {
      'Pan' => 'pan',
      'Tilt' => 'tilt',
      'PanContinuous' => 'pan_continuous',
      'TiltContinuous' => 'tilt_continuous',
      'Intensity' => 'dimmer',
      'ColorIntensity' => _colorOf(ch) ?? snake(ch.name),
      'ShutterStrobe' => 'shutter',
      'StrobeSpeed' => 'strobe_speed',
      'StrobeDuration' => 'strobe_duration',
      'WheelSlot' || 'WheelShake' || 'WheelRotation' => wheelKind(),
      'WheelSlotRotation' => lower.contains('prism') ? 'prism_rotate' : 'gobo_rotate',
      'ColorPreset' => 'color_macro',
      'ColorTemperature' => 'linear_cto',
      'PanTiltSpeed' => 'pantilt_speed',
      'Speed' => 'speed_control',
      'Effect' => 'effect_macro',
      'EffectSpeed' => 'effect_speed',
      'Zoom' => 'zoom',
      'Focus' => 'focus',
      'Iris' => 'iris',
      'Frost' => 'frost',
      'Prism' => 'prism',
      'PrismRotation' => 'prism_rotate',
      'Maintenance' => 'control',
      'Fog' || 'FogOutput' => 'fog',
      '' => 'reserved',
      _ => snake(ch.name).isEmpty ? snake(type) : snake(ch.name),
    };
  }

  final out = <String>[];
  final seen = <String, int>{};
  final channels = mode.channels;
  for (var i = 0; i < channels.length; i++) {
    final ch = channels[i];
    if (ch == null) {
      out.add('reserved');
      continue;
    }
    String name;
    if (ch.fine > 0) {
      final coarse = channels.indexWhere((c) => c != null && c.fine == 0 && c.key == ch.coarse);
      final cn = coarse >= 0 && coarse < out.length ? out[coarse] : snake(ch.coarse);
      name = ch.fine == 1 && const ['pan', 'tilt', 'dimmer', 'red', 'green', 'blue', 'white'].contains(cn)
          ? 'u$cn'
          : '${cn}_fine${ch.fine == 1 ? '' : ch.fine}';
    } else {
      name = base(ch);
      if (!ch.pixel && name != 'reserved') {
        final n = (seen[name] ?? 0) + 1;
        seen[name] = n;
        if (n > 1) name = '$name$n';
      }
    }
    out.add(name);
  }
  return out;
}

String? _colorOf(OflChannel ch) {
  for (final c in ch.caps) {
    if (c.type == 'ColorIntensity' && _colors[c.color] != null) return _colors[c.color];
  }
  return null;
}

/// ShowXpress's view type for [f]: how it draws it in the 2D and 3D views.
String sxViewType(OflFixture f, OflMode mode) {
  final cats = f.categories;
  final hasGobo = f.wheels.values.any((s) => s.contains('Gobo'));
  if (cats.contains('Moving Head')) return hasGobo ? 'HEAD' : 'HEAD_WASH';
  if (cats.contains('Scanner')) return 'MIRROR';
  if (cats.contains('Strobe') || cats.contains('Blinder')) return 'STROBE';
  if (cats.contains('Matrix')) return 'COLOR_PANEL';
  if (cats.contains('Pixel Bar')) return 'COLOR_TUBE';
  if (cats.contains('Color Changer')) return 'COLOR_CHANGER';
  if (cats.contains('Dimmer')) return 'PAR_CAN';
  return 'NOTHING';
}

/// The whole profile file for [mode] of [f], as ShowXpress writes one, with
/// CRLF line ends. Write it with a byte order mark.
String sxProfileText(OflFixture f, OflMode mode) {
  final view = sxViewType(f, mode);
  final head = view == 'HEAD' || view == 'HEAD_WASH' || view == 'MIRROR';
  String deg(double? v, int fallback) => '${v == null || v <= 0 ? fallback : v.round()}';
  final lines = <String>[
    'ViewType = VIEW_TYPE_$view',
    'ViewPower = VIEW_POWER_LED30W',
    'ViewAnglePan = ${deg(f.panAngle, head ? 540 : 120)}',
    'ViewAngleTilt = ${deg(f.tiltAngle, head ? 270 : 90)}',
    'ViewAngleBeam = ${deg(f.beamAngle, 16)}',
    'ViewReversePan = FALSE',
    'ViewReverseTilt = FALSE',
    'ViewReverseDimmer = FALSE',
    'ViewReverseIris = FALSE',
    'ViewColor = 16777215',
    '2DViewImage = ',
    '',
  ];
  final names = sxChannelNames(f, mode);
  for (var i = 0; i < mode.channels.length; i++) {
    final ch = mode.channels[i];
    lines.add('Channel = ${names[i]}');
    final ranges = ch == null
        ? const <String>[]
        : ch.fine > 0
        ? ['16 bit,0,255']
        : [
            for (final c in ch.caps)
              if (c.lo <= c.hi && c.hi <= 255) '${c.label.replaceAll(',', '_')},${c.lo},${c.hi}',
          ];
    if (ranges.isNotEmpty) lines.add(' ${ranges.join(' ')} ');
    lines.add('');
  }
  return '${lines.join('\r\n')}\r\n';
}
