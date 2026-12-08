import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart' show CueList, DropSettings, FxSlot;

import '../audio/drop_engine.dart';
import '../audio/music_detector.dart';
import '../dmx/dmx_output.dart';
import 'cs_compat.dart';
import 'effects.dart';
import 'gig_safety.dart';
import 'mini_effects.dart';
import 'player_commands.dart';
import 'player_files.dart';
import 'preset_layers.dart';
import 'sx_show.dart';

/// One button the player can play: a live.ini button, or one on the SX
/// Player's own pages.
class _Btn {
  _Btn(this.sec, this.path, this.title);

  final String sec, path, title;
  int page = 0, fader = 0, inCh = 1, note = -1, outSt = -1, outNote = -1, onV = 0, offV = 0;
  bool swap = false;
  String key = '';
  bool bpm = false, flash = false;

  /// Beats per step (live.ini `beats`).
  double bps = 1;
}

/// A cue list playing: which cue, since when, and the buttons it turned on.
class _CueRun {
  _CueRun(this.list, this.n, this.at, this.owned);

  final String list;
  final int n;
  final double at;
  final Set<String> owned;

  /// Its wait is over (the next cue went, or it was the last).
  bool waited = false;
}

/// A cue fading in: the look before it, when, how long, and the channels that jump.
class _Xfade {
  _Xfade(this.from, this.at, this.ms) : snap = List<bool>.filled(from.length, false);

  final Uint8List from;
  final double at, ms;
  final List<bool> snap;
}

/// One button playing.
class _Play {
  _Play(this.slot, this.t0) : last = t0;

  final String slot;
  Scene? sc;
  Move? mv;
  final double t0;
  double el = 0, last;
  int fader = -1;
  Uint8List from = Uint8List(0);
  int step = 0;
  bool bp = false, fl = false;
  double bps = 1, eb = 0, x0 = 0;
  int g0 = 0, lastG = 0;
}

/// The SX Player's state and frame maths, with no clock and no hardware of
/// its own. Every method that depends on time takes `now`, in ms on one
/// steady clock, so a test can feed chosen times and compare frames.
///
/// Port of the `SxPlayer` C# class in `player.ps1`, minus its threads, the
/// driver, MIDI and the OS2L socket (see `player_host.dart`). The locks are
/// gone because all of this runs on the player's own isolate.
class PlayerCore {
  PlayerCore(this.files);

  final PlayerFiles files;

  // ---------------------------------------------------------------- the live board
  final _btns = <String, _Btn>{};

  /// Title to the first button with it (like ShowXpress).
  final _byTitle = <String, _Btn>{};

  /// (channel << 8) | note to the button (first one wins, like ShowXpress).
  final _byNote = <int, _Btn>{};

  /// (channel << 8) | cc to speed fader index.
  final _faderCc = <int, int>{};

  /// Fader positions 0..1.
  final fv = List<double>.filled(16, 0);
  final _isSpeed = List<bool>.filled(16, false);

  /// Port of `ClearBoard`. New in SX Studio: a dimmer master keeps its level.
  void clearBoard() {
    _btns.clear();
    _byTitle.clear();
    _byNote.clear();
    _faderCc.clear();
    final keep = {
      for (final k in _fxRig.masters.keys)
        if (k >= 0 && k < fv.length) k: _moved.contains(k) ? fv[k] : 1.0,
    };
    for (var i = 0; i < fv.length; i++) {
      fv[i] = 0.5;
      _isSpeed[i] = false;
    }
    keep.forEach((k, v) => fv[k] = v);
  }

  /// Faders given a value since the player started. A dimmer master nobody
  /// moved yet stays at the top. New in SX Studio.
  final _moved = <int>{};

  /// Port of `AddButton`.
  void addButton(
    String sec,
    String? path,
    String title,
    int page,
    bool swap,
    int fader,
    String? key,
    int inCh,
    int note,
    int outCh,
    int outNote,
    int onV,
    int offV,
  ) {
    final b = _Btn(sec, path ?? '', title)
      ..page = page
      ..swap = swap
      ..fader = fader
      ..key = key ?? ''
      ..inCh = inCh
      ..note = note
      ..outNote = outNote
      ..onV = onV
      ..offV = offV
      ..outSt = outNote >= 0 ? 0x90 | ((math.max(1, outCh) - 1) & 15) : -1;
    _btns[sec] = b;
    if (title.isNotEmpty && !_byTitle.containsKey(title)) _byTitle[title] = b;
    if (note >= 0) _byNote.putIfAbsent((math.max(1, inCh) << 8) | note, () => b);
  }

  /// Port of `AddFader`.
  void addFader(int k, bool speed, int ch, int cc) {
    if (k < 0 || k >= fv.length) return;
    _isSpeed[k] = speed;
    if (cc >= 0) _faderCc[(math.max(1, ch) << 8) | cc] = k;
  }

  /// Takes one of the player's own buttons away (live.ini ones stay for the
  /// whole run). Port of `RemoveButton`.
  void removeButton(String sec) {
    final b = _btns.remove(sec);
    if (b == null) return;
    _plays.removeWhere((p) => p.slot == sec);
    if (b.title.isNotEmpty && identical(_byTitle[b.title], b)) _byTitle.remove(b.title);
  }

  /// Port of `SetFader`. NaN is ignored: the old player took it and that
  /// button's clock went wrong. Here it would stop the player.
  void setFader(int k, double v) {
    if (k >= 0 && k < fv.length && !v.isNaN) {
      fv[k] = v.clamp(0.0, 1.0);
      _moved.add(k);
    }
  }

  /// A speed fader's clock factor. GUESS: middle 1x, top 4x, bottom 1/4x.
  static double speed(double v) => math.pow(2, (v - 0.5) * 4).toDouble();

  int get buttons => _btns.length;

  /// Makes a button a BPM button (speed = auto_bpm). Port of `SetBeat`.
  void setBeat(String sec, bool flash, double beats) {
    final b = _btns[sec];
    if (b == null) return;
    b
      ..bpm = true
      ..flash = flash
      ..bps = beats > 0.01 && beats <= 64 ? beats : 1;
  }

  bool isOn(String sec) => _plays.any((p) => p.slot == sec);

  /// The scene or movement file of the button in [sec], '' when it has none.
  /// New: for the output comparison (`compare/output_compare.dart`).
  String pathOf(String sec) => _btns[sec]?.path ?? '';

  /// True when the button in [sec] steps on the beat (speed = auto_bpm).
  /// New: for the output comparison.
  bool isBeat(String sec) => _btns[sec]?.bpm ?? false;

  /// On, not toggle. Port of `SetOn`.
  void setOn(String sec, double now) {
    if (!isOn(sec)) press(sec, now);
  }

  /// The button called [title]. Port of `SecOf`.
  String secOf(String title) {
    final b = _byTitle[title.trim()];
    if (b == null) throw PlayerError('there is no button called ${title.trim()}');
    return b.sec;
  }

  // ---------------------------------------------------------------- the beat
  double _bpm = 120, _lastTick = 0, _extAt = -1e9, _lastB = 0;
  double _audioLevel = 0.0, _lastAudioAt = -1e9;
  int _beatN = 0;
  String _bpmSrc = 'manual';
  final _taps = <double>[];

  double get bpm => _bpm;
  String get bpmSrc => _bpmSrc;

  double _per() => 60000.0 / _bpm;

  /// The clock's own beats (not while VirtualDJ is sending them).
  void _clock(double now) {
    final per = _per();
    if (now - _extAt < 2 * per + 1000) return;
    if (now - _lastTick >= per) {
      final n = csFloor((now - _lastTick) / per);
      _beatN += n;
      _lastTick += n * per;
    }
  }

  double _beatAt(double now) {
    _clock(now);
    return _beatN + math.min(0.999, math.max(0.0, (now - _lastTick) / _per()));
  }

  double beat(double now) => _beatAt(now);

  /// A beat is now: to the nearest whole beat.
  void _tickAt(double now) {
    final b = _beatAt(now), fl = b.floorToDouble();
    _beatN = fl.toInt() + (b - fl >= 0.5 ? 1 : 0);
    _lastTick = now;
  }

  /// Port of `SetBpm`. Written so NaN is refused too (the old check let it through).
  void setBpm(double v, double now, String src) {
    if (!(v >= 40 && v <= 250)) return;
    final b = _beatAt(now);
    _bpm = csRound(v, 2);
    _beatN = csFloor(b);
    _lastTick = now - (b - b.floorToDouble()) * _per();
    _bpmSrc = src;
    _taps.clear();
  }

  /// Port of `Tap`. The average of the last taps; one tap after a pause only
  /// moves the beat.
  void tap(double now) {
    if (_taps.isNotEmpty && now - _taps.last > 2000) _taps.clear();
    _tickAt(now);
    _extAt = -1e9;
    _bpmSrc = 'tap';
    _taps.add(now);
    if (_taps.length > 8) _taps.removeAt(0);
    if (_taps.length >= 2) {
      final v = 60000.0 * (_taps.length - 1) / (now - _taps[0]);
      if (v >= 40 && v <= 250) _bpm = csRound(v, 1);
    }
  }

  /// VirtualDJ (OS2L): a beat now, at [v] BPM. Port of `ExtBeat`.
  void extBeat(double now, double v) {
    _tickAt(now);
    if (v >= 40 && v <= 250) _bpm = csRound(v, 2);
    _extAt = now;
    _bpmSrc = 'VirtualDJ';
  }

  /// Now is beat 1: BPM chases start again from their first step.
  /// Port of `SyncBeat`.
  void syncBeat(double now) {
    final b = _beatAt(now);
    final n = csRound0(b).toInt();
    _beatN = ((n + 3) ~/ 4) * 4;
    _lastTick = now;
    // Explicit Sync re-locks scene and effect beat accumulators to the real beat.
    final synced = _beatAt(now);
    _lastRawBeat = synced;
    _sceneBeat = synced;
    _fxBeat = synced;
    _hasBeatAccum = true;
    for (final p in _plays) {
      if (!p.bp) continue;
      p
        ..eb = 0
        ..el = 0;
      final sc = p.sc!;
      for (var k = 0; k < sc.chans.length; k++) {
        p.from[k] = _outF[sc.chans[k]];
      }
    }
  }

  /// GUESS: on a BPM button the speed fader picks /4 /2 x1 x2 x4.
  static double beatMul(double v) => math.pow(2, csRound0((v - 0.5) * 4)).toDouble();

  /// One frame of a BPM scene. Port of `BeatScene`.
  void _beatScene(_Play p, double b, Uint8List f) {
    final s = p.sc!;
    final ns = s.len.length;
    final eb = p.bps / (p.fader >= 0 ? beatMul(fv[p.fader]) : 1); // beats per step
    final x = b / eb;
    var g = csFloor(x);
    if (p.eb == 0) {
      p
        ..g0 = g
        ..lastG = g
        ..x0 = x
        ..eb = eb;
    } else if (eb != p.eb) {
      // fader moved: keep the step
      final s0 = p.lastG - p.g0;
      p
        ..eb = eb
        ..g0 = g - s0
        ..lastG = g
        ..x0 = g.toDouble();
    }
    if (g < p.lastG) g = p.lastG; // a tap / VirtualDJ beat can pull the clock back a little: never step backwards
    final fresh = g > p.lastG;
    p.lastG = g;
    int i;
    double fr;
    Uint8List prev;
    if (p.fl) {
      // flash mode: every beat the scene runs once from step 1 at its own step lengths, then holds its last step
      if (fresh) {
        p.el = 0;
        for (var k = 0; k < s.chans.length; k++) {
          p.from[k] = _outF[s.chans[k]];
        }
      }
      final pos = p.el;
      var at = 0.0;
      i = 0;
      while (i < ns - 1 && pos >= at + s.len[i]) {
        at += s.len[i];
        i++;
      }
      fr = math.min(1.0, (pos - at) / s.len[i]);
      prev = i > 0 ? s.val[i - 1] : p.from;
    } else {
      // step mode: one step per beat-step, fades over the whole step
      final si = g - p.g0;
      i = si.remainder(ns);
      final x0 = p.x0 - p.x0.floorToDouble();
      fr = si == 0 && csFloor(p.x0) == g ? (x - p.x0) / math.max(1e-6, 1 - x0) : x - g;
      fr = fr.clamp(0.0, 1.0);
      prev = si == 0 ? p.from : s.val[(i - 1 + ns) % ns];
    }
    p.step = i;
    _blend(s, i, prev, fr, f);
  }

  static void _blend(Scene s, int i, Uint8List prev, double fr, Uint8List f) {
    final v = s.val[i];
    final fd = s.fade[i];
    for (var k = 0; k < s.chans.length; k++) {
      f[s.chans[k]] = fd[k] ? csRound0(prev[k] + (v[k] - prev[k]) * fr).toInt() : v[k];
    }
  }

  // ---------------------------------------------------------------- pressing
  /// Toggles a button. On a swap page, pressing one releases the others on
  /// that page. Port of `Press`.
  void press(String sec, double now) {
    final b = _btns[sec];
    if (b == null) throw PlayerError('that button is not in the show');
    if (isOn(sec)) {
      off(sec);
      return;
    }
    if (b.path.isEmpty) throw PlayerError('${b.title}: its file is missing');
    try {
      _isMove(b.path) ? files.move(b.path) : files.scene(b.path);
    } on PlayerError catch (e) {
      throw PlayerError('${b.title}: ${e.message}');
    } on FileSystemException catch (e) {
      throw PlayerError('${b.title}: ${e.message}');
    }
    if (b.swap) {
      _plays.removeWhere((p) {
        final o = _btns[p.slot];
        return o != null && o.swap && o.page == b.page;
      });
    }
    on(sec, b.path, now);
  }

  /// A keyboard trigger. Port of `KeyPress`.
  void keyPress(String k, double now) {
    for (final b in _btns.values) {
      if (b.key.isNotEmpty && b.key.toLowerCase() == k.toLowerCase()) {
        press(b.sec, now);
        return;
      }
    }
  }

  final miniEffects = MiniEffects();
  List<String> _miniGroups = const [];
  bool _miniPainted = false;

  /// A MIDI message (status | d1 << 8 | d2 << 16). Port of `Midi`.
  void midi(int m, double now) {
    final st = m & 0xF0, ch = (m & 0x0F) + 1, d1 = (m >> 8) & 0x7F, d2 = (m >> 16) & 0x7F;
    if (miniEffects.handle(st, ch, d1, d2, _fx, _miniGroups)) return;
    if (st == 0x90 && d2 > 0) {
      final b = _byNote[(ch << 8) | d1];
      if (b != null) press(b.sec, now);
    } else if (st == 0xB0) {
      final k = _faderCc[(ch << 8) | d1];
      if (k != null) setFader(k, d2 / 127.0);
    }
  }

  /// (status << 8) | note to the value last sent to that pad.
  final _ledSent = <int, int>{};

  /// Pad lights: what each pad should show now. Sends only changes through
  /// [send] (a MIDI short message). Port of `SyncLeds`.
  void syncLeds(bool allOff, void Function(int msg)? send) {
    final mini = miniEffects.hardware && miniEffects.active && !allOff;
    if (_miniPainted != mini) {
      _miniPainted = mini;
      for (var pad = 0; pad < 64; pad++) {
        send?.call(MiniEffects.led | pad << 8);
      }
      _ledSent.clear();
    }
    if (mini) {
      for (var pad = 0; pad < 8; pad++) {
        final slot = miniEffects.slotAt(pad, _fx);
        final value = slot == null ? 0 : (slot.on ? 21 : (slot.id == miniEffects.selected ? 37 : 1));
        final note = MiniEffects.padStart + pad, key = (MiniEffects.led << 8) | note;
        if (_ledSent[key] == value) continue;
        _ledSent[key] = value;
        send?.call(MiniEffects.led | note << 8 | value << 16);
      }
      return;
    }
    final want = <int, int>{};
    final on = {for (final p in _plays) p.slot};
    for (final b in _btns.values) {
      if (b.outSt < 0) continue;
      final k = (b.outSt << 8) | b.outNote;
      final lit = !allOff && on.contains(b.sec);
      final cur = want[k];
      if (cur != null && cur == b.onV && !lit) continue; // a shared pad: lit wins
      want[k] = lit ? b.onV : b.offV;
    }
    for (final MapEntry(:key, :value) in want.entries) {
      if (_ledSent[key] == value) continue;
      _ledSent[key] = value;
      send?.call((key >> 8) | ((key & 0x7F) << 8) | ((value & 0x7F) << 16));
    }
  }

  // ---------------------------------------------------------------- playback
  /// Oldest press first: the last one wins.
  final _plays = <_Play>[];
  var _outF = Uint8List(dmxFrameSize);
  bool _blackout = false;
  double _lastNow = 0;
  String lastError = '';

  static bool _isMove(String path) => path.toLowerCase().endsWith('.gpj');

  /// Starts (or restarts) a scene or movement in [slot]. Port of `On`.
  void on(String slot, String path, double now) {
    if (_isMove(path)) {
      final mv = files.move(path);
      _plays.removeWhere((p) => p.slot == slot);
      _plays.add(
        _Play(slot, now)
          ..mv = mv
          ..fader = _faderOf(slot),
      );
      return;
    }
    final sc = files.scene(path);
    _plays.removeWhere((p) => p.slot == slot);
    final q = _Play(slot, now)
      ..sc = sc
      ..fader = _faderOf(slot)
      ..from = Uint8List(sc.chans.length);
    for (var k = 0; k < sc.chans.length; k++) {
      q.from[k] = _outF[sc.chans[k]];
    }
    final bb = _btns[slot];
    if (bb != null && bb.bpm) {
      q
        ..bp = true
        ..fl = bb.flash
        ..bps = bb.bps;
    }
    _plays.add(q);
  }

  int _faderOf(String slot) {
    final b = _btns[slot];
    return b != null && b.fader >= 0 && b.fader < fv.length && _isSpeed[b.fader] ? b.fader : -1;
  }

  void off(String slot) => _plays.removeWhere((p) => p.slot == slot);

  void allOff() {
    _plays.clear();
    _cue = null;
    _aimOverride = const {};
    presetLayers.clear();
    _dropEngine.release();
    _applyDrop(_lastNow);
  }

  void blackout(bool on) {
    _blackout = on;
    if (on) {
      _dropEngine.release();
      _applyDrop(_lastNow);
    }
  }

  /// The frame at [now]: every playing button, the last pressed winning.
  /// Port of `Frame`.
  ///
  /// Output pipeline order (top = highest priority, applied last):
  ///   1. Blackout (dimmer/shutter/RGBW only, _applyBlackout)
  ///   2. Park bad head (F1.1, gigSafety)
  ///   3. Photographer-safe lock (F1.3, gigSafety)
  ///   4. MC duck speech wash (F1.2, gigSafety)
  ///   5. Flash / Blinder hold-to-fire (F1.5, gigSafety)
  ///   6. Group dimmers (F1.5, gigSafety)
  ///   7. Existing pipeline: scenes/movements (scaled by Speed Master) ->
  ///      crossfade -> preset layers & drop -> effects (scaled by Speed Master
  ///      & Breakdown auto-hold, parked heads excluded) -> ShowXpress master
  ///      faders -> aim override
  Uint8List frame(double now) {
    _lastNow = now;
    _cueFollow(now);
    gigSafety.tick(now);
    if (!gigSafety.mcDuckOn && _dropEngine.tick(now / 1000)) _applyDrop(now);
    final f = Uint8List(dmxFrameSize);
    final b = _beatAt(now);
    _lastB = b;
    final speedMul = gigSafety.speedMaster;
    // Beat accumulators scale forward beat delta by Speed Master (and Breakdown
    // auto-hold for effects), while passing backward jumps (e.g. Sync / resync)
    // straight through so 1x stays locked to the real beat. Returning from 0.5x
    // or 2x back to 1x keeps smooth continuous phase without a sudden jump, and
    // an explicit Sync re-locks cleanly to the real beat.
    if (!_hasBeatAccum) {
      _sceneBeat = b;
      _fxBeat = b;
      _lastRawBeat = b;
      _hasBeatAccum = true;
    } else {
      final raw = b - _lastRawBeat;
      _lastRawBeat = b;
      final db = math.max(0.0, raw);
      final jump = math.min(0.0, raw);
      _sceneBeat += db * speedMul + jump;
      if (speedMul == 1.0 && (_sceneBeat - b).abs() < 1e-6) _sceneBeat = b;
      if (!gigSafety.mcDuckOn) {
        final fxMul = speedMul * gigSafety.breakdownFactor;
        _fxBeat += db * fxMul + jump;
        if (fxMul == 1.0 && (_fxBeat - b).abs() < 1e-6) _fxBeat = b;
      }
    }
    final sceneBeat = _sceneBeat;
    final fxBeat = _fxBeat;
    for (final p in _plays) {
      p.el += math.max(0.0, now - p.last) * (p.fader >= 0 && !p.bp ? speed(fv[p.fader]) : 1) * speedMul;
      p.last = now;
      final mv = p.mv;
      if (mv != null) {
        p.step = evalMove(mv, p.el, f);
        continue;
      }
      if (p.bp) {
        _beatScene(p, sceneBeat, f);
        continue;
      }
      final s = p.sc!;
      final ns = s.len.length;
      final el = p.el;
      final pass = csFloor(el / s.total);
      var pos = el - pass * s.total.toDouble();
      var i = 0;
      var at = 0.0;
      while (i < ns - 1 && pos >= at + s.len[i]) {
        at += s.len[i];
        i++;
      }
      if (ns == 1 && pass > 0) {
        // one step: after its first pass it just holds
        i = 0;
        pos = s.len[0].toDouble();
        at = 0;
      }
      p.step = i;
      final prev = i > 0 ? s.val[i - 1] : (pass == 0 ? p.from : s.val[ns - 1]);
      final fr = math.min(1.0, (pos - at) / s.len[i]);
      _blend(s, i, prev, fr, f);
    }
    _crossfade(f, now);
    _outF = f;
    final fx = _fx.any((s) => s.on);
    final dim = _fxRig.masters.keys.any((k) => _dimLevel(k) < 1);
    final safety = gigSafety.hasOutputLayer;
    if (!fx && !dim && !presetLayers.active && _aimOverride.isEmpty && !safety) {
      return _blackout ? _applyBlackout(f) : f;
    }
    // the effects and the dimmer go on a copy: the scenes' own frame is what a BPM scene fades from
    final o = Uint8List.fromList(f);
    presetLayers.apply(o, now);
    if (fx) {
      applyEffects(
        o,
        fxBeat,
        _fxRig,
        _fx,
        protectedColours: presetLayers.paletteChannels,
        parkedIds: gigSafety.parkedIds,
        audioLevel: (now - _lastAudioAt) <= 1500.0 ? _audioLevel : null,
      );
    }
    if (dim) applyMasters(o, _fxRig.masters, _dimLevel);
    for (final MapEntry(key: channel, :value) in _aimOverride.entries) {
      o[channel - 1] = value;
    }
    if (safety) gigSafety.applyOutputLayers(o, _fxRig, now);
    return _blackout ? _applyBlackout(o) : o;
  }

  /// Darkens [live] for Blackout without swinging heads to pan/tilt 0 or
  /// resetting wheels: heads with a dimmer or shutter keep their non-intensity
  /// channels and zero dim/udim/shutter/strobe; dimmerless colour heads zero
  /// their colour and strobe channels; heads with none of those and unpatched
  /// channels stay at 0 so Blackout always means dark.
  Uint8List _applyBlackout(Uint8List live) {
    final out = Uint8List(dmxFrameSize);
    if (_fxRig.heads.isEmpty) return out;
    void keep(int c) {
      if (c >= 0 && c < out.length) out[c] = live[c];
    }

    void zero(int c) {
      if (c >= 0 && c < out.length) out[c] = 0;
    }

    void setChannel(int c, int value) {
      if (c >= 0 && c < out.length) out[c] = value.clamp(0, 255);
    }

    bool hasDimOrShutter(FxHead h) => h.dim >= 0 || h.shutter >= 0;
    bool hasColour(FxHead h) => h.red.isNotEmpty || h.green.isNotEmpty || h.blue.isNotEmpty || h.white.isNotEmpty || h.amber.isNotEmpty || h.uv.isNotEmpty;

    for (final head in _fxRig.heads) {
      final byIntensity = hasDimOrShutter(head);
      if (!byIntensity && !hasColour(head)) continue;
      if (head.firstChannel >= 0 && head.channelCount > 0) {
        final start = head.firstChannel.clamp(0, out.length);
        final end = (head.firstChannel + head.channelCount).clamp(start, out.length);
        out.setRange(start, end, live, start);
      }
      keep(head.pan);
      keep(head.upan);
      keep(head.tilt);
      keep(head.utilt);
      keep(head.zoom);
      keep(head.focus);
      keep(head.prism);
      keep(head.colourWheel);
      if (byIntensity) {
        for (final c in head.red) {
          keep(c);
        }
        for (final c in head.green) {
          keep(c);
        }
        for (final c in head.blue) {
          keep(c);
        }
        for (final c in head.white) {
          keep(c);
        }
        for (final c in head.amber) {
          keep(c);
        }
        for (final c in head.uv) {
          keep(c);
        }
      }
    }

    for (final head in _fxRig.heads) {
      if (hasDimOrShutter(head)) {
        zero(head.dim);
        zero(head.udim);
        zero(head.strobe);
        if (head.shutter >= 0) setChannel(head.shutter, head.shutterClosed);
      } else if (hasColour(head)) {
        for (final c in head.red) {
          zero(c);
        }
        for (final c in head.green) {
          zero(c);
        }
        for (final c in head.blue) {
          zero(c);
        }
        for (final c in head.white) {
          zero(c);
        }
        for (final c in head.amber) {
          zero(c);
        }
        for (final c in head.uv) {
          zero(c);
        }
        zero(head.strobe);
      } else {
        if (head.firstChannel >= 0 && head.channelCount > 0) {
          final start = head.firstChannel.clamp(0, out.length);
          final end = (head.firstChannel + head.channelCount).clamp(start, out.length);
          out.fillRange(start, end, 0);
        }
        zero(head.pan);
        zero(head.upan);
        zero(head.tilt);
        zero(head.utilt);
        zero(head.zoom);
        zero(head.focus);
        zero(head.prism);
        zero(head.colourWheel);
        zero(head.strobe);
      }
    }
    return out;
  }

  Map<int, int> _aimOverride = const {};

  /// A dimmer master's level, 0 to 1. Full when the board says it's a speed
  /// fader after all.
  double _dimLevel(int k) => k >= 0 && k < fv.length && !_isSpeed[k] ? fv[k] : 1;

  // ---------------------------------------------------------------- effects & gig safety
  final gigSafety = GigSafetyLayer();
  bool _hasBeatAccum = false;
  double _lastRawBeat = 0, _sceneBeat = 0, _fxBeat = 0;
  final presetLayers = PlayerPresetLayers();
  final _dropEngine = DropEngine(const DropSettings());
  double _detectorBeatAt = -1e9, _lastDropBeat = -1e9;
  int _os2lPosition = 0;

  void _applyDrop(double now) => presetLayers.drop(_dropEngine.state, now);

  void _dropMusic(MusicEvent event, double now) {
    if (event.kind == MusicEventKind.beat) {
      _detectorBeatAt = now;
      gigSafety.onBeat(now);
    } else if (event.kind == MusicEventKind.section && event.section != null) {
      gigSafety.onMusicSection(event.section!.label);
    }
    _feedDrop(event, now);
  }

  void _feedDrop(MusicEvent event, double now) {
    if (_blackout || gigSafety.mcDuckOn || !_dropEngine.settings.on) return;
    if (event.kind == MusicEventKind.beat) {
      // A detector starting while VirtualDJ is connected can race the last fallback beat.
      if (now - _lastDropBeat < 120) return;
      _lastDropBeat = now;
    }
    if (_dropEngine.event(event, now / 1000)) _applyDrop(now);
  }

  var _fxRig = const FxRig();
  var _fx = const <FxSlot>[];
  var _xf16Pairs = const <(int, int)>[];
  final _xf16Mask = Uint8List(dmxFrameSize);

  void _rebuild16BitPairs() {
    _xf16Mask.fillRange(0, _xf16Mask.length, 0);
    final pairs = <(int, int)>[];
    void addPair(int coarse, int fine) {
      if (coarse < 0 || fine < 0 || coarse >= dmxFrameSize || fine >= dmxFrameSize || coarse == fine) return;
      if (_xf16Mask[coarse] != 0 || _xf16Mask[fine] != 0) return;
      _xf16Mask[coarse] = 1;
      _xf16Mask[fine] = 1;
      pairs.add((coarse, fine));
    }

    for (final h in _fxRig.heads) {
      addPair(h.pan, h.upan);
      addPair(h.tilt, h.utilt);
      addPair(h.dim, h.udim);
    }
    _xf16Pairs = List.unmodifiable(pairs);
  }

  /// The effect slots now. New in SX Studio.
  List<FxSlot> get effects => _fx;

  // ---------------------------------------------------------------- cue lists
  var _cueLists = <String, CueList>{};
  _CueRun? _cue;
  _Xfade? _xf;

  /// The cue list playing and its cue, or null. New in SX Studio.
  ({String list, int n})? get cue {
    final c = _cue;
    return c == null ? null : (list: c.list, n: c.n);
  }

  /// GO: the next cue of [list], or cue [n]. After the last cue it stays
  /// there, or goes back to the first when the list loops. New in SX Studio.
  void cueGo(String list, int? n, double now) {
    final l = _cueLists[list];
    if (l == null) throw PlayerError('that cue list is gone');
    if (l.cues.isEmpty) throw PlayerError('${l.name}: it has no cues');
    final c = _cue;
    int to;
    if (n != null) {
      if (n < 0 || n >= l.cues.length) throw PlayerError('${l.name}: there is no cue ${n + 1}');
      to = n;
    } else if (c != null && c.list == list) {
      to = c.n + 1;
      if (to >= l.cues.length) {
        if (!l.loop) return;
        to = 0;
      }
    } else {
      to = 0;
    }
    _cueTo(l, to, now);
  }

  /// Back one cue, with that cue's fade. Nothing at the first cue.
  void cueBack(String list, double now) {
    final c = _cue, l = _cueLists[list];
    if (c == null || l == null || c.list != list || c.n == 0) return;
    _cueTo(l, c.n - 1, now);
    // as on a lighting desk, Back holds there: its wait doesn't send the list on again
    _cue?.waited = true;
  }

  /// Stops the list: the buttons it turned on fade out over its cue's fade.
  void cueRelease(double now) {
    final c = _cue;
    if (c == null) return;
    final cue = _cueLists[c.list]?.cues.elementAtOrNull(c.n);
    _startFade(cue?.fade ?? 0, now);
    presetLayers.cue(const [], now, cue?.fade ?? 0);
    _plays.removeWhere((p) => c.owned.contains(p.slot));
    _cue = null;
  }

  void _cueTo(CueList l, int i, double now) {
    final cue = l.cues[i];
    final was = _cue;
    final secs = <String>{};
    final errs = <String>[];
    for (final t in cue.looks) {
      final b = _byTitle[t.trim()];
      if (b == null) {
        errs.add('there is no button called ${t.trim()}');
      } else {
        secs.add(b.sec);
      }
    }
    _startFade(cue.fade, now);
    if (cue.only) {
      _plays.removeWhere((p) => !secs.contains(p.slot));
    } else if (was != null) {
      _plays.removeWhere((p) => was.owned.contains(p.slot) && !secs.contains(p.slot));
    }
    for (final s in secs) {
      try {
        setOn(s, now);
      } on PlayerError catch (e) {
        errs.add(e.message);
      }
    }
    _cue = _CueRun(l.id, i, now, secs);
    presetLayers.cue(cue.presets, now, cue.fade);
    _snapJumps(secs);
    final name = cue.name.isEmpty ? 'Cue ${i + 1}' : cue.name;
    if (errs.isNotEmpty) lastError = '$name: ${errs.join(', ')}';
  }

  /// A channel the new scenes in [secs] jump on (no fade ticked) jumps in
  /// the crossfade too: a colour or gobo wheel never rolls through its slots.
  void _snapJumps(Set<String> secs) {
    final xf = _xf;
    if (xf == null) return;
    for (final p in _plays) {
      final sc = p.sc;
      if (sc == null || !secs.contains(p.slot)) continue;
      for (var k = 0; k < sc.chans.length; k++) {
        if (!sc.fade[0][k]) xf.snap[sc.chans[k]] = true;
      }
    }
  }

  /// A hotkey: the buttons called [titles] on together, or all off when they
  /// all are on already. New in SX Studio.
  void stack(List<String> titles, double fade, bool only, double now, {bool? turnOff}) {
    final secs = <String>{};
    final errs = <String>[];
    for (final t in titles) {
      final b = _byTitle[t.trim()];
      if (b == null) {
        errs.add('there is no button called ${t.trim()}');
      } else {
        secs.add(b.sec);
      }
    }
    if (secs.isNotEmpty) {
      _startFade(fade, now);
      if (turnOff ?? secs.every(isOn)) {
        _plays.removeWhere((p) => secs.contains(p.slot));
      } else {
        if (only) _plays.removeWhere((p) => !secs.contains(p.slot));
        for (final s in secs) {
          try {
            setOn(s, now);
          } on PlayerError catch (e) {
            errs.add(e.message);
          }
        }
        _snapJumps(secs);
      }
    }
    if (errs.isNotEmpty) lastError = errs.join(', ');
  }

  /// The next cue by itself once this one's wait is over.
  void _cueFollow(double now) {
    final c = _cue;
    if (c == null || c.waited) return;
    final l = _cueLists[c.list];
    final cue = l?.cues.elementAtOrNull(c.n);
    if (l == null || cue == null || cue.wait <= 0 || now - c.at < cue.wait * 1000) return;
    c.waited = true;
    if (c.n + 1 >= l.cues.length && !l.loop) return;
    try {
      _cueTo(l, (c.n + 1) % l.cues.length, now);
    } on PlayerError catch (e) {
      lastError = e.message;
    }
  }

  void _startFade(double secs, double now) {
    _xf = secs > 0 ? _Xfade(Uint8List.fromList(_outF), now, secs * 1000) : null;
  }

  /// Mixes the look before a cue into [f] while the cue fades in, keeping
  /// 16-bit pan/tilt/dimmer coarse+fine pairs interpolated as one 16-bit value.
  void _crossfade(Uint8List f, double now) {
    final xf = _xf;
    if (xf == null) return;
    final t = (now - xf.at) / xf.ms;
    if (!(t < 1)) {
      _xf = null;
      return;
    }
    final m = math.max(0.0, t);
    if (_xf16Pairs.isEmpty) {
      for (var k = 0; k < f.length; k++) {
        if (!xf.snap[k]) f[k] = (xf.from[k] + (f[k] - xf.from[k]) * m).round();
      }
      return;
    }
    for (var k = 0; k < f.length; k++) {
      if (_xf16Mask[k] == 0 && !xf.snap[k]) f[k] = (xf.from[k] + (f[k] - xf.from[k]) * m).round();
    }
    for (final (coarse, fine) in _xf16Pairs) {
      if (xf.snap[coarse] || xf.snap[fine]) {
        if (!xf.snap[coarse]) f[coarse] = (xf.from[coarse] + (f[coarse] - xf.from[coarse]) * m).round();
        if (!xf.snap[fine]) f[fine] = (xf.from[fine] + (f[fine] - xf.from[fine]) * m).round();
        continue;
      }
      final a = (xf.from[coarse] << 8) | xf.from[fine];
      final b = (f[coarse] << 8) | f[fine];
      final v = (a + (b - a) * m).round().clamp(0, 65535);
      f[coarse] = (v >> 8) & 0xFF;
      f[fine] = v & 0xFF;
    }
  }

  /// The status's `cue` key: list, cue, how far its fade is and the seconds
  /// to the next cue by itself (-1: waits for GO). Left out when no list plays.
  Map<String, Object?>? _cueStatus() {
    final c = _cue;
    if (c == null) return null;
    final cue = _cueLists[c.list]?.cues.elementAtOrNull(c.n);
    final xf = _xf;
    final t = _lastNow;
    return {
      'list': c.list,
      'n': c.n,
      'fade': xf == null ? 1 : csFixed(((t - xf.at) / xf.ms).clamp(0.0, 1.0), 3),
      'next': cue == null || cue.wait <= 0 || c.waited ? -1 : csFixed(math.max(0.0, cue.wait - (t - c.at) / 1000), 1),
    };
  }

  // ---------------------------------------------------------------- gig safety
  final _warns = <String>[];

  void warn(String w) {
    if (_warns.length < 40) _warns.add(w);
  }

  /// Loads every button's file once: problems become warnings, and the first
  /// press of each is instant. Returns the number of problems. Port of `CheckShow`.
  int checkShow() {
    final seen = <String>{};
    var n = 0;
    for (final b in _btns.values.toList()) {
      if (b.path.isEmpty) {
        warn('${b.title}: its file is missing');
        n++;
        continue;
      }
      if (!seen.add(b.path.toLowerCase())) continue;
      try {
        final u = _isMove(b.path) ? files.move(b.path).unpatched : files.scene(b.path).unpatched;
        if (u > 0) {
          warn("${b.title}: $u light(s) in it are not in the show's fixture list");
          n++;
        }
      } on PlayerError catch (e) {
        warn('${b.title}: ${e.message}');
        n++;
      } on FileSystemException catch (e) {
        warn('${b.title}: ${e.message}');
        n++;
      }
    }
    return n;
  }

  // ---------------------------------------------------------------- what the host fills in for the status
  String midiName = '';
  String os2lPeer = '', os2lErr = '';

  /// The OS2L port while listening, else 0.
  int os2lPort = 0;
  int os2lBeats = 0;
  bool lost = false;

  /// No DMX interface yet: the show plays to the 3D View only.
  bool noDmx = false;
  int reconnects = 0;

  /// What the player is doing, key for key the old status file. Port of `Status`.
  Map<String, Object?> status() => {
    'ok': true,
    'bo': _blackout,
    'on': [
      for (final q in _plays)
        {
          'slot': q.slot,
          'step': q.step + 1,
          'of': q.mv != null ? math.max(1, q.mv!.points) : q.sc!.len.length,
          if (q.mv != null) 'mv': true,
          if (q.bp) 'bpm': true,
        },
    ],
    'err': lastError,
    'fd': [for (final v in fv) csFixed(v, 3)],
    'midi': midiName,
    if (miniEffects.enabled) ...{
      'miniEffectsActive': miniEffects.active,
      'miniEffectSelected': miniEffects.selected,
      'miniEffectsWaiting': miniEffects.waiting,
    },
    'led': {for (final MapEntry(:key, :value) in _ledSent.entries) '${key & 0x7F}': value},
    'bpm': csFixed(_bpm, 2),
    'beat': csFixed(_lastB, 3),
    'src': _bpmSrc,
    'os2l': os2lPeer,
    'os2lPort': os2lPort,
    'os2lErr': os2lErr,
    'os2lBeats': os2lBeats,
    'iface': noDmx
        ? 'none'
        : lost
        ? 'lost'
        : 'ok',
    'reconn': reconnects,
    'warn': [..._warns],
    'cue': ?_cueStatus(),
    if (_dropEngine.settings.on) 'drop': _dropEngine.state.toJson(),
    if (presetLayers.hotkeysOn.isNotEmpty) 'presetKeysOn': presetLayers.hotkeysOn,
    if (presetLayers.playing.isNotEmpty) 'playingPresets': presetLayers.playing.map((ref) => ref.toJson()).toList(),
    if (!gigSafety.idle) 'safety': gigSafety.statusJson(),
  };

  // ---------------------------------------------------------------- commands
  /// Applies one command at [now]. A refusal goes into [lastError], like the
  /// old player did with a bad stdin line. Port of `Apply`.
  void apply(PlayerCommand c, double now) {
    try {
      switch (c) {
        case PlayOn(:final slot, :final path):
          lastError = '';
          try {
            on(slot, path, now);
          } on PlayerError catch (e) {
            throw PlayerError('${p.basenameWithoutExtension(path)}: ${e.message}');
          }
        case PlayOff(:final slot):
          off(slot);
        case AllOffCommand():
          allOff();
        case BlackoutCommand(:final on):
          blackout(on);
        case AimOverrideCommand(:final channels):
          _aimOverride = Map.unmodifiable(channels);
        case PressCommand(:final sec):
          lastError = '';
          press(sec, now);
        case KeyCommand(:final key):
          lastError = '';
          keyPress(key, now);
        case FaderCommand(:final k, :final v):
          setFader(k, v);
        case MidiCommand(:final msg):
          midi(msg, now);
        case BpmCommand(:final bpm):
          setBpm(bpm, now, 'manual');
        case TapCommand():
          tap(now);
          gigSafety.onBeat(now);
        case SyncCommand():
          syncBeat(now);
        case SetOnCommand(:final sec):
          lastError = '';
          setOn(sec, now);
        case SetOffCommand(:final sec):
          off(sec);
        case TitleOnCommand(:final title):
          lastError = '';
          setOn(secOf(title), now);
        case TitleOffCommand(:final title):
          off(secOf(title));
        case AddButtonCommand(:final b):
          if (!b.sec.startsWith('x')) return;
          final was = isOn(b.sec);
          final o = _btns[b.sec];
          if (o != null && identical(_byTitle[o.title], o)) _byTitle.remove(o.title);
          addButton(b.sec, b.path, b.title, b.group, b.swap, b.fader, '', 1, -1, 1, -1, 0, 0);
          if (b.bpm) setBeat(b.sec, b.flash, b.beats);
          if (was && b.path.isNotEmpty) on(b.sec, b.path, now); // edited while playing: carries on with the new settings
        case RemoveButtonCommand(:final sec):
          if (sec.startsWith('x')) removeButton(sec);
        case PresetCatalogCommand(:final catalog):
          presetLayers.catalog(catalog, now);
        case PresetLayerCommand(:final refs, :final fade):
          presetLayers.cue(refs, now, fade);
        case PresetPreviewCommand(:final preset, :final leaseMs):
          presetLayers.preview(preset, now, leaseMs: leaseMs);
        case DropSettingsCommand(:final settings):
          _dropEngine.settings = settings;
          _applyDrop(now);
        case DropMusicCommand(:final event):
          _dropMusic(event, now);
        case DropArmCommand(:final on):
          if (!_blackout && _dropEngine.arm(on ?? !_dropEngine.state.armed)) _applyDrop(now);
        case DropFireCommand():
          if (!_blackout) {
            _dropEngine.tempo(_bpm);
            if (_dropEngine.fire(now / 1000)) _applyDrop(now);
          }
        case DropLayerCommand(:final state):
          presetLayers.drop(state, now);
        case MiniEffectsCommand(:final enabled, :final ids, :final active, :final groups):
          miniEffects.configure(enabled, ids, active);
          _miniGroups = groups;
        case EffectsCommand(:final slots, :final rig):
          miniEffects.syncSlots();
          _fx = List.unmodifiable(slots);
          if (rig != null) {
            _fxRig = rig;
            _rebuild16BitPairs();
            // a dimmer master starts at the top, not in the middle like a speed fader
            for (final k in rig.masters.keys) {
              if (k >= 0 && k < fv.length && !_moved.contains(k)) fv[k] = 1;
            }
          }
        case CuesCommand(:final lists, :final keys):
          presetLayers.syncHotkeys(keys, now);
          _cueLists = {for (final l in lists) l.id: l};
          final c = _cue;
          if (c != null) {
            final active = _cueLists[c.list]?.cues.elementAtOrNull(c.n);
            if (active == null) _cue = null;
            presetLayers.cue(active?.presets ?? const [], now, 0);
          }
        case CueGoCommand(:final list, :final n):
          lastError = '';
          cueGo(list, n, now);
        case CueBackCommand(:final list):
          lastError = '';
          cueBack(list, now);
        case CueReleaseCommand():
          cueRelease(now);
        case StackCommand(:final titles, :final fade, :final only, :final key, :final presets, :final on):
          lastError = '';
          final turnOff = presets.isEmpty ? null : presetLayers.hotkey(key, presets, now, fade, on: on);
          stack(titles, fade, only, now, turnOff: on == null ? turnOff : !on);
        case ShowFileCommand(:final show):
          files.source = SxShowSource(show, show.root);
        case GigSafetyCommand(
          :final settings,
          :final mcDuck,
          :final photoLock,
          :final flashMode,
          :final speedMaster,
          :final groupDimmers,
          :final mcDuckPositionChannels,
        ):
          gigSafety.configure(
            settings: settings,
            mcDuck: mcDuck,
            photoLock: photoLock,
            flashMode: flashMode,
            speedMaster: speedMaster,
            groupDimmers: groupDimmers,
            mcDuckPositionChannels: mcDuckPositionChannels,
            now: now,
          );
        case AudioLevelCommand(:final levelDb):
          gigSafety.onAudioLevel(levelDb, now);
          final norm = ((levelDb + 55.0) / 47.0).clamp(0.0, 1.0);
          final alpha = norm > _audioLevel ? 0.65 : 0.25;
          _audioLevel = _audioLevel + (norm - _audioLevel) * alpha;
          _lastAudioAt = now;
      }
    } on Exception catch (e) {
      lastError = errorText(e);
    }
  }

  /// One OS2L message from VirtualDJ: a beat, or a button by title.
  /// Port of `Os2lMsg`.
  void os2lMessage(String j, double now) {
    final evt = jsonStr(j, 'evt');
    if (evt == 'beat') {
      final bs = jsonStr(j, 'bpm');
      final bpm = (bs == null ? null : csDouble(bs)) ?? 0.0;
      extBeat(now, bpm);
      os2lBeats++;
      gigSafety.onBeat(now);
      // The detector's direct event has its own bar. Suppress its OS2L echo.
      if (jsonStr(j, 'origin') != 'sx-audio') {
        final pos = int.tryParse(jsonStr(j, 'pos') ?? '') ?? _os2lPosition;
        _os2lPosition = pos + 1;
        if (now - _detectorBeatAt > 2 * _per()) {
          _feedDrop(MusicEvent(now / 1000, MusicEventKind.beat, value: bpm, bar: pos % 4 + 1), now);
        }
      }
    } else if (evt == 'btn') {
      final name = jsonStr(j, 'name'), state = jsonStr(j, 'state');
      if (name == null || name.isEmpty) return;
      final b = _byTitle[name.trim()];
      if (b == null) return;
      if (state == 'off') {
        off(b.sec);
      } else {
        setOn(b.sec, now);
      }
    }
  }
}

/// A `"key":"value"` string from a small JSON object, read the forgiving way
/// the old player did. A bare value (a number) comes back as its text.
/// Port of `JStr`.
String? jsonStr(String j, String key) {
  var i = j.indexOf('"$key"');
  if (i < 0) return null;
  i = j.indexOf(':', i + key.length + 2);
  if (i < 0) return null;
  i++;
  while (i < j.length && _isWhite(j.codeUnitAt(i))) {
    i++;
  }
  if (i >= j.length) return null;
  if (j[i] != '"') {
    var e = i;
    while (e < j.length && j[e] != ',' && j[e] != '}') {
      e++;
    }
    return j.substring(i, e).trim();
  }
  final b = StringBuffer();
  for (i++; i < j.length && j[i] != '"'; i++) {
    if (j[i] == r'\' && i + 1 < j.length) {
      i++;
      final e = j[i];
      if (e == 'u' && i + 4 < j.length) {
        b.writeCharCode(int.parse(j.substring(i + 1, i + 5), radix: 16));
        i += 4;
      } else {
        b.write(e == 'n' ? '\n' : (e == 't' ? '\t' : e));
      }
    } else {
      b.write(j[i]);
    }
  }
  return b.toString();
}

/// The message of an exception, the way the old player put it in its status.
String errorText(Exception e) => switch (e) {
  PlayerError(:final message) => message,
  FileSystemException(:final message, :final path) => path == null ? message : "$message: '$path'",
  FormatException(:final message) => message,
  _ => '$e',
};

bool _isWhite(int c) => c == 0x20 || (c >= 0x09 && c <= 0x0D) || c == 0xA0 || c == 0x85;
