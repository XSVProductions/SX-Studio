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

  testWidgets('E3 export defaults to new copy, guards existing show folder with opt-in fixtures.ini and hashes, and can queue when ShowXpress is open', (
    tester,
  ) async {
    await tester.binding.setSurfaceSize(const Size(960, 640));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    var sxOpen = false;
    final calls = <(String, Json)>[];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.method == 'POST') calls.add((req.url.path, jsonDecode(req.body) as Json));
        final answer = switch (req.url.path) {
          '/api/sx' => {
            'ok': true,
            'open': sxOpen,
            'workspace': const WorkspaceInfo(
              mode: WorkspaceMode.studio,
              revision: 'st1',
              name: 'Club',
              showFolder: '/tmp/test-show',
              project: '/tmp/Club.sxshow',
            ).toJson(),
          },
          '/api/workspace/transfer/review' => TransferReview(
            revision: 'rev-e3',
            source: '/tmp/Club.sxshow',
            destination: '/tmp/test-show',
            destinationMode: TransferDestination.existing,
            includeFixtures: true,
            sxOpen: sxOpen,
            items: const [
              TransferItem(
                'scenes/BLUE.scex',
                TransferDisposition.mapped,
                'New file to create.',
                action: TransferFileAction.create,
                beforeSha: '-',
                afterSha: 'aaaa1111bbbb2222',
              ),
              TransferItem(
                'scenes/RED.scex',
                TransferDisposition.mapped,
                'Existing file to replace.',
                action: TransferFileAction.replace,
                beforeSha: '1111222233334444',
                afterSha: '5555666677778888',
              ),
              TransferItem(
                'fixtures/PAR.txt',
                TransferDisposition.mapped,
                'Already identical on disk; left alone.',
                action: TransferFileAction.unchanged,
                beforeSha: '99990000aaaabbbb',
                afterSha: '99990000aaaabbbb',
              ),
              TransferItem(
                'param.ini',
                TransferDisposition.skipped,
                'Protected application preferences file. Never written by export.',
                action: TransferFileAction.skipped,
                beforeSha: 'ccccddddeeeeffff',
                afterSha: 'ccccddddeeeeffff',
              ),
            ],
          ).toJson(),
          '/api/workspace/transfer/apply' =>
            sxOpen
                ? {'ok': true, 'queued': true, 'label': 'ShowXpress export test-show', 'out': ''}
                : {
                    'ok': true,
                    'out': 'Exported to /tmp/test-show.',
                    'journalId': '00000000000000000001-0123456789abcdef',
                    'journalPath': '/tmp/settings/transfer-journals/j.gz',
                  },
          _ => {'ok': true},
        };
        return http.Response(jsonEncode(answer), 200);
      }),
    );
    final app = AppState(client, tab: 'settings')
      ..useWorkspace(const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'st1', name: 'Club', showFolder: '/tmp/test-show', project: '/tmp/Club.sxshow'));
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

    await tester.tap(find.text('Export for ShowXpress'));
    await tester.pumpAndSettle();
    // Defaults to New copy folder; existing-folder preflight box and fixtures.ini opt-in are hidden.
    expect(find.text('New copy folder'), findsOneWidget);
    expect(find.text('Include fixtures.ini (fixture patch)'), findsNothing);

    // Switch destination mode to Into an existing show folder.
    await tester.tap(find.text('Into an existing show folder'));
    await tester.pumpAndSettle();
    expect(find.text('Existing show folder preflight checks'), findsOneWidget);
    expect(find.text('Include fixtures.ini (fixture patch)'), findsOneWidget);
    expect(find.textContaining('Amber warning: fixtures.ini'), findsNothing);

    // Opt in to fixtures.ini -> amber warning appears.
    await tester.ensureVisible(find.text('Include fixtures.ini (fixture patch)'));
    await tester.tap(find.text('Include fixtures.ini (fixture patch)'));
    await tester.pumpAndSettle();
    expect(find.textContaining('Amber warning: fixtures.ini'), findsOneWidget);

    // Review -> shows create/replace/unchanged counts and before/after hashes.
    await tester.tap(find.text('Review transfer'));
    await tester.pumpAndSettle();
    expect(calls.last.$1, '/api/workspace/transfer/review');
    expect(calls.last.$2.str('destinationMode'), 'existing');
    expect(calls.last.$2.boolean('includeFixtures'), isTrue);
    expect(find.text('1 to create'), findsOneWidget);
    expect(find.text('1 to replace'), findsOneWidget);
    expect(find.text('1 left alone'), findsOneWidget);
    expect(find.textContaining('Before: 111122223333'), findsOneWidget);
    expect(find.textContaining('After: 555566667777'), findsOneWidget);

    // Closed ShowXpress apply -> shows Export complete, external journal path and Revert export button.
    await tester.tap(find.text('Export into show folder'));
    await tester.pumpAndSettle();
    expect(calls.last.$1, '/api/workspace/transfer/apply');
    expect(calls.last.$2.boolean('queue'), isFalse);
    expect(find.text('Export complete'), findsOneWidget);
    expect(find.text('Recovery journal (outside show folder)'), findsOneWidget);
    expect(find.text('Revert export'), findsOneWidget);
    await tester.tap(find.text('Close'));
    await tester.pumpAndSettle();

    // Open ShowXpress -> review shows open warning and apply queues with queue: true.
    sxOpen = true;
    await tester.tap(find.text('Export for ShowXpress'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Into an existing show folder'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Review transfer'));
    await tester.pumpAndSettle();
    expect(find.textContaining('ShowXpress is open.'), findsOneWidget);
    await tester.tap(find.text('Queue export for ShowXpress'));
    await tester.pumpAndSettle();
    expect(calls.last.$1, '/api/workspace/transfer/apply');
    expect(calls.last.$2.boolean('queue'), isTrue);
    expect(find.text('Export queued'), findsOneWidget);
    expect(tester.takeException(), isNull);

    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('E3 existing-folder form, review list, and recovery journals fit a 390px phone without overflow', (tester) async {
    await tester.binding.setSurfaceSize(const Size(390, 640));
    addTearDown(() => tester.binding.setSurfaceSize(null));
    final calls = <(String, Json)>[];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.method == 'POST') calls.add((req.url.path, jsonDecode(req.body) as Json));
        final answer = switch (req.url.path) {
          '/api/workspace/transfer/journals' => {
            'ok': true,
            'journals': [
              const TransferJournalInfo(
                id: '00000000000000000001-0123456789abcdef',
                at: '2026-12-07T02:00:00Z',
                source: '/tmp/Club.sxshow',
                destination: '/tmp/test-show',
                journalPath: '/tmp/settings/transfer-journals/j.gz',
                includeFixtures: false,
                finished: true,
                reverted: false,
                files: [
                  TransferJournalFile(path: 'scenes/RED.scex', action: TransferFileAction.replace, beforeSha: '1111222233334444', afterSha: '5555666677778888'),
                ],
              ).toJson(),
            ],
          },
          '/api/workspace/transfer/revert' => {'ok': true, 'out': 'Reverted 1 file in /tmp/test-show.'},
          _ => {'ok': true},
        };
        return http.Response(jsonEncode(answer), 200);
      }),
    );
    final app = AppState(client, tab: 'settings')
      ..useWorkspace(const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'st1', name: 'Club', showFolder: '/tmp/test-show', project: '/tmp/Club.sxshow'));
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

    await tester.tap(find.text('Export for ShowXpress'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Into an existing show folder'));
    await tester.pumpAndSettle();
    expect(find.text('Existing show folder preflight checks'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();

    await tester.tap(find.text('Recovery journals'));
    await tester.pumpAndSettle();
    expect(find.text('Transfer recovery journals'), findsOneWidget);
    expect(find.text('/tmp/test-show'), findsOneWidget);
    expect(find.text('Completed'), findsOneWidget);
    await tester.tap(find.text('Revert export'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Revert export').last);
    await tester.pumpAndSettle();
    expect(calls.last.$1, '/api/workspace/transfer/revert');
    expect(calls.last.$2.str('id'), '00000000000000000001-0123456789abcdef');
    expect(tester.takeException(), isNull);

    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
