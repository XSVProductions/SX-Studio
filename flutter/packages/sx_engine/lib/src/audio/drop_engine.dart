import 'package:sx_api/sx_api.dart';

import 'music_detector.dart';

/// The one-colour drop engine: turns what the music detector hears into a
/// [DropState] for the SX Player's preset layer.
///
/// - A build (the detector's build level at 35%, 60% and 85%) goes to
///   [DropSettings.colour1], tightens the zoom and lifts the level, one stage
///   at a time. It only climbs until the drop.
/// - The gap just before the drop goes dark and tight.
/// - The drop snaps to the position and beam presets, in the palette colour,
///   with a one-beat white hit, and holds for [DropSettings.holdBars] bars.
///   Then the scenes take over again.
/// - Arm Drop fires on the next downbeat (a vocal loop the detector can't
///   read). Fire Drop Now fires at once (an early mix-out).
///
/// - With [DropSettings.hold], every colour head stays on colour 1 between
///   drops too (no rainbow from the scenes).
///
/// Pure logic: no clock and no DMX. [now] is in seconds on any steady clock.
/// Each call returns true when [state] changed.
class DropEngine {
  DropEngine(this._settings);

  DropSettings _settings;
  String _phase = 'idle';
  MusicSection _section = MusicSection.groove;
  int _stage = 0;
  bool _armed = false;
  String _colour = '';
  bool _white = false;
  double _whiteUntil = 0;
  double _beatS = 0.5; // from the last beat's BPM
  int _beatsLeft = 0;
  double _until = 0; // the gap or the drop ends by this time even with no beats
  double _fadeS = 0;
  double _rising = -1; // when the build level first reached stage 1 while waiting, or -1
  double _dropAt = -1e9; // the downbeat the drop landed on is not one of its held beats
  DropState _state = const DropState();

  /// A snare flash in a build, in the accent palette.
  static const snareS = 0.05;

  /// The fade back to the scenes after a drop or a build that went nowhere.
  static const releaseS = 2.0;

  /// How many beats a build must hold before the lights follow it.
  static const buildHoldBeats = 2;

  /// A gap with no drop after this long was not a gap.
  static const gapMaxS = 4.0;

  DropSettings get settings => _settings;

  /// New settings. Turning it off lets go at once.
  set settings(DropSettings s) {
    _settings = s;
    if (!s.on) {
      _armed = false;
      _idle(0);
    }
    _update();
  }

  DropState get state => _state;

  /// Uses the player's current tempo when firing manually without detector beats.
  void tempo(double bpm) {
    if (bpm.isFinite && bpm >= 40 && bpm <= 250) _beatS = 60 / bpm;
  }

  int get _holdBeats => _settings.holdBars * 4;

  bool _update() {
    final next = _phase == 'idle'
        ? DropState(armed: _armed, colour: _settings.on && _settings.hold ? _settings.colour1 : '', fadeS: _fadeS)
        : DropState(
            phase: _phase,
            armed: _armed,
            stage: _stage,
            colour: _colour,
            position: _phase == 'drop' ? _settings.position : '',
            beam: _phase == 'drop' ? _settings.beam : '',
            white: _white,
            tighten: switch (_phase) {
              'build' => _stage / 3 * _depth,
              'gap' => _depth,
              _ => 0,
            },
            level: switch (_phase) {
              // a build starts down and climbs back to full by stage 3
              'build' => 1 - _depth * 0.4 * (3 - _stage) / 3,
              'gap' => 1 - _depth,
              _ => 1,
            },
            fadeS: _fadeS,
            barsLeft: _phase == 'drop' ? (_beatsLeft + 3) ~/ 4 : 0,
          );
    if (next == _state) return false;
    _state = next;
    return true;
  }

  double get _depth => _settings.depth / 100;

  void _idle(double fadeS) {
    _phase = 'idle';
    _rising = -1;
    _stage = 0;
    _white = false;
    _colour = '';
    _beatsLeft = 0;
    _fadeS = fadeS;
  }

  void _drop(double now) {
    _phase = 'drop';
    _dropAt = now;
    _armed = false;
    _stage = 0;
    _colour = _settings.colour1;
    _white = _settings.palette != 'single';
    _whiteUntil = now + _beatS;
    _beatsLeft = _holdBeats;
    _until = now + _holdBeats * _beatS * 2;
    _fadeS = 0;
  }

  void _build(int stage) {
    if (_phase != 'build') _stage = 0;
    _phase = 'build';
    // the roll thinning out just before the drop doesn't step it back down
    if (stage > _stage || _section != MusicSection.build) _stage = stage;
    _colour = _settings.colour1;
    _fadeS = _beatS;
  }

  /// One event from the detector.
  bool event(MusicEvent e, double now) {
    if (!_settings.on) return false;
    switch (e.kind) {
      case MusicEventKind.beat:
        tempo(e.value);
        if (_armed && e.bar == 1) {
          _drop(now);
        } else if (_phase == 'drop' && now - _dropAt > _beatS / 2) {
          if (--_beatsLeft <= 0) {
            _idle(releaseS);
          } else if (e.bar == 1 && _settings.palette == 'couple') {
            _colour = _colour == _settings.colour1 ? _settings.colour2 : _settings.colour1;
            _fadeS = 0;
          }
        }
      case MusicEventKind.section:
        _section = e.section ?? MusicSection.groove;
        if (_section == MusicSection.groove) _rising = -1;
        if (_section == MusicSection.groove && (_phase == 'build' || _phase == 'gap')) _idle(releaseS);
        // the music broke down under a drop: let the scenes have it, but not in
        // the first half of the hold (a mash-up's stutter reads as a short break)
        if (_section == MusicSection.breakdown && _phase == 'drop' && _beatsLeft <= _holdBeats / 2) _idle(releaseS);
      case MusicEventKind.build:
        if (_phase == 'idle' || _phase == 'build') {
          if (_section == MusicSection.build || _section == MusicSection.breakdown) {
            final lv = e.value;
            final s = lv >= 0.85
                ? 3
                : lv >= 0.6
                ? 2
                : lv >= 0.35
                ? 1
                : 0;
            // a build must hold for [buildHoldBeats] before the lights follow it,
            // so a rise the detector takes back at once doesn't flicker the rig
            if (_phase == 'idle') {
              if (s == 0) {
                _rising = -1;
              } else if (_rising < 0) {
                _rising = now;
              }
            }
            if (_phase == 'build' || (s > 0 && _rising >= 0 && now - _rising >= buildHoldBeats * _beatS)) _build(s);
            if (_phase == 'build' && _stage == 0) _idle(_beatS);
          }
        }
      case MusicEventKind.snare:
        if (_phase == 'build' && _stage > 0 && _settings.palette == 'accent') {
          _white = true;
          _whiteUntil = now + snareS;
          _fadeS = 0;
        }
      case MusicEventKind.gap:
        if (_phase != 'drop') {
          _phase = 'gap';
          _white = false;
          _colour = _settings.colour1;
          _until = now + gapMaxS;
          _fadeS = 0;
        }
      case MusicEventKind.drop:
        if (_settings.auto || _armed) {
          _drop(now);
        } else if (_phase == 'build' || _phase == 'gap') {
          _idle(releaseS);
        }
      case MusicEventKind.back:
        if (_phase == 'build' || _phase == 'gap') _idle(releaseS);
      case MusicEventKind.kick:
        break;
    }
    return _update();
  }

  /// Ends the white hit and snare flashes when due, and a gap or drop the beats stopped counting.
  bool tick(double now) {
    if (_white && now >= _whiteUntil) {
      _white = false;
      _fadeS = 0;
    }
    if ((_phase == 'gap' || _phase == 'drop') && now >= _until) _idle(releaseS);
    return _update();
  }

  /// Arm Drop: the next downbeat fires the drop. Off: disarm.
  bool arm(bool on) {
    _armed = on && _settings.on;
    return _update();
  }

  /// Fire Drop Now.
  bool fire(double now) {
    if (!_settings.on) return false;
    _drop(now);
    return _update();
  }

  /// Lets go of everything at once (Release all, Blackout, the player stopping).
  bool release() {
    _armed = false;
    _idle(0);
    return _update();
  }
}
