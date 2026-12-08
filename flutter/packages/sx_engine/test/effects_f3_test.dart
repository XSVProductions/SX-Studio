import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/src/viz/frame.dart';
import 'package:sx_engine/src/viz/profile.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  group('F3.1 two-colour palette chases, zoom/prism waves, and grouping', () {
    test('palette chase blends Tonight Color and White with no rainbow, and snaps colour-wheel movers', () {
      const rig = FxRig(
        heads: [
          FxHead(id: 'up1', red: [0], green: [1], blue: [2], white: [3]),
          FxHead(id: 'm1', pan: 10, tilt: 11, dim: 12, colourWheel: 13, colourWheelOpen: 1, colourWheelTonight: 21),
        ],
        groups: {
          'all': [0, 1],
        },
        tonightsHex: 'ff3fa4', // blush pink
      );

      // Beat 0: ph = 0 -> Tonight's Color (blush pink: R=255, G=63, B=164, W=0; mover wheel = 21)
      final f0 = Uint8List(512)
        ..[0] = 200
        ..[12] = 200
        ..[13] = 1;
      applyEffects(f0, 0, rig, const [FxSlot(kind: 'palette', group: 'all', rate: 4, size: 1, on: true)]);
      expect(f0[0], 200);
      expect(f0[1], lessThan(60), reason: 'no rainbow green surge at Tonight Color phase');
      expect(f0[2], greaterThan(100));
      expect(f0[3], 0);
      expect(f0[13], 21);

      // Beat 2: ph = 0.5 -> Clean White (R=G=B=W=200; mover wheel = 1 Open/White)
      final f2 = Uint8List(512)
        ..[0] = 200
        ..[12] = 200
        ..[13] = 21;
      applyEffects(f2, 2, rig, const [FxSlot(kind: 'palette', group: 'all', rate: 4, size: 1, on: true)]);
      expect([f2[0], f2[1], f2[2], f2[3]], [200, 200, 200, 200]);
      expect(f2[13], 1);

      // Dark head stays dark, and protected colour channels are untouched
      final dark = Uint8List(512);
      applyEffects(dark, 0, rig, const [FxSlot(kind: 'palette', group: 'all', rate: 4, size: 1, on: true)]);
      expect(dark.every((b) => b == 0), isTrue);

      final locked = Uint8List(512)
        ..[0] = 200
        ..[12] = 200
        ..[13] = 5;
      applyEffects(
        locked,
        0,
        rig,
        const [FxSlot(kind: 'palette', group: 'all', rate: 4, size: 1, on: true)],
        protectedColours: const {0, 13},
      );
      expect(locked[0], 200);
      expect(locked[2], 0);
      expect(locked[13], 5);
    });

    test('zoom wave sweeps smoothly around scene zoom and prism wave steps prismOn/prismOff', () {
      const rig = FxRig(
        heads: [
          FxHead(id: 'm1', pan: 0, tilt: 1, zoom: 2, prism: 3, prismOn: 140, prismOff: 0),
          FxHead(id: 'm2', pan: 10, tilt: 11, zoom: 12, prism: 13, prismOn: 140, prismOff: 0),
        ],
        groups: {
          'movers': [0, 1],
        },
      );

      // Zoom wave at beat 0 (ph=0 -> lo) vs beat 2 (ph=0.5 -> hi)
      final z0 = Uint8List(512)
        ..[2] = 0
        ..[12] = 240;
      applyEffects(z0, 0, rig, const [FxSlot(kind: 'zoom', group: 'movers', rate: 4, size: 1, spread: 0, on: true)]);
      expect(z0[2], 0);
      expect(z0[12], 0);

      final z2 = Uint8List(512)
        ..[2] = 0
        ..[12] = 240;
      applyEffects(z2, 2, rig, const [FxSlot(kind: 'zoom', group: 'movers', rate: 4, size: 1, spread: 0, on: true)]);
      expect(z2[2], 255);
      expect(z2[12], 255);

      // Prism wave with spread 1 and duty 0.5: head 0 (ph=0 < 0.5 -> ON), head 1 (ph=0.5 -> OFF)
      final p0 = Uint8List(512);
      applyEffects(p0, 0, rig, const [FxSlot(kind: 'prism', group: 'movers', rate: 4, size: 0.5, spread: 1, on: true)]);
      expect(p0[3], 140);
      expect(p0[13], 0);

      final p2 = Uint8List(512);
      applyEffects(p2, 2, rig, const [FxSlot(kind: 'prism', group: 'movers', rate: 4, size: 0.5, spread: 1, on: true)]);
      expect(p2[3], 0);
      expect(p2[13], 140);
    });

    test('Odd, Even, Wings, and Blocks grouping work cleanly and exclude parked heads before spread maths', () {
      final rig = FxRig(
        heads: [for (var i = 0; i < 6; i++) FxHead(id: 'h$i', dim: i)],
        groups: const {
          'all': [0, 1, 2, 3, 4, 5],
        },
      );
      Uint8List lit() => Uint8List(512)..fillRange(0, 6, 200);

      // Odd: modulates only indices 0, 2, 4 (at beat 2, ph=0.5 -> dim 0); even heads untouched (200)
      final fOdd = lit();
      applyEffects(fOdd, 2, rig, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, spread: 0, grouping: 'odd', on: true)]);
      expect(fOdd.sublist(0, 6), [0, 200, 0, 200, 0, 200]);

      // Even: modulates only indices 1, 3, 5
      final fEven = lit();
      applyEffects(fEven, 2, rig, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, spread: 0, grouping: 'even', on: true)]);
      expect(fEven.sublist(0, 6), [200, 0, 200, 0, 200, 0]);

      // Wings with spread 1: symmetric pairs (0==5, 1==4, 2==3)
      final fWings = lit();
      applyEffects(fWings, 0, rig, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, spread: 1, grouping: 'wings', on: true)]);
      expect(fWings[0], fWings[5]);
      expect(fWings[1], fWings[4]);
      expect(fWings[2], fWings[3]);
      expect(fWings[0], isNot(fWings[1]));

      // Blocks of 2 with spread 1: (0==1), (2==3), (4==5)
      final fBlocks = lit();
      applyEffects(fBlocks, 0, rig, const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, spread: 1, grouping: 'blocks', blockSize: 2, on: true)]);
      expect(fBlocks[0], fBlocks[1]);
      expect(fBlocks[2], fBlocks[3]);
      expect(fBlocks[4], fBlocks[5]);
      expect(fBlocks[0], isNot(fBlocks[2]));

      // Park h1 -> remaining 5 active heads [h0, h2, h3, h4, h5] rebalance Wings so h0 pairs with h5 and h2 pairs with h4!
      final fParked = lit();
      applyEffects(
        fParked,
        0,
        rig,
        const [FxSlot(kind: 'pulse', group: 'all', rate: 4, size: 1, spread: 1, grouping: 'wings', on: true)],
        parkedIds: const {'h1'},
      );
      expect(fParked[0], fParked[5]);
      expect(fParked[2], fParked[4]);
      expect(fParked[1], 200, reason: 'parked head was skipped by applyEffects (and parked to 0 by GigSafetyLayer)');
    });
  });

  group('F3.2 2D pixel mapping, audio pulses, and 3D per-cell binary frames', () {
    test('px_wipe, px_chase, and px_audio drive per-cell RGB across mapped 2D coordinates', () {
      const bar = FxHead(id: 'bar1', dim: 0, red: [1, 4, 7, 10], green: [2, 5, 8, 11], blue: [3, 6, 9, 12]);
      final layout = const PixelFixtureLayout(fixtureId: 'bar1', shape: 'bar', x: 0.5, y: 0.5, width: 1.0, height: 0.1);
      final rig = FxRig(
        heads: const [bar],
        groups: const {
          'pixels': [0],
        },
        tonightsHex: '0044ff', // deep blue
        pixelCells: {'bar1': layout.cellPositions(4)},
      );

      // Wipe mid-first-half (beat 1 of 4 -> p=0.25 -> front at x=0.5): left cells Tonight Blue, right cells White
      final wipe = Uint8List(512)..[0] = 255;
      applyEffects(wipe, 1, rig, const [FxSlot(kind: 'px_wipe', group: 'pixels', rate: 4, size: 1, spread: 1, pixelDirection: 'lr', on: true)]);
      expect(wipe[1], lessThan(30), reason: 'cell 0 at x=0 is Tonight Blue (low red)');
      expect(wipe[3], greaterThan(220), reason: 'cell 0 at x=0 has full blue');
      expect(wipe[10], greaterThan(220), reason: 'cell 3 at x=1 is still White (high red)');
      expect(wipe[11], greaterThan(220));
      expect(wipe[12], greaterThan(220));

      // Chase produces spatially distinct cell intensities
      final chase = Uint8List(512)..[0] = 255;
      applyEffects(chase, 0, rig, const [FxSlot(kind: 'px_chase', group: 'pixels', rate: 4, size: 1, spread: 0, pixelDirection: 'lr', on: true)]);
      expect(chase[3], greaterThan(chase[9]));

      // Audio pulse responds to PlayerCore AudioLevelCommand (low audio vs loud audio)
      final core = PlayerCore(PlayerFiles({'bar1': 1}));
      core.apply(EffectsCommand(const [FxSlot(kind: 'px_audio', group: 'pixels', rate: 4, size: 1, spread: 0, pixelDirection: 'lr', on: true)], rig), 0);
      final quiet = Uint8List(512)..[0] = 255;
      applyEffects(quiet, 0, rig, const [FxSlot(kind: 'px_audio', group: 'pixels', rate: 4, size: 1, on: true)], audioLevel: 0.1);
      final loud = Uint8List(512)..[0] = 255;
      applyEffects(loud, 0, rig, const [FxSlot(kind: 'px_audio', group: 'pixels', rate: 4, size: 1, on: true)], audioLevel: 0.95);
      expect(loud[12], greaterThan(quiet[12]), reason: 'high audio level lights far cells along the bar');
      expect(loud[12], greaterThan(180));
      expect(quiet[12], lessThan(20));

      // PlayerCore.status() has no extra keys when effects are off (parity safe)
      final idleCore = PlayerCore(PlayerFiles(const {}));
      final st = idleCore.status();
      expect(st.containsKey('pixelMap'), isFalse);
      expect(st.containsKey('audioLevel'), isFalse);
      expect(st.containsKey('safety'), isFalse);
      core.apply(const AudioLevelCommand(-10), 100);
    });

    test('VizProfile and encodeVizFrame stream per-cell RGB in v1 pixel tail while keeping single-cell frames unchanged', () {
      const tubeProfileText = '''
Channel = dimmer
Channel = red
Channel = green
Channel = blue
Channel = red
Channel = green
Channel = blue
Channel = red
Channel = green
Channel = blue
Channel = red
Channel = green
Channel = blue
''';
      final tube = VizProfile.parse('Astera Titan Tube', const LineSplitter().convert(tubeProfileText));
      expect(tube.pixelCellCount, 4);
      expect(tube.pixelShape, 'tube');
      expect(tube.modelJson('tube')['pixelShape'], 'tube');

      const singleText = 'Channel = dimmer\nChannel = red\nChannel = green\nChannel = blue\n';
      final single = VizProfile.parse('SlimPAR', const LineSplitter().convert(singleText));
      expect(single.pixelCellCount, 1);
      expect(single.pixelShape, isNull);
      expect(single.modelJson('par').containsKey('pixelShape'), isFalse);

      final dmx = Uint8List(512)
        ..[0] = 255
        ..[1] =
            255 // cell 0 red
        ..[5] =
            255 // cell 1 green
        ..[9] =
            255 // cell 2 blue
        ..[10] = 255
        ..[11] = 255
        ..[12] = 255; // cell 3 white
      final clock = VizShutterClock();
      final tubeState = tube.decode(dmx, 1, true, clock, 100);
      expect(tubeState.pixels, [255, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255]);

      final singleState = single.decode(dmx, 1, true, clock, 100);
      expect(singleState.pixels, isEmpty);

      // Single-cell frame -> header flags == 0, exact 32 + 64 bytes
      final legacyBytes = encodeVizFrame(sequence: 1, clockMs: 100, generation: 1, patchRevision: 1, states: [singleState]);
      expect(legacyBytes.length, 32 + 64);
      expect(ByteData.sublistView(legacyBytes).getUint16(6, Endian.little), 0);

      // Multi-cell frame -> header flags == VizHeaderFlags.pixels (1) + exact tail
      final pxBytes = encodeVizFrame(sequence: 2, clockMs: 200, generation: 1, patchRevision: 1, states: [singleState, tubeState]);
      final view = ByteData.sublistView(pxBytes);
      expect(view.getUint16(6, Endian.little), VizHeaderFlags.pixels);
      final tailAt = 32 + 2 * 64;
      expect(pxBytes.length, tailAt + 2 + 4 + 4 * 3);
      expect(view.getUint16(tailAt, Endian.little), 1); // 1 entry
      expect(view.getUint16(tailAt + 2, Endian.little), 1); // slotIndex 1 (tubeState)
      expect(view.getUint16(tailAt + 4, Endian.little), 4); // 4 cells
      expect(pxBytes.sublist(tailAt + 6), [255, 0, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255]);
    });

    test('pixel-map HTTP routes persist per project, work on phone, and never write show files', () async {
      final tmp = Directory.systemTemp.createTempSync('sx_f3_routes_');
      addTearDown(() => tmp.deleteSync(recursive: true));
      final show = p.join(tmp.path, 'show');
      final cfg = p.join(tmp.path, 'cfg');
      Directory(p.join(show, 'Live')).createSync(recursive: true);
      Directory(p.join(show, 'scenes')).createSync(recursive: true);
      Directory(p.join(show, 'fixtures')).createSync(recursive: true);
      File(p.join(show, 'Live', 'live.ini')).writeAsStringSync('[live]\n');
      File(p.join(show, 'fixtures', 'LED_TUBE.txt')).writeAsStringSync(
        'Channel = dimmer\n'
        'Channel = red\nChannel = green\nChannel = blue\n'
        'Channel = red\nChannel = green\nChannel = blue\n'
        'Channel = red\nChannel = green\nChannel = blue\n'
        'Channel = red\nChannel = green\nChannel = blue\n',
      );
      File(p.join(show, 'fixtures', 'UPLIGHT_RING.txt')).writeAsStringSync(
        'Channel = red\nChannel = green\nChannel = blue\n'
        'Channel = red\nChannel = green\nChannel = blue\n'
        'Channel = red\nChannel = green\nChannel = blue\n'
        'Channel = red\nChannel = green\nChannel = blue\n',
      );
      File(p.join(show, 'fixtures.ini')).writeAsStringSync(
        '[Fixture1]\naddress = 1\nid = 10\nmodel = LED_TUBE\nname = Tube L\nquantity = 1\n'
        '[Fixture2]\naddress = 20\nid = 20\nmodel = UPLIGHT_RING\nname = Ring 1\nquantity = 1\n',
      );

      final engine = Engine(EngineConfig(port: 0, phonePort: 0, token: 'secret', showPath: show, settingsDir: cfg, dmx: const FakeDmxSpec()));
      await engine.start();
      addTearDown(engine.stop);
      engine.phones.setOn(true);
      engine.phones.newPin();
      final phoneKey = engine.phones.pair(engine.phones.pin);
      await engine.setPhoneListener(true);

      final laptop = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'secret');
      final phone = SxClient(Uri.parse('http://127.0.0.1:${engine.phonePort}'), token: phoneKey);
      addTearDown(() {
        laptop.close();
        phone.close();
      });

      final initial = await phone.pixelMap();
      expect(initial.fixtures.length, 2);
      expect(initial.fixtures[0].layout.shape, 'tube');
      expect(initial.fixtures[1].layout.shape, 'ring');

      final edited = [initial.fixtures[0].layout.copyWith(x: 0.25, y: 0.4, reverse: true), initial.fixtures[1].layout.copyWith(x: 0.75, y: 0.6)];
      final saved = await phone.pixelMapSave(layouts: edited, includeSingleCell: false, baseRevision: initial.revision);
      expect(saved.fixtures[0].layout.x, closeTo(0.25, 0.001));
      expect(saved.fixtures[0].layout.reverse, isTrue);

      // Saved in settingsDir (workspace preferences), NOT inside show folder!
      expect(File(p.join(cfg, 'pixel_map.json')).existsSync(), isTrue);
      expect(File(p.join(show, 'pixel_map.json')).existsSync(), isFalse);

      // Effects info exposes the Multi-cell pixels group
      final fxInfo = await laptop.effects();
      expect(fxInfo.groups.any((g) => g.key == 'pixels' && g.pixels), isTrue);

      // Reset restores auto layout
      final reset = await laptop.pixelMapReset(includeSingleCell: false, baseRevision: saved.revision);
      expect(reset.fixtures[0].layout.reverse, isFalse);
    });
  });
}
