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
    expect(find.text('Used by First dance cue 1'), findsOneWidget);
    await tester.tap(find.text('White'));
    await tester.pumpAndSettle();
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
