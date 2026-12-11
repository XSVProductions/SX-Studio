import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';

const _autoMap = ControlTip('Auto layout', 'Replace the current pixel map with an automatically arranged map.');
const _singleCell = ControlTip('Add single-cell heads', 'Include lights that have just one colour cell, such as single-cell uplights or washes.');

/// Interactive 2D cell map editor for multi-cell LED bars, tubes, uplight
/// rings, and optional single-cell colour heads.
class PixelMapCard extends StatefulWidget {
  const PixelMapCard({super.key, this.onSaved});

  final VoidCallback? onSaved;

  @override
  State<PixelMapCard> createState() => _PixelMapCardState();
}

class _PixelMapCardState extends State<PixelMapCard> {
  PixelMapInfo? _info;
  List<PixelMapFixtureInfo> _fixtures = const [];
  bool _includeSingleCell = false;
  String? _selectedId;
  bool _dirty = false;
  bool _saving = false;
  var _error = '';

  @override
  void initState() {
    super.initState();
    _load();
  }

  void _applyInfo(PixelMapInfo info) {
    if (!mounted) return;
    setState(() {
      _info = info;
      _fixtures = info.fixtures;
      _includeSingleCell = info.includeSingleCell;
      _dirty = false;
      _error = info.error;
      if (_selectedId == null || !_fixtures.any((f) => f.fixtureId == _selectedId)) {
        _selectedId = _fixtures.isEmpty ? null : _fixtures.first.fixtureId;
      }
    });
  }

  Future<void> _load() async {
    try {
      final info = await AppScope.read(context).client.pixelMap();
      _applyInfo(info);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  PixelMapFixtureInfo? get _selected => _fixtures.where((f) => f.fixtureId == _selectedId).firstOrNull;

  void _updateSelected(PixelFixtureLayout next) {
    setState(() {
      _fixtures = [
        for (final f in _fixtures)
          if (f.fixtureId == next.fixtureId)
            PixelMapFixtureInfo(fixtureId: f.fixtureId, name: f.name, model: f.model, cellCount: f.cellCount, layout: next)
          else
            f,
      ];
      _dirty = true;
    });
  }

  Future<void> _save({bool? includeSingleCell}) async {
    final base = _info;
    if (base == null || _saving) return;
    final nextSingle = includeSingleCell ?? _includeSingleCell;
    setState(() {
      _saving = true;
      _error = '';
    });
    try {
      final saved = await AppScope.read(
        context,
      ).client.pixelMapSave(layouts: [for (final f in _fixtures) f.layout], includeSingleCell: nextSingle, baseRevision: base.revision);
      _applyInfo(saved);
      widget.onSaved?.call();
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Future<void> _reset() async {
    final base = _info;
    if (base == null || _saving) return;
    setState(() {
      _saving = true;
      _error = '';
    });
    try {
      final saved = await AppScope.read(context).client.pixelMapReset(includeSingleCell: _includeSingleCell, baseRevision: base.revision);
      _applyInfo(saved);
      widget.onSaved?.call();
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  void _onCanvasTapOrDrag(Offset localPos, Size size, {required bool selectNearest}) {
    if (size.width <= 1 || size.height <= 1 || _fixtures.isEmpty) return;
    final nx = (localPos.dx / size.width).clamp(0.02, 0.98);
    final ny = (localPos.dy / size.height).clamp(0.02, 0.98);
    if (selectNearest) {
      String? bestId;
      var bestDist = double.infinity;
      for (final f in _fixtures) {
        final d = math.pow(f.layout.x - nx, 2) + math.pow(f.layout.y - ny, 2);
        if (d < bestDist) {
          bestDist = d.toDouble();
          bestId = f.fixtureId;
        }
      }
      if (bestId != null) setState(() => _selectedId = bestId);
      return;
    }
    final sel = _selected;
    if (sel == null) return;
    _updateSelected(sel.layout.copyWith(x: nx, y: ny));
  }

  @override
  Widget build(BuildContext context) {
    final sel = _selected;

    Widget field(String label, Widget child) => Padding(
      padding: const EdgeInsets.only(top: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: TextStyle(color: Sx.text2, fontSize: 12.5)),
          const SizedBox(height: 4),
          child,
        ],
      ),
    );

    Widget slider(String label, double value, double min, double max, ValueChanged<double> onChanged) => field(
      label,
      SizedBox(
        height: 26,
        child: SliderTheme(
          data: SliderTheme.of(context).copyWith(
            activeTrackColor: Sx.accent,
            inactiveTrackColor: Sx.line2,
            thumbColor: Sx.accent,
            overlayColor: Colors.transparent,
            trackHeight: 4,
            padding: EdgeInsets.zero,
            thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 8),
          ),
          child: Slider(value: value.clamp(min, max), min: min, max: max, onChanged: _saving ? null : onChanged),
        ),
      ),
    );

    final canvas = LayoutBuilder(
      builder: (context, constraints) {
        final width = constraints.maxWidth;
        final height = (width * 0.62).clamp(200.0, 290.0);
        final size = Size(width, height);
        return Container(
          width: width,
          height: height,
          decoration: BoxDecoration(
            color: Sx.bg,
            borderRadius: BorderRadius.circular(10),
            border: Border.all(color: Sx.line2),
          ),
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTapDown: (d) => _onCanvasTapOrDrag(d.localPosition, size, selectNearest: true),
            onPanStart: (d) => _onCanvasTapOrDrag(d.localPosition, size, selectNearest: true),
            onPanUpdate: (d) => _onCanvasTapOrDrag(d.localPosition, size, selectNearest: false),
            child: CustomPaint(
              size: size,
              painter: _PixelMapPainter(
                fixtures: _fixtures,
                selectedId: _selectedId,
                accent: Sx.accent,
                gridColor: Sx.line,
                labelColor: Sx.text2,
                mutedColor: Sx.line2,
              ),
            ),
          ),
        );
      },
    );

    final controls = sel == null
        ? const SizedBox.shrink()
        : Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              field(
                'Fixture',
                SxMenu<String>(
                  items: {for (final f in _fixtures) f.fixtureId: '${f.name} (${f.cellCount} ${f.cellCount == 1 ? 'cell' : 'cells'})'},
                  value: sel.fixtureId,
                  onPick: (id) => setState(() => _selectedId = id),
                ),
              ),
              field(
                'Shape',
                SxMenu<String>(
                  items: pixelShapeKinds,
                  value: sel.layout.shape,
                  onPick: (shape) {
                    final next = shape == 'tube'
                        ? sel.layout.copyWith(shape: shape, width: 0.05, height: math.max(0.24, sel.layout.height))
                        : shape == 'ring'
                        ? sel.layout.copyWith(shape: shape, width: 0.18, height: 0.18)
                        : shape == 'grid'
                        ? sel.layout.copyWith(
                            shape: shape,
                            width: 0.22,
                            height: 0.22,
                            cols: sel.layout.cols > 0 ? sel.layout.cols : math.sqrt(sel.cellCount).ceil(),
                            rows: sel.layout.rows > 0
                                ? sel.layout.rows
                                : ((sel.cellCount + math.sqrt(sel.cellCount).ceil() - 1) ~/ math.sqrt(sel.cellCount).ceil()),
                          )
                        : sel.layout.copyWith(shape: shape, width: math.max(0.22, sel.layout.width), height: 0.06);
                    _updateSelected(next);
                  },
                ),
              ),
              if (sel.layout.shape == 'grid')
                Row(
                  children: [
                    Expanded(
                      child: field(
                        'Columns',
                        SxMenu<int>(
                          items: {for (var c = 1; c <= 16; c++) c: '$c'},
                          value: (sel.layout.cols > 0 ? sel.layout.cols : math.sqrt(sel.cellCount).ceil()).clamp(1, 16),
                          onPick: (c) => _updateSelected(sel.layout.copyWith(cols: c)),
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: field(
                        'Rows',
                        SxMenu<int>(
                          items: {for (var r = 1; r <= 16; r++) r: '$r'},
                          value: (sel.layout.rows > 0 ? sel.layout.rows : 2).clamp(1, 16),
                          onPick: (r) => _updateSelected(sel.layout.copyWith(rows: r)),
                        ),
                      ),
                    ),
                  ],
                ),
              slider('Horizontal X  ${(sel.layout.x * 100).round()}%', sel.layout.x, 0.02, 0.98, (v) => _updateSelected(sel.layout.copyWith(x: v))),
              slider('Vertical Y  ${(sel.layout.y * 100).round()}%', sel.layout.y, 0.02, 0.98, (v) => _updateSelected(sel.layout.copyWith(y: v))),
              slider(
                sel.layout.shape == 'tube' ? 'Length  ${(sel.layout.height * 100).round()}%' : 'Span  ${(sel.layout.width * 100).round()}%',
                sel.layout.shape == 'tube' ? sel.layout.height : sel.layout.width,
                0.05,
                0.92,
                (v) => _updateSelected(
                  sel.layout.shape == 'tube'
                      ? sel.layout.copyWith(height: v)
                      : sel.layout.shape == 'ring' || sel.layout.shape == 'grid'
                      ? sel.layout.copyWith(width: v, height: v)
                      : sel.layout.copyWith(width: v),
                ),
              ),
              slider(
                'Rotation  ${sel.layout.rotationDeg.round()} deg',
                sel.layout.rotationDeg,
                -180,
                180,
                (v) => _updateSelected(sel.layout.copyWith(rotationDeg: v.roundToDouble())),
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 8,
                runSpacing: 6,
                children: [
                  MiniButton(
                    sel.layout.enabled ? 'Included in map' : 'Excluded from map',
                    primary: sel.layout.enabled,
                    onPressed: _saving ? null : () => _updateSelected(sel.layout.copyWith(enabled: !sel.layout.enabled)),
                  ),
                  MiniButton(
                    sel.layout.reverse ? 'Cell order: Reversed' : 'Cell order: Normal',
                    onPressed: _saving ? null : () => _updateSelected(sel.layout.copyWith(reverse: !sel.layout.reverse)),
                  ),
                  if (sel.layout.shape == 'grid')
                    MiniButton(
                      sel.layout.serpentine ? 'Wiring: Serpentine' : 'Wiring: Row by row',
                      onPressed: _saving ? null : () => _updateSelected(sel.layout.copyWith(serpentine: !sel.layout.serpentine)),
                    ),
                ],
              ),
            ],
          );

    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(
            '2D Pixel map',
            actions: [
              const ControlHelp('Pixel map controls', [_autoMap, _singleCell]),
            ],
            sub:
                'Place multi-cell LED bars, tubes, and uplight rings on the 2D canvas for Pixel wipe, Pixel chase, and Pixel audio pulse. '
                'Drag fixtures to position them. Live cell colours also show in 3D View.',
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 8,
            runSpacing: 6,
            children: [
              MiniButton('Save pixel map', primary: true, onPressed: _dirty && !_saving ? () => _save() : null),
              _autoMap.wrap(MiniButton('Auto layout', onPressed: _info != null && !_saving ? _reset : null)),
              _singleCell.wrap(
                MiniButton(
                  _includeSingleCell ? 'Single-cell heads: On' : 'Add single-cell heads',
                  onPressed: _info != null && !_saving ? () => _save(includeSingleCell: !_includeSingleCell) : null,
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          ErrorBox(_error),
          if (_info == null && _error.isEmpty)
            Text('Loading pixel map.', style: Sx.sub)
          else if (_fixtures.isEmpty)
            Text(
              'No multi-cell LED bars, tubes, or uplight rings are patched yet. '
              'Tap Add single-cell heads to map single-cell uplights or washes on the 2D canvas.',
              style: Sx.sub,
            )
          else
            LayoutBuilder(
              builder: (context, constraints) {
                if (constraints.maxWidth < 720) {
                  return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [canvas, const SizedBox(height: 10), controls]);
                }
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(flex: 6, child: canvas),
                    const SizedBox(width: 16),
                    Expanded(flex: 5, child: controls),
                  ],
                );
              },
            ),
        ],
      ),
    );
  }
}

class _PixelMapPainter extends CustomPainter {
  const _PixelMapPainter({
    required this.fixtures,
    required this.selectedId,
    required this.accent,
    required this.gridColor,
    required this.labelColor,
    required this.mutedColor,
  });

  final List<PixelMapFixtureInfo> fixtures;
  final String? selectedId;
  final Color accent, gridColor, labelColor, mutedColor;

  @override
  void paint(Canvas canvas, Size size) {
    final gridPaint = Paint()
      ..color = gridColor
      ..strokeWidth = 1;
    for (var i = 1; i < 4; i++) {
      final x = size.width * i / 4;
      final y = size.height * i / 4;
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), gridPaint);
      canvas.drawLine(Offset(0, y), Offset(size.width, y), gridPaint);
    }

    for (final f in fixtures) {
      final isSelected = f.fixtureId == selectedId;
      final pts = f.layout.cellPositions(f.cellCount);
      final offsets = [for (final p in pts) Offset(p.x * size.width, p.y * size.height)];
      final color = !f.layout.enabled ? mutedColor : (isSelected ? accent : labelColor);

      if (offsets.length > 1) {
        final linePaint = Paint()
          ..color = color.withValues(alpha: isSelected ? 0.55 : 0.30)
          ..strokeWidth = isSelected ? 2.2 : 1.4
          ..style = PaintingStyle.stroke;
        final path = Path()..moveTo(offsets.first.dx, offsets.first.dy);
        for (var i = 1; i < offsets.length; i++) {
          path.lineTo(offsets[i].dx, offsets[i].dy);
        }
        if (f.layout.shape == 'ring') path.close();
        canvas.drawPath(path, linePaint);
      }

      final dotPaint = Paint()..color = color;
      final dotRadius = offsets.length > 12 ? 3.2 : (isSelected ? 5.2 : 4.2);
      for (final o in offsets) {
        canvas.drawCircle(o, dotRadius, dotPaint);
      }

      // Draw fixture label slightly above its centre
      final cx = f.layout.x * size.width;
      final cy = (f.layout.y * size.height - 14).clamp(6.0, size.height - 16.0);
      final tp = TextPainter(
        text: TextSpan(
          text: f.name,
          style: TextStyle(color: color, fontSize: 11, fontWeight: isSelected ? FontWeight.w600 : FontWeight.w400),
        ),
        textDirection: TextDirection.ltr,
      )..layout(maxWidth: size.width * 0.45);
      tp.paint(canvas, Offset((cx - tp.width * 0.5).clamp(4.0, size.width - tp.width - 4.0), cy));
    }
  }

  @override
  bool shouldRepaint(covariant _PixelMapPainter old) =>
      old.fixtures != fixtures || old.selectedId != selectedId || old.accent != accent || old.gridColor != gridColor;
}
