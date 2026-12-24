import 'dart:convert';
import 'dart:ffi';
import 'dart:io';
import 'dart:typed_data';

import 'package:sx_engine/src/audio/audio_input.dart';
import 'package:sx_engine/src/audio/audio_recorder.dart';
import 'package:sx_engine/src/audio/music_detector.dart';
import 'package:test/test.dart';

class _Fake {
  final names = {24: 'Entrée', 97: 'Yamaha USB', 103: 'DM3 USB'};
  final requests = <int>[];
  int permission = 1;
  int rate = 96000;
  int? opened;
  int closes = 0;
  int error = 0;
  List<double> samples = [];

  late final api = MacAudioApi(
    (ids, capacity) {
      if (ids != nullptr) ids.asTypedList(capacity).setAll(0, names.keys);
      return names.length;
    },
    (id, buf, size) {
      final bytes = utf8.encode(names[id]!);
      buf.asTypedList(size).setAll(0, bytes);
      return bytes.length;
    },
    (ask) {
      requests.add(ask);
      return permission;
    },
    (id, fs) {
      opened = id;
      fs.value = rate;
      return Pointer<Void>.fromAddress(42);
    },
    (handle, buf, size) {
      expect(handle.address, 42);
      if (error != 0) return error;
      final data = samples;
      samples = [];
      buf.asTypedList(size).setAll(0, data);
      return data.length;
    },
    (handle) {
      expect(handle.address, 42);
      closes++;
    },
  );
}

void main() {
  test('SX_AUDIO_API needs version 1 and six positive addresses', () {
    for (final value in [null, '', '1,1,2,3,4,5', '2,1,2,3,4,5,6', '1,1,2,3,4,5,-6', '1,1,x,3,4,5,6', '1,0,2,3,4,5,6', '1,1,2,3,4,5,6,7']) {
      expect(parseMacAudioApi(value), isNull);
    }
    expect(parseMacAudioApi('1,4294967297,2,3,4,5,6'), [4294967297, 2, 3, 4, 5, 6]);
  });

  test('canListen needs the app API on a Mac only', () {
    expect(canListenToAudio(windows: false, mac: true, macApi: true), isTrue);
    expect(canListenToAudio(windows: false, mac: true, macApi: false), isFalse);
    expect(canListenToAudio(windows: true, mac: false, macApi: false), isTrue);
    expect(canListenToAudio(windows: false, mac: false, macApi: true), isFalse);
  });

  test('names are UTF-8, selection uses device IDs, and a missing mixer never falls back', () {
    final f = _Fake();
    expect(f.api.devices().values, ['Entrée', 'Yamaha USB', 'DM3 USB']);
    expect(f.requests, isEmpty);
    expect(() => MacAudioIn.open('unplugged', f.api), throwsA(isA<AudioInputError>()));
    expect(f.opened, isNull);
    MacAudioIn.open('  trÉe  ', f.api).close();
    expect(f.opened, 24);
    MacAudioIn.open('', f.api).close();
    expect(f.opened, 103);
    f.names.remove(103);
    MacAudioIn.open(' ', f.api).close();
    expect(f.opened, 97);
    f.names.remove(97);
    MacAudioIn.open('', f.api).close();
    expect(f.opened, 0);
  });

  test('reads copy the native mono floats and keep the rate, close is safe twice', () {
    final f = _Fake()..samples = [-1, 0.25, 0, 1];
    final input = MacAudioIn.open('', f.api);
    expect(input.fs, 96000);
    expect(input.name, 'DM3 USB');
    final first = input.read();
    expect(first, isA<Float64List>());
    expect(input.read(), isEmpty);
    f.samples = [0.5];
    expect(input.read(), [0.5]);
    input.close();
    input.close();
    expect(input.read(), isEmpty);
    expect(first, [-1, 0.25, 0, 1]);
    expect(f.closes, 1);
  });

  test('the detector and WAV recording follow the rate of the input', () {
    final dir = Directory.systemTemp.createTempSync('sx_mac_audio');
    addTearDown(() => dir.deleteSync(recursive: true));
    for (final rate in [8000, 44100, 96000, 192000]) {
      final f = _Fake()
        ..rate = rate
        ..samples = List.filled(rate ~/ 10, 0.25);
      final input = MacAudioIn.open('', f.api);
      final data = input.read();
      input.close();
      final detector = MusicDetector(input.fs)..feed(data);
      expect(detector.n, 10);
      expect(detector.level.isFinite, isTrue);
      final recorder = AudioRecorder.start('${dir.path}/$rate.wav', input.fs)
        ..add(data)
        ..close();
      final back = openAudioInput('file:${recorder.path}');
      expect(back.fs, rate);
      back.close();
    }
  });

  test('unplug and rate change close the old queue and allow another start', () {
    final f = _Fake();
    for (final code in [-1, -2]) {
      final input = MacAudioIn.open('', f.api);
      f.error = code;
      expect(input.read, throwsA(isA<AudioInputError>().having((e) => e.message, 'reason', contains(code == -2 ? 'sample rate' : 'connection'))));
      input.close();
    }
    expect(f.closes, 2);
  });

  test('a file never asks for access and Stop cancels a pending request', () async {
    final f = _Fake()..permission = 0;
    await requestAudioAccess('FILE:track.wav', () => false, api: f.api);
    expect(f.requests, isEmpty);
    var stopped = false;
    final pending = requestAudioAccess('', () => stopped, api: f.api);
    stopped = true;
    await pending;
    expect(f.requests, [1]);
    expect(f.opened, isNull);
  });

  test('permission is requested once, then polled, with advice on refusal', () async {
    final f = _Fake()..permission = 0;
    final pending = requestAudioAccess('', () => false, api: f.api);
    f.permission = -1;
    await expectLater(
      pending,
      throwsA(isA<AudioInputError>().having((e) => e.message, 'advice', contains('System Settings > Privacy & Security > Microphone'))),
    );
    expect(f.requests, [1, 0]);
    expect(f.opened, isNull);
  });
}
