import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../player/lab_player.dart';
import '../player/player_commands.dart';
import '../player/preset_layers.dart';
import '../server/engine.dart';
import '../show/show_env.dart';
import '../viz/stream.dart';
import 'presets.dart';

/// Resolves preset changes for the running SX Player and owns its preview lease.
class PresetPlayer {
  PresetPlayer(this.engine);

  final Engine engine;
  String _previewOwner = '';

  LabPlayer? get _lab => engine.find<LabPlayer>();

  /// Sends the new catalog immediately. Existing cue and drop references stay active.
  void refresh() {
    try {
      _refresh();
    } on Object catch (error) {
      // A preset file error must not stop scene playback or change a successful save into a refusal.
      stderr.writeln('Preset setup: $error');
    }
  }

  void _refresh() {
    final lab = _lab;
    if (lab?.running != true) return;
    final show = engine.show();
    if (lab!.activeShowRoot != show.root) return;
    final source = presetRig(show, settingsFolder: engine.settingsFolder);
    final patch = lab.player?.patch;
    final heads = [
      for (final h in source.heads)
        if (patch?[h.id] case final address?) (id: h.id, model: h.model, addr: address, caps: h.caps),
    ];
    final gdtf = engine.find<VizStream>()?.gdtf;
    final zoom = <int, int>{};
    if (gdtf != null) {
      for (final h in heads) {
        final range = gdtf.read(h.model)?.fixture.zoom;
        if (range != null && range.offset == h.caps.zoom) zoom[h.addr + range.offset] = range.from <= range.to ? 0 : 255;
      }
    }
    lab.send(PresetCatalogCommand(PresetPlayback((heads: heads, groups: source.groups), presetsById(show), zoomAtTight: zoom)));
  }

  /// Releases a previous run's lease and sends the new player's catalog.
  void playerStarted() {
    _previewOwner = '';
    refresh();
  }

  /// The lease times out if the phone disappears without releasing the preview.
  void preview(String owner, Preset? preset) {
    if (owner.isEmpty || owner.length > 64) throw ToolError('Open the preset editor again.');
    if (preset == null) {
      if (_previewOwner == owner) {
        _previewOwner = '';
        _lab?.send(const PresetPreviewCommand(null));
      }
      return;
    }
    final lab = _lab;
    if (lab?.running != true || lab!.activeShowRoot != engine.show().root || engine.sx.running) {
      throw ToolError('Start the SX Player for this show to preview a preset.');
    }
    _previewOwner = owner;
    lab.send(PresetPreviewCommand(preset));
  }
}
