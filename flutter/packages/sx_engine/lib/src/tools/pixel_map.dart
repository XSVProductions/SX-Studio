import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../server/edit_revision.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'looks.dart';

/// Per-project 2D pixel cell map stored in the workspace preferences folder.
/// Never writes to a ShowXpress show folder.
File pixelMapFile(String settingsFolder) => File(p.join(settingsFolder, 'pixel_map.json'));

/// Infers a physical 2D cell layout shape for a multi-cell fixture from its
/// model name, fixture name, and cell count.
String inferPixelShape(String model, String name, int cellCount) {
  if (cellCount <= 1) return 'bar';
  final lower = '$model $name'.toLowerCase();
  if (RegExp(r'\b(ring|halo|circle|round|aura)\b').hasMatch(lower) || (lower.contains('uplight') && cellCount >= 4)) {
    return 'ring';
  }
  if (RegExp(r'\b(tube|stick|titan|astera|baton|wand|vertical)\b').hasMatch(lower)) {
    return 'tube';
  }
  if (RegExp(r'\b(matrix|panel|grid|tile|blinder\s*4|cube)\b').hasMatch(lower)) {
    return 'grid';
  }
  return 'bar';
}

/// Persisted 2D pixel map payload stored in `pixel_map.json`.
class SavedPixelMap {
  const SavedPixelMap({this.includeSingleCell = false, this.layouts = const {}});

  final bool includeSingleCell;
  final Map<String, PixelFixtureLayout> layouts;
}

SavedPixelMap readSavedPixelMap(String settingsFolder) {
  final file = pixelMapFile(settingsFolder);
  if (!file.existsSync()) return const SavedPixelMap();
  try {
    final raw = jsonDecode(readText(file.path));
    if (raw is! Map<String, Object?>) return const SavedPixelMap();
    final layouts = <String, PixelFixtureLayout>{};
    for (final item in raw.list('layouts', PixelFixtureLayout.fromJson)) {
      if (item.fixtureId.isNotEmpty) layouts[item.fixtureId] = item;
    }
    return SavedPixelMap(includeSingleCell: raw.boolean('includeSingleCell'), layouts: layouts);
  } on Object {
    return const SavedPixelMap();
  }
}

void writeSavedPixelMap(String settingsFolder, SavedPixelMap map) {
  Directory(settingsFolder).createSync(recursive: true);
  final payload = {
    'version': 1,
    'includeSingleCell': map.includeSingleCell,
    'layouts': [for (final layout in map.layouts.values) layout.toJson()],
  };
  writeTextSafely(pixelMapFile(settingsFolder).path, const JsonEncoder.withIndent('  ').convert(payload), bom: false);
}

/// One colour-capable fixture eligible for the 2D pixel map.
typedef PixelCandidate = ({String id, String name, String model, int cellCount});

/// Reads colour-capable fixtures from the show patch.
List<PixelCandidate> pixelCandidates(ShowEnv env, {required bool includeSingleCell}) {
  final rig = looksRig(env);
  ModelCaps? capsOf(String model) => rig.models[model] ?? rig.models.entries.where((e) => e.key.toLowerCase() == model.toLowerCase()).firstOrNull?.value;
  final out = <PixelCandidate>[];
  for (final h in rig.heads) {
    final caps = capsOf(h.model);
    if (caps == null) continue;
    final red = caps.rgb['red']?.length ?? 0;
    final green = caps.rgb['green']?.length ?? 0;
    final blue = caps.rgb['blue']?.length ?? 0;
    final cells = math.min(red, math.min(green, blue));
    if (cells <= 0) continue;
    if (!includeSingleCell && cells < 2) continue;
    out.add((id: h.id, name: h.name.isEmpty ? h.model : h.name, model: h.model, cellCount: cells));
  }
  return out;
}

/// Builds clean, non-overlapping default 2D layouts for [candidates].
Map<String, PixelFixtureLayout> defaultPixelLayouts(List<PixelCandidate> candidates) {
  if (candidates.isEmpty) return const {};
  final out = <String, PixelFixtureLayout>{};
  final bars = <PixelCandidate>[];
  final tubes = <PixelCandidate>[];
  final rings = <PixelCandidate>[];
  final grids = <PixelCandidate>[];
  final singles = <PixelCandidate>[];

  for (final c in candidates) {
    if (c.cellCount <= 1) {
      singles.add(c);
      continue;
    }
    switch (inferPixelShape(c.model, c.name, c.cellCount)) {
      case 'tube':
        tubes.add(c);
      case 'ring':
        rings.add(c);
      case 'grid':
        grids.add(c);
      default:
        bars.add(c);
    }
  }

  final rowsUsed = [
    if (bars.isNotEmpty) 'bars',
    if (tubes.isNotEmpty) 'tubes',
    if (rings.isNotEmpty) 'rings',
    if (grids.isNotEmpty) 'grids',
    if (singles.isNotEmpty) 'singles',
  ];
  final bandCount = rowsUsed.length;
  double bandY(String tag) {
    final idx = rowsUsed.indexOf(tag);
    if (bandCount <= 1) return 0.5;
    return 0.16 + (idx / (bandCount - 1)) * 0.68;
  }

  if (bars.isNotEmpty) {
    final yBase = bandY('bars');
    final perRow = math.min(4, bars.length);
    final rowCount = (bars.length + perRow - 1) ~/ perRow;
    final slotW = 0.80 / perRow;
    for (var i = 0; i < bars.length; i++) {
      final c = bars[i];
      final col = i % perRow;
      final row = i ~/ perRow;
      final x = 0.10 + (col + 0.5) * slotW;
      final y = rowCount <= 1 ? yBase : (yBase - 0.10 + (row / (rowCount - 1)) * 0.20).clamp(0.10, 0.90);
      out[c.id] = PixelFixtureLayout(fixtureId: c.id, shape: 'bar', x: x, y: y, width: (slotW * 0.84).clamp(0.08, 0.78), height: 0.06);
    }
  }

  if (tubes.isNotEmpty) {
    final yBase = bandY('tubes');
    final n = tubes.length;
    final h = bandCount <= 1 ? 0.64 : (0.52 / bandCount).clamp(0.22, 0.52);
    for (var i = 0; i < n; i++) {
      final c = tubes[i];
      final x = n == 1 ? 0.5 : 0.14 + (i / (n - 1)) * 0.72;
      out[c.id] = PixelFixtureLayout(fixtureId: c.id, shape: 'tube', x: x, y: yBase, width: 0.05, height: h);
    }
  }

  if (rings.isNotEmpty) {
    final yBase = bandY('rings');
    final n = rings.length;
    final diameter = math.min(0.22, 0.72 / math.max(1, n)).clamp(0.09, 0.22);
    for (var i = 0; i < n; i++) {
      final c = rings[i];
      final x = n == 1 ? 0.5 : 0.16 + (i / (n - 1)) * 0.68;
      out[c.id] = PixelFixtureLayout(fixtureId: c.id, shape: 'ring', x: x, y: yBase, width: diameter, height: diameter);
    }
  }

  if (grids.isNotEmpty) {
    final yBase = bandY('grids');
    final n = grids.length;
    final span = math.min(0.24, 0.72 / math.max(1, n)).clamp(0.10, 0.24);
    for (var i = 0; i < n; i++) {
      final c = grids[i];
      final cols = math.sqrt(c.cellCount).ceil();
      final rows = (c.cellCount + cols - 1) ~/ cols;
      final x = n == 1 ? 0.5 : 0.16 + (i / (n - 1)) * 0.68;
      out[c.id] = PixelFixtureLayout(fixtureId: c.id, shape: 'grid', x: x, y: yBase, width: span, height: span, cols: cols, rows: rows);
    }
  }

  if (singles.isNotEmpty) {
    final yBase = bandY('singles');
    final n = singles.length;
    for (var i = 0; i < n; i++) {
      final c = singles[i];
      final x = n == 1 ? 0.5 : 0.10 + (i / (n - 1)) * 0.80;
      out[c.id] = PixelFixtureLayout(fixtureId: c.id, shape: 'bar', x: x, y: yBase, width: 0.04, height: 0.04);
    }
  }

  return out;
}

/// Resolves the active 2D cell coordinates for every mapped fixture in [env].
Map<String, List<({double x, double y})>> resolvePixelCells(ShowEnv env, String settingsFolder) {
  final saved = readSavedPixelMap(settingsFolder);
  final candidates = pixelCandidates(env, includeSingleCell: saved.includeSingleCell);
  if (candidates.isEmpty) return const {};
  final defaults = defaultPixelLayouts(candidates);
  final out = <String, List<({double x, double y})>>{};
  for (final c in candidates) {
    final layout = saved.layouts[c.id] ?? defaults[c.id];
    if (layout == null || !layout.enabled) continue;
    out[c.id] = layout.cellPositions(c.cellCount);
  }
  return out;
}

/// Resolves the saved or auto-inferred layout per fixture id for 3D rendering
/// and UI inspection.
Map<String, PixelFixtureLayout> resolvePixelLayouts(ShowEnv env, String settingsFolder) {
  final saved = readSavedPixelMap(settingsFolder);
  final candidates = pixelCandidates(env, includeSingleCell: saved.includeSingleCell);
  if (candidates.isEmpty) return const {};
  final defaults = defaultPixelLayouts(candidates);
  return {for (final c in candidates) c.id: ?(saved.layouts[c.id] ?? defaults[c.id])};
}

/// Controller backing `/api/effects/pixel-map` routes.
class PixelMapControl {
  PixelMapControl({required this.show, required String settingsFolder, this.workspaceSettings, this.onChanged}) : _settingsFolder = settingsFolder;

  final ShowEnv Function() show;
  final String _settingsFolder;
  final String Function()? workspaceSettings;
  final void Function()? onChanged;

  String get settingsFolder => workspaceSettings?.call() ?? _settingsFolder;

  PixelMapInfo info() {
    try {
      final env = show();
      final saved = readSavedPixelMap(settingsFolder);
      final candidates = pixelCandidates(env, includeSingleCell: saved.includeSingleCell);
      final defaults = defaultPixelLayouts(candidates);
      final fixtures = [
        for (final c in candidates)
          PixelMapFixtureInfo(
            fixtureId: c.id,
            name: c.name,
            model: c.model,
            cellCount: c.cellCount,
            layout: saved.layouts[c.id] ?? defaults[c.id] ?? PixelFixtureLayout(fixtureId: c.id),
          ),
      ];
      final config = {
        'includeSingleCell': saved.includeSingleCell,
        'fixtures': [for (final f in fixtures) f.toJson()],
      };
      return PixelMapInfo(fixtures: fixtures, includeSingleCell: saved.includeSingleCell, revision: configurationRevision(config));
    } on ToolError catch (e) {
      return PixelMapInfo(error: e.message);
    }
  }

  PixelMapInfo save(List<PixelFixtureLayout> layouts, {required bool includeSingleCell}) {
    final map = <String, PixelFixtureLayout>{};
    for (final l in layouts) {
      if (l.fixtureId.isNotEmpty) map[l.fixtureId] = l;
    }
    writeSavedPixelMap(settingsFolder, SavedPixelMap(includeSingleCell: includeSingleCell, layouts: map));
    onChanged?.call();
    return info();
  }

  PixelMapInfo reset({required bool includeSingleCell}) {
    final env = show();
    final candidates = pixelCandidates(env, includeSingleCell: includeSingleCell);
    final defaults = defaultPixelLayouts(candidates);
    writeSavedPixelMap(settingsFolder, SavedPixelMap(includeSingleCell: includeSingleCell, layouts: defaults));
    onChanged?.call();
    return info();
  }
}
