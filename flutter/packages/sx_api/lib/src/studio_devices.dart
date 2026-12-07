import 'client.dart';
import 'json.dart';

/// Studio-mode MIDI controller (APC mini) and OS2L port choices, stored per
/// standalone project in `player_devices.json`.
class StudioDevices {
  const StudioDevices({this.midiIn = '', this.midiOut = '', this.os2lPort = 7350});

  factory StudioDevices.fromJson(Json j) =>
      StudioDevices(midiIn: j.str('midiIn').trim(), midiOut: j.str('midiOut').trim(), os2lPort: (j.integerOrNull('os2lPort') ?? 7350).clamp(0, 65535).toInt());

  /// MIDI input device name (Windows WinMM), or '' for none.
  final String midiIn;

  /// MIDI output device name (Windows WinMM), or '' for none.
  final String midiOut;

  /// TCP port SX Player listens on for OS2L (VirtualDJ / Music Detector), or 0 for off.
  final int os2lPort;

  StudioDevices copyWith({String? midiIn, String? midiOut, int? os2lPort}) =>
      StudioDevices(midiIn: midiIn ?? this.midiIn, midiOut: midiOut ?? this.midiOut, os2lPort: os2lPort ?? this.os2lPort);

  Json toJson() => {'midiIn': midiIn, 'midiOut': midiOut, 'os2lPort': os2lPort};

  @override
  bool operator ==(Object other) => other is StudioDevices && midiIn == other.midiIn && midiOut == other.midiOut && os2lPort == other.os2lPort;

  @override
  int get hashCode => Object.hash(midiIn, midiOut, os2lPort);
}

/// What Settings > MIDI & OS2L shows in SX Studio mode.
class StudioDevicesInfo {
  const StudioDevicesInfo({
    required this.settings,
    required this.midiInputs,
    required this.midiOutputs,
    required this.canMidi,
    required this.playerRunning,
    this.message = '',
  });

  factory StudioDevicesInfo.fromJson(Json j) => StudioDevicesInfo(
    settings: StudioDevices.fromJson(j.obj('settings')),
    midiInputs: j.strList('midiInputs'),
    midiOutputs: j.strList('midiOutputs'),
    canMidi: j.boolean('canMidi'),
    playerRunning: j.boolean('playerRunning'),
    message: j.str('message'),
  );

  final StudioDevices settings;

  /// Available MIDI input devices on this computer (Windows only).
  final List<String> midiInputs;

  /// Available MIDI output devices on this computer (Windows only).
  final List<String> midiOutputs;

  /// True on Windows where WinMM MIDI controllers are supported.
  final bool canMidi;

  /// True while SX Player is running: changes apply on the next start.
  final bool playerRunning;

  final String message;

  Json toJson() => {
    'ok': true,
    'settings': settings.toJson(),
    'midiInputs': midiInputs,
    'midiOutputs': midiOutputs,
    'canMidi': canMidi,
    'playerRunning': playerRunning,
    'message': message,
  };
}

extension StudioDevicesApi on SxClient {
  Future<StudioDevicesInfo> studioDevices() => get('/api/studio/devices', StudioDevicesInfo.fromJson);

  Future<StudioDevicesInfo> studioDevicesSave(StudioDevices s) => post('/api/studio/devices/save', {'settings': s.toJson()}, StudioDevicesInfo.fromJson);
}
