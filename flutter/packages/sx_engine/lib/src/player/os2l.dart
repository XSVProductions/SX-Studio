import 'dart:async';
import 'dart:convert';
import 'dart:ffi';
import 'dart:io';

import '../sx/mac_procs.dart';
import 'win32.dart';

/// VirtualDJ's OS2L: it connects over TCP and sends JSON objects one after
/// another, with or without anything between them. Every complete object
/// goes to [onMessage].
///
/// Port of `StartOs2l`, `Os2lAccept`, `Os2lRead` and `StopOs2l`. The
/// listener runs on the player's isolate, so a beat lands between two frames.
class Os2lListener {
  Os2lListener._(this.onMessage);

  /// Listens on [port]. With [announce], tells the network about it through
  /// Bonjour as `_os2l._tcp`, like ShowXpress does, so VirtualDJ finds it.
  /// A local test can set [loopbackOnly] to accept just local senders.
  /// Never throws: a problem ends up in [err].
  static Future<Os2lListener> start(int port, {required bool announce, required void Function(String json) onMessage, bool loopbackOnly = false}) async {
    final l = Os2lListener._(onMessage);
    try {
      l._server = loopbackOnly ? await ServerSocket.bind(InternetAddress.loopbackIPv4, port) : await _bind(port);
    } on SocketException {
      l.err = 'port $port is in use';
      return l;
    }
    l.port = port;
    if (announce) l.err = _Bonjour.register(port, (sd) => l._mdns = sd);
    l._server!.listen(l._serve);
    return l;
  }

  static Future<ServerSocket> _bind(int port) async {
    try {
      return await ServerSocket.bind(InternetAddress.anyIPv6, port, v6Only: false);
    } on SocketException {
      return ServerSocket.bind(InternetAddress.anyIPv4, port);
    }
  }

  final void Function(String json) onMessage;
  ServerSocket? _server;
  int _mdns = 0;
  final _clients = <Socket>{};

  /// The port while listening, else 0.
  int port = 0;

  /// What went wrong, '' when nothing did.
  String err = '';

  /// VirtualDJ's address while it is connected, else ''.
  String peer = '';

  void _serve(Socket c) {
    _clients.add(c);
    _peer();
    final local = _local(c);
    final acc = StringBuffer();
    void one(String j) {
      if (local && _remoteBeats(j)) return;
      onMessage(j);
    }

    c
        .cast<List<int>>()
        .transform(const Utf8Decoder(allowMalformed: true))
        .listen(
          (chunk) {
            acc.write(chunk);
            final rest = splitJsonObjects(acc.toString(), one);
            acc.clear();
            if (rest != null) acc.write(rest);
          },
          onDone: () => _gone(c),
          onError: (Object _) => _gone(c),
          cancelOnError: true,
        );
  }

  /// A beat from this computer (the music detector) while VirtualDJ on
  /// another computer is connected: VirtualDJ's beat grid wins, so the two
  /// never fight over the beat.
  bool _remoteBeats(String j) => j.contains('"beat"') && _clients.any((c) => !_local(c));

  /// The address without the `::ffff:` an IPv4 caller gets on the dual stack listener.
  static String _addr(Socket c) => c.remoteAddress.address.replaceAll('::ffff:', '');

  /// A caller on this computer, the music detector or a local VirtualDJ.
  static bool _local(Socket c) => InternetAddress.tryParse(_addr(c))?.isLoopback ?? false;

  /// Shows the DJ laptop's address before this computer's own sender.
  void _peer() {
    Socket? best;
    for (final c in _clients) {
      if (best == null || (_local(best) && !_local(c))) best = c;
    }
    peer = best == null ? '' : _addr(best);
  }

  void _gone(Socket c) {
    if (!_clients.remove(c)) return;
    c.destroy();
    _peer();
  }

  Future<void> stop() async {
    await _server?.close();
    for (final c in _clients.toList()) {
      _gone(c);
    }
    if (_mdns != 0) _Bonjour.deallocate(_mdns);
    _mdns = 0;
  }
}

/// Finds the complete JSON objects in [txt] and hands each to [onObject].
/// Returns the start of an unfinished object to keep for the next read, or
/// null. Port of the scanner in `Os2lRead`.
String? splitJsonObjects(String txt, void Function(String json) onObject) {
  var depth = 0, st = -1;
  var q = false, esc = false;
  for (var i = 0; i < txt.length; i++) {
    final ch = txt[i];
    if (q) {
      if (esc) {
        esc = false;
      } else if (ch == r'\') {
        esc = true;
      } else if (ch == '"') {
        q = false;
      }
      continue;
    }
    if (ch == '"' && depth > 0) {
      q = true;
      continue;
    }
    if (ch == '{') {
      if (depth == 0) st = i;
      depth++;
    } else if (ch == '}' && depth > 0) {
      depth--;
      if (depth == 0) {
        onObject(txt.substring(st, i + 1));
        st = -1;
      }
    }
  }
  return depth > 0 && st >= 0 && txt.length - st < 65536 ? txt.substring(st) : null;
}

/// Bonjour: `dnssd.dll` on Windows (it comes with Apple's programs there),
/// the system's own library on a Mac. The calls are the same.
abstract final class _Bonjour {
  static DynamicLibrary _lib() => Platform.isMacOS ? DynamicLibrary.process() : DynamicLibrary.open('dnssd.dll');
  static Pointer<T> _alloc<T extends NativeType>(int bytes) => Platform.isMacOS ? macAlloc<T>(bytes) : winAlloc<T>(bytes);
  static void _free(Pointer<NativeType> p) => Platform.isMacOS ? macFree(p) : winFree(p);

  /// Announces [port]. Returns '' or what went wrong, as the old player put it.
  static String register(int port, void Function(int sd) keep) {
    if (!Platform.isWindows && !Platform.isMacOS) return 'Bonjour is not installed';
    try {
      final lib = _lib();
      final reg = lib
          .lookupFunction<
            Int32 Function(
              Pointer<IntPtr>,
              Uint32,
              Uint32,
              Pointer<Uint8>,
              Pointer<Uint8>,
              Pointer<Void>,
              Pointer<Void>,
              Uint16,
              Uint16,
              Pointer<Void>,
              Pointer<Void>,
              Pointer<Void>,
            ),
            int Function(
              Pointer<IntPtr>,
              int,
              int,
              Pointer<Uint8>,
              Pointer<Uint8>,
              Pointer<Void>,
              Pointer<Void>,
              int,
              int,
              Pointer<Void>,
              Pointer<Void>,
              Pointer<Void>,
            )
          >('DNSServiceRegister');
      final sd = _alloc<IntPtr>(8), name = _ascii('SX Studio'), type = _ascii('_os2l._tcp');
      try {
        // the port in network byte order
        final netPort = ((port & 0xFF) << 8) | ((port >> 8) & 0xFF);
        if (reg(sd, 0, 0, name, type, nullptr, nullptr, netPort, 0, nullptr, nullptr, nullptr) != 0) return 'Bonjour said no';
        keep(sd.value);
        return '';
      } finally {
        _free(sd);
        _free(name);
        _free(type);
      }
    } on ArgumentError {
      return 'Bonjour is not installed';
    }
  }

  static void deallocate(int sd) {
    try {
      _lib().lookupFunction<Void Function(IntPtr), void Function(int)>('DNSServiceRefDeallocate')(sd);
    } on Object {
      // nothing to tidy
    }
  }

  static Pointer<Uint8> _ascii(String s) {
    final b = ascii.encode(s);
    final p = _alloc<Uint8>(b.length + 1);
    p.asTypedList(b.length + 1)
      ..setAll(0, b)
      ..[b.length] = 0;
    return p;
  }
}
