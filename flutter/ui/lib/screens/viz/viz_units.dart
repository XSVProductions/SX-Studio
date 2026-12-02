/// Lengths for the 3D View. The venue is stored in metres; people here
/// measure halls in feet, so feet are the default everywhere on screen.
library;

/// One foot in metres, exactly.
const vizFootM = .3048;

/// [metres] as text in feet or metres, with its unit: `11.48 ft`, `3.5 m`.
String vizLength(double metres, {bool feet = true, int places = 2}) {
  final v = feet ? metres / vizFootM : metres;
  return '${_trim(v.toStringAsFixed(places))} ${feet ? 'ft' : 'm'}';
}

/// [metres] as a bare number in feet or metres, for an input box.
String vizLengthField(double metres, {bool feet = true, int places = 2}) => _trim((feet ? metres / vizFootM : metres).toStringAsFixed(places));

String _trim(String s) {
  if (!s.contains('.')) return s == '-0' ? '0' : s;
  s = s.replaceFirst(RegExp(r'0+$'), '');
  if (s.endsWith('.')) s = s.substring(0, s.length - 1);
  return s == '-0' ? '0' : s;
}

final _ftIn = RegExp(r'''^(-?\d+(?:\.\d+)?)\s*(?:'|ft|feet|foot)\s*(?:(\d+(?:\.\d+)?)\s*(?:"|in|inch|inches)?)?$''');
final _plain = RegExp(r'^(-?\d*\.?\d+)\s*(ft|feet|foot|in|inch|inches|m|metres|meters|cm|mm)?$');

/// Reads a length typed by a person, to metres. A bare number is in the
/// screen's unit ([feet]). Also takes `12 ft`, `12'6"`, `12' 6`, `150 in`,
/// `3.5 m`, `350 cm`. Null when it isn't a length.
double? vizParseLength(String text, {bool feet = true}) {
  final t = text.trim().toLowerCase();
  if (t.isEmpty) return null;
  final fi = _ftIn.firstMatch(t);
  if (fi != null) {
    final ft = double.parse(fi.group(1)!).abs();
    final inch = fi.group(2) == null ? 0.0 : double.parse(fi.group(2)!);
    return (ft + inch / 12) * (t.startsWith('-') ? -1 : 1) * vizFootM;
  }
  final m = _plain.firstMatch(t);
  if (m == null) return null;
  final v = double.parse(m.group(1)!);
  return switch (m.group(2)) {
    null => feet ? v * vizFootM : v,
    'ft' || 'feet' || 'foot' => v * vizFootM,
    'in' || 'inch' || 'inches' => v * vizFootM / 12,
    'cm' => v / 100,
    'mm' => v / 1000,
    _ => v,
  };
}

/// A flat 1-based DMX address as universe and channel: `U1 1`, `U2 37`.
/// Empty for an unpatched fixture (0).
String vizAddress(int flat) {
  if (flat <= 0) return '';
  return 'U${(flat - 1) ~/ 512 + 1} ${(flat - 1) % 512 + 1}';
}
