import 'dart:math' as math;

import 'client.dart';
import 'json.dart';

/// Physical layout shapes supported by the 2D pixel cell mapper.
const pixelShapeKinds = {'bar': 'LED bar', 'tube': 'LED tube', 'ring': 'Uplight ring', 'grid': '2D grid'};

/// One fixture's placement and cell geometry on the normalized 2D pixel map
/// (`x`, `y` in `0.0..1.0`, top-left origin).
class PixelFixtureLayout {
  const PixelFixtureLayout({
    required this.fixtureId,
    this.shape = 'bar',
    this.x = 0.5,
    this.y = 0.5,
    this.width = 0.25,
    this.height = 0.08,
    this.rotationDeg = 0.0,
    this.cols = 0,
    this.rows = 0,
    this.serpentine = false,
    this.reverse = false,
    this.enabled = true,
  });

  factory PixelFixtureLayout.fromJson(Json j) {
    final shape = pixelShapeKinds.containsKey(j.str('shape')) ? j.str('shape') : 'bar';
    double numOr(String key, double fallback) => j[key] is num ? j.number(key) : fallback;
    return PixelFixtureLayout(
      fixtureId: j.str('fixtureId'),
      shape: shape,
      x: numOr('x', 0.5).clamp(0.0, 1.0).toDouble(),
      y: numOr('y', 0.5).clamp(0.0, 1.0).toDouble(),
      width: numOr('width', 0.25).clamp(0.02, 1.0).toDouble(),
      height: numOr('height', 0.08).clamp(0.02, 1.0).toDouble(),
      rotationDeg: numOr('rotationDeg', 0.0).clamp(-180.0, 180.0).toDouble(),
      cols: j.integer('cols').clamp(0, 64),
      rows: j.integer('rows').clamp(0, 64),
      serpentine: j.boolean('serpentine'),
      reverse: j.boolean('reverse'),
      enabled: j['enabled'] is bool ? j.boolean('enabled') : true,
    );
  }

  final String fixtureId;
  final String shape;
  final double x, y, width, height, rotationDeg;
  final int cols, rows;
  final bool serpentine, reverse, enabled;

  PixelFixtureLayout copyWith({
    String? shape,
    double? x,
    double? y,
    double? width,
    double? height,
    double? rotationDeg,
    int? cols,
    int? rows,
    bool? serpentine,
    bool? reverse,
    bool? enabled,
  }) => PixelFixtureLayout(
    fixtureId: fixtureId,
    shape: shape ?? this.shape,
    x: x ?? this.x,
    y: y ?? this.y,
    width: width ?? this.width,
    height: height ?? this.height,
    rotationDeg: rotationDeg ?? this.rotationDeg,
    cols: cols ?? this.cols,
    rows: rows ?? this.rows,
    serpentine: serpentine ?? this.serpentine,
    reverse: reverse ?? this.reverse,
    enabled: enabled ?? this.enabled,
  );

  /// Computes normalized 2D coordinates `(x, y)` in `[0..1, 0..1]` for [cellCount]
  /// cells in DMX channel order.
  List<({double x, double y})> cellPositions(int cellCount) {
    final n = cellCount < 1 ? 1 : cellCount;
    if (n == 1) return [(x: x.clamp(0.0, 1.0), y: y.clamp(0.0, 1.0))];
    final rad = rotationDeg * math.pi / 180.0;
    final cosA = math.cos(rad);
    final sinA = math.sin(rad);
    ({double x, double y}) place(double lx, double ly) {
      final rx = lx * cosA - ly * sinA;
      final ry = lx * sinA + ly * cosA;
      return (x: (x + rx).clamp(0.0, 1.0), y: (y + ry).clamp(0.0, 1.0));
    }

    final pts = <({double x, double y})>[];
    switch (shape) {
      case 'tube':
        for (var i = 0; i < n; i++) {
          final t = i / (n - 1) - 0.5;
          pts.add(place(0.0, t * height));
        }
      case 'ring':
        for (var i = 0; i < n; i++) {
          final a = -math.pi * 0.5 + (i / n) * math.pi * 2.0;
          pts.add(place(math.cos(a) * width * 0.5, math.sin(a) * height * 0.5));
        }
      case 'grid':
        final c = cols > 0 ? cols : math.sqrt(n).ceil();
        final r = rows > 0 ? rows : ((n + c - 1) ~/ c);
        for (var i = 0; i < n; i++) {
          final row = i ~/ c;
          var col = i % c;
          if (serpentine && row.isOdd) col = c - 1 - col;
          final lx = c <= 1 ? 0.0 : (col / (c - 1) - 0.5) * width;
          final ly = r <= 1 ? 0.0 : (row / (r - 1) - 0.5) * height;
          pts.add(place(lx, ly));
        }
      default:
        for (var i = 0; i < n; i++) {
          final t = i / (n - 1) - 0.5;
          pts.add(place(t * width, 0.0));
        }
    }
    return reverse ? pts.reversed.toList() : pts;
  }

  Json toJson() => {
    'fixtureId': fixtureId,
    'shape': shape,
    'x': double.parse(x.toStringAsFixed(4)),
    'y': double.parse(y.toStringAsFixed(4)),
    'width': double.parse(width.toStringAsFixed(4)),
    'height': double.parse(height.toStringAsFixed(4)),
    'rotationDeg': double.parse(rotationDeg.toStringAsFixed(2)),
    if (cols > 0) 'cols': cols,
    if (rows > 0) 'rows': rows,
    'serpentine': serpentine,
    'reverse': reverse,
    'enabled': enabled,
  };

  @override
  bool operator ==(Object other) =>
      other is PixelFixtureLayout &&
      other.fixtureId == fixtureId &&
      other.shape == shape &&
      other.x == x &&
      other.y == y &&
      other.width == width &&
      other.height == height &&
      other.rotationDeg == rotationDeg &&
      other.cols == cols &&
      other.rows == rows &&
      other.serpentine == serpentine &&
      other.reverse == reverse &&
      other.enabled == enabled;

  @override
  int get hashCode => Object.hash(fixtureId, shape, x, y, width, height, rotationDeg, cols, rows, serpentine, reverse, enabled);
}

/// Fixture metadata paired with its current 2D cell-map layout.
class PixelMapFixtureInfo {
  const PixelMapFixtureInfo({required this.fixtureId, required this.name, required this.model, required this.cellCount, required this.layout});

  factory PixelMapFixtureInfo.fromJson(Json j) => PixelMapFixtureInfo(
    fixtureId: j.str('fixtureId'),
    name: j.str('name'),
    model: j.str('model'),
    cellCount: j.integer('cellCount') < 1 ? 1 : j.integer('cellCount'),
    layout: PixelFixtureLayout.fromJson(j.obj('layout')),
  );

  final String fixtureId, name, model;
  final int cellCount;
  final PixelFixtureLayout layout;

  Json toJson() => {'fixtureId': fixtureId, 'name': name, 'model': model, 'cellCount': cellCount, 'layout': layout.toJson()};
}

/// Full 2D pixel map state returned by `GET /api/effects/pixel-map`.
class PixelMapInfo {
  const PixelMapInfo({this.fixtures = const [], this.includeSingleCell = false, this.revision = '', this.error = ''});

  factory PixelMapInfo.fromJson(Json j) => PixelMapInfo(
    fixtures: j.list('fixtures', PixelMapFixtureInfo.fromJson),
    includeSingleCell: j.boolean('includeSingleCell'),
    revision: j.str('revision'),
    error: j.str('error'),
  );

  final List<PixelMapFixtureInfo> fixtures;
  final bool includeSingleCell;
  final String revision, error;

  Json toJson() => {
    'ok': true,
    if (revision.isNotEmpty) 'revision': revision,
    'includeSingleCell': includeSingleCell,
    'fixtures': [for (final f in fixtures) f.toJson()],
    'error': error,
  };
}

/// Per-project 2D pixel map calls (laptop and phone).
extension PixelMapApi on SxClient {
  Future<PixelMapInfo> pixelMap() => get('/api/effects/pixel-map', PixelMapInfo.fromJson);

  Future<PixelMapInfo> pixelMapSave({required List<PixelFixtureLayout> layouts, required bool includeSingleCell, required String baseRevision}) =>
      post('/api/effects/pixel-map/save', {
        'layouts': [for (final l in layouts) l.toJson()],
        'includeSingleCell': includeSingleCell,
        'baseRevision': baseRevision,
      }, PixelMapInfo.fromJson);

  Future<PixelMapInfo> pixelMapReset({bool includeSingleCell = false, required String baseRevision}) =>
      post('/api/effects/pixel-map/reset', {'includeSingleCell': includeSingleCell, 'baseRevision': baseRevision}, PixelMapInfo.fromJson);
}
