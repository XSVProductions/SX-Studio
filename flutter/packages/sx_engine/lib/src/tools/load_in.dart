import 'dart:async';

import 'package:sx_api/sx_api.dart';

import '../player/effects.dart';
import '../show/movers.dart';
import '../show/show_env.dart';
import 'effects.dart';
import 'looks.dart';

// LOAD-IN WALK: Rig Test lights each head in turn, white with the shutter
// open, and every other head dark, so the crew can see which head answers to
// which address. Moving heads pan slowly one way, then tilt, so a reversed
// head shows. OK and Dead mark it and light the next; Flip Pan and Flip Tilt
// switch the axis live, to save later through Tonight's Rig (preview and
// queue). Nothing here writes the show. New in SX Studio.

/// Sends the walk's channels (1-based channel to value) to SX Player. An
/// empty map lets go. False when the player did not take them.
typedef LoadInOutput = Future<bool> Function(Map<int, int> channels);

class LoadInWalk {
  LoadInWalk({required this.show, required this.output, this.settingsFolder, double Function()? clock}) : _clock = clock ?? _seconds;

  final ShowEnv Function() show;

  /// Null when SX Player is not running.
  final LoadInOutput? Function() output;
  final String Function()? settingsFolder;
  final double Function() _clock;

  /// One pan sweep, one tilt, and back.
  static const sweepSeconds = 6.0;
  static const _tick = Duration(milliseconds: 100);

  var _heads = <LoadInHead>[];
  var _rig = <FxHead>[];
  var _showFlips = <String, Flip>{};
  var _at = -1;
  var _on = false;
  var _error = '';
  var _sending = false;
  var _since = 0.0;
  Timer? _timer;

  LoadInInfo info() => LoadInInfo(on: _on, at: _at, heads: List.unmodifiable(_heads), error: _error);

  /// Reads the heads again and lights the first one.
  Future<LoadInInfo> start() async {
    if (output() == null) throw ToolError('Start SX Player first. The walk lights the heads through it.');
    final env = show();
    if (env.sxRunning()) throw ToolError('Close ShowXpress first. The walk lights the heads through SX Player.');
    final (rig, _) = effectsRig(env, settingsFolder: settingsFolder?.call());
    if (rig.heads.isEmpty) throw ToolError('The show has no heads to walk.');
    final looks = {for (final h in looksRig(env).heads) h.id: h};
    Set<String> movers;
    try {
      movers = {for (final m in showMovers(env)) m.id};
    } on ToolError {
      movers = const {};
    }
    try {
      _showFlips = Map.of(FlipState.read(env).heads);
    } on ToolError {
      _showFlips = {};
    }
    _rig = rig.heads;
    _heads = [
      for (final h in rig.heads)
        LoadInHead(
          id: h.id,
          name: looks[h.id]?.name ?? 'Head ${h.id}',
          address: looks[h.id]?.addr ?? (h.firstChannel >= 0 ? h.firstChannel + 1 : 0),
          moves: h.moves,
          canFlip: movers.contains(h.id),
        ),
    ];
    _on = true;
    _error = '';
    await _go(0);
    return info();
  }

  /// Marks the lit head and lights the next. After the last head the walk ends.
  Future<LoadInInfo> mark(String mark) async {
    if (!loadInMarks.contains(mark)) throw ToolError('Mark a head OK or Dead.');
    final h = _lit();
    _heads[_at] = _copy(h, mark: mark);
    if (_at + 1 < _heads.length) {
      await _go(_at + 1);
    } else {
      await end();
    }
    return info();
  }

  /// Switches the lit head's pan or tilt, live.
  Future<LoadInInfo> flip(String axis) async {
    final h = _lit();
    if (!h.canFlip) throw ToolError('SX Studio can reverse 140SR and 251SR heads only. Use the menu on ${h.name}.');
    final f = switch (axis) {
      'pan' => (pan: !h.flip.pan, tilt: h.flip.tilt),
      'tilt' => (pan: h.flip.pan, tilt: !h.flip.tilt),
      _ => throw ToolError('Flip pan or tilt.'),
    };
    _heads[_at] = _copy(h, flip: f);
    await _send();
    return info();
  }

  /// Lights head [i] (from 0), going back or skipping ahead.
  Future<LoadInInfo> go(int i) async {
    if (_heads.isEmpty) throw ToolError('Start the walk first.');
    if (i < 0 || i >= _heads.length) throw ToolError('There is no head ${i + 1}.');
    _on = true;
    await _go(i);
    return info();
  }

  /// Lets go of the heads. The marks stay until the next start.
  Future<LoadInInfo> end() async {
    _timer?.cancel();
    _timer = null;
    if (_on) {
      _on = false;
      final out = output();
      if (out != null && !await out(const {})) _error = 'SX Player did not let go of the heads. Stop and start it.';
    }
    return info();
  }

  LoadInHead _lit() {
    if (!_on || _at < 0 || _at >= _heads.length) throw ToolError('Start the walk first.');
    return _heads[_at];
  }

  static LoadInHead _copy(LoadInHead h, {String? mark, Flip? flip}) =>
      LoadInHead(id: h.id, name: h.name, address: h.address, moves: h.moves, canFlip: h.canFlip, mark: mark ?? h.mark, flip: flip ?? h.flip);

  Future<void> _go(int i) async {
    _at = i;
    _since = _clock();
    _timer?.cancel();
    _timer = _rig[i].moves ? Timer.periodic(_tick, (_) => unawaited(_send())) : null;
    await _send();
  }

  Future<void> _send() async {
    if (_sending || !_on) return;
    final out = output();
    if (out == null) {
      _timer?.cancel();
      _timer = null;
      _on = false;
      _error = 'SX Player stopped, so the walk stopped.';
      return;
    }
    _sending = true;
    try {
      if (!await out(frame(_clock() - _since))) _error = 'SX Player did not take the walk. Check the output.';
    } finally {
      _sending = false;
    }
  }

  /// The channels for [t] seconds into the lit head: it white, the rest dark.
  Map<int, int> frame(double t) {
    final w = <int, int>{};
    void set(int ix, int v) {
      if (ix >= 0) w[ix + 1] = v.clamp(0, 255);
    }

    for (final (i, h) in _rig.indexed) {
      if (i == _at) continue;
      set(h.dim, 0);
      set(h.udim, 0);
      if (h.shutter >= 0) set(h.shutter, h.shutterClosed);
      for (final c in [...h.red, ...h.green, ...h.blue, ...h.white, ...h.amber, ...h.uv]) {
        set(c, 0);
      }
    }
    if (_at < 0 || _at >= _rig.length) return w;
    final h = _rig[_at];
    set(h.dim, 255);
    set(h.udim, 255);
    if (h.shutter >= 0) set(h.shutter, h.shutterOpen);
    set(h.strobe, 0);
    if (h.colourWheel >= 0) set(h.colourWheel, h.colourWheelOpen);
    for (final c in [...h.red, ...h.green, ...h.blue, ...h.white]) {
      set(c, 255);
    }
    for (final c in [...h.amber, ...h.uv]) {
      set(c, 0);
    }
    if (h.moves) {
      final (pan, tilt) = sweep(t);
      final show = _showFlips[h.id] ?? noFlip, walk = _heads[_at].flip;
      set(h.pan, show.pan != walk.pan ? 255 - pan : pan);
      set(h.tilt, show.tilt != walk.tilt ? 255 - tilt : tilt);
      set(h.upan, 0);
      set(h.utilt, 0);
    }
    return w;
  }

  /// Coarse pan and tilt [t] seconds into the sweep: pan one way, then tilt,
  /// then both back.
  static (int, int) sweep(double t) {
    final phase = (t % sweepSeconds) / sweepSeconds;
    double lerp(double a, double b, double k) => a + (b - a) * k;
    final (pan, tilt) = phase < .5
        ? (lerp(88, 168, phase / .5), 128.0)
        : phase < .75
        ? (168.0, lerp(128, 168, (phase - .5) / .25))
        : (lerp(168, 88, (phase - .75) / .25), lerp(168, 128, (phase - .75) / .25));
    return (pan.round(), tilt.round());
  }
}

double _seconds() => DateTime.now().microsecondsSinceEpoch / 1e6;
