import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/cues/cues_screen.dart';
import 'package:sx_studio/screens/cues/hotkeys.dart';
import 'package:sx_studio/theme.dart';

/// A fake engine for Run the night, with the Cues tab's calls next to it.
class _Engine {
  List<NightStep> steps = [
    for (final (i, n) in ['Cocktail', 'Speeches', 'Dancing'].indexed) NightStep(id: 'n${i + 1}', name: n),
  ];
  List<String> kiosk = [];
  bool kioskNext = true;
  bool playing = true;
  int at = -1, revision = 1;
  List<Hotkey> keys = const [];
  final calls = <(String, Json)>[];

  Json night() => NightInfo(steps: steps, at: at, kiosk: kiosk, kioskNext: kioskNext, revision: '$revision', playing: playing).toJson();
  Json cues() => CuesInfo(
    keys: keys,
    playing: true,
    pages: const [
      CuePage(name: 'P', titles: ['RED']),
    ],
    on: const ['RED'],
    revision: 'c',
  ).toJson();

  late final client = SxClient(
    Uri.parse('http://engine'),
    token: 't',
    client: MockClient((req) async {
      final path = req.url.path;
      final b = req.method == 'POST' ? jsonDecode(req.body) as Json : const <String, Object?>{};
      if (req.method == 'POST') calls.add((path, b));
      switch (path) {
        case '/api/night/next':
          at++;
        case '/api/night/go':
          at = b['i'] as int;
        case '/api/night/save':
          if (b['baseRevision'] != '$revision') return http.Response(jsonEncode({'ok': false, 'code': 'edit_conflict', 'error': 'Changed'}), 409);
          revision++;
          steps = b.list('steps', NightStep.fromJson);
          kiosk = b.strList('kiosk');
          kioskNext = b.boolean('kioskNext');
        case '/api/night/capture':
          return http.Response(
            jsonEncode({
              'step': const NightStep(
                id: 'n9',
                name: 'Captured 21:05',
                action: Hotkey(key: '', looks: ['RED'], only: true),
              ).toJson(),
            }),
            200,
          );
        case '/api/kiosk/link':
          return http.Response(jsonEncode(const KioskLink(urls: ['http://laptop.local:47322/kiosk?k=abc'], phoneOn: false).toJson()), 200);
        case '/api/cues' || '/api/cues/save':
          if (path == '/api/cues/save') keys = b.list('keys', Hotkey.fromJson);
          return http.Response(jsonEncode(cues()), 200);
      }
      return http.Response(jsonEncode(night()), 200);
    }),
  );
}

Future<AppState> _open(WidgetTester tester, _Engine e) async {
  final app = AppState(e.client, tab: 'cues');
  await tester.binding.setSurfaceSize(const Size(1300, 3000));
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: Scaffold(body: Builder(builder: CuesScreen.new)),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return app;
}

Future<void> _close(WidgetTester tester, AppState app) async {
  await tester.pumpWidget(const SizedBox());
  app.dispose();
}

void main() {
  testWidgets('a stopped player leaves Next disabled and the moment unstarted', (tester) async {
    final engine = _Engine()..playing = false;
    final app = await _open(tester, engine);
    final next = find.ancestor(of: find.text('Next: Cocktail'), matching: find.bySubtype<FilledButton>());
    expect(tester.widget<FilledButton>(next).onPressed, isNull);
    expect(find.text('Start SX Player to run event moments.'), findsOneWidget);
    expect(find.textContaining('Now:'), findsNothing);
    expect(engine.calls, isEmpty);
    await _close(tester, app);
  });

  testWidgets('the rail shows the moments, and Next moves the night on', (tester) async {
    final e = _Engine();
    final app = await _open(tester, e);
    expect(find.text('Not started. Next starts the first moment.'), findsOneWidget);
    await tester.tap(find.text('Next: Cocktail'));
    await tester.pumpAndSettle();
    expect(e.calls.last.$1, '/api/night/next');
    expect(find.text('Now: Cocktail'), findsOneWidget);
    expect(find.text('Next: Speeches'), findsOneWidget);
    await tester.tap(find.text('Dancing (marker)'));
    await tester.pumpAndSettle();
    expect(e.calls.last.$2, {'i': 2});
    expect(find.text('Last moment'), findsOneWidget);
    await _close(tester, app);
  });

  testWidgets('Edit moments renames one, puts it on the kiosk, and saves', (tester) async {
    final e = _Engine();
    final app = await _open(tester, e);
    await tester.tap(find.text('Edit moments'));
    await tester.pumpAndSettle();
    await tester.enterText(find.widgetWithText(TextFormField, 'Speeches'), 'Toasts');
    await tester.tap(find.text('On the kiosk').at(1));
    await tester.pumpAndSettle();
    final list = find.descendant(of: find.byType(AlertDialog), matching: find.byType(Scrollable)).first;
    await tester.scrollUntilVisible(find.text('http://laptop.local:47322/kiosk?k=abc'), 300, scrollable: list);
    expect(find.text('Turn on phone access in Settings for the kiosk link to work.'), findsOneWidget);
    expect(find.textContaining('1 of 4 picked'), findsOneWidget);
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    expect(e.calls.last.$1, '/api/night/save');
    expect(e.steps[1].name, 'Toasts');
    expect(e.kiosk, ['n2']);
    expect(find.text('Toasts (marker)'), findsOneWidget, reason: 'the rail shows the saved night');
    await _close(tester, app);
  });

  testWidgets('Capture this moment shows it first, then adds it after the current one', (tester) async {
    final e = _Engine()..at = 0;
    final app = await _open(tester, e);
    await tester.tap(find.text('Capture this moment'));
    await tester.pumpAndSettle();
    expect(find.text('Buttons: RED'), findsOneWidget);
    expect(find.text('It goes after Cocktail.'), findsOneWidget);
    expect(e.calls.where((c) => c.$1 == '/api/night/save'), isEmpty, reason: 'nothing saved before Add');
    await tester.enterText(find.widgetWithText(TextFormField, 'Captured 21:05'), 'First Dance');
    await tester.tap(find.text('Add to the night'));
    await tester.pumpAndSettle();
    expect(e.steps.map((s) => s.name), ['Cocktail', 'First Dance', 'Speeches', 'Dancing']);
    expect(e.steps[1].action.looks, ['RED']);
    await _close(tester, app);
  });

  testWidgets('a hotkey learns a foot pedal from its key press', (tester) async {
    final e = _Engine()..keys = const [Hotkey(key: 'a', does: 'nightNext')];
    final app = await _open(tester, e);
    await tester.tap(find.text('Edit'));
    await tester.pumpAndSettle();
    await tester.tap(find.byTooltip('Press your pedal or key to set it'));
    await tester.pumpAndSettle();
    expect(find.text('Press your pedal'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.pageDown);
    await tester.pumpAndSettle();
    expect(find.text('Press your pedal'), findsNothing);
    expect(find.text('Page Down'), findsWidgets);
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    expect(e.keys.single.key, 'pagedown');
    expect(e.keys.single.does, 'nightNext');
    await _close(tester, app);
  });

  test('pedal keys read as hotkeys', () {
    expect(hotkeyKeys, containsAll(['pagedown', 'pageup', 'left', 'right', 'up', 'down', 'enter']));
    for (final k in hotkeyKeys) {
      expect(hotkeyRx.hasMatch(k), isTrue, reason: k);
    }
    expect(hotkeyLabel(const Hotkey(key: 'pagedown', does: 'nightNext'), const []), 'Next Moment');
  });
}
