import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../widgets/sx_widgets.dart';
import 'viz_host.dart';
import 'viz_stream.dart';

/// Hosts the compact 3D view next to the Live board while the tab is visible.
class LiveVizDock extends StatefulWidget {
  const LiveVizDock({super.key, required this.client, this.venueId, this.rigId, this.onPopOut});

  final SxClient client;
  final String? venueId, rigId;
  final ValueChanged<String>? onPopOut;

  @override
  State<LiveVizDock> createState() => _LiveVizDockState();
}

class _LiveVizDockState extends State<LiveVizDock> {
  final _host = VizHostController();
  late final VizTicketer _ticketer;
  late final StreamSubscription<Json> _messages;
  late final AppLifecycleListener _life;
  var _active = true;
  var _paused = false;
  var _tier = 'auto';
  var _error = '';

  @override
  void initState() {
    super.initState();
    _ticketer = VizTicketer(
      fetch: () async {
        final ticket = await widget.client.vizTicket(venueId: widget.venueId, rigId: widget.rigId);
        final path = ticket.str('streamPath');
        if (!path.startsWith('/api/viz/stream?')) throw const FormatException('The laptop sent no stream path.');
        return path;
      },
      open: (path) => _host.send({'type': 'stream.open', 'version': 1, 'streamPath': path}),
      onError: (message) {
        if (mounted && _error != message) setState(() => _error = message);
      },
    )..setActive(true);
    _messages = _host.messages.listen(_onPage);
    _life = AppLifecycleListener(
      onStateChange: (state) {
        _active = state == AppLifecycleState.resumed || state == AppLifecycleState.inactive;
        _syncActive();
      },
    );
  }

  void _onPage(Json message) {
    switch (message['type']) {
      case 'ready':
        _host.send({'type': 'view.options', 'tier': _tier});
        _syncActive();
        _ticketer.reset();
        _ticketer.request();
      case 'stream.ticketNeeded':
        _ticketer.request();
      case 'stream.status' when message['state'] == 'connected':
        _ticketer.connected();
      case 'error':
        if (mounted) setState(() => _error = message.strOrNull('message') ?? 'The 3D view could not start.');
    }
  }

  void _syncActive() {
    final active = _active && !_paused;
    _ticketer.setActive(active);
    _host.setActive(active);
  }

  @override
  void dispose() {
    _life.dispose();
    _ticketer.dispose();
    unawaited(_messages.cancel());
    _host.setActive(false);
    _host.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => SxCard(
    padding: const EdgeInsets.all(8),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 6,
          runSpacing: 2,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            const Text('3D view'),
            if (widget.onPopOut case final pop?) MiniButton('Pop out', onPressed: () => pop(_tier)),
            DropdownButton<String>(
              isDense: true,
              value: _tier,
              items: const [
                DropdownMenuItem(value: 'auto', child: Text('Quality Auto')),
                DropdownMenuItem(value: 'lite', child: Text('Quality Lite')),
                DropdownMenuItem(value: 'balanced', child: Text('Quality Balanced')),
              ],
              onChanged: (tier) {
                if (tier == null || tier == _tier) return;
                setState(() => _tier = tier);
                _host.send({'type': 'view.options', 'tier': tier});
              },
            ),
            MiniButton(
              _paused ? 'Resume' : 'Pause',
              onPressed: () {
                setState(() => _paused = !_paused);
                _syncActive();
              },
            ),
          ],
        ),
        const SizedBox(height: 6),
        Expanded(
          child: VizHostView(
            url: widget.client.base.replace(path: '/viz/index.html', queryParameters: const {'host': 'dock', 'tier': 'auto'}),
            controller: _host,
          ),
        ),
        if (_error.isNotEmpty) ErrorBox(_error),
      ],
    ),
  );
}
