import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/settings/fixture_list_card.dart';
import 'package:sx_studio/theme.dart';
import 'package:sx_studio/widgets/sx_widgets.dart';

const _head = FixtureRow(
  section: 'Fixture2',
  id: '1763643392',
  name: 'Intimidator Hybrid 140SR (19ch) #12',
  model: 'Intimidator Hybrid 140SR (19ch)',
  address: 11,
  channels: 19,
  groups: 'ad',
  uses: 111,
);

/// A pretend engine for the card. Keeps every POST body by path.
class _Engine {
  final posts = <String, List<Object?>>{};

  SxClient client() => SxClient(Uri.parse('http://laptop'), token: 't', client: MockClient(_answer));

  Future<http.Response> _answer(http.Request r) async {
    if (r.method == 'POST') posts.putIfAbsent(r.url.path, () => []).add(jsonDecode(r.body));
    if (r.url.path == '/api/library' || r.url.path == '/api/library/update') {
      final info = LibraryInfo(
        ready: true,
        source: r.url.path == '/api/library' ? 'built in' : 'downloaded',
        updated: '2026-11-30',
        newest: '2026-11-12',
        count: 3,
        message: r.url.path == '/api/library' ? '' : 'Updated the fixture library.',
        makers: const [
          LibraryMaker(
            key: 'chauvet-dj',
            name: 'Chauvet DJ',
            fixtures: [
              LibraryEntry(key: 'chauvet-dj/intimidator-spot-260', name: 'Intimidator Spot 260', categories: ['Moving Head']),
              LibraryEntry(key: 'chauvet-dj/slimpar-pro-w', name: 'SlimPAR Pro W', categories: ['Color Changer']),
            ],
          ),
          LibraryMaker(
            key: 'eurolite',
            name: 'Eurolite',
            fixtures: [
              LibraryEntry(key: 'eurolite/led-par', name: 'LED PAR-56', categories: ['Color Changer']),
            ],
          ),
        ],
      );
      return http.Response(jsonEncode(info.toJson()), 200, headers: {'content-type': 'application/json'});
    }
    if (r.url.path == '/api/library/fixture') {
      final f = LibraryFixture(
        key: r.url.queryParameters['key']!,
        maker: 'Chauvet DJ',
        name: 'Intimidator Spot 260',
        categories: const ['Moving Head'],
        modes: const [
          LibraryMode(
            name: '14-channel',
            model: 'Chauvet DJ Intimidator Spot 260 (14ch)',
            channels: [
              LibraryChannel(name: 'Pan', sx: 'pan'),
              LibraryChannel(name: 'Pan fine', sx: 'upan'),
            ],
          ),
          LibraryMode(
            name: '6-channel',
            model: 'Chauvet DJ Intimidator Spot 260 (6ch)',
            exists: true,
            channels: [LibraryChannel(name: 'Pan', sx: 'pan')],
          ),
        ],
      );
      return http.Response(jsonEncode(f.toJson()), 200, headers: {'content-type': 'application/json'});
    }
    final message = switch (r.url.path) {
      '/api/fixtures/address' => 'Moved it.',
      '/api/fixtures/add' => 'Added it.',
      '/api/fixtures/remove' => 'Took it out.',
      '/api/fixtures/add-library' => 'Wrote the profile.',
      _ => '',
    };
    final info = FixtureListInfo(
      fixtures: const [
        FixtureRow(section: 'Fixture1', id: '1', name: 'UPLIGHT', model: 'UPLIGHT', address: 1, channels: 10),
        _head,
        FixtureRow(section: 'Fixture3', id: '3', name: 'PAR', model: 'Par', address: 0),
      ],
      models: const [FixtureModel('Intimidator Hybrid 140SR (19ch)', 19), FixtureModel('UPLIGHT', 10)],
      clashes: const ['UPLIGHT (addresses 1 to 10) and X (addresses 5 to 8) share channels.'],
      message: message,
    );
    return http.Response(jsonEncode(info.toJson()), 200, headers: {'content-type': 'application/json'});
  }
}

class _Host extends StatefulWidget {
  const _Host(this.client);

  final SxClient client;

  @override
  State<_Host> createState() => _HostState();
}

class _HostState extends State<_Host> {
  late final m = FixtureListModel(widget.client);

  @override
  void dispose() {
    m.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: m,
    builder: (context, _) => ScreenBody(children: [fixtureListCard(context, m)]),
  );
}

Future<void> _pump(WidgetTester tester, _Engine engine, {double width = 1200}) async {
  tester.view.physicalSize = Size(width, 1400);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final app = AppState(engine.client(), tab: 'settings');
  addTearDown(app.dispose);
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: Scaffold(body: _Host(app.client)),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void _test(String name, Future<void> Function(WidgetTester tester, _Engine engine) body) => testWidgets(name, (tester) async {
  await body(tester, _Engine());
  await tester.pumpWidget(const SizedBox());
});

void main() {
  _test('the list: each fixture with its addresses, channels, groups and uses, and what overlaps', (tester, engine) async {
    await _pump(tester, engine, width: 380);
    expect(find.text('Intimidator Hybrid 140SR (19ch) #12'), findsOneWidget);
    expect(find.text('addresses 11 to 29, 19 ch, groups ad, in 111 scenes and movements'), findsOneWidget);
    expect(find.text('not patched, no profile, in no scenes'), findsOneWidget);
    expect(find.textContaining('These share channels: UPLIGHT'), findsOneWidget);
    expect(tester.takeException(), isNull, reason: 'fits a phone width');
  });

  _test('moving one asks for the address, and the Move button saves it', (tester, engine) async {
    await _pump(tester, engine);
    await tester.tap(find.widgetWithText(MiniButton, 'Address').at(1));
    await tester.pumpAndSettle();
    expect(find.text('Move Intimidator Hybrid 140SR (19ch) #12?'), findsOneWidget);
    expect(find.textContaining('19 channels'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/address'], isNull);

    await tester.tap(find.widgetWithText(MiniButton, 'Address').at(1));
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField), '1');
    await tester.pump();
    expect(find.textContaining('Clashes with'), findsOneWidget);
    expect(tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Move fixture')).onPressed, isNull);
    await tester.enterText(find.byType(TextField), '40');
    await tester.pump();
    expect(tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Move fixture')).onPressed, isNotNull);
    await tester.tap(find.text('Move fixture'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/address'], [
      {'section': 'Fixture2', 'id': '1763643392', 'address': 40, 'confirm': true},
    ]);
    expect(find.text('Moved it.'), findsOneWidget);
  });

  _test('adding and taking out ask first each time', (tester, engine) async {
    await _pump(tester, engine);
    await tester.tap(find.text('Pick a model to add'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('UPLIGHT (10 ch)').last);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Add one'));
    await tester.pumpAndSettle();
    expect(find.text('Add one more UPLIGHT?'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/add'], isNull);
    await tester.tap(find.text('Add one'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Add it'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/add'], [
      {'model': 'UPLIGHT', 'confirm': true},
    ]);
    expect(find.text('Added it.'), findsOneWidget);

    await tester.tap(find.widgetWithText(MiniButton, 'Take out').at(1));
    await tester.pumpAndSettle();
    expect(find.text('Take Intimidator Hybrid 140SR (19ch) #12 out?'), findsOneWidget);
    expect(find.textContaining('It is used in 111 scenes and movements'), findsOneWidget);
    await tester.tap(find.text('Take it out'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/remove'], [
      {'section': 'Fixture2', 'id': '1763643392', 'confirm': true},
    ]);
    expect(find.text('Took it out.'), findsOneWidget);
  });

  _test('the library: maker, fixture and mode menus, a search, and Add it sends the pick', (tester, engine) async {
    await _pump(tester, engine, width: 380);
    await tester.tap(find.text('Browse fixtures'));
    await tester.pumpAndSettle();
    expect(find.textContaining('3 fixtures, the copy built into SX Studio, newest change 2026-11-12'), findsOneWidget);
    expect(find.text('Add to this show'), findsOneWidget);
    expect(tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Add to this show')).onPressed, isNull, reason: 'nothing picked yet');

    await tester.tap(find.text('Pick a maker'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Chauvet DJ (2)').last);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Pick a fixture'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Intimidator Spot 260').last);
    await tester.pumpAndSettle();
    expect(find.text('14-channel (2 ch)'), findsOneWidget);
    expect(find.text('New profile: Chauvet DJ Intimidator Spot 260 (14ch)'), findsOneWidget);
    expect(find.text('2 upan'), findsOneWidget);
    expect(tester.takeException(), isNull, reason: 'fits a phone width');

    // a type and a search narrow it down
    await tester.tap(find.text('All types'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Color Changer').last);
    await tester.pumpAndSettle();
    await tester.enterText(find.byType(TextField).first, 'par');
    await tester.pumpAndSettle();
    expect(find.text('2 fixtures match'), findsOneWidget);
    await tester.enterText(find.byType(TextField).first, 'euro par');
    await tester.pumpAndSettle();
    expect(find.text('1 fixture matches'), findsOneWidget);
    await tester.enterText(find.byType(TextField).first, '');
    await tester.pumpAndSettle();

    await tester.tap(find.text('14-channel (2 ch)'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('6-channel (1 ch)').last);
    await tester.pumpAndSettle();
    expect(find.textContaining('already has the profile Chauvet DJ Intimidator Spot 260 (6ch)'), findsOneWidget);
    await tester.enterText(find.byType(TextField).last, '120');
    await tester.tap(find.text('Add to this show'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/add-library'], [
      {'key': 'chauvet-dj/intimidator-spot-260', 'mode': 1, 'address': 120, 'confirm': true},
    ]);
    expect(find.text('Wrote the profile.'), findsOneWidget);
  });

  _test('the library: Cancel adds nothing, Update now says what it did', (tester, engine) async {
    await _pump(tester, engine);
    await tester.tap(find.text('Browse fixtures'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Update now'));
    await tester.pumpAndSettle();
    expect(find.text('Updated the fixture library.'), findsOneWidget);
    expect(find.textContaining('updated 2026-11-30'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/fixtures/add-library'], isNull);
  });
}
