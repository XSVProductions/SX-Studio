import 'dart:io';
import 'dart:isolate';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import 'artnet_origins.dart';
import 'dmx_output.dart';
import 'net_adapters.dart';

// Art-Net: DMX in UDP packets on the network, to an Art-Net node (a box that
// turns it into DMX, like a DMXking eDMX) or to lights that take Art-Net
// themselves. One ArtDmx packet per universe, sent when the universe changed
// and at least once a second (the standard asks for one every 4 seconds at
// most, and many nodes go dark without it).
//
// New in the Flutter app: ShowXpress has no such output from SX Studio. Not
// run with a real node yet.

/// Art-Net's UDP port.
const artNetPort = 6454;

/// One ArtDmx packet: [data] (2 to 512 channels, an even count) for the
/// 15-bit port-address [universe] (0 is the first, often shown as 0:0:0).
/// [sequence] is 1 to 255, counting up, or 0 for none.
Uint8List artDmxPacket(Uint8List data, {required int universe, int sequence = 0}) {
  var n = data.length.clamp(2, 512).toInt();
  if (n.isOdd) n++;
  final out = Uint8List(18 + n);
  out.setAll(0, 'Art-Net'.codeUnits); // out[7] stays 0
  out[8] = 0x00; // OpDmx 0x5000, low byte first
  out[9] = 0x50;
  out[10] = 0; // protocol version 14, high byte first
  out[11] = 14;
  out[12] = sequence & 0xFF;
  out[13] = 0; // physical port
  out[14] = universe & 0xFF; // SubUni: sub-net and universe
  out[15] = (universe >> 8) & 0x7F; // Net
  out[16] = n >> 8; // length, high byte first
  out[17] = n & 0xFF;
  for (var i = 0; i < n && i < data.length; i++) {
    out[18 + i] = data[i];
  }
  return out;
}

/// Reads an ArtDmx packet: its 15-bit port-address and its channels, always
/// 512 of them (a short packet leaves the rest at 0). Null for anything that
/// isn't ArtDmx (ArtPoll and the other Art-Net packets, or not Art-Net).
({int universe, Uint8List data})? parseArtDmx(Uint8List p) {
  if (p.length < 18) return null;
  const id = 'Art-Net';
  for (var i = 0; i < id.length; i++) {
    if (p[i] != id.codeUnitAt(i)) return null;
  }
  if (p[7] != 0 || p[8] != 0x00 || p[9] != 0x50) return null;
  final n = math.min(math.min(512, (p[16] << 8) | p[17]), p.length - 18);
  final data = Uint8List(512)..setRange(0, n, p, 18);
  return (universe: p[14] | ((p[15] & 0x7F) << 8), data: data);
}

/// DMX to Art-Net. SX Studio's universes 1 to [count] go to port-addresses
/// [first] to [first] + [count] - 1, sent to [host] ('' = everyone on the
/// network, by broadcast).
class ArtNetDmx implements DmxOutput {
  ArtNetDmx._(this.name, this._sock, this._to, this._port, this.first, this.count, this._originRelay, this.boundAddress, this.warning);

  /// Opens a UDP socket. Throws [DmxError] when [host] isn't an address or
  /// the network can't be used. Optional [localAddress] binds to a specific
  /// IPv4 adapter (falling back to Automatic with [warning] if missing).
  static Future<ArtNetDmx> open({
    required String host,
    required int first,
    required int count,
    int port = artNetPort,
    String localAddress = '',
    SendPort? originRelay,
    Future<List<NetworkAdapter>> Function()? listAdapters,
  }) async {
    final h = host.trim();
    InternetAddress? explicitHost;
    if (h.isNotEmpty) {
      final a = InternetAddress.tryParse(h);
      if (a == null || a.type != InternetAddressType.IPv4) throw DmxError('$h is not an IP address like 2.0.0.10. Fix it in Settings > DMX output.');
      explicitHost = a;
    }
    final resolved = await resolveLocalAdapter(localAddress, listAdapters: listAdapters);
    var bound = resolved.bind;
    var warning = resolved.warning;
    RawDatagramSocket s;
    try {
      s = await RawDatagramSocket.bind(bound, 0, reuseAddress: false);
    } on SocketException catch (e) {
      if (bound != InternetAddress.anyIPv4) {
        try {
          s = await RawDatagramSocket.bind(InternetAddress.anyIPv4, 0, reuseAddress: false);
          bound = InternetAddress.anyIPv4;
          warning = 'Saved network adapter ${localAddress.trim()} could not be bound; using Automatic.';
        } on SocketException catch (e2) {
          throw DmxError('Art-Net could not use the network: ${e2.message}');
        }
      } else {
        throw DmxError('Art-Net could not use the network: ${e.message}');
      }
    }
    try {
      await registerArtNetOrigin(originRelay, s.port);
    } on Exception {
      s.close();
      throw DmxError('Art-Net could not register its local source port.');
    }
    s.broadcastEnabled = true;
    final to = explicitHost ?? (bound == InternetAddress.anyIPv4 ? InternetAddress('255.255.255.255') : subnetBroadcast(bound, resolved.netmask));
    final c = count.clamp(1, 16).toInt();
    final f = first.clamp(0, 0x7FFF - c + 1).toInt();
    final where = h.isEmpty ? (bound == InternetAddress.anyIPv4 ? 'the whole network' : to.address) : h;
    final via = bound == InternetAddress.anyIPv4 ? '' : ' via ${bound.address}';
    return ArtNetDmx._('Art-Net to $where$via, universe $f${c > 1 ? ' to ${f + c - 1}' : ''}', s, to, port, f, c, originRelay, bound, warning);
  }

  @override
  final String name;
  final RawDatagramSocket _sock;
  final InternetAddress _to;
  final int _port;
  final SendPort? _originRelay;

  /// The local IPv4 address this socket is bound to (`0.0.0.0` for Automatic).
  final InternetAddress boundAddress;

  /// The destination IPv4 address packets are sent to.
  InternetAddress get targetAddress => _to;

  /// Non-empty when a saved local adapter was missing and fell back to Automatic.
  final String warning;

  /// The port-address SX Studio's universe 1 goes to, and how many universes are sent.
  final int first, count;

  final _sent = Uint8List(dmxFrameSize);
  final _lastAt = <int, DateTime>{};
  final _seq = <int, int>{};
  bool _closed = false;

  @override
  void send(Uint8List frame, {bool force = false}) {
    if (_closed) return;
    final now = DateTime.now();
    for (var u = 0; u < count; u++) {
      final from = u * 512;
      var changed = false;
      for (var i = from; i < from + 512; i++) {
        if (frame[i] != _sent[i]) {
          changed = true;
          _sent[i] = frame[i];
        }
      }
      final last = _lastAt[u];
      if (!force && !changed && last != null && now.difference(last) < const Duration(seconds: 1)) continue;
      _lastAt[u] = now;
      final seq = _seq[u] = ((_seq[u] ?? 0) % 255) + 1;
      try {
        _sock.send(artDmxPacket(Uint8List.sublistView(_sent, from, from + 512), universe: first + u, sequence: seq), _to, _port);
      } on SocketException {
        // no network right now: the next frame tries again
      }
    }
  }

  @override
  Future<void> close() async {
    if (_closed) return;
    _closed = true;
    _originRelay?.send(_sock.port);
    _sock.close();
  }
}
