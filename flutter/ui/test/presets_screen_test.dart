import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/cues/preset_chips.dart';
import 'package:sx_studio/screens/presets/presets_screen.dart';
import 'package:sx_studio/theme.dart';

void main() {
  testWidgets('choosing a preset or reloading asks before leaving a new draft', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(1200, 1000);
    addTearDown(tester.view.reset);
    const position = Preset(id: 'fan', name: 'Fan', kind: 'position');
    const draft = Preset(id: 'new', name: 'New position', kind: 'position');
    var writes = 0;
    final app = AppState(
      SxClient(
        Uri.parse('http://engine'),
        token: 't',
        client: MockClient((request) async {
          if (request.method == 'POST') writes++;
          final book = PresetBook(rev: writes + 1, presets: [position, if (writes > 0) draft]);
          return http.Response(jsonEncode(request.url.path == '/api/presets/editor' ? {'ok': true} : book.toJson()), 200);
        }),
      ),
      tab: 'presets',
    );
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(body: Builder(builder: PresetsScreen.new)),
        ),
      ),
    );
    await tester.pumpAndSettle();

    Future<void> tapText(String label) async {
      await tester.tap(find.text(label));
      await tester.pumpAndSettle();
    }

    await tapText('Add position');
    await tester.enterText(find.widgetWithText(TextField, 'Preset name'), 'New position');
    await tester.pump();
    expect(find.text('Unsaved'), findsOneWidget);

    await tapText('Fan');
    expect(find.text('Unsaved preset'), findsOneWidget);
    await tapText('Keep editing');
    expect(find.text('New position'), findsOneWidget);

    await tapText('Reload');
    await tapText('Save');
    expect(writes, 1);
    expect(app.dirtyTabs, isEmpty);

    await tapText('Add position');
    await tapText('Fan');
    await tapText('Discard');
    expect(app.dirtyTabs, isEmpty);
    expect(writes, 1);

    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('phone reviews a linked scene before submitting it to the queue', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(390, 844);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    const scene = 'BEAM FAN.scex';
    const preset = Preset(id: 'p1', name: 'FAN', kind: 'position');
    final writes = <Json>[];
    final app = AppState(
      SxClient(
        Uri.parse('http://engine'),
        token: 't',
        client: MockClient((req) async {
          final answer = switch (req.url.path) {
            '/api/presets' => const PresetBook(rev: 3, presets: [preset]).toJson(),
            '/api/presets/editor' => {
              'scenes': [scene],
            },
            '/api/presets/showxpress/review' => {
              'ok': true,
              'revision': 'reviewed',
              'sxOpen': true,
              'show': 'Test show',
              'changes': [
                {
                  'file': 'scenes/$scene',
                  'detail': 'One channel changes.',
                  'diff': [
                    {'head': '11', 'channel': 'Pan', 'step': 1, 'before': '10', 'after': '20'},
                  ],
                },
              ],
            },
            '/api/presets/showxpress/apply' => () {
              writes.add(jsonDecode(req.body) as Json);
              return {'ok': true, 'queued': true};
            }(),
            _ => {'ok': true},
          };
          return http.Response(jsonEncode(answer), 200);
        }),
      ),
      tab: 'presets',
    );
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(touch: true),
          home: Scaffold(body: Builder(builder: PresetsScreen.new)),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('FAN'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Link ShowXpress scenes'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Choose a scene'));
    await tester.tap(find.text('Choose a scene'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('BEAM FAN'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Add scene link'));
    await tester.tap(find.text('Add scene link'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Save preset'));
    await tester.tap(find.text('Save preset'));
    await tester.pumpAndSettle();
    expect(find.text('Review linked scene changes'), findsOneWidget);
    expect(writes, isEmpty);
    await tester.tap(find.text('View differences'));
    await tester.pumpAndSettle();
    expect(find.text('10 becomes 20'), findsOneWidget);
    await tester.tap(find.text('Close differences'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Queue save'));
    await tester.pumpAndSettle();
    expect(writes.single.str('review'), 'reviewed');
    expect(writes.single.list('links', PresetSceneLink.fromJson), [const PresetSceneLink(scene, '')]);
    expect(writes.single.boolean('queue'), isTrue);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('all kinds use three sections on desktop and keep scene capture with the position preset', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(1300, 900);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    const position = Preset(id: 'fan', name: 'Fan', kind: 'position', sourceScene: 'BEAM FAN', heads: {'1': PresetPos(0, 0)});
    final app = AppState(
      SxClient(
        Uri.parse('http://engine'),
        token: 't',
        client: MockClient((request) async {
          final reply = request.url.path == '/api/presets'
              ? const PresetBook(presets: [position]).toJson()
              : {
                  'scenes': ['BEAM FAN.scex'],
                };
          return http.Response(jsonEncode(reply), 200);
        }),
      ),
      tab: 'presets',
    );
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(body: Builder(builder: PresetsScreen.new)),
        ),
      ),
    );
    await tester.pumpAndSettle();
    final colour = tester.getCenter(find.text('Add colour'));
    final middle = tester.getCenter(find.text('Add position'));
    final beam = tester.getCenter(find.text('Add beam'));
    expect(colour.dy, middle.dy);
    expect(beam.dy, middle.dy);
    expect(colour.dx, lessThan(middle.dx));
    expect(middle.dx, lessThan(beam.dx));
    expect(find.text('1 head, from BEAM FAN'), findsOneWidget);
    await tester.tap(find.text('Fan'));
    await tester.pumpAndSettle();
    expect(find.text('1 head, from BEAM FAN'), findsNWidgets(2));
    expect(find.text('Take from playing'), findsOneWidget);
    expect(find.text('From scene'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('a phone previews a preset and releases the lease when leaving', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(390, 844);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final previews = <Json>[];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((request) async {
        final answer = switch (request.url.path) {
          '/api/presets' => const PresetBook(
            presets: [Preset(id: 'white', name: 'White', builtIn: true)],
          ).toJson(),
          '/api/presets/editor' => {
            'usedBy': {
              'white': ['First dance cue 1'],
            },
          },
          '/api/presets/preview' => () {
            previews.add(jsonDecode(request.body) as Json);
            return {'ok': true};
          }(),
          _ => {'ok': true},
        };
        return http.Response(jsonEncode(answer), 200);
      }),
    );
    final app = AppState(client, tab: 'presets');
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(touch: true),
          home: Scaffold(body: Builder(builder: PresetsScreen.new)),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('First dance cue 1'), findsOneWidget);
    await tester.tap(find.text('White'));
    await tester.pumpAndSettle();
    expect(find.text('Delete preset'), findsNothing, reason: 'built in presets stay');
    await tester.tap(find.text('Live preview'));
    await tester.pumpAndSettle();
    expect(previews.single.obj('preset').str('id'), 'white');
    await tester.pumpWidget(const SizedBox());
    await tester.pumpAndSettle();
    expect(previews.last['preset'], isNull);
    expect(previews.last.str('owner'), previews.first.str('owner'));
    expect(tester.takeException(), isNull);
    app.dispose();
  });

  testWidgets('a missing chip offers replacement and can attach the playing presets', (tester) async {
    const ref = PresetRef('all', 'white');
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient(
        (_) async => http.Response(
          jsonEncode(
            const PresetBook(
              presets: [Preset(id: 'white', name: 'White', builtIn: true)],
            ).toJson(),
          ),
          200,
        ),
      ),
    );
    final app = AppState(client, tab: 'cues');
    List<PresetRef>? stored;
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: Scaffold(
            body: CuePresetChips(
              refs: const [PresetRef('movers', 'deleted')],
              info: const CuesInfo(playingPresets: [ref]),
              onChanged: (refs) => stored = refs,
            ),
          ),
        ),
      ),
    );
    expect(find.textContaining('Missing preset'), findsOneWidget);
    await tester.tap(find.textContaining('Missing preset'));
    await tester.pumpAndSettle();
    expect(find.text('Choose a preset'), findsOneWidget);
    await tester.tap(find.text('Use what is playing'));
    await tester.pumpAndSettle();
    expect(stored, contains(ref));
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
