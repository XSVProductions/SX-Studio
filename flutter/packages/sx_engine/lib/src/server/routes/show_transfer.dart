import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../ps_compat.dart';
import '../../show/change_history.dart';
import '../../show/show_env.dart';
import '../../show/show_transfer.dart';
import '../api.dart';
import '../engine.dart';

/// Laptop-only, reviewed workspace transfers: E2 new copy import/export and E3
/// safety-gated export into an existing ShowXpress show folder with external
/// recovery journals and queue integration.
void registerShowTransferRoutes(Engine engine) {
  ShowTransfer plan(Json body) {
    final kind = TransferKind.values.asNameMap()[body.str('kind')];
    if (kind == null) throw ToolError('Choose import or export.');
    final destinationMode = TransferDestination.values.asNameMap()[body.str('destinationMode')] ?? TransferDestination.copy;
    final existing = kind == TransferKind.exportShow && destinationMode == TransferDestination.existing;
    final paths = [engine.settingsFolder];
    if (!existing) {
      final folder = engine.workspace.info().showFolder;
      if (folder.isNotEmpty) paths.add(folder);
    }
    if (engine.workspace.project case final project?) paths.add(project.root.path);
    return reviewShowTransfer(
      kind,
      body.str('source'),
      body.str('destination'),
      previous: body.str('previous'),
      protected: paths,
      bakeMovements: kind == TransferKind.importShow && body.boolean('bakeMovements'),
      destinationMode: destinationMode,
      includeFixtures: body.boolean('includeFixtures'),
      sxOpen: engine.sx.running,
    );
  }

  engine.api.post('/api/workspace/transfer/review', (req) => plan(req.body).report, phone: false);

  late final ApiRoute applyRoute;
  Future<Json> runApply(ApiRequest req) async {
    final review = req.body.str('review');
    if (review.isEmpty) throw ToolError('Review the file list before exporting.');
    final transfer = plan(req.body);
    if (transfer.report.revision != review) {
      throw ToolError(
        transfer.isExisting
            ? 'The source or destination show files changed since review. Review the export again before writing.'
            : 'The transfer changed. Review it again before creating a copy.',
      );
    }
    if (transfer.isExisting && engine.sx.running && psTruthy(req.body['queue'])) {
      if (!transfer.hasChanges) throw ToolError('Every supported file already matches the show folder.');
      // the guard below checks the same review and destination before it runs
      final queuedBody = {...req.body, 'queue': false, 'queuedDestination': transfer.report.destination};
      return engine.queue.add(applyRoute, queuedBody, query: req.query, fromPhone: req.fromPhone);
    }
    final history = engine.find<ShowChangeHistory>();
    final result = transfer.apply(review, settingsFolder: engine.settingsFolder, sxOpen: engine.sx.running, recordHistory: history?.recordExternal);
    return {
      'ok': true,
      'out': result.message,
      if (result.journalId.isNotEmpty) 'journalId': result.journalId,
      if (result.journalPath.isNotEmpty) 'journalPath': result.journalPath,
    };
  }

  engine.api.post(
    '/api/workspace/transfer/apply',
    runApply,
    phone: false,
    queue: Queueable(
      'ShowXpress export',
      key: (body) => 'transfer:${p.normalize(body.str('destination')).toLowerCase()}',
      detail: (body) => p.basename(body.str('destination')),
      guard: (body) {
        try {
          final fresh = plan(body);
          final expected = body.str('queuedDestination');
          if (expected.isEmpty || !p.equals(fresh.report.destination, expected) || fresh.report.revision != body.str('review')) {
            return 'The source or destination show files changed while this export was waiting. Review the export again.';
          }
          return null;
        } on ToolError catch (error) {
          return error.message;
        } on FileSystemException {
          return 'The queued export destination could not be checked. Review the export again.';
        }
      },
    ),
  );
  applyRoute = engine.api.find('/api/workspace/transfer/apply')!;

  engine.api.get(
    '/api/workspace/transfer/journals',
    (req) => {'ok': true, 'journals': listTransferJournals(engine.settingsFolder, destination: req.query['destination'] ?? '').map((j) => j.toJson()).toList()},
    phone: false,
  );

  late final ApiRoute revertRoute;
  Future<Json> runRevert(ApiRequest req) async {
    final id = req.body.str('id');
    if (id.isEmpty) throw ToolError('Choose a recovery journal to revert.');
    final issue = checkTransferRevert(engine.settingsFolder, id);
    if (issue != null) throw ToolError(issue);
    if (engine.sx.running && psTruthy(req.body['queue'])) {
      final queuedBody = {...req.body, 'queue': false};
      return engine.queue.add(revertRoute, queuedBody, query: req.query, fromPhone: req.fromPhone);
    }
    final history = engine.find<ShowChangeHistory>();
    final result = revertTransferJournal(engine.settingsFolder, id, sxOpen: engine.sx.running, recordHistory: history?.recordExternal);
    return {'ok': true, 'out': result.message, 'journalId': result.journalId, 'journalPath': result.journalPath};
  }

  engine.api.post(
    '/api/workspace/transfer/revert',
    runRevert,
    phone: false,
    queue: Queueable(
      'Revert ShowXpress export',
      key: (body) => 'transfer-revert:${body.str('id')}',
      guard: (body) => checkTransferRevert(engine.settingsFolder, body.str('id')),
    ),
  );
  revertRoute = engine.api.find('/api/workspace/transfer/revert')!;
}
