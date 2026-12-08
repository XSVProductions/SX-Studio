import 'package:sx_api/sx_api.dart';

import '../../player/lab_player.dart';
import '../../show/show_env.dart';
import '../../tools/load_in.dart';
import '../engine.dart';

/// The load-in walk in Rig Test. Phones walk the rig too: that is where the
/// crew stands. New in SX Studio.
void registerLoadInRoutes(Engine e) {
  final walk = LoadInWalk(
    show: e.show,
    settingsFolder: () => e.workspace.preferences,
    output: () {
      final player = e.find<LabPlayer>()?.player;
      return player == null || !player.running ? null : player.setAimOverride;
    },
  );
  e.provide<LoadInWalk>(walk);

  e.api.get('/api/loadin', (req) => walk.info());
  e.api.post('/api/loadin/start', (req) => walk.start());
  e.api.post('/api/loadin/mark', (req) => walk.mark(req.body.str('mark')));
  e.api.post('/api/loadin/flip', (req) => walk.flip(req.body.str('axis')));
  e.api.post('/api/loadin/go', (req) {
    final i = req.body['i'];
    if (i is! num || i != i.roundToDouble()) throw ToolError('Which head?');
    return walk.go(i.toInt());
  });
  e.api.post('/api/loadin/end', (req) => walk.end());
}
