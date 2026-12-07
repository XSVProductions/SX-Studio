import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import 'dmx_output.dart';
import 'net_adapters.dart';

// sACN (ANSI E1.31, "Streaming ACN"): DMX in UDP packets on the network, like
// Art-Net, and what most newer nodes and network lights take. One data packet
// per universe, sent when the universe changed and at least once a second (a
// receiver lets go of a source it hasn't heard from for 2.5 s). By default it
// goes to the universe's multicast address (239.255.x.y), so every node that
// listens to that universe gets it with no address typed. A node's IP address
// sends to that node only.
//
// New in SX Studio: ShowXpress has no sACN. Not run with a real node yet.

/// sACN's UDP port.
const sacnPort = 5568;

/// The highest sACN universe. Universe 0 is not used.
const sacnMaxUniverse = 63999;

/// What SX Studio calls itself to a node, in each packet.
const sacnSourceName = 'SX Studio';

/// The priority sACN sources send at by default. A node takes the highest.
const sacnPriority = 100;

const _acnId = [0x41, 0x53, 0x43, 0x2D, 0x45, 0x31, 0x2E, 0x31, 0x37, 0x00, 0x00, 0x00]; // ASC-E1.17

/// The multicast address a universe's packets go to: 239.255 and the universe's two bytes.
InternetAddress sacnMulticast(int universe) => InternetAddress('239.255.${(universe >> 8) & 0xFF}.${universe & 0xFF}');

/// One E1.31 data packet: [data] (1 to 512 channels) for [universe] (1 to
/// 63999), from source [cid] (16 bytes). [sequence] counts 0 to 255 per
/// universe. [terminated] tells the node this source has stopped.
Uint8List sacnPacket(Uint8List data, {required int universe, required List<int> cid, int sequence = 0, bool terminated = false}) {
  final n = data.length.clamp(1, 512).toInt();
  final out = Uint8List(126 + n);
  final b = ByteData.sublistView(out);
  // root layer
  b.setUint16(0, 0x0010); // preamble size
  b.setUint16(2, 0x0000); // postamble size
  out.setAll(4, _acnId);
  b.setUint16(16, 0x7000 | (out.length - 16)); // flags and length
  b.setUint32(18, 0x00000004); // VECTOR_ROOT_E131_DATA
  out.setRange(22, 38, cid);
  // framing layer
  b.setUint16(38, 0x7000 | (out.length - 38));
  b.setUint32(40, 0x00000002); // VECTOR_E131_DATA_PACKET
  final name = sacnSourceName.codeUnits;
  out.setRange(44, 44 + name.length, name); // 64 bytes, the rest stay 0
  out[108] = sacnPriority;
  b.setUint16(109, 0); // no synchronization
  out[111] = sequence & 0xFF;
  out[112] = terminated ? 0x40 : 0x00; // options: Stream_Terminated
  b.setUint16(113, universe);
  // DMP layer
  b.setUint16(115, 0x7000 | (out.length - 115));
  out[117] = 0x02; // VECTOR_DMP_SET_PROPERTY
  out[118] = 0xA1; // address and data type
  b.setUint16(119, 0x0000); // first property address
  b.setUint16(121, 0x0001); // address increment
  b.setUint16(123, n + 1); // the start code and the channels
  out[125] = 0x00; // DMX start code
  out.setRange(126, 126 + n, data);
  return out;
}

/// Reads an E1.31 data packet: its universe, its channels (always 512 of
/// them, a short packet leaves the rest at 0) and whether the source stopped.
/// Null for anything else.
({int universe, Uint8List data, bool terminated})? parseSacn(Uint8List p) {
  if (p.length < 126) return null;
  for (var i = 0; i < _acnId.length; i++) {
    if (p[4 + i] != _acnId[i]) return null;
  }
  final b = ByteData.sublistView(p);
  if (b.getUint32(18) != 4 || b.getUint32(40) != 2 || p[117] != 0x02 || p[125] != 0) return null;
  final n = math.min(math.min(512, b.getUint16(123) - 1), p.length - 126);
  final data = Uint8List(512)..setRange(0, n < 0 ? 0 : n, p, 126);
  return (universe: b.getUint16(113), data: data, terminated: p[112] & 0x40 != 0);
}

/// This computer's sACN source id: the same 16 bytes every time, so a node
/// sees one source across restarts. Made from the computer's name.
List<int> sacnCid([String? host]) {
  final seed = '${host ?? Platform.localHostname}|$sacnSourceName';
  // four 32-bit FNV-1a hashes of the text, each with its own salt
  List<int> fnv(int salt) {
    var h = 0x811c9dc5 ^ salt;
    for (final u in seed.codeUnits) {
      h ^= u;
      h = (h * 0x01000193) & 0xFFFFFFFF;
    }
    return [for (var i = 3; i >= 0; i--) (h >> (i * 8)) & 0xFF];
  }

  final id = [for (var salt = 0; salt < 4; salt++) ...fnv(salt)];
  id[6] = (id[6] & 0x0F) | 0x40; // a version 4 UUID's bits
  id[8] = (id[8] & 0x3F) | 0x80;
  return id;
}

/// DMX to sACN. SX Studio's universes 1 to [count] go to sACN universes
/// [first] to [first] + [count] - 1, sent to [host] ('' = each universe's
/// multicast address).
class SacnDmx implements DmxOutput {
  SacnDmx._(this.name, this._sock, this._to, this._port, this.first, this.count, this._cid, this.boundAddress, this.warning);

  /// Opens a UDP socket. Throws [DmxError] when [host] isn't an address or
  /// the network can't be used. Optional [localAddress] binds to a specific
  /// IPv4 adapter and selects it for multicast (falling back to Automatic with
  /// [warning] if missing).
  static Future<SacnDmx> open({
    required String host,
    required int first,
    required int count,
    int port = sacnPort,
    String localAddress = '',
    List<int>? cid,
    Future<List<NetworkAdapter>> Function()? listAdapters,
  }) async {
    final h = host.trim();
    InternetAddress? to;
    if (h.isNotEmpty) {
      to = InternetAddress.tryParse(h);
      if (to == null || to.type != InternetAddressType.IPv4) throw DmxError('$h is not an IP address like 10.0.0.20. Fix it in Settings > DMX output.');
    }
    final resolved = await resolveLocalAdapter(localAddress, listAdapters: listAdapters);
    var bound = resolved.bind;
    var warning = resolved.warning;
    RawDatagramSocket s;
    try {
      s = await RawDatagramSocket.bind(bound, 0);
    } on SocketException catch (e) {
      if (bound != InternetAddress.anyIPv4) {
        try {
          s = await RawDatagramSocket.bind(InternetAddress.anyIPv4, 0);
          bound = InternetAddress.anyIPv4;
          warning = 'Saved network adapter ${localAddress.trim()} could not be bound; using Automatic.';
        } on SocketException catch (e2) {
          throw DmxError('sACN could not use the network: ${e2.message}');
        }
      } else {
        throw DmxError('sACN could not use the network: ${e.message}');
      }
    }
    if (bound != InternetAddress.anyIPv4 && to == null) {
      setMulticastInterface(s, bound);
    }
    final c = count.clamp(1, 16).toInt();
    final f = first.clamp(1, sacnMaxUniverse - c + 1).toInt();
    final where = h.isEmpty ? 'the network (multicast)' : h;
    final via = bound == InternetAddress.anyIPv4 ? '' : ' via ${bound.address}';
    return SacnDmx._('sACN to $where$via, universe $f${c > 1 ? ' to ${f + c - 1}' : ''}', s, to, port, f, c, cid ?? sacnCid(), bound, warning);
  }

  @override
  final String name;
  final RawDatagramSocket _sock;

  /// The node, or null for multicast.
  final InternetAddress? _to;
  final int _port;
  final List<int> _cid;

  /// The local IPv4 address this socket is bound to (`0.0.0.0` for Automatic).
  final InternetAddress boundAddress;

  /// Non-empty when a saved local adapter was missing and fell back to Automatic.
  final String warning;

  /// The sACN universe SX Studio's universe 1 goes to, and how many universes are sent.
  final int first, count;

  final _sent = Uint8List(dmxFrameSize);
  final _lastAt = <int, DateTime>{};
  final _seq = <int, int>{};
  bool _closed = false;

  /// Sends universe [u]'s latest look. False when the socket took nothing:
  /// Windows refuses a send without an error when its buffer is full.
  bool _send(int u, {bool terminated = false}) {
    final from = u * 512;
    final seq = _seq[u] = ((_seq[u] ?? -1) + 1) & 0xFF;
    final universe = first + u;
    try {
      return _sock.send(
            sacnPacket(Uint8List.sublistView(_sent, from, from + 512), universe: universe, cid: _cid, sequence: seq, terminated: terminated),
            _to ?? sacnMulticast(universe),
            _port,
          ) >
          0;
    } on SocketException {
      // no network right now: the next frame tries again
      return false;
    }
  }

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
      _send(u);
    }
  }

  /// Tells the nodes this source stopped (three packets per universe, as
  /// E1.31 asks), so one listening to another source too turns to it at once.
  @override
  Future<void> close() async {
    if (_closed) return;
    _closed = true;
    // Three rounds, as E1.31 asks. A burst of them can fill the socket's
    // buffer, so a refused packet is tried again, and the rounds are spaced.
    for (var i = 0; i < 3; i++) {
      for (var u = 0; u < count; u++) {
        if (!_lastAt.containsKey(u)) continue;
        for (var tries = 0; tries < 5 && !_send(u, terminated: true); tries++) {
          await Future<void>.delayed(const Duration(milliseconds: 2));
        }
      }
      await Future<void>.delayed(const Duration(milliseconds: 5));
    }
    // let the last packets leave before the socket goes
    await Future<void>.delayed(const Duration(milliseconds: 20));
    _sock.close();
  }
}
