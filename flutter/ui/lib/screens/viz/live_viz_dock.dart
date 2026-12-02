import 'dart:async';

import 'package:flutter/widgets.dart';
import 'package:sx_api/sx_api.dart';

import '../../widgets/sx_widgets.dart';
import 'viz_host.dart';
import 'viz_stream.dart';

/// Hosts the compact 3D view next to the Live board while the tab is visible.
class LiveVizDock extends StatefulWidget {
  const LiveVizDock({super.key, required this.client, this.venueId, this.rigId});

  final SxClient client;
  final String? venueId, rigId;

  @override
  State<LiveVizDock> createState() => _LiveVizDockState();
}

class _LiveVizDockState extends State<LiveVizDock> {
  final _host = VizHostController();
  late final VizTicketer _ticketer;
  late final StreamSubscription<Json> _messages;
  late final AppLifecycleListener _life;
  var _active = true;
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
        _ticketer.setActive(_active);
        _host.setActive(_active);
      },
    );
  }

  void _onPage(Json message) {
    switch (message['type']) {
      case 'ready':
        _host.setActive(_active);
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
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const SxHeader('3D view'),
        const SizedBox(height: 10),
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
