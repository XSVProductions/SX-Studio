import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;

import '../show/show_env.dart';
import '../show/text_files.dart';
import '../sx/remote_setup.dart';

// SHOWXPRESS ART-NET, for the output comparison. ShowXpress sends Art-Net
// only when both are set:
//   param.ini  [Network]  ARTNETENABLE = yes
//   fixtures.ini          artnet_ip = 127.0.0.1   after every address line
// and only while its own DMX interface is plugged in. Both files may only be
// changed while ShowXpress is closed, or it writes its own copy back.
//
// Turning it on keeps copies of both files in SX Studio's settings folder
// (never in the show). Putting it back writes the copies back when the files
// are still as SX Studio left them, and otherwise takes out only the lines it
// added, so a change made in ShowXpress in between is kept.

const _ip = 'artnet_ip = 127.0.0.1';
final _enableRx = RegExp(r'^ARTNETENABLE = .*$', multiLine: true, caseSensitive: false);
final _onRx = RegExp(r'^ARTNETENABLE = yes\s*$', multiLine: true, caseSensitive: false);
final _addressRx = RegExp(r'^address = \d+\s*$', caseSensitive: false);
final _ipRx = RegExp(r'^artnet_ip = ', caseSensitive: false);

const _closedFirst = 'ShowXpress is OPEN - NOTHING was changed. Close ShowXpress (save first) and try again.';

/// The folder in SX Studio's settings where the copies are kept.
String sxArtNetBackupDir(String settingsFolder) => p.join(settingsFolder, 'compare', 'showxpress_files');

String _fixturesPath(ShowEnv env) => env.path('fixtures.ini');

/// A text file as found: its text, byte order mark and line break.
class _Found {
  _Found(this.path) {
    bytes = File(path).readAsBytesSync();
    bom = hasBom(bytes);
    text = readText(path);
    nl = text.contains('\r\n') ? '\r\n' : '\n';
  }

  final String path;
  late final List<int> bytes;
  late final bool bom;
  late final String text;
  late final String nl;
}

/// True when ShowXpress is set to send Art-Net to this computer: param.ini
/// turns it on and every fixture in the show has an Art-Net address.
bool sxSendsArtNet(ShowEnv env, {String? paramPath}) {
  final pp = paramPath ?? paramIniPath(env);
  final fx = _fixturesPath(env);
  if (!File(pp).existsSync() || !File(fx).existsSync()) return false;
  if (!_onRx.hasMatch(readText(pp))) return false;
  final lines = readLines(fx);
  var any = false;
  for (var i = 0; i < lines.length; i++) {
    if (!_addressRx.hasMatch(lines[i])) continue;
    any = true;
    if (i + 1 >= lines.length || !_ipRx.hasMatch(lines[i + 1])) return false;
  }
  return any;
}

/// True when SX Studio turned ShowXpress's Art-Net on and keeps the copies
/// to put the files back with.
bool sxArtNetChanged(String settingsFolder) => File(p.join(sxArtNetBackupDir(settingsFolder), 'state.json')).existsSync() && _state(settingsFolder).isNotEmpty;

Map<String, String> _state(String settingsFolder) {
  final f = File(p.join(sxArtNetBackupDir(settingsFolder), 'state.json'));
  if (!f.existsSync()) return const {};
  try {
    final j = jsonDecode(f.readAsStringSync());
    if (j is! Map) return const {};
    return {for (final e in j.entries) '${e.key}': '${e.value}'};
  } on FormatException {
    return const {};
  }
}

/// Sets ShowXpress up to send Art-Net to this computer. Refuses while
/// ShowXpress is open. Returns the text report.
String sxArtNetOn(ShowEnv env, String settingsFolder, {String? paramPath}) {
  if (env.sxRunning()) throw ToolError(_closedFirst);
  final pp = paramPath ?? paramIniPath(env);
  final fx = _fixturesPath(env);
  if (!File(pp).existsSync()) throw ToolError('ShowXpress settings file not found ($pp). NOTHING was changed.');
  if (!File(fx).existsSync()) throw ToolError("The show's fixture list (fixtures.ini) was not found. NOTHING was changed.");
  if (sxSendsArtNet(env, paramPath: pp)) return '  ShowXpress already sends Art-Net - nothing to change.';

  final param = _Found(pp), fixtures = _Found(fx);
  var pt = param.text;
  if (_enableRx.hasMatch(pt)) {
    pt = pt.replaceAll(_enableRx, 'ARTNETENABLE = yes');
  } else if (RegExp(r'^\[Network\]', multiLine: true, caseSensitive: false).hasMatch(pt)) {
    pt = pt.replaceFirst(RegExp(r'^\[Network\][ \t]*(?=\r?$)', multiLine: true, caseSensitive: false), '[Network]${param.nl}ARTNETENABLE = yes');
  } else {
    pt = '${pt.replaceFirst(RegExp(r'[\r\n]+$'), '')}${param.nl}[Network]${param.nl}ARTNETENABLE = yes${param.nl}';
  }
  final lines = fixtures.text.split(fixtures.nl);
  final out = <String>[];
  var added = 0;
  for (var i = 0; i < lines.length; i++) {
    out.add(lines[i]);
    if (_addressRx.hasMatch(lines[i]) && !(i + 1 < lines.length && _ipRx.hasMatch(lines[i + 1]))) {
      out.add(_ip);
      added++;
    }
  }
  final ft = out.join(fixtures.nl);

  // the copies and the state first: if anything after fails, the files can still be put back
  final dir = Directory(sxArtNetBackupDir(settingsFolder))..createSync(recursive: true);
  File(p.join(dir.path, 'param.ini')).writeAsBytesSync(param.bytes);
  File(p.join(dir.path, 'fixtures.ini')).writeAsBytesSync(fixtures.bytes);
  writeTextSafely(p.join(dir.path, 'state.json'), jsonEncode({'param': pp, 'fixtures': fx, 'when': env.now().toIso8601String()}), bom: false);
  final changed = <String>[];
  if (pt != param.text) {
    writeTextSafely(pp, pt, bom: param.bom);
    changed.add('  ShowXpress settings: Art-Net output turned on');
  }
  if (ft != fixtures.text) {
    try {
      writeTextSafely(fx, ft, bom: fixtures.bom);
    } catch (_) {
      writeBytesSafely(pp, param.bytes);
      rethrow;
    }
    changed.add('  Fixtures: $added sent to this computer over Art-Net');
  }
  File(p.join(dir.path, 'param.after')).writeAsBytesSync(File(pp).readAsBytesSync());
  File(p.join(dir.path, 'fixtures.after')).writeAsBytesSync(File(fx).readAsBytesSync());
  return [
    '  ShowXpress set to send Art-Net (works from the next time ShowXpress opens, with its DMX interface plugged in):',
    ...changed,
    '  The files as they were are kept in SX Studio\'s settings, to put back afterwards.',
  ].join('\n');
}

/// Puts ShowXpress's files back as they were before [sxArtNetOn]. Refuses
/// while ShowXpress is open. Returns the text report.
String sxArtNetPutBack(ShowEnv env, String settingsFolder) {
  if (env.sxRunning()) throw ToolError(_closedFirst);
  final st = _state(settingsFolder);
  if (st.isEmpty) return '  SX Studio has not changed ShowXpress\'s files - nothing to put back.';
  final dir = sxArtNetBackupDir(settingsFolder);
  final out = <String>[];
  for (final (key, label) in const [('param', 'ShowXpress settings'), ('fixtures', 'Fixtures')]) {
    final target = st[key] ?? '';
    final before = File(p.join(dir, '$key.ini')), after = File(p.join(dir, '$key.after'));
    if (target.isEmpty || !before.existsSync() || !File(target).existsSync()) continue;
    final now = File(target).readAsBytesSync();
    if (after.existsSync() && _same(now, after.readAsBytesSync())) {
      writeBytesSafely(target, before.readAsBytesSync());
      out.add('  $label: put back as they were');
      continue;
    }
    // changed in ShowXpress since: take out only what SX Studio added
    final f = _Found(target);
    final was = readText(before.path);
    String t;
    if (key == 'param') {
      final old = _enableRx.firstMatch(was)?[0];
      t = old != null
          ? f.text.replaceAll(_enableRx, old)
          : f.text.replaceAll(RegExp(r'^ARTNETENABLE = yes[ \t]*\r?\n', multiLine: true, caseSensitive: false), '');
    } else {
      final lines = f.text.split(f.nl);
      final keep = <String>[];
      for (var i = 0; i < lines.length; i++) {
        if (lines[i] == _ip && i > 0 && _addressRx.hasMatch(lines[i - 1]) && !was.contains(_ip)) continue;
        keep.add(lines[i]);
      }
      t = keep.join(f.nl);
    }
    if (t != f.text) {
      writeTextSafely(target, t, bom: f.bom);
      out.add('  $label: Art-Net lines taken out (the rest kept, it changed since)');
    }
  }
  writeTextSafely(p.join(dir, 'state.json'), '{}', bom: false);
  if (out.isEmpty) return '  ShowXpress\'s files were already back as they were.';
  return ['  ShowXpress put back (from the next time it opens):', ...out].join('\n');
}

bool _same(List<int> a, List<int> b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
