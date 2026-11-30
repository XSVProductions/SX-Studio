import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../../player/player_links.dart';
import '../../player/player_files.dart' show PlayerError;
import '../../player/sx_show.dart';
import '../../show/show_env.dart';
import '../engine.dart';

/// Settings > Show file: whether the SX Player plays from SX Studio's own
/// show file (an .sxshow, kept in the settings folder) instead of the show's
/// ShowXpress files, and making that file. Off until the user turns it on.
/// ShowXpress's files are only read. New in the Flutter app (step 4 of
/// moving off ShowXpress, phase B). Laptop only, like DMX output.
void registerShowFileRoutes(Engine e) {
  final dir = e.settingsFolder;

  ShowFileInfo info({String message = ''}) {
    final env = e.show();
    final path = sxShowPath(env.root, dir: dir);
    SxShow? show;
    try {
      if (File(path).existsSync()) show = SxShow.read(path);
    } on FormatException {
      show = null; // another version, or damaged: made again on the next start
    } on FileSystemException {
      show = null;
    }
    final mine = show != null && show.root == env.root ? show : null;
    return ShowFileInfo(
      play: readPlayFromShowFile(dir),
      built: mine?.builtAt.toUtc().toIso8601String() ?? '',
      stale: mine == null || sxShowStale(mine, env, settings: dir),
      buttons: mine?.board.buttons.length ?? 0,
      scenes: mine?.sceneCount ?? 0,
      movements: mine?.moveCount ?? 0,
      broken: mine?.broken ?? const [],
      fixtures: mine?.rig.fixtures.length ?? 0,
      models: mine?.rig.profiles.length ?? 0,
      groups: mine?.rig.groups.length ?? 0,
      notes: mine?.rig.notes ?? const [],
      running: e.find<PlayerControl>()?.running ?? false,
      message: message,
    );
  }

  e.api.get('/api/show-file', (req) => info(), phone: false);

  e.api.post('/api/show-file/save', (req) {
    final play = req.body['play'];
    if (play is! bool) throw ToolError('Nothing to save.');
    writePlayFromShowFile(dir, play);
    final running = e.find<PlayerControl>()?.running ?? false;
    final when = running ? ' It applies the next time the SX Player starts.' : '';
    return info(message: play ? 'Saved. The SX Player plays from the show file.$when' : "Saved. The SX Player plays from the show's ShowXpress files.$when");
  }, phone: false);

  e.api.post('/api/show-file/build', (req) {
    final env = e.show();
    try {
      importSxShow(env, settings: dir).write(sxShowPath(env.root, dir: dir));
    } on PlayerError catch (err) {
      throw ToolError(err.message);
    } on FileSystemException catch (err) {
      throw ToolError('Could not make the show file: ${err.message}');
    }
    return info(message: 'Made the show file from the ShowXpress files.');
  }, phone: false);
}
