import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import 'app_state.dart';
import 'sx_control.dart';
import 'theme.dart';
import 'widgets/sx_widgets.dart';

/// Changes the document after confirming the output owner and any local edits.
Future<void> chooseWorkspace(BuildContext context, WorkspaceMode mode, {String? path}) async {
  final app = AppScope.read(context);
  final current = app.workspace;
  if (current == null || path == null && current.mode == mode) return;
  final output = current.output;
  final dirty = app.dirtyTabs.isNotEmpty;
  if (output.isNotEmpty || dirty) {
    final text = [
      if (output.isNotEmpty) 'Output must stop before opening the ${mode.label} workspace.',
      if (dirty) 'Unsaved changes on this device will be discarded.',
    ].join('\n\n');
    final title = switch (output) {
      '' => 'Switch workspace?',
      'Live output' => 'Stop live output?',
      _ when output.contains(' and ') => 'Stop $output?',
      _ => 'Stop $output output?',
    };
    if (!await sxAsk(context, title, text, output.isEmpty ? 'Discard changes and switch' : 'Stop output and switch', cancel: 'Stay here')) return;
  }
  if (!context.mounted) return;
  app.setBusy('Opening workspace.');
  try {
    final next = await app.client.switchWorkspace(mode, path: path, stop: output.isEmpty ? null : output);
    if (!app.disposed) app.useWorkspace(next, confirmed: true);
  } on ApiException catch (error) {
    if (!app.disposed) app.showResult(failedResult('sx', error.message));
  } finally {
    if (!app.disposed) {
      app.setBusy('');
      await app.refresh();
    }
  }
}

/// The document name, format badge and mode switch in the global header.
class WorkspaceSwitch extends StatelessWidget {
  const WorkspaceSwitch(this.info, {super.key});
  final WorkspaceInfo info;

  @override
  Widget build(BuildContext context) {
    final phone = sxPhone(context);
    Color accent(WorkspaceMode mode) => mode == WorkspaceMode.studio ? Sx.accent : Sx.amber;
    Color ink(WorkspaceMode mode) => mode == WorkspaceMode.studio ? Sx.accent : Sx.amberText;
    final tone = accent(info.mode);
    final label = SizedBox(
      width: phone
          ? null
          : MediaQuery.sizeOf(context).width < 1100
          ? 140
          : 190,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(info.name.isEmpty ? 'No show selected' : info.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: Sx.title.copyWith(fontSize: 14)),
          const SizedBox(height: 3),
          DecoratedBox(
            decoration: Sx.tint(tone, radius: 8),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
              child: Text(
                info.mode.document,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: Sx.sub.copyWith(color: ink(info.mode), fontSize: 11),
              ),
            ),
          ),
        ],
      ),
    );
    Widget segment(WorkspaceMode mode) => Semantics(
      selected: mode == info.mode,
      button: true,
      label: 'Workspace: ${mode.label}',
      child: Tooltip(
        message: mode == info.mode
            ? 'Workspace: ${mode.label}. This is the kind of show SX Studio is working on.'
            : 'Switch workspace to ${mode.label}. This changes the whole show SX Studio works on, not just the view.',
        child: InkWell(
          borderRadius: BorderRadius.circular(7),
          onTap: mode == info.mode ? null : () => chooseWorkspace(context, mode),
          child: Container(
            alignment: Alignment.center,
            padding: EdgeInsets.symmetric(horizontal: phone ? 5 : 14, vertical: 8),
            decoration: mode == info.mode ? Sx.tint(accent(mode), radius: 7) : null,
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: Text(
                mode.label,
                style: Sx.sub.copyWith(color: mode == info.mode ? ink(mode) : Sx.text2, fontWeight: FontWeight.w600),
              ),
            ),
          ),
        ),
      ),
    );
    return Row(
      mainAxisSize: phone ? MainAxisSize.max : MainAxisSize.min,
      children: [
        if (phone) Expanded(child: label) else label,
        SizedBox(width: phone ? 6 : 9),
        DecoratedBox(
          decoration: BoxDecoration(
            color: Sx.panel,
            border: Border.all(color: Sx.line),
            borderRadius: BorderRadius.circular(10),
          ),
          child: Padding(
            padding: const EdgeInsets.all(3),
            child: phone
                ? SizedBox(
                    width: 146,
                    child: Row(children: [for (final mode in WorkspaceMode.values) Expanded(child: segment(mode))]),
                  )
                : Row(mainAxisSize: MainAxisSize.min, children: WorkspaceMode.values.map(segment).toList()),
          ),
        ),
      ],
    );
  }
}
