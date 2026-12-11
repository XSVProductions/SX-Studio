import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/skip/skip_screen.dart';

import 'harness.dart';

Map<String, Object?> _head(String id, int num, bool is140, bool on) => {'id': id, 'label': '${is140 ? 140 : 251} #$num', 'num': num, 'is140': is140, 'on': on};

/// Two 140s of three in SKIP FLASH, and one 251 not in it.
FakeEngine _engine() => FakeEngine({
  '/api/skip': {
    'ok': true,
    'show': 'Test',
    'scene': 'skip.scex',
    'stepCs': 10,
    'unknown': 0,
    'heads': [_head('1', 1, true, true), _head('2', 2, true, true), _head('3', 3, true, false), _head('9', 1, false, false)],
    'order': ['140 #1', '140 #2'],
    'order140': [1, 2, 3],
    'order251': [1],
  },
});

void main() {
  testWidgets('SKIP FLASH needs two heads, and Save sends the picked ones', (tester) async {
    final e = _engine();
    final app = await pumpScreen(tester, e, 'skip', SkipScreen.new);
    expect(find.text('2 of 3'), findsOneWidget);

    await tap(tester, find.text('#2'));
    expect(app.dirtyTabs, {'skip'});
    expect(find.text('Pick at least 2 heads.'), findsOneWidget);
    expect(barButton<FilledButton>(tester, 'Save strobe fixtures').onPressed, isNull);

    await tap(tester, find.text('#3'));
    await tap(tester, find.text('#1').last); // the 251
    expect(find.textContaining('one loop 0.30 s', findRichText: true), findsOneWidget);

    await tap(tester, find.widgetWithText(FilledButton, 'Save strobe fixtures'));
    expect(e.posts.single.path, '/api/skip/apply');
    expect(e.posts.single.body, {
      'heads': ['1', '3', '9'],
    });
    await finish(tester, app);
  });

  testWidgets('an unrelated queue save leaves the strobe fixture draft open', (tester) async {
    final e = _engine()..sxOpen = true;
    final app = await pumpScreen(tester, e, 'skip', SkipScreen.new);
    final reads = e.reads['/api/skip']!;
    await tap(tester, find.text('#3').first);
    e.queueRan = '2026-12-11T03:00:00';
    await poll(tester, app);
    expect(e.reads['/api/skip'], reads);
    expect(app.dirtyTabs, {'skip'});
    expect(find.text('3 of 3'), findsOneWidget);
    await finish(tester, app);
  });
}
