import 'dart:math' as math;

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import 'lab_board.dart';
import 'lab_live.dart' show buttonStripe;

const _rowHeight = 62.0;
const _gap = 8.0;
const _cellHeight = _rowHeight - _gap;
const labGridNames = {'widget_tempo': 'Tempo', 'widget_faders': 'Faders', 'widget_hotkeys': 'Hotkeys', 'widget_3d': '3D view', 'widget_drop': 'Drop engine'};
const _widgetNotes = {
  'widget_tempo': 'Tap tempo and BPM. Shows while the player runs.',
  'widget_faders': 'Speed and dimmer faders. Shows while the player runs.',
  'widget_hotkeys': 'Shortcuts for looks and cue lists.',
  'widget_3d': 'Live preview of the stage.',
  'widget_drop': 'Arm and fire the drop, and see its current state.',
};
const _liveWidgetHeights = {'widget_tempo': 3, 'widget_faders': 3, 'widget_hotkeys': 2};

/// The size a section is being dragged to, shown live before the drag ends.
/// Kept per canvas so the draft (and its undo list) changes once, on release.
typedef _Resizing = ({String id, int w, int h});
final _resizing = Expando<ValueNotifier<_Resizing?>>();
ValueNotifier<_Resizing?> _resizeOf(Object canvas) => _resizing[canvas] ??= ValueNotifier(null);

/// Drops a resize preview [canvas] may still show, when Edit layout starts or ends.
void clearLabGridResize(Object canvas) => _resizing[canvas]?.value = null;

/// Turns the old order into evenly spaced full-width sections on first edit.
/// A first phone layout inherits section order, with its own smaller grid.
PlayerGrid labGrid(LabBoard board, PlayerLayout layout, {required bool phone, required double width}) {
  final pages = {for (final p in placedPages(board, layout, arranging: true)) p.page.id: p};
  final profile = phone ? layout.phone : layout.desktop;
  final inherited = phone && profile == null ? layout.desktop : null;
  final columns = phone ? 1 : 12;
  final sections = <PlayerGridSection>[];
  final wanted = {...labGridNames.keys.take(3), ...pages.keys, 'widget_3d', 'widget_drop'};
  var bottom = 0;
  void add(PlayerGridSection section) {
    sections.add(section);
    bottom = math.max(bottom, section.y + section.h);
  }

  if (profile != null) {
    for (final section in profile.sections) {
      if (!wanted.remove(section.id)) continue;
      final page = pages[section.id];
      if (page == null) {
        add(section);
        continue;
      }
      final ids = page.tiles.map((tile) => tile.sec).toSet();
      final cells = Map<String, PlayerCell>.of(section.cells)..removeWhere((id, _) => !ids.remove(id));
      final tray = section.tray.where(ids.remove).toList()..addAll(ids);
      add(section.copyWith(cells: cells, tray: tray));
    }
  }
  final inheritedOrder = inherited?.sections.toList()?..sort((a, b) => (a.y * 12 + a.x).compareTo(b.y * 12 + b.x));
  final order = <String>{...?inheritedOrder?.map((section) => section.id), ...wanted};
  for (final id in order.where(wanted.contains)) {
    final page = pages[id], from = inheritedOrder?.where((section) => section.id == id).firstOrNull;
    if (page == null) {
      final height = switch (id) {
        'widget_3d' => 7,
        'widget_drop' => 4,
        _ => 1,
      };
      add(PlayerGridSection(id: id, y: bottom, w: columns, h: height, hidden: from?.hidden ?? false));
      continue;
    }
    final cols = phone ? ((width - 20) / 145).floor().clamp(1, 3) : ((width - 28) / 158).floor().clamp(1, 12);
    final ids = page.tiles.map((tile) => tile.sec).toSet();
    final source = from?.cells.entries.toList()?..sort((a, b) => (a.value.row * 12 + a.value.col).compareTo(b.value.row * 12 + b.value.col));
    final ordered = source == null
        ? ids.toList()
        : [
            for (final item in source)
              if (ids.remove(item.key)) item.key,
          ];
    final rows = math.max(1, (ordered.length / cols).ceil()).clamp(1, playerGridMaxRows);
    add(
      PlayerGridSection(
        id: id,
        y: bottom,
        w: columns,
        h: rows + 1,
        cols: cols,
        rows: rows,
        cells: {for (final (i, button) in ordered.take(rows * cols).indexed) button: (row: i ~/ cols, col: i % cols)},
        tray: [if (source != null) ...ids, ...ordered.skip(rows * cols)],
        hidden: from?.hidden ?? page.hidden,
        collapsed: from?.collapsed ?? page.collapsed,
      ),
    );
  }
  return PlayerGrid(columns, sections);
}

typedef _ButtonDrag = ({String section, String id});

class LabGridTray extends StatelessWidget {
  const LabGridTray(this.grid, this.pages, {super.key});
  final PlayerGrid grid;
  final Map<String, PlacedPage> pages;

  @override
  Widget build(BuildContext context) {
    final parked = [
      for (final section in grid.sections)
        for (final id in section.tray) (section.id, id),
    ];
    if (parked.isEmpty) return const SizedBox.shrink();
    final tiles = {
      for (final page in pages.values)
        for (final tile in page.tiles) tile.sec: tile,
    };
    return Material(
      color: Sx.panel,
      child: SizedBox(
        height: 42,
        child: ListView.separated(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
          itemCount: parked.length + 1,
          separatorBuilder: (_, _) => const SizedBox(width: 8),
          itemBuilder: (context, index) {
            if (index == 0) return Center(child: Text('Overflow tray', style: Sx.title));
            final (section, id) = parked[index - 1];
            final tile = tiles[id];
            return _dragButton(section, id, '${pages[section]?.page.title ?? section}, ${tile?.title ?? id}', tile: tile);
          },
        ),
      ),
    );
  }
}

/// The same canvas draws the live board and the layout draft. Only the live
/// tile builder gets a scene callback. The edit canvas only moves IDs.
class LabGridCanvas extends StatelessWidget {
  const LabGridCanvas({
    required this.grid,
    required this.width,
    required this.canvasKey,
    required this.pages,
    required this.widgets,
    required this.editing,
    required this.onEdit,
    required this.liveTile,
    required this.pageActions,
    required this.deletePageAction,
    required this.removeButton,
    super.key,
  });

  final PlayerGrid grid;
  final double width;
  final Map<String, PlacedPage> pages;
  final Map<String, Widget> widgets;
  final bool editing;
  final void Function(PlayerGrid) onEdit;
  final Widget Function(LabTile, double) liveTile;
  final List<Widget> Function(PlacedPage) pageActions;
  final Widget? Function(PlacedPage) deletePageAction;
  final void Function(String, String) removeButton;
  final GlobalKey canvasKey;
  double get _column => (width + _gap) / grid.gridCols;

  PlayerGrid _playbackGrid(List<PlayerGridSection> sections) {
    var shown = PlayerGrid(grid.gridCols, sections);
    for (final MapEntry(:key, :value) in _liveWidgetHeights.entries) {
      final section = shown.sections.where((item) => item.id == key).firstOrNull;
      if (section != null && section.h == 1 && !section.collapsed) {
        shown = shown.replace(section.copyWith(h: value), reposition: true);
      }
    }
    return shown;
  }

  @override
  Widget build(BuildContext context) => ValueListenableBuilder<_Resizing?>(
    valueListenable: _resizeOf(canvasKey),
    builder: (context, resizing, _) => _canvas(editing ? resizing : null),
  );

  /// The canvas, with [resizing] laid out as releasing it would: the other
  /// sections move out of its way and the canvas grows to fit.
  Widget _canvas(_Resizing? resizing) {
    final shown = resizing == null || !grid.sections.any((item) => item.id == resizing.id)
        ? grid
        : grid.replace(_saved((id: resizing.id)).copyWith(w: resizing.w, h: resizing.h), reposition: true);
    final sections = shown.sections
        .where((section) => editing || (!section.hidden && (pages.containsKey(section.id) || widgets.containsKey(section.id))))
        .toList();
    final unavailableRows = <int>{};
    if (!editing) {
      for (final section in shown.sections.where((section) => !section.hidden && labGridNames.containsKey(section.id) && !widgets.containsKey(section.id))) {
        for (var y = section.y; y < section.y + section.h; y++) {
          if (!sections.any((item) => item.y <= y && y < item.y + item.h)) unavailableRows.add(y);
        }
      }
    }
    final visible = editing
        ? sections
        : _playbackGrid([for (final section in sections) section.copyWith(y: section.y - unavailableRows.where((row) => row < section.y).length)]).sections;
    final bottom = visible.fold(0, (end, section) => math.max(end, section.y + (section.collapsed && !editing ? 1 : section.h)));
    return DragTarget<String>(
      onWillAcceptWithDetails: (details) => editing && grid.sections.any((section) => section.id == details.data),
      onAcceptWithDetails: (details) {
        final box = canvasKey.currentContext?.findRenderObject() as RenderBox?;
        if (box == null) return;
        final at = box.globalToLocal(details.offset);
        final section = grid.sections.firstWhere((section) => section.id == details.data);
        final x = (at.dx / _column).floor().clamp(0, grid.gridCols - section.w);
        final y = (at.dy / _rowHeight).floor().clamp(0, math.max(0, bottom)).toInt();
        onEdit(grid.replace(section.copyWith(x: x, y: y), reposition: true));
      },
      builder: (context, candidates, _) => SizedBox(
        key: canvasKey,
        width: width,
        height: (bottom + (editing ? 2 : 0)) * _rowHeight,
        child: Stack(
          children: [
            if (candidates.isNotEmpty)
              Positioned.fill(
                child: DecoratedBox(
                  decoration: BoxDecoration(border: Border.all(color: Sx.accent)),
                ),
              ),
            for (final section in visible)
              Positioned(
                key: ValueKey(section.id),
                left: section.x * _column,
                top: section.y * _rowHeight,
                width: section.w * _column - _gap,
                height: (section.collapsed && !editing ? 1 : section.h) * _rowHeight - _gap,
                // Always the same widgets, so the resize handle keeps its drag.
                child: DecoratedBox(
                  position: DecorationPosition.foreground,
                  decoration: resizing?.id != section.id
                      ? const BoxDecoration()
                      : BoxDecoration(
                          border: Border.all(color: Sx.accent, width: 2),
                          borderRadius: BorderRadius.circular(9),
                        ),
                  child: _section(section),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _section(PlayerGridSection section) {
    final page = pages[section.id];
    final title = page?.page.title ?? labGridNames[section.id] ?? section.id;
    final body = widgets[section.id];
    final isWidget = labGridNames.containsKey(section.id);
    final sectionTitle = Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: Sx.title);
    final builtIn3d = section.id == 'widget_3d' && body != null && !editing;
    if (builtIn3d && !section.collapsed) return body;
    final saved = grid.sections.firstWhere((item) => item.id == section.id);
    return DecoratedBox(
      decoration: BoxDecoration(
        color: Sx.card,
        border: Border.all(color: Sx.line),
        borderRadius: BorderRadius.circular(9),
      ),
      child: Padding(
        padding: editing ? const EdgeInsets.symmetric(horizontal: 8, vertical: 6) : const EdgeInsets.all(8),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (editing)
              _editHeader(section, page, title, sectionTitle)
            else if (!isWidget || body == null)
              InkWell(
                onTap: () => onEdit(grid.replace(saved.copyWith(collapsed: !saved.collapsed))),
                child: sectionTitle,
              ),
            if ((!section.collapsed || editing) && page != null)
              Expanded(child: LayoutBuilder(builder: (context, box) => _buttons(section, page.tiles, box.maxHeight)))
            else if (!section.collapsed || editing)
              Expanded(
                child: SingleChildScrollView(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      if (_widgetNotes[section.id] case final note? when editing) Text(note, style: Sx.sub.copyWith(fontSize: 12, height: 1.25)),
                      if (!editing && body != null) body,
                    ],
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _editHeader(PlayerGridSection section, PlacedPage? page, String title, Widget heading) => LayoutBuilder(
    builder: (context, box) => Row(
      children: [
        ConstrainedBox(
          constraints: BoxConstraints(maxWidth: math.min(220, box.maxWidth * .34)),
          child: _drag<String>(
            data: section.id,
            feedback: _label(title),
            child: MouseRegion(cursor: SystemMouseCursors.grab, child: heading),
          ),
        ),
        const SizedBox(width: 8),
        Expanded(
          child: SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Wrap(
              spacing: 5,
              children: [
                MiniButton(section.hidden ? 'Show' : 'Hide', onPressed: () => onEdit(grid.replace(section.copyWith(hidden: !section.hidden)))),
                MiniButton(section.collapsed ? 'Expand' : 'Collapse', onPressed: () => onEdit(grid.replace(section.copyWith(collapsed: !section.collapsed)))),
                if (page != null) ...[
                  ...pageActions(page),
                  MiniButton('Fewer columns', onPressed: section.cols <= 1 ? null : () => _cells(section, section.cols - 1, section.rows)),
                  MiniButton(
                    'More columns',
                    onPressed: section.cols >= (grid.gridCols == 1 ? 3 : 12) ? null : () => _cells(section, section.cols + 1, section.rows),
                  ),
                  MiniButton('Fewer rows', onPressed: section.rows <= 1 ? null : () => _cells(section, section.cols, section.rows - 1)),
                  MiniButton('More rows', onPressed: section.rows >= playerGridMaxRows ? null : () => _cells(section, section.cols, section.rows + 1)),
                ],
              ],
            ),
          ),
        ),
        if ((page == null ? null : deletePageAction(page)) case final delete?) ...[const SizedBox(width: 5), delete],
        _ResizeHandle(
          title: title,
          // Measured from the saved size: [section] may be the preview.
          preview: (delta) {
            if (delta == null) {
              _resizeOf(canvasKey).value = null;
              return;
            }
            final (w, h) = _sizeFor(_saved((id: section.id)), delta);
            _resizeOf(canvasKey).value = (id: section.id, w: w, h: h);
          },
          apply: (delta) {
            _resizeOf(canvasKey).value = null;
            _resize(_saved((id: section.id)), delta);
          },
        ),
      ],
    ),
  );

  void _cells(PlayerGridSection section, int cols, int rows) {
    final sized = section.resizeCells(cols, rows);
    final next = rows == section.rows ? sized : sized.copyWith(h: rows + 1);
    onEdit(grid.replace(next, reposition: next.h > section.h));
  }

  PlayerGridSection _saved(({String id}) section) => grid.sections.firstWhere((item) => item.id == section.id);

  /// The grid size a drag by [delta] gives [section].
  (int, int) _sizeFor(PlayerGridSection section, Offset delta) {
    final w = (section.w + (delta.dx / _column).round()).clamp(math.min(grid.gridCols, 2), grid.gridCols - section.x).toInt();
    final minHeight = section.id == 'widget_3d'
        ? 3
        : pages.containsKey(section.id)
        ? 2
        : 1;
    final h = (section.h + (delta.dy / _rowHeight).round()).clamp(minHeight, playerGridMaxRows + 3).toInt();
    return (w, h);
  }

  /// Keeps the page's rows, columns and buttons: they scale to the new size.
  /// Fewer/More columns and rows are what change the cells.
  void _resize(PlayerGridSection section, Offset delta) {
    final (w, h) = _sizeFor(section, delta);
    if (w == section.w && h == section.h) return;
    onEdit(grid.replace(section.copyWith(w: w, h: h), reposition: true));
  }

  /// The page's cells share the section's space, so the buttons grow and
  /// shrink with it (up to twice their usual height). Only when even small
  /// buttons don't fit does the page scroll.
  Widget _buttons(PlayerGridSection section, List<LabTile> tiles, double height) {
    final byId = {for (final tile in tiles) tile.sec: tile};
    final placed = {for (final entry in section.cells.entries) entry.value: byId[entry.key]};
    return LayoutBuilder(
      builder: (context, box) {
        final gap = math.min(6.0, box.maxWidth / section.cols / 4);
        final fitW = (box.maxWidth - gap * (section.cols - 1)) / section.cols;
        final w = math.max(_minCellWidth, fitW);
        final space = height - 4;
        final rowGap = math.min(_gap, space / section.rows / 6);
        final fit = (space - rowGap * (section.rows - 1)) / section.rows;
        final h = fit.clamp(_minCellHeight, _cellHeight * 2).toDouble();
        final grid = Column(
          children: [
            for (var row = 0; row < section.rows; row++)
              Padding(
                padding: EdgeInsets.only(top: row == 0 ? 4 : rowGap),
                child: Row(
                  children: [
                    for (var col = 0; col < section.cols; col++) ...[
                      if (col > 0) SizedBox(width: gap),
                      _cell(section, (row: row, col: col), placed[(row: row, col: col)], w, h),
                    ],
                  ],
                ),
              ),
          ],
        );
        final across = fitW < _minCellWidth ? SingleChildScrollView(scrollDirection: Axis.horizontal, child: grid) : grid;
        return fit < _minCellHeight ? SingleChildScrollView(child: across) : across;
      },
    );
  }

  Widget _cell(PlayerGridSection section, PlayerCell cell, LabTile? button, double width, double height) {
    if (!editing) return button == null ? SizedBox(width: width, height: height) : _scaled(width, height, (w) => liveTile(button, w));
    return DragTarget<_ButtonDrag>(
      onWillAcceptWithDetails: (details) => details.data.section == section.id,
      onAcceptWithDetails: (details) => onEdit(grid.replace(section.placeButton(details.data.id, cell))),
      builder: (context, hovered, _) => Container(
        key: ValueKey('cell-${section.id}-${cell.row}-${cell.col}'),
        width: width,
        height: height,
        decoration: BoxDecoration(
          border: Border.all(color: hovered.isEmpty ? Sx.line2 : Sx.accent),
          borderRadius: BorderRadius.circular(5),
        ),
        child: button == null
            ? null
            : _scaled(
                width - 2,
                height - 2,
                (w) => Row(
                  children: [
                    Expanded(child: _dragButton(section.id, button.sec, button.title, tile: button)),
                    if (button.custom && width >= 64)
                      IconButton(
                        tooltip: 'Remove ${button.title}',
                        onPressed: () => removeButton(section.id, button.sec),
                        padding: EdgeInsets.zero,
                        constraints: const BoxConstraints.tightFor(width: 28, height: 36),
                        icon: Icon(Icons.close, size: 15, color: Sx.redText),
                      ),
                  ],
                ),
              ),
      ),
    );
  }
}

/// Smallest a button gets before the page scrolls instead: still readable
/// and easy to hit with a finger.
const _minCellHeight = 32.0;
const _minCellWidth = 56.0;

/// Draws [child] at its usual size (or bigger) and scales it down evenly to
/// [width] x [height] when the cell is smaller, so a small page keeps every
/// button, just smaller. [child] gets the width it is drawn at.
Widget _scaled(double width, double height, Widget Function(double width) child) {
  final width0 = math.max(1.0, width), height0 = math.max(1.0, height);
  final s = math.min(1.0, math.min(height0 / _cellHeight, width0 / 90));
  return SizedBox(
    width: width0,
    height: height0,
    child: FittedBox(
      fit: BoxFit.fill,
      child: SizedBox(
        width: width0 / s,
        height: height0 / s,
        // The tile is drawn at the size it was designed for and scaled as a whole.
        child: MediaQuery.withNoTextScaling(child: Builder(builder: (_) => child(width0 / s))),
      ),
    ),
  );
}

Widget _dragButton(String section, String id, String title, {LabTile? tile}) {
  final stripe = tile == null ? null : buttonStripe(tile.color, tile.title, tile.file) ?? Sx.line2;
  return _drag<_ButtonDrag>(
    data: (section: section, id: id),
    feedback: _label(title, stripe: stripe),
    child: MouseRegion(
      cursor: SystemMouseCursors.grab,
      child: _label(title, stripe: stripe),
    ),
  );
}

Widget _label(String text, {Color? stripe}) => Material(
  color: Sx.panel,
  borderRadius: BorderRadius.circular(4),
  clipBehavior: Clip.antiAlias,
  child: Container(
    decoration: stripe == null
        ? null
        : BoxDecoration(
            border: Border(left: BorderSide(color: stripe, width: 4)),
          ),
    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 6),
    child: Text(text, maxLines: 1, overflow: TextOverflow.ellipsis, style: Sx.sub),
  ),
);

Widget _drag<T extends Object>({required T data, required Widget feedback, required Widget child}) => _GridDrag(
  data: data,
  feedback: feedback,
  touch: false,
  child: _GridDrag(data: data, feedback: feedback, touch: true, child: child),
);

class _GridDrag<T extends Object> extends Draggable<T> {
  const _GridDrag({required super.data, required super.feedback, required super.child, required this.touch})
    : super(dragAnchorStrategy: pointerDragAnchorStrategy);

  final bool touch;
  @override
  MultiDragGestureRecognizer createRecognizer(GestureMultiDragStartCallback onStart) => touch
      ? (DelayedMultiDragGestureRecognizer(supportedDevices: const {PointerDeviceKind.touch, PointerDeviceKind.stylus, PointerDeviceKind.invertedStylus})
          ..onStart = onStart)
      : (ImmediateMultiDragGestureRecognizer(supportedDevices: const {PointerDeviceKind.mouse, PointerDeviceKind.trackpad, PointerDeviceKind.unknown})
          ..onStart = onStart);
}

class _ResizeHandle extends StatefulWidget {
  const _ResizeHandle({required this.title, required this.preview, required this.apply});
  final String title;

  /// While dragging: the size so far, drawn but not saved. Null when the
  /// drag is cancelled.
  final ValueChanged<Offset?> preview;
  final ValueChanged<Offset> apply;
  @override
  State<_ResizeHandle> createState() => _ResizeHandleState();
}

class _ResizeHandleState extends State<_ResizeHandle> {
  Offset _delta = Offset.zero;
  @override
  Widget build(BuildContext context) => Align(
    alignment: Alignment.topRight,
    child: Tooltip(
      message: 'Resize ${widget.title}',
      child: MouseRegion(
        cursor: SystemMouseCursors.resizeUpRight,
        child: GestureDetector(
          onPanStart: (_) => _delta = Offset.zero,
          onPanUpdate: (details) => widget.preview(_delta += details.delta),
          onPanEnd: (_) => widget.apply(_delta),
          onPanCancel: () => widget.preview(null),
          child: Padding(
            padding: const EdgeInsets.all(5),
            child: Icon(Icons.open_in_full, size: 16, color: Sx.dim),
          ),
        ),
      ),
    ),
  );
}
