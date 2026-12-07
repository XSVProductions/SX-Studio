import 'package:file_selector/file_selector.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../../workspace_switch.dart';

/// The current project's identity and the laptop-only document picker.
class WorkspaceCard extends StatelessWidget {
  const WorkspaceCard({super.key});

  @override
  Widget build(BuildContext context) {
    final workspace = AppScope.of(context).workspace;
    if (workspace == null) return const SizedBox.shrink();
    final studio = workspace.mode == WorkspaceMode.studio;
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(workspace.mode.document),
          const SizedBox(height: 7),
          SelectableText(workspace.path.isEmpty ? 'No show selected' : workspace.path, style: Sx.sub),
          const SizedBox(height: 10),
          MiniButton(studio ? 'Open standalone show' : 'Choose ShowXpress folder', onPressed: () => _pick(context, workspace)),
        ],
      ),
    );
  }

  Future<void> _pick(BuildContext context, WorkspaceInfo workspace) async {
    final studio = workspace.mode == WorkspaceMode.studio;
    String? path;
    if (kIsWeb) {
      path = await showDialog<String>(
        context: context,
        builder: (_) => _PathDialog(studio: studio),
      );
    } else if (studio) {
      path = (await openFile(
        acceptedTypeGroups: const [
          XTypeGroup(label: 'SX Studio show', extensions: ['sxshow'], uniformTypeIdentifiers: ['public.data']),
        ],
      ))?.path;
    } else {
      path = await getDirectoryPath();
    }
    if (path != null && path.isNotEmpty && context.mounted) await chooseWorkspace(context, workspace.mode, path: path);
  }
}

class _PathDialog extends StatefulWidget {
  const _PathDialog({required this.studio});
  final bool studio;

  @override
  State<_PathDialog> createState() => _PathDialogState();
}

class _PathDialogState extends State<_PathDialog> {
  final _path = TextEditingController();

  @override
  void dispose() {
    _path.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: Text(widget.studio ? 'Open standalone show' : 'Choose ShowXpress folder'),
    content: TextField(
      controller: _path,
      decoration: const InputDecoration(labelText: 'Path on the laptop'),
      autofocus: true,
    ),
    actions: [
      OutlinedButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      MiniButton('Open', primary: true, onPressed: () => Navigator.pop(context, _path.text.trim())),
    ],
  );
}
