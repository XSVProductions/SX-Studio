import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../player/player_links.dart';
import '../player/player_show.dart';
import '../show/live_ini.dart';
import '../show/show_env.dart';
import 'aim/aim_show.dart';
import 'aim/review.dart';
import 'effects.dart';
import 'rig_layout.dart';
import 'rig_scope.dart';

/// Shows the file-level tools and playback links for an open Scene Editor file.
Json sceneImpact(
  ShowEnv env,
  String settings,
  SceneOpen scene, {
  required List<PlayerPageSpec> customPages,
  required List<CueList> cueLists,
  required List<FxSlot> effects,
  String? creator,
}) {
  final rel = 'scenes/${scene.file}';
  bool matches(String file) => file.replaceAll(r'\', '/').toLowerCase() == rel.toLowerCase();
  final items = <Json>[];
  void add(String area, String detail) => items.add({'area': area, 'detail': detail});
  String? roomPath, rigPath;
  bool roomEnabled = false, allMovers = false;
  for (final mode in [AimMode.floor, AimMode.room]) {
    try {
      final choice = aimSelection(env, settings, mode, home: false);
      final available = choice.strList('scenes').where(matches).firstOrNull;
      final label = mode == AimMode.floor ? 'Aim Movers' : 'Room Aim';
      if (available != null) {
        final selected = choice.strList('selected').contains(available);
        add(label, selected ? 'Selected for apply' : 'Excluded from apply');
        if (mode == AimMode.room) {
          roomPath = available;
          roomEnabled = selected;
        }
      } else if (matches('scenes/${mode == AimMode.floor ? 'DF' : 'ROOM'} AIM (ADJUST).scex')) {
        add(label, 'Adjustment scene');
      }
    } on ToolError {
      // An ordinary show can have no Aim-compatible fixtures or movements.
    }
  }
  try {
    final rig = RigSceneChoices(env, settings);
    rigPath = rig.candidates.where(matches).firstOrNull;
    if (rigPath != null) {
      allMovers = rig.allMovers.contains(rigPath);
      add('Tonight\'s Rig', !rig.selected.contains(rigPath) ? 'Excluded from rig saves' : (allMovers ? 'Uses all movers' : 'Follows the hung rig'));
      if (layoutSceneFiles(env).any((file) => matches('scenes/$file'))) add('BEAT groups', 'Fixture groups follow the room positions');
    }
  } on ToolError {
    // Shows without a rig still have Player and cue links.
  }
  for (final entry in AimShow.rendered.entries) {
    if (matches('scenes/${entry.value}') && env.file('Editor/Generator/projects/${entry.key}').existsSync()) {
      add('Generator', 'Rebuilt from ${entry.key}');
    }
  }

  final titles = <String, String>{};
  for (final button in boardOf(env).buttons) {
    titles.putIfAbsent(button.title, () => button.rel);
    if (matches(button.rel)) add('Player button', button.title);
  }
  for (final page in customPages) {
    for (final button in page.buttons) {
      final path = scenePath(env, button.file);
      final relative = path == null ? '' : p.relative(path, from: env.root);
      titles.putIfAbsent(button.title, () => relative);
      if (matches(relative)) add('Player button', button.title);
    }
  }
  for (final list in cueLists) {
    for (final (index, cue) in list.cues.indexed) {
      if (cue.looks.any((title) => matches(titles[title.trim()] ?? ''))) {
        add('Cue', '${list.name}, ${cue.name.isEmpty ? 'cue ${index + 1}' : cue.name}');
      }
    }
  }

  final fixtures = scene.heads?.map((head) => head.id).toSet() ?? const <String>{};
  if (fixtures.isNotEmpty && effects.isNotEmpty) {
    try {
      final (rig, _) = effectsRig(env, settingsFolder: settings);
      for (final (index, effect) in effects.indexed) {
        final members = (rig.groups[effect.group] ?? const <int>[]).map((i) => rig.heads[i]);
        final overlaps = members.any((head) {
          if (!fixtures.contains(head.id)) return false;
          return fxMoves(effect.kind) ? head.moves : (effect.kind == 'rainbow' ? head.color : head.dims);
        });
        if (overlaps && effect.size > 0) add('Effects overlay', 'Slot ${index + 1}, ${fxKinds[effect.kind]}${effect.on ? ', active' : ''}');
      }
    } on ToolError {
      // The Effects tab shows its own patch error if its groups cannot be read.
    }
  }
  return {
    'ok': true,
    'show': env.root,
    'items': items,
    if (rigPath != null) 'allMovers': allMovers,
    if (roomPath != null) 'roomAim': roomEnabled,
    'beamLooks': creator == 'Looks' ? 'Created in Looks. The scene plays its saved values.' : 'No Looks source is linked to this scene.',
  };
}
