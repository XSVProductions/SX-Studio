import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/speed/speed_screen.dart';

import 'rig/harness.dart';

void main() {
  testWidgets('the phone bulk menu counts filtered buttons and keeps edited rows visible', (tester) async {
    final engine = FakeEngine({
      '/api/speed': {
        'ok': true,
        'faders': [
          {'k': 0, 'caption': 'Slow', 'type': '1'},
          {'k': 1, 'caption': 'Fast', 'type': '1'},
        ],
        'buttons': [
          {'sec': 'page1_button1', 'page': 1, 'pageName': 'Dance floor', 'title': 'Wash', 'fader': 0, 'steps': 2},
          {'sec': 'page1_button2', 'page': 1, 'pageName': 'Dance floor', 'title': 'Sweeps', 'fader': 1, 'steps': 3},
        ],
      },
    });
    final app = await pumpScreen(tester, engine, 'speed', SpeedScreen.new);
    tester.view.physicalSize = const Size(390, 844);
    await tester.pumpAndSettle();
    await tap(tester, find.text('Slow (1)'));
    expect(find.text('Sweeps'), findsNothing);
    await tap(tester, find.text('Set fader for 1 shown'));
    await tap(tester, find.text('Fast'));
    expect(find.text('Wash'), findsOneWidget);
    expect(find.text('Unsaved: Fast. 2 steps'), findsOneWidget);
    expect(app.dirtyTabs, {'speed'});
    expect(tester.takeException(), isNull);
    await finish(tester, app);
  });
}
