import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart' show dmxFrameSize;
import '../player/player_core.dart';
import '../player/player_files.dart';
import '../player/player_source.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../tools/looks.dart';
import '../tools/presets.dart';

/// Immutable, validated description of what Blind Preview should render.
///
/// Holding a spec keeps no live player core, timer, or DMX state alive. A
/// [BlindPreviewRunner] is instantiated only while at least one blind viewer is
/// connected and disposed immediately when the last blind viewer leaves.
class BlindPreviewSpec {
  BlindPreviewSpec._({
    required this.kind,
    required this.label,
    required this.patch,
    this.sceneKey,
    this.sceneSource,
    this.moveSource,
    this.presetFrame,
    this.bpm = 120,
  });

  /// `'scene'`, `'look'`, or `'preset'`.
  final String kind;

  /// Human-readable label shown on the unmistakable amber blind banner.
  final String label;

  /// Patch snapshot (fixture id -> 1-based DMX address) used for playback.
  final Map<String, int> patch;

  /// Virtual key used inside the isolated [PlayerCore] for scene/move playback.
  final String? sceneKey;
  final SceneSource? sceneSource;
  final MoveSource? moveSource;

  /// Pre-rendered DMX frame for static preset preview (never mutated).
  final Uint8List? presetFrame;
  final double bpm;

  /// Builds a validated blind preview spec from a `/api/viz/blind/set` request.
  ///
  /// Never writes to disk and never touches live DMX output. For
  /// `kind: 'preset'` with `base: 'live'`, pass an optional read-only copy of
  /// the live frame obtained from `SxPlayer.sampleFrame()`.
  static BlindPreviewSpec fromRequest(ShowEnv env, Json body, {String? settingsFolder, Uint8List? liveBaseFrame}) {
    final kind = body.str('kind').trim().toLowerCase();
    final rawLabel = body.str('label').trim();
    final bpmRaw = body['bpm'];
    final bpm = bpmRaw is num && bpmRaw.isFinite && bpmRaw >= 30 && bpmRaw <= 300 ? bpmRaw.toDouble() : 120.0;
    final patch = _readPatch(env);

    switch (kind) {
      case 'scene':
        return _fromScene(env, body, patch: patch, rawLabel: rawLabel, bpm: bpm);
      case 'look':
        return _fromLook(env, body, patch: patch, rawLabel: rawLabel, bpm: bpm);
      case 'preset':
        return _fromPreset(env, body, patch: patch, rawLabel: rawLabel, settingsFolder: settingsFolder, liveBaseFrame: liveBaseFrame);
      default:
        throw ToolError("Choose a blind preview kind: 'scene', 'look', or 'preset'.");
    }
  }

  static Map<String, int> _readPatch(ShowEnv env) {
    final fixturesIni = env.file('fixtures.ini');
    if (!fixturesIni.existsSync()) throw ToolError('The show has no fixtures.ini.');
    return readPlayerPatch(fixturesIni.path);
  }

  static BlindPreviewSpec _fromScene(ShowEnv env, Json body, {required Map<String, int> patch, required String rawLabel, required double bpm}) {
    final inlineXml = body.strOrNull('xml');
    final inlineGpj = body.strOrNull('gpj');
    if (inlineXml != null && inlineXml.trim().isNotEmpty) {
      final src = _parseSceneOrThrow(inlineXml);
      _validateScene(src, patch);
      return BlindPreviewSpec._(
        kind: 'scene',
        label: rawLabel.isEmpty ? 'Unsaved scene' : rawLabel,
        patch: patch,
        sceneKey: 'blind.scex',
        sceneSource: src,
        bpm: bpm,
      );
    }
    if (inlineGpj != null && inlineGpj.trim().isNotEmpty) {
      final src = parseGpj(inlineGpj.split(RegExp(r'\r?\n')));
      _validateMove(src, patch);
      return BlindPreviewSpec._(
        kind: 'scene',
        label: rawLabel.isEmpty ? 'Unsaved movement' : rawLabel,
        patch: patch,
        sceneKey: 'blind.gpj',
        moveSource: src,
        bpm: bpm,
      );
    }

    final reqPath = (body.strOrNull('path') ?? body.strOrNull('scene') ?? '').trim();
    if (reqPath.isEmpty) throw ToolError('Choose a scene or movement to preview.');
    final file = _resolveShowFile(env, reqPath);
    final ext = p.extension(file.path).toLowerCase();
    final defaultLabel = p.basenameWithoutExtension(file.path);
    final label = rawLabel.isEmpty ? defaultLabel : rawLabel;

    if (ext == '.gpj') {
      final src = parseGpj(readLines(file.path));
      _validateMove(src, patch);
      return BlindPreviewSpec._(kind: 'scene', label: label, patch: patch, sceneKey: 'blind.gpj', moveSource: src, bpm: bpm);
    }
    if (ext == '.scex') {
      final src = _parseSceneOrThrow(readText(file.path));
      _validateScene(src, patch);
      return BlindPreviewSpec._(kind: 'scene', label: label, patch: patch, sceneKey: 'blind.scex', sceneSource: src, bpm: bpm);
    }
    throw ToolError('Blind preview supports .scex scenes and .gpj movements.');
  }

  static BlindPreviewSpec _fromLook(ShowEnv env, Json body, {required Map<String, int> patch, required String rawLabel, required double bpm}) {
    final rawLook = body.objOrNull('look');
    if (rawLook == null) throw ToolError('Provide a look draft to preview.');
    final draft = LookDraft.fromJson(rawLook);
    final displayName = draft.name.trim().replaceFirst(RegExp(r'\.scex$', caseSensitive: false), '');
    final tempName = '__sx_blind_preview_${DateTime.now().microsecondsSinceEpoch}.scex';
    // Purely in-memory validation and XML rendering; never calls .write().
    final prepared = prepareLook(env, LookDraft(name: tempName, steps: draft.steps));
    final src = _parseSceneOrThrow(prepared.text);
    _validateScene(src, patch);
    final label = rawLabel.isNotEmpty
        ? rawLabel
        : displayName.isNotEmpty
        ? displayName
        : 'Unsaved look';
    return BlindPreviewSpec._(kind: 'look', label: label, patch: patch, sceneKey: 'blind_look.scex', sceneSource: src, bpm: bpm);
  }

  static BlindPreviewSpec _fromPreset(
    ShowEnv env,
    Json body, {
    required Map<String, int> patch,
    required String rawLabel,
    String? settingsFolder,
    Uint8List? liveBaseFrame,
  }) {
    final Preset preset;
    final rawPreset = body.objOrNull('preset');
    final presetId = (body.strOrNull('presetId') ?? body.strOrNull('id') ?? '').trim();
    if (rawPreset != null) {
      preset = Preset.fromJson(rawPreset);
    } else if (presetId.isNotEmpty) {
      final found = presetsById(env)[presetId];
      if (found == null) throw ToolError("There is no preset called '$presetId'.");
      preset = found;
    } else {
      throw ToolError('Choose a preset to preview.');
    }

    final baseMode = (body.strOrNull('base') ?? 'clean').trim().toLowerCase();
    if (baseMode != 'clean' && baseMode != 'live') {
      throw ToolError("Blind preset base must be 'clean' or 'live'.");
    }

    final rig = presetRig(env, settingsFolder: settingsFolder);
    final resolved = presetOutput(rig, preset);
    final frame = _buildPresetFrame(rig, preset, resolved.channels, baseMode: baseMode, liveBaseFrame: liveBaseFrame);
    final label = rawLabel.isNotEmpty
        ? rawLabel
        : preset.name.trim().isNotEmpty
        ? preset.name.trim()
        : 'Preset preview';
    return BlindPreviewSpec._(kind: 'preset', label: label, patch: patch, presetFrame: frame);
  }

  static Uint8List _buildPresetFrame(PresetRig rig, Preset preset, Map<int, int> presetChannels, {required String baseMode, Uint8List? liveBaseFrame}) {
    final frame = Uint8List(dmxFrameSize);
    if (baseMode == 'live' && liveBaseFrame != null) {
      final len = liveBaseFrame.length < dmxFrameSize ? liveBaseFrame.length : dmxFrameSize;
      frame.setRange(0, len, liveBaseFrame);
    } else {
      // Clean base: open dimmer and shutter on target heads so colour, position,
      // and beam presets are immediately readable in 3D even when the rig is dark.
      final targetHeads = _targetHeads(rig, preset.group);
      for (final h in targetHeads) {
        final dim = presetChannel(h.caps, ['dimmer', 'master_dimmer', 'intensity']);
        if (dim >= 0) {
          _writeChan(frame, h.addr + dim, 255);
          final fine = presetChannel(h.caps, ['udimmer', 'dimmer_fine', 'dimmer fine']);
          if (fine >= 0) _writeChan(frame, h.addr + fine, 255);
        } else if (preset.kind != 'color') {
          for (final ch in ['red', 'green', 'blue']) {
            for (final ix in h.caps.rgb[ch] ?? const <int>[]) {
              _writeChan(frame, h.addr + ix, 255);
            }
          }
        }
        if (h.caps.shut case final shut?) {
          _writeChan(frame, h.addr + shut.ix, shut.open);
        }
      }
    }
    for (final MapEntry(key: channel, :value) in presetChannels.entries) {
      _writeChan(frame, channel, value);
    }
    return frame;
  }

  static void _writeChan(Uint8List frame, int channel1Based, int value) {
    final ix = channel1Based - 1;
    if (ix >= 0 && ix < frame.length) frame[ix] = value.clamp(0, 255);
  }

  static Iterable<PresetHead> _targetHeads(PresetRig rig, String group) {
    if (group.isEmpty) return rig.heads;
    final ids = rig.groups[group];
    if (ids == null) return const [];
    final set = ids.toSet();
    return rig.heads.where((h) => set.contains(h.id));
  }

  static SceneSource _parseSceneOrThrow(String xml) {
    try {
      return parseScex(xml);
    } on PlayerError catch (e) {
      throw ToolError(e.message);
    }
  }

  static void _validateScene(SceneSource src, Map<String, int> patch) {
    try {
      buildScene('blind.scex', DateTime.fromMillisecondsSinceEpoch(0), src, patch);
    } on PlayerError catch (e) {
      throw ToolError(e.message);
    }
  }

  static void _validateMove(MoveSource src, Map<String, int> patch) {
    try {
      buildMove('blind.gpj', DateTime.fromMillisecondsSinceEpoch(0), src, patch);
    } on PlayerError catch (e) {
      throw ToolError(e.message);
    }
  }

  static File _resolveShowFile(ShowEnv env, String requested) {
    final cleaned = requested.replaceAll('\\', '/').trim();
    if (cleaned.isEmpty || p.isAbsolute(cleaned) || cleaned.contains(':')) {
      throw ToolError('Choose a scene or movement inside the current show.');
    }
    final root = p.normalize(p.absolute(env.root));
    final candidates = <String>[
      cleaned,
      if (!cleaned.contains('/')) 'scenes/$cleaned',
      if (!cleaned.contains('/') && !cleaned.toLowerCase().endsWith('.scex') && !cleaned.toLowerCase().endsWith('.gpj')) 'scenes/$cleaned.scex',
    ];
    for (final rel in candidates) {
      final full = p.normalize(p.join(root, rel));
      if (!p.isWithin(root, full)) continue;
      final file = File(full);
      if (file.existsSync()) return file;
    }
    throw ToolError("Could not find '$requested' in the current show.");
  }

  /// Creates an isolated in-memory runner starting at [startClockMs].
  BlindPreviewRunner createRunner(double startClockMs) => BlindPreviewRunner._(this, startClockMs);

  Json toStatusJson({required bool runnerActive}) => {'active': true, 'kind': kind, 'label': label, 'runnerActive': runnerActive};
}

/// Isolated, strictly in-memory frame generator for Blind Preview.
///
/// Exists only while at least one blind viewer is connected to [VizStream].
/// Has zero DMX hardware references and zero timers of its own.
class BlindPreviewRunner {
  BlindPreviewRunner._(this.spec, double startClockMs) {
    if (spec.presetFrame != null) {
      _presetFrame = Uint8List.fromList(spec.presetFrame!);
      return;
    }
    final source = _MemoryPlayerSource(key: spec.sceneKey!, scene: spec.sceneSource, move: spec.moveSource);
    final core = PlayerCore(PlayerFiles(spec.patch, source));
    core.setBpm(spec.bpm, startClockMs, 'blind');
    core.on('blind', spec.sceneKey!, startClockMs);
    _core = core;
  }

  final BlindPreviewSpec spec;
  PlayerCore? _core;
  Uint8List? _presetFrame;
  bool _disposed = false;

  bool get disposed => _disposed;

  /// Evaluates the DMX frame at [clockMs] strictly in memory.
  Uint8List frame(double clockMs) {
    if (_disposed) return Uint8List(dmxFrameSize);
    if (_presetFrame case final preset?) return preset;
    if (_core case final core?) return core.frame(clockMs);
    return Uint8List(dmxFrameSize);
  }

  /// Releases the isolated player core and buffered frame immediately.
  void dispose() {
    if (_disposed) return;
    _disposed = true;
    _core?.allOff();
    _core = null;
    _presetFrame = null;
  }
}

class _MemoryPlayerSource implements PlayerSource {
  _MemoryPlayerSource({required this.key, SceneSource? scene, MoveSource? move}) : _scene = scene, _move = move;

  final String key;
  final SceneSource? _scene;
  final MoveSource? _move;
  final DateTime _stamp = DateTime.fromMillisecondsSinceEpoch(1);

  @override
  DateTime stamp(String path) => _stamp;

  @override
  SceneSource scene(String path) {
    final s = _scene;
    if (s == null) throw PlayerError("No blind scene loaded for '$path'.");
    return s;
  }

  @override
  MoveSource move(String path) {
    final m = _move;
    if (m == null) throw PlayerError("No blind movement loaded for '$path'.");
    return m;
  }
}
