import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../show/show_transfer.dart';
import '../engine.dart';

/// Laptop-only, reviewed workspace transfers. Both operations require a
/// new destination on disk. The source and previous copy are read only.
void registerShowTransferRoutes(Engine engine) {
  ShowTransfer plan(Json body) {
    final kind = TransferKind.values.asNameMap()[body.str('kind')];
    if (kind == null) throw ToolError('Choose import or export.');
    final paths = [engine.settingsFolder];
    final folder = engine.workspace.info().showFolder;
    if (folder.isNotEmpty) paths.add(folder);
    if (engine.workspace.project case final project?) paths.add(project.root.path);
    return reviewShowTransfer(
      kind,
      body.str('source'),
      body.str('destination'),
      previous: body.str('previous'),
      protected: paths,
      bakeMovements: kind == TransferKind.importShow && body.boolean('bakeMovements'),
    );
  }

  engine.api.post('/api/workspace/transfer/review', (req) => plan(req.body).report, phone: false);
  engine.api.post('/api/workspace/transfer/apply', (req) {
    final review = req.body.str('review');
    if (review.isEmpty) throw ToolError('Review the file list before creating the copy.');
    return plan(req.body).apply(review);
  }, phone: false);
}
