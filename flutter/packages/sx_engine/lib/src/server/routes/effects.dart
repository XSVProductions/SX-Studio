import 'package:sx_api/sx_api.dart';

import '../../player/player_links.dart';
import '../../show/show_env.dart';
import '../../tools/effects.dart';
import '../engine.dart';

/// The Effects tab: 8 effects the SX Player runs on top of the scenes.
/// Phones reach them too: they are live control, like the player's buttons.
/// New in SX Studio.
void registerEffectsRoutes(Engine e) {
  final fx = EffectsControl(show: e.show, settingsFolder: e.settingsFolder, player: () => e.find<PlayerControl>());
  e.provide<EffectsControl>(fx);
  e.provide<PlayerEffectsLink>(fx);

  e.api.get('/api/effects', (req) => fx.info());

  e.api.post('/api/effects/set', (req) {
    final n = req.body['slot'];
    if (n is! num || n != n.roundToDouble()) throw ToolError('Which effect?');
    final s = FxSlot.fromJson(req.body);
    final kind = req.body['kind'];
    if (kind is! String || !fxKinds.containsKey(kind)) throw ToolError('There is no effect called $kind.');
    return fx.set(n.toInt(), s);
  });

  e.api.post('/api/effects/off', (req) => fx.off());
}
