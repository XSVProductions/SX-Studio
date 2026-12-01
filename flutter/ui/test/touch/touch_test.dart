import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/rig/hover.dart';
import 'package:sx_studio/theme.dart';
import 'package:sx_studio/widgets/sx_widgets.dart';

Widget _app(Widget child, {bool touch = false}) => MaterialApp(
  theme: sxTheme(touch: touch),
  home: Scaffold(body: Center(child: child)),
);

void main() {
  testWidgets('a finger held on a tip shows it, then it goes', (tester) async {
    await tester.pumpWidget(
      _app(
        const HoverTip(
          message: 'Pan and tilt',
          child: SizedBox(width: 80, height: 40, child: Text('Head 1')),
        ),
      ),
    );
    final g = await tester.startGesture(tester.getCenter(find.text('Head 1')), kind: PointerDeviceKind.touch);
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.text('Pan and tilt'), findsNothing, reason: 'not yet');
    await tester.pump(const Duration(milliseconds: 300));
    expect(find.text('Pan and tilt'), findsOneWidget);
    await g.up();
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Pan and tilt'), findsOneWidget, reason: 'stays a moment after the finger lifts');
    await tester.pump(const Duration(seconds: 2));
    expect(find.text('Pan and tilt'), findsNothing);
  });

  testWidgets('a quick tap or a scroll shows no tip', (tester) async {
    await tester.pumpWidget(
      _app(
        const HoverTip(
          message: 'Pan and tilt',
          child: SizedBox(width: 80, height: 40, child: Text('Head 1')),
        ),
      ),
    );
    final at = tester.getCenter(find.text('Head 1'));
    await tester.tapAt(at, kind: PointerDeviceKind.touch);
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('Pan and tilt'), findsNothing);
    final g = await tester.startGesture(at, kind: PointerDeviceKind.touch);
    await g.moveBy(const Offset(0, 40));
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('Pan and tilt'), findsNothing);
    await g.up();
  });

  testWidgets('on a laptop touch mode makes the small buttons roomier', (tester) async {
    Future<double> height({required bool touch}) async {
      await tester.pumpWidget(_app(MiniButton('Release all', onPressed: () {}), touch: touch));
      await tester.pumpAndSettle();
      return tester.getSize(find.byType(MiniButton)).height;
    }

    final mouse = await height(touch: false), finger = await height(touch: true);
    expect(finger, greaterThan(mouse));
    expect(finger, greaterThanOrEqualTo(28));
  }, variant: TargetPlatformVariant.only(TargetPlatform.windows));
}
