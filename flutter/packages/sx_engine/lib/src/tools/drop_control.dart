import 'package:sx_api/sx_api.dart';

import '../audio/music_runner.dart';
import '../player/lab_player.dart';
import '../player/player_commands.dart';
import '../show/show_env.dart';
import 'drop_settings.dart';
import 'presets.dart';
import '../server/engine.dart';

/// Settings and transport for the SX Player's one-colour drop engine.
class DropControl {
  const DropControl(this.engine);
  final Engine engine;
  LabPlayer? get _player => engine.find<LabPlayer>();

  /// Loads the current show's saved settings into each fresh player run.
  void playerStarted(String root) {
    final show = ShowEnv(root);
    try {
      _player?.send(DropSettingsCommand(readDropSettings(show)));
    } on ToolError {
      // A broken optional settings file does not prevent the show from playing.
    }
  }

  /// Current read-only settings and live state, with a picker catalog on request.
  Json info({bool includePresets = false}) {
    final show = engine.show(), lab = _player;
    final settings = readDropSettings(show);
    final playing = lab?.running == true && lab!.activeShowRoot == show.root && !engine.sx.running;
    final state = playing ? lab.statusJson : null;
    final drop = state?['drop'];
    return {
      'ok': true,
      'settings': settings.toJson(),
      'state': drop is Json ? drop : const DropState().toJson(),
      'playing': playing,
      'blackout': state?['bo'] == true,
      'detectorSection': engine.find<MusicRunner>()?.status().section ?? '',
      if (includePresets) 'presets': presetsById(show).values.toList(),
    };
  }

  /// Changes only the values sent by this client.
  Json save(Json changes) {
    final show = engine.show();
    final was = readDropSettings(show);
    final settings = DropSettings.fromJson({...was.toJson(), ...changes});
    if (settings.toJson().entries.any((entry) => was.toJson()[entry.key] != entry.value)) {
      final presets = presetsById(show);
      void check(String value, String before, String kind) {
        if (value != before && value.isNotEmpty && presets[value]?.kind != kind) throw ToolError('Choose a saved ${presetKinds[kind]!.toLowerCase()} preset.');
      }

      check(settings.colour1, was.colour1, 'color');
      check(settings.colour2, was.colour2, 'color');
      check(settings.position, was.position, 'position');
      check(settings.beam, was.beam, 'beam');
      writeDropSettings(show, settings);
      if (_player?.activeShowRoot == show.root) _player?.send(DropSettingsCommand(settings));
    }
    return info();
  }

  LabPlayer _armedPlayer() {
    final show = engine.show(), lab = _player;
    if (lab == null || !lab.running || lab.activeShowRoot != show.root || engine.sx.running) {
      throw ToolError('Start the SX Player for this show to use the drop engine.');
    }
    if (!readDropSettings(show).on) throw ToolError('Turn on the drop engine first.');
    if (lab.statusJson?['bo'] == true) throw ToolError('Release Blackout before using the drop engine.');
    return lab;
  }

  /// Arms the next bar or toggles the armed state from a configured hotkey.
  Json arm(bool? on) {
    if (!_armedPlayer().send(DropArmCommand(on))) throw ToolError('The SX Player stopped.');
    return info();
  }

  /// Fires immediately using the latest tempo.
  Json fire() {
    if (!_armedPlayer().send(const DropFireCommand())) throw ToolError('The SX Player stopped.');
    return info();
  }
}
