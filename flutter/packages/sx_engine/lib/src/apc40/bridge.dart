import 'dart:io' show File, pid;

import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import '../ps_compat.dart';
import '../tools/apc40.dart';
import 'player_link.dart';

// APC40 BRIDGE: plays the user's pages of pads on ShowXpress. The APC40 is not
// in ShowXpress's MIDI settings at all. The bridge owns it and presses
// ShowXpress's buttons through its remote connection (TCP 7348, buttons by
// TITLE, the protocol `sx_remote.dart` uses).
//
// On the APC40 (as the owner verified on their unit):
//   - a sysex puts it in Ableton Live mode, so every button sends a note and
//     the computer drives the lights
//   - grid pads are notes 0 to 39 on channel 1, 0 bottom left, 39 top right
//   - Track Select 1 to 8 (note 51, channel = column) pick pages 1 to 8, and
//     the lit one is the page it is on
//   - a pad press toggles its button (PRESS turns it on, RELEASE off), and a
//     flash button is held while the pad is
//   - a pad shows its button's ShowXpress colour, bright while the button is
//     on, dim when off, dark with no button. A pad can have its own colours
//   - Scene Launch 1 is the connection light: green while ShowXpress is
//     connected, red when not
//   - faders (CC 7 on channels 1 to 8, master CC 14) move ShowXpress's
//     master faders: a speed fader's middle is normal speed (-100 to 100), a
//     dimmer fader goes 0 to 100
//
// New in SX Studio: while ShowXpress is closed and the SX Player plays, the
// same pads and faders play the player instead (see `player_link.dart`), and
// Scene Launch 1 is blue. The Track Select button after the last page is
// EFFECTS: the top row of pads turns the 8 effects on and off, the row under
// it picks the one the 8 knobs on the right edit (effect, heads, speed, size,
// spread), and the 8 knobs along the top set each effect's size. PLAY is the
// Cues tab's GO (lit while there are cues to play), Bank Select left is Back
// and STOP ALL CLIPS is Release.
//
// This file is the old loop's logic with no I/O of its own: MIDI goes through
// [Apc40Midi], ShowXpress through [Apc40Sx], and time through a clock and a
// pause, so tests step it by hand. `runner.dart` runs it on its own isolate.
//
// Port of the `Run` action of `apc40.ps1`.

/// The APC40's MIDI ports, as the old C# class `Apc40Io` opened them.
abstract interface class Apc40Midi {
  /// Opens the first input and the first output whose names contain [name].
  /// 0 when both are open, -1 when the APC40 is not plugged in, else the
  /// Windows error (4: another program has it). `Open`.
  int open(String name);

  /// True while the input is open. `IsOpen`.
  bool get isOpen;

  /// A short message: status, then two data bytes. `Send`.
  void send(int status, int d1, int d2);

  /// A system exclusive message. Waits until it has gone out (at most half a
  /// second). 0 when it went, else the Windows error. `SysEx`.
  int sysex(List<int> bytes);

  /// True while an input whose name contains [name] is plugged in.
  /// `FindIn(name) >= 0`.
  bool present(String name);

  /// The short messages that came in since the last call, oldest first.
  /// Each is `status | d1 << 8 | d2 << 16`. Draining `Q`.
  List<int> take();

  /// Closes both ports and drops what came in. `Close`.
  void close();
}

/// One connection to ShowXpress's remote.
abstract interface class Apc40SxLink {
  /// The text that came in since the last call, '' when none. Null once
  /// ShowXpress has closed the connection.
  String? read();

  /// Sends [text]. Throws when the connection is gone.
  void write(String text);

  void close();
}

/// How to reach ShowXpress's remote: the show's password and port, and the
/// type of each master fader (`speed` or `dimmer`, by 0-based number).
typedef Apc40Remote = ({String password, int port, Map<int, String> faderTypes});

/// ShowXpress, as the bridge needs it.
abstract interface class Apc40Sx {
  /// Is ShowXpress open. `Test-SxRunning`.
  bool get running;

  /// Reads the show's remote settings. `Get-RemoteSetup`.
  Apc40Remote setup();

  /// Connects to the remote on this computer. Null when nothing answered
  /// within 1.5 seconds.
  Future<Apc40SxLink?> connect(int port);
}

/// The part of the device names Windows gives the APC40 mk2.
const apc40DeviceName = 'APC40';

/// Ableton Live mode: every button sends a note and the computer drives the lights.
const apc40LiveMode = [0xF0, 0x47, 0x7F, 0x29, 0x60, 0x00, 0x04, 0x41, 0x08, 0x02, 0x01, 0xF7];

final _early = DateTime.utc(1), _never = DateTime.utc(9999);

/// Each effect's pad colour on the effects page (the APC40's palette; two
/// on is the dim shade of the same colour).
const _fxColors = {'pulse': 13, 'chase': 9, 'circle': 45, 'pan': 37, 'tilt': 49, 'eight': 53, 'rainbow': 21};

/// A ShowXpress button as the last list showed it.
class _Btn {
  _Btn(this.on, this.flash, this.color);

  bool on;
  final bool flash;
  final String color;
}

/// The open connection to ShowXpress.
class _SxConn {
  _SxConn(this.link, this.since);

  final Apc40SxLink link;
  final DateTime since;
  final buf = StringBuffer();
  var hello = false;
}

/// The bridge's state and its loop, one [step] at a time.
class Apc40Bridge {
  Apc40Bridge({
    required this.midi,
    required this.sx,
    required this.layoutFile,
    DateTime Function()? now,
    void Function(Duration)? pause,
    this.onStatus,
    this.onPlayer,
  }) : now = now ?? DateTime.now,
       pause = pause ?? ((_) {});

  /// The APC40, or null to run without one (the old `-NoMidi`, for tests:
  /// drive it with [command]).
  final Apc40Midi? midi;
  final Apc40Sx sx;
  final File layoutFile;
  final DateTime Function() now;

  /// Waits, blocking. The real bridge sleeps on its own isolate as the old
  /// loop did. Tests move their clock on.
  final void Function(Duration) pause;

  /// Gets the status every half second and when the bridge stops. The old
  /// `-StatusFile`.
  final void Function(Apc40Status status)? onStatus;

  /// Gets what was pressed or turned for the SX Player. New in SX Studio.
  final void Function(Apc40PlayerAction action)? onPlayer;

  /// What the SX Player is doing, as the engine last said. Null while it
  /// isn't playing. New in SX Studio.
  Apc40PlayerState? playerState;

  /// The effect the knobs on the right edit, 0 to 7.
  var _fxPick = 0;
  String _fxBankId = '';
  bool _shift = false;
  final _pickup = <int, EffectPickup>{};

  FxBank? get _fxBank {
    final banks = playerState?.banks ?? const <FxBank>[];
    return banks.where((bank) => bank.id == _fxBankId).firstOrNull ?? banks.firstOrNull;
  }

  /// When each knob was last turned: its ring isn't set back from the
  /// engine's answer until a moment after.
  final _knobAt = <int, DateTime>{};

  // ---- the state the old script kept
  var _running = true;
  var _apc = 'starting', _sxState = 'starting', _last = '', _error = '';
  Apc40Layout _lay = Apc40Layout();
  DateTime? _layoutT;
  var _page = 0;
  var _btns = psMap<_Btn>();
  var _faderTypes = <int, String>{};
  _SxConn? _sx;
  var _sxNextTry = _early, _listAt = _never, _pollAt = _early;
  var _apcNextTry = _early, _apcCheckAt = _early, _statusAt = _early;
  final _led = <String, int>{};
  var _held = <int, String>{};
  final _fadPend = <int, int>{}, _fadSent = <int, DateTime>{};
  final _commands = <String?>[];
  var _started = false;

  bool get _connected => _sx?.hello ?? false;

  /// The pads play the SX Player: ShowXpress is closed and the player plays.
  bool get _onPlayer => !sx.running && !_connected && playerState != null;

  /// The page is the effects page, after the user's own.
  bool get _onFx => _page == _lay.pages.length;

  /// The effects page's Track Select button (0-based), or -1 when all 8 are pages.
  int get _fxPage => _lay.pages.length < 8 ? _lay.pages.length : -1;

  /// The page the APC40 is on, 0-based.
  int get page => _page;

  /// The layout in use.
  Apc40Layout get layout => _lay;

  /// What the bridge is doing now. `Write-Status`'s record.
  Apc40Status get status => Apc40Status(
    running: _running,
    pid: pid,
    apc: _apc,
    sx: _sxState,
    page: _page + 1,
    pageName: _page < _lay.pages.length ? _lay.pages[_page].name : (_onFx ? (_fxBank?.name ?? 'EFFECTS') : ''),
    pages: _lay.pages.length,
    effectsBank: _onFx && _onPlayer ? (_fxBank?.id ?? '') : '',
    effectsWaiting: [
      if (_onFx && _onPlayer)
        for (final entry in _pickup.entries)
          if (entry.value.waiting) entry.key,
    ],
    last: _last,
    error: _error,
    at: netRoundTrip(now()),
  );

  void _writeStatus() => onStatus?.call(status);

  /// A line from SX Studio, the old stdin: `q`, `reload`, and for tests
  /// `pad <n> [up]`, `sel <1..8>`, `fader <1..9> <0..127>`. Null means SX
  /// Studio is gone, as a closed stdin did. Acted on at the next [step].
  void command(String? line) => _commands.add(line);

  // ---------------------------------------------------------------- layout

  /// Port of `Read-Layout` (from the layout file).
  void _readLayout() {
    _layoutT = layoutFile.existsSync() ? layoutFile.lastModifiedSync() : null;
    final fx = _onFx;
    _lay = readApc40Layout(layoutFile, onError: (e) => _error = e);
    // the effects page stays; a page of the user's that is gone goes back to page 1
    if (fx ? _page != _fxPage : _page >= _lay.pages.length) _page = 0;
  }

  // ---------------------------------------------------------------- ShowXpress

  /// Port of `Send-Sx`. False when there is no connection or it broke.
  bool _send(String line) {
    final c = _sx;
    if (c == null) return false;
    try {
      c.link.write('$line\r\n');
      return true;
    } catch (_) {
      _closeSx('lost');
      return false;
    }
  }

  /// Port of `Close-Sx`.
  void _closeSx(String why) {
    try {
      _sx?.link.close();
    } catch (_) {}
    _sx = null;
    _sxNextTry = now().add(const Duration(seconds: 2));
    _sxState = why;
    for (final b in _btns.values) {
      b.on = false;
    }
  }

  /// Port of `Open-Sx`.
  Future<void> _openSx() async {
    _sxNextTry = now().add(const Duration(seconds: 3));
    if (!sx.running) {
      _sxState = 'closed';
      return;
    }
    final rs = sx.setup();
    _faderTypes = rs.faderTypes;
    if (rs.password.isEmpty) {
      _sxState = 'off';
      _error = "ShowXpress's remote control is off - turn it on in SX Studio's Auto Show tab.";
      return;
    }
    final link = await sx.connect(rs.port);
    if (link == null) {
      _sxState = 'starting';
      return;
    }
    _sx = _SxConn(link, now());
    _send('HELLO|SX Studio APC40|${rs.password}');
  }

  /// Port of `Read-SxLines`: the whole lines that came in.
  List<String> _readLines() {
    final c = _sx;
    if (c == null) return const [];
    String? got;
    try {
      got = c.link.read();
    } catch (_) {
      // a read that fails is a lost connection
    }
    if (got == null) {
      _closeSx('lost');
      return const [];
    }
    c.buf.write(got);
    final t = c.buf.toString(), k = t.lastIndexOf('\r\n');
    if (k < 0) return const [];
    c.buf
      ..clear()
      ..write(t.substring(k + 2));
    return [
      for (final l in t.substring(0, k).split('\r\n'))
        if (l.isNotEmpty) l,
    ];
  }

  /// Port of `Read-List`: the buttons in ShowXpress's `BUTTON_LIST` XML, the
  /// first of each title (ShowXpress presses that one). A list that can't
  /// be read changes nothing.
  void _readList(String xml) {
    final XmlDocument d;
    try {
      d = XmlDocument.parse(xml);
    } on XmlException {
      return;
    }
    // PowerShell's XML adapter makes an element with no attributes and only
    // text a plain string, which has no InnerText
    bool plain(XmlElement e) => e.attributes.isEmpty && e.childElements.isEmpty;
    Iterable<XmlElement> kids(XmlElement e, String name) => e.childElements.where((c) => psEq(c.name.local, name));
    String attr(XmlElement e, String name) => e.attributes.where((a) => psEq(a.name.local, name)).firstOrNull?.value ?? '';
    final nb = psMap<_Btn>();
    final root = d.rootElement;
    if (psEq(root.name.local, 'buttons')) {
      for (final pg in kids(root, 'page')) {
        if (plain(pg)) continue;
        for (final b in kids(pg, 'button')) {
          if (plain(b)) continue;
          final t = netTrim(b.innerText);
          if (t.isEmpty || nb.containsKey(t)) continue;
          nb[t] = _Btn(attr(b, 'pressed') == '1', attr(b, 'flash') == '1', attr(b, 'color'));
        }
      }
    }
    _btns = nb;
  }

  /// Port of `Step-Sx`.
  Future<void> _stepSx() async {
    final t0 = now();
    if (_sx == null) {
      if (!t0.isBefore(_sxNextTry)) await _openSx();
      return;
    }
    for (final l in _readLines()) {
      if (psEq(l, 'HELLO')) {
        // a send that failed may have closed it (the old loop failed here)
        final c = _sx;
        if (c == null) continue;
        c.hello = true;
        _sxState = 'ok';
        _error = '';
        _send('BUTTON_LIST');
        continue;
      }
      if (psLike(l, 'ERROR*')) {
        _error = 'ShowXpress refused the APC40 ($l). Turn the remote on again from SX Studio.';
        _closeSx('refused');
        _sxNextTry = now().add(const Duration(seconds: 10));
        return;
      }
      if (l.startsWith('BUTTON_LIST|')) {
        _readList(l.substring(12));
        continue;
      }
      if (l.startsWith('BUTTON_PRESS|')) {
        _btns[l.substring(13)]?.on = true;
        _listAt = now().add(const Duration(milliseconds: 400));
        continue;
      }
      if (l.startsWith('BUTTON_RELEASE|')) {
        _btns[l.substring(15)]?.on = false;
        continue;
      }
      if (psEq(l, 'INTERFACE_CHANGE')) {
        _listAt = now().add(const Duration(milliseconds: 300));
        continue;
      }
      // BEAT_ON / BEAT_OFF / BPM: ShowXpress offering to take beats. There are none to give.
    }
    final c = _sx;
    if (c == null) return;
    if (!c.hello && now().difference(c.since) > const Duration(seconds: 4)) {
      _closeSx('starting');
      return;
    }
    if (c.hello) {
      // the list again a moment after a press (a solo page releases the others) and every 2 s (anything pressed elsewhere)
      if (!t0.isBefore(_listAt) || !t0.isBefore(_pollAt)) {
        _listAt = _never;
        _pollAt = t0.add(const Duration(seconds: 2));
        _send('BUTTON_LIST');
      }
    }
  }

  // ---------------------------------------------------------------- APC40

  /// Port of `Open-Apc`.
  void _openApc() {
    _apcNextTry = now().add(const Duration(seconds: 2));
    final m = midi;
    if (m == null) {
      _apc = 'sim';
      return;
    }
    final r = m.open(apc40DeviceName);
    if (r == -1) {
      _apc = 'missing';
      return;
    }
    if (r != 0) {
      _apc = 'busy';
      _error = r == 4 ? "Another program has the APC40 - take it out of ShowXpress's MIDI settings." : "The APC40 can't be opened (error $r).";
      return;
    }
    m.sysex(apc40LiveMode);
    pause(const Duration(milliseconds: 200));
    // the knob rings show their value as a bar (track knobs CC 56-63, device knobs CC 24-31)
    for (var i = 0; i < 8; i++) {
      m.send(0xB0, 56 + i, 2);
      m.send(0xB0, 24 + i, 2);
    }
    _led.clear();
    _knobAt.clear();
    _pickup.clear();
    _shift = false;
    _apc = 'ok';
    if (psLike(_error, '*APC40*')) _error = '';
  }

  static const _goKey = '${0x90}/$apc40GoNote';

  /// Port of `Set-Led`: sends only what changed.
  void _setLed(int status, int note, int v) {
    final k = '$status/$note';
    if (_led[k] == v) return;
    _led[k] = v;
    midi?.send(status, note, v);
  }

  /// Port of `Update-Leds`.
  void _updateLeds() {
    if (_apc != 'ok' && _apc != 'sim') return;
    _updateRings();
    if (_onFx) {
      _updateFxLeds();
    } else if (_onPlayer) {
      _updatePlayerLeds();
    } else {
      _updateSxLeds();
    }
    for (var p = 0; p < 8; p++) {
      _setLed(0x90 + p, 51, p == _page ? 1 : 0);
    }
    _setLed(0x90, 82, _connected ? 21 : (_onPlayer ? 45 : 5));
    // PLAY is only touched once the player plays, so with ShowXpress the
    // APC40 is sent exactly what the old bridge sent
    if (_onPlayer || _led.containsKey(_goKey)) _setLed(0x90, apc40GoNote, _onPlayer && playerState!.cues ? 1 : 0);
  }

  /// The pads for the SX Player: the button's colour, bright while it plays.
  void _updatePlayerLeds() {
    final pg = _lay.pages[_page], st = playerState!;
    for (var n = 0; n < 40; n++) {
      var v = 0;
      final t = pg.pads[n];
      if (t != null) {
        final hex = st.colors[t.toLowerCase()];
        if (hex != null) {
          final c = pg.colors[n] ?? apc40PadColor(hex);
          v = st.on.contains(t.toLowerCase()) ? c.on : c.off;
        }
      }
      _setLed(0x90, n, v);
    }
  }

  /// The effects page: top row lit in the effect's colour, bright while on;
  /// the row under it white on the effect the knobs edit.
  void _updateFxLeds() {
    final st = _onPlayer ? playerState : null;
    final bank = _fxBank;
    for (var n = 0; n < 40; n++) {
      var v = 0;
      if (st?.effectAt(n - 32, bank) case final effect? when n >= 32) {
        final c = _fxColors[effect.kind] ?? 3;
        v = effect.on ? c : c + 2;
      } else if (n >= 24 && n < 32 && (st == null || st.effectAt(n - 24, bank) != null)) {
        v = n - 24 == _fxPick ? 3 : 1;
      }
      _setLed(0x90, n, st == null && v != 0 ? 1 : v);
    }
  }

  /// The knob rings: along the top each effect's size, on the right the
  /// picked effect's settings. A knob just turned is left alone a moment.
  void _updateRings() {
    final st = playerState;
    if (!_onPlayer || st == null) return;
    final bank = _fxBank;
    final t = now();
    void ring(int cc, int v) {
      final at = _knobAt[cc];
      if (at != null && t.difference(at) < const Duration(milliseconds: 1200)) return;
      _setLed(0xB0, cc, v);
    }

    for (var i = 0; i < 8; i++) {
      final slot = st.effectAt(i, bank);
      ring(48 + i, slot == null ? 0 : apc40FxKnobValue(slot, 'size', st.groups));
    }
    final picked = st.effectAt(_fxPick, bank);
    for (var i = 0; i < apc40FxKnobs.length; i++) {
      ring(16 + i, picked == null ? 0 : apc40FxKnobValue(picked, apc40FxKnobs[i], st.groups));
    }
  }

  /// Port of `Update-Leds` (the pads for ShowXpress).
  void _updateSxLeds() {
    final pg = _lay.pages[_page], conn = _connected;
    for (var n = 0; n < 40; n++) {
      var v = 0;
      final t = pg.pads[n];
      if (t != null) {
        final b = _btns[t];
        if (b != null) {
          final c = pg.colors[n] ?? apc40PadColor(b.color);
          v = conn && b.on ? c.on : c.off;
        } else if (!conn) {
          v = 1; // not connected yet: assigned pads dim grey
        }
      }
      _setLed(0x90, n, v);
    }
  }

  /// Port of `Clear-Leds`: every light off.
  void _clearLeds() {
    final m = midi;
    if (m == null || !m.isOpen) return;
    for (var n = 0; n < 40; n++) {
      m.send(0x90, n, 0);
    }
    for (var p = 0; p < 8; p++) {
      m.send(0x90 + p, 51, 0);
    }
    m.send(0x90, 82, 0);
    if (_led.containsKey(_goKey)) m.send(0x90, apc40GoNote, 0);
  }

  /// A pad pressed ([down]) or let go. Port of `Invoke-Pad`.
  void _pad(int n, bool down) {
    if (_onFx) {
      if (down) _fxPad(n);
      return;
    }
    final pg = _lay.pages[_page];
    if (!down) {
      final t = _held.remove(n);
      if (t != null) {
        _send('BUTTON_RELEASE|$t');
        _btns[t]?.on = false;
      }
      return;
    }
    final t = pg.pads[n];
    if (t == null) return;
    if (_onPlayer) {
      _playerPad(t);
      return;
    }
    if (!_connected) {
      _last = "$t - ShowXpress isn't connected";
      return;
    }
    final b = _btns[t];
    if (b == null) {
      _last = '$t - not in ShowXpress (renamed or removed?)';
      return;
    }
    if (b.flash) {
      _send('BUTTON_PRESS|$t');
      b.on = true;
      _held[n] = t;
      _last = '$t (held)';
    } else if (b.on) {
      _send('BUTTON_RELEASE|$t');
      b.on = false;
      _last = '$t off';
    } else {
      _send('BUTTON_PRESS|$t');
      b.on = true;
      _last = '$t on';
    }
    _listAt = now().add(const Duration(milliseconds: 350));
  }

  /// A pad on the SX Player: the button on if it is off, else off. The
  /// player has no flash buttons. New in SX Studio.
  void _playerPad(String t) {
    final st = playerState!;
    final k = t.toLowerCase();
    if (!st.colors.containsKey(k)) {
      _last = '$t - not in the show (renamed or removed?)';
      return;
    }
    final on = !st.on.contains(k);
    onPlayer?.call(Apc40PlayerPad(t, on));
    // shown at once: the engine's answer follows
    playerState = st.copyWith(on: on ? {...st.on, k} : ({...st.on}..remove(k)));
    _last = '$t ${on ? 'on' : 'off'} (SX Player)';
  }

  /// A pad on the effects page: the top row turns an effect on or off, the
  /// row under it picks the one the knobs on the right edit. New in SX Studio.
  void _fxPad(int n) {
    final st = _onPlayer ? playerState : null;
    if (n >= 32) {
      final slot = n - 32;
      _pickFx(slot);
      if (st == null) {
        _last = 'Effects play on the SX Player only';
        return;
      }
      if (st.effectAt(slot, _fxBank) case final effect?) {
        onPlayer?.call(Apc40FxToggle(effect.id.isEmpty ? fxSlotId(slot + 1) : effect.id));
        _replaceFx(st, effect, effect.copyWith(on: !effect.on));
        _last = 'Effect ${slot + 1} ${effect.on ? 'off' : 'on'}';
      } else {
        _last = 'Unassigned effect slot';
      }
    } else if (n >= 24) {
      if (st?.effectAt(n - 24, _fxBank) == null) {
        _last = 'Unassigned effect slot';
        return;
      }
      _pickFx(n - 24);
      _last = 'Knobs edit effect ${n - 23}';
    }
  }

  void _pickFx(int slot) {
    if (slot == _fxPick) return;
    _fxPick = slot;
    _knobAt.clear(); // the knobs show the new effect at once
  }

  /// A knob turned: [cc] 48 to 55 along the top, 16 to 23 on the right.
  /// New in SX Studio.
  void _knob(int cc, int v) {
    final String what;
    final int slot;
    if (cc >= 48 && cc <= 55) {
      slot = cc - 48;
      what = 'size';
      _pickFx(slot);
    } else {
      final i = cc - 16;
      if (i < 0 || i >= apc40FxKnobs.length) return;
      slot = _fxPick;
      what = apc40FxKnobs[i];
    }
    final st = _onPlayer ? playerState : null;
    if (st == null) {
      _last = 'Effects play on the SX Player only';
      return;
    }
    final bank = _fxBank;
    final effect = st.effectAt(slot, bank);
    if (effect == null) {
      _last = 'Unassigned effect slot';
      return;
    }
    final id = effect.id.isEmpty ? fxSlotId(slot + 1) : effect.id;
    final pickup = _pickup.putIfAbsent(cc, EffectPickup.new);
    if (bank != null && !pickup.take('${bank.id}/$id', v, apc40FxKnobValue(effect, what, st.groups))) {
      _knobAt.remove(cc);
      _led.remove('${0xB0}/$cc');
      _last = 'Pickup waiting for effect ${slot + 1}';
      return;
    }
    _knobAt[cc] = now();
    _led['${0xB0}/$cc'] = v;
    onPlayer?.call(Apc40FxKnob(id, what, v));
    if (bank != null) {
      final updated = apc40FxFromKnob(effect, what, v, st.groups);
      _replaceFx(st, effect, updated);
      pickup.applied(apc40FxKnobValue(updated, what, st.groups));
    }
    _last = 'Effect ${slot + 1} $what';
  }

  void _replaceFx(Apc40PlayerState state, FxSlot before, FxSlot after) {
    playerState = state.copyWith(fx: [for (final slot in state.fx) identical(slot, before) ? after : slot]);
  }

  void _bank(String id) {
    if (!_onPlayer) return;
    final bank = playerState?.banks.where((bank) => bank.id == id).firstOrNull;
    if (bank == null) return;
    if (!_onFx) {
      _page = _lay.pages.length;
      _held = {};
    }
    if (_fxBankId == bank.id) return;
    _fxBankId = bank.id;
    _fxPick = 0;
    _pickup.clear();
    _knobAt.clear();
    _last = 'Effects bank ${bank.name}';
    _writeStatus();
  }

  void _stepFxBank(int by) {
    final banks = playerState?.banks ?? const <FxBank>[];
    if (banks.isEmpty) return;
    if (!_onFx) {
      _bank(_fxBank!.id);
      return;
    }
    final at = banks.indexOf(_fxBank!);
    _bank(banks[(at + by).clamp(0, banks.length - 1)].id);
  }

  /// GO, Back or Release on the Cues tab's list. New in SX Studio.
  void _cue(String does) {
    final st = playerState;
    if (!_onPlayer || st == null) {
      _last = 'Cues play on the SX Player only';
      return;
    }
    if (!st.cues) {
      _last = 'No cue list has cues yet (Cues tab)';
      return;
    }
    onPlayer?.call(Apc40Cue(does));
    _last =
        '${switch (does) {
          'go' => 'GO',
          'back' => 'Back',
          _ => 'Release',
        }} (SX Player)';
  }

  /// Port of `Set-Page`. A pad held on the old page is forgotten, not let go.
  /// New in SX Studio: the button after the last page is the effects page.
  void _setPage(int p) {
    if (p >= 0 && (p < _lay.pages.length || p == _fxPage)) {
      _page = p;
      _held = {};
    }
  }

  /// Port of `Invoke-Fader`: kept until [_stepFaders] may send it.
  void _fader(int f, int v) {
    if (_lay.faders.containsKey(f)) _fadPend[f] = v;
  }

  /// Port of `Step-Faders`: at most one move per fader every 40 ms.
  void _stepFaders() {
    // not connected yet: the moves wait, and the newest goes once it is
    if (!_connected && !_onPlayer) return;
    for (final f in [..._fadPend.keys]) {
      final sent = _fadSent[f];
      if (sent != null && now().difference(sent) < const Duration(milliseconds: 40)) continue;
      final v = _fadPend.remove(f)!;
      _fadSent[f] = now();
      // the layout was reloaded without this fader (the old loop failed here)
      final k = _lay.faders[f];
      if (k == null) continue;
      if (!_connected) {
        // the SX Player's speed fader: the middle is normal speed, as on ShowXpress
        onPlayer?.call(Apc40PlayerFader(k, v / 127));
        continue;
      }
      final x = (_faderTypes[k] == 'dimmer' ? psRound(v * 100 / 127) : psRound((v - 64) * 100 / 63.5)).clamp(-100, 100);
      _send('FADER_CHANGE|$k|$x');
    }
  }

  /// Port of `Step-Midi`: what the APC40 sent.
  void _stepMidi() {
    for (final m in midi?.take() ?? const <int>[]) {
      final s = m & 0xF0, ch = m & 0x0F, d1 = (m >> 8) & 0x7F, d2 = (m >> 16) & 0x7F;
      final on = s == 0x90 && d2 > 0, off = s == 0x80 || (s == 0x90 && d2 == 0);
      if (on || off) {
        if (ch == 0 && d1 <= 39) {
          _pad(d1, on);
        } else if (d1 == 51 && on) {
          _setPage(ch);
        } else if (ch == 0 && d1 == 98) {
          _shift = on;
        } else if (ch == 0 && on && (d1 == 94 || d1 == 95) && (_onFx || _shift) && _onPlayer) {
          _stepFxBank(d1 == 94 ? -1 : 1);
        } else if (ch == 0 && on && apc40CueNotes[d1] != null) {
          _cue(apc40CueNotes[d1]!);
        }
      } else if (s == 0xB0) {
        if (d1 == 7) {
          _fader(ch + 1, d2);
        } else if (d1 == 14 && ch == 0) {
          _fader(9, d2);
        } else if ((d1 >= 48 && d1 <= 55) || (d1 >= 16 && d1 <= 23)) {
          _knob(d1, d2);
        }
      }
    }
  }

  // ---------------------------------------------------------------- the loop

  /// One pass of the old loop, which ran every 10 ms. False once SX Studio
  /// said `q` or went away: then call [finish].
  Future<bool> step() async {
    if (!_started) {
      _started = true;
      _readLayout();
    }
    final t = now();
    while (_commands.isNotEmpty) {
      final cmd = _commands.removeAt(0);
      if (cmd == null) return false;
      final a = cmd.trim().toLowerCase().split(RegExp(r'\s+'));
      int? n(int i) => a.length > i ? int.tryParse(a[i]) : null;
      switch (a[0]) {
        case 'q':
          return false;
        case 'reload':
          _readLayout();
        case 'fxbank' when a.length == 2:
          _bank(a[1]);
        case 'pad' when n(1) != null:
          _pad(n(1)!, !(a.length >= 3 && a[2] == 'up'));
        case 'sel' when n(1) != null:
          _setPage(n(1)! - 1);
        case 'fader' when n(1) != null && n(2) != null:
          _fader(n(1)!, n(2)!);
      }
    }
    if (!t.isBefore(_apcCheckAt)) {
      _apcCheckAt = t.add(const Duration(seconds: 2));
      if (layoutFile.existsSync() && layoutFile.lastModifiedSync() != _layoutT) _readLayout();
      final m = midi;
      if (m != null && _apc == 'ok' && !m.present(apc40DeviceName)) {
        // unplugged
        m.close();
        _apc = 'missing';
      }
    }
    if (_apc != 'ok' && _apc != 'sim' && !t.isBefore(_apcNextTry)) {
      _openApc();
    } else if (_apc == 'starting') {
      _openApc();
    }
    if (_apc == 'ok') _stepMidi();
    // ShowXpress only while this bridge has the APC40 (no long connection to ShowXpress for nothing)
    if (_apc == 'ok' || _apc == 'sim') {
      await _stepSx();
    } else if (_sx != null) {
      _closeSx('waiting');
    } else {
      _sxState = 'waiting';
    }
    _stepFaders();
    _updateLeds();
    if (!t.isBefore(_statusAt)) {
      _statusAt = t.add(const Duration(milliseconds: 500));
      _writeStatus();
    }
    return true;
  }

  /// Lights off, the APC40 and ShowXpress let go, and a last status that
  /// says stopped. The old loop's `finally`.
  void finish() {
    try {
      _clearLeds();
    } catch (_) {}
    try {
      midi?.close();
    } catch (_) {}
    try {
      _sx?.link.close();
    } catch (_) {}
    _running = false;
    _apc = 'stopped';
    _writeStatus();
  }
}

/// .NET's `ToString('o')`: `2026-11-25T21:04:05.1234567+01:00` for a local
/// time, with `Z` for a UTC one.
String netRoundTrip(DateTime t) {
  String two(int v) => v.toString().padLeft(2, '0');
  final frac = (t.millisecond * 10000 + t.microsecond * 10).toString().padLeft(7, '0');
  final base = '${t.year.toString().padLeft(4, '0')}-${two(t.month)}-${two(t.day)}T${two(t.hour)}:${two(t.minute)}:${two(t.second)}.$frac';
  if (t.isUtc) return '${base}Z';
  final o = t.timeZoneOffset, m = o.inMinutes.abs();
  return '$base${o.isNegative ? '-' : '+'}${two(m ~/ 60)}:${two(m % 60)}';
}
