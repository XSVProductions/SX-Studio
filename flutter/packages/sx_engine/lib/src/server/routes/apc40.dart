import 'dart:io';

import '../../apc40/player_link.dart';
import '../../apc40/runner.dart';
import '../../player/gig_safety_control.dart';
import '../../player/lab_player.dart';
import '../../player/midi_mac.dart' show macMidiAvailable;
import '../../player/player_commands.dart';
import '../../player/player_links.dart';
import '../../show/live_ini.dart';
import '../../show/show_env.dart';
import '../../tools/apc40.dart';
import '../../tools/cues.dart';
import '../../tools/controller_effects.dart';
import '../../tools/effects.dart';
import '../engine.dart';
import '../ps_body.dart';

/// The APC40 tab, and the bridge that plays its pads. The bridge starts with
/// the engine on Windows and in the Mac app ([Apc40Runner.step]) and
/// stops with it. Phones reach all three routes, as before.
///
/// Port of `/api/apc40*`, `Send-Apc40Json` and the APC40 block of `df_aim_gui.ps1`.
void registerApc40Routes(Engine e) {
  final runner = Apc40Runner(
    enabled: Apc40Runner.canRun(windows: Platform.isWindows, macMidi: macMidiAvailable, showPath: e.config.showPath),
    showRoot: () => e.show().root,
    layoutFile: () => apc40LayoutFile(e.workspace.preferences),
    sxRunning: () => !e.workspace.studio && e.sx.running,
    playerState: () => _playerState(e),
    onPlayer: (a) => _onPlayer(e, a),
  );
  e.provide<Apc40Runner>(runner);
  e.onStop(runner.stop);

  // "the bridge can reach the APC40 here": the old server said false on a
  // Mac. Winmm on Windows, and on a Mac the app's CoreMIDI calls.
  final windows = Platform.isWindows || macMidiAvailable;
  File layout() => apc40LayoutFile(e.workspace.preferences);

  e.api.get('/api/apc40', (req) => apc40Info(e.show(), layout(), windows: windows, status: runner.status()));

  e.api.get('/api/apc40/status', (req) => {'ok': true, 'status': runner.status()?.toJson()});

  e.api.post('/api/apc40/save', (req) {
    var raw = req.body['layout'];
    if (!psTruthy(raw)) throw ToolError('Nothing to save.');
    // the old server piped it to ConvertTo-Json, which unwraps a list of one
    if (raw is List && raw.length == 1) raw = raw.first;
    final env = e.show();
    if (raw is! Map) throw ToolError('Nothing to save.');
    final saved = saveApc40Layout(layout(), raw.cast<String, Object?>());
    runner.send('reload');
    return apc40Info(env, layout(), layout: saved, windows: windows, status: runner.status());
  });
}

/// The show's button colours by title (lower case), read again when live.ini changes.
({String key, Map<String, String> colors})? _colorCache;

/// The show's ShowXpress master fader indexes from live.ini, cached on path and mtime.
({String key, Set<int> faders})? _faderCache;

Set<int> _usedMasterFaders(ShowEnv env) {
  final f = env.file('Live/live.ini');
  final stat = f.existsSync() ? f.statSync() : null;
  final key = '${env.root}|${stat?.modified.microsecondsSinceEpoch ?? 0}|${stat?.size ?? 0}';
  final c = _faderCache;
  if (c != null && c.key == key) return c.faders;
  final faders = <int>{};
  try {
    for (final mf in LiveInfo.read(env).faders) {
      faders.add(mf.k);
    }
  } on Object {
    // If live.ini cannot be read, treat as regular speed/master fader.
  }
  final out = Set<int>.unmodifiable(faders);
  _faderCache = (key: key, faders: out);
  return out;
}

Map<String, String> _buttonColors(ShowEnv env) {
  final f = env.file('Live/live.ini');
  final key = '${env.root}|${f.existsSync() ? f.lastModifiedSync().microsecondsSinceEpoch : 0}';
  final c = _colorCache;
  if (c != null && c.key == key) return c.colors;
  final colors = <String, String>{};
  for (final b in LiveInfo.read(env).buttons) {
    final t = b.title.trim().toLowerCase();
    if (t.isEmpty || colors.containsKey(t)) continue;
    final v = b.keys['color'] ?? '';
    colors[t] = RegExp(r'^-?\d+\n?$').hasMatch(v) ? '#${(int.parse(v.trim()) & 0xFFFFFF).toRadixString(16).toUpperCase().padLeft(6, '0')}' : '#FFFFFF';
  }
  _colorCache = (key: key, colors: colors);
  return colors;
}

/// What the SX Player is doing, for the APC40, or null while it isn't
/// playing. New in SX Studio.
Apc40PlayerState? _playerState(Engine e) {
  final pl = e.find<PlayerControl>();
  if (pl == null || !pl.running) return null;
  final on = <String>{};
  if (pl is LabPlayer) {
    for (final sec in pl.status?.on ?? const <String>[]) {
      final t = pl.labButton(sec)?.title.trim().toLowerCase() ?? '';
      if (t.isNotEmpty) on.add(t);
    }
  }
  final fx = e.find<EffectsControl>();
  return Apc40PlayerState(
    on: on,
    colors: _buttonColors(e.show()),
    fx: fx?.slots ?? const [],
    banks: e.find<ControllerEffects>()?.banks ?? const [],
    groups: fx?.groupKeys ?? const [],
    cues: e.find<CueControl>()?.hasCues ?? false,
  );
}

/// Does what was pressed or turned on the APC40 for the SX Player.
void _onPlayer(Engine e, Apc40PlayerAction a) {
  final pl = e.find<PlayerControl>();
  if (pl?.running != true || e.sx.running) return;
  final fx = e.find<EffectsControl>();
  switch (a) {
    case Apc40PlayerPad(:final title, :final on):
      if (on) {
        pl?.titleOn(title);
      } else {
        pl?.titleOff(title);
      }
    case Apc40PlayerFader(:final k, :final v):
      final clamped = double.parse(v.clamp(0.0, 1.0).toStringAsFixed(4));
      if (pl is LabPlayer) {
        final usedFaders = _usedMasterFaders(e.show());
        final handled = usedFaders.isNotEmpty && (e.find<GigSafetyControl>()?.apc40Fader(k, clamped, usedFaders) ?? false);
        if (!handled) pl.send(FaderCommand(k, clamped));
      }
    case Apc40FxToggle(:final slot):
      fx?.change(slot, (s) => s.copyWith(on: !s.on));
    case Apc40FxKnob(:final slot, :final what, :final v):
      final groups = fx?.groupKeys ?? const <String>[];
      fx?.change(slot, (s) => apc40FxFromKnob(s, what, v, groups));
    case Apc40Cue(:final does):
      e.find<CueControl>()?.pressFromController(does);
  }
}
