import 'package:sx_api/sx_api.dart';

import '../../player/lab_player.dart';
import '../../show/show_env.dart';
import '../../tools/color.dart';
import '../../tools/cues.dart';
import '../../tools/drop_settings.dart';
import '../../tools/looks.dart';
import '../../tools/preset_scene_links.dart';
import '../../viz/aim.dart';
import '../../tools/preset_player.dart';
import '../../tools/presets.dart';
import '../api.dart';
import '../engine.dart';

/// The Presets screen: named colours, positions and beam looks that cues and
/// the drop engine point at. They live in the show's own sx_presets.json,
/// which ShowXpress never reads. When a preset drives a ShowXpress scene,
/// its save includes the reviewed scene files and goes through the queue.
void registerPresetRoutes(Engine e) {
  final playback = PresetPlayer(e);
  e.provide<PresetPlayer>(playback);
  PresetBook changed(PresetBook result) {
    playback.refresh();
    return result;
  }

  int rev(Json b) {
    final r = b['rev'];
    if (r is! num || r != r.roundToDouble()) throw ToolError('Reload the presets and try again.');
    return r.toInt();
  }

  Preset preset(Json b) {
    final p = b['preset'];
    if (p is! Map) throw ToolError('No preset was sent.');
    final kind = p['kind'];
    if (kind is! String || !presetKinds.containsKey(kind)) throw ToolError('There is no kind of preset called $kind.');
    return Preset.fromJson(p.cast<String, Object?>());
  }

  e.api.get('/api/presets', (req) => presetBook(e.show(), settingsFolder: e.settingsFolder));

  e.api.get('/api/presets/editor', (req) {
    final env = e.show();
    final uses = <String, Set<String>>{};
    void used(String id, String label) {
      if (id.isNotEmpty) uses.putIfAbsent(id, () => {}).add(label);
    }

    final cues = e.find<CueControl>();
    if (cues != null) {
      for (final list in cues.lists) {
        for (final (i, cue) in list.cues.indexed) {
          for (final ref in cue.presets) {
            used(ref.preset, '${list.name} cue ${cue.name.isEmpty ? i + 1 : cue.name}');
          }
        }
      }
      for (final key in cues.keys.where((key) => key.does == 'looks')) {
        for (final ref in key.presets) {
          used(ref.preset, 'Hotkey ${hotkeyText(key.key)}');
        }
      }
    }
    try {
      final drop = readDropSettings(env);
      for (final id in [drop.colour1, if (drop.palette == 'couple') drop.colour2, drop.position, drop.beam]) {
        used(id, 'Drop engine');
      }
    } on ToolError {
      // A malformed drop configuration does not block the preset editor.
    }
    final rig = looksRig(env);
    final links = e.workspace.studio ? const <String, List<PresetSceneLink>>{} : presetSceneLinks(env);
    for (final entry in links.entries) {
      for (final link in entry.value) {
        used(entry.key, link.scene.replaceFirst(RegExp(r'\.scex$', caseSensitive: false), ''));
      }
    }
    return {
      'ok': true,
      'models': rig.models,
      'scenes': rig.scenes,
      'wheels': {'140SR': wheel140, '251SR': wheel251},
      'usedBy': {for (final e in uses.entries) e.key: e.value.toList()},
      'sceneLinks': {for (final e in links.entries) e.key: e.value.map((link) => link.toJson()).toList()},
    };
  });

  e.api.post('/api/presets/capture-playing', (req) async {
    final env = e.show(), lab = e.find<LabPlayer>();
    final player = lab?.player;
    if (player == null || !player.running || lab!.activeShowRoot != env.root) throw ToolError('Start the SX Player for this show before capturing a position.');
    final rig = presetRig(env, settingsFolder: e.settingsFolder);
    final frame = await player.sampleFrame();
    if (frame == null) throw ToolError('The SX Player did not return an output frame.');
    return presetPositionFromFrame(rig, req.body.str('group'), player.patch, frame.bytes);
  });

  e.api.post('/api/presets/aim', (req) {
    final env = e.show();
    final aim = e.find<VizAim>();
    if (aim == null) throw ToolError('The 3D venue is unavailable.');
    final body = req.body;
    final target = PresetTarget.fromJson(body.obj('target'));
    final point = (x: target.x, y: target.y, z: target.z);
    if (!point.x.isFinite || !point.y.isFinite || !point.z.isFinite || target.venueId.isEmpty) throw ToolError('Choose a point in a saved venue.');
    final scene = aim.scene((venueId: target.venueId, rigId: body.strOrNull('rigId')));
    final rig = presetRig(env, settingsFolder: e.settingsFolder);
    final group = body.str('group');
    final ids = group.isEmpty ? rig.heads.map((head) => head.id).toSet() : rig.groups[group]?.toSet();
    if (ids == null) throw ToolError('That fixture group is unavailable.');
    final selected = [
      for (final slot in scene.patch.slots)
        if (slot.visible &&
            slot.profile.canAim &&
            slot.id.member == 0 &&
            ids.contains(slot.id.fixtureId) &&
            (scene.rig?.placements.containsKey(slot.id) ?? false))
          slot.id,
    ];
    final solution = aim.solve(scene, env, point, selected);
    return presetPosition(rig, group, (address) => solution.writes[address], target: target);
  });

  e.api.post('/api/presets/save', (req) {
    final show = e.show(), draft = preset(req.body);
    if (!e.workspace.studio && (presetSceneLinks(show)[draft.id]?.isNotEmpty ?? false)) {
      throw ToolError('Review the linked ShowXpress scenes before saving this preset.');
    }
    return changed(presetSave(show, rev(req.body), draft, settingsFolder: e.settingsFolder));
  });

  PresetSceneReview review(Json body) {
    final raw = body['links'];
    if (raw is! List || raw.any((link) => link is! Json || link['scene'] is! String || link['group'] is! String)) {
      throw ToolError('Choose the ShowXpress scene links first.');
    }
    return reviewPresetScenes(e.show(), rev(body), preset(body), [
      for (final link in raw) PresetSceneLink.fromJson(link as Json),
    ], settingsFolder: e.settingsFolder);
  }

  e.api.post('/api/presets/showxpress/review', (req) => review(req.body).toJson());
  e.api.post(
    '/api/presets/showxpress/apply',
    queue: Queueable('ShowXpress preset links', key: (body) => 'preset-scene-links:${body.obj('preset').str('id')}'),
    (req) {
      final accepted = req.body.str('review');
      if (accepted.isEmpty) throw ToolError('Review the linked ShowXpress scenes before saving.');
      final report = review(req.body).apply(accepted);
      playback.refresh();
      return report;
    },
  );

  e.api.post('/api/presets/delete', (req) {
    final id = req.body['id'];
    if (id is! String || id.isEmpty) throw ToolError('Which preset?');
    final show = e.show();
    if (!e.workspace.studio && (presetSceneLinks(show)[id]?.isNotEmpty ?? false)) {
      throw ToolError('Remove the ShowXpress scene links before deleting this preset.');
    }
    return changed(presetDelete(show, rev(req.body), id, settingsFolder: e.settingsFolder));
  });

  e.api.post('/api/presets/starters', (req) {
    final names = req.body['names'];
    return changed(presetStartersAdd(e.show(), rev(req.body), names is List ? [for (final n in names) '$n'] : const [], settingsFolder: e.settingsFolder));
  });

  e.api.post('/api/presets/capture', (req) {
    final b = req.body;
    final kind = b['kind'], group = b['group'] ?? '', scene = b['scene'];
    if (kind is! String || group is! String || scene is! String) throw ToolError('Which scene?');
    return presetFromScene(e.show(), kind, group, scene, settingsFolder: e.settingsFolder);
  });

  e.api.post('/api/presets/preview', (req) {
    if (req.body['preset'] == null) {
      playback.preview(req.body.str('owner'), null);
    } else {
      final env = e.show();
      final draft = preset(req.body);
      final resolved = draft.builtIn ? presetsById(env)[draft.id] ?? draft : draft;
      playback.preview(req.body.str('owner'), resolved);
    }
    return const {'ok': true};
  });

  e.api.post('/api/presets/output', (req) {
    final env = e.show();
    var p = preset(req.body);
    // a built-in is always worked out from the show, so Tonight's Color is today's
    if (p.builtIn || p.id == presetWhite || p.id == presetTonight) p = presetsById(env)[p.id] ?? p;
    return presetOutput(presetRig(env, settingsFolder: e.settingsFolder), p);
  });
}
