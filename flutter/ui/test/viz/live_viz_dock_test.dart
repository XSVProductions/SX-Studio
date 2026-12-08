import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/viz/live_viz_dock.dart';
import 'package:sx_studio/screens/viz/viz_host.dart';

import '../lab/lab_fixture.dart';

void main() {
  setUp(() => SharedPreferences.setMockInitialValues({}));

  final dock = find.byType(LiveVizDock);
  final board = find.text('COLORS');
  final toggle = find.text('Show 3D');

  testWidgets('starts off and remembers both the on and off settings', (tester) async {
    var harness = await pumpLab(tester, Script());
    expect(dock, findsNothing);
    await tester.tap(toggle);
    await tester.pump();
    expect(dock, findsOneWidget);
    await harness.end();

    harness = await pumpLab(tester, Script());
    expect(dock, findsOneWidget);
    await tester.tap(toggle);
    await tester.pump();
    expect(dock, findsNothing);
    await harness.end();

    harness = await pumpLab(tester, Script());
    expect(dock, findsNothing);
    await harness.end();
  });

  testWidgets('docks beside the board on a wide Live tab with the selected venue and rig', (tester) async {
    final harness = await pumpLab(tester, Script());
    harness.app.setVizScene(venueId: 'hall', rigId: 'main');
    await tester.tap(toggle);
    await tester.pump();
    expect(tester.getTopLeft(dock).dy, closeTo(tester.getTopLeft(board).dy, 32));
    expect(tester.getTopLeft(dock).dx, greaterThan(tester.getTopRight(board).dx));
    final view = tester.widget<LiveVizDock>(dock);
    expect(view.venueId, 'hall');
    expect(view.rigId, 'main');
    final host = tester.widget<VizHostView>(find.descendant(of: dock, matching: find.byType(VizHostView)));
    expect(host.url.path, '/viz/index.html');
    expect(host.url.queryParameters, {'host': 'dock', 'tier': 'auto'});
    expect(tester.takeException(), isNull);
    await harness.end();
  });

  testWidgets('docks below the board at phone width and unmounts when the 3D tab or window is active', (tester) async {
    final harness = await pumpLab(tester, Script()..phone = true, width: 390);
    await tester.tap(toggle);
    await tester.pump();
    expect(tester.getTopLeft(dock).dx, closeTo(tester.getTopLeft(board).dx, 48));
    expect(tester.getTopLeft(dock).dy, greaterThan(tester.getBottomLeft(find.text('RIG ID')).dy));
    expect(tester.takeException(), isNull);

    harness.app.go('viz');
    await tester.pump();
    expect(dock, findsNothing);
    harness.app.go('lab');
    await tester.pump();
    expect(dock, findsOneWidget);

    harness.app.setVizPoppedOut(true);
    await tester.pump();
    expect(dock, findsNothing);
    harness.app.setVizPoppedOut(false);
    await tester.pump();
    expect(dock, findsOneWidget);
    await harness.end();
  });

  testWidgets('a grid places the dock in its section and exposes pause and quality', (tester) async {
    const layout = PlayerLayout(
      desktop: PlayerGrid(12, [
        PlayerGridSection(id: '1', w: 8, h: 4, cells: {'page1_button1': (row: 0, col: 0)}),
        PlayerGridSection(id: 'widget_3d', x: 8, w: 4, h: 6),
      ]),
    );
    final harness = await pumpLab(tester, Script()..layout = layout.toJson());
    await tester.tap(toggle);
    await tester.pumpAndSettle();
    expect(tester.getTopLeft(dock).dy, closeTo(tester.getTopLeft(board).dy, 24));
    expect(tester.getTopLeft(dock).dx, greaterThan(tester.getTopRight(board).dx));
    expect(find.text('Quality Auto'), findsOneWidget);
    await tester.tap(find.descendant(of: dock, matching: find.text('Pause')));
    await tester.pumpAndSettle();
    expect(find.text('Resume'), findsOneWidget);
    expect(dock, findsOneWidget);
    harness.app.setVizPoppedOut(true);
    await tester.pumpAndSettle();
    expect(dock, findsNothing);
    await harness.end();
  });
}
