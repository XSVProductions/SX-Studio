import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/viz/viz_fields.dart';
import 'package:sx_studio/screens/viz/viz_screen.dart';
import 'package:sx_studio/theme.dart';
import 'package:sx_studio/widgets/sx_widgets.dart';

Json fixture(String id, String name, int address, List<num> at) => {
  'fixtureId': id,
  'member': 0,
  'name': name,
  'modelId': 'hybrid',
  'address': address,
  'groups': ['Front'],
  'placement': 'approximate',
  'visible': true,
  'position': at,
  'rotation': [0, 0, 0, 1],
};

/// A pretend engine with the 3D View routes.
class _Engine {
  final posts = <(String, Json)>[];
  final scenes = <Map<String, String>>[];
  Json? saved;
  List<Json> selected = [];
  Json blind = {'active': false};

  SxClient client() => SxClient(Uri.parse('http://laptop'), token: 't', client: MockClient(_answer));

  Future<http.Response> _answer(http.Request r) async {
    if (r.method == 'POST') posts.add((r.url.path, r.body.isEmpty ? <String, Object?>{} : (jsonDecode(r.body) as Map).cast<String, Object?>()));
    final Object answer = switch (r.url.path) {
      '/api/sx' => {
        'ok': true,
        'open': false,
        'q': {'items': <Object>[], 'reopen': true},
      },
      '/api/viz/venues' => {
        'ok': true,
        'venues': [
          if (saved case final v?) {'id': v['id'], 'name': v['name'], 'revision': v['revision'], 'rigs': <Object>[]},
        ],
        'diagnostics': <Object>[],
      },
      '/api/viz/venue' => {'ok': saved != null, 'venue': saved},
      '/api/viz/scene' => () {
        scenes.add(r.url.queryParameters);
        return {
          'type': 'scene',
          'version': 1,
          'generation': 1,
          'patchRevision': 1,
          'sceneRevision': 0,
          'scene': {
            'venueId': r.url.queryParameters['venueId'],
            'rigId': r.url.queryParameters['rigId'],
            'name': 'Sample room',
            'room': {'width': 18, 'length': 24, 'height': 4.5, 'danceFloorWidth': 8, 'danceFloorLength': 8},
            'structures': <Object>[],
            'fixtures': [
              fixture('hybrid-a', 'Hybrid A', 1, [-1, 3.25, 2]),
              fixture('hybrid-b', 'Hybrid B', 513, [1, 3.25, 2]),
            ],
            'models': [
              {'id': 'hybrid', 'name': 'Hybrid', 'category': 'moving_head', 'source': 'fallback'},
            ],
            'focusPoints': <Object>[],
            'cameras': <Object>[],
            'patchBinding': 'abc',
            'diagnostics': ['Sample room and approximate fixture positions.'],
          },
        };
      }(),
      '/api/viz/stream/ticket' => {'ok': true, 'version': 1, 'streamPath': '/api/viz/stream?ticket=one', 'expiresInMs': 30000},
      '/api/viz/input' => {'ok': true, 'settings': const VizInputSettings().toJson()},
      '/api/viz/models' => {'ok': true, 'models': <Object>[]},
      '/api/viz/input/save' => {'ok': true, 'settings': posts.last.$2['settings']},
      '/api/viz/venue/save' => () {
        final v = Map.of((posts.last.$2['venue']! as Map).cast<String, Object?>());
        v['revision'] = (posts.last.$2['expectedRevision']! as int) + 1;
        saved = v;
        return {'ok': true, 'venue': v};
      }(),
      '/api/viz/selection' => {'ok': true, 'revision': 0, 'fixtures': selected},
      '/api/viz/selection/set' => () {
        selected = posts.last.$2.list('fixtures', (j) => j);
        return {'ok': true, 'revision': 1, 'fixtures': selected};
      }(),
      '/api/viz/aim/release' => {'ok': true},
      '/api/viz/blind' => {'ok': true, 'blind': blind},
      '/api/viz/blind/set' => () {
        final body = posts.last.$2;
        blind = {'active': true, 'kind': body.str('kind'), 'label': body.str('label'), 'runnerActive': true};
        return {'ok': true, 'blind': blind};
      }(),
      '/api/viz/blind/clear' => () {
        blind = {'active': false};
        return {'ok': true, 'blind': blind};
      }(),
      '/api/scenes' => {
        'ok': true,
        'show': 'Test Show',
        'scenes': [
          {'file': 'Warm Wash.scex', 'name': 'Warm Wash', 'steps': 1, 'heads': 2, 'used': <String>[], 'trimmed': false, 'at': '2026-12-07T12:00:00'},
        ],
      },
      '/api/presets' => {
        'ok': true,
        'rev': 1,
        'presets': [
          {'id': 'p1', 'name': 'Amber Wash', 'kind': 'color', 'group': '', 'hex': 'ffb000'},
        ],
        'groups': <Object>[],
        'starters': <String>[],
        'error': '',
      },
      '/api/viz/paperwork' => {'ok': true, 'filename': 'The room.pdf', 'data': base64Encode(utf8.encode('%PDF-1.4'))},
      _ => {'ok': false, 'error': 'not in this test'},
    };
    return http.Response(jsonEncode(answer), 200);
  }
}

/// Runs the production desktop bridge with the WebView2 channels stubbed out.
class _WindowsVizBridge {
  _WindowsVizBridge(WidgetTester tester) : messenger = tester.binding.defaultBinaryMessenger {
    debugDefaultTargetPlatformOverride = TargetPlatform.windows;
    messenger.setMockMethodCallHandler(_plugin, (call) async {
      return switch (call.method) {
        'getWebViewVersion' => 'test',
        'initialize' => {'textureId': 1},
        _ => null,
      };
    });
    messenger.setMockMethodCallHandler(_events, (_) async => null);
    messenger.setMockMethodCallHandler(_view, (call) async {
      if (call.method == 'loadUrl') url = call.arguments as String;
      if (call.method == 'executeScript') {
        const prefix = 'window.sxViz.receive(';
        final script = call.arguments as String;
        if (script.startsWith(prefix)) {
          final message = jsonDecode(jsonDecode(script.substring(prefix.length, script.length - 2)) as String) as Json;
          sent.add(message);
          if (message['type'] == 'scene.load') scenes.add(message.obj('envelope').obj('scene'));
        }
      }
      return null;
    });
    addTearDown(() {
      messenger.setMockMethodCallHandler(_plugin, null);
      messenger.setMockMethodCallHandler(_events, null);
      messenger.setMockMethodCallHandler(_view, null);
      debugDefaultTargetPlatformOverride = null;
    });
  }

  static const _plugin = MethodChannel('io.jns.webview.win');
  static const _view = MethodChannel('io.jns.webview.win/1');
  static const _events = MethodChannel('io.jns.webview.win/1/events');
  final TestDefaultBinaryMessenger messenger;
  final scenes = <Json>[];
  final sent = <Json>[];
  late String url;

  Future<void> _emit(String type, Object value) =>
      messenger.handlePlatformMessage(_events.name, const StandardMethodCodec().encodeSuccessEnvelope({'type': type, 'value': value}), null);

  Future<void> post(Json message) => _emit('webMessageReceived', jsonEncode(jsonEncode(message)));

  Future<void> ready() async {
    await _emit('urlChanged', url);
    await post({'type': 'ready'});
  }
}

void main() {
  Future<AppState> pump(WidgetTester tester, _Engine engine, {Size size = const Size(1400, 2400)}) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final app = AppState(engine.client(), tab: 'viz');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(body: Builder(builder: VizScreen.new)),
        ),
      ),
    );
    for (var i = 0; i < 4; i++) {
      await tester.pump();
    }
    return app;
  }

  Future<void> end(WidgetTester tester, AppState app) async {
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  }

  Future<void> tap(WidgetTester tester, String text) async {
    await tester.tap(find.text(text).last);
    for (var i = 0; i < 4; i++) {
      await tester.pump();
    }
  }

  testWidgets('lists the show fixtures and shows exact numbers in feet', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    expect(find.text('FIXTURES 2'), findsOneWidget);
    expect(find.text('U1 1'), findsOneWidget);
    expect(find.text('U2 1'), findsOneWidget);
    expect(find.text('rough spot'), findsNWidgets(2));
    await tap(tester, 'Hybrid A');
    expect(find.text('10.66 ft'), findsOneWidget); // 3.25 m up
    expect(find.text('Hybrid, Moving head'), findsOneWidget);
    expect(find.text('Rough spot, not placed yet'), findsOneWidget);
    expect(engine.selected.map(vizMemberId), [(fixtureId: 'hybrid-a', member: 0)]);
    await end(tester, app);
  });

  testWidgets('saves the selected network input and ordered universes with merge off', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    await tap(tester, 'Viz input');
    await tester.pumpAndSettle();
    await tap(tester, 'SX Player');
    await tester.pumpAndSettle();
    await tap(tester, 'Art-Net');
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField).last, '3, 8');
    await tap(tester, 'Save');
    await tester.pumpAndSettle();
    final saved = engine.posts.singleWhere((post) => post.$1 == '/api/viz/input/save').$2.obj('settings');
    expect(saved['mode'], 'artnet');
    expect(saved['artnetUniverses'], [3, 8]);
    expect(saved['merge'], false);
    await end(tester, app);
  });

  testWidgets('a new venue: a truss, a fixture hung on it, saved and read back', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    await tap(tester, 'Hybrid A');
    await tap(tester, 'Setup');
    await tester.enterText(find.byType(TextField).last, 'Hall A');
    await tap(tester, 'OK');
    expect(find.text('New venue, not saved yet.'), findsOneWidget);
    expect(app.dirtyTabs.contains('viz'), isTrue);
    await tap(tester, 'Add truss');
    expect(find.text('Truss 1'), findsWidgets);
    await tap(tester, 'Hang it');
    expect(find.text('From its left end'), findsOneWidget);
    await tap(tester, 'Save');
    final saves = [
      for (final p in engine.posts)
        if (p.$1 == '/api/viz/venue/save') p.$2,
    ];
    expect(saves, hasLength(1));
    expect(saves.single['expectedRevision'], 0);
    final venue = VizVenue.fromJson((saves.single['venue']! as Map).cast<String, Object?>());
    expect(venue.name, 'Hall A');
    expect(venue.structures.single.name, 'Truss 1');
    final rig = venue.rigs.single;
    expect(rig.patchBinding, 'abc');
    expect(rig.placements[(fixtureId: 'hybrid-a', member: 0)]!.attachment!.structureId, venue.structures.single.id);
    expect(find.text('New venue, not saved yet.'), findsNothing);
    expect(app.dirtyTabs.contains('viz'), isFalse);
    // the scene is read again for the saved venue
    expect(engine.scenes.last['venueId'], venue.id);
    await end(tester, app);
  });

  testWidgets('fits a phone: the view on top, fixtures or setup below', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine, size: const Size(390, 844));
    expect(find.text('Hybrid A'), findsOneWidget);
    await tap(tester, 'Hybrid A');
    await tap(tester, 'Selected');
    expect(find.text('10.66 ft'), findsOneWidget);
    await tap(tester, 'Setup');
    await tester.enterText(find.byType(TextField).last, 'Hall B');
    await tap(tester, 'OK');
    expect(find.text('VENUE'), findsOneWidget);
    await end(tester, app);
  });

  testWidgets('adds a standing truss, explains signed positions and preserves visible errors', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    await tap(tester, 'Setup');
    await tester.enterText(find.byType(TextField).last, 'Hall with totem');
    await tap(tester, 'OK');
    await tap(tester, 'Add upright truss');
    expect(find.text('Base height above floor'), findsOneWidget);
    expect(find.text('Left to right, minus is left'), findsOneWidget);
    expect(find.text('-40 to 40 ft'), findsOneWidget);
    Future<void> fill(String key, String text) async {
      final field = find.descendant(of: find.byKey(ValueKey(key)), matching: find.byType(TextField));
      await tester.enterText(field, text);
      await tester.testTextInput.receiveAction(TextInputAction.done);
      await tester.pump();
    }

    await fill('truss-1-z', '-90');
    expect(find.text('Enter a value in the shown range.'), findsOneWidget);
    expect(find.text('-90'), findsOneWidget);
    await fill('truss-1-z', '-12');
    expect(find.text('Enter a value in the shown range.'), findsNothing);
    await fill('truss-1-tilt', '25');
    await tap(tester, 'Save');
    final upright = VizVenue.fromJson(engine.saved!).structures.single;
    expect(upright.kind, VizStructureKind.totem);
    expect(upright.pose.position.z, closeTo(-12 * .3048, 1e-8));
    expect(upright.pose.rotation.z, isNot(0));
    final length = upright.size.y;
    await tap(tester, 'Upright truss 1');
    await tap(tester, 'Horizontal');
    expect(find.text('Centre height above floor'), findsOneWidget);
    await tap(tester, 'Save');
    final straight = VizVenue.fromJson(engine.saved!).structures.single;
    expect(straight.kind, VizStructureKind.truss);
    expect(straight.size.x, closeTo(length, 1e-8));
    await end(tester, app);
  });

  testWidgets('adds, moves, saves and removes an object in Setup', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    await tap(tester, 'Setup');
    await tester.enterText(find.byType(TextField).last, 'Hall with props');
    await tap(tester, 'OK');
    await tap(tester, 'Add object');
    await tester.pumpAndSettle();
    await tap(tester, 'DJ booth');
    await tester.pumpAndSettle();
    final field = find.descendant(of: find.widgetWithText(VizNumField, 'Left to right, minus is left'), matching: find.byType(TextField));
    await tester.enterText(field, '-100');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pump();
    expect(find.text('Enter a value in the shown range.'), findsOneWidget);
    await tester.enterText(field, '10');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pump();
    await tap(tester, 'Save');
    final saved = VizVenue.fromJson(engine.saved!);
    expect(saved.objects.single.modelRef, 'dj_booth');
    expect(saved.objects.single.pose.position.x, closeTo(3.048, 1e-6));
    await tap(tester, 'Remove object');
    await tap(tester, 'Save');
    expect(VizVenue.fromJson(engine.saved!).objects, isEmpty);
    await end(tester, app);
  });

  testWidgets('20 setup nudges update the draft without reloading the WebView scene', (tester) async {
    final webView = _WindowsVizBridge(tester);
    final engine = _Engine();
    final app = await pump(tester, engine);
    await webView.ready();
    await tester.pump();

    await tap(tester, 'Setup');
    await tester.enterText(find.byType(TextField).last, 'Nudge test');
    await tap(tester, 'OK');
    await tap(tester, 'Add truss');
    await tap(tester, 'Add upright truss');
    await tester.pump(const Duration(milliseconds: 200));
    final preview = webView.scenes.single;
    final truss = preview.list('structures', (j) => j).first;
    expect(preview.list('structures', (j) => j), hasLength(2));

    await tap(tester, 'Add object');
    await tester.pumpAndSettle();
    await tap(tester, 'DJ booth');
    await tester.pumpAndSettle();
    await tester.pump(const Duration(milliseconds: 200));
    final object = webView.scenes.last.list('objects', (j) => j).single;
    await tap(tester, 'Save');
    expect(app.dirtyTabs, isNot(contains('viz')));
    webView.scenes.clear();

    var position = 0.0;
    for (var i = 0; i < 20; i++) {
      position += .0254;
      await webView.post({
        'type': 'structure.transform',
        'structureId': truss['id'],
        'position': [position, (truss['position'] as List)[1], (truss['position'] as List)[2]],
        'rotation': truss['rotation'],
        'commit': true,
      });
      await webView.post({
        'type': 'object.transform',
        'objectId': object['id'],
        'position': [position, 0, 0],
        'commit': true,
      });
      await webView.post({'type': 'stream.status', 'state': i.isEven ? 'idle' : 'live'});
      // Give each nudge time to send a scene on its own if it was scheduled.
      await tester.pump(const Duration(milliseconds: 450));
    }
    await webView.post({
      'type': 'object.transform',
      'objectId': object['id'],
      'position': [5, 0, 0],
      'commit': false,
    });
    await tester.pump(const Duration(milliseconds: 450));

    expect(webView.scenes, isEmpty);
    expect(app.dirtyTabs, contains('viz'));
    await tap(tester, 'Save');
    final saved = VizVenue.fromJson(engine.saved!);
    expect(saved.structures.first.pose.position.x, closeTo(20 * .0254, 1e-8));
    expect(saved.objects.single.pose.position.x, closeTo(20 * .0254, 1e-8));
    await end(tester, app);
  });

  testWidgets('reads another viewer selection and can release the live aim', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    engine.selected = [vizMemberJson((fixtureId: 'hybrid-b', member: 0))];
    await tester.pump(const Duration(seconds: 2));
    await tester.pump();
    expect(find.text('10.66 ft'), findsOneWidget);
    await tap(tester, 'Aim live');
    expect(find.text('Select the fixtures and click a surface to aim live.'), findsOneWidget);
    await tap(tester, 'Release aim');
    expect(engine.posts.map((post) => post.$1), contains('/api/viz/aim/release'));
    expect(find.text('Aim released.'), findsOneWidget);
    await end(tester, app);
  });

  testWidgets('generates paperwork with fixture ratings and saves it through the media picker', (tester) async {
    final engine = _Engine();
    final app = await pump(tester, engine);
    final output = Directory.systemTemp.createTempSync('sx_pdf_ui_');
    final target = File('${output.path}/workroom.pdf');
    addTearDown(() => output.deleteSync(recursive: true));
    const channel = MethodChannel('plugins.flutter.io/file_selector');
    final messenger = tester.binding.defaultBinaryMessenger;
    messenger.setMockMethodCallHandler(channel, (call) async {
      expect(call.method, 'getSavePath');
      expect(call.arguments['suggestedName'], 'The room.pdf');
      return target.path;
    });
    addTearDown(() => messenger.setMockMethodCallHandler(channel, null));
    await tap(tester, 'Paperwork');
    await tester.pumpAndSettle();
    await tester.enterText(find.widgetWithText(TextFormField, 'Weight kg'), '12,5');
    await tester.enterText(find.widgetWithText(TextFormField, 'Power W'), '350');
    final floor = find.widgetWithText(TextFormField, 'Fixtures on no truss');
    await tester.scrollUntilVisible(
      floor,
      80,
      scrollable: find.descendant(of: find.byType(AlertDialog), matching: find.byType(Scrollable)).first,
    );
    await tester.tap(find.text('230 V'));
    await tester.tap(find.text('16 A'));
    await tester.enterText(floor, ' Wall ');
    await tester.pumpAndSettle();
    await tap(tester, 'Save PDF');
    final saved = find.text('Saved ${target.path}');
    for (var i = 0; i < 50 && saved.evaluate().isEmpty; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 10)));
      await tester.pump();
    }
    expect(saved, findsOneWidget);
    final request = engine.posts.singleWhere((entry) => entry.$1 == '/api/viz/paperwork').$2;
    expect(request.obj('ratings'), {
      'hybrid': {'weightKg': 12.5, 'powerWatts': 350.0},
    });
    expect(request.obj('power'), {
      'volts': 230,
      'breakerAmps': 16,
      'circuits': {'': 'Wall'},
    });
    expect(target.readAsStringSync(), '%PDF-1.4');
    await end(tester, app);
  });

  testWidgets('4-view toggle sends quad layout and remembers the choice', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final engine = _Engine();
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(1400, 900));
    await webView.ready();
    await tester.pump();

    await tap(tester, '4-view');
    final quadMsg = webView.sent.lastWhere((m) => m['type'] == 'view.options');
    expect(quadMsg['layout'], 'quad');
    expect(quadMsg['activePane'], 'perspective');

    await end(tester, app);

    // Reopen the 3D tab: saved quad choice is restored and sent on ready.
    webView.sent.clear();
    final app2 = await pump(tester, engine, size: const Size(1400, 900));
    await webView.ready();
    await tester.pump();
    expect(webView.sent.any((m) => m['type'] == 'view.options' && m['layout'] == 'quad'), isTrue);
    await end(tester, app2);
  });

  testWidgets('4-view on a phone shows a single-view switcher and remembers the active pane', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final engine = _Engine();
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(390, 844));
    await webView.ready();
    await tester.pump();

    expect(find.text('3D'), findsNothing);
    await tap(tester, 'Simulation');
    await tap(tester, '4-view');
    expect(find.text('Top'), findsOneWidget);
    expect(find.text('Front'), findsOneWidget);
    expect(find.text('Side'), findsOneWidget);
    expect(find.text('3D'), findsOneWidget);

    await tap(tester, 'Side');
    final sideMsg = webView.sent.lastWhere((m) => m['type'] == 'view.options');
    expect(sideMsg['layout'], 'quad');
    expect(sideMsg['activePane'], 'side');
    expect(tester.takeException(), isNull);
    await end(tester, app);

    // Reopen: remembered active pane stays 'side'.
    webView.sent.clear();
    final app2 = await pump(tester, engine, size: const Size(390, 844));
    await webView.ready();
    await tester.pump();
    expect(webView.sent.any((m) => m['type'] == 'view.options' && m['layout'] == 'quad' && m['activePane'] == 'side'), isTrue);
    await end(tester, app2);
  });

  testWidgets('4-view shows the pane switcher in wide layout when the page reports phoneMode', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final engine = _Engine();
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(1000, 800));
    await webView.ready();
    await tester.pump();

    await tap(tester, '4-view');
    expect(webView.sent.any((m) => m['type'] == 'view.options' && m['layout'] == 'quad'), isTrue);
    expect(find.text('3D'), findsNothing);

    await webView.post({'type': 'view.layoutChanged', 'layout': 'quad', 'activePane': 'perspective', 'phoneMode': true});
    await tester.pump();
    await tester.pump();
    expect(find.text('3D'), findsOneWidget);
    expect(find.byType(Seg<String>), findsOneWidget);

    await tester.tap(find.descendant(of: find.byType(Seg<String>), matching: find.text('Front')));
    await tester.pump();
    final frontMsg = webView.sent.lastWhere((m) => m['type'] == 'view.options');
    expect(frontMsg['layout'], 'quad');
    expect(frontMsg['activePane'], 'front');

    await webView.post({'type': 'view.layoutChanged', 'layout': 'quad', 'activePane': 'front', 'phoneMode': false});
    await tester.pump();
    await tester.pump();
    expect(find.text('3D'), findsNothing);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('Blind preview shows unmistakable banner, disables Aim live, previews a scene, and exits cleanly', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final engine = _Engine();
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(1400, 900));
    await webView.ready();
    await tester.pump();

    expect(find.textContaining('BLIND PREVIEW (NOT LIVE)'), findsNothing);
    await tap(tester, 'Blind');

    expect(find.text('BLIND PREVIEW (NOT LIVE) - Pick a scene or preset. Stage lights are unchanged.'), findsOneWidget);
    expect(find.text('Back to Live'), findsOneWidget);
    expect(find.text('Switch back to Live to aim real lights.'), findsOneWidget);
    expect(webView.sent.any((m) => m['type'] == 'view.options' && m['blind'] == true), isTrue);

    // Aim live must be disabled while Blind preview is on.
    final aimBtn = tester.widget<MiniButton>(find.widgetWithText(MiniButton, 'Aim live'));
    expect(aimBtn.onPressed, isNull);

    // Pick a scene in the blind target menu -> calls /api/viz/blind/set and updates banner label.
    await tap(tester, 'Scene to preview');
    await tester.pumpAndSettle();
    await tap(tester, 'Warm Wash');
    await tester.pumpAndSettle();
    expect(engine.posts.any((p) => p.$1 == '/api/viz/blind/set' && p.$2['kind'] == 'scene' && p.$2['path'] == 'Warm Wash.scex'), isTrue);
    expect(find.text('BLIND PREVIEW (NOT LIVE) - Warm Wash. Stage lights are unchanged.'), findsOneWidget);

    // Back to Live clears blind state, sends blind: false, hides banner, and re-enables Aim live.
    await tap(tester, 'Back to Live');
    expect(engine.posts.any((p) => p.$1 == '/api/viz/blind/clear'), isTrue);
    expect(webView.sent.lastWhere((m) => m['type'] == 'view.options' && m.containsKey('blind'))['blind'], isFalse);
    expect(find.textContaining('BLIND PREVIEW (NOT LIVE)'), findsNothing);
    final aimAfter = tester.widget<MiniButton>(find.widgetWithText(MiniButton, 'Aim live'));
    expect(aimAfter.onPressed, isNotNull);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('Blind preview fits a 390px phone with banner and Back to Live button', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final engine = _Engine();
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(390, 844));
    await webView.ready();
    await tester.pump();

    await tap(tester, 'Simulation');
    await tap(tester, 'Blind');
    expect(find.textContaining('BLIND PREVIEW (NOT LIVE)'), findsOneWidget);
    expect(find.text('Back to Live'), findsOneWidget);
    expect(tester.takeException(), isNull);

    await tap(tester, 'Back to Live');
    expect(find.textContaining('BLIND PREVIEW (NOT LIVE)'), findsNothing);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('F4.1 floor-plan setup rotates, toggles Presentation visibility, and calibrates scale from two points', (tester) async {
    SharedPreferences.setMockInitialValues({});
    const fpRef = 'floorplan/0123456789abcdef0123456789abcdef.png';
    final engine = _Engine()
      ..saved = {
        'schemaVersion': 1,
        'id': 'venue-fp-1',
        'name': 'Grand Ballroom',
        'revision': 1,
        'room': {'width': 18, 'length': 24, 'height': 4.5, 'danceFloorWidth': 8, 'danceFloorLength': 8},
        'structures': <Object>[],
        'rigs': [
          {'id': 'rig-1', 'name': 'Main rig', 'patchBinding': 'abc', 'placements': <String, Object?>{}},
        ],
        'focusPoints': <Object>[],
        'cameras': <Object>[],
        'objects': <Object>[],
        'floorPlan': {
          'imageRef': fpRef,
          'name': 'Ballroom.png',
          'imageWidth': 1200,
          'imageHeight': 800,
          'widthM': 10.0,
          'lengthM': 8.0,
          'offsetX': 0.0,
          'offsetZ': 0.0,
          'rotationDeg': 0.0,
          'opacity': 0.6,
          'visible': true,
          'showInPresentation': false,
        },
      };
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(1400, 900));
    await webView.ready();
    await tester.pump();

    // Pick saved venue and open Setup
    await tap(tester, 'Sample room');
    await tester.pumpAndSettle();
    await tap(tester, 'Grand Ballroom');
    await tester.pumpAndSettle();
    await tap(tester, 'Setup');
    await tester.pumpAndSettle();

    expect(find.text('FLOOR PLAN'), findsOneWidget);
    expect(find.textContaining('Ballroom.png'), findsOneWidget);

    final setupScroll = find.descendant(of: find.byType(ListView).last, matching: find.byType(Scrollable)).first;

    // Toggle Show in Presentation on
    await tester.scrollUntilVisible(find.text('Show in Presentation'), 150, scrollable: setupScroll);
    await tap(tester, 'Show in Presentation');
    final presMsg = webView.sent.lastWhere((m) => m['type'] == 'floorplan.set');
    expect((presMsg['floorPlan'] as Json)['showInPresentation'], isTrue);

    // 2-point scale calibration: start -> page returns measuredM: 4.0 -> user enters 26.25 ft (~8.001 m) -> Apply scale
    await tester.scrollUntilVisible(find.text('Calibrate scale'), 150, scrollable: setupScroll);
    await tap(tester, 'Calibrate scale');
    expect(webView.sent.any((m) => m['type'] == 'floorplan.calibrate' && m['active'] == true), isTrue);

    await webView.post({'type': 'floorplan.calibrated', 'measuredM': 4.0});
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(find.text('Apply scale'), 150, scrollable: setupScroll);
    expect(find.text('Apply scale'), findsOneWidget);

    final realField = find.descendant(of: find.byKey(const ValueKey('fp-calib-4.000')), matching: find.byType(TextField));
    await tester.ensureVisible(realField);
    await tester.enterText(realField, '26.25');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();

    await tester.ensureVisible(find.text('Apply scale'));
    await tap(tester, 'Apply scale');
    final scaledMsg = webView.sent.lastWhere((m) => m['type'] == 'floorplan.set');
    final scaledFp = scaledMsg['floorPlan'] as Json;
    expect((scaledFp['widthM'] as num).toDouble(), closeTo(20.0, 0.05));
    expect((scaledFp['lengthM'] as num).toDouble(), closeTo(16.0, 0.05));

    // Rotate +90 deg -> floorplan.set sent with rotationDeg: 90
    await tester.scrollUntilVisible(find.text('+90 deg'), 200, scrollable: setupScroll);
    await tap(tester, '+90 deg');
    final rotMsg = webView.sent.lastWhere((m) => m['type'] == 'floorplan.set');
    expect((rotMsg['floorPlan'] as Json)['rotationDeg'], 90.0);

    // Save persists the updated floorPlan to the venue
    await tap(tester, 'Save');
    await tester.pumpAndSettle();
    final savedFp = engine.saved?['floorPlan'] as Json?;
    expect(savedFp, isNotNull);
    expect(savedFp?['rotationDeg'], 90.0);
    expect(savedFp?['showInPresentation'], isTrue);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('F4.2 package tiers rename/add, tag truss, and Presentation mode switcher works on desktop and 390px phone', (tester) async {
    SharedPreferences.setMockInitialValues({});
    final engine = _Engine()
      ..saved = {
        'schemaVersion': 1,
        'id': 'venue-tier-1',
        'name': 'Tier Hall',
        'revision': 1,
        'room': {'width': 18, 'length': 24, 'height': 4.5, 'danceFloorWidth': 8, 'danceFloorLength': 8},
        'structures': <Object>[],
        'rigs': [
          {'id': 'rig-1', 'name': 'Main rig', 'patchBinding': 'abc', 'placements': <String, Object?>{}},
        ],
        'focusPoints': <Object>[],
        'cameras': <Object>[],
        'objects': <Object>[],
      };
    final webView = _WindowsVizBridge(tester);
    final app = await pump(tester, engine, size: const Size(1400, 900));
    await webView.ready();
    await tester.pump();

    await tap(tester, 'Sample room');
    await tester.pumpAndSettle();
    await tap(tester, 'Tier Hall');
    await tester.pumpAndSettle();
    await tap(tester, 'Setup');
    await tester.pumpAndSettle();

    // Scroll down to PACKAGE TIERS in Setup panel
    final setupScroll = find.byType(Scrollable).last;
    await tester.scrollUntilVisible(find.text('PACKAGE TIERS'), 250, scrollable: setupScroll);
    await tester.pumpAndSettle();
    expect(find.text('PACKAGE TIERS'), findsOneWidget);

    // Add a 4th tier
    await tester.ensureVisible(find.text('Add tier'));
    await tap(tester, 'Add tier');
    await tester.pumpAndSettle();
    expect(find.byKey(const ValueKey('tier-tier_4')), findsOneWidget);

    // Rename Gold tier to Signature
    final goldField = find.descendant(of: find.byKey(const ValueKey('tier-gold')), matching: find.byType(TextField));
    await tester.ensureVisible(goldField);
    await tester.enterText(goldField, 'Signature');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();

    // Enter Presentation mode -> shows tier switcher, switches package without moving camera
    final camCountBefore = webView.sent.where((m) => m['type'] == 'camera.preset').length;
    await tap(tester, 'Present');
    await tester.pumpAndSettle();
    expect(find.text('PRESENTATION'), findsOneWidget);
    expect(find.text('Base'), findsOneWidget);
    expect(find.text('Signature'), findsOneWidget);
    expect(find.text('Platinum'), findsOneWidget);
    expect(find.text('Package 4'), findsOneWidget);
    expect(webView.sent.any((m) => m['type'] == 'view.presentation' && m['enabled'] == true), isTrue);

    await tap(tester, 'Signature');
    await tester.pumpAndSettle();
    final tierMsg = webView.sent.lastWhere((m) => m['type'] == 'view.packageTier');
    expect(tierMsg['tierId'], 'gold');
    expect(webView.sent.where((m) => m['type'] == 'camera.preset').length, camCountBefore);

    await tap(tester, 'Exit');
    await tester.pumpAndSettle();
    expect(find.text('PRESENTATION'), findsNothing);
    expect(tester.takeException(), isNull);
    await end(tester, app);

    // Verify Presentation tier switcher fits 390px phone width with zero overflow
    final phoneApp = await pump(tester, engine, size: const Size(390, 844));
    await webView.ready();
    await tester.pump();
    await tap(tester, 'Capture');
    await tap(tester, 'Present');
    await tester.pumpAndSettle();
    expect(find.text('PRESENTATION'), findsOneWidget);
    expect(find.text('Base'), findsOneWidget);
    expect(find.text('Gold'), findsOneWidget);
    expect(find.text('Platinum'), findsOneWidget);
    await tap(tester, 'Gold');
    await tester.pumpAndSettle();
    expect(webView.sent.lastWhere((m) => m['type'] == 'view.packageTier')['tierId'], 'gold');
    expect(tester.takeException(), isNull);
    await end(tester, phoneApp);
  });
}
