import 'package:sx_api/sx_api.dart';

import '../audio/music_detector.dart';
import 'effects.dart';
import 'preset_layers.dart';
import 'sx_show.dart';

/// What can be asked of the running player. These were lines on the old
/// player's stdin (see the top of `player.ps1`). Now they are messages to
/// the player's isolate, so they are plain values.
sealed class PlayerCommand {
  const PlayerCommand();
}

/// `on <slot> <file path>`: start (or restart) a scene or movement.
class PlayOn extends PlayerCommand {
  const PlayOn(this.slot, this.path);
  final String slot, path;
}

/// `off <slot>`.
class PlayOff extends PlayerCommand {
  const PlayOff(this.slot);
  final String slot;
}

/// `alloff`.
class AllOffCommand extends PlayerCommand {
  const AllOffCommand();
}

/// `bo 1` / `bo 0`.
class BlackoutCommand extends PlayerCommand {
  const BlackoutCommand(this.on);
  final bool on;
}

/// Replaces the visualiser programmer's 1-based pan and tilt channel bytes.
/// An empty map releases the overrides and restores the underlying look.
class AimOverrideCommand extends PlayerCommand {
  const AimOverrideCommand(this.channels);

  final Map<int, int> channels;
}

/// `press <sec>`: toggle a live button (swap pages release the rest of the page).
class PressCommand extends PlayerCommand {
  const PressCommand(this.sec);
  final String sec;
}

/// `key <c>`: a keyboard trigger.
class KeyCommand extends PlayerCommand {
  const KeyCommand(this.key);
  final String key;
}

/// `fader <k> <0..1>`: set speed fader k.
class FaderCommand extends PlayerCommand {
  const FaderCommand(this.k, this.v);
  final int k;
  final double v;
}

/// `mi <status> <d1> <d2>`: a MIDI message as if it came from the APC.
class MidiCommand extends PlayerCommand {
  const MidiCommand(this.msg);

  /// status | d1 << 8 | d2 << 16.
  final int msg;
}

/// `bpm <40..250>`.
class BpmCommand extends PlayerCommand {
  const BpmCommand(this.bpm);
  final double bpm;
}

/// `tap`.
class TapCommand extends PlayerCommand {
  const TapCommand();
}

/// `sync`: now is beat 1.
class SyncCommand extends PlayerCommand {
  const SyncCommand();
}

/// `seton <sec>`: on, not toggle.
class SetOnCommand extends PlayerCommand {
  const SetOnCommand(this.sec);
  final String sec;
}

/// `setoff <sec>`.
class SetOffCommand extends PlayerCommand {
  const SetOffCommand(this.sec);
  final String sec;
}

/// `ton <title>`: on by title, like ShowXpress.
class TitleOnCommand extends PlayerCommand {
  const TitleOnCommand(this.title);
  final String title;
}

/// `toff <title>`.
class TitleOffCommand extends PlayerCommand {
  const TitleOffCommand(this.title);
  final String title;
}

/// A button on one of the SX Player's own pages (not in live.ini). No pad, no key.
class ExtraButton {
  const ExtraButton({
    required this.sec,
    required this.group,
    required this.swap,
    required this.fader,
    required this.bpm,
    required this.flash,
    required this.beats,
    required this.path,
    required this.title,
  });

  /// `x<page>_b<n>`.
  final String sec;

  /// The page it swaps with: 1000 + the player page's number, so it never meets a ShowXpress page.
  final int group;
  final bool swap;
  final int fader;
  final bool bpm, flash;
  final double beats;

  /// The file it plays, or '' when it is missing.
  final String path;
  final String title;

  @override
  bool operator ==(Object other) =>
      other is ExtraButton &&
      other.sec == sec &&
      other.group == group &&
      other.swap == swap &&
      other.fader == fader &&
      other.bpm == bpm &&
      other.flash == flash &&
      other.beats == beats &&
      other.path == path &&
      other.title == title;

  @override
  int get hashCode => Object.hash(sec, group, swap, fader, bpm, flash, beats, path, title);
}

/// `addb ...`: add (or replace) a button on one of the player's own pages.
class AddButtonCommand extends PlayerCommand {
  const AddButtonCommand(this.b);
  final ExtraButton b;
}

/// `delb <sec>`: take such a button away again (it stops if it was playing).
class RemoveButtonCommand extends PlayerCommand {
  const RemoveButtonCommand(this.sec);
  final String sec;
}

/// A newer .sxshow of the show playing: scenes and movements come from it
/// from their next press on, as an edited file does when playing from the
/// show's own files. The live board stays as it was at the start, as it does
/// there too. New in SX Studio.
class ShowFileCommand extends PlayerCommand {
  const ShowFileCommand(this.show);
  final SxShow show;
}

/// The effects layer: the 8 slots, and the show's heads when they changed
/// (null keeps the ones the player has). New in SX Studio.
/// Updates the preset catalog without restarting the player.
class PresetCatalogCommand extends PlayerCommand {
  const PresetCatalogCommand(this.catalog);
  final PresetPlayback catalog;
}

/// Applies cue or manual preset references with their transition time.
class PresetLayerCommand extends PlayerCommand {
  const PresetLayerCommand(this.refs, this.fade);
  final List<PresetRef> refs;
  final double fade;
}

/// Temporarily previews an unsaved preset. Null releases it.
class PresetPreviewCommand extends PlayerCommand {
  const PresetPreviewCommand(this.preset, {this.leaseMs = 5000});
  final Preset? preset;
  final int leaseMs;
}

/// Applies the drop engine's latest state to the preset stack.
class DropSettingsCommand extends PlayerCommand {
  const DropSettingsCommand(this.settings);
  final DropSettings settings;
}

class DropMusicCommand extends PlayerCommand {
  const DropMusicCommand(this.event);
  final MusicEvent event;
}

class DropArmCommand extends PlayerCommand {
  const DropArmCommand([this.on]);
  final bool? on;
}

class DropFireCommand extends PlayerCommand {
  const DropFireCommand();
}

class DropLayerCommand extends PlayerCommand {
  const DropLayerCommand(this.state);
  final DropState state;
}

class MiniEffectsCommand extends PlayerCommand {
  const MiniEffectsCommand(this.enabled, this.ids, {this.active, this.groups = const []});

  final bool enabled;
  final bool? active;
  final List<String> ids, groups;
}

class EffectsCommand extends PlayerCommand {
  const EffectsCommand(this.slots, [this.rig]);
  final List<FxSlot> slots;
  final FxRig? rig;
}

/// The cue lists, sent when the player starts and after each save. A list
/// playing carries on with its new cues. New in SX Studio.
class CuesCommand extends PlayerCommand {
  const CuesCommand(this.lists, [this.keys = const []]);
  final List<Hotkey> keys;
  final List<CueList> lists;
}

/// GO: the next cue of [list], or cue [n] (0-based).
class CueGoCommand extends PlayerCommand {
  const CueGoCommand(this.list, [this.n]);
  final String list;
  final int? n;
}

/// Back one cue in [list].
class CueBackCommand extends PlayerCommand {
  const CueBackCommand(this.list);
  final String list;
}

/// Stops the cue list playing: its buttons fade out over its cue's fade.
class CueReleaseCommand extends PlayerCommand {
  const CueReleaseCommand();
}

/// A hotkey: turns the buttons called [titles] on together, or off when
/// they all are already, fading over [fade] seconds. With [only] every other
/// button goes off. [on] true or false turns them on or off whatever they
/// are now (a moment of the night entered or left). New in SX Studio.
class StackCommand extends PlayerCommand {
  const StackCommand(this.titles, this.fade, this.only, {this.key = '', this.presets = const [], this.on});
  final String key;
  final bool? on;
  final List<PresetRef> presets;
  final List<String> titles;
  final double fade;
  final bool only;
}

/// Updates F1 Gig Safety settings and live output layers on the player isolate.
class GigSafetyCommand extends PlayerCommand {
  const GigSafetyCommand({this.settings, this.mcDuck, this.photoLock, this.flashMode, this.speedMaster, this.groupDimmers, this.mcDuckPositionChannels});

  final GigSafetySettings? settings;
  final bool? mcDuck;
  final bool? photoLock;
  final String? flashMode;
  final double? speedMaster;
  final Map<String, double>? groupDimmers;
  final Map<int, int>? mcDuckPositionChannels;
}

/// Live audio input level (dBFS) from the music detector for MC duck mic gate
/// and Breakdown auto-hold silence detection.
class AudioLevelCommand extends PlayerCommand {
  const AudioLevelCommand(this.levelDb);

  final double levelDb;
}
