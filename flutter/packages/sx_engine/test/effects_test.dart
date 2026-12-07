import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:test/test.dart';

/// A mover at 1 (pan 1, upan 2, tilt 3, utilt 4, dimmer 5) and a colour
/// head at 11 (red 11, green 12, blue 13), on the DMX line 0-based.
const _mover = FxHead(id: 'm1', pan: 0, upan: 1, tilt: 2, utilt: 3, dim: 4);
const _par = FxHead(id: 'p1', red: [10], green: [11], blue: [12]);
const _rig = FxRig(
  heads: [_mover, _par],
  groups: {
    'all': [0, 1],
    'movers': [0],
    'color': [1],
  },
);

Uint8List _frame() {
  final f = Uint8List(512);
  f[0] = 128; // pan
  f[2] = 100; // tilt
  f[4] = 200; // dimmer
  f[10] = 255; // red
  return f;
}

/// A player stand-in that keeps what it was sent.
class _Player implements PlayerControl {
  var playing = true;
  final sent = <(List<FxSlot>, FxRig?)>[];

  @override
  bool get running => playing;

  @override
  PlayerStatus? get status => null;

  @override
  bool effects(List<FxSlot> slots, [FxRig? rig]) {
    if (!playing) return false;
    sent.add((slots, rig));
    return true;
  }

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

  @override
  bool send(PlayerCommand c) => running;
}

void main() {
  group('the effects layer', () {
    test('a dimmer pulse dips a lit head and leaves a dark one dark', () {
      final f = _frame();
      // half way through its cycle a pulse is at its deepest
      applyEffects(f, 2, _rig, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 0.5, on: true)]);
      expect(f[4], 100);
      expect(f[10], 128, reason: 'a head with no dimmer dips its colours');
      expect(f[11], 0);

      final top = _frame();
      applyEffects(top, 0, _rig, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, on: true)]);
      expect(top[4], 200, reason: 'at the top of the cycle it is as the scene had it');
    });

    test('an effect that is off, or has no size, changes nothing', () {
      final f = _frame();
      applyEffects(f, 2, _rig, const [FxSlot(kind: 'pulse', group: 'all', size: 1), FxSlot(kind: 'circle', group: 'all', size: 0, on: true)]);
      expect(f, _frame());
    });

    test('a circle swings pan and tilt around where the scene aimed, in 16 bit', () {
      final f = _frame();
      // a quarter of the way round: pan all the way one side, tilt in the middle
      applyEffects(f, 1, _rig, const [FxSlot(kind: 'circle', group: 'movers', rate: 4, size: 1, on: true)]);
      expect(f[0] * 256 + f[1], 128 * 256 + (fxSwing * 256).round());
      expect((f[2] * 256 + f[3] - 100 * 256).abs(), lessThan(2));
      expect(f[4], 200, reason: 'a movement leaves the dimmer alone');
      expect(f[10], 255, reason: 'and heads that do not move');
    });

    test('a movement stops at the end of the range', () {
      final f = Uint8List(512)..[0] = 250;
      applyEffects(f, 1, _rig, const [FxSlot(kind: 'pan', group: 'movers', rate: 4, size: 1, on: true)]);
      expect(f[0], 255);
      expect(f[1], 255);
    });

    test('spread puts the heads behind one another', () {
      const two = FxRig(
        heads: [
          FxHead(id: 'a', dim: 0),
          FxHead(id: 'b', dim: 1),
        ],
        groups: {
          'all': [0, 1],
        },
      );
      final f = Uint8List(512)
        ..[0] = 200
        ..[1] = 200;
      applyEffects(f, 0, two, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, spread: 1, on: true)]);
      expect(f[0], 200, reason: 'the first head is at the top');
      expect(f[1], 0, reason: 'the second is half a cycle behind');
    });

    test('a rainbow colours a lit head as bright as it was, and not a dark one', () {
      final f = _frame();
      // a third of the way round the colour wheel is green
      applyEffects(f, 4 / 3, _rig, const [FxSlot(kind: 'rainbow', group: 'all', rate: 4, size: 1, on: true)]);
      expect([f[10], f[11], f[12]], [0, 255, 0]);

      final dark = Uint8List(512);
      applyEffects(dark, 1, _rig, const [FxSlot(kind: 'rainbow', group: 'all', rate: 4, size: 1, on: true)]);
      expect(dark.every((v) => v == 0), isTrue);
    });

    test('a group the rig has no heads for does nothing', () {
      final f = _frame();
      applyEffects(f, 2, _rig, const [FxSlot(kind: 'pulse', group: 'model:gone', size: 1, on: true)]);
      expect(f, _frame());
    });
  });

  group('the player', () {
    test('runs the effects on what it plays, and blackout zeroes dimmers while movement keeps running', () {
      final core = PlayerCore(PlayerFiles({'m1': 1, 'p1': 11}));
      core.apply(const EffectsCommand([FxSlot(kind: 'pan', group: 'movers', rate: 4, size: 1, on: true)], _rig), 0);
      core.setBpm(120, 0, 'manual');
      // 120 BPM: one beat is 500 ms, a quarter of a 4 beat pan sweep
      final f = core.frame(500);
      expect(f[0], greaterThan(30));
      core.apply(const BlackoutCommand(true), 500);
      final dark = core.frame(520);
      expect(dark[0], greaterThan(30), reason: 'pan keeps running underneath during blackout');
      expect(dark[4], 0, reason: 'dimmer is zeroed during blackout');
      expect([dark[10], dark[11], dark[12]], [0, 0, 0], reason: 'dimmerless par goes dark');
      core.apply(const BlackoutCommand(false), 520);
      core.apply(const EffectsCommand([FxSlot(kind: 'pan', group: 'movers', rate: 4, size: 1)]), 520);
      expect(core.frame(540).every((v) => v == 0), isTrue, reason: 'off: nothing but the scenes, which are dark');
    });

    test('a dimmer master starts at the top, dims its channels, and keeps its level when the board is read again', () {
      final core = PlayerCore(PlayerFiles({}));
      const rig = FxRig(
        heads: [_mover],
        groups: {
          'movers': [0],
        },
        masters: {
          4: [0],
        },
      );
      core.apply(const EffectsCommand([FxSlot(kind: 'pan', group: 'movers', rate: 4, size: 1, on: true)], rig), 0);
      core.setBpm(120, 0, 'manual');
      expect(core.fv[4], 1);
      final full = core.frame(500)[0];
      expect(full, greaterThan(30));
      core.setFader(4, 0.5);
      expect(core.frame(500)[0], (full * 0.5).round());
      core.setFader(4, 0);
      expect(core.frame(500)[0], 0);
      core.setFader(4, 0.25);
      core.clearBoard();
      expect(core.fv[4], 0.25);
      core.addFader(4, true, 1, -1);
      expect(core.frame(500)[0], full, reason: 'the board says fader 5 is a speed fader: no dimming');

      final fresh = PlayerCore(PlayerFiles({}));
      fresh.apply(const EffectsCommand([], rig), 0);
      fresh.clearBoard();
      expect(fresh.fv[4], 1);
      expect(fresh.fv[3], 0.5, reason: 'speed faders still start in the middle');
    });
  });

  group('the Effects tab', () {
    late Directory tmp;
    late String root, settings;

    setUp(() {
      tmp = Directory.systemTemp.createTempSync('sx_fx_');
      root = p.join(tmp.path, 'show');
      settings = p.join(tmp.path, 'settings');
      Directory(p.join(root, 'fixtures')).createSync(recursive: true);
      Directory(p.join(root, 'scenes')).createSync(recursive: true);
      File(p.join(root, 'fixtures', 'MOVER.txt')).writeAsStringSync(
        'ViewType = VIEW_TYPE_HEAD\r\n\r\nChannel = pan\r\n\r\nChannel = upan\r\n\r\nChannel = tilt\r\n\r\nChannel = utilt\r\n\r\n'
        'Channel = color\r\n white,0,9 red,10,19 \r\n\r\nChannel = dimmer\r\n dimmer,0,255 \r\n\r\n',
      );
      File(
        p.join(root, 'fixtures', 'PAR.txt'),
      ).writeAsStringSync('ViewType = VIEW_TYPE_PAR_CAN\r\n\r\nChannel = dimmer\r\n\r\nChannel = red\r\n\r\nChannel = green\r\n\r\nChannel = blue\r\n\r\n');
      File(p.join(root, 'fixtures.ini')).writeAsStringSync(
        '[Fixture1]\r\naddress = 1\r\nname = Mover A\r\nmodel = MOVER\r\nquantity = 1\r\nid = 11\r\n'
        '[Fixture2]\r\naddress = 7\r\nname = Mover B\r\nmodel = MOVER\r\nquantity = 1\r\nid = 12\r\n'
        '[Fixture3]\r\naddress = 20\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 13\r\n'
        '[Fixture4]\r\naddress = 30\r\nname = Bar of four\r\nmodel = PAR\r\nquantity = 4\r\nid = 14\r\n',
      );
    });

    tearDown(() => tmp.deleteSync(recursive: true));

    test('reads the heads and offers every head, the movers, the colour heads and each model', () {
      final (rig, groups) = effectsRig(ShowEnv(root));
      expect(rig.heads.map((h) => h.id), ['11', '12', '13'], reason: 'a group of four with no ids is left out, as Looks does');
      final b = rig.heads[1];
      expect([b.pan, b.upan, b.tilt, b.utilt, b.dim], [6, 7, 8, 9, 11]);
      expect(rig.heads[2].red, [20]);
      expect([for (final g in groups) '${g.key} ${g.heads}'], ['all 3', 'movers 2', 'color 1', 'model:MOVER 2', 'model:PAR 1']);
    });

    test('reads the dimmer master faders from live.ini, skipping what the rig lacks', () {
      Directory(p.join(root, 'Live')).createSync();
      File(p.join(root, 'Live', 'live.ini')).writeAsStringSync(
        '[live]\r\nmaster_faders = 3\r\n[master_faders]\r\ntype_fader0 = 1\r\nv8_master_fader0 = 11,dimmer|\r\n'
        'type_fader1 = 0\r\nv8_master_fader1 = 11,dimmer|13,DIMMER|99,dimmer|12,nochannel|\r\ntype_fader2 = 0\r\n',
      );
      final (rig, _) = effectsRig(ShowEnv(root));
      expect(rig.masters, {
        1: [5, 19],
      });
    });

    test('sends the player the slots and the rig, keeps the settings, and starts all off', () {
      final player = _Player();
      final fx = EffectsControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player);
      final info = fx.set(2, const FxSlot(kind: 'circle', group: 'movers', rate: 8, size: 0.7, spread: 0.5, on: true));
      expect(info.playing, isTrue);
      expect(info.slots[2].on, isTrue);
      expect(player.sent.last.$1[2].kind, 'circle');
      expect(player.sent.last.$2?.heads.length, 3, reason: 'the first send carries the rig');

      fx.set(2, info.slots[2].copyWith(size: 0.2));
      expect(player.sent.last.$2, isNull, reason: 'the player has it already');

      final saved = jsonDecode(File(p.join(settings, 'effects.json')).readAsStringSync()) as Map<String, Object?>;
      expect(((saved['slots'] as List)[2] as Map)['on'], isFalse, reason: 'on is never saved');

      final again = EffectsControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player);
      expect(again.slots[2], const FxSlot(id: 'fx_03', kind: 'circle', group: 'movers', rate: 8, size: 0.2, spread: 0.5));

      fx.off();
      expect(player.sent.last.$1.any((s) => s.on), isFalse);
      expect(() => fx.set(8, const FxSlot()), throwsA(isA<ToolError>()));
    });

    test('migrates legacy effects, preserving the controller and hotkey target when moved or deleted', () {
      final player = _Player();
      Directory(settings).createSync(recursive: true);
      File(p.join(settings, 'effects.json')).writeAsStringSync(
        jsonEncode({
          'slots': [const FxSlot(kind: 'circle', on: true).toJson(), const FxSlot(kind: 'pulse').toJson()],
        }),
      );
      final fx = EffectsControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player);
      final cues = CueControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player, effects: () => fx);
      expect(fx.slots.map((s) => s.id), List.generate(8, (i) => fxSlotId(i + 1)));
      expect(fx.slots.first.on, isFalse);
      cues.save([], [const Hotkey(key: 'a', does: 'effect', effectId: 'fx_01')]);
      final order = fx.slots.map((s) => s.id).toList().reversed.toList();
      fx.reorder(order);
      cues.press('a');
      expect(fx.slots.last.on, isTrue);
      expect(fx.legacyBank[0]?.kind, 'circle');
      fx.set(0, const FxSlot(kind: 'pan', on: true));
      expect(fx.slots.last.kind, 'pan');
      fx.delete('fx_01');
      expect(player.sent.last.$1.any((s) => s.on), isFalse);
      expect(fx.legacyBank[0], isNull);
      expect(() => cues.press('a'), throwsA(isA<ToolError>()));
      expect(() => fx.set(0, const FxSlot()), throwsA(isA<ToolError>()));
      final added = fx.add().slots.last.id;
      expect(added, 'fx_09');
      for (final slot in fx.slots) {
        fx.delete(slot.id);
      }
      final restarted = EffectsControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player);
      expect(restarted.slots, isEmpty);
      expect(restarted.add().slots.single.id, 'fx_10');
    });

    test('a knob turned: the player has each change at once, the file once the knob stops', () async {
      final player = _Player();
      final fx = EffectsControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player);
      final file = File(p.join(settings, 'effects.json'));
      for (final size in [0.1, 0.2, 0.3]) {
        fx.change(1, (s) => s.copyWith(size: size));
      }
      expect(player.sent.length, 3);
      expect(player.sent.first.$2?.heads.length, 3, reason: 'the first send carries the rig');
      expect(player.sent.last.$1[1].size, 0.3);
      expect(file.existsSync(), isFalse);
      await Future<void>.delayed(const Duration(milliseconds: 1300));
      final saved = jsonDecode(file.readAsStringSync()) as Map<String, Object?>;
      expect(((saved['slots'] as List)[1] as Map)['size'], 0.3);
      // on and off: sent, never saved
      file.deleteSync();
      fx.change(1, (s) => s.copyWith(on: !s.on));
      expect(player.sent.last.$1[1].on, isTrue);
      fx.change(9, (s) => s.copyWith(on: true));
      await Future<void>.delayed(const Duration(milliseconds: 1300));
      expect(file.existsSync(), isFalse);
    });

    test('a player that starts again is sent the rig again', () {
      final player = _Player()..playing = false;
      final fx = EffectsControl(show: () => ShowEnv(root), settingsFolder: settings, player: () => player);
      final info = fx.set(0, const FxSlot(on: true));
      expect(info.playing, isFalse);
      expect(player.sent, isEmpty);
      player.playing = true;
      fx.playerStarted();
      expect(player.sent.single.$1[0].on, isTrue);
      expect(player.sent.single.$2, isNotNull);
    });
  });
}
