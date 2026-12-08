import 'client.dart';
import 'json.dart';

/// Persisted per-project Gig Safety settings (`gig_safety.json`).
class GigSafetySettings {
  const GigSafetySettings({
    this.parkedIds = const [],
    this.mcDuckGroups = const ['all'],
    this.mcDuckPositionPresetId = '',
    this.mcDuckMicGate = false,
    this.mcDuckMicThresholdDb = -24.0,
    this.photoLockGroups = const ['all'],
    this.breakdownHoldEnabled = false,
    this.breakdownStaleMs = 1500,
    this.breakdownThresholdDb = -42.0,
  });

  factory GigSafetySettings.fromJson(Json j) {
    List<String> groups(String key) {
      final list = j.strList(key).map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
      return list.isEmpty ? const ['all'] : list;
    }

    final mcObj = j.objOrNull('mcDuck');
    final photoObj = j.objOrNull('photoLock');
    final breakObj = j.objOrNull('breakdownHold');

    final parked = j.strList('parkedIds').map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList()..sort();
    final mcGroups = mcObj != null ? _groupsFrom(mcObj, 'groups') : groups('mcDuckGroups');
    final mcPos = mcObj != null ? mcObj.str('positionPresetId').trim() : j.str('mcDuckPositionPresetId').trim();
    final mcMic = mcObj != null ? mcObj.boolean('micGate') : j.boolean('mcDuckMicGate');
    final mcThrRaw = mcObj != null ? mcObj['micThresholdDb'] : j['mcDuckMicThresholdDb'];
    final mcThr = mcThrRaw is num && mcThrRaw.isFinite ? mcThrRaw.toDouble().clamp(-60.0, -3.0) : -24.0;

    final photoGroups = photoObj != null ? _groupsFrom(photoObj, 'groups') : groups('photoLockGroups');

    final brEnabled = breakObj != null ? breakObj.boolean('enabled') : j.boolean('breakdownHoldEnabled');
    final brStaleRaw = breakObj != null ? breakObj['staleMs'] : j['breakdownStaleMs'];
    final brStale = brStaleRaw is num && brStaleRaw.isFinite ? brStaleRaw.round().clamp(500, 10000) : 1500;
    final brThrRaw = breakObj != null ? breakObj['thresholdDb'] : j['breakdownThresholdDb'];
    final brThr = brThrRaw is num && brThrRaw.isFinite ? brThrRaw.toDouble().clamp(-65.0, -10.0) : -42.0;

    return GigSafetySettings(
      parkedIds: parked,
      mcDuckGroups: mcGroups,
      mcDuckPositionPresetId: mcPos,
      mcDuckMicGate: mcMic,
      mcDuckMicThresholdDb: mcThr,
      photoLockGroups: photoGroups,
      breakdownHoldEnabled: brEnabled,
      breakdownStaleMs: brStale,
      breakdownThresholdDb: brThr,
    );
  }

  static List<String> _groupsFrom(Json j, String key) {
    final list = j.strList(key).map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
    return list.isEmpty ? const ['all'] : list;
  }

  /// Fixture IDs parked at dimmer 0 / shutter closed across all layers.
  final List<String> parkedIds;

  /// Groups lit to warm white during MC duck.
  final List<String> mcDuckGroups;

  /// Optional position preset ID movers fade to during MC duck.
  final String mcDuckPositionPresetId;

  /// Optional mic gate on the music detector input (off by default).
  final bool mcDuckMicGate;
  final double mcDuckMicThresholdDb;

  /// Groups clamped to clean white + no strobe during Photographer-safe lock.
  final List<String> photoLockGroups;

  /// Breakdown auto-hold (off by default).
  final bool breakdownHoldEnabled;
  final int breakdownStaleMs;
  final double breakdownThresholdDb;

  GigSafetySettings copyWith({
    List<String>? parkedIds,
    List<String>? mcDuckGroups,
    String? mcDuckPositionPresetId,
    bool? mcDuckMicGate,
    double? mcDuckMicThresholdDb,
    List<String>? photoLockGroups,
    bool? breakdownHoldEnabled,
    int? breakdownStaleMs,
    double? breakdownThresholdDb,
  }) => GigSafetySettings(
    parkedIds: parkedIds ?? this.parkedIds,
    mcDuckGroups: mcDuckGroups ?? this.mcDuckGroups,
    mcDuckPositionPresetId: mcDuckPositionPresetId ?? this.mcDuckPositionPresetId,
    mcDuckMicGate: mcDuckMicGate ?? this.mcDuckMicGate,
    mcDuckMicThresholdDb: mcDuckMicThresholdDb ?? this.mcDuckMicThresholdDb,
    photoLockGroups: photoLockGroups ?? this.photoLockGroups,
    breakdownHoldEnabled: breakdownHoldEnabled ?? this.breakdownHoldEnabled,
    breakdownStaleMs: breakdownStaleMs ?? this.breakdownStaleMs,
    breakdownThresholdDb: breakdownThresholdDb ?? this.breakdownThresholdDb,
  );

  Json toJson() => {
    'parkedIds': parkedIds,
    'mcDuck': {'groups': mcDuckGroups, 'positionPresetId': mcDuckPositionPresetId, 'micGate': mcDuckMicGate, 'micThresholdDb': mcDuckMicThresholdDb},
    'photoLock': {'groups': photoLockGroups},
    'breakdownHold': {'enabled': breakdownHoldEnabled, 'staleMs': breakdownStaleMs, 'thresholdDb': breakdownThresholdDb},
  };
}

/// Live Gig Safety state (persisted settings + live output layer states).
class GigSafetyState {
  const GigSafetyState({
    this.settings = const GigSafetySettings(),
    this.mcDuck = false,
    this.mcDuckMix = 0.0,
    this.photoLock = false,
    this.flash = 'off',
    this.speed = 1.0,
    this.groupDimmers = const {},
    this.breakdownHolding = false,
    this.breakdownFactor = 1.0,
  });

  factory GigSafetyState.fromJson(Json j) {
    final rawDimmers = j.objOrNull('groupDimmers') ?? const <String, Object?>{};
    final dimmers = <String, double>{};
    for (final MapEntry(:key, :value) in rawDimmers.entries) {
      if (value is num && value.isFinite) dimmers[key] = value.toDouble().clamp(0.0, 1.0);
    }
    final flashRaw = j.str('flash').toLowerCase();
    final flash = flashRaw == 'flash' || flashRaw == 'blinder' ? flashRaw : 'off';
    final speedRaw = j['speed'];
    final speed = speedRaw is num && speedRaw.isFinite ? speedRaw.toDouble().clamp(0.0, 2.0) : 1.0;
    final mixRaw = j['mcDuckMix'];
    final mix = mixRaw is num && mixRaw.isFinite ? mixRaw.toDouble().clamp(0.0, 1.0) : 0.0;
    final factorRaw = j['breakdownFactor'];
    final factor = factorRaw is num && factorRaw.isFinite ? factorRaw.toDouble().clamp(0.0, 1.0) : 1.0;

    return GigSafetyState(
      settings: j.objOrNull('settings') != null ? GigSafetySettings.fromJson(j.obj('settings')) : GigSafetySettings.fromJson(j),
      mcDuck: j.boolean('mcDuck'),
      mcDuckMix: mix,
      photoLock: j.boolean('photoLock'),
      flash: flash,
      speed: speed,
      groupDimmers: Map.unmodifiable(dimmers),
      breakdownHolding: j.boolean('breakdownHolding'),
      breakdownFactor: factor,
    );
  }

  final GigSafetySettings settings;
  final bool mcDuck;
  final double mcDuckMix;
  final bool photoLock;

  /// `'off'`, `'flash'`, or `'blinder'`.
  final String flash;

  /// Speed Master multiplier (`0.0` = Pause, `0.5`, `1.0`, `2.0`).
  final double speed;

  /// Per-group dimmer levels (`groupKey -> 0..1`).
  final Map<String, double> groupDimmers;

  /// True while Breakdown auto-hold has eased movement effects down.
  final bool breakdownHolding;
  final double breakdownFactor;

  List<String> get parkedIds => settings.parkedIds;

  GigSafetyState copyWith({
    GigSafetySettings? settings,
    bool? mcDuck,
    double? mcDuckMix,
    bool? photoLock,
    String? flash,
    double? speed,
    Map<String, double>? groupDimmers,
    bool? breakdownHolding,
    double? breakdownFactor,
  }) => GigSafetyState(
    settings: settings ?? this.settings,
    mcDuck: mcDuck ?? this.mcDuck,
    mcDuckMix: mcDuckMix ?? this.mcDuckMix,
    photoLock: photoLock ?? this.photoLock,
    flash: flash ?? this.flash,
    speed: speed ?? this.speed,
    groupDimmers: groupDimmers ?? this.groupDimmers,
    breakdownHolding: breakdownHolding ?? this.breakdownHolding,
    breakdownFactor: breakdownFactor ?? this.breakdownFactor,
  );

  Json toJson() => {
    'settings': settings.toJson(),
    'parkedIds': settings.parkedIds,
    'mcDuck': mcDuck,
    'mcDuckMix': double.parse(mcDuckMix.toStringAsFixed(3)),
    'photoLock': photoLock,
    'flash': flash,
    'speed': speed,
    'groupDimmers': groupDimmers,
    'breakdownHolding': breakdownHolding,
    'breakdownFactor': double.parse(breakdownFactor.toStringAsFixed(3)),
  };
}

/// One fixture head shown in the Park Bad Head list.
class SafetyHeadInfo {
  const SafetyHeadInfo({required this.id, required this.name, required this.model, required this.addr, required this.parked});

  factory SafetyHeadInfo.fromJson(Json j) =>
      SafetyHeadInfo(id: j.str('id'), name: j.str('name'), model: j.str('model'), addr: j.integer('addr'), parked: j.boolean('parked'));

  final String id, name, model;
  final int addr;
  final bool parked;

  Json toJson() => {'id': id, 'name': name, 'model': model, 'addr': addr, 'parked': parked};
}

/// One fixture group offered on the Busking Strip and safety pickers.
class SafetyGroupInfo {
  const SafetyGroupInfo({required this.key, required this.name, required this.heads});

  factory SafetyGroupInfo.fromJson(Json j) => SafetyGroupInfo(key: j.str('key'), name: j.str('name'), heads: j.integer('heads'));

  final String key, name;
  final int heads;

  Json toJson() => {'key': key, 'name': name, 'heads': heads};
}

/// Full response of `GET /api/lab/safety`.
class GigSafetySnapshot {
  const GigSafetySnapshot({this.safety = const GigSafetyState(), this.groups = const [], this.heads = const []});

  factory GigSafetySnapshot.fromJson(Json j) => GigSafetySnapshot(
    safety: GigSafetyState.fromJson(j.obj('safety')),
    groups: j.list('groups', SafetyGroupInfo.fromJson),
    heads: j.list('heads', SafetyHeadInfo.fromJson),
  );

  final GigSafetyState safety;
  final List<SafetyGroupInfo> groups;
  final List<SafetyHeadInfo> heads;

  Json toJson() => {
    'ok': true,
    'safety': safety.toJson(),
    'groups': [for (final g in groups) g.toJson()],
    'heads': [for (final h in heads) h.toJson()],
  };
}

/// Client calls for the F1 Gig Safety and Busking Strip routes.
extension GigSafetyApi on SxClient {
  Future<GigSafetySnapshot> gigSafety() => get('/api/lab/safety', GigSafetySnapshot.fromJson);

  Future<GigSafetyState> parkHead(String headId, {required bool parked}) =>
      post('/api/lab/safety/park', {'headId': headId, 'parked': parked}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> clearParkedHeads() => post('/api/lab/safety/park', const {'clearAll': true}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setParkedHeads(List<String> parkedIds) =>
      post('/api/lab/safety/park', {'parkedIds': parkedIds}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setMcDuck({bool? on, List<String>? groups, String? positionPresetId}) =>
      post('/api/lab/safety/mc-duck', {'on': ?on, 'groups': ?groups, 'positionPresetId': ?positionPresetId}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setPhotoLock({bool? on, List<String>? groups}) =>
      post('/api/lab/safety/photo-lock', {'on': ?on, 'groups': ?groups}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setFlash(String mode) => post('/api/lab/safety/flash', {'mode': mode}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setGroupDimmer(String group, double level) =>
      post('/api/lab/safety/group-dimmer', {'group': group, 'level': level}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> resetGroupDimmers() => post('/api/lab/safety/group-dimmer', const {'reset': true}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setSpeedMaster(double speed) => post('/api/lab/safety/speed', {'speed': speed}, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> setBreakdownHold({required bool enabled, int? staleMs, double? thresholdDb}) => post('/api/lab/safety/breakdown-hold', {
    'enabled': enabled,
    'staleMs': ?staleMs,
    'thresholdDb': ?thresholdDb,
  }, (j) => GigSafetyState.fromJson(j.obj('safety')));

  Future<GigSafetyState> saveGigSafetySettings(Json patch) => post('/api/lab/safety/settings', patch, (j) => GigSafetyState.fromJson(j.obj('safety')));
}
