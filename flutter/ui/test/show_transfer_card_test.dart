import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/settings/show_transfer_card.dart';
import 'package:sx_studio/theme.dart';

void main() {
  testWidgets('the transfer waits for explicit approval and shows skipped and conflicting items', (tester) async {
    await tester.binding.setSurfaceSize(const Size(390, 600));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final calls = <(String, Json)>[];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.method == 'POST') calls.add((req.url.path, jsonDecode(req.body) as Json));
        final answer = switch (req.url.path) {
          '/api/workspace/transfer/review' => const TransferReview(
            revision: 'reviewed',
            source: '/shows/copy',
            destination: '/shows/copy.sxshow',
            items: [
              TransferItem('Timeline', TransferDisposition.skipped, 'Unsupported media'),
              TransferItem('Red scene', TransferDisposition.conflict, 'Both copies stay available'),
            ],
          ).toJson(),
          _ => {'ok': true},
        };
        return http.Response(jsonEncode(answer), 200);
      }),
    );
    final app = AppState(client, tab: 'settings')
      ..useWorkspace(const WorkspaceInfo(mode: WorkspaceMode.showXpress, revision: 'mode', showFolder: '/shows/TheLightingController/LightShows/copy'));
    await tester.pumpWidget(
      AppScope(
        state: app,
        child: MaterialApp(
          theme: sxTheme(),
          home: const Scaffold(body: ShowTransferCard()),
        ),
      ),
    );
    await tester.pumpAndSettle();
    await tester.tap(find.text('Import from ShowXpress'));
    await tester.pumpAndSettle();
    expect(find.text('/shows/copy.sxshow'), findsOneWidget);
    await tester.tap(find.text('Review transfer'));
    await tester.pumpAndSettle();
    expect(calls.single.$1, '/api/workspace/transfer/review');
    expect(find.text('Skipped'), findsOneWidget);
    expect(find.text('Conflict, both kept'), findsOneWidget);
    await tester.tap(find.text('Create standalone show'));
    await tester.pumpAndSettle();
    expect(calls.last.$1, '/api/workspace/transfer/apply');
    expect(calls.last.$2.str('destination'), '/shows/copy.sxshow');
    expect(calls.last.$2.str('review'), 'reviewed');
    expect(find.text('Copy created'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
