import 'dart:async';
import 'dart:io' show FileSystemException;

import 'package:sx_api/sx_api.dart';

import '../audio/music_detector.dart';
import '../audio/music_runner.dart';
import '../audio/showxpress_drop.dart';
import '../player/lab_player.dart';
import '../player/player_commands.dart';
import '../player/player_links.dart';
import '../server/engine.dart';
import '../show/live_ini.dart';
import '../show/show_env.dart';
import '../sx/remote_setup.dart';
import '../sx/sx_remote.dart';
import 'drop_settings.dart';
import 'presets.dart';

/// Settings and transport for the SX Player and ShowXpress Drop engine.
class DropControl {
  DropControl(this.engine);
  final Engine engine;
  LabPlayer? get _player => engine.find<LabPlayer>();
  final _clock = Stopwatch()..start();
  ShowXpressDrop? _sx;
  String? _sxRoot;
  String _sxError = '';
  Timer? _ticks;
  Future<void>? _stopping;

  /// True while the ShowXpress Drop runner is active.
  bool get active => _sx != null;

  bool get _sxOwnsDmx =>
      !engine.workspace.studio && !engine.workspace.switching && engine.sx.running && !engine.dmx.busy && !(engine.find<PlayerControl>()?.running ?? false);

  bool _canSend(ShowEnv show) {
    if (!_sxOwnsDmx) return false;
    try {
      return engine.show().root == show.root;
    } on ToolError {
      return false;
    }
  }

  /// Checks who is playing, independently of any connected UI.
  void step() {
    if (!_sxOwnsDmx) {
      unawaited(_stopSx());
      return;
    }
    try {
      final show = engine.show();
      _syncSx(show, readDropSettings(show));
    } on ToolError catch (error) {
      _sxError = error.message;
      unawaited(_stopSx());
    }
  }

  Set<String> _musicTitles() {
    final music = readMusicSettings(musicSettingsFile(engine.workspace.preferences));
    return music.titles.map((t) => t.toLowerCase()).toSet();
  }

  List<PressedOnAir> _buttons(ShowEnv show) {
    final buttons = LiveInfo.read(show).buttons;
    final counts = <String, int>{};
    for (final button in buttons) {
      final key = button.title.trim().toLowerCase();
      counts[key] = (counts[key] ?? 0) + 1;
    }
    final reserved = _musicTitles();
    return [
      for (final b in buttons)
        if (b.pageName.trim().isNotEmpty &&
            !isSetupPage(b.pageName) &&
            b.title.trim().isNotEmpty &&
            !b.title.contains(RegExp(r'[\r\n|]')) &&
            counts[b.title.trim().toLowerCase()] == 1 &&
            !reserved.contains(b.title.trim().toLowerCase()))
          PressedOnAir(title: b.title.trim(), page: b.pageName.trim()),
    ];
  }

  DropSxSettings _allowedSx(DropSxSettings sx) {
    if (!sx.configured) return sx;
    final reserved = _musicTitles();
    bool allowed(String title) => !reserved.contains(title.toLowerCase());
    return DropSxSettings(
      colour1: {
        for (final e in sx.colour1.entries)
          if (allowed(e.value)) e.key: e.value,
      },
      colour2: {
        for (final e in sx.colour2.entries)
          if (allowed(e.value)) e.key: e.value,
      },
      look: allowed(sx.look) ? sx.look : '',
      flash: allowed(sx.flash) ? sx.flash : '',
    );
  }

  bool _remoteReady(ShowEnv show) {
    try {
      return RemoteConfig.read(show).ready;
    } on ToolError {
      return false;
    } on FileSystemException {
      return false;
    }
  }

  void _syncSx(ShowEnv show, DropSettings settings) {
    if (!_sxOwnsDmx) return;
    if (_sxRoot != show.root) unawaited(_stopSx());
    if (_stopping != null) return;
    final sx = _allowedSx(settings.sx);
    if (!sx.configured || !_remoteReady(show)) {
      _sxError = sx.configured ? 'Turn on the ShowXpress remote to use these buttons.' : 'Choose buttons in On ShowXpress to use the Drop engine.';
      unawaited(_stopSx());
      return;
    }
    _sxError = '';
    if (!settings.on && _sx == null) return;
    final runner = _sx ??= ShowXpressDrop(
      connect: () => connectShowXpress(RemoteConfig.read(show), open: _canSend(show)),
      canSend: () => _canSend(show),
      now: () => _clock.elapsedMicroseconds / Duration.microsecondsPerSecond,
    );
    _sxRoot = show.root;
    runner.configure(settings.copyWith(sx: sx));
    if (!settings.on) {
      unawaited(_stopSx());
      return;
    }
    _ticks ??= Timer.periodic(const Duration(milliseconds: 40), (_) => unawaited(runner.step()));
    unawaited(runner.step());
  }

  Future<void> _stopSx() {
    _ticks?.cancel();
    _ticks = null;
    final was = _sx;
    _sx = null;
    _sxRoot = null;
    if (was == null) return _stopping ?? Future.value();
    return _stopping = was.stop().whenComplete(() => _stopping = null);
  }

  /// Releases owned buttons on engine shutdown.
  Future<void> stop() => _stopSx();

  /// Receives the detector's events for the currently connected ShowXpress board.
  void music(MusicEvent event) {
    if (!_sxOwnsDmx || _sx == null) return;
    _sx!.event(event);
    unawaited(_sx!.step());
  }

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
    final showXpress = _sxOwnsDmx;
    final sx = showXpress && _sxRoot == show.root ? _sx : null;
    return {
      'ok': true,
      'settings': settings.toJson(),
      'state': drop is Json ? drop : (sx?.state ?? const DropState()).toJson(),
      'playing': playing || sx != null,
      'blackout': state?['bo'] == true,
      'detectorSection': engine.find<MusicRunner>()?.status().section ?? '',
      if (showXpress) 'showXpress': true,
      if (showXpress) 'sxError': sx?.error.isNotEmpty == true ? sx!.error : _sxError,
      if (includePresets) 'presets': presetsById(show).values.toList(),
      if (includePresets && show.file('Live/live.ini').existsSync()) 'sxButtons': _buttons(show),
    };
  }

  /// Changes only the values sent by this client.
  Json save(Json changes) {
    final show = engine.show();
    final was = readDropSettings(show);
    final sxPatch = changes.obj('sx');
    final sx = DropSxSettings.fromJson({
      ...was.sx.toJson(),
      ...sxPatch,
      'colour1': {...was.sx.colour1, ...sxPatch.obj('colour1')},
      'colour2': {...was.sx.colour2, ...sxPatch.obj('colour2')},
    });
    final settings = DropSettings.fromJson({...was.toJson(), ...changes}).copyWith(sx: sx);
    if (settings != was) {
      final presets = presetsById(show);
      void check(String value, String before, String kind) {
        if (value != before && value.isNotEmpty && presets[value]?.kind != kind) throw ToolError('Choose a saved ${presetKinds[kind]!.toLowerCase()} preset.');
      }

      check(settings.colour1, was.colour1, 'color');
      check(settings.colour2, was.colour2, 'color');
      check(settings.position, was.position, 'position');
      check(settings.beam, was.beam, 'beam');
      if (sx != was.sx) {
        final buttons = _buttons(show);
        void validate(String title, String before, [String? page]) {
          if (title.isNotEmpty && title != before && !buttons.any((b) => b.title == title && (page == null || b.page == page))) {
            throw ToolError('Choose a unique button from the ShowXpress live board.');
          }
        }

        for (final e in sx.colour1.entries) {
          validate(e.value, was.sx.colour1[e.key] ?? '', e.key);
        }
        for (final e in sx.colour2.entries) {
          validate(e.value, was.sx.colour2[e.key] ?? '', e.key);
        }
        validate(sx.look, was.sx.look);
        validate(sx.flash, was.sx.flash);
      }
      writeDropSettings(show, settings);
      if (_player?.activeShowRoot == show.root) _player?.send(DropSettingsCommand(settings));
      _syncSx(show, settings);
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
    if (_sxOwnsDmx) {
      _readySx().arm(on);
    } else if (!_armedPlayer().send(DropArmCommand(on))) {
      throw ToolError('The SX Player stopped.');
    }
    return info();
  }

  /// Fires immediately using the latest tempo.
  Json fire() {
    if (_sxOwnsDmx) {
      final runner = _readySx()..fire();
      unawaited(runner.step());
    } else if (!_armedPlayer().send(const DropFireCommand())) {
      throw ToolError('The SX Player stopped.');
    }
    return info();
  }

  ShowXpressDrop _readySx() {
    final show = engine.show();
    final settings = readDropSettings(show);
    if (!settings.on) throw ToolError('Turn on the drop engine first.');
    _syncSx(show, settings);
    return _sx ?? (throw ToolError(_sxError.isEmpty ? 'Wait for the ShowXpress remote.' : _sxError));
  }
}
