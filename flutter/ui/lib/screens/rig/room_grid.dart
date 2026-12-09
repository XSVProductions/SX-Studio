import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../../theme.dart';

/// Width and depth of the room grid, the 2D view's pixels.
const roomW = 896, roomD = 592;

/// How the grid fits a [width]: grid pixels to screen ([k]), half a head's
/// side ([rad]) and the inset ([pad]) that keeps a head on the room's edge,
/// and its picked ring, inside the box.
({double k, double rad, double pad}) roomGridFit(double width) {
  final double rad = math.max(9.0, 13 * math.min(1.0, width / roomW * 1.6));
  final pad = rad + 9;
  return (k: math.max(0.0, width - 2 * pad) / roomW, rad: rad, pad: pad);
}

/// Where grid pixel [x], [y] lands in a RoomGrid drawn in [box].
Offset roomGridAt(Rect box, int x, int y) {
  final f = roomGridFit(box.width);
  return box.topLeft + Offset(f.pad + x * f.k, f.pad + y * f.k);
}

/// One head on the grid.
typedef GridHead = ({String id, String label, int x, int y, double h});

/// The Room layout grid: the hung heads as squares on the 2D view's floor plan.
/// Drag a dot with the mouse, or tap a dot then tap where it goes (a phone,
/// where a drag would scroll the page). Painted in one go, so a big rig costs
/// one widget.
class RoomGrid extends StatefulWidget {
  const RoomGrid({super.key, required this.heads, required this.selected, required this.onSelect, required this.onMove, this.marks = const []});

  final List<GridHead> heads;

  /// Fixed spots drawn under the heads (Rig Test's truss spots), in grid pixels.
  final List<({int x, int y})> marks;
  final String? selected;
  final ValueChanged<String?> onSelect;

  /// A head moved to [x], [y] in grid pixels, snapped to 8.
  final void Function(String id, int x, int y) onMove;

  @override
  State<RoomGrid> createState() => _RoomGridState();
}

class _RoomGridState extends State<RoomGrid> {
  String? _drag;

  static int _snap(double v, int max) => (v / 8).round().clamp(0, max ~/ 8) * 8;

  String? _hit(Offset p, ({double k, double rad, double pad}) f) {
    String? best;
    var bestD = math.max(22.0, f.rad * 1.5);
    for (final h in widget.heads) {
      final d = (Offset(f.pad + h.x * f.k, f.pad + h.y * f.k) - p).distance;
      if (d < bestD) (best, bestD) = (h.id, d);
    }
    return best;
  }

  void _moveTo(String id, Offset p, ({double k, double rad, double pad}) f) =>
      widget.onMove(id, _snap((p.dx - f.pad) / f.k, roomW), _snap((p.dy - f.pad) / f.k, roomD));

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, c) {
      final k = roomGridFit(c.maxWidth);
      // room under the bottom row for a height label
      final below = widget.heads.any((h) => h.h != 9) ? 14.0 : 0.0;
      return GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTapUp: (e) {
          final hit = _hit(e.localPosition, k);
          if (hit != null) {
            widget.onSelect(hit == widget.selected ? null : hit);
          } else if (widget.selected case final id?) {
            _moveTo(id, e.localPosition, k);
          }
        },
        onPanStart: (e) {
          _drag = _hit(e.localPosition, k);
          if (_drag != null) widget.onSelect(_drag);
        },
        onPanUpdate: (e) {
          if (_drag case final id?) _moveTo(id, e.localPosition, k);
        },
        onPanEnd: (_) => _drag = null,
        child: CustomPaint(size: Size(c.maxWidth, roomD * k.k + 2 * k.pad + below), painter: _GridPainter(widget.heads, widget.selected, widget.marks)),
      );
    },
  );
}

class _GridPainter extends CustomPainter {
  _GridPainter(this.heads, this.selected, this.marks);

  final List<GridHead> heads;
  final String? selected;
  final List<({int x, int y})> marks;

  @override
  void paint(Canvas canvas, Size size) {
    final f = roomGridFit(size.width);
    final k = f.k, rad = f.rad;
    // The grid's border is the whole box. Head centres sit inset by pad, so
    // a head on the room's edge or corner is drawn fully inside the border.
    final box = RRect.fromRectAndRadius(Offset.zero & size, const Radius.circular(8));
    canvas.drawRRect(box, Paint()..color = Sx.well);
    Offset at(int x, int y) => Offset(f.pad + x * k, f.pad + y * k);
    final line = Paint()
      ..color = Sx.line
      ..strokeWidth = 1;
    for (var x = 64; x < roomW; x += 64) {
      canvas.drawLine(Offset(at(x, 0).dx, 0), Offset(at(x, 0).dx, size.height), line);
    }
    for (var y = 64; y < roomD; y += 64) {
      canvas.drawLine(Offset(0, at(0, y).dy), Offset(size.width, at(0, y).dy), line);
    }
    canvas.drawRRect(
      box.deflate(.5),
      Paint()
        ..color = Sx.line2
        ..style = PaintingStyle.stroke,
    );
    final mark = Paint()
      ..color = Sx.line2
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5;
    for (final m in marks) {
      canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromCircle(center: at(m.x, m.y), radius: rad + 3), const Radius.circular(4)), mark);
    }
    for (final h in heads) {
      final c = at(h.x, h.y);
      final on = h.id == selected;
      canvas.drawRRect(RRect.fromRectAndRadius(Rect.fromCircle(center: c, radius: rad), const Radius.circular(3)), Paint()..color = on ? Sx.accent : Sx.green);
      if (on) {
        canvas.drawRRect(
          RRect.fromRectAndRadius(Rect.fromCircle(center: c, radius: rad + 4), const Radius.circular(5)),
          Paint()
            ..color = Sx.accent
            ..style = PaintingStyle.stroke
            ..strokeWidth = 2,
        );
      }
      _text(canvas, h.label, c, TextStyle(color: Sx.bg, fontSize: rad * .8, fontWeight: FontWeight.w700));
      if (h.h != 9) {
        _text(canvas, '${_ft(h.h)} ft', c + Offset(0, rad + 9), TextStyle(color: Sx.text2, fontSize: 11));
      }
    }
  }

  static void _text(Canvas canvas, String s, Offset centre, TextStyle style) {
    final tp = TextPainter(
      text: TextSpan(text: s, style: style),
      textDirection: TextDirection.ltr,
    )..layout();
    tp.paint(canvas, centre - Offset(tp.width / 2, tp.height / 2));
    tp.dispose();
  }

  @override
  bool shouldRepaint(_GridPainter old) => true;
}

String _ft(double h) => h == h.roundToDouble() ? '${h.round()}' : h.toStringAsFixed(1);

/// Heights offered for a head, in feet, with names for the usual spots.
Map<double, String> roomHeights(double now) {
  final m = <double, String>{
    0: 'Floor',
    3: '3 ft',
    4: '4 ft, stage',
    6: '6 ft',
    8: '8 ft, tower',
    9: '9 ft, truss',
    10: '10 ft',
    12: '12 ft, video wall',
    15: '15 ft',
    20: '20 ft',
  };
  m.putIfAbsent(now, () => '${_ft(now)} ft');
  return Map.fromEntries(m.entries.toList()..sort((a, b) => a.key.compareTo(b.key)));
}
