import 'client.dart';
import 'json.dart';

/// One-way conversion into a new destination owned by its format.
enum TransferKind {
  importShow('Import from ShowXpress'),
  exportShow('Export for ShowXpress');

  const TransferKind(this.label);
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

/// One source item in the pre-write report.
class TransferItem {
  const TransferItem(this.path, this.disposition, this.detail);

  factory TransferItem.fromJson(Json j) =>
      TransferItem(j.str('path'), TransferDisposition.values.asNameMap()[j.str('disposition')] ?? TransferDisposition.skipped, j.str('detail'));

  final String path, detail;
  final TransferDisposition disposition;

  Json toJson() => {'path': path, 'detail': detail, 'disposition': disposition.name};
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
  });

  factory TransferReview.fromJson(Json j) => TransferReview(
    revision: j.str('revision'),
    source: j.str('source'),
    destination: j.str('destination'),
    previous: j.str('previous'),
    items: j.list('items', TransferItem.fromJson),
    bakeMovements: j.boolean('bakeMovements'),
  );

  final String revision, source, destination, previous;
  final List<TransferItem> items;
  final bool bakeMovements;

  Json toJson() => {
    'revision': revision,
    'source': source,
    'destination': destination,
    'previous': previous,
    'items': items.map((e) => e.toJson()).toList(),
    if (bakeMovements) 'bakeMovements': true,
  };
}

/// Review and apply a ShowXpress or standalone copy.
extension ShowTransferApi on SxClient {
  /// Previews files, mappings and losses before writing.
  Future<TransferReview> reviewTransfer(TransferKind kind, String source, String destination, {String previous = '', bool bakeMovements = false}) =>
      post('/api/workspace/transfer/review', _transferBody(kind, source, destination, previous, bakeMovements), TransferReview.fromJson);

  /// Creates the reviewed destination with the same options and revision.
  Future<ToolResult> applyTransfer(TransferKind kind, TransferReview review) => run('/api/workspace/transfer/apply', {
    ..._transferBody(kind, review.source, review.destination, review.previous, review.bakeMovements),
    'review': review.revision,
  });
}

Json _transferBody(TransferKind kind, String source, String destination, String previous, bool bakeMovements) => {
  'kind': kind.name,
  'source': source,
  'destination': destination,
  'previous': previous,
  if (bakeMovements) 'bakeMovements': true,
};
