import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';

void main() {
  test('cell drop swaps only the two addresses and resizing parks displaced IDs', () {
    const section = PlayerGridSection(
      id: '1',
      cols: 4,
      rows: 2,
      cells: {'page1_button1': (row: 0, col: 0), 'page1_button2': (row: 1, col: 3), 'page1_button3': (row: 0, col: 2)},
    );
    final swapped = section.placeButton('page1_button1', (row: 1, col: 3));
    expect(swapped.cells['page1_button2'], (row: 0, col: 0));
    expect(swapped.cells['page1_button3'], (row: 0, col: 2));
    final moved = swapped.placeButton('page1_button2', (row: 1, col: 1));
    expect(moved.cells.values, isNot(contains((row: 0, col: 0))));
    final shrunk = moved.resizeCells(3, 1);
    expect(shrunk.tray, ['page1_button2', 'page1_button1']);
    expect(shrunk.placeButton('page1_button2', (row: 0, col: 0)).cells['page1_button2'], (row: 0, col: 0));
  });

  test('moving a section pushes the collision down and keeps the adjacent column', () {
    const grid = PlayerGrid(12, [
      PlayerGridSection(id: '1', x: 0, y: 4, w: 4, h: 3),
      PlayerGridSection(id: '2', x: 0, y: 0, w: 4, h: 3),
      PlayerGridSection(id: '3', x: 4, y: 0, w: 4, h: 3),
    ]);
    final moved = grid.replace(grid.sections.first.copyWith(y: 0), reposition: true);
    expect(moved.sections.firstWhere((section) => section.id == '2').y, 3);
    expect(moved.sections.firstWhere((section) => section.id == '3').y, 0);
  });

  test('version 2 survives settings round trip with independent profiles', () {
    const desktop = PlayerGrid(12, [
      PlayerGridSection(id: 'widget_tempo', h: 1),
      PlayerGridSection(id: '1', x: 3, y: 1, w: 4, cells: {'page1_button4': (row: 0, col: 0)}),
    ]);
    const phone = PlayerGrid(1, [
      PlayerGridSection(id: '1', w: 1, tray: ['page1_button4']),
    ]);
    final data = const PlayerLayout(desktop: desktop, phone: phone).toJson();
    final roundTrip = PlayerLayout.fromJson(data);
    expect(roundTrip.toJson(), data);
    expect(const PlayerLayout().toJson(), isNot(contains('version')));
  });
}
