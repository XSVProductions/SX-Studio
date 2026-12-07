import 'dart:async';

import 'artnet_origins.dart';
import 'dmx_output.dart';
import 'live_dmx.dart';

/// Whether a [DmxError] while opening output is transient right after
/// ShowXpress closes (USB interface or COM port still releasing).
bool isRetryableDmxOpenError(DmxError e) =>
    e.message.startsWith('The DMX interface (D512S) was not found') ||
    (e.message.startsWith('The Enttec DMX USB Pro on ') && e.message.contains('would not open:'));

/// Who holds the DMX interface. Only one of ShowXpress, live output (live
/// aim, editor previews) and the SX Player can have it at a time.
class DmxHub {
  DmxHub(this.spec, {Future<LiveDmx> Function(DmxSpec spec)? starter, this.retryDelay = const Duration(milliseconds: 1500)}) : _starter = starter;

  /// Which output to open. Fake in tests and development.
  DmxSpec spec;

  final Future<LiveDmx> Function(DmxSpec spec)? _starter;
  final Duration retryDelay;

  /// Tracks local Art-Net output ports so the visualiser cannot read them back.
  final artNetOrigins = ArtNetOrigins();

  LiveDmx? _live;

  /// The SX Player's side, set by the player when it exists.
  bool Function() playerOn = () => false;
  Future<void> Function() stopPlayer = () async {};

  /// The running live output, or null.
  LiveDmx? get live => (_live?.running ?? false) ? _live : null;

  bool get liveOn => live != null;

  /// True while SX Studio itself is sending DMX.
  bool get busy => liveOn || playerOn();

  /// Starts live output, stopping an earlier one. Right after ShowXpress
  /// closes the interface can take a moment to be free, so this tries three
  /// times. Throws [DmxError] with a message for the user.
  Future<LiveDmx> startLive() async {
    await stopLive();
    DmxError? last;
    for (var attempt = 0; attempt < 3; attempt++) {
      if (attempt > 0) await Future<void>.delayed(retryDelay);
      try {
        return _live = await (_starter != null ? _starter(spec) : LiveDmx.start(spec, artNetOriginRelay: artNetOrigins.relay));
      } on DmxError catch (e) {
        last = e;
        if (!isRetryableDmxOpenError(e)) break;
      }
    }
    throw last!;
  }

  Future<void> stopLive() async {
    final l = _live;
    _live = null;
    if (l != null && l.running) await l.stop();
  }

  /// Lights out and everything released, for when the app quits or
  /// ShowXpress is about to open.
  Future<void> stopAll() async {
    await stopLive();
    if (playerOn()) await stopPlayer();
  }
}
