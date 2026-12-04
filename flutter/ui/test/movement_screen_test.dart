import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/look/movement_screen.dart';
import 'package:sx_studio/theme.dart';

void main() {
  testWidgets('phone reviews a generated scene before queuing any write', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(390, 844);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final writes = <Json>[];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        final payload = switch (req.url.path) {
          '/api/looks/movement' => {
            'ok': true,
            'groups': [
              const MovementGroup('movers', 'Moving heads', [false, true], [true, false]).toJson(),
            ],
          },
          '/api/looks/movement/review' => const MovementReview(
            file: 'scenes/First dance.scex',
            text: '<Scene/>',
            review: 'reviewed',
            heads: 2,
            steps: 32,
          ).toJson(),
          '/api/looks/movement/save' => () {
            writes.add(jsonDecode(req.body) as Json);
            return {'ok': true, 'queued': true};
          }(),
          '/api/sx' => {'ok': true, 'open': true},
          _ => throw StateError('Unexpected request ${req.url}'),
        };
        return http.Response(jsonEncode(payload), 200);
      }),
    );
    final app = AppState(client, tab: 'look');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(touch: true),
          home: Scaffold(
            body: TickerMode(enabled: false, child: MovementScreen(onBack: () {})),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), 'First dance');
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save as ShowXpress scene'));
    await tester.pumpAndSettle();
    expect(find.text('Review new ShowXpress scene'), findsOneWidget);
    expect(find.text('scenes/First dance.scex'), findsOneWidget);
    expect(writes, isEmpty);
    await tester.tap(find.text('Confirm save'));
    await tester.pumpAndSettle();
    expect(writes.single['review'], 'reviewed');
    expect(writes.single['queue'], isTrue);
    expect(find.text('Scene queued until ShowXpress closes'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
