import 'dart:async';

import 'package:sx_api/sx_api.dart';

/// Gets the 3D view its live stream (PROTOCOL.md, "Local transport").
///
/// The page never sees the laptop's token: this side POSTs for a one-use
/// ticket and hands the page only its `streamPath` (`stream.open`). When
/// the socket drops the page asks again (`stream.ticketNeeded`). Asking
/// again right after a failure waits longer each time (1, 2, 4, 8, 16, then
/// 30 seconds), and starts over once the page says it is connected.
/// Nothing is fetched while the view is hidden: the page closes its socket
/// then and asks again when it is shown.
class VizTicketer {
  VizTicketer({required this.fetch, required this.open, required this.onError});

  /// POSTs for a ticket and returns its `streamPath`. Throws on failure.
  final Future<String> Function() fetch;

  /// Sends `stream.open` with the path to the page.
  final void Function(String streamPath) open;

  /// Says why the stream couldn't start; empty clears it.
  final void Function(String message) onError;

  var _active = false;
  var _busy = false;
  var _failures = 0;
  Timer? _retry;
  var _disposed = false;

  /// Delays before the next ask, by how many asks in a row went nowhere.
  static const backoff = [Duration.zero, Duration(seconds: 1), Duration(seconds: 2), Duration(seconds: 4), Duration(seconds: 8), Duration(seconds: 16)];

  /// The longest wait between asks.
  static const longest = Duration(seconds: 30);

  /// Whether a request is waiting for its time or its answer.
  bool get pending => _busy || _retry != null;

  /// How long the next ask would wait.
  Duration get nextDelay => _failures < backoff.length ? backoff[_failures] : longest;

  /// The view is shown (true) or hidden. Hiding cancels a waiting ask.
  void setActive(bool active) {
    _active = active;
    if (!active) {
      _retry?.cancel();
      _retry = null;
    }
  }

  /// The page wants a stream: ask for a ticket now, or after the backoff.
  /// Ignored while hidden or while an ask is already on its way.
  void request() {
    if (_disposed || !_active || pending) return;
    final wait = nextDelay;
    _failures++;
    if (wait == Duration.zero) {
      _go();
    } else {
      _retry = Timer(wait, () {
        _retry = null;
        _go();
      });
    }
  }

  /// The page says the stream is up: the next drop asks again at once.
  void connected() {
    _failures = 0;
    onError('');
  }

  /// Forget the backoff, for a new venue or a fresh start.
  void reset() {
    _retry?.cancel();
    _retry = null;
    _failures = 0;
  }

  Future<void> _go() async {
    if (_disposed || !_active) return;
    _busy = true;
    try {
      final path = await fetch();
      if (_disposed || !_active) return;
      open(path);
    } on Object catch (e) {
      if (_disposed) return;
      onError(
        'The live view could not connect: ${switch (e) {
          ApiException(:final message) => message,
          FormatException(:final message) => message,
          _ => '$e',
        }}',
      );
      _busy = false;
      // keep trying while shown; the page may never ask again on its own
      request();
      return;
    } finally {
      _busy = false;
    }
  }

  void dispose() {
    _disposed = true;
    _retry?.cancel();
    _retry = null;
  }
}
