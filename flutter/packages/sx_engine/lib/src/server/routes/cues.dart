import 'package:sx_api/sx_api.dart';

import '../../player/player_links.dart';
import '../../show/show_env.dart';
import '../../tools/cues.dart';
import '../../tools/drop_control.dart';
import '../../tools/effects.dart';
import '../../tools/night.dart';
import '../edit_revision.dart';
import '../engine.dart';

/// The Cues tab: lists of looks stepped through with GO. Phones reach them
/// too, so someone at the side of the room can run the formalities. New in
/// SX Studio.
void registerCuesRoutes(Engine e) {
  final cues = CueControl(
    show: e.show,
    settingsFolder: e.settingsFolder,
    workspaceSettings: () => e.workspace.preferences,
    player: () => e.find<PlayerControl>(),
    effects: () => e.find<EffectsControl>(),
    onDrop: (fire) {
      final drop = e.find<DropControl>();
      if (drop == null) throw ToolError('The drop engine is unavailable.');
      if (fire) {
        drop.fire();
      } else {
        drop.arm(null);
      }
    },
    ownPages: () => e.find<PlayerLayoutSource>()?.customPages ?? const [],
    safety: () => e.find<GigSafetyLink>(),
    onNight: (forward) {
      final night = e.find<NightControl>();
      if (night == null) throw ToolError('Run the night is unavailable.');
      night.step(forward);
    },
  );
  e.provide<CueControl>(cues);
  e.provide<PlayerCuesLink>(cues);

  // the player's status comes five times a second: wait for one after a GO,
  // so the answer shows the new cue
  Future<CuesInfo> settled() async {
    await Future<void>.delayed(const Duration(milliseconds: 300));
    return cues.info();
  }

  String listOf(Map<String, Object?> body) {
    final l = body['list'];
    if (l is! String || l.isEmpty) throw ToolError('Which cue list?');
    return l;
  }

  final edits = EditRevision(() => cues.info().toJson(), otherEditor: 'Earlier session');
  e.api.get('/api/cues', (req) => cues.info());

  e.api.post('/api/cues/save', (req) {
    final raw = req.body['lists'];
    if (raw is! List) throw ToolError('No cue lists were sent.');
    return edits.save(req, () => cues.save(req.body.list('lists', CueList.fromJson), req.body.list('keys', Hotkey.fromJson)));
  });

  e.api.post('/api/cues/key', (req) {
    final k = req.body['key'];
    if (k is! String || !hotkeyRx.hasMatch(k.toLowerCase())) throw ToolError('Bad key.');
    cues.press(k);
    return settled();
  });

  e.api.post('/api/cues/go', (req) {
    final n = req.body['n'];
    if (n != null && (n is! num || n != n.roundToDouble())) throw ToolError('Which cue?');
    cues.go(listOf(req.body), (n as num?)?.toInt());
    return settled();
  });

  e.api.post('/api/cues/back', (req) {
    cues.back(listOf(req.body));
    return settled();
  });

  e.api.post('/api/cues/release', (req) {
    cues.release();
    return settled();
  });
}
