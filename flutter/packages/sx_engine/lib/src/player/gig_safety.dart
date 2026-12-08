import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

import 'effects.dart';

/// SX Player F1 Gig Safety and Busking output layers.
///
/// Output pipeline order (top = highest priority, applied last in PlayerCore):
///   1. Blackout (dimmer/shutter/RGBW only, handled in PlayerCore._applyBlackout)
///   2. Park bad head (F1.1): dimmer 0, shutter closed, strobe 0, RGBW 0
///   3. Photographer-safe lock (F1.3): clean white on chosen groups, shutter open,
///      strobe held at 0, no colour snaps
///   4. MC duck (F1.2): 1 s crossfade into warm white speech wash + optional
///      position preset; pauses effects, strobes, and drop engine; 1 s fade back
///      to byte-for-byte what was running underneath
///   5. Flash / Blinder (F1.5): momentary hold-to-fire full white Flash or warm
///      Blinder (clears on release, with a 10 s safety dead-man timeout)
///   6. Group dimmers (F1.5)
///   7. Existing pipeline: scenes/movements (scaled by Speed Master) -> crossfade
///      -> preset layers & drop -> effects (scaled by Speed Master & Breakdown
///      auto-hold, excluding parked heads from spread math) -> ShowXpress master
///      faders -> aim override
class GigSafetyLayer {
  static const double mcDuckFadeMs = 1000.0;
  static const double breakdownEaseMs = 1000.0;
  static const double flashTimeoutMs = 10000.0;
  static const double micEnterHoldMs = 500.0;
  static const double micExitQuietMs = 3000.0;

  GigSafetySettings _settings = const GigSafetySettings();
  Set<String> _parkedIds = const {};

  // F1.2 MC duck
  bool _mcDuckOn = false;
  double _mcDuckFrom = 0.0;
  double _mcDuckAt = 0.0;
  double _mcDuckMix = 0.0;
  Map<int, int> _mcDuckPositionChannels = const {};
  bool _micDuckActive = false;
  double? _micAboveSince;
  double? _micBelowSince;

  // F1.3 Photographer-safe lock
  bool _photoLock = false;

  // F1.4 Breakdown auto-hold
  bool _hasExternalBeat = false;
  double _lastExternalBeatAt = -1e9;
  double? _audioQuietSince;
  bool _audioSectionBreakdown = false;
  double? _breakdownHoldSince;
  bool _breakdownHolding = false;
  double _breakdownFactor = 1.0;

  // F1.5 Busking strip
  String _flashMode = 'off';
  double _flashSince = 0.0;
  double _speedMaster = 1.0;
  Map<String, double> _groupDimmers = const {};

  GigSafetySettings get settings => _settings;
  Set<String> get parkedIds => _parkedIds;
  bool get mcDuckOn => _mcDuckOn;
  double get mcDuckMix => _mcDuckMix;
  bool get photoLock => _photoLock;
  String get flashMode => _flashMode;
  double get speedMaster => _speedMaster;
  Map<String, double> get groupDimmers => _groupDimmers;
  bool get breakdownHolding => _breakdownHolding;
  double get breakdownFactor => _breakdownFactor;

  /// True when any Gig Safety output layer can modify the frame.
  bool get hasOutputLayer =>
      _parkedIds.isNotEmpty || _photoLock || _mcDuckOn || _mcDuckMix > 0 || _flashMode != 'off' || _groupDimmers.values.any((v) => v < 1.0);

  /// Replaces settings and runtime state pushed from the engine isolate.
  void configure({
    GigSafetySettings? settings,
    bool? mcDuck,
    bool? photoLock,
    String? flashMode,
    double? speedMaster,
    Map<String, double>? groupDimmers,
    Map<int, int>? mcDuckPositionChannels,
    required double now,
  }) {
    if (settings != null) {
      _settings = settings;
      _parkedIds = settings.parkedIds.toSet();
      if (!settings.mcDuckMicGate) {
        _micDuckActive = false;
        _micAboveSince = null;
        _micBelowSince = null;
      }
      if (!settings.breakdownHoldEnabled) {
        _breakdownHolding = false;
        _breakdownHoldSince = null;
        _breakdownFactor = 1.0;
        _audioQuietSince = null;
        _audioSectionBreakdown = false;
      }
    }
    if (mcDuckPositionChannels != null) {
      _mcDuckPositionChannels = Map.unmodifiable(mcDuckPositionChannels);
    }
    if (mcDuck != null) {
      _micDuckActive = false;
      _setMcDuckTarget(mcDuck, now);
    }
    if (photoLock != null) {
      _photoLock = photoLock;
    }
    if (flashMode != null) {
      final normalized = flashMode == 'flash' || flashMode == 'blinder' ? flashMode : 'off';
      _flashMode = normalized;
      if (normalized != 'off') _flashSince = now;
    }
    if (speedMaster != null && speedMaster.isFinite) {
      _speedMaster = speedMaster.clamp(0.0, 2.0);
    }
    if (groupDimmers != null) {
      _groupDimmers = Map.unmodifiable({
        for (final MapEntry(:key, :value) in groupDimmers.entries)
          if (value.isFinite) key: value.clamp(0.0, 1.0),
      });
    }
  }

  void _setMcDuckTarget(bool on, double now) {
    final current = _currentMcDuckMix(now);
    if (_mcDuckOn == on && (on ? current >= 1.0 : current <= 0.0)) return;
    _mcDuckFrom = current;
    _mcDuckAt = now;
    _mcDuckOn = on;
    _mcDuckMix = current;
  }

  double _currentMcDuckMix(double now) {
    final target = _mcDuckOn ? 1.0 : 0.0;
    final dt = math.max(0.0, now - _mcDuckAt);
    if (dt >= mcDuckFadeMs) return target;
    final t = (dt / mcDuckFadeMs).clamp(0.0, 1.0);
    return _mcDuckFrom + (target - _mcDuckFrom) * t;
  }

  /// Called when an external beat arrives (OS2L, music detector beat, or manual tap).
  void onBeat(double now) {
    _hasExternalBeat = true;
    _lastExternalBeatAt = now;
    _audioSectionBreakdown = false;
    _audioQuietSince = null;
    if (_breakdownHolding || _breakdownFactor < 1.0) {
      _breakdownHolding = false;
      _breakdownHoldSince = null;
      _breakdownFactor = 1.0;
    }
  }

  /// Called when the music detector enters or leaves a breakdown section.
  void onMusicSection(String sectionLabel) {
    _audioSectionBreakdown = sectionLabel == 'BREAK';
  }

  /// Called with live audio input level (dBFS) from the music detector.
  /// Drives optional MC duck mic gate (0.5 s enter, 3 s quiet exit) and
  /// Breakdown auto-hold silence detection.
  void onAudioLevel(double levelDb, double now) {
    if (!levelDb.isFinite) return;

    // F1.2 optional mic gate
    if (_settings.mcDuckMicGate) {
      if (levelDb >= _settings.mcDuckMicThresholdDb) {
        _micBelowSince = null;
        _micAboveSince ??= now;
        if (!_mcDuckOn && now - _micAboveSince! >= micEnterHoldMs) {
          _micDuckActive = true;
          _setMcDuckTarget(true, now);
        }
      } else {
        _micAboveSince = null;
        if (_micDuckActive) {
          _micBelowSince ??= now;
          if (now - _micBelowSince! >= micExitQuietMs) {
            _micDuckActive = false;
            _setMcDuckTarget(false, now);
          }
        }
      }
    }

    // F1.4 breakdown audio silence tracking
    if (_settings.breakdownHoldEnabled) {
      if (levelDb < _settings.breakdownThresholdDb) {
        _audioQuietSince ??= now;
      } else {
        _audioQuietSince = null;
      }
    }
  }

  /// Advances time-based layer envelopes (MC duck 1 s fade, Flash dead-man
  /// timeout, Breakdown auto-hold 1 s ease) once per frame.
  void tick(double now) {
    _mcDuckMix = _currentMcDuckMix(now);

    if (_flashMode != 'off' && now - _flashSince > flashTimeoutMs) {
      _flashMode = 'off';
    }

    if (!_settings.breakdownHoldEnabled) {
      _breakdownHolding = false;
      _breakdownHoldSince = null;
      _breakdownFactor = 1.0;
      return;
    }

    final staleBeat = _hasExternalBeat && (now - _lastExternalBeatAt) > _settings.breakdownStaleMs;
    final audioSilent = _audioQuietSince != null && (now - _audioQuietSince!) > _settings.breakdownStaleMs;
    final shouldHold = staleBeat || audioSilent || _audioSectionBreakdown;
    if (shouldHold) {
      _breakdownHolding = true;
      _breakdownHoldSince ??= now;
      final elapsed = math.max(0.0, now - _breakdownHoldSince!);
      _breakdownFactor = (1.0 - elapsed / breakdownEaseMs).clamp(0.0, 1.0);
    } else if (_breakdownHolding) {
      _breakdownHolding = false;
      _breakdownHoldSince = null;
      _breakdownFactor = 1.0;
    }
  }

  /// Applies F1 output layers 6 -> 5 -> 4 -> 3 -> 2 in strict priority order
  /// onto [frame] (layer 1 Blackout runs after this in PlayerCore).
  void applyOutputLayers(Uint8List frame, FxRig rig, double now) {
    // Layer 6: Group dimmers (F1.5)
    _applyGroupDimmers(frame, rig);
    // Layer 5: Hold-to-fire Flash / Blinder (F1.5)
    if (_flashMode != 'off') _applyFlash(frame, rig, _flashMode);
    // Layer 4: MC duck speech wash (F1.2)
    final mix = _mcDuckMix;
    if (mix > 0) _applyMcDuck(frame, rig, mix);
    // Layer 3: Photographer-safe lock (F1.3)
    if (_photoLock) _applyPhotoLock(frame, rig);
    // Layer 2: Park bad head (F1.1) - always wins below Blackout
    if (_parkedIds.isNotEmpty) _applyPark(frame, rig);
  }

  // ---- Layer 6: Group dimmers (F1.5)

  void _applyGroupDimmers(Uint8List f, FxRig rig) {
    if (_groupDimmers.isEmpty || rig.heads.isEmpty) return;
    final active = _groupDimmers.entries.where((e) => e.value < 1.0).toList();
    if (active.isEmpty) return;
    final scale = List<double>.filled(rig.heads.length, 1.0);
    for (final MapEntry(key: group, value: level) in active) {
      final indices = rig.groups[group];
      if (indices == null) continue;
      for (final i in indices) {
        if (i >= 0 && i < scale.length) scale[i] *= level;
      }
    }
    for (var i = 0; i < rig.heads.length; i++) {
      final k = scale[i];
      if (k >= 1.0) continue;
      _scaleHeadIntensity(f, rig.heads[i], k);
    }
  }

  static void _scaleHeadIntensity(Uint8List f, FxHead h, double k) {
    if (h.dim >= 0 && h.dim < f.length) {
      final hasFine = h.udim >= 0 && h.udim < f.length;
      final raw = hasFine ? ((f[h.dim] << 8) | f[h.udim]) : f[h.dim];
      final scaled = (raw * k).round().clamp(0, hasFine ? 65535 : 255);
      if (hasFine) {
        f[h.dim] = scaled >> 8;
        f[h.udim] = scaled & 255;
      } else {
        f[h.dim] = scaled;
      }
      return;
    }
    for (final c in [...h.red, ...h.green, ...h.blue, ...h.white, ...h.amber, ...h.uv]) {
      if (c >= 0 && c < f.length) f[c] = (f[c] * k).round().clamp(0, 255);
    }
  }

  // ---- Layer 5: Flash / Blinder (F1.5)

  void _applyFlash(Uint8List f, FxRig rig, String mode) {
    final warm = mode == 'blinder';
    for (final h in rig.heads) {
      if (_parkedIds.contains(h.id)) continue;
      _setChan(f, h.dim, 255);
      _setChan(f, h.udim, 255);
      if (h.shutter >= 0) _setChan(f, h.shutter, h.shutterOpen);
      _setChan(f, h.strobe, 0);
      if (h.colourWheel >= 0) _setChan(f, h.colourWheel, h.colourWheelOpen);
      for (final c in h.red) {
        _setChan(f, c, 255);
      }
      for (final c in h.green) {
        _setChan(f, c, warm ? 210 : 255);
      }
      for (final c in h.blue) {
        _setChan(f, c, warm ? 140 : 255);
      }
      for (final c in h.white) {
        _setChan(f, c, 255);
      }
      for (final c in h.amber) {
        _setChan(f, c, warm ? 255 : 0);
      }
      for (final c in h.uv) {
        _setChan(f, c, 0);
      }
    }
  }

  // ---- Layer 4: MC duck (F1.2)

  void _applyMcDuck(Uint8List f, FxRig rig, double mix) {
    final target = Uint8List.fromList(f);
    final selected = _headsInGroups(rig, _settings.mcDuckGroups);

    for (final h in selected) {
      final hasWhite = h.white.isNotEmpty;
      final hasAmber = h.amber.isNotEmpty;
      _setChan(target, h.dim, 205);
      _setChan(target, h.udim, 0);
      if (h.shutter >= 0) _setChan(target, h.shutter, h.shutterOpen);
      _setChan(target, h.strobe, 0);
      if (h.colourWheel >= 0) _setChan(target, h.colourWheel, h.colourWheelOpen);
      for (final c in h.red) {
        _setChan(target, c, 255);
      }
      for (final c in h.green) {
        _setChan(target, c, hasWhite ? 190 : 214);
      }
      for (final c in h.blue) {
        _setChan(target, c, hasWhite ? 110 : 165);
      }
      for (final c in h.white) {
        _setChan(target, c, 220);
      }
      for (final c in h.amber) {
        _setChan(target, c, hasAmber ? 160 : 0);
      }
      for (final c in h.uv) {
        _setChan(target, c, 0);
      }
    }

    // Pause strobes across every head while MC duck is active.
    for (final h in rig.heads) {
      _setChan(target, h.strobe, 0);
      if (h.shutter >= 0 && target[h.shutter] != h.shutterClosed) {
        _setChan(target, h.shutter, h.shutterOpen);
      }
    }

    // Optional mover position preset channels (1-based addresses).
    for (final MapEntry(key: ch, :value) in _mcDuckPositionChannels.entries) {
      _setChan(target, ch - 1, value);
    }

    if (mix >= 1.0) {
      f.setRange(0, f.length, target);
      return;
    }

    // Smoothly blend 16-bit pan/tilt/dimmer pairs and snap discrete wheels/shutters.
    final handled = <int>{};
    for (final h in rig.heads) {
      _blend16(f, target, h.pan, h.upan, mix, handled);
      _blend16(f, target, h.tilt, h.utilt, mix, handled);
      _blend16(f, target, h.dim, h.udim, mix, handled);
      for (final snap in [h.colourWheel, h.shutter, h.strobe, h.prism]) {
        if (snap >= 0 && snap < f.length) {
          f[snap] = mix < 0.5 ? f[snap] : target[snap];
          handled.add(snap);
        }
      }
    }
    for (var i = 0; i < f.length; i++) {
      if (handled.contains(i) || f[i] == target[i]) continue;
      f[i] = (f[i] + (target[i] - f[i]) * mix).round().clamp(0, 255);
    }
  }

  static void _blend16(Uint8List f, Uint8List target, int coarse, int fine, double mix, Set<int> handled) {
    if (coarse < 0 || coarse >= f.length || fine < 0 || fine >= f.length) return;
    final from = (f[coarse] << 8) | f[fine];
    final to = (target[coarse] << 8) | target[fine];
    final v = (from + (to - from) * mix).round().clamp(0, 65535);
    f[coarse] = v >> 8;
    f[fine] = v & 255;
    handled
      ..add(coarse)
      ..add(fine);
  }

  // ---- Layer 3: Photographer-safe lock (F1.3)

  void _applyPhotoLock(Uint8List f, FxRig rig) {
    final locked = _headsInGroups(rig, _settings.photoLockGroups);
    for (final h in locked) {
      // Block strobes: zero strobe channel and keep non-closed shutter cleanly open.
      _setChan(f, h.strobe, 0);
      if (h.shutter >= 0 && h.shutter < f.length && f[h.shutter] != h.shutterClosed) {
        f[h.shutter] = h.shutterOpen;
      }
      // Block colour-wheel snaps: lock to open/white slot.
      if (h.colourWheel >= 0 && h.colourWheel < f.length) {
        f[h.colourWheel] = h.colourWheelOpen;
      }
      // Clamp RGB/W/A/UV colour mix to clean white at the head's current intensity.
      if (h.red.isNotEmpty || h.green.isNotEmpty || h.blue.isNotEmpty || h.white.isNotEmpty) {
        var peak = 0;
        for (final c in [...h.red, ...h.green, ...h.blue, ...h.white, ...h.amber, ...h.uv]) {
          if (c >= 0 && c < f.length && f[c] > peak) peak = f[c];
        }
        if (peak > 0) {
          for (final c in h.red) {
            _setChan(f, c, peak);
          }
          for (final c in h.green) {
            _setChan(f, c, peak);
          }
          for (final c in h.blue) {
            _setChan(f, c, peak);
          }
          for (final c in h.white) {
            _setChan(f, c, peak);
          }
          for (final c in h.amber) {
            _setChan(f, c, 0);
          }
          for (final c in h.uv) {
            _setChan(f, c, 0);
          }
        }
      }
    }
  }

  // ---- Layer 2: Park bad head (F1.1)

  void _applyPark(Uint8List f, FxRig rig) {
    for (final h in rig.heads) {
      if (!_parkedIds.contains(h.id)) continue;
      final byIntensity = h.dim >= 0 || h.shutter >= 0;
      final hasColour = h.red.isNotEmpty || h.green.isNotEmpty || h.blue.isNotEmpty || h.white.isNotEmpty || h.amber.isNotEmpty || h.uv.isNotEmpty;
      if (byIntensity) {
        _setChan(f, h.dim, 0);
        _setChan(f, h.udim, 0);
        _setChan(f, h.strobe, 0);
        if (h.shutter >= 0) _setChan(f, h.shutter, h.shutterClosed);
      } else if (hasColour) {
        for (final c in [...h.red, ...h.green, ...h.blue, ...h.white, ...h.amber, ...h.uv]) {
          _setChan(f, c, 0);
        }
        _setChan(f, h.strobe, 0);
      } else if (h.firstChannel >= 0 && h.channelCount > 0) {
        final start = h.firstChannel.clamp(0, f.length);
        final end = (h.firstChannel + h.channelCount).clamp(start, f.length);
        f.fillRange(start, end, 0);
      }
    }
  }

  static List<FxHead> _headsInGroups(FxRig rig, List<String> groups) {
    if (groups.isEmpty || groups.contains('all')) return rig.heads;
    final seen = <int>{};
    final out = <FxHead>[];
    for (final g in groups) {
      final indices = rig.groups[g];
      if (indices == null) continue;
      for (final i in indices) {
        if (i >= 0 && i < rig.heads.length && seen.add(i)) out.add(rig.heads[i]);
      }
    }
    return out;
  }

  static void _setChan(Uint8List f, int index, int value) {
    if (index >= 0 && index < f.length) f[index] = value.clamp(0, 255);
  }

  /// Nothing is on: no duck (or duck still fading), no lock, flash, speed
  /// change, group dimmer, breakdown hold or parked head. The status then
  /// leaves `safety` out, so it stays the old player's status.
  bool get idle =>
      !_mcDuckOn &&
      _mcDuckMix == 0.0 &&
      !_photoLock &&
      _flashMode == 'off' &&
      _speedMaster == 1.0 &&
      _groupDimmers.isEmpty &&
      !_breakdownHolding &&
      _breakdownFactor == 1.0 &&
      _parkedIds.isEmpty;

  /// Snapshot included in `PlayerCore.status()['safety']`.
  Json statusJson() => GigSafetyState(
    settings: _settings,
    mcDuck: _mcDuckOn,
    mcDuckMix: _mcDuckMix,
    photoLock: _photoLock,
    flash: _flashMode,
    speed: _speedMaster,
    groupDimmers: _groupDimmers,
    breakdownHolding: _breakdownHolding,
    breakdownFactor: _breakdownFactor,
  ).toJson();
}
