import 'package:sx_api/sx_api.dart';

import '../../ps_compat.dart';
import '../../show/show_env.dart';
import '../../sx/pending_presses.dart';
import '../../tools/aim/aim.dart';
import '../../tools/aim/review.dart';
import '../api.dart';
import '../engine.dart';
import '../ps_body.dart';
import 'move.dart';

/// `"$($body.mode)" -eq 'room'` in the old server: anything else is the dance floor.
AimMode aimModeOf(String mode) => psEq(mode, 'room') ? AimMode.room : AimMode.floor;

/// The Aim Movers tab: preview, apply at a size, reset to normal and the ROOM buttons.
///
/// Port of the `/api/preview`, `/api/apply`, `/api/home` and `/api/aim/install`
/// branches of `df_aim_gui.ps1` (`Invoke-Action` and the GET switch).
void registerAimRoutes(Engine e) {
  final aimQueue = Queueable(
    'Aim Movers',
    key: (b) => 'aim-${aimModeOf(bodyText(b['mode'])).name}',
    detail: (b) => aimModeOf(bodyText(b['mode'])) == AimMode.room ? '- Room' : '- Dance Floor',
  );

  // A saved or reverted GRAND ENTRANCE.gpj makes its step scene again
  // (`Update-MoveScenes`). The old server ran `-Action Rebuild` through
  // `Invoke-Engine`, so any failure became a warning line, not a failed save.
  e.provide(
    MoveSavedHook((env) {
      try {
        aimRebuild(env);
      } on ToolError {
        rethrow;
      } catch (x) {
        throw ToolError('$x');
      }
    }),
  );

  e.api.get('/api/preview', (req) {
    final env = e.show(), mode = aimModeOf(req.query['mode'] ?? '');
    return aimPreview(env, mode, extra: savedAimExtras(env, e.workspace.preferences, mode));
  });

  AimReview plan(Json body, {required bool home}) {
    final w = psInt(body['w']), d = psInt(body['d']);
    if (!home && (w < 20 || w > 300 || d < 20 || d > 300)) throw ToolError('Size must be 20-300%.');
    return reviewAim(
      e.show(),
      e.workspace.preferences,
      aimModeOf(bodyText(body['mode'])),
      home: home,
      size: '$w $d',
      force: psTruthy(body['force']),
      choose: body.containsKey('scenes') ? body.strList('scenes').toSet() : null,
      extra: body.containsKey('extra')
          ? body.strList('extra').map((f) => f.replaceFirst(RegExp('^Editor/Generator/projects/', caseSensitive: false), '')).toSet()
          : null,
    );
  }

  e.api.post('/api/aim/review', (req) {
    final home = req.body['home'] == true;
    if (!req.body.containsKey('scenes')) return aimSelection(e.show(), e.workspace.preferences, aimModeOf(bodyText(req.body['mode'])), home: home);
    return plan(req.body, home: home).toJson();
  });

  e.api.post('/api/apply', queue: aimQueue, (req) {
    final review = req.body.strOrNull('review');
    final out = review == null ? applyAims(e.show(), req.body, e.workspace.preferences) : plan(req.body, home: false).apply(review);
    // the CHECK buttons come on when ShowXpress next opens (`Set-PendingPress`).
    // An SX Studio project has no ShowXpress to press them in.
    final room = aimModeOf(bodyText(req.body['mode'])) == AimMode.room;
    if (!e.workspace.studio)
      e.find<ButtonPresses>()?.pressWhenOpen(room ? const ['ROOM CHECK'] : const ['DF CHECK 140', 'DF CHECK 251'], room ? 'ROOM CHECK' : 'DF CHECK 140 + 251');
    return out;
  });

  e.api.post('/api/home', queue: Queueable('Aim Movers (reset)', key: aimQueue.key, detail: aimQueue.detail), (req) {
    final review = req.body.strOrNull('review');
    if (review != null) return plan(req.body, home: true).apply(review);
    final env = e.show(), mode = aimModeOf(bodyText(req.body['mode']));
    return aimHome(
      env,
      mode,
      scenes: savedAimScenes(env, e.workspace.preferences, mode, home: true),
      clearOthers: true,
      extra: savedAimExtras(env, e.workspace.preferences, mode),
    );
  });

  // always the room: only the room has buttons to add
  e.api.post('/api/aim/install', queue: const Queueable('ROOM buttons on the SETUP page'), (req) => aimInstall(e.show(), AimMode.room));
}

/// `aimApply` with the old server's input check for `/api/apply`. The route
/// also runs for `/api/live/save`, as the old `Invoke-Action '/api/apply'`.
String applyAims(ShowEnv env, Json body, String settings) {
  final w = psInt(body['w']), d = psInt(body['d']);
  if (w < 20 || w > 300 || d < 20 || d > 300) throw ToolError('Size must be 20-300%.');
  final mode = aimModeOf(bodyText(body['mode']));
  return aimApply(
    env,
    mode,
    size: '$w $d',
    force: psTruthy(body['force']),
    scenes: savedAimScenes(env, settings, mode),
    clearOthers: true,
    extra: savedAimExtras(env, settings, mode),
  );
}
