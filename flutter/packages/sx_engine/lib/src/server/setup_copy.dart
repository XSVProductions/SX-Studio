import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;

import '../settings/settings_store.dart';
import '../show/text_files.dart';

/// The ShowXpress-side setup files an SX Studio project keeps its own copy of:
/// hotkeys and cue lists, the APC40 layout, effects, music, the night plan,
/// gig safety, the pixel map and the DMX output choice.
const setupFiles = ['cues.json', 'apc40.json', 'effects.json', 'music.json', 'night.json', 'gig_safety.json', 'pixel_map.json', 'dmx_output.json'];

/// Written in a project folder once its setup was copied, so the automatic
/// copy runs only the first time a project opens.
const setupCopiedMarker = 'setup_copied.json';

/// Copies the ShowXpress-side setup in [from] (the settings folder) into a
/// project's own settings folder [to]. The tab order, hidden tabs, tab names
/// and scene layout come from `settings.json`.
///
/// With [replace] false only what the project does not have yet is copied.
/// With [replace] true the project's own files are kept in
/// `before-copy-<time>` first, then replaced. Answers the names copied.
List<String> copySetup(String from, String to, {required bool replace, DateTime? now}) {
  if (p.equals(p.normalize(p.absolute(from)), p.normalize(p.absolute(to)))) return const [];
  Directory(to).createSync(recursive: true);
  final copied = <String>[];
  String? backup;
  void keep(String name) {
    final own = File(p.join(to, name));
    if (!own.existsSync()) return;
    backup ??= p.join(to, 'before-copy-${(now ?? DateTime.now()).toIso8601String().replaceAll(RegExp(r'[:.]'), '-')}');
    Directory(backup!).createSync(recursive: true);
    own.copySync(p.join(backup!, name));
  }

  for (final name in setupFiles) {
    final source = File(p.join(from, name));
    if (!source.existsSync()) continue;
    final target = File(p.join(to, name));
    if (target.existsSync()) {
      if (!replace) continue;
      keep(name);
    }
    writeBytesSafely(target.path, source.readAsBytesSync());
    copied.add(name);
  }

  final shared = File(p.join(from, 'settings.json'));
  if (shared.existsSync()) {
    final own = File(p.join(to, 'settings.json'));
    if (replace || !own.existsSync()) {
      final source = SettingsStore(from).readRaw();
      final current = own.existsSync() ? _json(own) : <String, Object?>{};
      final changed = {for (final key in SettingsStore.workspaceKeys) key: source[key]};
      if (changed.entries.any((e) => jsonEncode(current[e.key]) != jsonEncode(e.value))) {
        keep('settings.json');
        writeTextSafely(own.path, jsonEncode({...current, ...changed}), bom: false);
        copied.add('settings.json');
      }
    }
  }
  return copied;
}

/// Copies the setup into a project the first time it opens, when the project
/// has none of its own yet. Answers the names copied.
List<String> seedSetup(String from, String to) {
  final marker = File(p.join(to, setupCopiedMarker));
  if (marker.existsSync()) return const [];
  final own = [...setupFiles, 'settings.json'].any((name) => File(p.join(to, name)).existsSync());
  final copied = own ? const <String>[] : copySetup(from, to, replace: false);
  markSetupCopied(to, copied);
  return copied;
}

/// Records that [to] has had its setup copied (or chose its own).
void markSetupCopied(String to, List<String> copied, {DateTime? now}) {
  try {
    Directory(to).createSync(recursive: true);
    writeTextSafely(p.join(to, setupCopiedMarker), jsonEncode({'at': (now ?? DateTime.now()).toIso8601String(), 'copied': copied}), bom: false);
  } on FileSystemException {
    // Without the marker the next open checks again, which copies nothing new.
  }
}

Map<String, Object?> _json(File f) {
  try {
    final j = jsonDecode(readText(f.path));
    return j is Map ? j.cast<String, Object?>() : {};
  } on FormatException {
    return {};
  }
}

/// Names a person reads, for the copied files.
String setupWords(List<String> copied) {
  const words = {
    'cues.json': 'hotkeys and cue lists',
    'apc40.json': 'APC40 layout',
    'effects.json': 'effects',
    'music.json': 'music settings',
    'night.json': 'night plan',
    'gig_safety.json': 'gig safety',
    'pixel_map.json': 'pixel map',
    'dmx_output.json': 'DMX output',
    'settings.json': 'tabs and scene layout',
  };
  return [for (final name in copied) words[name] ?? name].join(', ');
}
