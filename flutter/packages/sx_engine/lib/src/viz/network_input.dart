import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import '../dmx/artnet.dart';
import '../dmx/dmx_output.dart';
import '../dmx/sacn.dart';

/// One normalized frame and its external source label.
typedef VizNetworkFrame = ({VizInputMode mode, String name, Uint8List bytes, int universeMask});

typedef _Input = ({Uint8List bytes, String name, int priority, int sequence, int at});

/// A shared, passive receiver used only while a visualiser is watching.
class VizNetworkInput {
  VizNetworkInput({required bool Function(int) ownsArtNetPort, this.artPort = artNetPort, this.streamingPort = sacnPort}) : _ownsArtNetPort = ownsArtNetPort;

  static const _lossMs = 2500;
  final bool Function(int) _ownsArtNetPort;
  final int artPort, streamingPort;
  final _clock = Stopwatch()..start();
  final _sockets = <VizInputMode, RawDatagramSocket>{};
  final _packets = <VizInputMode, Map<int, Map<String, _Input>>>{};
  final _artNames = <String, String>{};
  final _errors = <VizInputMode, String>{};
  final _ownCid = sacnCid().join(',');
  Set<String> _local = {};
  VizInputSettings settings = const VizInputSettings();
  int _binding = 0;

  /// The bound socket port, including an ephemeral port in loopback tests.
  int? boundPort(VizInputMode mode) => _sockets[mode]?.port;

  /// A shared-port error is scoped to the affected protocol.
  String? errorFor(VizInputMode mode) => _errors[mode];

  /// Rebinds to the selected inputs and requested sACN multicast groups.
  Future<void> listen(VizInputSettings next) async {
    close();
    settings = next;
    if (next.mode == VizInputMode.player) return;
    final binding = _binding;
    List<NetworkInterface> interfaces;
    try {
      interfaces = await NetworkInterface.list(type: InternetAddressType.IPv4, includeLoopback: true, includeLinkLocal: true);
    } on SocketException {
      interfaces = [];
    }
    if (binding != _binding) return;
    _local = {
      for (final io in interfaces)
        for (final ip in io.addresses) ip.address,
    };
    await Future.wait([
      if (next.mode == VizInputMode.artnet || next.mode == VizInputMode.auto) _bind(VizInputMode.artnet, artPort, binding, interfaces),
      if (next.mode == VizInputMode.sacn || next.mode == VizInputMode.auto) _bind(VizInputMode.sacn, streamingPort, binding, interfaces),
    ]);
  }

  Future<void> _bind(VizInputMode mode, int port, int binding, List<NetworkInterface> interfaces) async {
    final RawDatagramSocket socket;
    try {
      socket = await RawDatagramSocket.bind(InternetAddress.anyIPv4, port, reuseAddress: true, reusePort: Platform.isMacOS);
    } on SocketException {
      if (binding == _binding) _errors[mode] = 'Could not share UDP port $port for ${_label(mode)}.';
      return;
    }
    if (binding != _binding) {
      socket.close();
      return;
    }
    _sockets[mode] = socket;
    if (mode == VizInputMode.sacn) {
      for (final universe in settings.sacnUniverses) {
        final group = sacnMulticast(universe);
        for (final interface in interfaces) {
          try {
            socket.joinMulticast(group, interface);
          } on SocketException {
            // Some interfaces do not support multicast. Other interfaces and unicast still work.
          }
        }
      }
    }
    socket.writeEventsEnabled = false;
    socket.listen(
      (event) {
        if (binding != _binding || event != RawSocketEvent.read) return;
        for (var i = 0; i < 256; i++) {
          final datagram = socket.receive();
          if (datagram == null) break;
          _receive(mode, datagram);
        }
      },
      onError: (Object _) {
        if (binding != _binding) return;
        _sockets.remove(mode)?.close();
        _errors[mode] = '${_label(mode)} input stopped.';
      },
    );
  }

  List<int> _universes(VizInputMode mode) => mode == VizInputMode.artnet ? settings.artnetUniverses : settings.sacnUniverses;

  void _receive(VizInputMode mode, Datagram datagram) {
    final ip = datagram.address, bytes = datagram.data;
    final local = ip.isLoopback || _local.contains(ip.address);
    final now = _clock.elapsedMilliseconds;
    if (mode == VizInputMode.artnet) {
      if (local && _ownsArtNetPort(datagram.port)) return;
      if (bytes.length >= 18 && (bytes[10] << 8 | bytes[11]) >= 14 && (bytes[16] << 8 | bytes[17]) + 18 <= bytes.length) {
        if (parseArtDmx(bytes) case final packet? when _universes(mode).contains(packet.universe)) {
          final name = _artNames[ip.address] ?? ip.address;
          _remember(mode, packet.universe, '${ip.address}:${datagram.port}', (bytes: packet.data, name: name, priority: 0, sequence: bytes[12], at: now));
          return;
        }
      }
      if (bytes.length >= 108 && ascii.decode(bytes.sublist(0, 7), allowInvalid: true) == 'Art-Net' && bytes[7] == 0 && bytes[8] == 0 && bytes[9] == 0x21) {
        if (_artNames.length >= 32) _artNames.remove(_artNames.keys.first);
        final label = _name(bytes, 44, 108);
        if (label.isNotEmpty) _artNames[ip.address] = label;
      }
      return;
    }

    final packet = parseSacn(bytes);
    if (packet == null || !_universes(mode).contains(packet.universe) || bytes[108] > 200) return;
    final count = (bytes[123] << 8) | bytes[124];
    if (count < 2 || count > 513 || bytes.length < 125 + count) return;
    final cid = bytes.sublist(22, 38).join(',');
    final name = _name(bytes, 44, 108);
    if (cid == _ownCid || (local && name == sacnSourceName)) return;
    if (packet.terminated) {
      _packets[mode]?[packet.universe]?.remove(cid);
      return;
    }
    _remember(mode, packet.universe, cid, (bytes: packet.data, name: name.isEmpty ? ip.address : name, priority: bytes[108], sequence: bytes[111], at: now));
  }

  static String _name(Uint8List bytes, int start, int end) =>
      utf8.decode(bytes.sublist(start, end).takeWhile((value) => value != 0).toList(), allowMalformed: true).replaceAll(RegExp(r'[\x00-\x1f\x7f]'), '').trim();

  void _remember(VizInputMode mode, int universe, String id, _Input input) {
    final sources = (_packets[mode] ??= {})[universe] ??= {};
    sources.removeWhere((_, source) => input.at - source.at >= _lossMs);
    final previous = sources[id];
    if (previous == null && sources.length >= 16) return;
    if (previous != null && (mode == VizInputMode.sacn || (input.sequence != 0 && previous.sequence != 0))) {
      final difference = (input.sequence - previous.sequence) & 255;
      if (difference == 0 || difference > 235) return;
    }
    sources[id] = input;
  }

  /// Applies universe selection and optional highest-takes-precedence merge.
  /// With merge off, the first fresh sender at the highest priority wins.
  VizNetworkFrame? frame(VizInputMode mode) {
    final byUniverse = _packets[mode];
    if (byUniverse == null) return null;
    Uint8List? frame;
    final names = <String>{};
    final now = _clock.elapsedMilliseconds;
    var mask = 0;
    for (final (index, universe) in _universes(mode).indexed) {
      final sources = byUniverse[universe];
      if (sources == null) continue;
      sources.removeWhere((_, source) => now - source.at >= _lossMs);
      if (sources.isEmpty) continue;
      final priority = sources.values.fold(0, (max, source) => source.priority > max ? source.priority : max);
      final chosen = sources.values.where((source) => source.priority == priority);
      final data = frame ??= Uint8List(dmxFrameSize);
      mask |= 1 << index;
      final at = index * 512;
      final first = chosen.first;
      data.setRange(at, at + 512, first.bytes);
      names.add(first.name);
      if (!settings.merge) continue;
      for (final other in chosen.skip(1)) {
        names.add(other.name);
        for (var i = 0; i < 512; i++) {
          if (other.bytes[i] > data[at + i]) data[at + i] = other.bytes[i];
        }
      }
    }
    if (frame == null) return null;
    return (mode: mode, name: '${_label(mode)} ${names.take(3).join(', ')}', bytes: frame, universeMask: mask);
  }

  static String _label(VizInputMode mode) => mode == VizInputMode.artnet ? 'Art-Net' : 'sACN';

  /// Releases all listeners and invalidates pending binds and cached sources.
  void close() {
    _binding++;
    for (final socket in _sockets.values) {
      socket.close();
    }
    _sockets.clear();
    _packets.clear();
    _artNames.clear();
    _errors.clear();
  }
}
