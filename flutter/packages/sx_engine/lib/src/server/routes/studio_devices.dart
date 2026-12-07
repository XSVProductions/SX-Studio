import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../../player/midi_mac.dart';
import '../../player/midi_winmm.dart';
import '../../player/player_links.dart';
import '../../player/player_show.dart';
import '../../show/show_env.dart';
import '../engine.dart';

/// Settings > MIDI & OS2L in SX Studio mode: chooses the project's MIDI input,
/// MIDI output (APC mini), and OS2L port in `<workspace.preferences>/player_devices.json`.
/// Never reads or writes ShowXpress files on save. Laptop only.
void registerStudioDevicesRoutes(Engine e) {
  String legacyRoot() {
    try {
      return e.workspace.legacyRoot();
    } on ToolError {
      return '';
    }
  }

  StudioDevicesInfo info({StudioDevices? saved, String message = ''}) {
    final devices = saved != null
        ? PlayerDevices(midiIn: saved.midiIn, midiOut: saved.midiOut, os2lPort: saved.os2lPort)
        : PlayerDevices.readForWorkspace(e.workspace.preferences, legacyRoot: legacyRoot());
    final canMidi = Platform.isWindows || macMidiAvailable;
    List<String> names({required bool input}) {
      if (!canMidi) return const [];
      if (Platform.isWindows) return input ? midiInputNames() : midiOutputNames();
      return macMidiNames(input: input);
    }

    return StudioDevicesInfo(
      settings: StudioDevices(midiIn: devices.midiIn, midiOut: devices.midiOut, os2lPort: devices.os2lPort),
      midiInputs: names(input: true),
      midiOutputs: names(input: false),
      canMidi: canMidi,
      playerRunning: e.find<PlayerControl>()?.running ?? false,
      message: message,
    );
  }

  e.api.get('/api/studio/devices', (req) {
    if (!e.workspace.studio) throw ToolError('MIDI and OS2L device settings apply in SX Studio mode.');
    return info();
  }, phone: false);

  e.api.post('/api/studio/devices/save', (req) {
    if (!e.workspace.studio) throw ToolError('MIDI and OS2L device settings apply in SX Studio mode.');
    final raw = req.body['settings'];
    if (raw is! Map) throw ToolError('Nothing to save.');
    final map = raw.cast<String, Object?>();
    final port = map.integerOrNull('os2lPort');
    if (port != null && (port < 0 || port > 65535)) {
      throw ToolError('OS2L port must be between 0 and 65535.');
    }
    final s = StudioDevices.fromJson(map);
    PlayerDevices(midiIn: s.midiIn, midiOut: s.midiOut, os2lPort: s.os2lPort).write(e.workspace.preferences);
    final running = e.find<PlayerControl>()?.running ?? false;
    return info(saved: s, message: running ? 'Saved. Changes apply the next time the SX Player starts.' : 'Saved for this project.');
  }, phone: false);
}
