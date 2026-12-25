import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/rig/room_grid.dart';
import 'package:sx_studio/screens/rt/rt_screen.dart';
import 'package:sx_studio/widgets/sx_widgets.dart';

import 'harness.dart';

const _towers = {'tl': 'Top left', 'tm': 'Top middle', 'tr': 'Top right', 'bl': 'Bottom left', 'bm': 'Bottom middle', 'br': 'Bottom right'};

/// Four 140s, two solid and two flashing, nothing placed yet.
FakeEngine _engine() => FakeEngine({
  '/api/rt': {
    'ok': true,
    'show': 'Test',
    'saved': null,
    'extra': false,
    'install': {'scene': true, 'old': false, 'button': true, 'setupPage': 1, 'where': ''},
    'heads': [
      for (final (i, look) in ['Red', 'Blue', 'White', 'Green'].indexed)
        {'id': '${i + 1}', 'num': i + 1, 'label': '140 #${i + 1}', 'look': look, 'hex': 'ff0000', 'flash': i >= 2},
    ],
    'slots': [
      for (final t in _towers.entries)
        for (final side in ['Left', 'Right'])
          {'key': '${t.key}-${side[0].toLowerCase()}', 'tower': t.key, 'towerName': t.value, 'side': side, 'x': 0, 'y': 0, 'extra': t.key.endsWith('m')},
    ],
    'assign': <String, Object?>{},
  },
});

/// Taps an empty spot (in tree order: tl-l, tl-r, tm-l, tm-r, tr-l, ...)
/// and picks head #[num] in the dialog.
Future<void> _place(WidgetTester tester, int spot, int num) async {
  await tap(tester, find.text('tap to set').at(spot));
  await tap(tester, find.descendant(of: find.byType(AlertDialog), matching: find.text('#$num')));
}

void main() {
  testWidgets('the 390 px footer uses a compact label and still reviews the map', (tester) async {
    final engine = _engine();
    engine.gets['/api/rt']!['assign'] = {'tl-l': '1'};
    final app = await pumpScreen(tester, engine, 'rt', RtScreen.new);
    tester.view.physicalSize = const Size(390, 844);
    await tester.pumpAndSettle();
    final review = find.widgetWithText(FilledButton, 'Review map');
    expect(review, findsOneWidget);
    expect(tester.takeException(), isNull);
    await tap(tester, review);
    expect(find.text('Review map changes'), findsOneWidget);
    expect(engine.posts, isEmpty);
    await finish(tester, app);
  });

  testWidgets('Studio shows placement alternatives and skips reading a legacy map', (tester) async {
    final engine = _engine()..workspace = const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'studio', path: 'show.sxshow');
    final app = await pumpScreen(tester, engine, 'rt', RtScreen.new);
    expect(engine.reads['/api/rt'], isNull);
    expect(find.text("Open Tonight's Rig"), findsOneWidget);
    expect(find.text('Open 3D View'), findsOneWidget);
    expect(find.textContaining('ShowXpress'), findsNothing);
    await finish(tester, app);
  });

  testWidgets('Rig Test help explains RIG ID without playing it', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'rt', RtScreen.new);
    await tap(tester, find.byTooltip('Rig Test controls'));
    expect(find.textContaining('Gives each 140 mover a distinct look'), findsOneWidget);
    expect(find.byType(AlertDialog), findsOneWidget);
    expect(e.posts, isEmpty);
    await tap(tester, find.text('Got it'));
    await finish(tester, app);
  });

  testWidgets('placing heads and saving sends the spots', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'rt', RtScreen.new);
    expect(barButton<FilledButton>(tester, 'Review map changes').onPressed, isNull);

    await _place(tester, 0, 3);
    expect(app.dirtyTabs, {'rt'});
    // #3 moved from the spare heads onto the truss
    expect(find.text('White flashing'), findsNWidgets(2));

    // the same head on another spot leaves the first one
    await _place(tester, 0, 3); // tl-r is now the first empty spot
    await _place(tester, 3, 1); // tr-l: tl-l, tm-l, tm-r come first
    await tap(tester, find.widgetWithText(FilledButton, 'Review map changes'));
    await tap(tester, find.text('Save to 2D view'));

    expect(e.posts.single.path, '/api/rt/apply');
    expect(e.posts.single.body, {
      'assign': {'tl-r': '3', 'tr-l': '1'},
      'extra': false,
      'rig': true,
    });
    // the tabs that show the rig read the show again (old `R=null;S=null;H=null`)
    expect(app.sxCloses, 1);
    await finish(tester, app);
  });

  testWidgets('an out of date RIG ID turns saving off until it is updated', (tester) async {
    final e = _engine();
    final install = e.gets['/api/rt']!['install']! as Map;
    e.gets['/api/rt']!['install'] = {...install, 'old': true};
    final app = await pumpScreen(tester, e, 'rt', RtScreen.new);
    await _place(tester, 0, 3);
    expect(barButton<FilledButton>(tester, 'Review map changes').onPressed, isNull);
    expect(find.textContaining('Update RIG ID first'), findsOneWidget);

    e.gets['/api/rt']!['install'] = install;
    await tap(tester, find.text('Update RIG ID'));
    expect(e.posts.single.path, '/api/rt/install');
    await _place(tester, 0, 3);
    expect(find.textContaining('Update RIG ID first'), findsNothing);
    expect(barButton<FilledButton>(tester, 'Review map changes').onPressed, isNotNull);
    await finish(tester, app);
  });

  testWidgets('middle towers count only for a bigger event', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'rt', RtScreen.new);

    await tap(tester, find.textContaining('Bigger event'));
    await _place(tester, 2, 2); // tm-l
    await tap(tester, find.textContaining('Also update'));
    await tap(tester, find.widgetWithText(FilledButton, 'Review map changes'));
    await tap(tester, find.text('Save to 2D view'));
    expect(e.posts.single.body, {
      'assign': {'tm-l': '2'},
      'extra': true,
      'rig': false,
    });

    // with the middle towers off again, nothing is on a truss
    await tap(tester, find.textContaining('Bigger event'));
    await _place(tester, 2, 2);
    await tap(tester, find.textContaining('Bigger event'));
    expect(find.text('Put at least one mover on a truss or the grid.'), findsOneWidget);
    expect(barButton<FilledButton>(tester, 'Review map changes').onPressed, isNull);
    await finish(tester, app);
  });

  testWidgets('reads the show again when ShowXpress closes or the queue saves', (tester) async {
    final e = _engine()..sxOpen = true;
    final app = await pumpScreen(tester, e, 'rt', RtScreen.new);
    await checkReloads(tester, e, app, 'rt', '/api/rt', () => _place(tester, 0, 1));
    expect(find.text('tap to set'), findsNWidgets(12));
    await finish(tester, app);
  });

  testWidgets('a head placed anywhere on the 2D view grid saves as a free spot', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'rt', RtScreen.new);

    // pick #2 from the not hung list under the grid, then tap the middle of the room
    await tester.ensureVisible(find.byType(RoomGrid));
    await tap(tester, find.text('#2').last);
    expect(find.textContaining('#2 (Blue) picked'), findsOneWidget);
    await tester.tapAt(tester.getCenter(find.byType(RoomGrid)));
    await tester.pump();
    expect(app.dirtyTabs, {'rt'});
    expect(find.text('Elsewhere on the grid: #2'), findsOneWidget);

    // Not hung takes it off again; placing it once more and saving sends the place
    await tap(tester, find.widgetWithText(MiniButton, 'Not hung'));
    expect(find.text('Elsewhere on the grid: #2'), findsNothing);
    await tap(tester, find.text('#2').last);
    await tester.tapAt(tester.getCenter(find.byType(RoomGrid)));
    await tester.pump();
    await tap(tester, find.widgetWithText(FilledButton, 'Review map changes'));
    await tap(tester, find.text('Save to 2D view'));
    expect(e.posts.single.body, {
      'assign': <String, String>{},
      'extra': false,
      'rig': true,
      'free': [
        {'id': '2', 'x': 448, 'y': 296},
      ],
    });
    await finish(tester, app);
  });
}
