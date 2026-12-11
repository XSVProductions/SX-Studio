import 'package:file_selector/file_selector.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../sx_control.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/hover.dart';
import '../../workspace_switch.dart';

/// Settings tools for reviewed transfers between workspaces, including E2 new
/// copies and E3 safety-gated export into an existing ShowXpress show folder.
class ShowTransferCard extends StatelessWidget {
  const ShowTransferCard({super.key});

  @override
  Widget build(BuildContext context) => SxCard(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SxHeader('Show transfer'),
        const SizedBox(height: 6),
        Text(
          'Import creates a standalone .sxshow project from a ShowXpress show. Export creates a ShowXpress show folder with the converted scenes and fixture patch. Review the conversion before writing any files.',
          style: Sx.sub,
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 8,
          runSpacing: 6,
          children: [
            FilledButton(onPressed: () => _open(context, TransferKind.importShow), child: Text(TransferKind.importShow.label)),
            OutlinedButton(onPressed: () => _open(context, TransferKind.exportShow), child: Text(TransferKind.exportShow.label)),
            HoverTip(
              message: 'Review the backups from earlier exports and revert an export if needed.',
              child: MiniButton('Recovery journals', onPressed: () => _openJournals(context)),
            ),
          ],
        ),
      ],
    ),
  );

  Future<void> _open(BuildContext context, TransferKind kind) async {
    final app = AppScope.read(context);
    final show = app.workspace!;
    final source = kind == TransferKind.importShow ? show.showFolder : show.project;
    final file = await showDialog<String>(
      context: context,
      builder: (context) => _TransferDialog(app.client, kind, source, existingShowFolder: show.showFolder),
    );
    if (context.mounted && file != null) await chooseWorkspace(context, WorkspaceMode.studio, path: file);
  }

  Future<void> _openJournals(BuildContext context) async {
    final app = AppScope.read(context);
    await showDialog<void>(
      context: context,
      builder: (context) => _JournalsDialog(app.client, sxOpen: app.sxOpen),
    );
    if (!app.disposed) await app.refresh();
  }
}

String _shortSha(String sha) {
  if (sha.isEmpty || sha == '-') return 'none';
  return sha.length <= 12 ? sha : sha.substring(0, 12);
}

class _TransferDialog extends StatefulWidget {
  const _TransferDialog(this.client, this.kind, this.source, {this.existingShowFolder = ''});

  final SxClient client;
  final TransferKind kind;
  final String source;
  final String existingShowFolder;

  @override
  State<_TransferDialog> createState() => _TransferDialogState();
}

class _TransferDialogState extends State<_TransferDialog> {
  late final _source = TextEditingController(text: widget.source);
  late final _destination = TextEditingController(text: _suggest(widget.source));
  final _previous = TextEditingController();
  String _error = '', _filter = '', _doneMessage = '', _journalId = '', _journalPath = '';
  bool _busy = false, _done = false, _queued = false, _reverted = false, _bakeMovements = false, _includeFixtures = false;
  TransferDestination _destinationMode = TransferDestination.copy;
  TransferReview? _review;

  bool get _import => widget.kind == TransferKind.importShow;
  bool get _existing => !_import && _destinationMode == TransferDestination.existing;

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

  void _setDestinationMode(TransferDestination mode) {
    if (_busy || mode == _destinationMode) return;
    setState(() {
      _destinationMode = mode;
      _includeFixtures = false;
      _error = '';
      if (mode == TransferDestination.existing) {
        _destination.text = widget.existingShowFolder;
      } else {
        _destination.text = _suggest(_source.text.trim());
      }
    });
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
    if (destination && !_existing) {
      final suggested = _suggest(_source.text.trim());
      final filename = suggested.isEmpty ? (_import ? 'Imported show.sxshow' : 'New ShowXpress copy') : suggested.split(RegExp(r'[/\\]')).last;
      field.text = '$path/$filename';
    } else {
      field.text = path;
      if (identical(field, _source) && !_existing) _destination.text = _suggest(path);
    }
  }

  Future<void> _fetch() => _run(() async {
    final report = await widget.client.reviewTransfer(
      widget.kind,
      _source.text.trim(),
      _destination.text.trim(),
      previous: _existing ? '' : _previous.text.trim(),
      bakeMovements: _bakeMovements,
      destinationMode: _existing ? TransferDestination.existing : TransferDestination.copy,
      includeFixtures: _existing && _includeFixtures,
    );
    if (mounted) {
      setState(() {
        _review = report;
        _filter = '';
      });
    }
  });

  Future<void> _apply(TransferReview review) => _run(() async {
    final queue = review.isExisting && review.sxOpen;
    final result = await widget.client.applyTransfer(widget.kind, review, queue: queue);
    if (!result.ok) throw ApiException(result.error);
    if (mounted) {
      setState(() {
        _done = true;
        _queued = result.extra['queued'] == true;
        _doneMessage = _queued
            ? 'Queued export for ${review.destination}. It will run automatically after ShowXpress closes if every reviewed file hash still matches.'
            : (result.out.isNotEmpty ? result.out : review.destination);
        _journalId = '${result.extra['journalId'] ?? ''}';
        _journalPath = '${result.extra['journalPath'] ?? ''}';
      });
    }
  });

  Future<void> _revertApplied() async {
    if (_journalId.isEmpty) return;
    final ok = await sxAsk(
      context,
      'Revert exported files?',
      'Restores every replaced file to its saved backup and removes files newly created by this export.',
      'Revert export',
      cancel: 'Keep export',
    );
    if (!ok || !mounted) return;
    await _run(() async {
      final result = await widget.client.revertTransfer(_journalId);
      if (!result.ok) throw ApiException(result.error);
      if (mounted) {
        setState(() {
          _reverted = true;
          _doneMessage = result.out.isNotEmpty ? result.out : 'Export reverted.';
        });
      }
    });
  }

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

  Widget _preflightBox() => Container(
    padding: const EdgeInsets.all(8),
    decoration: Sx.tint(Sx.amber, radius: 10),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Icon(Icons.warning_amber, size: 15, color: Sx.amberText),
            const SizedBox(width: 6),
            Expanded(
              child: Text(
                'Existing show folder preflight checks',
                style: Sx.sub.copyWith(color: Sx.amberText, fontWeight: FontWeight.w700),
              ),
            ),
          ],
        ),
        const SizedBox(height: 4),
        Text(
          '1. ShowXpress must be closed, or the write is queued bound to this path and file hashes.\n'
          '2. Every target file hash is rechecked before writing; any drift stops the export.\n'
          '3. Recovery journal and backups are saved outside the show folder for revert.\n'
          '4. param.ini is never written; fixtures.ini stays excluded unless opted in below.',
          style: Sx.sub.copyWith(color: Sx.text2, fontSize: 11.5, height: 1.3),
        ),
      ],
    ),
  );

  Widget _form() => SingleChildScrollView(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          _import
              ? 'Choose a ShowXpress folder and a new .sxshow file.'
              : _existing
              ? 'Export reviewed files into an existing ShowXpress show folder with preflight checks and an external recovery journal.'
              : 'Choose a standalone show and a new folder for the ShowXpress copy.',
          style: Sx.sub,
        ),
        if (!_import) ...[
          const SizedBox(height: 8),
          Seg<TransferDestination>(
            value: _destinationMode,
            options: const {TransferDestination.copy: 'New copy folder', TransferDestination.existing: 'Into an existing show folder'},
            onChanged: _setDestinationMode,
          ),
        ],
        const SizedBox(height: 10),
        _field(_import ? 'ShowXpress source folder' : 'Standalone source file', _source, folder: _import),
        const SizedBox(height: 8),
        _field(
          _import
              ? 'New standalone file'
              : _existing
              ? 'Existing ShowXpress show folder'
              : 'New destination folder',
          _destination,
          folder: true,
          destination: true,
        ),
        if (!_existing) ...[
          const SizedBox(height: 8),
          _field('Previous transfer for comparison', _previous, folder: !_import),
          const SizedBox(height: 6),
          Text('Optional. Any different versions stay in separate copies.', style: Sx.sub),
        ],
        if (_import)
          CheckboxListTile(
            contentPadding: EdgeInsets.zero,
            title: const Text('Bake compatible movements into scene steps'),
            subtitle: const Text('Baked scenes lose their editable generator settings.'),
            value: _bakeMovements,
            onChanged: _busy ? null : (value) => setState(() => _bakeMovements = value ?? false),
          ),
        if (_existing) ...[
          const SizedBox(height: 8),
          _preflightBox(),
          const SizedBox(height: 2),
          CheckboxListTile(
            dense: true,
            visualDensity: VisualDensity.compact,
            contentPadding: EdgeInsets.zero,
            title: const Text('Include fixtures.ini (fixture patch)'),
            subtitle: Text(
              'Off by default. Opt in only if you want to replace the destination show patch. Never writes param.ini.',
              style: Sx.sub.copyWith(fontSize: 11.5),
            ),
            value: _includeFixtures,
            onChanged: _busy ? null : (value) => setState(() => _includeFixtures = value ?? false),
          ),
          if (_includeFixtures)
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              decoration: Sx.tint(Sx.amber, radius: 8),
              child: Row(
                children: [
                  Icon(Icons.warning_amber, size: 15, color: Sx.amberText),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      'Amber warning: fixtures.ini will be replaced in the destination ShowXpress show folder.',
                      style: Sx.sub.copyWith(color: Sx.amberText, fontWeight: FontWeight.w600, fontSize: 11.5),
                    ),
                  ),
                ],
              ),
            ),
        ],
      ],
    ),
  );

  Widget _pill(String text, Color border, Color ink) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
    decoration: Sx.tint(border, radius: 99),
    child: Text(
      text,
      style: Sx.sub.copyWith(color: ink, fontSize: 11.5, fontWeight: FontWeight.w600),
    ),
  );

  Widget _reported(TransferReview review) {
    final existing = review.isExisting;
    final kinds = review.items.map((e) => e.disposition).toSet();
    final actions = review.items.map((e) => e.action).where((a) => a != TransferFileAction.none).toSet();
    bool matches(TransferItem item) {
      if (_filter.isEmpty) return true;
      if (existing && _filter.startsWith('act:')) return item.action.name == _filter.substring(4);
      return item.disposition.name == _filter;
    }

    Color itemColor(TransferItem item) {
      if (existing) {
        return switch (item.action) {
          TransferFileAction.create => Sx.green,
          TransferFileAction.replace => Sx.amberText,
          TransferFileAction.unchanged => Sx.dim,
          TransferFileAction.skipped => Sx.dim,
          TransferFileAction.none =>
            item.detail.startsWith('Added button')
                ? Sx.green
                : item.detail.startsWith('Changed file:') || item.detail.startsWith('Updated button')
                ? Sx.amberText
                : item.detail.startsWith('Left alone') || item.detail.startsWith('Unchanged button')
                ? Sx.dim
                : Sx.text2,
        };
      }
      return item.disposition == TransferDisposition.conflict ? Sx.amberText : Sx.text2;
    }

    return CustomScrollView(
      slivers: [
        SliverToBoxAdapter(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text('Source', style: Sx.title),
              SelectableText(review.source, style: Sx.sub),
              const SizedBox(height: 7),
              Wrap(
                spacing: 8,
                runSpacing: 4,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Text(existing ? 'Existing show folder' : 'New destination', style: Sx.title),
                  if (existing) _pill('Live folder checks active', Sx.amber, Sx.amberText),
                ],
              ),
              SelectableText(review.destination, style: Sx.sub),
              if (existing) ...[
                const SizedBox(height: 8),
                Wrap(
                  spacing: 6,
                  runSpacing: 6,
                  children: [
                    _pill('${review.createCount} to create', Sx.green, Sx.green),
                    _pill('${review.replaceCount} to replace', Sx.amber, Sx.amberText),
                    _pill('${review.unchangedCount} left alone', Sx.line2, Sx.text2),
                  ],
                ),
                if (review.includeFixtures) ...[
                  const SizedBox(height: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                    decoration: Sx.tint(Sx.amber, radius: 8),
                    child: Text(
                      'fixtures.ini is opted in and will be replaced. param.ini is never written.',
                      style: Sx.sub.copyWith(color: Sx.amberText, fontWeight: FontWeight.w600, fontSize: 12),
                    ),
                  ),
                ],
                if (review.sxOpen) ...[
                  const SizedBox(height: 8),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                    decoration: Sx.tint(Sx.amber, radius: 8),
                    child: Text(
                      'ShowXpress is open. Applying queues this export to run after ShowXpress closes if every file hash still matches.',
                      style: Sx.sub.copyWith(color: Sx.amberText, fontWeight: FontWeight.w600, fontSize: 12),
                    ),
                  ),
                ],
                if (review.writeCount == 0) ...[
                  const SizedBox(height: 8),
                  Text('Every supported file already matches the show folder. Nothing needs to be written.', style: Sx.sub),
                ],
              ] else if (!_import) ...[
                const SizedBox(height: 7),
                Text('Set up the matching fixture patch in ShowXpress to use this copy.', style: Sx.sub),
              ],
              const SizedBox(height: 10),
              SxMenu<String>(
                items: {
                  '': 'All items (${review.items.length})',
                  if (existing)
                    for (final act in [TransferFileAction.create, TransferFileAction.replace, TransferFileAction.unchanged, TransferFileAction.skipped])
                      if (actions.contains(act)) 'act:${act.name}': '${act.label} (${review.items.where((i) => i.action == act).length})',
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
              if (matches(item))
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(item.path, style: Sx.title),
                      Text(
                        item.action != TransferFileAction.none ? '${item.action.label} (${item.disposition.label})' : item.disposition.label,
                        style: Sx.sub.copyWith(color: itemColor(item), fontWeight: FontWeight.w600),
                      ),
                      Text(item.detail, style: Sx.sub),
                      if (item.beforeSha.isNotEmpty || item.afterSha.isNotEmpty)
                        SelectableText(
                          'Before: ${_shortSha(item.beforeSha)}   After: ${_shortSha(item.afterSha)}',
                          style: Sx.sub.copyWith(fontSize: 11.5, color: Sx.dim),
                        ),
                    ],
                  ),
                ),
          ],
        ),
      ],
    );
  }

  Widget _completed() => SingleChildScrollView(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(_doneMessage, style: Sx.sub.copyWith(color: Sx.text)),
        if (_journalPath.isNotEmpty) ...[
          const SizedBox(height: 12),
          Text('Recovery journal (outside show folder)', style: Sx.title),
          const SizedBox(height: 4),
          SelectableText(_journalPath, style: Sx.sub),
        ],
      ],
    ),
  );

  @override
  Widget build(BuildContext context) {
    final review = _review;
    final title = _done
        ? (_reverted
              ? 'Export reverted'
              : _queued
              ? 'Export queued'
              : _existing
              ? 'Export complete'
              : 'Copy created')
        : widget.kind.label;
    final applyLabel = _import
        ? 'Create standalone show'
        : review != null && review.isExisting
        ? (review.sxOpen ? 'Queue export for ShowXpress' : 'Export into show folder')
        : 'Create ShowXpress copy';
    final canApply = review != null && (!review.isExisting || review.writeCount > 0);
    return AlertDialog(
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: Text(title),
      content: SizedBox(
        width: 640,
        height: (MediaQuery.sizeOf(context).height * .62).clamp(180.0, 520.0).toDouble(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (_busy) Text(review == null ? 'Checking the source and destination.' : 'Applying reviewed transfer.', style: Sx.sub),
            ErrorBox(_error),
            Expanded(
              child: _done
                  ? _completed()
                  : review == null
                  ? _form()
                  : _reported(review),
            ),
          ],
        ),
      ),
      actions: [
        OutlinedButton(onPressed: _busy ? null : () => Navigator.pop(context), child: Text(_done ? 'Close' : 'Cancel')),
        if (!_done && review == null) MiniButton('Review transfer', primary: true, onPressed: _busy ? null : _fetch),
        if (!_done && review != null) ...[
          MiniButton(
            'Edit options',
            onPressed: _busy
                ? null
                : () => setState(() {
                    _review = null;
                    _error = _filter = '';
                  }),
          ),
          MiniButton(applyLabel, primary: true, onPressed: _busy || !canApply ? null : () => _apply(review)),
        ],
        if (_done && _import) FilledButton(onPressed: () => Navigator.pop(context, review!.destination), child: const Text('Open standalone show')),
        if (_done && _existing && !_queued && !_reverted && _journalId.isNotEmpty)
          MiniButton('Revert export', danger: true, onPressed: _busy ? null : _revertApplied),
      ],
    );
  }
}

class _JournalsDialog extends StatefulWidget {
  const _JournalsDialog(this.client, {required this.sxOpen});

  final SxClient client;
  final bool sxOpen;

  @override
  State<_JournalsDialog> createState() => _JournalsDialogState();
}

class _JournalsDialogState extends State<_JournalsDialog> {
  List<TransferJournalInfo>? _journals;
  var _error = '';
  var _notice = '';
  var _busy = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      final list = await widget.client.transferJournals();
      if (mounted) setState(() => _journals = list);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _revert(TransferJournalInfo journal) async {
    final ok = await sxAsk(
      context,
      widget.sxOpen ? 'Queue export revert?' : 'Revert exported files?',
      'Restores ${journal.files.length} file(s) in ${journal.destination} from the external recovery journal.',
      widget.sxOpen ? 'Queue revert' : 'Revert export',
      cancel: 'Cancel',
    );
    if (!ok || !mounted) return;
    setState(() {
      _busy = true;
      _error = '';
      _notice = '';
    });
    try {
      final r = await widget.client.revertTransfer(journal.id, queue: widget.sxOpen);
      if (!r.ok) throw ApiException(r.error);
      if (mounted) {
        setState(() {
          _notice = r.extra['queued'] == true
              ? 'Queued revert for ${journal.destination}. It will run after ShowXpress closes.'
              : (r.out.isNotEmpty ? r.out : 'Reverted export.');
        });
      }
      await _load();
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final journals = _journals;
    return AlertDialog(
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: const Text('Transfer recovery journals'),
      content: SizedBox(
        width: 640,
        height: (MediaQuery.sizeOf(context).height * .55).clamp(180.0, 460.0).toDouble(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text('Saved outside the show folder so an existing-folder export can be inspected or reverted.', style: Sx.sub),
            if (_busy && journals == null)
              Padding(
                padding: const EdgeInsets.only(top: 10),
                child: Text('Reading recovery journals.', style: Sx.sub),
              ),
            ErrorBox(_error),
            if (_notice.isNotEmpty)
              Container(
                margin: const EdgeInsets.only(top: 8),
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                decoration: Sx.tint(Sx.green, radius: 8),
                child: Text(_notice, style: Sx.sub.copyWith(color: Sx.green)),
              ),
            const SizedBox(height: 10),
            Expanded(
              child: journals == null
                  ? const SizedBox.shrink()
                  : journals.isEmpty
                  ? Text('No existing-folder exports have been recorded yet.', style: Sx.sub)
                  : ListView.separated(
                      itemCount: journals.length,
                      separatorBuilder: (_, _) => const SizedBox(height: 8),
                      itemBuilder: (context, i) {
                        final j = journals[i];
                        final status = j.reverted
                            ? 'Reverted'
                            : j.finished
                            ? 'Completed'
                            : 'Interrupted';
                        return Container(
                          padding: const EdgeInsets.all(10),
                          decoration: BoxDecoration(
                            color: Sx.panel,
                            border: Border.all(color: Sx.line),
                            borderRadius: BorderRadius.circular(10),
                          ),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Expanded(child: Text(j.destination, style: Sx.title.copyWith(fontSize: 13))),
                                  const SizedBox(width: 8),
                                  Text(
                                    status,
                                    style: Sx.sub.copyWith(
                                      color: j.reverted
                                          ? Sx.dim
                                          : j.finished
                                          ? Sx.green
                                          : Sx.amberText,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text('${j.files.length} file(s), ${j.at}${j.includeFixtures ? ', included fixtures.ini' : ''}', style: Sx.sub),
                              if (j.journalPath.isNotEmpty) SelectableText(j.journalPath, style: Sx.sub.copyWith(fontSize: 11.5)),
                              const SizedBox(height: 6),
                              for (final f in j.files.take(6))
                                Text(
                                  '${f.action.label}: ${f.path} (Before: ${_shortSha(f.beforeSha)}, After: ${_shortSha(f.afterSha)})',
                                  style: Sx.sub.copyWith(fontSize: 11.5),
                                ),
                              if (j.files.length > 6) Text('and ${j.files.length - 6} more file(s)', style: Sx.sub.copyWith(fontSize: 11.5)),
                              if (!j.reverted) ...[
                                const SizedBox(height: 8),
                                MiniButton(widget.sxOpen ? 'Queue revert' : 'Revert export', danger: true, onPressed: _busy ? null : () => _revert(j)),
                              ],
                            ],
                          ),
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
      actions: [OutlinedButton(onPressed: _busy ? null : () => Navigator.pop(context), child: const Text('Close'))],
    );
  }
}
