import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/rt/load_in_card.dart';

import 'harness.dart';

/// A walk over two 140s (one already pan reversed in the show) and a par, run
/// the way the engine runs it.
class _Walk {
  var on = false;
  var at = -1;
  final marks = <String>['', '', ''];
  final flips = <Flip>[noFlip, noFlip, noFlip];
  static const _heads = [('1', '140 #1', 1, true), ('2', '140 #2', 17, true), ('p1', 'Par 1', 530, false)];

  Json json() => LoadInInfo(
    on: on,
    at: at,
    heads: [
      for (final (i, (id, name, addr, mover)) in _heads.indexed)
        LoadInHead(id: id, name: name, address: addr, moves: mover, canFlip: mover, mark: marks[i], flip: flips[i]),
    ],
  ).toJson();

  void install(FakeEngine e) {
    e.gets['/api/loadin'] = json();
    void answer(String path, void Function(Json) act) => e.answers[path] = (body) {
      act(body);
      e.gets['/api/loadin'] = json();
      return json();
    };
    answer('/api/loadin/start', (_) {
      on = true;
      at = 0;
      marks.fillRange(0, 3, '');
      flips.fillRange(0, 3, noFlip);
    });
    answer('/api/loadin/mark', (b) {
      marks[at] = b['mark']! as String;
      at++;
      if (at >= 3) on = false;
    });
    answer('/api/loadin/flip', (b) {
      final f = flips[at];
      flips[at] = b['axis'] == 'pan' ? (pan: !f.pan, tilt: f.tilt) : (pan: f.pan, tilt: !f.tilt);
    });
    answer('/api/loadin/go', (b) => at = b['i']! as int);
    answer('/api/loadin/end', (_) => on = false);
  }
}

FakeEngine _engine(_Walk w) {
  final e = FakeEngine({
    '/api/rig': {
      'ok': true,
      'show': 'Test',
      'heads': [
        {'id': '1', 'label': '140 #1', 'num': 1, 'is140': true, 'on': true, 'rp': false, 'rt': false},
        {'id': '2', 'label': '140 #2', 'num': 2, 'is140': true, 'on': true, 'rp': true, 'rt': false},
        {'id': '3', 'label': '140 #3', 'num': 3, 'is140': true, 'on': false, 'rp': false, 'rt': false},
      ],
      'scenes': <Object>[],
    },
    '/api/lab/safety': {
      'ok': true,
      'safety': {
        'parkedIds': ['9'],
      },
      'groups': <Object>[],
      'heads': <Object>[],
    },
  });
  e.player = true;
  w.install(e);
  e.answers['/api/rig/review'] = (body) => body.containsKey('scenes')
      ? {'ok': true, 'revision': 'reviewed', 'reviewedAt': '2026-12-07T09:00:00', 'changes': []}
      : {'ok': true, 'scenes': <String>[], 'selected': <String>[]};
  return e;
}

Widget _card(BuildContext _) => const SingleChildScrollView(child: LoadInCard());

void main() {
  testWidgets('requires the player and follows a walk from another controller', (tester) async {
    final walk = _Walk();
    final engine = _engine(walk)..player = false;
    final app = await pumpScreen(tester, engine, 'rt', _card);
    await poll(tester, app);
    expect(find.text('Start SX Player first.'), findsOneWidget);
    expect(barButton<FilledButton>(tester, 'Start the walk').onPressed, isNull);

    engine.player = true;
    walk.on = true;
    walk.at = 1;
    walk.install(engine);
    await poll(tester, app);
    expect(find.text('Head 2 of 3'), findsOneWidget);
    await tap(tester, find.text('End walk'));
    expect(walk.on, isFalse);
    await finish(tester, app);
  });

  testWidgets('walks each head, marks it, flips it and parks the dead one', (tester) async {
    final w = _Walk();
    final e = _engine(w);
    final app = await pumpScreen(tester, e, 'rt', _card);
    await poll(tester, app);
    expect(barButton<FilledButton>(tester, 'Start the walk').onPressed, isNotNull);

    await tap(tester, find.widgetWithText(FilledButton, 'Start the walk'));
    expect(find.text('Head 1 of 3'), findsOneWidget);
    expect(find.text('Universe 1, address 1'), findsOneWidget);
    expect(find.textContaining('If it turns the other way'), findsOneWidget);
    await tap(tester, find.widgetWithText(FilledButton, 'OK'));

    // #2 turns the wrong way: flip its pan, live
    expect(find.text('140 #2'), findsOneWidget);
    await tap(tester, find.text('Flip Pan'));
    expect(w.flips[1], (pan: true, tilt: false));
    expect(find.text('Pan flipped'), findsOneWidget);
    await tap(tester, find.widgetWithText(FilledButton, 'OK'));

    // the par has no pan or tilt to flip, and is dead
    expect(find.text('Universe 2, address 18'), findsOneWidget);
    expect(find.text('Flip Pan'), findsNothing);
    expect(find.textContaining('If it turns the other way'), findsNothing);
    await tap(tester, find.widgetWithText(FilledButton, 'Dead'));

    expect(w.on, isFalse);
    expect(find.text('Walked 3 of 3 heads: 2 OK. Dead: Par 1. To flip: 140 #2.'), findsOneWidget);
    expect(find.widgetWithText(FilledButton, 'Walk again'), findsOneWidget);

    // parking keeps the heads already parked
    await tap(tester, find.text('Park dead heads'));
    expect(e.posts.last.path, '/api/lab/safety/park');
    expect(e.posts.last.body, {
      'parkedIds': ['9', 'p1'],
    });
    await finish(tester, app);
  });

  testWidgets('saving the flips goes through Tonight\'s Rig review', (tester) async {
    final w = _Walk()
      ..marks.setAll(0, ['ok', 'ok', 'ok'])
      ..flips[1] = (pan: true, tilt: true);
    final e = _engine(w);
    final app = await pumpScreen(tester, e, 'rt', _card);

    await tap(tester, find.text('Save flips'));
    await tap(tester, find.text('Review selected'));
    await tap(tester, find.text('Save selected'));

    expect(e.posts.single.path, '/api/rig/apply');
    // #2 was pan reversed already, so the walk's pan flip puts it back to
    // normal; tilt is new. Heads not hung stay as they are.
    expect(e.posts.single.body, {
      'heads': ['1', '2'],
      'flip': {
        '2': {'pan': false, 'tilt': true},
      },
      'review': 'reviewed',
      'reviewedAt': '2026-12-07T09:00:00',
      'scenes': <String>[],
      'allMovers': <String>[],
    });
    await finish(tester, app);
  });

  testWidgets('Back and a head chip move the walk; End walk stops it', (tester) async {
    final w = _Walk();
    final e = _engine(w);
    final app = await pumpScreen(tester, e, 'rt', _card);
    await poll(tester, app);
    await tap(tester, find.widgetWithText(FilledButton, 'Start the walk'));
    expect(find.text('Back'), findsOneWidget);
    await tap(tester, find.text('3'));
    expect(find.text('Head 3 of 3'), findsOneWidget);
    await tap(tester, find.text('Back'));
    expect(find.text('Head 2 of 3'), findsOneWidget);
    await tap(tester, find.text('End walk'));
    expect(w.on, isFalse);
    expect(find.widgetWithText(FilledButton, 'Start the walk'), findsOneWidget);
    await finish(tester, app);
  });
}
