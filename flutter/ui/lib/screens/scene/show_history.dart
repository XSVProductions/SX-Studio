import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

class ShowHistoryPanel extends StatefulWidget {
  const ShowHistoryPanel(this.client, {required this.allowUndo, this.file, super.key});

  final SxClient client;
  final String? file;
  final bool allowUndo;

  @override
  State<ShowHistoryPanel> createState() => _ShowHistoryPanelState();
}

class _ShowHistoryPanelState extends State<ShowHistoryPanel> {
  List<Json>? _entries;
  String _error = '';
  bool _undoing = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final history = await widget.client.showHistory(file: widget.file == null ? null : 'scenes/${widget.file}');
      if (mounted) setState(() => _entries = history.list('entries', (entry) => entry));
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    }
  }

  Future<void> _file(Json entry, String path) async {
    try {
      final change = await widget.client.showHistoryFile(entry.str('id'), path);
      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (context) => AlertDialog(
          backgroundColor: Sx.panel,
          scrollable: true,
          title: Text(path, style: Sx.title),
          content: SizedBox(
            width: 620,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(change.str('detail'), style: Sx.sub),
                if (change.boolean('shortened')) Text('The file preview is shortened.', style: Sx.sub),
                for (final (label, key) in [('Before', 'before'), ('After', 'after')]) ...[
                  const SizedBox(height: 12),
                  Text(label, style: Sx.title),
                  SelectableText(change.strOrNull(key) ?? 'File absent', style: Sx.sub),
                ],
              ],
            ),
          ),
          actions: [MiniButton('Close', onPressed: () => Navigator.pop(context))],
        ),
      );
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    }
  }

  Future<void> _undo(Json entry) async {
    final yes = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: Sx.panel,
        title: Text('Undo this save?', style: Sx.title),
        content: Text('The files will be checked again before they are restored. Keep ShowXpress closed.', style: Sx.sub),
        actions: [
          MiniButton('Cancel', onPressed: () => Navigator.pop(context, false)),
          MiniButton('Undo save', primary: true, onPressed: () => Navigator.pop(context, true)),
        ],
      ),
    );
    if (!mounted || yes != true) return;
    setState(() {
      _undoing = true;
      _error = '';
    });
    try {
      final result = await widget.client.showHistoryUndo(entry.str('id'));
      if (!mounted) return;
      if (result.ok) {
        Navigator.pop(context, true);
      } else {
        setState(() => _error = result.error);
      }
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _undoing = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final entries = _entries;
    return AlertDialog(
      scrollable: true,
      backgroundColor: Sx.panel,
      title: Text('Change history', style: Sx.title),
      content: SizedBox(
        width: 560,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            ErrorBox(_error),
            if (entries == null && _error.isEmpty) Text('Reading history.', style: Sx.sub),
            if (entries?.isEmpty == true) Text('No recorded saves yet.', style: Sx.sub),
            if (!widget.allowUndo) Text('Finish your unsaved scene edits to use history undo.', style: Sx.sub),
            for (final entry in entries ?? const <Json>[])
              ExpansionTile(
                title: Text(entry.str('action')),
                subtitle: Text(DateTime.tryParse(entry.str('at'))?.toLocal().toString().split('.').first ?? '', style: Sx.sub),
                expandedCrossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  for (final file in entry.strList('files')) ListTile(dense: true, title: Text(file), onTap: _undoing ? null : () => _file(entry, file)),
                  if (entry.boolean('reversible'))
                    MiniButton('Undo', onPressed: _undoing || !widget.allowUndo ? null : () => _undo(entry))
                  else
                    Text(entry.str('reason'), style: Sx.sub),
                ],
              ),
          ],
        ),
      ),
      actions: [MiniButton('Close', onPressed: _undoing ? null : () => Navigator.pop(context))],
    );
  }
}
