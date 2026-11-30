import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/settings/update_card.dart';
import 'package:sx_studio/theme.dart';

/// Updating closes SX Studio, which stops the SX Player: the confirm says so.
void main() {
  Future<AppState> pump(WidgetTester tester, {required bool play}) async {
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((r) async {
        final Json j = switch (r.url.path) {
          '/api/sx' => {
            'ok': true,
            'open': false,
            'q': {'items': <Object>[], 'reopen': true},
            'play': play,
          },
          _ => {'ok': false, 'error': 'Not found'},
        };
        return http.Response(jsonEncode(j), 200, headers: {'content-type': 'application/json'});
      }),
    );
    final app = AppState(client, tab: 'settings');
    const u = UpdateInfo(ok: true, current: '2.0.9', latest: '2.1.0', newer: true);
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(
            body: Builder(
              builder: (context) => FilledButton(onPressed: () => startUpdate(context, u), child: const Text('Go')),
            ),
          ),
        ),
      ),
    );
    await tester.tap(find.text('Go'));
    await tester.pumpAndSettle();
    return app;
  }

  testWidgets('while the SX Player plays, Update warns the room goes dark', (tester) async {
    final app = await pump(tester, play: true);
    expect(find.text('Update to version 2.1.0?'), findsOneWidget);
    expect(find.textContaining('Updating closes SX Studio for a moment, which stops it, and the room goes dark'), findsOneWidget);
    expect(find.text('Update anyway'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('with nothing playing, Update asks as before', (tester) async {
    final app = await pump(tester, play: false);
    expect(find.text('Update'), findsOneWidget);
    expect(find.textContaining('room goes dark'), findsNothing);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
