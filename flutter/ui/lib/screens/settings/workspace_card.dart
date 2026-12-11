import 'package:file_selector/file_selector.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../sx_control.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../../workspace_switch.dart';
import '../rig/hover.dart';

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
          if (studio) Text('Keep the .sxshow file outside the ShowXpress folder. For example, use a Studio Projects folder.', style: Sx.sub),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 6,
            children: [
              FilledButton(onPressed: () => _pick(context, workspace), child: Text(studio ? 'Open standalone show' : 'Choose ShowXpress folder')),
              if (studio && workspace.path.isNotEmpty)
                HoverTip(
                  message: 'Replace this project\'s control and layout settings with your ShowXpress setup. The current settings are backed up.',
                  touch: false,
                  child: OutlinedButton(onPressed: () => _copySetup(context), child: const Text('Copy my ShowXpress setup')),
                ),
            ],
          ),
          if (studio && workspace.path.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(
              'Brings your hotkeys, APC40 layout, tabs, scene layout, effects and music settings from the ShowXpress side into this project. A new project gets them by itself the first time it opens.',
              style: Sx.sub,
            ),
          ],
        ],
      ),
    );
  }

  Future<void> _copySetup(BuildContext context) async {
    final app = AppScope.read(context);
    if (!await sxAsk(
      context,
      'Copy your ShowXpress setup?',
      "This project's hotkeys, APC40 layout, tabs, scene layout, effects and music settings are replaced with the ones from the ShowXpress side. The project's own are kept in a backup folder. ShowXpress is not changed.",
      'Copy setup',
    )) {
      return;
    }
    app.setBusy('Copying setup.');
    try {
      final r = await app.client.copySetupFromShowXpress();
      if (app.disposed) return;
      app.useWorkspace(r.workspace);
      app.go('settings');
      app.showResult(SaveResult(ResultTone.ok, 'Setup copied', lead: r.out));
    } on ApiException catch (error) {
      if (!app.disposed) app.showResult(failedResult('gsync', error.message));
    } finally {
      if (!app.disposed) {
        app.setBusy('');
        await app.refresh();
      }
    }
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
