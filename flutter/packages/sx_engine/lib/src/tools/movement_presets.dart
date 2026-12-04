import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../server/edit_revision.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'effects.dart';
import 'looks.dart';

/// Editable movement templates, kept separately for each show in SX settings.
class MovementPresets {
  const MovementPresets(this.show, this.settings);

  final ShowEnv show;
  final String settings;

  String get _root => Directory(show.root).resolveSymbolicLinksSync();
  String get _file => p.join(settings, 'movement-presets', '${configurationRevision(_root)}.json');

  /// Loads saved movement parameters without touching the show.
  List<MovementPreset> read() {
    final path = _file;
    if (!File(path).existsSync()) return const [];
    final json = (jsonDecode(readText(path)) as Map).cast<String, Object?>();
    return json.list('presets', MovementPreset.fromJson);
  }

  /// The exact moving heads included in each group, for the animated preview.
  List<MovementGroup> groups() {
    final (rig, groups) = effectsRig(show, settingsFolder: settings);
    List<bool> sides(List<int> order) => [
      for (final i in order)
        if (rig.heads[i].moves) rig.rightSide.contains(rig.heads[i].id),
    ];
    return [
      for (final group in groups)
        if (group.moves) MovementGroup(group.key, group.name, sides(rig.groups[group.key]!), sides(rig.aroundGroups[group.key]!)),
    ];
  }

  /// Saves editable parameters. The scene export is a separate, reviewed action.
  List<MovementPreset> save(MovementPreset preset) {
    _validate(preset);
    final path = _file;
    final items = [...read()];
    final index = items.indexWhere((item) => item.name.toLowerCase() == preset.name.toLowerCase());
    if (index < 0) {
      if (items.length >= 100) throw ToolError('Up to 100 movement presets can be saved per show.');
      items.add(preset);
    } else {
      items[index] = preset;
    }
    Directory(p.dirname(path)).createSync(recursive: true);
    writeTextSafely(
      path,
      const JsonEncoder.withIndent('  ').convert({
        'presets': [for (final item in items) item.toJson()],
      }),
      bom: false,
    );
    return items;
  }

  void _validate(MovementPreset preset) {
    if (!movementShapes.containsKey(preset.shape)) throw ToolError('Choose a movement shape.');
    final name = preset.name;
    if (name.isEmpty ||
        name.length > 80 ||
        name.startsWith('.') ||
        RegExp(r'[\\/:*?"<>|\x00-\x1f]').hasMatch(name) ||
        RegExp(r'^(con|prn|aux|nul|com[0-9]|lpt[0-9])(?:\.|$)', caseSensitive: false).hasMatch(name)) {
      throw ToolError('Give the movement a valid scene name of up to 80 characters.');
    }
  }

  PreparedLook _bake(MovementPreset preset) {
    _validate(preset);
    final scenes = Directory(show.path('scenes'));
    if (!scenes.existsSync() || !p.isWithin(_root, scenes.resolveSymbolicLinksSync())) {
      throw ToolError('The scenes folder must be inside the active show.');
    }
    final (rig, _) = effectsRig(show, settingsFolder: settings);
    final group = (preset.around ? rig.aroundGroups : rig.groups)[preset.group] ?? const [];
    final heads = [
      for (final i in group)
        if (rig.heads[i].moves) rig.heads[i],
    ];
    if (heads.isEmpty) throw ToolError('Choose a group with moving heads.');
    if (heads.length > 128) throw ToolError('Choose no more than 128 moving heads for a scene.');
    final addr = {for (final head in looksRig(show).heads) head.id: head.addr - 1};
    final total = (100 / preset.speedHz).round();
    final count = total < 32 ? total : 32;
    return prepareLook(
      show,
      LookDraft(
        name: '${preset.name}.scex',
        steps: [
          for (var step = 0; step < count; step++)
            LookStep(
              len: (total * (step + 1) / count).round() - (total * step / count).round(),
              f: {
                for (final (index, head) in heads.indexed)
                  head.id: () {
                    final start = addr[head.id]!;
                    final (x, y) = preset.point(step / count, index, heads.length, right: rig.rightSide.contains(head.id));
                    List<List<num>> axis(double value, int coarse, int fine) {
                      if (fine < 0) {
                        return [
                          [coarse - start, (value * 255).round(), 1],
                        ];
                      }
                      final word = (value * 65535).round();
                      return [
                        [coarse - start, word >> 8, 1],
                        [fine - start, word & 255, 1],
                      ];
                    }

                    return [...axis(x, head.pan, head.upan), ...axis(y, head.tilt, head.utilt)];
                  }(),
              },
            ),
        ],
      ),
    );
  }

  MovementReview _review(PreparedLook look) => MovementReview(
    file: 'scenes/${look.name}',
    text: look.text,
    review: configurationRevision([_root, look.name, look.text]),
    heads: look.heads,
    steps: look.steps,
  );

  /// Shows exactly what will be created. This has no filesystem side effects.
  MovementReview review(MovementPreset preset) => _review(_bake(preset));

  /// Rebuilds and checks the reviewed bytes just before the queued or immediate save.
  String saveScene(MovementPreset preset, String reviewed) {
    show.requireSxClosed();
    final look = _bake(preset);
    if (reviewed.isEmpty || reviewed != _review(look).review) throw ToolError('The movement or the rig changed. Review the new scene again.');
    return look.write();
  }
}
