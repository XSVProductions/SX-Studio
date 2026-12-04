import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/drop/drop_card.dart';
import 'package:sx_studio/theme.dart';

void main() {
  testWidgets('the phone Drop strip arms, fires, and saves per-show settings', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(390, 844);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    var settings = const DropSettings(on: true);
    var state = const DropState();
    final posts = <String>[];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.method == 'POST') posts.add(req.url.path);
        switch (req.url.path) {
          case '/api/drop/arm':
            state = const DropState(armed: true);
          case '/api/drop/fire':
            state = const DropState(phase: 'drop', barsLeft: 8);
          case '/api/drop/save':
            final patch = (jsonDecode(req.body) as Json).obj('settings');
            settings = DropSettings.fromJson({...settings.toJson(), ...patch});
        }
        return http.Response(
          jsonEncode({
            'ok': true,
            'playing': true,
            'settings': settings.toJson(),
            'state': state.toJson(),
            'presets': [const Preset(id: 'white', name: 'White', builtIn: true).toJson()],
          }),
          200,
        );
      }),
    );
    final app = AppState(client, tab: 'lab');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(touch: true),
          home: const Scaffold(body: DropCard(compact: true)),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Arm Drop'));
    await tester.pumpAndSettle();
    expect(find.text('Waits for bar 1'), findsOneWidget);
    await tester.tap(find.text('Fire Drop Now'));
    await tester.pumpAndSettle();
    expect(find.text('Holds 8 bars'), findsOneWidget);
    await tester.tap(find.text('Drop settings'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Hold palette between drops'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save drop settings'));
    await tester.pumpAndSettle();
    expect(settings.hold, isFalse);
    expect(posts, ['/api/drop/arm', '/api/drop/fire', '/api/drop/save']);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
