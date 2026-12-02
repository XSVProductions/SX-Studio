import 'dart:isolate';

/// Knows which UDP source ports this process owns, including DMX isolates.
/// An Art-Net packet has no source CID, so host address alone cannot identify
/// our output when ShowXpress also sends from the laptop.
class ArtNetOrigins {
  ArtNetOrigins() {
    _messages = RawReceivePort((Object? message) {
      if (message case (final int port, final SendPort reply)) {
        _ports[port] = null;
        reply.send(null);
      } else if (message case final int port when _ports.containsKey(port)) {
        _ports[port] = _clock.elapsedMilliseconds + 2500;
      }
    })..keepIsolateAlive = false;
  }

  late final RawReceivePort _messages;
  final _ports = <int, int?>{};
  final _clock = Stopwatch()..start();

  /// Send this port to an output isolate before opening its DMX socket.
  SendPort get relay => _messages.sendPort;

  /// Keeps recently closed origins long enough to reject queued datagrams.
  bool contains(int port) {
    final now = _clock.elapsedMilliseconds;
    _ports.removeWhere((_, expires) => expires != null && expires <= now);
    return _ports.containsKey(port);
  }

  /// Releases the registration endpoint on engine shutdown.
  void close() => _messages.close();
}

/// Registers a source port before an output sends its first packet.
Future<void> registerArtNetOrigin(SendPort? relay, int port) async {
  if (relay == null) return;
  final reply = ReceivePort();
  try {
    relay.send((port, reply.sendPort));
    await reply.first.timeout(const Duration(seconds: 2));
  } finally {
    reply.close();
  }
}
