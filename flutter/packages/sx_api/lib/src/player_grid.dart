import 'dart:math' as math;

import 'json.dart';

typedef PlayerCell = ({int row, int col});

const playerGridWidgets = {'widget_tempo': 'tempo', 'widget_faders': 'faders', 'widget_hotkeys': 'hotkeys', 'widget_3d': 'viz3d', 'widget_drop': 'drop'};
final _pageId = RegExp(r'^(?:\d{1,4}|x\d{1,3})$', caseSensitive: false);
const playerGridMaxRows = 80;

/// A section's placement and sparse button cells. IDs remain the original
/// Player command IDs, including when a resize parks them in the tray.
class PlayerGridSection {
  const PlayerGridSection({
    required this.id,
    this.x = 0,
    this.y = 0,
    this.w = 12,
    this.h = 3,
    this.cols = 1,
    this.rows = 1,
    this.cells = const {},
    this.tray = const [],
    this.hidden = false,
    this.collapsed = false,
  });

  static PlayerGridSection? read(Json j, int gridCols) {
    final id = j.str('id');
    if (!_pageId.hasMatch(id) && !playerGridWidgets.containsKey(id)) return null;
    final x = j.integer('x').clamp(0, math.max(0, gridCols - 2)).toInt();
    final cols = j.integer('cols').clamp(1, gridCols == 1 ? 3 : 12), rows = j.integer('rows').clamp(1, playerGridMaxRows);
    final validButton = RegExp(id.toLowerCase().startsWith('x') ? '^${id}_b[0-9]+\$' : '^page${id}_button[0-9]+\$', caseSensitive: false);
    final occupied = <PlayerCell>{}, cells = <String, PlayerCell>{}, tray = <String>{};
    final raw = j.obj('cells');
    if (_pageId.hasMatch(id)) {
      for (final button in raw.keys.where(validButton.hasMatch).take(300)) {
        final cell = raw.obj(button);
        final row = cell['row'], col = cell['col'];
        if (row is int && col is int && row >= 0 && row < rows && col >= 0 && col < cols && occupied.add((row: row, col: col))) {
          cells[button] = (row: row, col: col);
        } else {
          tray.add(button);
        }
      }
      tray.addAll(j.strList('tray').where((id) => validButton.hasMatch(id) && !cells.containsKey(id)).take(300 - cells.length));
    }
    return PlayerGridSection(
      id: id,
      x: x,
      y: j.integer('y').clamp(0, 12000),
      w: j.integer('w').clamp(math.min(2, gridCols), gridCols - x).toInt(),
      h: j
          .integer('h')
          .clamp(
            id == 'widget_3d'
                ? 3
                : _pageId.hasMatch(id)
                ? 2
                : 1,
            playerGridMaxRows + 3,
          ),
      cols: cols,
      rows: rows,
      cells: Map.unmodifiable(cells),
      tray: List.unmodifiable(tray),
      hidden: j.boolean('hidden'),
      collapsed: j.boolean('collapsed'),
    );
  }

  final String id;
  final int x, y, w, h, cols, rows;
  final Map<String, PlayerCell> cells;
  final List<String> tray;
  final bool hidden, collapsed;

  PlayerGridSection copyWith({
    int? x,
    int? y,
    int? w,
    int? h,
    int? cols,
    int? rows,
    Map<String, PlayerCell>? cells,
    List<String>? tray,
    bool? hidden,
    bool? collapsed,
  }) => PlayerGridSection(
    id: id,
    x: x ?? this.x,
    y: y ?? this.y,
    w: w ?? this.w,
    h: h ?? this.h,
    cols: cols ?? this.cols,
    rows: rows ?? this.rows,
    cells: cells ?? this.cells,
    tray: tray ?? this.tray,
    hidden: hidden ?? this.hidden,
    collapsed: collapsed ?? this.collapsed,
  );

  Json toJson() => {
    'id': id,
    'kind': playerGridWidgets[id] ?? 'page',
    'x': x,
    'y': y,
    'w': w,
    'h': h,
    if (!playerGridWidgets.containsKey(id)) ...{
      'cols': cols,
      'rows': rows,
      'cells': {
        for (final entry in cells.entries) entry.key: {'row': entry.value.row, 'col': entry.value.col},
      },
      'tray': tray,
    },
    if (hidden) 'hidden': true,
    if (collapsed) 'collapsed': true,
  };

  PlayerGridSection resizeCells(int columns, int rowCount) {
    final kept = <String, PlayerCell>{};
    final parked = [...tray];
    final ordered = cells.entries.toList()..sort((a, b) => (a.value.row * cols + a.value.col).compareTo(b.value.row * cols + b.value.col));
    for (final MapEntry(:key, :value) in ordered) {
      if (value.row < rowCount && value.col < columns) {
        kept[key] = value;
      } else {
        parked.add(key);
      }
    }
    return copyWith(cols: columns, rows: rowCount, cells: kept, tray: parked);
  }

  PlayerGridSection placeButton(String id, PlayerCell target) {
    if (!cells.containsKey(id) && !tray.contains(id) || target.row < 0 || target.row >= rows || target.col < 0 || target.col >= cols) return this;
    final placed = {...cells};
    final parked = [...tray]..remove(id);
    final origin = placed.remove(id);
    final occupied = placed.entries.where((e) => e.value == target).firstOrNull?.key;
    if (occupied != null) {
      placed.remove(occupied);
      if (origin == null) {
        parked.add(occupied);
      } else {
        placed[occupied] = origin;
      }
    }
    placed[id] = target;
    return copyWith(cells: placed, tray: parked);
  }

  bool overlaps(PlayerGridSection other) => x < other.x + other.w && x + w > other.x && y < other.y + other.h && y + h > other.y;
}

/// Section positions for one form factor. Placement moves intersecting
/// sections down until their rectangles fit, leaving other columns alone.
class PlayerGrid {
  const PlayerGrid(this.gridCols, this.sections);

  factory PlayerGrid.fromJson(Json j, {required bool phone}) {
    final cols = phone ? 1 : 12;
    final seen = <String>{};
    final sections = <PlayerGridSection>[];
    for (final raw in j.list('sections', (section) => section).take(144)) {
      final section = PlayerGridSection.read(raw, cols);
      if (section != null && seen.add(section.id)) sections.add(_fit(section, sections));
    }
    return PlayerGrid(cols, sections);
  }

  final int gridCols;
  final List<PlayerGridSection> sections;

  Json toJson() => {'gridCols': gridCols, 'sections': sections.map((section) => section.toJson()).toList()};

  PlayerGrid replace(PlayerGridSection changed, {bool reposition = false}) {
    if (!reposition) return PlayerGrid(gridCols, [for (final section in sections) section.id == changed.id ? changed : section]);
    final ordered = sections.where((section) => section.id != changed.id).toList()..sort((a, b) => (a.y * gridCols + a.x).compareTo(b.y * gridCols + b.x));
    final placed = [changed];
    for (final section in ordered) {
      placed.add(_fit(section, placed));
    }
    return PlayerGrid(gridCols, placed);
  }

  static PlayerGridSection _fit(PlayerGridSection desired, List<PlayerGridSection> placed) {
    var section = desired;
    while (true) {
      final nextY = placed.where(section.overlaps).fold(section.y, (bottom, other) => math.max(bottom, other.y + other.h));
      if (nextY == section.y) return section;
      section = section.copyWith(y: nextY);
    }
  }
}
