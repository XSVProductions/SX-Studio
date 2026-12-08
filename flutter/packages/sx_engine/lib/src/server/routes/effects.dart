import 'package:sx_api/sx_api.dart';

import '../../player/player_links.dart';
import '../../show/show_env.dart';
import '../../tools/controller_effects.dart';
import '../../tools/effects.dart';
import '../../tools/pixel_map.dart';
import '../../viz/stream.dart';
import '../edit_revision.dart';
import '../engine.dart';

/// The Effects tab: effects the SX Player runs on top of the scenes.
/// Phones reach them too: they are live control, like the player's buttons.
/// New in SX Studio.
void registerEffectsRoutes(Engine e) {
  final fx = EffectsControl(
    show: e.show,
    settingsFolder: e.settingsFolder,
    workspaceSettings: () => e.workspace.preferences,
    player: () => e.find<PlayerControl>(),
  );
  e.provide<EffectsControl>(fx);
  e.provide<PlayerEffectsLink>(fx);

  final edits = EditRevision(() => fx.info().toJson(), otherEditor: 'Controller or earlier session');
  e.api.get('/api/effects', (req) => fx.info());

  e.api.post('/api/effects/set', (req) {
    final target = req.body['slot'];
    if (target is! String && target is! int) throw ToolError('Which effect?');
    final s = FxSlot.fromJson(req.body);
    final kind = req.body['kind'];
    if (kind is! String || !fxKinds.containsKey(kind)) throw ToolError('There is no effect called $kind.');
    return edits.save(req, () => fx.set(target, s, keepOn: true));
  });

  e.api.post('/api/effects/on', (req) {
    final id = req.body.str('slot');
    if (fx.slotById(id) == null) throw ToolError('This effect was removed. Reload the Effects tab.');
    final on = req.body['on'];
    if (on is! bool) throw ToolError('Choose whether the effect should run.');
    fx.change(id, (s) => s.copyWith(on: on));
    return fx.info();
  });
  e.api.post('/api/effects/add', (req) => edits.save(req, fx.add));
  e.api.post('/api/effects/delete', (req) => edits.save(req, () => fx.delete(req.body.str('slot'))));
  e.api.post('/api/effects/order', (req) => edits.save(req, () => fx.reorder(req.body.strList('order'))));

  e.api.post('/api/effects/off', (req) => fx.off());

  final controllers = ControllerEffects(e, fx);
  e.provide<ControllerEffects>(controllers);
  e.provide<PlayerMiniEffectsLink>(controllers);
  final controllerEdits = EditRevision(controllers.info, otherEditor: 'Earlier session');
  e.api.get('/api/effects/controllers', (req) => controllers.info());
  e.api.post(
    '/api/effects/controllers/save',
    (req) =>
        controllerEdits.save(req, () => controllers.save(req.body.list('banks', FxBank.fromJson), req.body.boolean('miniEnabled'), req.body.str('miniBank'))),
  );
  e.api.post('/api/effects/controllers/apc40', (req) => controllers.apc40Bank(req.body.str('bank')));
  e.api.post('/api/effects/controllers/mini', (req) => controllers.miniLayer(req.body.boolean('active')));

  final pixelMap = PixelMapControl(
    show: e.show,
    settingsFolder: e.settingsFolder,
    workspaceSettings: () => e.workspace.preferences,
    onChanged: () {
      fx.refreshRig();
      e.find<VizStream>()?.pixelMapChanged();
    },
  );
  e.provide<PixelMapControl>(pixelMap);
  final pixelEdits = EditRevision(() => pixelMap.info().toJson(), otherEditor: 'Earlier session');
  e.api.get('/api/effects/pixel-map', (req) => pixelMap.info());
  e.api.post(
    '/api/effects/pixel-map/save',
    (req) => pixelEdits.save(
      req,
      () => pixelMap.save(req.body.list('layouts', PixelFixtureLayout.fromJson), includeSingleCell: req.body.boolean('includeSingleCell')),
    ),
  );
  e.api.post('/api/effects/pixel-map/reset', (req) => pixelEdits.save(req, () => pixelMap.reset(includeSingleCell: req.body.boolean('includeSingleCell'))));
}
