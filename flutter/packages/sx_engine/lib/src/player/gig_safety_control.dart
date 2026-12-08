import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../show/text_files.dart';
import '../tools/effects.dart';
import '../tools/fixture_list.dart';
import '../tools/looks.dart';
import '../tools/presets.dart';
import 'lab_player.dart';
import 'player_commands.dart';
import 'player_links.dart';

/// Persisted per-project Gig Safety settings and live busking control.
///
/// Settings live in `<workspace.preferences>/gig_safety.json` so they work in
/// both SX Studio mode (per `.sxshow` project) and ShowXpress mode without ever
/// modifying ShowXpress show files.
class GigSafetyControl implements GigSafetyLink {
  GigSafetyControl({required ShowEnv Function() show, required String Function() settingsFolder, required LabPlayer? Function() lab})
    : _show = show,
      _settingsFolder = settingsFolder,
      _lab = lab {
    reloadWorkspace();
  }

  final ShowEnv Function() _show;
  final String Function() _settingsFolder;
  final LabPlayer? Function() _lab;

  GigSafetySettings _settings = const GigSafetySettings();
  bool _mcDuck = false;
  bool _photoLock = false;
  String _flash = 'off';
  double _speed = 1.0;
  final Map<String, double> _groupDimmers = <String, double>{};

  File get _file => File(p.join(_settingsFolder(), 'gig_safety.json'));

  /// Currently parked head IDs (persisted per project, also read by 3D).
  Set<String> get parkedIds => _settings.parkedIds.toSet();
  int get parkedCount => _settings.parkedIds.length;
  bool get photoLockOn => _liveState().photoLock;
  bool get mcDuckOn => _liveState().mcDuck;

  @override
  void mcDuck({bool? on}) {
    setMcDuck(on: on);
  }

  @override
  void photoLock({bool? on}) {
    setPhotoLock(on: on);
  }

  /// Reloads per-project settings on startup or workspace switch.
  void reloadWorkspace() {
    _settings = _readSettings(_file);
    _mcDuck = false;
    _photoLock = false;
    _flash = 'off';
    _speed = 1.0;
    _groupDimmers.clear();
  }

  /// Pushes the active settings and live busking layers to a newly started player.
  void playerStarted() {
    _pushToPlayer(includeSettings: true, includeAllLive: true);
  }

  /// Maps free APC40 faders (those not bound to ShowXpress master faders) to
  /// the first available busking group dimmers.
  bool apc40Fader(int faderIndex, double value, Set<int> usedMasterFaders) {
    if (usedMasterFaders.contains(faderIndex)) return false;
    final groups = _buskingGroups();
    if (groups.isEmpty) return false;
    // Free fader slot order: count how many free faders precede faderIndex.
    var slot = 0;
    for (var k = 0; k < faderIndex; k++) {
      if (!usedMasterFaders.contains(k)) slot++;
    }
    if (slot >= groups.length) return false;
    setGroupDimmer(groups[slot].key, value);
    return true;
  }

  GigSafetyState state() => _liveState();

  GigSafetySnapshot snapshot() {
    final current = _liveState();
    final parked = current.parkedIds.toSet();
    final groups = _buskingGroups();
    final heads = _showHeads(parked);
    return GigSafetySnapshot(safety: current, groups: groups, heads: heads);
  }

  GigSafetyState park({String? headId, bool? parked, bool clearAll = false, List<String>? parkedIds}) {
    final next = _settings.parkedIds.toSet();
    if (clearAll) {
      next.clear();
    } else if (parkedIds != null) {
      next
        ..clear()
        ..addAll(parkedIds.map((s) => s.trim()).where((s) => s.isNotEmpty));
    } else if (headId != null && headId.trim().isNotEmpty) {
      final id = headId.trim();
      final shouldPark = parked ?? !next.contains(id);
      if (shouldPark) {
        next.add(id);
      } else {
        next.remove(id);
      }
    } else {
      throw ToolError('Choose a fixture head to park or pass clearAll.');
    }
    final sorted = next.toList()..sort();
    _settings = _settings.copyWith(parkedIds: sorted);
    _saveSettings();
    _pushToPlayer(includeSettings: true);
    return _liveState();
  }

  GigSafetyState setMcDuck({bool? on, List<String>? groups, String? positionPresetId}) {
    var settingsChanged = false;
    if (groups != null) {
      final clean = groups.map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
      _settings = _settings.copyWith(mcDuckGroups: clean.isEmpty ? const ['all'] : clean);
      settingsChanged = true;
    }
    if (positionPresetId != null) {
      _settings = _settings.copyWith(mcDuckPositionPresetId: positionPresetId.trim());
      settingsChanged = true;
    }
    if (settingsChanged) _saveSettings();
    final current = _liveState();
    final nextOn = on ?? !current.mcDuck;
    // Idempotent: forcing the same state is a no-op when settings did not change.
    if (!settingsChanged && on != null && nextOn == current.mcDuck && _mcDuck == nextOn) {
      return current;
    }
    _mcDuck = nextOn;
    _pushToPlayer(includeSettings: settingsChanged, mcDuck: _mcDuck, resolvePosition: true);
    return current.copyWith(mcDuck: _mcDuck);
  }

  GigSafetyState setPhotoLock({bool? on, List<String>? groups}) {
    var settingsChanged = false;
    if (groups != null) {
      final clean = groups.map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
      _settings = _settings.copyWith(photoLockGroups: clean.isEmpty ? const ['all'] : clean);
      settingsChanged = true;
    }
    if (settingsChanged) _saveSettings();
    final current = _liveState();
    final nextOn = on ?? !current.photoLock;
    // Idempotent: forcing the same state is a no-op when settings did not change.
    if (!settingsChanged && on != null && nextOn == current.photoLock && _photoLock == nextOn) {
      return current;
    }
    _photoLock = nextOn;
    _pushToPlayer(includeSettings: settingsChanged, photoLock: _photoLock);
    return current.copyWith(photoLock: _photoLock);
  }

  GigSafetyState setFlash(String mode) {
    final clean = mode.trim().toLowerCase();
    if (clean != 'off' && clean != 'flash' && clean != 'blinder') {
      throw ToolError("Choose flash mode 'off', 'flash', or 'blinder'.");
    }
    _flash = clean;
    _pushToPlayer(flashMode: _flash);
    return _liveState().copyWith(flash: _flash);
  }

  GigSafetyState setGroupDimmer(String group, double level) {
    final key = group.trim();
    if (key.isEmpty) throw ToolError('Choose a group to dim.');
    if (!level.isFinite) throw ToolError('Bad group dimmer value.');
    final clamped = double.parse(level.clamp(0.0, 1.0).toStringAsFixed(4));
    if (clamped >= 1.0) {
      _groupDimmers.remove(key);
    } else {
      _groupDimmers[key] = clamped;
    }
    _pushToPlayer(groupDimmers: Map.of(_groupDimmers));
    return _liveState().copyWith(groupDimmers: Map.unmodifiable(Map.of(_groupDimmers)));
  }

  GigSafetyState setGroupDimmers({Map<String, double>? levels, bool reset = false}) {
    if (reset) _groupDimmers.clear();
    if (levels != null) {
      for (final MapEntry(:key, :value) in levels.entries) {
        final k = key.trim();
        if (k.isEmpty || !value.isFinite) continue;
        final clamped = double.parse(value.clamp(0.0, 1.0).toStringAsFixed(4));
        if (clamped >= 1.0) {
          _groupDimmers.remove(k);
        } else {
          _groupDimmers[k] = clamped;
        }
      }
    }
    _pushToPlayer(groupDimmers: Map.of(_groupDimmers));
    return _liveState().copyWith(groupDimmers: Map.unmodifiable(Map.of(_groupDimmers)));
  }

  GigSafetyState setSpeed(double speed) {
    if (!speed.isFinite || speed < 0 || speed > 2.0) throw ToolError('Speed must be 0 (Pause), 0.5, 1, or 2.');
    _speed = double.parse(speed.clamp(0.0, 2.0).toStringAsFixed(3));
    _pushToPlayer(speedMaster: _speed);
    return _liveState().copyWith(speed: _speed);
  }

  GigSafetyState setBreakdownHold({required bool enabled, int? staleMs, double? thresholdDb}) {
    _settings = _settings.copyWith(
      breakdownHoldEnabled: enabled,
      breakdownStaleMs: staleMs?.clamp(500, 10000),
      breakdownThresholdDb: thresholdDb != null && thresholdDb.isFinite ? thresholdDb.clamp(-65.0, -10.0) : null,
    );
    _saveSettings();
    _pushToPlayer(includeSettings: true);
    return _liveState();
  }

  GigSafetyState updateSettings(Json patch) {
    var next = _settings;
    if (patch['parkedIds'] is List) {
      next = next.copyWith(parkedIds: patch.strList('parkedIds').map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList()..sort());
    }
    if (patch.objOrNull('mcDuck') case final mc?) {
      if (mc['groups'] is List) {
        final gs = mc.strList('groups').map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
        next = next.copyWith(mcDuckGroups: gs.isEmpty ? const ['all'] : gs);
      }
      if (mc.containsKey('positionPresetId')) {
        next = next.copyWith(mcDuckPositionPresetId: mc.str('positionPresetId').trim());
      }
      if (mc.containsKey('micGate')) {
        next = next.copyWith(mcDuckMicGate: mc.boolean('micGate'));
      }
      if (mc['micThresholdDb'] case final num n when n.isFinite) {
        next = next.copyWith(mcDuckMicThresholdDb: n.toDouble().clamp(-60.0, -3.0));
      }
    }
    if (patch.objOrNull('photoLock') case final photo?) {
      if (photo['groups'] is List) {
        final gs = photo.strList('groups').map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
        next = next.copyWith(photoLockGroups: gs.isEmpty ? const ['all'] : gs);
      }
    }
    if (patch.objOrNull('breakdownHold') case final br?) {
      if (br.containsKey('enabled')) {
        next = next.copyWith(breakdownHoldEnabled: br.boolean('enabled'));
      }
      if (br['staleMs'] case final num n when n.isFinite) {
        next = next.copyWith(breakdownStaleMs: n.round().clamp(500, 10000));
      }
      if (br['thresholdDb'] case final num n when n.isFinite) {
        next = next.copyWith(breakdownThresholdDb: n.toDouble().clamp(-65.0, -10.0));
      }
    }
    _settings = next;
    _saveSettings();
    _pushToPlayer(includeSettings: true, resolvePosition: true);
    return _liveState();
  }

  GigSafetyState _liveState() {
    final lab = _lab();
    final liveJson = (lab != null && lab.running) ? (lab.statusJson?['safety']) : null;
    if (liveJson is Map<String, Object?>) {
      final live = GigSafetyState.fromJson(liveJson);
      return live.copyWith(settings: _settings);
    }
    return GigSafetyState(
      settings: _settings,
      mcDuck: _mcDuck,
      mcDuckMix: _mcDuck ? 1.0 : 0.0,
      photoLock: _photoLock,
      flash: _flash,
      speed: _speed,
      groupDimmers: Map.unmodifiable(Map.of(_groupDimmers)),
    );
  }

  void _pushToPlayer({
    bool includeSettings = false,
    bool includeAllLive = false,
    bool? mcDuck,
    bool? photoLock,
    String? flashMode,
    double? speedMaster,
    Map<String, double>? groupDimmers,
    bool resolvePosition = false,
  }) {
    final lab = _lab();
    if (lab == null || !lab.running) return;
    Map<int, int>? posChans;
    if (includeAllLive || includeSettings || resolvePosition) {
      posChans = _resolveMcDuckPosition();
    }
    lab.send(
      GigSafetyCommand(
        settings: includeSettings || includeAllLive ? _settings : null,
        mcDuck: mcDuck ?? (includeAllLive ? _mcDuck : null),
        photoLock: photoLock ?? (includeAllLive ? _photoLock : null),
        flashMode: flashMode ?? (includeAllLive ? _flash : null),
        speedMaster: speedMaster ?? (includeAllLive ? _speed : null),
        groupDimmers: groupDimmers ?? (includeAllLive ? Map.of(_groupDimmers) : null),
        mcDuckPositionChannels: posChans,
      ),
    );
  }

  Map<int, int> _resolveMcDuckPosition() {
    final presetId = _settings.mcDuckPositionPresetId.trim();
    if (presetId.isEmpty) return const {};
    try {
      final env = _show();
      final preset = presetsById(env)[presetId];
      if (preset == null || preset.kind != 'position') return const {};
      final rig = presetRig(env, settingsFolder: _settingsFolder());
      final parked = _settings.parkedIds.toSet();
      final filteredRig = (
        heads: [
          for (final h in rig.heads)
            if (!parked.contains(h.id)) h,
        ],
        groups: rig.groups,
      );
      return presetOutput(filteredRig, preset).channels;
    } on Object {
      return const {};
    }
  }

  List<SafetyGroupInfo> _buskingGroups() {
    try {
      final (_, groups) = effectsRig(_show(), settingsFolder: _settingsFolder());
      return [
        for (final g in groups)
          if (g.key != 'left' && g.key != 'right' && g.key != 'extras') SafetyGroupInfo(key: g.key, name: g.name, heads: g.heads),
      ];
    } on Object {
      return const [];
    }
  }

  List<SafetyHeadInfo> _showHeads(Set<String> parked) {
    try {
      final env = _show();
      final rig = looksRig(env);
      if (rig.heads.isNotEmpty) {
        return [for (final h in rig.heads) SafetyHeadInfo(id: h.id, name: h.name, model: h.model, addr: h.addr, parked: parked.contains(h.id))];
      }
      final rows = readFixturePatch(env);
      return [for (final r in rows) SafetyHeadInfo(id: r.id, name: r.name, model: r.model, addr: r.address, parked: parked.contains(r.id))];
    } on Object {
      return const [];
    }
  }

  void _saveSettings() {
    try {
      _file.parent.createSync(recursive: true);
      writeTextSafely(_file.path, '${const JsonEncoder.withIndent('  ').convert(_settings.toJson())}\n', bom: false);
    } on Object {
      // Never block live safety toggles on disk write errors.
    }
  }

  static GigSafetySettings _readSettings(File file) {
    try {
      if (!file.existsSync()) return const GigSafetySettings();
      final decoded = jsonDecode(file.readAsStringSync());
      if (decoded is Map) return GigSafetySettings.fromJson(decoded.cast<String, Object?>());
    } on Object {
      // Fall back to safe defaults on missing or damaged file.
    }
    return const GigSafetySettings();
  }
}
