// PLACEHOLDER until the Codex branch (viz-p0-host) lands: the real desktop
// web view replaces this file. Same API as viz_host_web.dart.
import 'dart:async';

import 'package:flutter/widgets.dart';

class VizHostController {
  final _messages = StreamController<Map<String, Object?>>.broadcast();

  Stream<Map<String, Object?>> get messages => _messages.stream;

  void send(Map<String, Object?> msg) {}

  void setActive(bool active) => send({'type': 'active.set', 'active': active});

  void dispose() => _messages.close();
}

class VizHostView extends StatelessWidget {
  const VizHostView({super.key, required this.url, required this.controller});

  final Uri url;
  final VizHostController controller;

  @override
  Widget build(BuildContext context) => const Center(child: Text('The desktop 3D view is not built yet. Use Pop out.'));
}
