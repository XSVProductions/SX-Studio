import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/home/home_screen.dart';
import 'package:sx_studio/theme.dart';

Future<void> _pumpHome(WidgetTester tester, WorkspaceInfo ws, {double width = 1200, bool light = false}) async {
  Sx.use(light: light);
  addTearDown(() => Sx.use(light: false));
  tester.view.physicalSize = Size(width, 1400);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final client = SxClient(
    Uri.parse('http://laptop'),
    token: 't',
    client: MockClient((r) async {
      final Object body = switch (r.url.path) {
        '/api/sx' => {
          'ok': true,
          'open': false,
          'q': {'items': <Object>[], 'reopen': true},
          'workspace': ws.toJson(),
        },
        '/api/settings' => {'ok': true, 'settings': const SxSettings().toJson(), 'ver': '2.0.32', 'phone': false},
        '/api/update' => const UpdateInfo(ok: true, current: '2.0.32', latest: '2.0.32', newer: false).toJson(),
        _ => {'ok': false, 'error': 'unused'},
      };
      return http.Response(jsonEncode(body), 200, headers: {'content-type': 'application/json'});
    }),
  );
  final app = AppState(client, tab: 'home');
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: const Scaffold(body: HomeScreen(phone: false)),
      ),
    ),
  );
  await tester.pumpAndSettle();
  addTearDown(() async {
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}

void main() {
  test('a phone orders the tiles inside each section as the old phone page did', () {
    expect(homeTileOrder(phone: false).last.take(5), ['rig', 'skip', 'apc', 'apc40', 'speed']);
    expect(homeTileOrder(phone: true), [
      ['rt', 'aim', 'color', 'pre'],
      ['lab', 'auto'],
      ['scene', 'move', 'look', 'rig', 'skip', 'apc', 'apc40', 'speed', 'health', 'settings'],
    ]);
  });

  testWidgets('Home banner reflects ShowXpress mode and open show name', (tester) async {
    await _pumpHome(tester, const WorkspaceInfo(mode: WorkspaceMode.showXpress, revision: 'r1', name: 'Awaaz Lightshow', path: 'C:/Shows/Awaaz Lightshow'));
    expect(find.text('ShowXpress'), findsOneWidget);
    expect(find.text('Awaaz Lightshow'), findsOneWidget);
    expect(find.text('LIGHTING CONTROL FOR SHOWXPRESS'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Home banner reflects SX Studio mode and open .sxshow name at desktop and phone width', (tester) async {
    await _pumpHome(
      tester,
      const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'r2', name: 'Wedding', path: 'C:/Projects/Wedding.sxshow'),
      width: 390,
      light: true,
    );
    expect(find.text('SX Studio'), findsOneWidget);
    expect(find.text('Wedding.sxshow'), findsOneWidget);
    expect(find.text('STANDALONE LIGHTING CONTROL'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });
}
