import 'dart:io';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;

import '../player/sx_show.dart';
import '../show/show_env.dart';
import '../sx/remote_setup.dart';
import 'api.dart';

/// Captures the show write inputs when the operator submits a queued save.
/// Compare bytes so a ShowXpress close that only rewrites timestamps is safe.
String? Function() captureQueuedShow(ShowEnv Function() show, ApiRoute route, {String Function()? drive}) {
  String identity(String path) {
    if (path.isEmpty) return '';
    final dir = Directory(path);
    return dir.existsSync() ? dir.resolveSymbolicLinksSync() : p.normalize(p.absolute(path));
  }

  final env = show();
  final root = identity(env.root);
  final mirror = drive == null ? null : identity(drive());

  Map<String, String> snapshot(ShowEnv current) {
    final paths = {
      ...sxStamps(current.root, sxListed(current.root)).keys.map(current.path),
      current.path('flip_state.json'),
      current.path('rig_test.json'),
      if (route.path == '/api/compare/artnet' || route.path == '/api/remote/enable') paramIniPath(current),
      if (Directory(current.path('fixtures')).existsSync())
        for (final f in Directory(current.path('fixtures')).listSync(followLinks: false).whereType<File>()) f.path,
    };
    return {for (final path in paths) p.normalize(p.absolute(path)): File(path).existsSync() ? sha256.convert(File(path).readAsBytesSync()).toString() : '-'};
  }

  final before = snapshot(env);
  final remote = mirror == null || mirror.isEmpty ? null : snapshot(ShowEnv(mirror));
  bool unchanged(Map<String, String> a, Map<String, String> b) => a.length == b.length && a.entries.every((file) => b[file.key] == file.value);
  return () {
    final current = show();
    if (!p.equals(root, identity(current.root))) return 'The active show changed. Review the save and submit it again.';
    if (drive != null && !p.equals(mirror!, identity(drive()))) return 'The Google Drive show changed. Review the save and submit it again.';
    if (!unchanged(before, snapshot(current)) || (remote != null && !unchanged(remote, snapshot(ShowEnv(mirror!))))) {
      return 'The show files changed while this save was waiting. Review the save and submit it again.';
    }
    return null;
  };
}
