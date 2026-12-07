import 'package:file_selector/file_selector.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../../workspace_switch.dart';

/// Settings tools for a reviewed one-way copy between workspaces.
class ShowTransferCard extends StatelessWidget {
  const ShowTransferCard({super.key});

  @override
  Widget build(BuildContext context) => SxCard(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SxHeader('Show transfer'),
        const SizedBox(height: 6),
        Text('Review the files and any conversion losses before creating a standalone project or a new ShowXpress folder.', style: Sx.sub),
        const SizedBox(height: 10),
        Wrap(spacing: 8, runSpacing: 6, children: [for (final kind in TransferKind.values) MiniButton(kind.label, onPressed: () => _open(context, kind))]),
      ],
    ),
  );

  Future<void> _open(BuildContext context, TransferKind kind) async {
    final app = AppScope.read(context);
    final show = app.workspace!;
    final source = kind == TransferKind.importShow ? show.showFolder : show.project;
    final file = await showDialog<String>(context: context, builder: (context) => _TransferDialog(app.client, kind, source));
    if (context.mounted && file != null) await chooseWorkspace(context, WorkspaceMode.studio, path: file);
  }
}

class _TransferDialog extends StatefulWidget {
  const _TransferDialog(this.client, this.kind, this.source);

  final SxClient client;
  final TransferKind kind;
  final String source;

  @override
  State<_TransferDialog> createState() => _TransferDialogState();
}

class _TransferDialogState extends State<_TransferDialog> {
  late final _source = TextEditingController(text: widget.source);
  late final _destination = TextEditingController(text: _suggest(widget.source));
  final _previous = TextEditingController();
  String _error = '', _filter = '';
  bool _busy = false, _created = false, _bakeMovements = false;
  TransferReview? _review;
  bool get _import => widget.kind == TransferKind.importShow;

  @override
  void dispose() {
    _source.dispose();
    _destination.dispose();
    _previous.dispose();
    super.dispose();
  }

  String _suggest(String path) {
    final trimmed = path.replaceFirst(RegExp(r'[/\\]+$'), '');
    if (trimmed.isEmpty) return '';
    if (!_import) return '${trimmed.replaceFirst(RegExp(r'\.sxshow$', caseSensitive: false), '')}_SX_Export';
    final collection = RegExp(r'[/\\]TheLightingController[/\\]', caseSensitive: false).firstMatch(trimmed);
    if (collection == null) return '$trimmed.sxshow';
    final name = trimmed.split(RegExp(r'[/\\]')).last;
    return '${trimmed.substring(0, collection.start)}/$name.sxshow';
  }

  Future<void> _pick(TextEditingController field, {required bool folder, bool destination = false}) async {
    final path = folder
        ? await getDirectoryPath()
        : (await openFile(
            acceptedTypeGroups: const [
              XTypeGroup(label: 'SX Studio show', extensions: ['sxshow'], uniformTypeIdentifiers: ['public.data']),
            ],
          ))?.path;
    if (path == null || !mounted) return;
    if (destination) {
      final suggested = _suggest(_source.text.trim());
      final filename = suggested.isEmpty ? (_import ? 'Imported show.sxshow' : 'New ShowXpress copy') : suggested.split(RegExp(r'[/\\]')).last;
      field.text = '$path/$filename';
    } else {
      field.text = path;
      if (identical(field, _source)) _destination.text = _suggest(path);
    }
  }

  Future<void> _fetch() => _run(() async {
    final report = await widget.client.reviewTransfer(
      widget.kind,
      _source.text.trim(),
      _destination.text.trim(),
      previous: _previous.text.trim(),
      bakeMovements: _bakeMovements,
    );
    if (mounted) setState(() => _review = report);
  });

  Future<void> _create(TransferReview review) => _run(() async {
    final result = await widget.client.applyTransfer(widget.kind, review);
    if (!result.ok) throw ApiException(result.error);
    if (mounted) setState(() => _created = true);
  });

  Future<void> _run(Future<void> Function() job) async {
    if (_busy) return;
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      await job();
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Widget _field(String label, TextEditingController controller, {required bool folder, bool destination = false}) => Row(
    crossAxisAlignment: CrossAxisAlignment.center,
    children: [
      Expanded(
        child: TextField(
          controller: controller,
          decoration: InputDecoration(labelText: label),
          enabled: !_busy,
        ),
      ),
      if (!kIsWeb) ...[
        const SizedBox(width: 8),
        MiniButton(
          'Browse',
          onPressed: _busy ? null : () => _pick(controller, folder: folder, destination: destination),
        ),
      ],
    ],
  );

  Widget _form() => ListView(
    children: [
      Text(
        _import ? 'Choose a ShowXpress folder and a new .sxshow file.' : 'Choose a standalone show and a new folder for the ShowXpress copy.',
        style: Sx.sub,
      ),
      const SizedBox(height: 12),
      _field(_import ? 'ShowXpress source folder' : 'Standalone source file', _source, folder: _import),
      const SizedBox(height: 10),
      _field(_import ? 'New standalone file' : 'New destination folder', _destination, folder: true, destination: true),
      const SizedBox(height: 10),
      _field('Previous transfer for comparison', _previous, folder: !_import),
      const SizedBox(height: 6),
      Text('Optional. Any different versions stay in separate copies.', style: Sx.sub),
      if (_import)
        CheckboxListTile(
          contentPadding: EdgeInsets.zero,
          title: const Text('Bake compatible movements into scene steps'),
          subtitle: const Text('Baked scenes lose their editable generator settings.'),
          value: _bakeMovements,
          onChanged: _busy ? null : (value) => setState(() => _bakeMovements = value ?? false),
        ),
    ],
  );

  Widget _reported(TransferReview review) {
    final kinds = review.items.map((e) => e.disposition).toSet();
    return CustomScrollView(
      slivers: [
        SliverToBoxAdapter(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text('Source', style: Sx.title),
              SelectableText(review.source, style: Sx.sub),
              const SizedBox(height: 7),
              Text('New destination', style: Sx.title),
              SelectableText(review.destination, style: Sx.sub),
              if (!_import) ...[const SizedBox(height: 7), Text('Set up the matching fixture patch in ShowXpress to use this copy.', style: Sx.sub)],
              const SizedBox(height: 10),
              SxMenu<String>(
                items: {
                  '': 'All items',
                  for (final kind in TransferDisposition.values)
                    if (kinds.contains(kind)) kind.name: '${kind.label} (${review.items.where((item) => item.disposition == kind).length})',
                },
                value: _filter,
                onPick: (value) => setState(() => _filter = value),
              ),
              const SizedBox(height: 8),
            ],
          ),
        ),
        SxListCard(
          stretch: true,
          children: [
            for (final item in review.items)
              if (_filter.isEmpty || _filter == item.disposition.name)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(item.path, style: Sx.title),
                      Text(item.disposition.label, style: Sx.sub.copyWith(color: item.disposition == TransferDisposition.conflict ? Sx.amber : Sx.text2)),
                      Text(item.detail, style: Sx.sub),
                    ],
                  ),
                ),
          ],
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final review = _review;
    return AlertDialog(
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: Text(_created ? 'Copy created' : widget.kind.label),
      content: SizedBox(
        width: 640,
        height: (MediaQuery.sizeOf(context).height * .57).clamp(145.0, 480.0).toDouble(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (_busy) Text(review == null ? 'Checking the source.' : 'Creating the reviewed copy.', style: Sx.sub),
            ErrorBox(_error),
            Expanded(
              child: _created
                  ? SelectableText(review!.destination, style: Sx.sub)
                  : review == null
                  ? _form()
                  : _reported(review),
            ),
          ],
        ),
      ),
      actions: [
        OutlinedButton(onPressed: _busy ? null : () => Navigator.pop(context), child: Text(_created ? 'Close' : 'Cancel')),
        if (!_created && review == null) MiniButton('Review transfer', primary: true, onPressed: _busy ? null : _fetch),
        if (!_created && review != null) ...[
          MiniButton(
            'Edit paths',
            onPressed: _busy
                ? null
                : () => setState(() {
                    _review = null;
                    _error = _filter = '';
                  }),
          ),
          MiniButton(_import ? 'Create standalone show' : 'Create ShowXpress copy', primary: true, onPressed: _busy ? null : () => _create(review)),
        ],
        if (_created && _import) MiniButton('Open standalone show', primary: true, onPressed: () => Navigator.pop(context, review!.destination)),
      ],
    );
  }
}
