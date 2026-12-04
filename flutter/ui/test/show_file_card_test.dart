import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/settings/show_file_card.dart';
import 'package:sx_studio/theme.dart';

/// A pretend engine for the card. Keeps every POST body by path.
class _Engine {
  final posts = <String, List<Object?>>{};
  var info = const ShowFileInfo(play: false);

  SxClient client() => SxClient(Uri.parse('http://laptop'), token: 't', client: MockClient(_answer));

  Future<http.Response> _answer(http.Request r) async {
    if (r.method == 'POST') posts.putIfAbsent(r.url.path, () => []).add(jsonDecode(r.body));
    final Object answer = switch (r.url.path) {
      '/api/show-file' => info.toJson(),
      '/api/show-file/save' => () {
        final play = (jsonDecode(r.body) as Map)['play'] == true;
        info = ShowFileInfo(play: play, message: play ? 'Saved. The SX Player plays from the show file.' : 'Saved.');
        return info.toJson();
      }(),
      '/api/show-file/build' => () {
        info = const ShowFileInfo(
          play: false,
          built: '2026-11-29T20:30:00.000Z',
          buttons: 52,
          scenes: 140,
          movements: 21,
          broken: ['scenes/BAD.scex'],
          fixtures: 25,
          models: 5,
          groups: 4,
          notes: ['No profile for Par (fixtures/Par.txt).'],
          message: 'Made the show file from the ShowXpress files.',
        );
        return info.toJson();
      }(),
      '/api/show-file/master' => () {
        final on = (jsonDecode(r.body) as Map)['on'] == true;
        info = ShowFileInfo(
          play: true,
          built: '2026-11-29T20:30:00.000Z',
          master: on,
          pending: on ? [for (var n = 0; n < 22; n++) ShowFileChange('scenes/S$n.scex', n == 0 ? 'gone' : 'changed')] : const [],
          message: on ? 'The show file is now the master copy.' : 'Stopped.',
        );
        return info.toJson();
      }(),
      '/api/show-file/put-back/preview' => {
        'ok': true,
        'show': 'Show copy',
        'revision': 'reviewed',
        'files': [for (final file in info.pending) file.toJson()],
      },
      '/api/show-file/keep' || '/api/show-file/put-back' => () {
        info = ShowFileInfo(play: true, built: info.built, master: true, message: 'Done.');
        return info.toJson();
      }(),
      _ => {'ok': true},
    };
    return http.Response(jsonEncode(answer), 200, headers: {'content-type': 'application/json'});
  }
}

Future<AppState> _pump(WidgetTester tester, _Engine engine, {double width = 1200}) async {
  tester.view.physicalSize = Size(width, 1400);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final app = AppState(engine.client(), tab: 'settings');
  _apps.add(app);
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: const Scaffold(body: SingleChildScrollView(child: ShowFileCard())),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return app;
}

final _apps = <AppState>[];

/// A card test. The app state comes down at the end, so its poll timer
/// stops before the test checks for timers left running.
void _test(String name, Future<void> Function(WidgetTester tester, _Engine engine) body) => testWidgets(name, (tester) async {
  await body(tester, _Engine());
  await tester.pumpWidget(const SizedBox());
  _apps.removeLast().dispose();
});

void main() {
  _test('ticking it saves and says so', (tester, engine) async {
    await _pump(tester, engine);
    expect(find.text('Off. The SX Player plays from the ShowXpress files.'), findsOneWidget);
    expect(find.textContaining('Not made yet.'), findsOneWidget);
    await tester.tap(find.text('Play the SX Player from the show file'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/show-file/save'], [
      {'play': true},
    ]);
    expect(find.text('On, the default. Turn it off to play from the ShowXpress files instead.'), findsOneWidget);
    expect(find.text('Saved. The SX Player plays from the show file.'), findsOneWidget);
  });

  _test('make it now shows what it holds and what is broken, on a phone width too', (tester, engine) async {
    await _pump(tester, engine, width: 380);
    await tester.tap(find.text('Make it now'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/show-file/build'], hasLength(1));
    expect(find.textContaining('52 buttons, 140 scenes, 21 movements, 25 fixtures, 5 fixture models, 4 groups.'), findsOneWidget);
    expect(find.textContaining("can't be played: scenes/BAD.scex"), findsOneWidget);
    expect(find.text('In the fixture list: No profile for Par (fixtures/Par.txt).'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  _test('the master copy asks first, lists what changed in ShowXpress, and keeps or puts back', (tester, engine) async {
    await _pump(tester, engine, width: 380);
    expect(find.text('Off. The ShowXpress files are the show.'), findsOneWidget);
    await tester.tap(find.text('Keep the show in the show file (master copy)'));
    await tester.pumpAndSettle();
    expect(find.text('Make the show file the master copy?'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/show-file/master'], isNull, reason: 'cancelled');

    await tester.tap(find.text('Keep the show in the show file (master copy)'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Make it the master'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/show-file/master'], [
      {'on': true},
    ]);
    expect(find.textContaining('22 ShowXpress files were changed outside SX Studio.'), findsOneWidget);
    expect(find.text('scenes/S0.scex (deleted)'), findsOneWidget);
    expect(find.text('scenes/S19.scex (changed)'), findsOneWidget);
    expect(find.text('scenes/S20.scex (changed)'), findsNothing);
    expect(find.text('and 2 more.'), findsOneWidget);
    expect(find.text('Make it now'), findsNothing, reason: 'the master is not made again from the files');
    expect(tester.takeException(), isNull);

    await tester.tap(find.text('Put the copy back'));
    await tester.pumpAndSettle();
    expect(find.text('Review the files to restore'), findsOneWidget);
    expect(find.text('scenes/S0.scex (re-create)'), findsOneWidget);
    await tester.tap(find.text('Put it back'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/show-file/put-back'], hasLength(1));
    expect(find.textContaining('changed outside SX Studio'), findsNothing);
    expect(find.text('Done.'), findsOneWidget);
  });

  _test('keep needs no question', (tester, engine) async {
    engine.info = const ShowFileInfo(play: true, master: true, pending: [ShowFileChange('Live/live.ini', 'changed')]);
    await _pump(tester, engine);
    expect(find.textContaining('1 ShowXpress file was changed'), findsOneWidget);
    await tester.tap(find.text('Keep the changes'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/show-file/keep'], hasLength(1));
    expect(find.text('Done.'), findsOneWidget);
  });
}
