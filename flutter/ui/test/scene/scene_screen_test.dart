import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/scene/scene_screen.dart';
import 'package:sx_studio/theme.dart';
import 'package:sx_studio/widgets/head_map.dart';

import 'scene_fixture.dart';

void main() {
  late List<Sent> sent;
  late AppState app;

  // what the fake engine's status says, and how often the scenes were read
  var sxOpen = false, queueDone = '';
  var listReads = 0, sceneReads = 0;

  // the show's 2D view, null for a show without one; and a change to the scene
  Map<String, Object?>? view2d;
  void Function(Map<String, Object?> scene)? sceneEdit;
  setUp(() {
    view2d = null;
    sceneEdit = null;
  });

  Map<String, Object? Function(Map<String, Object?>)> engine() => {
    '/api/sx': (_) => {
      'ok': true,
      'open': sxOpen,
      'q': {
        if (queueDone.isNotEmpty) 'done': {'at': queueDone},
      },
    },
    '/api/scenes': (_) => {
      'reads': ++listReads,
      'ok': true,
      'show': '/show',
      'scenes': [
        {'file': 'TEST SCENE.scex', 'name': 'TEST SCENE', 'steps': 3, 'heads': 2, 'used': [], 'trimmed': false, 'at': ''},
        {
          'file': 'OTHER.scex',
          'name': 'OTHER',
          'steps': 1,
          'heads': 1,
          'used': ['PAGE: OTHER'],
          'trimmed': true,
          'at': '',
        },
      ],
    },
    '/api/scene': (q) {
      sceneReads++;
      return sceneJson('${q['f']}')..also(sceneEdit);
    },
    if (view2d != null) '/api/scene/view2d': (_) => view2d,
    '/api/scene/backups': (_) => {'ok': true, 'file': 'TEST SCENE.scex', 'backups': []},
    '/api/scene/impact': (_) => {
      'ok': true,
      'show': '/show',
      'roomAim': true,
      'beamLooks': 'Saved Looks have no source link in this show format.',
      'items': [
        {'area': 'Cue', 'detail': 'Dinner, Main'},
      ],
    },
    '/api/scene/policy': (body) => {'ok': true, 'show': '/show', 'roomAim': body['roomAim'], 'items': []},
    '/api/scene/save': (_) => {'ok': true, 'out': '  CHANGED  TEST SCENE: 1 value'},
    '/api/live/start': (_) => {'ok': true, 'test': true, 'iface': ''},
    '/api/live/out': (_) => {'ok': true},
    '/api/live/stop': (_) => {'ok': true},
  };

  Future<void> pumpScreen(WidgetTester tester) async {
    tester.view.physicalSize = const Size(1300, 2400);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    sent = [];
    sxOpen = false;
    queueDone = '';
    listReads = sceneReads = 0;
    app = AppState(fakeEngine(sent, engine()), tab: 'scene');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(body: Builder(builder: (c) => SceneScreen(c))),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  Future<void> finish(WidgetTester tester) async {
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  }

  Future<void> openScene(WidgetTester tester) async {
    await tester.tap(find.text('TEST SCENE'));
    await tester.pumpAndSettle();
  }

  testWidgets('lists the scenes and finds by button', (tester) async {
    await pumpScreen(tester);
    expect(find.text('2 scenes · tap one to open it'), findsOneWidget);
    expect(find.text('trimmed tonight'), findsOneWidget);
    await tester.enterText(find.byType(TextField), 'page: oth');
    await tester.pump();
    expect(find.text('TEST SCENE'), findsNothing);
    expect(find.text('OTHER'), findsOneWidget);
    await finish(tester);
  });

  testWidgets('an edit marks the tab dirty and the save sends only it, with the sha', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    expect(find.text('STEPS'), findsOneWidget);
    expect(app.dirtyTabs, isEmpty);

    // Spot 1 is picked when the scene opens; its dimmer in step 1 is 255.
    await tester.enterText(find.widgetWithText(TextField, '255').first, '10');
    await tester.pump();
    expect(app.dirtyTabs, contains('scene'));
    expect(find.text('1 value. Only that is changed in the file.'), findsOneWidget);
    expect(find.text('Not saved yet'), findsOneWidget);

    await tester.tap(find.text('Save scene'));
    await tester.pumpAndSettle();
    final save = sent.singleWhere((s) => s.path == '/api/scene/save').body;
    expect(save['scene'], 'TEST SCENE.scex');
    expect(save['sha'], 'abc123');
    expect((save['steps'] as List).first, {
      'src': 0,
      'set': [
        {'fx': '1', 'ix': 0, 'v': 10},
      ],
    });
    // The scene is read again after the save and matches the show.
    expect(app.dirtyTabs, isEmpty);
    await finish(tester);
  });

  testWidgets('undo puts the scene back', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await tester.tap(find.text('Copy step'));
    await tester.pump();
    expect(find.text('3 to 4 steps. Only that is changed in the file.'), findsOneWidget);
    await tester.tap(find.text('Undo changes'));
    await tester.pump();
    expect(find.text('Matches the show.'), findsOneWidget);
    expect(app.dirtyTabs, isEmpty);
    await finish(tester);
  });

  testWidgets('scene impact shows a cue and updates only the Room Aim policy', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await tester.tap(find.text('What touches this scene'));
    await tester.pumpAndSettle();
    expect(find.text('Dinner, Main'), findsOneWidget);
    await tester.tap(find.widgetWithText(SwitchListTile, 'Apply Room Aim'));
    await tester.pumpAndSettle();
    expect(sent.singleWhere((s) => s.path == '/api/scene/policy').body, {'f': 'TEST SCENE.scex', 'show': '/show', 'roomAim': false});
    expect(tester.widget<SwitchListTile>(find.byType(SwitchListTile)).value, isFalse);
    expect(app.dirtyTabs, isEmpty);
    await finish(tester);
  });

  Future<void> startPreview(WidgetTester tester) async {
    await tester.tap(find.text('Show on the lights'));
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(sent.where((s) => s.path == '/api/live/start'), hasLength(1));
    expect(find.text('TEST - no real output'), findsOneWidget);
  }

  int stops() => sent.where((s) => s.path == '/api/live/stop').length;

  testWidgets('leaving the tab stops the preview', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await startPreview(tester);
    expect(stops(), 0);
    app.go('home');
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 100));
    expect(stops(), 1);
    await finish(tester);
  });

  testWidgets('leaving the scene stops the preview', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await startPreview(tester);
    await tester.tap(find.text('All scenes'));
    await tester.pumpAndSettle();
    expect(stops(), 1);
    expect(find.text('TEST SCENE'), findsOneWidget);
    await finish(tester);
  });

  testWidgets('leaving with unsaved edits asks first', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await tester.tap(find.text('Copy step'));
    await tester.pump();
    await tester.tap(find.text('All scenes'));
    await tester.pumpAndSettle();
    expect(find.text('Leave this scene?'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(find.text('STEPS'), findsOneWidget);
    expect(app.dirtyTabs, contains('scene'));
    await finish(tester);
  });

  testWidgets('another tab can ask for a scene', (tester) async {
    await pumpScreen(tester);
    app.openFile('scene', 'OTHER.scex');
    await tester.pumpAndSettle();
    expect(find.text('OTHER'), findsOneWidget);
    expect(find.text('STEPS'), findsOneWidget);
    await finish(tester);
  });

  testWidgets('asked for another scene with unsaved edits, it asks first', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await tester.tap(find.text('Copy step'));
    await tester.pump();

    app.openFile('scene', 'OTHER.scex');
    await tester.pumpAndSettle();
    expect(find.text('Leave this scene?'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(find.text('TEST SCENE'), findsOneWidget);
    expect(app.dirtyTabs, contains('scene'));

    app.openFile('scene', 'OTHER.scex');
    await tester.pumpAndSettle();
    await tester.tap(find.text('Leave it'));
    await tester.pumpAndSettle();
    expect(find.text('OTHER'), findsOneWidget);
    expect(app.dirtyTabs, isEmpty);
    await finish(tester);
  });

  testWidgets('queue updates the index and keeps a draft when the open scene changed', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await tester.tap(find.text('Copy step'));
    await tester.pump();
    expect((listReads, sceneReads), (1, 1));

    // ShowXpress closing alone leaves the Scene Editor as it is
    sxOpen = true;
    await app.refresh();
    sxOpen = false;
    await app.refresh();
    await tester.pumpAndSettle();
    expect((listReads, sceneReads), (1, 1));

    sceneEdit = (scene) => scene['sha'] = 'changed-on-disk';
    queueDone = '2026-11-25T01:30:00';
    await app.refresh();
    await tester.pumpAndSettle();
    expect((listReads, sceneReads), (2, 2));
    expect(find.text('Leave this scene?'), findsNothing);
    expect(find.text('TEST SCENE'), findsOneWidget);
    expect(find.text('Scene changed on disk'), findsOneWidget);
    expect(app.dirtyTabs, {'scene'});
    await tester.tap(find.text('Compare'));
    await tester.pumpAndSettle();
    expect(find.text('Compare scene versions'), findsOneWidget);
    await tester.tap(find.text('Keep editing'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Reload saved scene'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Reload').last);
    await tester.pumpAndSettle();
    expect(find.text('Scene changed on disk'), findsNothing);
    expect(app.dirtyTabs, isEmpty);
    await finish(tester);
  });

  testWidgets('a save shows what changed in the result card', (tester) async {
    await pumpScreen(tester);
    await openScene(tester);
    await tester.enterText(find.widgetWithText(TextField, '255').first, '10');
    await tester.pump();
    await tester.tap(find.text('Save scene'));
    await tester.pumpAndSettle();
    expect(find.text('Scene saved'), findsOneWidget);
    expect(find.text('TEST SCENE: 1 value'), findsOneWidget);
    expect(find.text('Open ShowXpress to check it.'), findsOneWidget);
    await finish(tester);
  });

  testWidgets('a look made on the Looks tab makes the list read again', (tester) async {
    await pumpScreen(tester);
    expect(listReads, 1);
    app.sceneMade('NEW LOOK.scex');
    await tester.pumpAndSettle();
    expect(listReads, 2);
    await finish(tester);
  });

  testWidgets('heads are picked on the 2D view by default, the list is one click away', (tester) async {
    view2d = {
      'heads': [
        {'id': '1', 'name': 'Spot 1', 'model': 'Spot', 'x': 100, 'y': 40},
        {'id': '9', 'name': 'Wash', 'model': 'Wash', 'x': 250, 'y': 40},
        {'id': '2', 'name': 'Spot 2', 'model': 'Spot', 'x': 400, 'y': 40},
      ],
    };
    HeadPickMode.shared.pick(true);
    await pumpScreen(tester);
    await openScene(tester);
    expect(find.byKey(const ValueKey('head-map')), findsOneWidget);
    expect(find.byKey(const ValueKey('head-map-1')), findsOneWidget);
    // A fixture the scene doesn't have is on the map for orientation, not to pick.
    expect(find.byKey(const ValueKey('head-map-9')), findsNothing);
    expect(find.textContaining('Spot 1 · step 1'), findsOneWidget);

    await tester.tap(find.byKey(const ValueKey('head-map-2')));
    await tester.pump();
    expect(find.textContaining('Spot 1, Spot 2 · step 1'), findsOneWidget);

    // A box round head 2 alone picks just it.
    final two = tester.getCenter(find.byKey(const ValueKey('head-map-2')));
    final g = await tester.startGesture(two + const Offset(-40, -16), kind: PointerDeviceKind.mouse);
    for (var i = 1; i <= 8; i++) {
      await g.moveTo(two + Offset(-40 + 10.0 * i, -16 + 4.0 * i));
      await tester.pump();
    }
    await g.up();
    await tester.pump();
    expect(find.textContaining('Spot 2 · step 1'), findsOneWidget);
    expect(find.textContaining('Spot 1, Spot 2'), findsNothing);

    await tester.tap(find.byKey(const ValueKey('head-pick-list')));
    await tester.pump();
    expect(find.byKey(const ValueKey('head-map')), findsNothing);
    expect(find.text('DMX 11'), findsOneWidget);
    await tester.tap(find.byKey(const ValueKey('head-pick-2d')));
    await tester.pump();
    expect(find.byKey(const ValueKey('head-map')), findsOneWidget);
    await finish(tester);
  });

  testWidgets('a show without a 2D view keeps the head list, with no switch', (tester) async {
    HeadPickMode.shared.pick(true);
    await pumpScreen(tester);
    await openScene(tester);
    expect(find.byKey(const ValueKey('head-map')), findsNothing);
    expect(find.byKey(const ValueKey('head-pick-list')), findsNothing);
    expect(find.text('DMX 11'), findsOneWidget);
    await finish(tester);
  });

  testWidgets('a color wheel value shows its color next to the named range', (tester) async {
    sceneEdit = (scene) {
      final models = scene['models']! as Map<String, Object?>;
      final spot = models['Spot']! as Map<String, Object?>;
      (spot['ranges']! as Map<String, Object?>)['color'] = [
        {'n': 'white', 'lo': 0, 'hi': 3},
        {'n': 'red', 'lo': 4, 'hi': 7},
        {'n': 'right_rotate', 'lo': 188, 'hi': 219},
      ];
      final step = (scene['steps']! as List).first as Map<String, Object?>;
      final fx = (step['fx']! as List).first as Map<String, Object?>;
      (fx['ch']! as List).add([2, 'color', 6, 0]);
    };
    await pumpScreen(tester);
    await openScene(tester);
    final box = find.byKey(const ValueKey('scene-color-swatch'));
    expect(box, findsOneWidget);
    BoxDecoration deco() => tester.widget<Container>(box).decoration! as BoxDecoration;
    expect(deco().color, const Color(0xffff0000));

    await tester.enterText(find.widgetWithText(TextField, '6'), '200');
    await tester.pump();
    expect(deco().color, isNull);
    expect(deco().gradient, isA<SweepGradient>());
    await tester.enterText(find.widgetWithText(TextField, '200'), '100');
    await tester.pump();
    expect(deco().color, isNull);
    expect(deco().gradient, isNull);
    await finish(tester);
  });
}

extension<T> on T {
  T also(void Function(T)? f) {
    f?.call(this);
    return this;
  }
}
