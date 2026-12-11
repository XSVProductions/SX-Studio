import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_studio/screens/cues/cues_screen.dart';
import 'package:sx_studio/screens/cues/hotkeys.dart';
import 'package:sx_studio/theme.dart';

const _list = CueList(
  id: 'c1',
  name: 'Entrance',
  cues: [
    Cue(name: 'Doors', looks: ['RED'], fade: 2),
    Cue(name: 'Couple in', looks: ['BLUE', 'WASH'], fade: 3, wait: 10),
  ],
);

const _pages = [
  CuePage(name: 'COLOURS', titles: ['RED', 'BLUE']),
  CuePage(name: 'WASH', titles: ['WASH']),
];

/// A fake engine for the Cues tab: keeps what was saved and pressed.
class _Engine {
  _Engine({this.playing = true, this.keys = const []});

  bool playing;
  List<CueList> lists = const [_list];
  List<Hotkey> keys;
  CueNow? now;
  Completer<void>? goResponse;
  int revision = 1;
  final calls = <(String, Json)>[];

  Json info() => CuesInfo(lists: lists, keys: keys, now: now, playing: playing, pages: _pages, on: const ['RED'], revision: '$revision').toJson();

  late final client = SxClient(
    Uri.parse('http://engine'),
    token: 't',
    client: MockClient((req) async {
      final path = req.url.path;
      if (req.method == 'POST') {
        final b = jsonDecode(req.body) as Json;
        calls.add((path, b));
        if (path == '/api/cues/save') {
          if (b['baseRevision'] != '$revision') {
            return http.Response(
              jsonEncode({
                'ok': false,
                'code': 'edit_conflict',
                'error': 'Changed on another device',
                'updatedBy': 'Computer',
                'serverRevision': '$revision',
                'serverState': info(),
              }),
              409,
            );
          }
          revision++;
          lists = b.list('lists', CueList.fromJson);
          keys = b.list('keys', Hotkey.fromJson);
        }
        if (path == '/api/cues/go') {
          await goResponse?.future;
          now = CueNow(list: '${b['list']}', n: (b['n'] as int?) ?? ((now?.n ?? -1) + 1), fade: 0.5);
        }
      }
      return http.Response(jsonEncode(info()), 200);
    }),
  );
}

Future<AppState> _open(WidgetTester tester, _Engine e, Size size) async {
  final app = AppState(e.client, tab: 'cues');
  await tester.binding.setSurfaceSize(size);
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
  testWidgets('Make hotkeys opens the editor from the empty phone card', (tester) async {
    final app = await _open(tester, _Engine()..lists = const [], const Size(390, 844));
    await tester.ensureVisible(find.text('Make hotkeys'));
    await tester.tap(find.text('Make hotkeys'));
    await tester.pumpAndSettle();
    expect(find.text('Add hotkey'), findsOneWidget);
    expect(find.text('Make hotkeys'), findsNothing);
    expect(tester.takeException(), isNull);
    await _close(tester, app);
  });

  testWidgets('GO sends once while it is waiting for the engine', (tester) async {
    final engine = _Engine()..goResponse = Completer<void>();
    final app = await _open(tester, engine, const Size(390, 1900));
    final go = find.ancestor(of: find.text('GO'), matching: find.byType(FilledButton));
    final send = tester.widget<FilledButton>(go).onPressed!;
    send();
    send();
    await tester.pump();
    expect(tester.widget<FilledButton>(go).onPressed, isNull);
    expect(engine.calls.single.$1, '/api/cues/go');
    expect(engine.calls.single.$2, {'list': 'c1', 'n': 0});
    expect(find.textContaining('Sending cue'), findsOneWidget);
    engine.goResponse!.complete();
    await tester.pumpAndSettle();
    expect(find.text('1 of 2   Doors'), findsOneWidget);
    expect(tester.widget<FilledButton>(go).onPressed, isNotNull);
    await _close(tester, app);
  });

  testWidgets('GO plays the first cue, then the screen shows where the list is', (tester) async {
    final e = _Engine();
    final app = await _open(tester, e, const Size(1300, 2000));
    expect(find.text('Entrance'), findsOneWidget);
    expect(find.text('Ready'), findsOneWidget);
    expect(find.textContaining('GO plays: Doors'), findsOneWidget);
    await tester.tap(find.text('GO'));
    await tester.pumpAndSettle();
    expect(e.calls.single.$1, '/api/cues/go');
    expect(find.text('1 of 2   Doors'), findsOneWidget);
    expect(find.textContaining('Fading in, 50%'), findsOneWidget);
    expect(find.textContaining('GO plays: Couple in'), findsOneWidget);

    // jump straight to a cue
    await tester.tap(find.text('Go to'));
    await tester.pumpAndSettle();
    expect(e.calls.last.$2, {'list': 'c1', 'n': 1});
    await _close(tester, app);
  });

  testWidgets('without the player GO is off and the line says why', (tester) async {
    final e = _Engine(playing: false);
    final app = await _open(tester, e, const Size(390, 2400));
    expect(find.textContaining('Cues play on the SX Player only.'), findsOneWidget);
    final go = tester.widget<FilledButton>(find.ancestor(of: find.text('GO'), matching: find.byType(FilledButton)));
    expect(go.onPressed, isNull);
    expect(tester.takeException(), isNull);
    await _close(tester, app);
  });

  testWidgets('editing: add a cue from what is playing, a hotkey, and save', (tester) async {
    final e = _Engine();
    final app = await _open(tester, e, const Size(1300, 3000));
    await tester.tap(find.text('Edit'));
    await tester.pumpAndSettle();
    expect(app.dirtyTabs, isEmpty);
    await tester.tap(find.text('Add cue from what is playing'));
    await tester.pumpAndSettle();
    expect(app.dirtyTabs, {'cues'});
    await tester.tap(find.text('Add hotkey'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    final saved = e.calls.single;
    expect(saved.$1, '/api/cues/save');
    expect(e.lists.single.cues.last.looks, ['RED']);
    expect(e.lists.single.cues.last.name, 'Cue 3');
    expect(e.keys.single.key, 'a');
    expect(e.keys.single.looks, ['RED']);
    expect(app.dirtyTabs, isEmpty);
    // the pad is there after saving
    expect(find.text('A'), findsOneWidget);
    await _close(tester, app);
  });

  testWidgets('phone keeps a cue draft after the computer saves, and can load the latest', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(390, 844);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final e = _Engine();
    final app = await _open(tester, e, const Size(390, 844));
    await tester.tap(find.text('Edit'));
    await tester.pumpAndSettle();
    final name = find.byType(TextFormField).first;
    await tester.enterText(name, 'Phone draft');
    await tester.pumpAndSettle();
    e.lists = [_list.copyWith(name: 'Computer saved')];
    e.revision = 2;
    await tester.pump(const Duration(seconds: 1));
    await tester.pumpAndSettle();
    expect(find.text('Changed on another device'), findsOneWidget);
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    expect(find.byType(BottomSheet), findsOneWidget);
    expect(find.text('Your draft: Phone draft'), findsOneWidget);
    expect(find.text('Saved elsewhere: Computer saved'), findsOneWidget);
    await tester.tap(find.text('Stay in draft'));
    await tester.pumpAndSettle();
    expect(find.text('Phone draft'), findsWidgets);
    expect(e.calls.single.$2['baseRevision'], '1');
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Reload latest'));
    await tester.pumpAndSettle();
    expect(find.text('Computer saved'), findsWidgets);
    expect(app.dirtyTabs, isEmpty);
    await _close(tester, app);
  });

  testWidgets('a hotkey pad and its key press the hotkey', (tester) async {
    final e = _Engine(
      keys: const [
        Hotkey(key: 'r', looks: ['RED', 'BLUE'], name: 'Red and blue'),
        Hotkey(key: 'space', does: 'go', list: 'c1'),
      ],
    );
    final app = await _open(tester, e, const Size(1300, 2000));
    expect(find.text('Red and blue'), findsOneWidget);
    expect(find.text('GO Entrance'), findsOneWidget);
    await tester.tap(find.text('Red and blue'));
    await tester.pumpAndSettle();
    expect((e.calls.last.$1, e.calls.last.$2['key']), ('/api/cues/key', 'r'));
    await tester.sendKeyEvent(LogicalKeyboardKey.space);
    await tester.pumpAndSettle();
    expect((e.calls.last.$1, e.calls.last.$2['key']), ('/api/cues/key', 'space'));
    await tester.sendKeyEvent(LogicalKeyboardKey.keyQ);
    await tester.pumpAndSettle();
    expect(e.calls.length, 2, reason: 'Q is no hotkey');
    await _close(tester, app);
  });

  testWidgets('on the player the hotkeys hide and stay hidden, keys still work', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final e = _Engine(
      keys: const [
        Hotkey(key: 'r', looks: ['RED'], name: 'Red pad'),
      ],
    );
    final app = AppState(e.client, tab: 'lab');
    Future<void> show() async {
      await tester.pumpWidget(
        AppScope(
          state: app,
          child: MaterialApp(
            theme: sxTheme(),
            home: Scaffold(
              body: HotkeysCard(key: UniqueKey(), tab: 'lab'),
            ),
          ),
        ),
      );
      await tester.pumpAndSettle();
    }

    await show();
    expect(find.text('Red pad'), findsOneWidget);
    await tester.tap(find.text('Hide'));
    await tester.pumpAndSettle();
    expect(find.text('Red pad'), findsNothing);
    expect(find.text('Show'), findsOneWidget);
    await tester.sendKeyEvent(LogicalKeyboardKey.keyR);
    await tester.pumpAndSettle();
    expect((e.calls.last.$1, e.calls.last.$2['key']), ('/api/cues/key', 'r'), reason: 'the key still works while hidden');

    await tester.pumpWidget(const SizedBox());
    await show();
    expect(find.text('Red pad'), findsNothing, reason: 'hidden is remembered');
    await tester.tap(find.text('Show'));
    await tester.pumpAndSettle();
    expect(find.text('Red pad'), findsOneWidget);
    await _close(tester, app);
  });
}
