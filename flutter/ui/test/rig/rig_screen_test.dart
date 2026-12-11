import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/rig/rig_screen.dart';
import 'package:sx_studio/screens/rig/room_grid.dart';
import 'package:sx_studio/widgets/sx_widgets.dart';

import 'harness.dart';

Map<String, Object?> _head(String id, int num, bool is140, {bool on = true, bool rp = false}) => {
  'id': id,
  'label': '${is140 ? 140 : 251} #$num',
  'num': num,
  'is140': is140,
  'on': on,
  'rp': rp,
  'rt': false,
};

/// Three 140s (#3 not hung, #2 pan reversed) and one 251, and a chase that
/// lights #1 then #3.
FakeEngine _engine() =>
    FakeEngine({
        '/api/rig': {
          'ok': true,
          'show': 'Test',
          'heads': [_head('1', 1, true), _head('2', 2, true, rp: true), _head('3', 3, true, on: false), _head('9', 1, false)],
          'scenes': [
            {
              'file': 'chase.scex',
              'name': 'CHASE',
              'titles': ['CHASE'],
              'trimmed': false,
              'edited': false,
              'groups': [
                [0],
                [1],
              ],
              'steps': [
                {
                  'cs': 50,
                  'lit': ['1'],
                  'other': false,
                },
                {
                  'cs': 50,
                  'lit': ['3'],
                  'other': false,
                },
              ],
            },
          ],
        },
      })
      ..answers['/api/rig/review'] = (body) => body.containsKey('scenes')
          ? {'ok': true, 'revision': 'reviewed', 'reviewedAt': '2026-12-03T09:00:00', 'changes': []}
          : {
              'ok': true,
              'scenes': ['scenes/chase.scex'],
              'selected': ['scenes/chase.scex'],
            };

Future<void> _reviewAndSave(WidgetTester tester) async {
  await tap(tester, find.widgetWithText(FilledButton, 'Review rig changes'));
  await tap(tester, find.text('Review selected'));
  await tap(tester, find.text('Save selected'));
}

Map<String, Object?> _place(String id, int? x, int? y, {bool hung = true}) => {'id': id, 'label': id, 'x': x, 'y': y, 'h': 9, 'hung': hung};

void main() {
  testWidgets('room layout without a linked venue only shows the heads; nothing to save', (tester) async {
    final e = _engine();
    e.gets['/api/rig/places'] = {
      'ok': true,
      'unlinked': true,
      'heads': [_place('1', 786, 0), _place('2', 896, 0), _place('3', null, null, hung: false), _place('9', 0, 0)],
    };
    final app = await pumpScreen(tester, e, 'rig', RigScreen.new);
    expect(find.text('Room layout (SX Studio 3D)'), findsOneWidget);
    expect(find.textContaining('Link a venue in 3D View'), findsOneWidget);
    expect(find.widgetWithText(MiniButton, 'Tidy up'), findsNothing);

    // tapping a head and a new spot moves nothing: ShowXpress's 2D view is set in Rig Test
    final g = tester.getRect(find.byType(RoomGrid));
    await tester.tapAt(roomGridAt(g, 786, 0));
    await tester.pumpAndSettle();
    await tester.tapAt(g.topLeft + Offset(g.width / 4, g.height / 2));
    await tester.pumpAndSettle();
    expect(app.dirtyTabs, isEmpty);
    await finish(tester, app);
  });

  testWidgets('ticking a head and reversing one saves both together', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'rig', RigScreen.new);
    expect(app.dirtyTabs, isEmpty);
    expect(barButton<FilledButton>(tester, 'Review rig changes').onPressed, isNull);
    // #3 is not hung, so the chase loses its second step
    expect(find.text('1 of 2 steps', findRichText: true), findsOneWidget);

    await tap(tester, find.textContaining('#3', findRichText: true).first);
    expect(app.dirtyTabs, {'rig'});
    expect(find.text('all 2 steps', findRichText: true), findsOneWidget);

    // pan on #1 (the first "pan" is in the 140 group)
    await tap(tester, find.text('pan').first);
    await _reviewAndSave(tester);

    expect(e.posts.single.path, '/api/rig/apply');
    expect(e.posts.single.body, {
      'heads': ['1', '2', '3', '9'],
      'flip': {
        '1': {'pan': true, 'tilt': false},
        '2': {'pan': true, 'tilt': false},
      },
      'review': 'reviewed',
      'reviewedAt': '2026-12-03T09:00:00',
      'scenes': ['scenes/chase.scex'],
      'allMovers': <String>[],
    });
    // the save reloads what the engine has, which matches again
    expect(app.dirtyTabs, isEmpty);
    // and the tabs that show the rig read the show again (old `S=null;H=null`)
    expect(app.sxCloses, 1);
    await finish(tester, app);
  });

  testWidgets('connected grid saves exact feet and the venue revision', (tester) async {
    final e = _engine();
    e.gets['/api/rig/places'] = {
      'ok': true,
      'layout': {
        'venueId': 'hall',
        'venueName': 'Hall',
        'rigId': 'main',
        'revision': 8,
        'room': {'width': 18.288, 'length': 24.384, 'height': 4.572, 'danceFloorWidth': 10, 'danceFloorLength': 12},
      },
      'heads': [
        {
          ..._place('1', 448, 296),
          'positionFeet': [0.125, 9, -.125],
        },
      ],
    };
    final app = await pumpScreen(tester, e, 'rig', RigScreen.new);
    expect(app.vizScene.venueId, 'hall');
    await tester.tapAt(tester.getCenter(find.byType(RoomGrid)));
    await tester.pumpAndSettle();
    final field = find.descendant(of: find.byKey(const ValueKey('1-height')), matching: find.byType(TextField));
    await tester.enterText(field, '10.25');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    await _reviewAndSave(tester);
    final body = e.posts.single.body;
    expect(body['layout'], {'venueId': 'hall', 'rigId': 'main', 'revision': 8});
    expect(body['places'], [
      {
        'id': '1',
        'x': 448,
        'y': 296,
        'h': 10.25,
        'positionFeet': [.125, 10.25, -.125],
      },
    ]);
    await finish(tester, app);
  });

  testWidgets('Undo puts the saved rig back; no heads ticked means no save', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'rig', RigScreen.new);

    await tap(tester, find.widgetWithText(MiniButton, 'None').first);
    await tap(tester, find.widgetWithText(MiniButton, 'None').last);
    expect(find.text('0 of 3 hung'), findsOneWidget);
    expect(barButton<FilledButton>(tester, 'Review rig changes').onPressed, isNull);
    expect(find.text('Tick at least one head.'), findsOneWidget);

    await tap(tester, find.widgetWithText(OutlinedButton, 'Undo'));
    expect(find.text('2 of 3 hung'), findsOneWidget);
    expect(app.dirtyTabs, isEmpty);
    expect(e.posts, isEmpty);
    await finish(tester, app);
  });

  testWidgets('reads the show again when ShowXpress closes or the queue saves', (tester) async {
    final e = _engine()..sxOpen = true;
    final app = await pumpScreen(tester, e, 'rig', RigScreen.new);
    await tap(tester, find.textContaining('#3', findRichText: true).first);
    e.queueRan = '2026-12-11T01:00:00';
    await poll(tester, app);
    expect(app.dirtyTabs, {'rig'});
    await tap(tester, find.text('Refresh').first);
    expect(find.text("Refresh Tonight's Rig?"), findsOneWidget);
    await tap(tester, find.text('Cancel').last);
    expect(app.dirtyTabs, {'rig'});
    await tap(tester, find.text('Refresh').first);
    await tap(tester, find.text('Discard and refresh'));
    expect(app.dirtyTabs, isEmpty);
    expect(find.text('2 of 3 hung'), findsOneWidget);
    await finish(tester, app);
  });

  testWidgets('Tidy up arranges crowded heads into _moved without saving, keeps height and spread heads, and Undo reverts', (tester) async {
    final e = _engine();
    e.gets['/api/rig/places'] = {
      'ok': true,
      'layout': {
        'venueId': 'hall',
        'venueName': 'Hall',
        'rigId': 'main',
        'revision': 4,
        'room': {'width': 18.288, 'length': 24.384, 'height': 4.572, 'danceFloorWidth': 10, 'danceFloorLength': 12},
      },
      'heads': [
        // Two crowded 140s in the center (custom height 12 ft on #1), one spaced-out 251 in the corner
        {
          'id': '1',
          'label': '140 #1',
          'x': 448,
          'y': 296,
          'h': 12,
          'hung': true,
          'positionFeet': [0.0, 12.0, 0.0],
        },
        {
          'id': '2',
          'label': '140 #2',
          'x': 456,
          'y': 296,
          'h': 9,
          'hung': true,
          'positionFeet': [1.0, 9.0, 0.0],
        },
        {
          'id': '9',
          'label': '251 #1',
          'x': 64,
          'y': 64,
          'h': 10,
          'hung': true,
          'positionFeet': [-25.0, 10.0, -35.0],
        },
      ],
    };
    final app = await pumpScreen(tester, e, 'rig', RigScreen.new);
    final tidyBtn = find.widgetWithText(MiniButton, 'Tidy up');
    expect(tidyBtn, findsOneWidget);

    await tap(tester, tidyBtn);
    expect(app.dirtyTabs, {'rig'});
    expect(e.posts, isEmpty);
    expect(find.text('Arranged 2 heads in rows. Drag them to where they really hang, then Save.'), findsOneWidget);

    // Undo discards the tidy changes and clears the note
    await tap(tester, find.widgetWithText(OutlinedButton, 'Undo'));
    expect(app.dirtyTabs, isEmpty);
    expect(find.textContaining('Arranged'), findsNothing);

    // Tidy up again and Save -> only the 2 crowded heads are sent, preserving height 12 on #1
    await tap(tester, tidyBtn);
    await _reviewAndSave(tester);
    final body = e.posts.single.body;
    final sentPlaces = (body['places']! as List).cast<Map<String, Object?>>();
    expect(sentPlaces.map((p) => p['id']), unorderedEquals(['1', '2']));
    final p1 = sentPlaces.firstWhere((p) => p['id'] == '1');
    final p2 = sentPlaces.firstWhere((p) => p['id'] == '2');
    expect(p1['h'], 12.0);
    expect(p1['positionFeet'], [-3.0, 12.0, 0.0]);
    expect(p2['h'], 9.0);
    expect(p2['positionFeet'], [3.0, 9.0, 0.0]);

    // When no heads are hung, Tidy up is hidden
    await tap(tester, find.widgetWithText(MiniButton, 'None').first);
    await tap(tester, find.widgetWithText(MiniButton, 'None').last);
    expect(find.widgetWithText(MiniButton, 'Tidy up'), findsNothing);
    await finish(tester, app);
  });
}
