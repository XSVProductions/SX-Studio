import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/src/player/player_source.dart';
import 'package:test/test.dart';

// Cue lists and hotkeys on the SX Player. New in SX Studio, so no answer
// key: plain tests of what the player puts out.

/// Scenes by path, one step each: fixture 1 (at DMX 1) channel ix to value.
/// A channel listed in [jump] has no fade ticked.
class _Scenes implements PlayerSource {
  _Scenes(this.scenes, {this.jump = const {}});

  final Map<String, Map<int, int>> scenes;
  final Set<int> jump;

  @override
  DateTime stamp(String path) => scenes.containsKey(path) ? DateTime(2026) : throw PlayerError("Could not find file '$path'.");

  @override
  SceneSource scene(String path) => SceneSource([
    StepSource(0, [
      ('1', [for (final MapEntry(:key, :value) in scenes[path]!.entries) (key, value, !jump.contains(key))]),
    ]),
  ]);

  @override
  MoveSource move(String path) => throw PlayerError('no movements here');
}

/// A player with buttons RED (ch 1 = 200), BLUE (ch 2 = 100), WASH (ch 3 =
/// 50) and GOBO (ch 4 = 80, jumps), each on its own page.
PlayerCore _core() {
  final c = PlayerCore(
    PlayerFiles(
      {'1': 1},
      _Scenes(
        {
          'red.scex': {0: 200},
          'blue.scex': {1: 100},
          'wash.scex': {2: 50},
          'gobo.scex': {3: 80},
        },
        jump: {3},
      ),
    ),
  );
  c.clearBoard();
  for (final (i, t) in ['RED', 'BLUE', 'WASH', 'GOBO'].indexed) {
    c.addButton('page${i + 1}_button1', '${t.toLowerCase()}.scex', t, i + 1, false, -1, null, 1, -1, 1, -1, 0, 0);
  }
  return c;
}

const _list = CueList(
  id: 'c1',
  name: 'Entrance',
  cues: [
    Cue(name: 'Red', looks: ['RED'], fade: 0),
    Cue(name: 'Blue', looks: ['BLUE'], fade: 2),
    Cue(name: 'Both', looks: ['RED', 'BLUE'], fade: 0, only: false),
  ],
);

void main() {
  group('cue lists on the player', () {
    test('GO steps through the cues, and stays on the last one', () {
      final c = _core()..apply(const CuesCommand([_list]), 0);
      expect(c.status().containsKey('cue'), isFalse, reason: 'no list playing: no cue key, as the old status had');
      c.apply(const CueGoCommand('c1'), 0);
      expect(c.cue, (list: 'c1', n: 0));
      expect(c.frame(100)[0], 200);
      c.apply(const CueGoCommand('c1'), 1000);
      expect(c.cue?.n, 1);
      c.apply(const CueGoCommand('c1'), 3000);
      c.apply(const CueGoCommand('c1'), 3000);
      expect(c.cue?.n, 2, reason: 'no loop: GO after the last cue does nothing');
      final f = c.frame(3100);
      expect((f[0], f[1]), (200, 100));
      expect(c.status()['cue'], {'list': 'c1', 'n': 2, 'fade': 1, 'next': -1});
    });

    test('a cue fades from the look before over its fade time', () {
      final c = _core()..apply(const CuesCommand([_list]), 0);
      c.apply(const CueGoCommand('c1'), 0);
      c.frame(50);
      c.apply(const CueGoCommand('c1'), 1000); // Blue, 2 s, only: RED goes
      final f = c.frame(2000);
      expect((f[0], f[1]), (100, 50), reason: 'half way: red half out, blue half in');
      expect((c.status()['cue']! as Map)['fade'], 0.5);
      final g = c.frame(3000);
      expect((g[0], g[1]), (0, 100));
    });

    test('a channel with no fade ticked jumps, so a gobo wheel never rolls', () {
      final c = _core()
        ..apply(
          const CuesCommand([
            CueList(
              id: 'c1',
              name: 'G',
              cues: [
                Cue(looks: ['RED'], fade: 0),
                Cue(looks: ['GOBO', 'BLUE'], fade: 2),
              ],
            ),
          ]),
          0,
        );
      c.apply(const CueGoCommand('c1'), 0);
      c.frame(10);
      c.apply(const CueGoCommand('c1'), 100);
      final f = c.frame(1100);
      expect(f[3], 80);
      expect(f[1], 50);
    });

    test('16-bit pan, tilt, and dimmer pairs crossfade as single 16-bit values without coarse carry-over jitter', () {
      final c = PlayerCore(
        PlayerFiles(
          {'1': 1},
          _Scenes({
            'pos1.scex': {0: 128, 1: 240, 2: 64, 3: 200, 4: 10, 5: 250},
            'pos2.scex': {0: 129, 1: 16, 2: 65, 3: 56, 4: 11, 5: 6},
          }),
        ),
      );
      c.clearBoard();
      c.addButton('page1_button1', 'pos1.scex', 'POS1', 1, false, -1, null, 1, -1, 1, -1, 0, 0);
      c.addButton('page2_button1', 'pos2.scex', 'POS2', 2, false, -1, null, 1, -1, 1, -1, 0, 0);
      c.apply(const EffectsCommand([], FxRig(heads: [FxHead(id: '1', pan: 0, upan: 1, tilt: 2, utilt: 3, dim: 4, udim: 5)])), 0);
      c.apply(
        const CuesCommand([
          CueList(
            id: 'c1',
            name: 'Movers',
            cues: [
              Cue(looks: ['POS1'], fade: 0),
              Cue(looks: ['POS2'], fade: 2),
            ],
          ),
        ]),
        0,
      );
      c.apply(const CueGoCommand('c1'), 0);
      final start = c.frame(100);
      expect((start[0], start[1]), (128, 240));
      c.apply(const CueGoCommand('c1'), 100);
      // Midpoint at t = 0.5 (1000 ms into a 2000 ms fade):
      // Pan:  (128<<8|240)=33008 -> (129<<8|16)=33040 => midpoint 33024 = (129, 0)
      // Tilt: (64<<8|200)=16584  -> (65<<8|56)=16696  => midpoint 16640 = (65, 0)
      // Dim:  (10<<8|250)=2810   -> (11<<8|6)=2822    => midpoint 2816  = (11, 0)
      final mid = c.frame(1100);
      expect((mid[0], mid[1]), (129, 0));
      expect((mid[2], mid[3]), (65, 0));
      expect((mid[4], mid[5]), (11, 0));
      final end = c.frame(2200);
      expect((end[0], end[1], end[2], end[3], end[4], end[5]), (129, 16, 65, 56, 11, 6));
    });

    test('only: false turns off just what the cue before turned on', () {
      final c = _core()..apply(const CuesCommand([_list]), 0);
      c.press('page3_button1', 0); // WASH by hand
      c.apply(const CueGoCommand('c1', 2), 0);
      // a scene's first step fades in over at least 50 ms of its own
      final f = c.frame(100);
      expect((f[0], f[1], f[2]), (200, 100, 50), reason: 'Both stacks on what plays');
      c.apply(const CueGoCommand('c1', 0), 200);
      final g = c.frame(300);
      expect((g[0], g[1], g[2]), (200, 0, 0), reason: 'Red is the whole look');
    });

    test('a wait runs the next cue by itself, and a loop goes back to the first', () {
      final c = _core()
        ..apply(
          const CuesCommand([
            CueList(
              id: 'c1',
              name: 'Dinner',
              loop: true,
              cues: [
                Cue(looks: ['RED'], fade: 0, wait: 1),
                Cue(looks: ['BLUE'], fade: 0, wait: 1),
              ],
            ),
          ]),
          0,
        );
      c.apply(const CueGoCommand('c1'), 0);
      c.frame(500);
      expect((c.status()['cue']! as Map)['next'], 0.5);
      c.frame(1000);
      expect(c.cue?.n, 1);
      c.frame(2000);
      expect(c.cue?.n, 0);
      expect(c.frame(2100)[0], 200);
    });

    test('Back to a cue with a wait holds there, as on a lighting desk', () {
      final c = _core()
        ..apply(
          const CuesCommand([
            CueList(
              id: 'c1',
              name: 'Dinner',
              cues: [
                Cue(looks: ['RED'], fade: 0, wait: 1),
                Cue(looks: ['BLUE'], fade: 0),
              ],
            ),
          ]),
          0,
        );
      c.apply(const CueGoCommand('c1'), 0);
      c.frame(1000);
      expect(c.cue?.n, 1);
      c.apply(const CueBackCommand('c1'), 1500);
      c.frame(5000);
      expect(c.cue?.n, 0, reason: 'its wait does not send it on again');
      expect((c.status()['cue']! as Map)['next'], -1);
      c.apply(const CueGoCommand('c1'), 5000);
      expect(c.cue?.n, 1, reason: 'GO still goes on');
    });

    test('Back goes one cue back, Release fades its buttons out and stops', () {
      final c = _core()..apply(const CuesCommand([_list]), 0);
      c.apply(const CueGoCommand('c1', 1), 0);
      c.frame(2500);
      c.apply(const CueBackCommand('c1'), 3000);
      expect(c.cue?.n, 0);
      expect(c.frame(3100)[0], 200);
      c.apply(const CueBackCommand('c1'), 3020);
      expect(c.cue?.n, 0, reason: 'nothing before the first cue');
      c.apply(const CueGoCommand('c1', 1), 4000);
      c.frame(7000);
      c.apply(const CueReleaseCommand(), 7000);
      expect(c.cue, isNull);
      expect(c.frame(8000)[1], 50, reason: 'Blue fades out over its 2 s');
      expect(c.frame(9000)[1], 0);
      expect(c.isOn('page2_button1'), isFalse);
    });

    test('a button that is not in the show is named in the error, the rest plays', () {
      final c = _core()
        ..apply(
          const CuesCommand([
            CueList(
              id: 'c1',
              name: 'X',
              cues: [
                Cue(name: 'Cake', looks: ['RED', 'GONE']),
              ],
            ),
          ]),
          0,
        );
      c.apply(const CueGoCommand('c1'), 0);
      expect(c.lastError, 'Cake: there is no button called GONE');
      expect(c.isOn('page1_button1'), isTrue);
      c.apply(const CueGoCommand('c9'), 0);
      expect(c.lastError, 'that cue list is gone');
    });

    test('All off stops the list, and a list saved shorter drops its cue', () {
      final c = _core()..apply(const CuesCommand([_list]), 0);
      c.apply(const CueGoCommand('c1', 2), 0);
      c.apply(CuesCommand([_list.copyWith(cues: _list.cues.take(1).toList())]), 10);
      expect(c.cue, isNull);
      c.apply(const CueGoCommand('c1'), 20);
      c.apply(const AllOffCommand(), 30);
      expect(c.cue, isNull);
    });
  });

  group('hotkeys on the player', () {
    test('a hotkey turns its buttons on together on top of what plays, and off again', () {
      final c = _core();
      c.press('page3_button1', 0); // WASH
      c.apply(const StackCommand(['RED', 'BLUE'], 0, false), 10);
      var f = c.frame(100);
      expect((f[0], f[1], f[2]), (200, 100, 50));
      c.apply(const StackCommand(['RED', 'BLUE'], 0, false), 200);
      f = c.frame(300);
      expect((f[0], f[1], f[2]), (0, 0, 50));
    });

    test('two hotkeys stack, and one with only clears the rest', () {
      final c = _core();
      c.apply(const StackCommand(['RED'], 0, false), 0);
      c.apply(const StackCommand(['BLUE', 'WASH'], 0, false), 0);
      var f = c.frame(100);
      expect((f[0], f[1], f[2]), (200, 100, 50));
      c.apply(const StackCommand(['GOBO'], 0, true), 200);
      f = c.frame(300);
      expect((f[0], f[1], f[2], f[3]), (0, 0, 0, 80));
    });

    test('a hotkey with a fade fades in, and out when pressed again', () {
      final c = _core();
      c.apply(const StackCommand(['RED'], 2, false), 0);
      expect(c.frame(1000)[0], 100);
      expect(c.frame(2000)[0], 200);
      c.apply(const StackCommand(['RED'], 2, false), 2000);
      expect(c.frame(3000)[0], 100);
      expect(c.frame(4000)[0], 0);
    });

    test('a moment of the night forces its buttons on and off rather than toggling', () {
      final c = _core();
      c.apply(const StackCommand(['RED'], 0, false, key: 'night-n1', on: true), 0);
      c.apply(const StackCommand(['RED'], 0, false, key: 'night-n1', on: true), 10);
      expect(c.frame(100)[0], 200, reason: 'entered twice: still on');
      c.apply(const StackCommand(['RED'], 0, false, key: 'night-n1', on: false), 200);
      c.apply(const StackCommand(['RED'], 0, false, key: 'night-n1', on: false), 210);
      expect(c.frame(300)[0], 0, reason: 'left twice: still off');
    });

    test('a half on hotkey turns the rest on rather than all off', () {
      final c = _core();
      c.press('page1_button1', 0);
      c.apply(const StackCommand(['RED', 'BLUE'], 0, false), 10);
      expect((c.isOn('page1_button1'), c.isOn('page2_button1')), (true, true));
    });
  });

  group('the Cues tab', () {
    late Directory tmp;
    late String settings;
    late _Player pl;
    late CueControl cc;

    setUp(() {
      tmp = Directory.systemTemp.createTempSync('sx_cues_');
      settings = p.join(tmp.path, 'settings');
      pl = _Player();
      cc = CueControl(show: () => throw ToolError('no show'), settingsFolder: settings, player: () => pl);
    });
    tearDown(() => tmp.deleteSync(recursive: true));

    test('saves the lists and hotkeys, sends them to the player, and reads them back', () {
      cc.save(
        [_list],
        const [
          Hotkey(key: 'space', does: 'go', list: 'c1'),
          Hotkey(key: 'r', looks: ['RED', 'BLUE'], fade: 1),
        ],
      );
      expect(pl.sent.whereType<CuesCommand>().single.lists, [_list]);
      final again = CueControl(show: () => throw ToolError('no show'), settingsFolder: settings, player: () => pl);
      expect(again.lists, [_list]);
      expect(again.keys.map((k) => k.key), ['space', 'r']);
      final j = jsonDecode(File(p.join(settings, 'cues.json')).readAsStringSync()) as Map;
      expect((j['keys'] as List).length, 2);
    });

    test('refuses two hotkeys on one key, a bad key, and a GO key with no list', () {
      expect(
        () => cc.save([], const [
          Hotkey(key: 'a', looks: ['X']),
          Hotkey(key: 'a', looks: ['Y']),
        ]),
        throwsA(isA<ToolError>()),
      );
      expect(
        () => cc.save([], const [
          Hotkey(key: 'ctrl', looks: ['X']),
        ]),
        throwsA(isA<ToolError>()),
      );
      expect(() => cc.save([], const [Hotkey(key: 'g', does: 'go', list: 'c1')]), throwsA(isA<ToolError>()));
      expect(() => cc.save([const CueList(id: 'c1')], const []), throwsA(isA<ToolError>()), reason: 'a list needs a name');
      expect(cuesFile(settings).existsSync(), isFalse);
    });

    test('a hotkey press sends its command; GO without the player says so', () {
      cc.save(
        [_list],
        const [
          Hotkey(key: 'space', does: 'go', list: 'c1'),
          Hotkey(key: 'r', looks: ['RED'], fade: 1, only: true),
        ],
      );
      cc.press('r');
      final s = pl.sent.last as StackCommand;
      expect(s.titles, ['RED']);
      expect((s.fade, s.only), (1.0, true));
      cc.press('SPACE');
      expect((pl.sent.last as CueGoCommand).list, 'c1');
      expect(() => cc.press('q'), throwsA(isA<ToolError>()));
      pl.playing = false;
      expect(() => cc.go('c1', null), throwsA(predicate((e) => e is ToolError && e.message == cuesNeedPlayer)));
    });

    test('the APC40 cue buttons work the list playing, else the first with cues', () {
      expect(cc.hasCues, isFalse);
      expect(() => cc.pressFromController('go'), throwsA(isA<ToolError>()));
      cc.save([
        const CueList(id: 'c9', name: 'Empty'),
        _list,
        const CueList(
          id: 'c3',
          name: 'Dances',
          cues: [
            Cue(name: 'One', looks: ['RED']),
          ],
        ),
      ], const []);
      expect(cc.hasCues, isTrue);
      pl.sent.clear();
      cc.pressFromController('go');
      expect((pl.sent.last as CueGoCommand).list, _list.id, reason: 'nothing playing: the first list with cues');
      pl.said = {
        'cue': {'list': 'c3', 'n': 0, 'fade': 1, 'next': -1},
      };
      cc.pressFromController('go');
      expect((pl.sent.last as CueGoCommand).list, 'c3');
      cc.pressFromController('back');
      expect((pl.sent.last as CueBackCommand).list, 'c3');
      cc.pressFromController('release');
      expect(pl.sent.last, isA<CueReleaseCommand>());
    });

    test('the player gets the lists when it starts', () {
      cc.save([_list], const []);
      pl.sent.clear();
      cc.playerStarted();
      expect(pl.sent.single, isA<CuesCommand>());
    });
  });
}

/// A player stand-in that keeps what it was sent.
class _Player implements PlayerControl {
  var playing = true;
  final sent = <PlayerCommand>[];

  @override
  bool get running => playing;

  /// What the player says, as its status file would.
  Map<String, Object?>? said;

  @override
  PlayerStatus? get status => said == null ? null : PlayerStatus(said!);

  @override
  bool send(PlayerCommand c) {
    if (!playing) return false;
    sent.add(c);
    return true;
  }

  @override
  bool effects(List<FxSlot> slots, [FxRig? rig]) => playing;

  @override
  bool titleOn(String title) => playing;

  @override
  bool titleOff(String title) => playing;

  @override
  bool setBpm(double bpm) => playing;

  @override
  bool sync() => playing;

  @override
  bool tap() => playing;
}
