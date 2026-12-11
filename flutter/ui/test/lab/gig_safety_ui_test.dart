import 'dart:convert';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/lab/lab_screen.dart';
import 'package:sx_studio/shell.dart';
import 'package:sx_studio/theme.dart';

class _SafetyFakeEngine {
  final posts = <(String, Json)>[];
  bool photoLock = false;
  bool refusePhotoLock = false;
  bool mcDuck = false;
  String flash = 'off';
  double speed = 1.0;
  bool breakdownHold = false;
  final parkedIds = <String>[];
  final groupDimmers = <String, double>{};
  var groups = <Json>[
    {'key': 'movers', 'name': 'Moving heads', 'heads': 2},
    {'key': 'color', 'name': 'Uplights', 'heads': 4},
  ];

  Json _safetyJson() => {
    'settings': {
      'parkedIds': parkedIds,
      'mcDuck': {
        'groups': ['all'],
        'positionPresetId': '',
        'micGate': false,
        'micThresholdDb': -24.0,
      },
      'photoLock': {
        'groups': ['all'],
      },
      'breakdownHold': {'enabled': breakdownHold, 'staleMs': 1500, 'thresholdDb': -42.0},
    },
    'parkedIds': parkedIds,
    'mcDuck': mcDuck,
    'mcDuckMix': mcDuck ? 1.0 : 0.0,
    'photoLock': photoLock,
    'flash': flash,
    'speed': speed,
    'groupDimmers': groupDimmers,
    'breakdownHolding': false,
    'breakdownFactor': 1.0,
  };

  SxClient client() => SxClient(Uri.parse('http://laptop'), token: 't', client: MockClient(_answer));

  Future<http.Response> _answer(http.Request r) async {
    final body = r.body.isEmpty ? <String, Object?>{} : (jsonDecode(r.body) as Map).cast<String, Object?>();
    if (r.method == 'POST') posts.add((r.url.path, body));
    final Object answer = switch (r.url.path) {
      '/api/sx' => {
        'ok': true,
        'open': false,
        'play': true,
        'photoLock': photoLock,
        'mcDuck': mcDuck,
        'parkedCount': parkedIds.length,
        'q': {'items': <Object>[], 'reopen': true},
        'workspace': {
          'mode': 'studio',
          'revision': 'rev1',
          'path': '/tmp/show.sxshow',
          'name': 'Wedding',
          'showFolder': '',
          'project': '/tmp/show.sxshow',
          'output': 'SX Player',
        },
      },
      '/api/settings' => {'ok': true, 'phone': false, 'settings': const <String, Object?>{}},
      '/api/lab' => {
        'ok': true,
        'show': '/tmp/show',
        'pages': [
          {
            'n': 1,
            'name': 'LOOKS',
            'swap': false,
            'buttons': [
              {
                'sec': 'page1_button1',
                'title': 'Warm Wash',
                'file': 'Warm.scex',
                'path': '/tmp/show/scenes/Warm.scex',
                'kind': 'scex',
                'steps': 1,
                'line': 1,
                'col': 1,
                'color': -1,
                'bpm': false,
                'fader': -1,
                'key': '',
                'flash': false,
                'beats': 1,
                'pad': -1,
              },
            ],
          },
        ],
        'faders': <Object>[],
        'files': <String>[],
      },
      '/api/lab/status' => {
        'ok': true,
        'running': true,
        'status': {
          'ok': true,
          'bo': false,
          'on': <Object>[],
          'err': '',
          'fd': <double>[],
          'midi': '',
          'led': <String, int>{},
          'bpm': 120.0,
          'beat': 1.0,
          'src': 'manual',
          'os2l': '',
          'os2lPort': 0,
          'os2lErr': '',
          'os2lBeats': 0,
          'iface': 'ok',
          'reconn': 0,
          'warn': <String>[],
          'safety': _safetyJson(),
        },
      },
      '/api/lab/safety' => {
        'ok': true,
        'safety': _safetyJson(),
        'groups': groups,
        'heads': [
          {'id': '100', 'name': 'Head Left', 'model': '140SR', 'addr': 1, 'parked': parkedIds.contains('100')},
          {'id': '200', 'name': 'Head Right', 'model': '140SR', 'addr': 20, 'parked': parkedIds.contains('200')},
        ],
      },
      '/api/lab/safety/mc-duck' => () {
        mcDuck = body.containsKey('on') ? body['on'] == true : !mcDuck;
        return {'ok': true, 'on': mcDuck, 'safety': _safetyJson()};
      }(),
      '/api/lab/safety/photo-lock' => () {
        if (refusePhotoLock) return {'ok': false, 'error': 'The engine said no.'};
        photoLock = body.containsKey('on') ? body['on'] == true : !photoLock;
        return {'ok': true, 'on': photoLock, 'safety': _safetyJson()};
      }(),
      '/api/lab/safety/flash' => () {
        flash = '${body['mode'] ?? 'off'}';
        return {'ok': true, 'mode': flash, 'safety': _safetyJson()};
      }(),
      '/api/lab/safety/speed' => () {
        speed = (body['speed'] as num?)?.toDouble() ?? 1.0;
        return {'ok': true, 'speed': speed, 'safety': _safetyJson()};
      }(),
      '/api/lab/safety/group-dimmer' => () {
        if (body['reset'] == true) {
          groupDimmers.clear();
        } else if (body['group'] case final String g) {
          final v = (body['level'] as num?)?.toDouble() ?? 1.0;
          if (v >= 0.999) {
            groupDimmers.remove(g);
          } else {
            groupDimmers[g] = v;
          }
        }
        return {'ok': true, 'safety': _safetyJson()};
      }(),
      '/api/lab/safety/park' => () {
        if (body['clearAll'] == true) {
          parkedIds.clear();
        } else if (body['headId'] case final String id) {
          if (body['parked'] == true) {
            if (!parkedIds.contains(id)) parkedIds.add(id);
          } else {
            parkedIds.remove(id);
          }
        }
        return {'ok': true, 'safety': _safetyJson()};
      }(),
      '/api/lab/safety/breakdown-hold' => () {
        breakdownHold = body['enabled'] == true;
        return {'ok': true, 'safety': _safetyJson()};
      }(),
      '/api/presets' => {'ok': true, 'rev': 1, 'presets': <Object>[], 'groups': <Object>[], 'starters': <String>[], 'error': ''},
      '/api/cues' => {'ok': true, 'lists': <Object>[], 'keys': <Object>[], 'buttons': <Object>[], 'presets': <Object>[]},
      '/api/drop' => {'ok': true, 'settings': const <String, Object?>{}, 'state': const <String, Object?>{}, 'musicOn': false, 'presets': <Object>[]},
      '/api/update' => {'ok': true, 'current': '2.0.35'},
      _ => {'ok': true},
    };
    return http.Response(jsonEncode(answer), 200);
  }
}

void main() {
  Future<AppState> pumpLab(WidgetTester tester, _SafetyFakeEngine engine, {Size size = const Size(1400, 900)}) async {
    SharedPreferences.setMockInitialValues({});
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final app = AppState(engine.client(), tab: 'lab');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(body: Builder(builder: LabScreen.new)),
        ),
      ),
    );
    for (var i = 0; i < 6; i++) {
      await tester.pump(const Duration(milliseconds: 20));
    }
    return app;
  }

  Future<void> end(WidgetTester tester, AppState app) async {
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  }

  testWidgets('Busking strip controls MC Duck, Photo lock, hold Flash/Blinder, Speed Master, and Park dialog', (tester) async {
    final engine = _SafetyFakeEngine();
    final app = await pumpLab(tester, engine, size: const Size(1400, 900));

    // Always visible strip shows group dimmers and controls.
    expect(find.text('MC Duck'), findsOneWidget);
    expect(find.text('Photo lock'), findsOneWidget);
    expect(find.text('Flash'), findsOneWidget);
    expect(find.text('Blinder'), findsOneWidget);
    expect(find.text('Pause'), findsOneWidget);
    expect(find.text('1/2x'), findsOneWidget);
    expect(find.text('1x'), findsOneWidget);
    expect(find.text('2x'), findsOneWidget);
    expect(find.text('Moving heads'), findsOneWidget);
    expect(find.text('Uplights'), findsOneWidget);

    // MC Duck toggle
    await tester.tap(find.text('MC Duck'));
    await tester.pump();
    await tester.pump();
    expect(engine.posts.any((p) => p.$1 == '/api/lab/safety/mc-duck' && p.$2['on'] == true), isTrue);
    expect(find.text('MC Duck ON'), findsOneWidget);

    // Photo lock toggle
    await tester.tap(find.text('Photo lock'));
    await tester.pump();
    await tester.pump();
    expect(engine.posts.any((p) => p.$1 == '/api/lab/safety/photo-lock' && p.$2['on'] == true), isTrue);
    expect(find.text('PHOTO LOCK'), findsOneWidget);

    // Momentary hold-to-fire Flash (down -> 'flash', up -> 'off')
    final flashGesture = await tester.startGesture(tester.getCenter(find.text('Flash')));
    await tester.pump();
    expect(engine.posts.last.$1, '/api/lab/safety/flash');
    expect(engine.posts.last.$2['mode'], 'flash');
    await flashGesture.up();
    await tester.pump();
    expect(engine.posts.last.$1, '/api/lab/safety/flash');
    expect(engine.posts.last.$2['mode'], 'off');

    // Momentary hold-to-fire Blinder (down -> 'blinder', up -> 'off')
    final blinderGesture = await tester.startGesture(tester.getCenter(find.text('Blinder')));
    await tester.pump();
    expect(engine.posts.last.$2['mode'], 'blinder');
    await blinderGesture.up();
    await tester.pump();
    expect(engine.posts.last.$2['mode'], 'off');

    // Speed Master
    await tester.tap(find.text('2x'));
    await tester.pump();
    expect(engine.posts.any((p) => p.$1 == '/api/lab/safety/speed' && p.$2['speed'] == 2.0), isTrue);
    await tester.tap(find.text('Pause'));
    await tester.pump();
    expect(engine.posts.any((p) => p.$1 == '/api/lab/safety/speed' && p.$2['speed'] == 0.0), isTrue);

    // Park dialog: park a head and toggle Breakdown auto-hold
    await tester.tap(find.text('Park'));
    await tester.pumpAndSettle();
    expect(find.text('Gig Safety and Park Heads'), findsOneWidget);
    expect(find.text('Head Left (140SR, DMX 1)'), findsOneWidget);
    await tester.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Park')).first);
    await tester.pump();
    await tester.pump();
    expect(engine.posts.any((p) => p.$1 == '/api/lab/safety/park' && p.$2['headId'] == '100' && p.$2['parked'] == true), isTrue);

    await tester.tap(find.text('Ease effect speed to 0 on breakdowns'));
    await tester.pump();
    await tester.pump();
    expect(engine.posts.any((p) => p.$1 == '/api/lab/safety/breakdown-hold' && p.$2['enabled'] == true), isTrue);

    await tester.tap(find.text('Done'));
    await tester.pumpAndSettle();
    expect(find.text('Park (1)'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('Photo lock only shows ON once the engine confirms it', (tester) async {
    final engine = _SafetyFakeEngine()..refusePhotoLock = true;
    final app = await pumpLab(tester, engine, size: const Size(1400, 900));
    await tester.tap(find.text('Photo lock'));
    await tester.pump();
    await tester.pump();
    expect(find.text('PHOTO LOCK'), findsNothing, reason: 'a refused press must not paint ON');
    expect(find.text('Photo lock'), findsOneWidget);
    engine.refusePhotoLock = false;
    await tester.tap(find.text('Photo lock'));
    await tester.pump();
    await tester.pump();
    expect(find.text('PHOTO LOCK'), findsOneWidget);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('Busking strip fits a 390px phone cleanly without overflow', (tester) async {
    final engine = _SafetyFakeEngine();
    final app = await pumpLab(tester, engine, size: const Size(390, 844));

    expect(find.text('MC Duck'), findsOneWidget);
    expect(find.text('Photo lock'), findsOneWidget);
    expect(find.text('Flash'), findsOneWidget);
    expect(find.text('Blinder'), findsOneWidget);
    expect(find.text('Moving heads'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('Group dimmers spread over a wide screen with full names, and say what they are on hover', (tester) async {
    final engine = _SafetyFakeEngine()
      ..groups = [
        {'key': 'movers', 'name': 'Moving heads', 'heads': 6},
        {'key': 'mix', 'name': 'Colour mixing wash lights', 'heads': 4},
        {'key': 'up', 'name': 'UPLIGHT', 'heads': 8},
        {'key': 'i1', 'name': 'Intimidator Spot 375Z IRC', 'heads': 2},
        {'key': 'i2', 'name': 'Intimidator Hybrid 140SR', 'heads': 1},
      ];
    final app = await pumpLab(tester, engine, size: const Size(3000, 900));
    var used = 0.0;
    for (final g in engine.groups) {
      final name = g['name']! as String;
      expect(tester.renderObject<RenderParagraph>(find.text(name)).didExceedMaxLines, isFalse, reason: name);
      used += tester.getSize(find.byKey(ValueKey('group-dimmer-$name'))).width;
    }
    expect(used, greaterThan(3000 * 0.8));

    final mouse = await tester.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: Offset.zero);
    addTearDown(mouse.removePointer);
    await mouse.moveTo(tester.getCenter(find.descendant(of: find.byKey(const ValueKey('group-dimmer-UPLIGHT')), matching: find.byType(Slider))));
    await tester.pump(const Duration(milliseconds: 400));
    expect(find.textContaining('UPLIGHT, 8 heads. Turns this group down without touching the scene. Now 100%.'), findsOneWidget);
    await mouse.moveTo(Offset.zero);
    await tester.pump();
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('Shell header shows amber PHOTO LOCK badge on desktop and 390px phone while Photo lock is active', (tester) async {
    SharedPreferences.setMockInitialValues({});
    for (final size in const [Size(1400, 900), Size(390, 844)]) {
      final engine = _SafetyFakeEngine()..photoLock = true;
      tester.view.physicalSize = size;
      tester.view.devicePixelRatio = 1;
      addTearDown(tester.view.reset);

      final app = AppState(engine.client(), tab: 'home');
      await tester.pumpWidget(
        AppScope(
          state: app,
          child: MaterialApp(theme: sxTheme(), home: const Shell()),
        ),
      );
      for (var i = 0; i < 6; i++) {
        await tester.pump(const Duration(milliseconds: 20));
      }

      expect(find.text('PHOTO LOCK'), findsOneWidget, reason: 'PHOTO LOCK badge should show in header at $size');
      expect(tester.takeException(), isNull);

      // Turning Photo lock off clears the badge on next refresh.
      engine.photoLock = false;
      await app.refresh();
      await tester.pump();
      expect(find.text('PHOTO LOCK'), findsNothing);
      await end(tester, app);
    }
  });
}
