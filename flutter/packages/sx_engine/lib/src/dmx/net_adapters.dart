import 'dart:io';
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

/// Parses an IPv4 netmask from dotted-quad (`255.255.255.0`) or hex (`0xffffff00`)
/// into 4 bytes. Returns null when empty or invalid.
Uint8List? parseNetmaskBytes(String raw) {
  final s = raw.trim();
  if (s.isEmpty) return null;
  if (s.startsWith('0x') || s.startsWith('0X')) {
    final v = int.tryParse(s.substring(2), radix: 16);
    if (v == null || v <= 0 || v > 0xFFFFFFFF) return null;
    return Uint8List.fromList([(v >> 24) & 0xFF, (v >> 16) & 0xFF, (v >> 8) & 0xFF, v & 0xFF]);
  }
  final parsed = InternetAddress.tryParse(s);
  if (parsed == null || parsed.type != InternetAddressType.IPv4) return null;
  final bytes = parsed.rawAddress;
  if (bytes.every((b) => b == 0)) return null;
  return bytes;
}

/// Directed subnet broadcast for IPv4 [addr] and [netmask], falling back to
/// `255.255.255.255` when [netmask] is unknown or invalid.
InternetAddress subnetBroadcast(InternetAddress addr, String netmask) {
  final mask = parseNetmaskBytes(netmask);
  if (mask == null || addr.type != InternetAddressType.IPv4) return InternetAddress('255.255.255.255');
  final raw = addr.rawAddress;
  final bcast = Uint8List(4);
  for (var i = 0; i < 4; i++) {
    bcast[i] = raw[i] | (~mask[i] & 0xFF);
  }
  return InternetAddress.fromRawAddress(bcast, type: InternetAddressType.IPv4);
}

/// Extracts IPv4 address -> subnet mask pairs from Windows `ipconfig` output.
Map<String, String> parseIpconfigMasks(String text) {
  final out = <String, String>{};
  String? currentIp;
  final ipRx = RegExp(r'IPv4 Address[^:]*:\s*(\d+\.\d+\.\d+\.\d+)', caseSensitive: false);
  final maskRx = RegExp(r'Subnet Mask[^:]*:\s*(\d+\.\d+\.\d+\.\d+)', caseSensitive: false);
  for (final rawLine in text.split(RegExp(r'\r?\n'))) {
    final line = rawLine.trim();
    if (line.isEmpty) continue;
    if (!rawLine.startsWith(' ') && !rawLine.startsWith('\t')) {
      currentIp = null;
      continue;
    }
    final im = ipRx.firstMatch(line);
    if (im != null) {
      currentIp = im[1];
      continue;
    }
    final mm = maskRx.firstMatch(line);
    if (mm != null && currentIp != null) {
      out[currentIp] = mm[1]!;
      currentIp = null;
    }
  }
  return out;
}

/// Extracts IPv4 address -> subnet mask pairs from macOS / Linux `ifconfig` output.
Map<String, String> parseIfconfigMasks(String text) {
  final out = <String, String>{};
  final rx = RegExp(r'\binet\s+(?:addr:)?(\d+\.\d+\.\d+\.\d+)\s+.*?\b(?:netmask|Mask:)\s*(0x[0-9a-fA-F]{8}|\d+\.\d+\.\d+\.\d+)');
  for (final rawLine in text.split(RegExp(r'\r?\n'))) {
    final m = rx.firstMatch(rawLine);
    if (m != null) out[m[1]!] = m[2]!;
  }
  return out;
}

Future<Map<String, String>> _readSystemNetmasks() async {
  try {
    if (Platform.isWindows) {
      final r = await Process.run('ipconfig', const []);
      if (r.exitCode == 0 && r.stdout is String) return parseIpconfigMasks(r.stdout as String);
    } else if (Platform.isMacOS || Platform.isLinux) {
      final r = await Process.run('ifconfig', const []);
      if (r.exitCode == 0 && r.stdout is String) return parseIfconfigMasks(r.stdout as String);
    }
  } on Object {
    // Netmask lookup is best-effort; callers fall back to 255.255.255.255.
  }
  return const {};
}

/// Lists active non-loopback IPv4 network adapters on Windows, macOS, and Linux.
Future<List<NetworkAdapter>> listIpv4Adapters() async {
  try {
    final ifaces = await NetworkInterface.list(type: InternetAddressType.IPv4, includeLoopback: false);
    final masks = await _readSystemNetmasks();
    final seen = <String>{};
    final out = <NetworkAdapter>[];
    for (final iface in ifaces) {
      for (final addr in iface.addresses) {
        if (addr.type != InternetAddressType.IPv4 || addr.isLoopback) continue;
        if (!seen.add(addr.address)) continue;
        out.add(NetworkAdapter(name: iface.name.trim(), address: addr.address, netmask: masks[addr.address] ?? ''));
      }
    }
    out.sort((a, b) {
      final byName = a.name.toLowerCase().compareTo(b.name.toLowerCase());
      return byName != 0 ? byName : a.address.compareTo(b.address);
    });
    return out;
  } on Object {
    return const [];
  }
}

/// Resolves a saved [wanted] local IPv4 address against active adapters.
/// Empty [wanted] returns `InternetAddress.anyIPv4` (Automatic, zero warning).
/// Missing or invalid [wanted] falls back to Automatic with a clear one-line warning.
Future<({InternetAddress bind, String netmask, String warning})> resolveLocalAdapter(
  String wanted, {
  Future<List<NetworkAdapter>> Function()? listAdapters,
}) async {
  final w = wanted.trim();
  if (w.isEmpty) return (bind: InternetAddress.anyIPv4, netmask: '', warning: '');
  final parsed = InternetAddress.tryParse(w);
  if (parsed == null || parsed.type != InternetAddressType.IPv4) {
    return (bind: InternetAddress.anyIPv4, netmask: '', warning: 'Saved network adapter $w was not found; using Automatic.');
  }
  if (parsed.isLoopback) {
    return (bind: parsed, netmask: '255.0.0.0', warning: '');
  }
  final adapters = await (listAdapters ?? listIpv4Adapters)();
  final match = adapters.where((a) => a.address == w).firstOrNull;
  if (match == null) {
    return (bind: InternetAddress.anyIPv4, netmask: '', warning: 'Saved network adapter $w was not found; using Automatic.');
  }
  return (bind: parsed, netmask: match.netmask, warning: '');
}

/// Selects the outgoing IPv4 multicast interface (`IP_MULTICAST_IF`) on [sock].
/// Windows Winsock2 and macOS Darwin both use option 9; Linux uses 32.
void setMulticastInterface(RawDatagramSocket sock, InternetAddress iface) {
  if (iface == InternetAddress.anyIPv4 || iface.type != InternetAddressType.IPv4) return;
  final option = Platform.isLinux ? 32 : 9;
  try {
    sock.setRawOption(RawSocketOption(RawSocketOption.levelIPv4, option, iface.rawAddress));
  } on SocketException {
    // Binding to the local address still pins outgoing traffic on platforms that reject IP_MULTICAST_IF.
  }
}
