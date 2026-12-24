part of 'audio_input.dart';

// Published by SxAudio in the Mac runner. Only the music isolate opens a
// queue. It owns the handle and copies samples out before the next poll.
List<int>? parseMacAudioApi(String? value) {
  final parts = (value ?? '').split(',');
  if (parts.length != 7 || parts.first != '1') return null;
  final addresses = [for (final x in parts.skip(1)) int.tryParse(x, radix: 10) ?? 0];
  return addresses.any((a) => a <= 0) ? null : addresses;
}

final MacAudioApi? _macApi = () {
  if (!Platform.isMacOS) return null;
  final a = parseMacAudioApi(Platform.environment['SX_AUDIO_API']);
  return a == null ? null : MacAudioApi.native(a);
}();

class MacAudioApi {
  MacAudioApi(this.ids, this.name, this.access, this.open, this.read, this.close);

  MacAudioApi.native(List<int> a)
    : ids = Pointer<NativeFunction<Int32 Function(Pointer<Uint32>, Int32)>>.fromAddress(a[0]).asFunction(),
      name = Pointer<NativeFunction<Int32 Function(Uint32, Pointer<Uint8>, Int32)>>.fromAddress(a[1]).asFunction(),
      access = Pointer<NativeFunction<Int32 Function(Int32)>>.fromAddress(a[2]).asFunction(),
      open = Pointer<NativeFunction<Pointer<Void> Function(Uint32, Pointer<Int32>)>>.fromAddress(a[3]).asFunction(),
      read = Pointer<NativeFunction<Int32 Function(Pointer<Void>, Pointer<Float>, Int32)>>.fromAddress(a[4]).asFunction(),
      close = Pointer<NativeFunction<Void Function(Pointer<Void>)>>.fromAddress(a[5]).asFunction();

  final int Function(Pointer<Uint32>, int) ids;
  final int Function(int, Pointer<Uint8>, int) name;
  final int Function(int) access;
  final Pointer<Void> Function(int, Pointer<Int32>) open;
  final int Function(Pointer<Void>, Pointer<Float>, int) read;
  final void Function(Pointer<Void>) close;

  Map<int, String> devices() {
    final count = ids(nullptr, 0);
    if (count <= 0) return {};
    final devices = malloc<Uint32>(count);
    final buf = malloc<Uint8>(1024);
    try {
      final result = <int, String>{};
      final n = ids(devices, count);
      for (var i = 0; i < n; i++) {
        final len = name(devices[i], buf, 1024);
        if (len > 0) result[devices[i]] = utf8.decode(buf.asTypedList(len), allowMalformed: true);
      }
      return result;
    } finally {
      malloc.free(buf);
      malloc.free(devices);
    }
  }
}

const _denied = 'Allow SX Studio to use the microphone in System Settings > Privacy & Security > Microphone, then start listening again.';

/// Ask only on an explicit start. Stop must still work if the user leaves the prompt open.
Future<void> requestAudioAccess(String device, bool Function() stopped, {MacAudioApi? api}) async {
  api ??= _macApi;
  if (api == null || device.toLowerCase().startsWith('file:')) return;
  var access = api.access(1);
  while (access == 0) {
    await Future<void>.delayed(const Duration(milliseconds: 100));
    if (stopped()) return;
    access = api.access(0);
  }
  if (access < 0) throw AudioInputError(_denied);
}

class MacAudioIn implements AudioInput {
  MacAudioIn._(this.name, this.fs, this._api, this._handle);

  factory MacAudioIn.open(String want, MacAudioApi api) {
    if (api.access(0) != 1) throw AudioInputError(_denied);
    final devices = api.devices();
    final i = audioInputIndex(devices.values.toList(), want);
    final id = i < 0 ? 0 : devices.keys.elementAt(i);
    final name = devices[id] ?? 'Mac default input';
    final rate = malloc<Int32>();
    try {
      final handle = api.open(id, rate);
      if (handle == nullptr) throw AudioInputError('Could not open $name. Check that it is connected and available, then try again.');
      return MacAudioIn._(name, rate.value, api, handle);
    } finally {
      malloc.free(rate);
    }
  }

  @override
  final String name;
  @override
  final int fs;
  final MacAudioApi _api;
  Pointer<Void> _handle;
  static const _capacity = 65536;
  final _samples = malloc<Float>(_capacity);

  @override
  Float64List read() {
    if (_handle == nullptr) return Float64List(0);
    final n = _api.read(_handle, _samples, _capacity);
    if (n < 0 || n > _capacity) {
      close();
      if (n == -2) throw AudioInputError('The sample rate of $name changed. Start listening again.');
      throw AudioInputError('$name stopped sending audio. Check the connection and start listening again.');
    }
    return Float64List.fromList(_samples.asTypedList(n));
  }

  @override
  void close() {
    if (_handle == nullptr) return;
    _api.close(_handle);
    _handle = nullptr;
    malloc.free(_samples);
  }
}
