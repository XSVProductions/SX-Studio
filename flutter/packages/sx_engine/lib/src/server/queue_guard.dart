import 'dart:io';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;

import '../player/sx_show.dart';
import '../show/show_env.dart';
import '../sx/remote_setup.dart';
import 'api.dart';

/// Captures the show write inputs when the operator submits a queued save.
/// Compare bytes so a ShowXpress close that only rewrites timestamps is safe.
String? Function() captureQueuedShow(ShowEnv Function() show, ApiRoute route) {
  final env = show();
  final root = Directory(env.root).resolveSymbolicLinksSync();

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
  return () {
    final current = show();
    if (!p.equals(root, Directory(current.root).resolveSymbolicLinksSync())) return 'The active show changed. Review the save and submit it again.';
    final after = snapshot(current);
    if (before.length != after.length || before.entries.any((file) => after[file.key] != file.value)) {
      return 'The show files changed while this save was waiting. Review the save and submit it again.';
    }
    return null;
  };
}
