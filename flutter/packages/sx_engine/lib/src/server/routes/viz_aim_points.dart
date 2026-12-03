import 'package:sx_api/sx_api.dart';

import '../../show/movers.dart';
import '../../show/show_env.dart';
import '../../tools/aim/aim.dart';
import '../../tools/aim/aim_show.dart';
import '../../viz/aim.dart';
import '../../viz/scene.dart';
import '../api.dart';
import '../engine.dart';

/// Reads eligible heads, checks points and queues edits to the normal aim scenes.
void registerVizAimPointRoutes(Engine e, VizAim aim) {
  e.api.get('/api/aim/point/fixtures', (req) {
    final mode = AimMode.fromWire(req.query['mode'] ?? '');
    final env = e.show();
    final scene = _pointScene(aim, req.query['venueId'], req.query['rigId']);
    return {
      'ok': true,
      'show': env.root,
      'rigId': scene.rig!.id,
      'revision': scene.venue!.revision,
      'fixtures': [
        for (final slot in _placedMovers(scene, env, mode).values) {...vizMemberJson(slot.id), 'name': slot.row.name},
      ],
    };
  });
  e.api.post('/api/aim/point', (req) {
    final result = _point(aim, e.show(), req.body);
    return {'ok': true, 'aimed': result.aimed};
  });
  e.api.post(
    '/api/aim/point/save',
    queue: Queueable(
      'Aim from 3D',
      key: (body) {
        try {
          final ids = vizAimFixtures(body).map((id) => id.fixtureId).toList()..sort();
          return 'aim-point-${body.str('mode')}-${body.str('step')}-${ids.join(',')}';
        } on FormatException {
          return 'aim-point-invalid';
        }
      },
    ),
    (req) {
      final env = e.show();
      final result = _point(aim, env, req.body, saving: true);
      return aimLiveSave(env, result.mode, result.aims);
    },
  );
}

VizScene _pointScene(VizAim aim, String? venueId, String? rigId) {
  if (venueId == null || venueId.isEmpty) throw ToolError('Choose a saved venue before aiming fixtures.');
  final scene = aim.scene((venueId: venueId, rigId: rigId));
  if (scene.rig == null || scene.rig!.patchBinding != scene.patch.binding) throw ToolError('Confirm the venue rig against the current fixture patch.');
  return scene;
}

Map<VizMemberId, VizSlot> _placedMovers(VizScene scene, ShowEnv env, AimMode mode) {
  final movers = AimShow(env, mode).movers.map((mover) => mover.id).toSet();
  return {
    for (final slot in scene.patch.slots)
      if (slot.visible && slot.profile.canSaveAimScene && movers.contains(slot.id.fixtureId) && scene.rig!.placements.containsKey(slot.id)) slot.id: slot,
  };
}

({AimMode mode, List<Json> aimed, Map<String, LiveAim> aims}) _point(VizAim aim, ShowEnv env, Json body, {bool saving = false}) {
  try {
    if (env.root != body['show']) throw ToolError('The selected show changed. Open Aim from 3D again.');
    final mode = AimMode.values.where((value) => value.name == body['mode']).firstOrNull;
    if (mode == null) throw ToolError('Choose Dance Floor or Room Aim.');
    final step = body.str('step');
    if (step != 'center' && step != 'corner') throw ToolError('Choose Center or Corner.');
    final scene = _pointScene(aim, body.strOrNull('venueId'), body.strOrNull('rigId'));
    final venue = scene.venue!;
    if (scene.rig!.id != body['rigId'] || venue.revision != body['revision']) throw ToolError('The venue rig changed. Open Aim from 3D again.');
    final fixtures = vizAimFixtures(body);
    final slots = _placedMovers(scene, env, mode);
    if (!slots.keys.toSet().containsAll(fixtures)) throw ToolError('Select placed fixtures that belong to this aim scene.');
    final target = vizVector(body, 'target');
    checkVizAimTarget(venue.room, target);
    final offset = body.containsKey('offsetM') ? vizVector(body, 'offsetM') : null;
    if (saving && offset == null) throw ToolError('Confirm the calibration mark before saving.');
    if (offset != null && (offset.x.abs() > 2 || offset.z.abs() > 2 || offset.y.abs() > .01)) {
      throw ToolError('Use a calibration nudge within two metres along the floor.');
    }
    final adjusted = offset == null ? target : (x: target.x + offset.x, y: target.y, z: target.z + offset.z);
    final plan = aim.solve(scene, env, adjusted, fixtures);
    final flips = FlipState.read(env);
    final aims = <String, LiveAim>{};
    for (final fixture in fixtures) {
      final address = scene.patch.addresses[fixture.fixtureId]!;
      final value = (plan.writes[address]! * 256 + plan.writes[address + 1]!, plan.writes[address + 2]! * 256 + plan.writes[address + 3]!);
      // The existing scene writer applies the rig reversal when it stores the draft.
      final draft = flips.sentPos(fixture.fixtureId, value);
      aims[fixture.fixtureId] = step == 'corner' ? LiveAim(k: draft) : LiveAim(c: draft);
    }
    return (mode: mode, aimed: plan.aimed, aims: aims);
  } on FormatException catch (error) {
    throw ToolError(error.message);
  }
}
