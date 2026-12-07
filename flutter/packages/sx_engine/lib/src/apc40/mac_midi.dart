import '../player/midi_mac.dart';
import 'bridge.dart';

/// The APC40 on a Mac, through the app's CoreMIDI calls ([MacMidiPort]), as
/// [WinApc40Midi] is on Windows. Only inside the SX Studio app
/// ([macMidiAvailable]). Not run with a real APC40.
class MacApc40Midi implements Apc40Midi {
  MacMidiPort? _port;
  final _q = <int>[];

  /// Goes up on every open and close, so a message still on its way from a
  /// closed port is dropped.
  var _gen = 0;

  /// The first port whose name contains [name], case sensitive as on
  /// Windows, or -1.
  static int _find(String name, {required bool input}) => macMidiNames(input: input).indexWhere((n) => n.contains(name));

  @override
  bool get isOpen => _port?.isOpen ?? false;

  @override
  bool present(String name) => _find(name, input: true) >= 0;

  @override
  int open(String name) {
    close();
    final i = _find(name, input: true), o = _find(name, input: false);
    if (i < 0 || o < 0) return -1;
    final gen = _gen;
    final (port, r) = MacMidiPort.open(
      source: i,
      destination: o,
      onMessage: (m) {
        if (gen == _gen) _q.add(m);
      },
    );
    if (port == null) return r == 0 ? 1 : r;
    _port = port;
    return 0;
  }

  @override
  void send(int status, int d1, int d2) => _port?.send(status | (d1 << 8) | (d2 << 16));

  @override
  int sysex(List<int> bytes) => _port?.sysex(bytes) ?? 1;

  @override
  List<int> take() {
    final l = [..._q];
    _q.clear();
    return l;
  }

  @override
  void close() {
    _port?.close();
    _port = null;
    _gen++;
    _q.clear();
  }
}
