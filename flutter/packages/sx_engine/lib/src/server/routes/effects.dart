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
    final target = req.body['slot'];
    if (target is! String && target is! int) throw ToolError('Which effect?');
    final s = FxSlot.fromJson(req.body);
    final kind = req.body['kind'];
    if (kind is! String || !fxKinds.containsKey(kind)) throw ToolError('There is no effect called $kind.');
    return fx.set(target, s);
  });

  e.api.post('/api/effects/add', (req) => fx.add());
  e.api.post('/api/effects/delete', (req) => fx.delete(req.body.str('slot')));
  e.api.post('/api/effects/order', (req) => fx.reorder(req.body.strList('order')));

  e.api.post('/api/effects/off', (req) => fx.off());
}
