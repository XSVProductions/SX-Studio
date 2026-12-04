import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/aim/aim_point_editor.dart';
import 'package:sx_studio/theme.dart';

void main() {
  for (final mode in AimMode.values) {
    testWidgets('${mode.title} checks the mark and saves only after explicit confirmation', (tester) async {
      await tester.binding.setSurfaceSize(mode == AimMode.room ? const Size(390, 844) : const Size(1200, 880));
      addTearDown(() => tester.binding.setSurfaceSize(null));
      final events = StreamController<Json>();
      addTearDown(events.close);
      final saves = <Json>[], previews = <Json>[];
      final client = SxClient(
        Uri.parse('http://engine'),
        token: 'test',
        client: MockClient((req) async {
          final response = <String, Object?>{'ok': true};
          switch (req.url.path) {
            case '/api/viz/venues':
              response['venues'] = [
                {'id': 'venue', 'name': 'Hall'},
              ];
            case '/api/aim/point/fixtures':
              expect(req.url.queryParameters['mode'], mode.name);
              response.addAll({
                'show': 'copy',
                'rigId': 'rig',
                'revision': 2,
                'fixtures': [
                  {'fixtureId': '10', 'member': 0, 'name': 'First mover'},
                ],
              });
            case '/api/aim/point':
              previews.add(jsonDecode(req.body) as Json);
            case '/api/sx':
              response['open'] = true;
            case '/api/aim/point/save':
              saves.add(jsonDecode(req.body) as Json);
              response['queued'] = true;
          }
          return http.Response(jsonEncode(response), 200);
        }),
      );
      addTearDown(client.close);
      ToolResult? result;
      await tester.pumpWidget(
        MaterialApp(
          theme: sxTheme(),
          home: Builder(
            builder: (context) => TextButton(
              onPressed: () async {
                result = await showDialog<ToolResult>(
                  context: context,
                  builder: (_) => AimPointEditor(client: client, mode: mode, rendererMessages: events.stream, renderer: const SizedBox.expand()),
                );
              },
              child: const Text('Open editor'),
            ),
          ),
        ),
      );
      await tester.tap(find.text('Open editor'));
      await tester.pumpAndSettle();
      final confirm = find.widgetWithText(FilledButton, 'Confirm mark');
      expect(confirm, findsOneWidget);
      expect(find.byType(FilterChip), findsNothing);
      expect(tester.widget<FilledButton>(confirm).onPressed, isNull);
      events.add({
        'type': 'aim.target',
        'commit': true,
        'surface': 'floor',
        'target': [0, 0, 2],
      });
      await tester.pumpAndSettle();
      events.add({
        'type': 'aim.target',
        'commit': true,
        'surface': 'floor',
        'target': [.15, 0, 2],
        'nudge': true,
      });
      events.add({
        'type': 'aim.calibration',
        'action': 'nudge',
        'offsetM': [.15, 0, 0],
      });
      await tester.pumpAndSettle();
      expect(previews.last['target'], [0, 0, 2]);
      expect(previews.last['offsetM'], [.15, 0, 0]);
      events.add({'type': 'aim.calibration', 'action': 'confirm'});
      await tester.pumpAndSettle();
      expect(confirm, findsOneWidget);
      await tester.tap(confirm);
      await tester.pumpAndSettle();
      expect(saves, isEmpty);
      final save = find.widgetWithText(FilledButton, 'Save aim point');
      expect(tester.widget<FilledButton>(save).onPressed, isNull);
      if (mode == AimMode.room) {
        await tester.tap(find.text('Corner'));
        await tester.pumpAndSettle();
      }
      events.add({
        'type': 'aim.target',
        'commit': true,
        'surface': 'wall',
        'target': [1, 1, 3],
      });
      await tester.pumpAndSettle();
      expect(saves, isEmpty);
      await tester.tap(save);
      await tester.pumpAndSettle();
      expect(saves.single, containsPair('queue', true));
      expect(saves.single, containsPair('step', mode == AimMode.room ? 'corner' : 'center'));
      expect(saves.single, containsPair('offsetM', [.15, 0, 0]));
      expect(result?.extra['queued'], true);
      expect(tester.takeException(), isNull);
    });
  }
}
