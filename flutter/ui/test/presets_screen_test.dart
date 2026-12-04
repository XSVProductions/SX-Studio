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
