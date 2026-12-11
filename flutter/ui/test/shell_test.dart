import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/shell.dart';
import 'package:sx_studio/theme.dart';

/// A pretend engine with a tab layout, and a count of show reads.
class _Engine {
  var sxOpen = false;
  var playing = false;
  WorkspaceInfo? workspace;
  final posts = <String>[];
  var speedReads = 0;
  final settings = const SxSettings(tabHidden: ['apc'], tabNames: {'speed': 'Tempo'}).toJson();

  SxClient client() => SxClient(Uri.parse('http://laptop'), token: 't', client: MockClient(_answer));

  Future<http.Response> _answer(http.Request r) async {
    if (r.method == 'POST') posts.add(r.url.path);
    final Object answer = switch (r.url.path) {
      '/api/lab/handoff' => () {
        playing = false;
        sxOpen = true;
        return {'ok': true, 'titles': <String>[]};
      }(),
      '/api/sx' => {
        'ok': true,
        'open': sxOpen,
        'play': playing,
        if (workspace != null) 'workspace': workspace!.toJson(),
        'q': {'items': <Object>[], 'reopen': true},
      },
      '/api/settings' => {'ok': true, 'settings': settings, 'ver': '2.0.0', 'phone': true},
      '/api/speed' => () {
        speedReads++;
        return const SpeedPreview(show: '/show', faders: [], buttons: []).toJson();
      }(),
      _ => {'ok': false, 'error': 'not in this test'},
    };
    return http.Response(jsonEncode(answer), 200);
  }
}

void main() {
  Future<AppState> pump(WidgetTester tester, _Engine engine, {String tab = 'home', Size size = const Size(1300, 1400)}) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    final app = AppState(engine.client(), tab: tab);
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(theme: sxTheme(), home: const Shell()),
      ),
    );
    await tester.pump();
    await tester.pump();
    return app;
  }

  /// Takes the app down inside the test, so its status timer is gone before
  /// the test ends.
  Future<void> end(WidgetTester tester, AppState app) async {
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  }

  testWidgets('the tab bar and Home follow the names and hidden tabs in Settings', (tester) async {
    final app = await pump(tester, _Engine());
    // Home: the renamed tile, and no tile for the hidden tab
    expect(find.text('Tempo'), findsOneWidget);
    expect(find.text('APC mini'), findsNothing);
    expect(find.text("Tonight's Rig"), findsOneWidget);

    await tester.tap(find.text('Rig & Control'));
    await tester.pumpAndSettle();
    expect(find.text('Tempo'), findsNWidgets(2));
    expect(find.text('APC mini'), findsNothing);
    expect(find.text("Tonight's Rig"), findsNWidgets(2));
    await end(tester, app);
  });

  testWidgets('a screen reads the show again when ShowXpress closes', (tester) async {
    final engine = _Engine()..sxOpen = true;
    final app = await pump(tester, engine, tab: 'speed');
    expect(engine.speedReads, 1);

    await app.refresh();
    await tester.pump();
    expect(engine.speedReads, 1, reason: 'nothing changed');

    engine.sxOpen = false;
    await app.refresh();
    await tester.pump();
    await tester.pump();
    expect(engine.speedReads, 2);
    await end(tester, app);
  });

  testWidgets('on a phone the header is slim and the tabs sit on one line that scrolls', (tester) async {
    final app = await pump(tester, _Engine(), size: const Size(390, 844));
    expect(find.text('SX closed'), findsOneWidget);
    expect(find.text('Launch'), findsOneWidget);
    expect(find.text('STUDIO'), findsNothing);
    // Every menu is on the same row, the last one off to the right until scrolled.
    final home = tester.getTopLeft(find.text('Home'));
    final last = tester.getTopLeft(find.text('Editors', skipOffstage: false).first);
    expect(last.dy, home.dy);
    expect(tester.takeException(), isNull);
    await end(tester, app);
  });

  testWidgets('a laptop keeps the full header', (tester) async {
    final app = await pump(tester, _Engine());
    expect(find.text('ShowXpress closed'), findsOneWidget);
    expect(find.text('Launch ShowXpress'), findsOneWidget);
    expect(find.text('STUDIO'), findsOneWidget);
    await end(tester, app);
  });

  testWidgets('the header says when the SX Player drives the lights', (tester) async {
    final engine = _Engine()..playing = true;
    final app = await pump(tester, engine);
    expect(find.text('SX Player: live DMX'), findsOneWidget);
    await end(tester, app);
  });

  testWidgets('Launch ShowXpress while the player plays asks, then hands over', (tester) async {
    final engine = _Engine()..playing = true;
    final app = await pump(tester, engine);
    await tester.tap(find.text('Launch ShowXpress'));
    await tester.pumpAndSettle();
    expect(find.text('Hand over to ShowXpress?'), findsOneWidget);
    expect(engine.posts, isEmpty, reason: 'nothing happens before the user says yes');
    await tester.tap(find.text('Hand over'));
    await tester.pumpAndSettle();
    expect(engine.posts, contains('/api/lab/handoff'));
    expect(engine.posts, isNot(contains('/api/sx/launch')));
    await end(tester, app);
  });

  testWidgets('menus mark unsaved tabs, and a switch made elsewhere says which edits were lost', (tester) async {
    final engine = _Engine()..workspace = const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'r1', name: 'Wedding', path: 'C:/P/Wedding.sxshow');
    final app = await pump(tester, engine);
    expect(find.byKey(const ValueKey('unsaved-dot')), findsNothing);
    app.setDirty('scene', true);
    await tester.pump();
    expect(find.byKey(const ValueKey('unsaved-dot')), findsOneWidget);
    engine.workspace = const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'r2', name: 'Party', path: 'C:/P/Party.sxshow');
    await app.refresh();
    await tester.pump();
    expect(app.result?.title, 'The show was changed on another device');
    expect(app.result?.text.single, contains('Scene Editor'));
    expect(app.dirtyTabs, isEmpty);
    await end(tester, app);
  });
}
