import 'package:sx_api/sx_api.dart';

import '../../player/player_links.dart';
import '../../player/sx_show_rig.dart';
import '../../show/change_history.dart';
import '../../show/file_edits.dart';
import '../../show/show_env.dart';
import '../../tools/aim/review.dart';
import '../../tools/apc40.dart';
import '../../tools/cues.dart';
import '../../tools/effects.dart';
import '../../tools/preset_player.dart';
import '../../tools/scene_edit.dart';
import '../../tools/scene_impact.dart';
import '../../tools/rig_scope.dart';
import '../../viz/rig_layout.dart';
import '../api.dart';
import '../engine.dart';
import '../ps_body.dart';

/// The old server's `$sceneRx`. `-notmatch` ignores case.
final _sceneRx = RegExp(r'^[^\\/:*?"<>|\x00-\x1f]{1,120}\.scex$', caseSensitive: false);

/// Scene Editor routes. Port of `/api/scenes`, `/api/scene`,
/// `/api/scene/backups`, `/api/scene/revert` and `/api/scene/save` in `df_aim_gui.ps1`.
void registerSceneRoutes(Engine e) {
  final history = ShowChangeHistory(
    e.show,
    e.settingsFolder,
    documentIdentity: e.workspace.documentIdentity,
    linkedVenue: (show) => e.find<VizRigLayout>()?.linked(show)['venueId'] != null,
  );
  e.saveWatchers.add(history);
  e.provide<ShowChangeHistory>(history);
  e.api.get('/api/scenes', (req) => sceneList(e.show()));

  e.api.get('/api/show-history', (req) => history.list(file: req.query['f']));
  e.api.get('/api/show-history/file', (req) => history.file(req.query['id'] ?? '', req.query['f'] ?? ''));
  e.api.post('/api/show-history/undo', (req) {
    final report = history.undo(req.body.str('id'));
    e.find<PresetPlayer>()?.refresh();
    return report;
  });

  Json impact(ShowEnv show, String file) => sceneImpact(
    show,
    e.settingsFolder,
    sceneOpen(show, file, backupBase: sceneBackupBase(e.settingsFolder)),
    customPages: e.find<PlayerLayoutSource>()?.customPages ?? const [],
    cueLists: e.find<CueControl>()?.lists ?? const [],
    hotkeys: e.find<CueControl>()?.keys ?? const [],
    apc40: readApc40Layout(apc40LayoutFile(e.workspace.preferences)).pages,
    effects: e.find<EffectsControl>()?.slots ?? const [],
    liveButtons: e.find<PlayerControl>()?.status?.on.toSet() ?? const {},
    creator: history.sceneCreator('scenes/$file'),
  );

  e.api.get('/api/scene/impact', (req) {
    final file = req.query['f'] ?? '';
    if (!_sceneRx.hasMatch(file)) throw ToolError('Unknown scene.');
    return impact(e.show(), file);
  });
  e.api.post('/api/scene/release-layer', (req) {
    final file = req.body.str('f'), show = e.show(), slot = req.body['slot'];
    if (!_sceneRx.hasMatch(file) || req.body.str('show') != show.root || slot is! String || slot.isEmpty) {
      throw ToolError('The live layer changed. Open the scene again.');
    }
    final before = impact(show, file);
    if (!before.list('items', (item) => item).any((item) => item['slot'] == slot)) throw ToolError('This effect is no longer active on the scene.');
    e.find<EffectsControl>()?.change(slot, (effect) => effect.copyWith(on: false));
    return impact(show, file);
  });
  e.api.post('/api/scene/policy', (req) {
    final file = req.body.str('f'), show = e.show();
    if (!_sceneRx.hasMatch(file) || req.body.str('show') != show.root || !show.file('scenes/$file').existsSync()) {
      throw ToolError('The show or scene changed. Open the scene again.');
    }
    final room = req.body['roomAim'], all = req.body['allMovers'];
    final edits = <FileEdit>[];
    final relative = 'scenes/$file';
    if (room is bool) edits.add(roomAimChoice(show, e.settingsFolder, relative, room));
    if (all is bool) {
      final rig = RigSceneChoices(show, e.settingsFolder);
      final candidate = rig.candidates.where((path) => path.toLowerCase() == relative.toLowerCase()).firstOrNull;
      if (candidate == null) throw ToolError("Tonight's Rig does not manage this scene.");
      final movers = {...rig.allMovers};
      if (all) {
        movers.add(candidate);
      } else {
        movers.remove(candidate);
      }
      edits.add(rig.edit(rig.selected, movers));
    }
    if (edits.isEmpty) throw ToolError('Choose a scene setting.');
    applyFileEdits(edits);
    return impact(show, file);
  });

  e.api.get('/api/scene', (req) {
    final f = req.query['f'] ?? '';
    if (!_sceneRx.hasMatch(f)) throw ToolError('Unknown scene.');
    return sceneOpen(e.show(), f, backupBase: sceneBackupBase(e.settingsFolder));
  });

  e.api.get('/api/scene/view2d', (req) => sxView2dHeads(e.show()));

  e.api.get('/api/scene/backups', (req) {
    final f = req.query['f'] ?? '';
    if (!_sceneRx.hasMatch(f)) throw ToolError('Unknown scene.');
    return sceneBackups(e.show(), f, backupBase: sceneBackupBase(e.settingsFolder));
  });

  e.api.post('/api/scene/revert', (req) {
    final f = bodyText(req.body['f']), id = bodyText(req.body['id']);
    if (!_sceneRx.hasMatch(f) || !RegExp(r'^\d{8}-\d{6}-\d{3}$').hasMatch(id)) throw ToolError('Unknown backup.');
    if (!e.workspace.studio && e.sx.running) throw ToolError('ShowXpress is open. Close it (save first), then press Revert again.');
    final r = sceneRevert(e.show(), f, id, force: psTruthy(req.body['force']), backupBase: sceneBackupBase(e.settingsFolder));
    return r.conflict ? {'ok': true, 'conflict': true, 'out': ''} : r.out;
  });

  // Only the changes go to the tool, which changes just those in the file.
  e.api.post(
    '/api/scene/save',
    queue: Queueable(
      'Scene',
      key: (b) => 'scene-${bodyText(b['scene']).toLowerCase()}',
      detail: (b) => bodyText(b['scene']).replaceFirst(RegExp(r'\.scex$', caseSensitive: false), ''),
    ),
    (req) {
      if (!_sceneRx.hasMatch(bodyText(req.body['scene']))) throw ToolError('Unknown scene.');
      final SceneChanges changes;
      try {
        changes = SceneChanges.fromJson(req.body);
      } on FormatException catch (x) {
        throw ToolError(x.message);
      }
      return sceneSave(e.show(), changes, backupBase: sceneBackupBase(e.settingsFolder));
    },
  );
}
