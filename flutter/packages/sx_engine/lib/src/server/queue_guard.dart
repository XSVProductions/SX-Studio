import 'dart:io';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../player/sx_show.dart';
import '../show/show_env.dart';
import '../sx/remote_setup.dart';
import 'api.dart';

String _identity(String path) {
  if (path.isEmpty) return '';
  final dir = Directory(path);
  return dir.existsSync() ? dir.resolveSymbolicLinksSync() : p.normalize(p.absolute(path));
}

Map<String, String> _snapshot(ShowEnv current, ApiRoute route) {
  final paths = {
    ...sxStamps(current.root, sxListed(current.root)).keys.map(current.path),
    current.path('flip_state.json'),
    current.path('rig_test.json'),
    if (route.path == '/api/compare/artnet' || route.path == '/api/remote/enable') paramIniPath(current),
    if (Directory(current.path('fixtures')).existsSync())
      for (final f in Directory(current.path('fixtures')).listSync(followLinks: false).whereType<File>().where(isShowInput)) f.path,
  };
  return {for (final path in paths) p.normalize(p.absolute(path)): File(path).existsSync() ? sha256.convert(File(path).readAsBytesSync()).toString() : '-'};
}

/// What a queued save saw of the show when it was submitted: the show
/// folder, the Google Drive copy and a hash of every file the write could
/// touch. Plain JSON, so a queue kept on disk can check it after a restart.
Json queuedShowState(ShowEnv Function() show, ApiRoute route, {String Function()? drive}) {
  final env = show();
  final mirror = drive == null ? null : _identity(drive());
  return {
    'root': _identity(env.root),
    'mirror': ?mirror,
    'before': _snapshot(env, route),
    if (mirror != null && mirror.isNotEmpty) 'remote': _snapshot(ShowEnv(mirror), route),
  };
}

/// Why the queued save must not run now, or null when the show is still the
/// one [state] saw. Compares bytes, so a ShowXpress close that only rewrites
/// timestamps is safe.
String? checkQueuedShow(ShowEnv Function() show, ApiRoute route, Json state, {String Function()? drive}) {
  Map<String, String>? hashes(Object? raw) => raw is Map ? {for (final e in raw.entries) '${e.key}': '${e.value}'} : null;
  final root = state['root'];
  final before = hashes(state['before']);
  if (root is! String || before == null) return 'The queued save could not be checked. Review the save and submit it again.';
  final mirror = state['mirror'] as String?;
  final remote = hashes(state['remote']);
  bool unchanged(Map<String, String> a, Map<String, String> b) => a.length == b.length && a.entries.every((file) => b[file.key] == file.value);

  final current = show();
  if (!p.equals(root, _identity(current.root))) return 'The active show changed. Review the save and submit it again.';
  if (drive != null && !p.equals(mirror ?? '', _identity(drive()))) return 'The Google Drive show changed. Review the save and submit it again.';
  if (!unchanged(before, _snapshot(current, route)) || (remote != null && !unchanged(remote, _snapshot(ShowEnv(mirror!), route)))) {
    return 'The show files changed while this save was waiting. Review the save and submit it again.';
  }
  return null;
}

/// Captures the show now and returns its check for later.
String? Function() captureQueuedShow(ShowEnv Function() show, ApiRoute route, {String Function()? drive}) {
  final state = queuedShowState(show, route, drive: drive);
  return () => checkQueuedShow(show, route, state, drive: drive);
}
