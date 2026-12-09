import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/rig/room_grid.dart';

void main() {
  test('a head on a corner, and its picked ring, stay inside the grid box', () {
    for (final width in [320.0, 600.0, 900.0, 1800.0]) {
      final f = roomGridFit(width);
      final box = Rect.fromLTWH(0, 0, width, roomD * f.k + 2 * f.pad);
      for (final (x, y) in [(0, 0), (roomW, 0), (0, roomD), (roomW, roomD)]) {
        final c = roomGridAt(box, x, y);
        // the picked ring is rad + 4 out, drawn 2 wide, with a gap to the border
        final ring = Rect.fromCircle(center: c, radius: f.rad + 7);
        expect(box.contains(ring.topLeft) && box.contains(ring.bottomRight - const Offset(.01, .01)), isTrue, reason: 'width $width, $x,$y');
      }
    }
  });

  testWidgets('tapping a corner head picks it and tapping a spot moves it there', (tester) async {
    String? sel;
    final moved = <(String, int, int)>[];
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: StatefulBuilder(
            builder: (context, set) => RoomGrid(
              heads: [(id: 'a', label: '#1', x: roomW, y: roomD, h: 9)],
              selected: sel,
              onSelect: (id) => set(() => sel = id),
              onMove: (id, x, y) => moved.add((id, x, y)),
            ),
          ),
        ),
      ),
    );
    final g = tester.getRect(find.byType(RoomGrid));
    await tester.tapAt(roomGridAt(g, roomW, roomD));
    await tester.pump();
    expect(sel, 'a');
    await tester.tapAt(roomGridAt(g, 448, 296));
    expect(moved, [('a', 448, 296)]);
  });
}
