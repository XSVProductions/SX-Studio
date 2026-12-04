import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../tools/presets.dart';
import '../engine.dart';

/// The Presets screen: named colours, positions and beam looks that cues and
/// the drop engine point at. They live in the show's own sx_presets.json,
/// which ShowXpress never reads, so saves need no queue. Phones reach them
/// too, like the Cues screen. New in SX Studio.
void registerPresetRoutes(Engine e) {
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

  e.api.post('/api/presets/save', (req) => presetSave(e.show(), rev(req.body), preset(req.body), settingsFolder: e.settingsFolder));

  e.api.post('/api/presets/delete', (req) {
    final id = req.body['id'];
    if (id is! String || id.isEmpty) throw ToolError('Which preset?');
    return presetDelete(e.show(), rev(req.body), id, settingsFolder: e.settingsFolder);
  });

  e.api.post('/api/presets/starters', (req) {
    final names = req.body['names'];
    return presetStartersAdd(e.show(), rev(req.body), names is List ? [for (final n in names) '$n'] : const [], settingsFolder: e.settingsFolder);
  });

  e.api.post('/api/presets/capture', (req) {
    final b = req.body;
    final kind = b['kind'], group = b['group'] ?? '', scene = b['scene'];
    if (kind is! String || group is! String || scene is! String) throw ToolError('Which scene?');
    return presetFromScene(e.show(), kind, group, scene, settingsFolder: e.settingsFolder);
  });

  e.api.post('/api/presets/output', (req) {
    final env = e.show();
    var p = preset(req.body);
    // a built-in is always worked out from the show, so Tonight's Color is today's
    if (p.builtIn || p.id == presetWhite || p.id == presetTonight) p = presetsById(env)[p.id] ?? p;
    return presetOutput(presetRig(env, settingsFolder: e.settingsFolder), p);
  });
}
