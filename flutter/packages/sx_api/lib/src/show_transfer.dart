import 'client.dart';
import 'json.dart';

/// One-way conversion into a destination owned by its format.
enum TransferKind {
  importShow('Import from ShowXpress'),
  exportShow('Export for ShowXpress');

  const TransferKind(this.label);
  final String label;
}

/// Whether ShowXpress export writes a new copy folder or updates an existing show.
enum TransferDestination {
  copy('New copy folder'),
  existing('Into an existing show folder');

  const TransferDestination(this.label);
  final String label;
}

/// How a source item will be handled by the transfer.
enum TransferDisposition {
  mapped('Mapped cleanly'),
  baked('Baked, editability lost'),
  conflict('Conflict, both kept'),
  skipped('Skipped'),
  native('SX only, kept in SX');

  const TransferDisposition(this.label);
  final String label;
}

/// What an existing-folder export will do to a specific file path.
enum TransferFileAction {
  none(''),
  create('Create'),
  replace('Replace'),
  unchanged('Leave alone'),
  skipped('Skipped');

  const TransferFileAction(this.label);
  final String label;
}

/// One source item in the pre-write report.
class TransferItem {
  const TransferItem(this.path, this.disposition, this.detail, {this.action = TransferFileAction.none, this.beforeSha = '', this.afterSha = ''});

  factory TransferItem.fromJson(Json j) => TransferItem(
    j.str('path'),
    TransferDisposition.values.asNameMap()[j.str('disposition')] ?? TransferDisposition.skipped,
    j.str('detail'),
    action: TransferFileAction.values.asNameMap()[j.str('action')] ?? TransferFileAction.none,
    beforeSha: j.str('beforeSha'),
    afterSha: j.str('afterSha'),
  );

  final String path, detail, beforeSha, afterSha;
  final TransferDisposition disposition;
  final TransferFileAction action;

  Json toJson() => {
    'path': path,
    'detail': detail,
    'disposition': disposition.name,
    if (action != TransferFileAction.none) 'action': action.name,
    if (beforeSha.isNotEmpty) 'beforeSha': beforeSha,
    if (afterSha.isNotEmpty) 'afterSha': afterSha,
  };
}

/// A read-only conversion review tied to exact source bytes and destination.
class TransferReview {
  const TransferReview({
    required this.revision,
    required this.source,
    required this.destination,
    required this.items,
    this.previous = '',
    this.bakeMovements = false,
    this.destinationMode = TransferDestination.copy,
    this.includeFixtures = false,
    this.sxOpen = false,
  });

  factory TransferReview.fromJson(Json j) => TransferReview(
    revision: j.str('revision'),
    source: j.str('source'),
    destination: j.str('destination'),
    previous: j.str('previous'),
    items: j.list('items', TransferItem.fromJson),
    bakeMovements: j.boolean('bakeMovements'),
    destinationMode: TransferDestination.values.asNameMap()[j.str('destinationMode')] ?? TransferDestination.copy,
    includeFixtures: j.boolean('includeFixtures'),
    sxOpen: j.boolean('sxOpen'),
  );

  final String revision, source, destination, previous;
  final List<TransferItem> items;
  final bool bakeMovements, includeFixtures, sxOpen;
  final TransferDestination destinationMode;

  bool get isExisting => destinationMode == TransferDestination.existing;

  int get createCount => items.where((item) => item.action == TransferFileAction.create).length;
  int get replaceCount => items.where((item) => item.action == TransferFileAction.replace).length;
  int get unchangedCount => items.where((item) => item.action == TransferFileAction.unchanged).length;
  int get writeCount => createCount + replaceCount;

  Json toJson() => {
    'revision': revision,
    'source': source,
    'destination': destination,
    'previous': previous,
    'items': items.map((e) => e.toJson()).toList(),
    if (bakeMovements) 'bakeMovements': true,
    if (destinationMode != TransferDestination.copy) 'destinationMode': destinationMode.name,
    if (includeFixtures) 'includeFixtures': true,
    if (sxOpen) 'sxOpen': true,
  };
}

/// One file entry inside a saved external transfer recovery journal.
class TransferJournalFile {
  const TransferJournalFile({required this.path, required this.action, required this.beforeSha, required this.afterSha});

  factory TransferJournalFile.fromJson(Json j) => TransferJournalFile(
    path: j.str('path'),
    action: TransferFileAction.values.asNameMap()[j.str('action')] ?? TransferFileAction.replace,
    beforeSha: j.str('beforeSha'),
    afterSha: j.str('afterSha'),
  );

  final String path, beforeSha, afterSha;
  final TransferFileAction action;

  Json toJson() => {'path': path, 'action': action.name, 'beforeSha': beforeSha, 'afterSha': afterSha};
}

/// Metadata for a recovery journal stored outside the ShowXpress show folder.
class TransferJournalInfo {
  const TransferJournalInfo({
    required this.id,
    required this.at,
    required this.source,
    required this.destination,
    required this.finished,
    required this.reverted,
    required this.includeFixtures,
    required this.files,
    this.journalPath = '',
  });

  factory TransferJournalInfo.fromJson(Json j) => TransferJournalInfo(
    id: j.str('id'),
    at: j.str('at'),
    source: j.str('source'),
    destination: j.str('destination'),
    finished: j.boolean('finished'),
    reverted: j.boolean('reverted'),
    includeFixtures: j.boolean('includeFixtures'),
    files: j.list('files', TransferJournalFile.fromJson),
    journalPath: j.str('journalPath'),
  );

  final String id, at, source, destination, journalPath;
  final bool finished, reverted, includeFixtures;
  final List<TransferJournalFile> files;

  Json toJson() => {
    'id': id,
    'at': at,
    'source': source,
    'destination': destination,
    'finished': finished,
    'reverted': reverted,
    'includeFixtures': includeFixtures,
    'files': files.map((e) => e.toJson()).toList(),
    if (journalPath.isNotEmpty) 'journalPath': journalPath,
  };
}

/// Review, apply and recover ShowXpress and standalone transfers.
extension ShowTransferApi on SxClient {
  /// Previews files, mappings, hashes and losses before writing.
  Future<TransferReview> reviewTransfer(
    TransferKind kind,
    String source,
    String destination, {
    String previous = '',
    bool bakeMovements = false,
    TransferDestination destinationMode = TransferDestination.copy,
    bool includeFixtures = false,
  }) => post(
    '/api/workspace/transfer/review',
    _transferBody(kind, source, destination, previous, bakeMovements, destinationMode, includeFixtures),
    TransferReview.fromJson,
  );

  /// Applies the reviewed transfer with the same options and revision.
  Future<ToolResult> applyTransfer(TransferKind kind, TransferReview review, {bool queue = false}) => run('/api/workspace/transfer/apply', {
    ..._transferBody(kind, review.source, review.destination, review.previous, review.bakeMovements, review.destinationMode, review.includeFixtures),
    'review': review.revision,
    if (queue) 'queue': true,
  });

  /// Lists recovery journals stored outside the ShowXpress show folder.
  Future<List<TransferJournalInfo>> transferJournals({String destination = ''}) => get(
    '/api/workspace/transfer/journals',
    (j) => j.list('journals', TransferJournalInfo.fromJson),
    query: destination.isEmpty ? null : {'destination': destination},
  );

  /// Reverts a live-folder export from its external recovery journal.
  Future<ToolResult> revertTransfer(String id, {bool queue = false}) => run('/api/workspace/transfer/revert', {'id': id, if (queue) 'queue': true});
}

Json _transferBody(
  TransferKind kind,
  String source,
  String destination,
  String previous,
  bool bakeMovements,
  TransferDestination destinationMode,
  bool includeFixtures,
) => {
  'kind': kind.name,
  'source': source,
  'destination': destination,
  'previous': previous,
  if (bakeMovements) 'bakeMovements': true,
  if (destinationMode != TransferDestination.copy) 'destinationMode': destinationMode.name,
  if (includeFixtures) 'includeFixtures': true,
};
