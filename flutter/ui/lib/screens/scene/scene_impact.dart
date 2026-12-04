import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

class SceneImpactPanel extends StatefulWidget {
  const SceneImpactPanel(this.client, this.file, {this.editable = true, super.key});

  final SxClient client;
  final String file;
  final bool editable;

  @override
  State<SceneImpactPanel> createState() => _SceneImpactPanelState();
}

class _SceneImpactPanelState extends State<SceneImpactPanel> {
  Json? _impact;
  String _error = '';
  bool _busy = true;

  @override
  void initState() {
    super.initState();
    _run(() => widget.client.sceneImpact(widget.file));
  }

  Future<void> _run(Future<Json> Function() request) async {
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      final result = await request();
      if (mounted) setState(() => _impact = result);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final impact = _impact;
    final items = impact?.list('items', (item) => item) ?? const <Json>[];
    return AlertDialog(
      backgroundColor: Sx.panel,
      scrollable: true,
      title: Text('What touches this scene', style: Sx.title),
      content: SizedBox(
        width: 480,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (_busy) Text('Checking the show.', style: Sx.sub),
            ErrorBox(_error),
            if (impact != null) ...[
              if (impact['allMovers'] case final bool all)
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Use all movers'),
                  subtitle: const Text('Turn off to follow the hung rig.'),
                  value: all,
                  onChanged: _busy || !widget.editable ? null : (on) => _run(() => widget.client.scenePolicy(widget.file, impact.str('show'), allMovers: on)),
                ),
              if (impact['roomAim'] case final bool room)
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Apply Room Aim'),
                  value: room,
                  onChanged: _busy || !widget.editable ? null : (on) => _run(() => widget.client.scenePolicy(widget.file, impact.str('show'), roomAim: on)),
                ),
              if (items.isEmpty) Text('No tools or playback links reference this scene.', style: Sx.sub),
              for (final (kind, title) in [
                ('runtime', 'Live runtime overlays'),
                ('writer', 'Tools that can write this file'),
                ('reference', 'Playback references'),
              ]) ...[
                const SizedBox(height: 10),
                Text(title, style: Sx.title),
                for (final item in items.where((item) => (item.strOrNull('kind') ?? 'reference') == kind))
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    dense: true,
                    title: Text(item.str('area')),
                    subtitle: Text(item.str('detail'), style: Sx.sub),
                    trailing: switch (item['slot']) {
                      final String slot when widget.editable => MiniButton(
                        'Release live layer',
                        danger: true,
                        onPressed: _busy ? null : () => _run(() => widget.client.sceneReleaseLayer(widget.file, impact.str('show'), slot)),
                      ),
                      _ => null,
                    },
                  ),
                if (kind == 'writer' && impact.str('beamLooks').isNotEmpty)
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    dense: true,
                    title: const Text('Beam looks'),
                    subtitle: Text(impact.str('beamLooks'), style: Sx.sub),
                  ),
              ],
            ],
          ],
        ),
      ),
      actions: [MiniButton('Close', onPressed: () => Navigator.pop(context))],
    );
  }
}
