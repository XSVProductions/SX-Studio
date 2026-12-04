import 'dart:convert';
import 'dart:io';

import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/apc40/bridge.dart';
import 'package:sx_engine/src/apc40/player_link.dart';
import 'package:test/test.dart';

import 'apc40_bridge_test.dart' show FakeMidi, FakeSx;

// The APC40 on the SX Player: with ShowXpress closed and the player playing,
// the pads, faders, the effects page and the knobs work the player. New in
// SX Studio, so no answer key: plain tests of what the APC40 sends and lights.

class PlayerRig {
  PlayerRig() {
    dir = Directory.systemTemp.createTempSync('apc40_player_');
    file = File('${dir.path}/apc40.json')
      ..writeAsStringSync(
        jsonEncode({
          'pages': [
            {
              'name': 'One',
              'pads': {'0': 'RED', '1': 'GONE'},
            },
            {
              'name': 'Two',
              'pads': {'0': 'GREEN'},
            },
          ],
          'faders': {'1': 0},
        }),
      );
    sx.running = false;
    bridge = Apc40Bridge(midi: midi, sx: sx, layoutFile: file, now: () => t, pause: (d) => t = t.add(d), onPlayer: actions.add);
  }

  late final Directory dir;
  late final File file;
  final midi = FakeMidi();
  final sx = FakeSx();
  late final Apc40Bridge bridge;
  var t = DateTime(2026, 11, 30, 20);
  final actions = <Apc40PlayerAction>[];

  Future<void> run(int ms) async {
    for (var i = 0; i < (ms ~/ 10).clamp(1, 1 << 30); i++) {
      await bridge.step();
      t = t.add(const Duration(milliseconds: 10));
    }
  }

  void dispose() => dir.deleteSync(recursive: true);
}

final _slots = [for (var i = 0; i < 8; i++) FxSlot(kind: i == 0 ? 'circle' : 'pulse', group: 'all', on: i == 1)];
const _groups = ['all', 'movers', 'color'];

Apc40PlayerState _state({Set<String> on = const {}, bool cues = false}) =>
    Apc40PlayerState(on: on, colors: const {'red': '#FF0000', 'green': '#00FF00'}, fx: _slots, groups: _groups, cues: cues);

void main() {
  late PlayerRig r;
  setUp(() => r = PlayerRig());
  tearDown(() => r.dispose());

  test('without the player the pads say ShowXpress is not connected', () async {
    await r.run(10);
    r.midi.note(0, 0, 127);
    await r.run(10);
    expect(r.actions, isEmpty);
    expect(r.bridge.status.last, "RED - ShowXpress isn't connected");
    expect(r.midi.connLight, 5);
  });

  test('on the player a pad toggles the button by title and lights at once, and Scene Launch 1 is blue', () async {
    r.bridge.playerState = _state();
    await r.run(10);
    expect(r.midi.connLight, 45);
    // RED is in the show: its dim colour. GONE is not: dark.
    expect(r.midi.pad(0), 6);
    expect(r.midi.pad(1), 0);
    r.midi.note(0, 0, 127);
    await r.run(10);
    final a = r.actions.single as Apc40PlayerPad;
    expect((a.title, a.on), ('RED', true));
    expect(r.midi.pad(0), 5);
    expect(r.bridge.status.last, 'RED on (SX Player)');
    // the engine says it is on: the next press turns it off
    r.bridge.playerState = _state(on: {'red'});
    r.midi.note(0, 0, 127);
    await r.run(10);
    expect((r.actions.last as Apc40PlayerPad).on, false);
    expect(r.midi.pad(0), 6);
    r.midi.note(0, 1, 127);
    await r.run(10);
    expect(r.actions.length, 2);
    expect(r.bridge.status.last, 'GONE - not in the show (renamed or removed?)');
  });

  test('ShowXpress open wins over the player', () async {
    r.bridge.playerState = _state();
    r.sx.running = true;
    r.sx.buttons.clear();
    await r.run(50);
    expect(r.midi.connLight, 21);
    r.midi.note(0, 0, 127);
    await r.run(10);
    expect(r.actions, isEmpty);
  });

  test('a fader moves the player speed fader, 0 to 1', () async {
    r.bridge.playerState = _state();
    await r.run(10);
    r.midi.cc(0, 7, 127);
    await r.run(10);
    final a = r.actions.single as Apc40PlayerFader;
    expect((a.k, a.v), (0, 1.0));
  });

  test('Track Select after the last page is EFFECTS: top row toggles, the row under picks', () async {
    r.bridge.playerState = _state();
    await r.run(10);
    r.midi.note(2, 51, 127);
    await r.run(10);
    expect(r.midi.trackSelect, [0, 0, 1, 0, 0, 0, 0, 0]);
    expect(r.bridge.status.pageName, 'EFFECTS');
    // slot 1 circle off (dim blue 47), slot 2 pulse on (13); the pick row white on slot 1
    expect(r.midi.pad(32), 47);
    expect(r.midi.pad(33), 13);
    expect(r.midi.pad(24), 3);
    expect(r.midi.pad(25), 1);
    r.midi.note(0, 32, 127);
    await r.run(10);
    expect((r.actions.single as Apc40FxToggle).slot, 'fx_01');
    expect(r.midi.pad(32), 45);
    r.midi.note(0, 27, 127);
    await r.run(10);
    expect(r.midi.pad(27), 3);
    expect(r.midi.pad(24), 1);
    expect(r.actions.length, 1);
    // Track Select 4 is no page: nothing changes
    r.midi.note(3, 51, 127);
    await r.run(10);
    expect(r.bridge.status.pageName, 'EFFECTS');
  });

  test('knobs: the top row sets size per effect, the right ones the picked effect', () async {
    r.bridge.playerState = _state();
    await r.run(10);
    // rings show the slots: size 50 percent is 64
    expect(r.midi.leds[(0xB0, 48)], 64);
    r.midi.cc(0, 50, 100);
    await r.run(10);
    final a = r.actions.single as Apc40FxKnob;
    expect((a.slot, a.what, a.v), ('fx_03', 'size', 100));
    // the top knob picked slot 3: the speed knob edits it
    r.midi.cc(0, 18, 127);
    await r.run(10);
    final b = r.actions.last as Apc40FxKnob;
    expect((b.slot, b.what), ('fx_03', 'rate'));
    // the knob turned is not set back by the old state at once
    List<int> ring50() => [
      for (final (st, n, v) in r.midi.sent)
        if (st == 0xB0 && n == 50) v,
    ];
    final before = ring50().length;
    await r.run(500);
    expect(ring50().length, before);
    await r.run(1000);
    expect(ring50().sublist(before), [64]);
  });

  test('named APC40 banks keep their assignments and wait for pickup after switching', () async {
    final slots = [const FxSlot(id: 'fx_17', size: 0.8), const FxSlot(id: 'fx_09', size: 0.5)];
    final banks = [
      FxBank(id: 'bank1', name: 'First dance', slots: ['fx_09', ...List.filled(7, '')]),
      FxBank(id: 'bank2', name: 'Dance floor', slots: ['fx_17', ...List.filled(7, '')]),
    ];
    r.bridge.playerState = Apc40PlayerState(fx: slots, banks: banks);
    await r.run(10);
    r.midi.note(0, 98, 127);
    r.midi.note(0, 94, 127);
    r.midi.note(0, 98, 0);
    r.midi.note(0, 95, 127);
    await r.run(10);
    expect(r.bridge.status.pageName, 'Dance floor');
    expect(r.bridge.status.effectsBank, 'bank2');
    r.midi.note(0, 32, 127);
    await r.run(10);
    expect((r.actions.single as Apc40FxToggle).slot, 'fx_17');
    r.midi.cc(0, 48, 30);
    await r.run(510);
    expect(r.actions, hasLength(1));
    expect(r.bridge.status.effectsWaiting, [48]);
    r.midi.cc(0, 48, 113);
    await r.run(510);
    expect((r.actions.last as Apc40FxKnob).slot, 'fx_17');
    expect(r.bridge.status.effectsWaiting, isEmpty);
    r.midi.note(0, 94, 127);
    r.midi.cc(0, 48, 113);
    await r.run(510);
    expect(r.actions, hasLength(2));
    expect(r.bridge.status.effectsBank, 'bank1');
  });

  test('knobs without the player do nothing', () async {
    await r.run(10);
    r.midi.cc(0, 48, 10);
    await r.run(10);
    expect(r.actions, isEmpty);
    expect(r.bridge.status.last, 'Effects play on the SX Player only');
  });

  group('knob values', () {
    const s = FxSlot(kind: 'circle', group: 'movers', rate: 4, size: 0.5, spread: 0.25);
    test('turning a knob to where it shows keeps the value', () {
      for (final what in apc40FxKnobs) {
        final v = apc40FxKnobValue(s, what, _groups);
        expect(apc40FxKnobValue(apc40FxFromKnob(s, what, v, _groups), what, _groups), v, reason: what);
      }
    });
    test('the speed knob goes faster to the right, the ends are the slowest and fastest', () {
      expect(apc40FxFromKnob(s, 'rate', 0, _groups).rate, fxRates.reduce((a, b) => a > b ? a : b));
      expect(apc40FxFromKnob(s, 'rate', 127, _groups).rate, fxRates.reduce((a, b) => a < b ? a : b));
    });
    test('effect and heads step through the lists', () {
      expect(apc40FxFromKnob(s, 'kind', 0, _groups).kind, fxKinds.keys.first);
      expect(apc40FxFromKnob(s, 'kind', 127, _groups).kind, fxKinds.keys.last);
      expect(apc40FxFromKnob(s, 'group', 127, _groups).group, 'color');
      expect(apc40FxFromKnob(s, 'group', 0, const []).group, 'movers');
    });
  });

  test('PLAY is GO, Bank Select left is Back, STOP ALL CLIPS is Release, and PLAY is lit while there are cues', () async {
    r.bridge.playerState = _state(cues: true);
    await r.run(10);
    expect(r.midi.leds[(0x90, 91)], 1);
    r.midi.note(0, 91, 127);
    await r.run(10);
    expect(r.bridge.status.last, 'GO (SX Player)');
    r.midi.note(0, 97, 127);
    r.midi.note(0, 81, 127);
    await r.run(10);
    expect([for (final a in r.actions.whereType<Apc40Cue>()) a.does], ['go', 'back', 'release']);
    // a press only, not the release of the button
    r.midi.noteOff(0, 91);
    await r.run(10);
    expect(r.actions.whereType<Apc40Cue>().length, 3);
  });

  test('with no cues, or with ShowXpress playing, PLAY is dark and says why', () async {
    r.bridge.playerState = _state();
    await r.run(10);
    expect(r.midi.leds[(0x90, 91)], 0);
    r.midi.note(0, 91, 127);
    await r.run(10);
    expect(r.actions, isEmpty);
    expect(r.bridge.status.last, 'No cue list has cues yet (Cues tab)');
    r.bridge.playerState = null;
    r.midi.note(0, 91, 127);
    await r.run(10);
    expect(r.actions, isEmpty);
    expect(r.bridge.status.last, 'Cues play on the SX Player only');
  });
}
