import 'dart:convert';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/page_store.dart';
import 'package:sx_studio/screens/aim/aim_screen.dart';
import 'package:sx_studio/screens/aim/live_aim_screen.dart';
import 'package:sx_studio/theme.dart';

Map<String, Object?> _tile(String label, {String warn = '', bool is140 = true}) => {
  'label': label,
  'is140': is140,
  'op': 300,
  'ot': -100,
  'sized': true,
  'copyFrom': '',
  'kp': 110,
  'kt': 95,
  'zp': 2,
  'zt': -1,
  'warn': warn,
};

Map<String, Object?> _preview({String mode = 'Floor', String warn = '', Map<String, bool>? install, int lastW = 120}) => {
  'ok': true,
  'show': 'Test Show',
  'lastW': lastW,
  'lastD': 90,
  'sceneExists': true,
  'heads': [_tile('140 #1'), _tile('140 #2', warn: warn), _tile('251 #1', is140: false)],
  'mode': mode,
  'aimTitle': mode == 'Room' ? 'ROOM AIM (ADJUST)' : 'DF AIM (ADJUST)',
  'checkTitle': 'DF CHECK',
  'install': install,
  'targets': ['AROUND ROOM', 'ROOM CHECK'],
};

const _applyOut = '  CHANGED  STAR.gpj  12 values changed\n  -> 9 movement scenes checked\n';
const _aimTargets = ['Editor/Generator/projects/STAR.gpj', 'scenes/CENTER SPOT.scex'];

/// What the fake engine reports, changed by a test between polls.
class _Show {
  var sxOpen = false;
  var queueDone = '';
  var lastW = 120;
  var reads = 0;
}

/// The screen on a laptop-sized window, against a fake engine. Returns the
/// POSTs it makes, by path, and the app state to dispose at the end.
///
/// With [sxOpen] the fake ShowXpress is open with its remote on, and every
/// press is added to [presses].
Future<(Map<String, Map<String, Object?>>, AppState)> _mount(
  WidgetTester tester, {
  String warn = '',
  Map<String, bool>? install,
  bool sxOpen = false,
  List<List<Object?>>? presses,
  _Show? show,
}) async {
  final sh = show ?? (_Show()..sxOpen = sxOpen);
  SharedPreferences.setMockInitialValues({});
  tester.view
    ..physicalSize = const Size(1300, 2000)
    ..devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final posts = <String, Map<String, Object?>>{};
  final client = SxClient(
    Uri.parse('http://laptop'),
    token: 't',
    client: MockClient((req) async {
      final path = req.url.path;
      Object answer = {
        'ok': true,
        'open': sh.sxOpen,
        'q': {
          'items': <Object>[],
          'reopen': true,
          if (sh.queueDone.isNotEmpty) 'done': {'at': sh.queueDone},
        },
      };
      const titles = ['DF AIM (ADJUST)', 'DF CHECK 140', 'DF CHECK 251', 'ROOM AIM (ADJUST)', 'ROOM CHECK'];
      Map<String, Object?> remote(List<Object?> on) => {
        'ok': true,
        'ready': true,
        'open': true,
        'connected': true,
        'titles': titles,
        'pressed': [
          for (final t in on) {'title': t, 'page': 'SETUP'},
        ],
        'pressedNow': on,
      };
      if (path == '/api/remote') return http.Response(jsonEncode(remote(const [])), 200);
      if (path == '/api/remote/press') {
        final on = ((jsonDecode(req.body) as Map)['titles'] as List).cast<Object?>();
        presses?.add(on);
        return http.Response(jsonEncode(remote(on)), 200);
      }
      if (path == '/api/preview') {
        sh.reads++;
        answer = _preview(mode: req.url.queryParameters['mode'] == 'room' ? 'Room' : 'Floor', warn: warn, install: install, lastW: sh.lastW);
      }
      if (req.method == 'POST') {
        posts[path] = (jsonDecode(req.body) as Map).cast();
        answer = path == '/api/aim/review'
            ? {
                'ok': true,
                'show': 'Test Show',
                'revision': 'reviewed',
                'scenes': _aimTargets,
                'selected': posts[path]!['scenes'] ?? _aimTargets,
                'extra': posts[path]!['extra'] ?? const <String>[],
                'addable': [if (!((posts[path]!['extra'] as List?) ?? const []).contains(_mine)) _mine],
                'changes': [
                  {
                    'file': _aimTargets.first,
                    'detail': 'From line 2, 1 current line becomes 1 saved line.',
                    'heads': ['101'],
                    'channels': ['Pan'],
                  },
                ],
              }
            : {'ok': true, 'out': _applyOut, 'error': ''};
      }
      return http.Response(jsonEncode(answer), 200);
    }),
  );
  final app = AppState(client, tab: 'aim');
  // the first status poll lands before the tab shows, as in the app
  await tester.pump();
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: Scaffold(body: Builder(builder: AimScreen.new)),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return (posts, app);
}

/// A movement on no MOVEMENTS page, which the review offers to add.
const _mine = 'Editor/Generator/projects/MY SWEEP.gpj';

void main() {
  testWidgets('shows the heads and applies at the size last used on this show', (tester) async {
    final (posts, app) = await _mount(tester);
    expect(find.text('140 #2'), findsOneWidget);
    expect(find.text('251SR'), findsOneWidget);
    expect(find.widgetWithText(TextField, '120'), findsOneWidget);
    expect(find.widgetWithText(TextField, '90'), findsOneWidget);

    await tester.tap(find.text('Review scene updates'));
    await tester.pumpAndSettle();
    expect(posts['/api/apply'], isNull);
    await tester.tap(find.text(_aimTargets.last));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Review selected'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Channels Pan'), findsOneWidget);
    await tester.tap(find.text('Apply selected'));
    await tester.pumpAndSettle();
    expect(posts['/api/apply'], {
      'w': 120,
      'd': 90,
      'force': false,
      'mode': 'floor',
      'review': 'reviewed',
      'scenes': [_aimTargets.first],
      'extra': <String>[],
    });
    expect(find.text('Applied to the show'), findsOneWidget);
    expect(find.text('CHANGED · STAR.gpj · 12 values changed'), findsOneWidget);
    expect(find.textContaining('9 movement scenes checked'), findsOneWidget);
    app.dispose();
  });

  testWidgets('a head that looks wrong asks first, then applies with force', (tester) async {
    final (posts, app) = await _mount(tester, warn: 'corner very close/far - size limited, check this head');
    expect(find.textContaining('1 look wrong'), findsOneWidget);
    await tester.tap(find.text('Review scene updates'));
    await tester.pumpAndSettle();
    expect(find.text('1 head(s) look wrong'), findsOneWidget);
    expect(posts, isEmpty);
    await tester.tap(find.text('Apply anyway'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Review selected'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Apply selected'));
    await tester.pumpAndSettle();
    expect(posts['/api/apply']!['force'], true);
    app.dispose();
  });

  testWidgets('a movement can be added to the aim list, and taken off again', (tester) async {
    final (posts, app) = await _mount(tester);
    await tester.tap(find.text('Review scene updates'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Add a movement'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('MY SWEEP'));
    await tester.pumpAndSettle();
    expect(find.text(_mine), findsOneWidget);
    expect(find.text('Added by you'), findsOneWidget);
    expect(find.text('Add a movement'), findsNothing, reason: 'nothing else to add');

    await tester.tap(find.text('Take off the list'));
    await tester.pumpAndSettle();
    expect(find.text(_mine), findsNothing);
    await tester.tap(find.text('Add a movement'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('MY SWEEP'));
    await tester.pumpAndSettle();

    await tester.tap(find.text('Review selected'));
    await tester.pumpAndSettle();
    expect(posts['/api/aim/review']!['extra'], [_mine]);
    expect(posts['/api/aim/review']!['scenes'], contains(_mine));
    await tester.tap(find.text('Apply selected'));
    await tester.pumpAndSettle();
    expect(posts['/api/apply']!['extra'], [_mine]);
    app.dispose();
  });

  testWidgets('Room offers to add its buttons when the SETUP page lacks them', (tester) async {
    final (posts, app) = await _mount(tester, install: {'aim': true, 'check': false});
    expect(find.text('Add them to the SETUP page'), findsNothing, reason: 'only in Room');
    await tester.tap(find.text('Room'));
    await tester.pumpAndSettle();
    expect(find.text('Height'), findsOneWidget);
    await tester.ensureVisible(find.text('Add them to the SETUP page'));
    await tester.tap(find.text('Add them to the SETUP page'));
    await tester.pumpAndSettle();
    expect(posts.keys, contains('/api/aim/install'));
    app.dispose();
  });

  testWidgets('with ShowXpress open, the remote row turns on the ADJUST scene of the mode on show', (tester) async {
    final presses = <List<Object?>>[];
    final (_, app) = await _mount(tester, sxOpen: true, presses: presses);
    expect(presses, [
      ['DF AIM (ADJUST)'],
    ]);
    expect(find.textContaining('DF AIM (ADJUST) is on in ShowXpress.', findRichText: true), findsOneWidget);
    expect(find.text('Check dance floor aim'), findsOneWidget);

    await tester.tap(find.text('Room'));
    await tester.pumpAndSettle();
    expect(presses.last, ['ROOM AIM (ADJUST)']);
    await tester.tap(find.text('Check room aim'));
    await tester.pumpAndSettle();
    expect(presses.last, ['ROOM CHECK']);
    app.dispose();
  });

  testWidgets('mode switches, a ShowXpress close and a queue run retain the typed size', (tester) async {
    final show = _Show()..sxOpen = true;
    final (_, app) = await _mount(tester, show: show);
    await tester.enterText(find.widgetWithText(TextField, '120'), '200');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(find.widgetWithText(TextField, '200'), findsOneWidget);
    await tester.tap(find.text('Room'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Dance Floor'));
    await tester.pumpAndSettle();
    expect(find.widgetWithText(TextField, '200'), findsOneWidget);
    final modeReads = show.reads;

    show
      ..sxOpen = false
      ..lastW = 150;
    await app.refresh();
    await tester.pumpAndSettle();
    expect(show.reads, modeReads + 1);
    expect(find.widgetWithText(TextField, '200'), findsOneWidget, reason: 'the old `load()` keeps the sizes once taken');

    show.queueDone = '2026-11-25T01:00:00';
    await app.refresh();
    await tester.pumpAndSettle();
    expect(show.reads, modeReads + 2);
    expect(find.widgetWithText(TextField, '200'), findsOneWidget);
    expect(app.dirtyTabs, {'aim'});
    app.dispose();
  });

  Future<AppState> mountLiveAim(WidgetTester tester) async {
    // a phone, so the test font's wide letters fit the pan and tilt lines
    tester.view
      ..physicalSize = const Size(400, 2000)
      ..devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    LiveHead head(String id) => LiveHead(
      id: id,
      label: 'H$id',
      is140: true,
      addr: int.parse(id) * 16,
      look: const [(5, 255)],
      dimI: 5,
      shutI: 6,
      c: (22600, 49700),
      k: (19000, 53100),
      home: (22600, 49700),
      dk: (19000, 53100),
      kSet: false,
      free: true,
      partner: '',
      tower: '',
      side: '',
      order: int.parse(id),
      hung: true,
      deg: (540, 270),
      rp: false,
      rt: false,
    );
    final client = SxClient(
      Uri.parse('http://laptop'),
      token: 't',
      client: MockClient(
        (req) async => http.Response(
          jsonEncode(
            req.method == 'POST'
                ? {'ok': true, 'out': '', 'error': ''}
                : {
                    'ok': true,
                    'open': false,
                    'q': {'items': <Object>[], 'reopen': true},
                  },
          ),
          200,
        ),
      ),
    );
    final app = AppState(client, tab: 'aim');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: LiveAimScreen(
            mode: AimMode.floor,
            start: LiveStart(
              ok: true,
              test: true,
              info: LiveAimInfo(show: 's', mode: 'Floor', aimTitle: 'DF AIM (ADJUST)', heads: [head('1'), head('2')]),
            ),
            reopen: true,
            prefs: _Prefs(),
          ),
        ),
      ),
    );
    await tester.pump();
    expect(find.text('22600  '), findsOneWidget);
    return app;
  }

  testWidgets('a drag in live aim moves the numbers without rebuilding the rest of the screen', (tester) async {
    final app = await mountLiveAim(tester);
    final g = await tester.startGesture(tester.getCenter(find.text('Put your finger in this box and drag')));
    await tester.pump();
    await g.moveBy(const Offset(10, 0));
    await tester.pump();
    expect(find.text('22700  '), findsOneWidget, reason: '10 steps a pixel');
    // the first step made the head aimed, which the list shows; later steps change only the numbers
    final other = tester.widget(find.text('H2'));
    await g.moveBy(const Offset(10, 0));
    await tester.pump();
    expect(find.text('22800  '), findsOneWidget);
    expect(identical(tester.widget(find.text('H2')), other), isTrue, reason: 'the head list was not rebuilt');
    await g.up();
    await tester.pump();

    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  for (final end in ['release', 'cancel', 'Escape', 'focus loss', 'window close', 'dispose', 'quit']) {
    testWidgets('Mac aim releases the cursor once on $end', (tester) async {
      final app = await mountLiveAim(tester);
      const channel = MethodChannel('sx/aim');
      final messenger = tester.binding.defaultBinaryMessenger;
      final calls = <MethodCall>[];
      messenger.setMockMethodCallHandler(channel, (call) async {
        calls.add(call);
        return call.method == 'lock' ? true : null;
      });
      Future<void> window(String method, Object data) async {
        final done = messenger.handlePlatformMessage(channel.name, channel.codec.encodeMethodCall(MethodCall(method, data)), null);
        await tester.pump();
        await done;
      }

      final g = await tester.startGesture(tester.getCenter(find.byKey(const ValueKey('aim-pad'))), kind: PointerDeviceKind.mouse);
      await tester.pump();
      expect(calls.single.method, 'lock');
      final id = calls.single.arguments as int;
      if (end == 'release') {
        await g.moveBy(const Offset(10, 0));
        await tester.pump();
        expect(find.text('22600  '), findsOneWidget, reason: 'ignore absolute motion while locked');
        await window('move', [id, 10.0, 0.0, false, false]);
        expect(find.text('22700  '), findsOneWidget, reason: 'same steps per point as Windows');
        await window('move', [id, 10.0, 0.0, true, false]);
        expect(find.text('22725  '), findsOneWidget);
        await window('move', [id, 10.0, 0.0, false, true]);
        expect(find.text('23125  '), findsOneWidget);
      }
      switch (end) {
        case 'release':
          await g.up();
        case 'cancel':
          await g.cancel();
        case 'Escape':
          await tester.sendKeyEvent(LogicalKeyboardKey.escape);
        case 'focus loss':
          tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.inactive);
          tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.resumed);
        case 'window close':
          await window('lost', id);
        case 'dispose':
          await tester.pumpWidget(const SizedBox());
        case 'quit':
          await tester.binding.handleRequestAppExit();
      }
      await tester.pump();
      expect(calls.map((c) => c.method), ['lock', 'unlock']);
      expect(calls.last.arguments, id);
      if (end != 'release' && end != 'cancel') await g.up();
      await tester.pumpWidget(const SizedBox());
      expect(calls, hasLength(2));
      app.dispose();
    }, variant: TargetPlatformVariant.only(TargetPlatform.macOS));
  }

  testWidgets('on a tablet a vertical touch drag in the box aims the head, the page does not scroll', (tester) async {
    // short enough that the page scrolls, as on a tablet
    tester.view
      ..physicalSize = const Size(800, 500)
      ..devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    LiveHead head(String id) => LiveHead(
      id: id,
      label: 'H$id',
      is140: true,
      addr: int.parse(id) * 16,
      look: const [(5, 255)],
      dimI: 5,
      shutI: 6,
      c: (22600, 49700),
      k: (19000, 53100),
      home: (22600, 49700),
      dk: (19000, 53100),
      kSet: false,
      free: true,
      partner: '',
      tower: '',
      side: '',
      order: int.parse(id),
      hung: true,
      deg: (540, 270),
      rp: false,
      rt: false,
    );
    final sent = <String>[];
    final client = SxClient(
      Uri.parse('http://laptop'),
      token: 't',
      client: MockClient((req) async {
        if (req.method == 'POST') sent.add(req.url.path);
        return http.Response(
          jsonEncode(
            req.method == 'POST'
                ? {'ok': true, 'out': '', 'error': ''}
                : {
                    'ok': true,
                    'open': false,
                    'q': {'items': <Object>[], 'reopen': true},
                  },
          ),
          200,
        );
      }),
    );
    final app = AppState(client, tab: 'aim');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: LiveAimScreen(
            mode: AimMode.floor,
            start: LiveStart(
              ok: true,
              test: true,
              info: LiveAimInfo(show: 's', mode: 'Floor', aimTitle: 'DF AIM (ADJUST)', heads: [head('1'), head('2')]),
            ),
            reopen: true,
            prefs: _Prefs(),
          ),
        ),
      ),
    );
    await tester.pump();

    final page = tester
        .state<ScrollableState>(find.ancestor(of: find.text('Put your finger in this box and drag'), matching: find.byType(Scrollable)).first)
        .position;
    expect(page.maxScrollExtent, greaterThan(0), reason: 'the page can scroll');
    final g = await tester.startGesture(tester.getCenter(find.text('Put your finger in this box and drag')), kind: PointerDeviceKind.touch);
    for (var i = 0; i < 6; i++) {
      await g.moveBy(const Offset(0, 10));
      await tester.pump(const Duration(milliseconds: 50));
    }
    await g.up();
    await tester.pump(const Duration(milliseconds: 200));
    expect(page.pixels, 0, reason: 'the page did not scroll');
    expect(sent, isNotEmpty, reason: 'the head was aimed');

    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('live aim: Four corners adds steps 3 to 5, starting on a guess', (tester) async {
    tester.view
      ..physicalSize = const Size(400, 2000)
      ..devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final head = LiveHead(
      id: '1',
      label: 'H1',
      is140: true,
      addr: 16,
      look: const [(5, 255)],
      dimI: 5,
      shutI: 6,
      c: (30000, 50000),
      k: (29800, 53400),
      home: (22600, 49700),
      dk: (19000, 53100),
      kSet: true,
      free: false,
      partner: '',
      tower: '',
      side: '',
      order: 1,
      hung: true,
      deg: (540, 270),
      rp: false,
      rt: false,
    );
    final client = SxClient(
      Uri.parse('http://laptop'),
      token: 't',
      client: MockClient(
        (req) async => http.Response(
          jsonEncode(
            req.method == 'POST'
                ? {'ok': true, 'out': '', 'error': ''}
                : {
                    'ok': true,
                    'open': false,
                    'q': {'items': <Object>[], 'reopen': true},
                  },
          ),
          200,
        ),
      ),
    );
    final app = AppState(client, tab: 'aim');
    final prefs = _Prefs();
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: LiveAimScreen(
            mode: AimMode.floor,
            start: LiveStart(
              ok: true,
              test: true,
              info: LiveAimInfo(show: 's', mode: 'Floor', aimTitle: 'DF AIM (ADJUST)', heads: [head]),
            ),
            reopen: true,
            prefs: prefs,
          ),
        ),
      ),
    );
    await tester.pump();
    await tester.tap(find.text('2 · CORNER'));
    await tester.pump();
    expect(find.textContaining('One corner is not enough for this head'), findsOneWidget);

    await tester.tap(find.text('Four corners'));
    await tester.pump();
    expect(prefs.get('sxh_lv4'), '1');
    await tester.tap(find.text('3'));
    await tester.pump();
    expect(find.textContaining('FRONT RIGHT'), findsOneWidget);
    expect(find.textContaining('It starts on a guess'), findsOneWidget);
    expect(find.text('30200  '), findsOneWidget, reason: 'front-right mirrors the front-left corner side to side');

    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}

/// This device's store, kept in memory.
class _Prefs implements PageStore {
  final _kept = <String, String>{};

  @override
  String? get(String key) => _kept[key];

  @override
  void set(String key, String value) => _kept[key] = value;
}
