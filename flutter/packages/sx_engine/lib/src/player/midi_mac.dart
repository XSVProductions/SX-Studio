import 'dart:convert';
import 'dart:ffi';
import 'dart:io';

import 'package:ffi/ffi.dart';

import 'midi_winmm.dart' show midiNameIs;
import 'player_midi.dart';

// MIDI on a Mac, through the app's own CoreMIDI calls (ui/macos/Runner,
// AppDelegate.swift, class SxMidi). The app puts their addresses in the
// SX_MIDI_API environment variable before Dart starts, so they only exist
// inside the SX Studio app: under `dart test`, or on Windows, there is no
// MIDI here and [macMidiAvailable] is false.
//
// Messages from a controller arrive on CoreMIDI's thread as plain numbers
// (status | d1 << 8 | d2 << 16, as winmm gives them) and come to the isolate
// that opened the port through a [NativeCallable.listener].
//
// Written on Windows and built by the Mac CI. Not run with a real controller.

typedef _CallbackN = Void Function(Int32 handle, Uint32 msg);
typedef _Count = int Function(int input);
typedef _Name = int Function(int input, int index, Pointer<Uint8> buf, int size);
typedef _Open = int Function(int source, int destination, Pointer<NativeFunction<_CallbackN>> callback, Pointer<Int32> status);
typedef _Send = int Function(int handle, int msg);
typedef _Sysex = int Function(int handle, Pointer<Uint8> data, int length);
typedef _Close = void Function(int handle);

final class _Api {
  _Api(List<int> a)
    : count = Pointer<NativeFunction<Int32 Function(Int32)>>.fromAddress(a[0]).asFunction<_Count>(),
      name = Pointer<NativeFunction<Int32 Function(Int32, Int32, Pointer<Uint8>, Int32)>>.fromAddress(a[1]).asFunction<_Name>(),
      open = Pointer<NativeFunction<Int32 Function(Int32, Int32, Pointer<NativeFunction<_CallbackN>>, Pointer<Int32>)>>.fromAddress(a[2]).asFunction<_Open>(),
      send = Pointer<NativeFunction<Int32 Function(Int32, Uint32)>>.fromAddress(a[3]).asFunction<_Send>(),
      sysex = Pointer<NativeFunction<Int32 Function(Int32, Pointer<Uint8>, Int32)>>.fromAddress(a[4]).asFunction<_Sysex>(),
      close = Pointer<NativeFunction<Void Function(Int32)>>.fromAddress(a[5]).asFunction<_Close>();

  final _Count count;
  final _Name name;
  final _Open open;
  final _Send send;
  final _Sysex sysex;
  final _Close close;
}

/// The addresses in SX_MIDI_API: version 1, then six function addresses.
/// Null when [value] is not that.
List<int>? parseMacMidiApi(String? value) {
  final parts = (value ?? '').split(',');
  if (parts.length != 7 || parts.first != '1') return null;
  final a = [for (final x in parts.skip(1)) int.tryParse(x) ?? 0];
  return a.any((x) => x <= 0) ? null : a;
}

final _Api? _api = () {
  if (!Platform.isMacOS) return null;
  final a = parseMacMidiApi(Platform.environment['SX_MIDI_API']);
  return a == null ? null : _Api(a);
}();

/// SX Studio can use MIDI controllers on this Mac.
bool get macMidiAvailable => _api != null;

/// The names of the MIDI inputs (or outputs), in CoreMIDI's order.
List<String> macMidiNames({required bool input}) {
  final api = _api;
  if (api == null) return const [];
  final buf = malloc<Uint8>(256);
  try {
    final n = api.count(input ? 1 : 0);
    return [
      for (var i = 0; i < n; i++)
        switch (api.name(input ? 1 : 0, i, buf, 256)) {
          < 0 => '',
          final len => utf8.decode(buf.asTypedList(len), allowMalformed: true),
        },
    ];
  } finally {
    malloc.free(buf);
  }
}

/// One open input and output pair on a Mac.
class MacMidiPort {
  MacMidiPort._(this._h, this._cb);

  /// Opens input [source] and output [destination] by their index in
  /// [macMidiNames] (-1 for none). Each message from the input goes to
  /// [onMessage]. Returns the port, or the reason as a negative number (-1
  /// no such input, -2 no such output) or CoreMIDI's error.
  static (MacMidiPort?, int) open({int source = -1, int destination = -1, void Function(int msg)? onMessage}) {
    final api = _api;
    if (api == null) return (null, -1);
    final cb = onMessage == null ? null : NativeCallable<_CallbackN>.listener((int _, int msg) => onMessage(msg & 0xFFFFFF));
    final status = malloc<Int32>();
    try {
      final h = api.open(source, destination, cb?.nativeFunction ?? nullptr, status);
      if (h <= 0) {
        cb?.close();
        return (null, status.value == 0 ? -1 : status.value);
      }
      return (MacMidiPort._(h, cb), 0);
    } finally {
      malloc.free(status);
    }
  }

  int _h;
  NativeCallable<_CallbackN>? _cb;

  bool get isOpen => _h > 0;

  /// A short message: status | d1 << 8 | d2 << 16. 0 when it went.
  int send(int msg) => _h > 0 ? _api!.send(_h, msg & 0xFFFFFF) : -2;

  /// A system exclusive message. 0 when it went.
  int sysex(List<int> bytes) {
    if (_h <= 0) return -2;
    final buf = malloc<Uint8>(bytes.length);
    try {
      buf.asTypedList(bytes.length).setAll(0, bytes);
      return _api!.sysex(_h, buf, bytes.length);
    } finally {
      malloc.free(buf);
    }
  }

  void close() {
    if (_h > 0) _api!.close(_h);
    _h = 0;
    // only now: the app calls it back until its close returns
    _cb?.close();
    _cb = null;
  }
}

/// The APC mini (or whatever MIDI device ShowXpress uses) on a Mac: the
/// SX Player's side, as [WinMidi] is on Windows.
class MacMidi implements PlayerMidi {
  MacMidi._(this._in, this._out, this.name, this.why);

  /// Opens the devices whose names match [inName] and [outName] ('' = none),
  /// as ShowXpress matches them ([midiNameIs]).
  factory MacMidi.open(String inName, String outName, void Function(int msg) onMessage) {
    var why = '', name = '';
    MacMidiPort? input, output;
    if (inName.isNotEmpty) {
      final names = macMidiNames(input: true);
      final i = names.indexWhere((n) => midiNameIs(n, inName));
      if (i < 0) {
        why = '$inName is not plugged in';
      } else {
        final (port, r) = MacMidiPort.open(source: i, onMessage: onMessage);
        if (port == null) {
          why = r == -1 ? '$inName is not plugged in' : '${names[i]} could not be opened (error $r)';
        } else {
          input = port;
          name = names[i].trim();
        }
      }
    }
    if (outName.isNotEmpty) {
      final i = macMidiNames(input: false).indexWhere((n) => midiNameIs(n, outName));
      if (i >= 0) output = MacMidiPort.open(destination: i).$1;
    }
    return MacMidi._(input, output, name, why);
  }

  MacMidiPort? _in, _out;

  @override
  final String name;

  @override
  final String why;

  @override
  void send(int msg) => _out?.send(msg);

  @override
  void close() {
    _in?.close();
    _in = null;
    _out?.close();
    _out = null;
  }
}
