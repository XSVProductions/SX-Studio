import 'dart:math' as math;

import 'client.dart';
import 'json.dart';

/// Available trajectories, with stable IDs shared by the preview and the baker.
const movementShapes = {
  'figure8': 'Figure 8',
  'circle': 'Circle',
  'sweep_h': 'Sweep',
  'cross': 'Cross',
  'wave': 'Wave',
  'ballyhoo': 'Ballyhoo',
  'figure8_v': 'Vertical figure 8',
  'sweep_v': 'Vertical sweep',
  'diamond': 'Diamond',
  'fan_sweep': 'Fan sweep',
};

/// An editable position-only movement. Sizes and centres are fractions of the
/// pan and tilt range. Phase and spread are turns. Speed is cycles per second.
class MovementPreset {
  const MovementPreset({
    this.name = '',
    this.shape = 'figure8',
    this.group = 'movers',
    this.sizeX = 0.3,
    this.sizeY = 0.3,
    this.centerX = 0.5,
    this.centerY = 0.5,
    this.speedHz = 0.5,
    this.phase = 0,
    this.spread = 0.25,
    this.around = false,
    this.mirror = false,
  });

  factory MovementPreset.fromJson(Json json) {
    double field(String key, double fallback, [double min = 0, double max = 1]) {
      final value = json.numberOrNull(key) ?? fallback;
      return value.isFinite ? value.clamp(min, max).toDouble() : fallback;
    }

    return MovementPreset(
      name: json.str('name').trim(),
      shape: json.strOrNull('shape') ?? 'figure8',
      group: json.strOrNull('group') ?? 'movers',
      sizeX: field('sizeX', 0.3),
      sizeY: field('sizeY', 0.3),
      centerX: field('centerX', 0.5),
      centerY: field('centerY', 0.5),
      speedHz: field('speedHz', 0.5, 0.125, 2),
      phase: field('phase', 0),
      spread: field('spread', 0.25),
      around: json.boolean('around'),
      mirror: json.boolean('mirror'),
    );
  }

  final String name, shape, group;
  final double sizeX, sizeY, centerX, centerY, speedHz, phase, spread;
  final bool around, mirror;

  Json toJson() => {
    'name': name,
    'shape': shape,
    'group': group,
    'sizeX': sizeX,
    'sizeY': sizeY,
    'centerX': centerX,
    'centerY': centerY,
    'speedHz': speedHz,
    'phase': phase,
    'spread': spread,
    'around': around,
    'mirror': mirror,
  };

  MovementPreset copyWith({
    String? name,
    String? shape,
    String? group,
    double? sizeX,
    double? sizeY,
    double? centerX,
    double? centerY,
    double? speedHz,
    double? phase,
    double? spread,
    bool? around,
    bool? mirror,
  }) => MovementPreset(
    name: name ?? this.name,
    shape: shape ?? this.shape,
    group: group ?? this.group,
    sizeX: sizeX ?? this.sizeX,
    sizeY: sizeY ?? this.sizeY,
    centerX: centerX ?? this.centerX,
    centerY: centerY ?? this.centerY,
    speedHz: speedHz ?? this.speedHz,
    phase: phase ?? this.phase,
    spread: spread ?? this.spread,
    around: around ?? this.around,
    mirror: mirror ?? this.mirror,
  );

  /// Normalized pan and tilt for one head at [turns] cycles since the start.
  (double, double) point(double turns, int index, int heads, {bool right = false}) {
    final t = (turns + phase + (heads > 1 ? spread * index / (heads - 1) : 0)) * math.pi * 2;
    final (x, y) = switch (shape) {
      'circle' => (math.cos(t), math.sin(t)),
      'sweep_h' => (math.sin(t), 0.0),
      'sweep_v' => (0.0, math.sin(t)),
      'cross' => (math.sin(t), math.sin(t) * math.cos(2 * t)),
      'wave' => (2 / math.pi * math.asin(math.sin(t)), math.sin(3 * t)),
      'ballyhoo' => (math.sin(3 * t), math.cos(2 * t)),
      'figure8_v' => (math.sin(2 * t), math.sin(t)),
      'diamond' => (2 / math.pi * math.asin(math.cos(t)), 2 / math.pi * math.asin(math.sin(t))),
      'fan_sweep' => (math.sin(t), .5 * math.cos(t)),
      _ => (math.sin(t), math.sin(2 * t)),
    };
    return ((centerX + x * sizeX * .5 * (mirror && right ? -1 : 1)).clamp(0.0, 1.0), (centerY + y * sizeY * .5).clamp(0.0, 1.0));
  }
}

/// A newly generated scene, with its exact contents and review token.
class MovementReview {
  const MovementReview({required this.file, required this.text, required this.review, required this.heads, required this.steps});
  factory MovementReview.fromJson(Json j) =>
      MovementReview(file: j.str('file'), text: j.str('text'), review: j.str('review'), heads: j.integer('heads'), steps: j.integer('steps'));
  final String file, text, review;
  final int heads, steps;

  Json toJson() => {'ok': true, 'file': file, 'text': text, 'review': review, 'heads': heads, 'steps': steps};
}

/// The heads in a selectable group, with mirroring flags in both orders.
class MovementGroup {
  const MovementGroup(this.key, this.name, this.right, this.aroundRight);

  factory MovementGroup.fromJson(Json j) =>
      MovementGroup(j.str('key'), j.str('name'), [for (final x in j.intList('right')) x != 0], [for (final x in j.intList('aroundRight')) x != 0]);

  final String key, name;
  final List<bool> right, aroundRight;

  Json toJson() => {
    'key': key,
    'name': name,
    'right': [for (final right in right) right ? 1 : 0],
    'aroundRight': [for (final right in aroundRight) right ? 1 : 0],
  };
}

/// Saved movements and the groups in the active show.
class MovementBook {
  const MovementBook(this.presets, this.groups);
  factory MovementBook.fromJson(Json j) => MovementBook(j.list('presets', MovementPreset.fromJson), j.list('groups', MovementGroup.fromJson));
  final List<MovementPreset> presets;
  final List<MovementGroup> groups;
}

extension MovementPresetsApi on SxClient {
  Future<MovementBook> movementsPresets() => get('/api/looks/movement', MovementBook.fromJson);
  Future<List<MovementPreset>> movementSavePreset(MovementPreset preset) =>
      post('/api/looks/movement/preset', preset.toJson(), (j) => j.list('presets', MovementPreset.fromJson));
  Future<MovementReview> movementReview(MovementPreset preset) => post('/api/looks/movement/review', preset.toJson(), MovementReview.fromJson);
  Future<ToolResult> movementSaveScene(MovementPreset preset, MovementReview review) =>
      run('/api/looks/movement/save', {...preset.toJson(), 'review': review.review});
}
