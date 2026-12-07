import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/settings/compare_card.dart';
import 'package:sx_studio/theme.dart';

const _buttons = [
  CompareButton(title: 'RED', page: 'COLORS', kind: 'scene'),
  CompareButton(title: 'CHASE', page: 'MOVES', kind: 'movement'),
  CompareButton(title: 'BEAT BLUE', page: 'BEAT', kind: 'beat'),
  CompareButton(title: 'BROKEN', page: 'MOVES'),
];

/// A fake engine for the card: [info] answers `/api/compare`, and every POST
/// is kept. Start, stop and the Art-Net setup answer like the engine does.
class _Engine {
  _Engine(this.info);

  CompareInfo info;
  var sxOpen = false;
  final posts = <({String path, Json body})>[];

  late final client = SxClient(
    Uri.parse('http://engine'),
    token: 't',
    client: MockClient((r) async {
      final path = r.url.path;
      if (r.method == 'POST') posts.add((path: path, body: (jsonDecode(r.body) as Map).cast<String, Object?>()));
      final Json j = switch (path) {
        '/api/sx' => {
          'ok': true,
          'open': sxOpen,
          'q': {'items': <Object>[], 'reopen': true},
        },
        '/api/compare' => info.toJson(),
        '/api/compare/artnet/preview' => {
          'ok': true,
          'revision': 'reviewed',
          'files': [
            {
              'path': 'LightingController/param.ini',
              'changed': true,
              'before': ['ARTNETENABLE = no'],
              'after': ['ARTNETENABLE = yes'],
            },
            {
              'path': 'Show/fixtures.ini',
              'changed': true,
              'before': ['address = 1'],
              'after': ['address = 1', 'artnet_ip = 127.0.0.1'],
            },
          ],
        },
        '/api/compare/artnet' => {...info.toJson(), 'out': '  ShowXpress set to send Art-Net:\n  Fixtures: 4 sent to this computer over Art-Net'},
        '/api/compare/start' || '/api/compare/stop' => info.toJson(),
        _ => {'ok': false, 'error': 'Not found'},
      };
      return http.Response(jsonEncode(j), 200, headers: {'content-type': 'application/json'});
    }),
  );
}

Future<AppState> _pump(WidgetTester tester, _Engine e, {double width = 1300}) async {
  tester.view.physicalSize = Size(width, 2400);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final app = AppState(e.client, tab: 'lab');
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: const Scaffold(body: SingleChildScrollView(child: CompareCard())),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return app;
}

Future<void> _end(WidgetTester tester, AppState app) async {
  await tester.pumpWidget(const SizedBox());
  app.dispose();
}

Future<void> _tap(WidgetTester tester, Finder f) async {
  await tester.ensureVisible(f);
  await tester.tap(f);
  await tester.pumpAndSettle();
}

bool _enabled(WidgetTester tester, String text) => tester.widget<FilledButton>(find.widgetWithText(FilledButton, text)).enabled;

void main() {
  testWidgets('before Art-Net is set up, Start waits and Set up ShowXpress asks the engine to do it', (tester) async {
    final e = _Engine(const CompareInfo(buttons: _buttons));
    final app = await _pump(tester, e);
    expect(_enabled(tester, 'Start'), isFalse);
    expect(find.textContaining("ShowXpress doesn't send Art-Net yet"), findsOneWidget);
    expect(find.text('Put ShowXpress back'), findsNothing);
    await _tap(tester, find.text('Set up ShowXpress'));
    expect(e.posts, isEmpty);
    expect(find.text('LightingController/param.ini'), findsOneWidget);
    expect(find.text('Show/fixtures.ini'), findsOneWidget);
    await _tap(tester, find.text('Write these files'));
    expect(e.posts.single.path, '/api/compare/artnet');
    expect(e.posts.single.body, {'on': true, 'revision': 'reviewed'});
    await _end(tester, app);
  });

  testWidgets('Start compares the scenes and movements, for the seconds picked', (tester) async {
    final e = _Engine(const CompareInfo(buttons: _buttons, sxOpen: true, artNetOn: true, artNetChanged: true));
    final app = await _pump(tester, e, width: 390);
    expect(find.text('Put ShowXpress back'), findsOneWidget);
    expect(find.textContaining('2 buttons'), findsOneWidget);
    await _tap(tester, find.text('30 s'));
    await _tap(tester, find.text('Start'));
    expect(e.posts.single.path, '/api/compare/start');
    expect(e.posts.single.body, {
      'titles': ['RED', 'CHASE'],
      'secs': 30,
    });

    // Everything adds the beat buttons, never one the SX Player can't play
    e.posts.clear();
    await _tap(tester, find.text('Everything'));
    await _tap(tester, find.text('Start'));
    expect(e.posts.single.body['titles'], ['RED', 'CHASE', 'BEAT BLUE']);
    await _end(tester, app);
  });

  testWidgets('with ShowXpress closed, Start is ready: SX Studio opens ShowXpress itself', (tester) async {
    final e = _Engine(const CompareInfo(buttons: _buttons, artNetOn: true));
    final app = await _pump(tester, e);
    expect(_enabled(tester, 'Start'), isTrue);
    expect(find.textContaining('SX Studio listens for Art-Net first, then opens ShowXpress itself'), findsOneWidget);
    await _end(tester, app);
  });

  testWidgets('while ShowXpress opens, the card says so and what to click', (tester) async {
    final e = _Engine(
      const CompareInfo(
        buttons: _buttons,
        artNetOn: true,
        running: true,
        total: 2,
        stage: 'Opening ShowXpress. If it shows an ArtNet listen error, click OK there.',
      ),
    );
    final app = await _pump(tester, e, width: 390);
    expect(find.text('Opening ShowXpress. If it shows an ArtNet listen error, click OK there.'), findsOneWidget);
    await _end(tester, app);
  });

  testWidgets('the last results show what differed, and can compare only those again', (tester) async {
    final e = _Engine(
      const CompareInfo(
        buttons: _buttons,
        sxOpen: true,
        artNetOn: true,
        when: '2026-11-29 14:02',
        results: [
          CompareResult(title: 'RED', verdict: 'MATCH'),
          CompareResult(title: 'CHASE', verdict: 'DIFFERENT', channels: 3, report: 'CHASE  DIFFERENT\n  @1 ch 5 pan'),
          CompareResult(title: 'BEAT BLUE', verdict: 'NOT COMPARED', note: 'ShowXpress sent nothing.'),
        ],
      ),
    );
    final app = await _pump(tester, e, width: 390);
    expect(find.textContaining('1 the same, 1 different, 1 not compared'), findsOneWidget);
    expect(find.text('3 channels differ'), findsOneWidget);
    expect(find.text('ShowXpress sent nothing.'), findsOneWidget);

    await _tap(tester, find.text('CHASE').last);
    expect(find.textContaining('@1 ch 5 pan'), findsOneWidget);
    await _tap(tester, find.text('OK'));

    await _tap(tester, find.text('Different last time'));
    await _tap(tester, find.text('Start'));
    expect(e.posts.single.body['titles'], ['CHASE', 'BEAT BLUE']);
    await _end(tester, app);
  });

  testWidgets('while it runs it says which button, and Stop stops it', (tester) async {
    final e = _Engine(const CompareInfo(buttons: _buttons, sxOpen: true, artNetOn: true, running: true, now: 'CHASE', done: 1, total: 2));
    final app = await _pump(tester, e, width: 390);
    expect(find.text('Recording CHASE'), findsOneWidget);
    expect(find.textContaining('2 of 2'), findsOneWidget);
    expect(find.text('Start'), findsNothing);
    await _tap(tester, find.text('Stop'));
    expect(e.posts.single.path, '/api/compare/stop');
    await _end(tester, app);
  });

  testWidgets('Picked compares only the ticked buttons', (tester) async {
    final e = _Engine(const CompareInfo(buttons: _buttons, sxOpen: true, artNetOn: true));
    final app = await _pump(tester, e);
    await _tap(tester, find.text('Picked'));
    await _tap(tester, find.text('BEAT BLUE'));
    await _tap(tester, find.text('Pick 1'));
    expect(find.textContaining('1 button,'), findsOneWidget);
    await _tap(tester, find.text('Start'));
    expect(e.posts.single.body['titles'], ['BEAT BLUE']);
    await _end(tester, app);
  });
}
