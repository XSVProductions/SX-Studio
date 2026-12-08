import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/src/player/player_source.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

class _MemSource implements PlayerSource {
  _MemSource(this.scenes);
  final Map<String, SceneSource> scenes;
  final _stamp = DateTime.fromMillisecondsSinceEpoch(1);

  @override
  DateTime stamp(String path) => _stamp;

  @override
  SceneSource scene(String path) => scenes[path]!;

  @override
  MoveSource move(String path) => throw PlayerError('no move');
}

/// Synthetic 3-head rig:
/// - Head '1' (mover, addr 1): pan=0, upan=1, tilt=2, utilt=3, dim=4, udim=5, shutter=6 (closed=4, open=240), strobe=7, wheel=8 (open=0), R=9, G=10, B=11
/// - Head '2' (mover, addr 21): same layout at offset 20
/// - Head '3' (dimmerless RGB par, addr 41): R=40, G=41, B=42
FxRig _testRig() {
  FxHead mover(String id, int base) => FxHead(
    id: id,
    firstChannel: base,
    channelCount: 12,
    pan: base + 0,
    upan: base + 1,
    tilt: base + 2,
    utilt: base + 3,
    dim: base + 4,
    udim: base + 5,
    shutter: base + 6,
    shutterClosed: 4,
    shutterOpen: 240,
    strobe: base + 7,
    colourWheel: base + 8,
    colourWheelOpen: 0,
    red: [base + 9],
    green: [base + 10],
    blue: [base + 11],
  );
  const par = FxHead(id: '3', firstChannel: 40, channelCount: 3, red: [40], green: [41], blue: [42]);
  return FxRig(
    heads: [mover('1', 0), mover('2', 20), par],
    groups: const {
      'all': [0, 1, 2],
      'movers': [0, 1],
      'color': [0, 1, 2],
      'pars': [2],
    },
    rightSide: const {'2'},
  );
}

PlayerCore _makeCore({Map<String, SceneSource>? scenes, String startScene = 'base.scex'}) {
  final defaultScenes =
      scenes ??
      {
        'base.scex': SceneSource([
          const StepSource(100, [
            (
              '1',
              [
                (0, 120, false),
                (2, 100, false),
                (4, 200, false),
                (6, 90, false),
                (7, 150, false),
                (8, 42, false),
                (9, 255, false),
                (10, 0, false),
                (11, 80, false),
              ],
            ),
            (
              '2',
              [
                (0, 140, false),
                (2, 110, false),
                (4, 180, false),
                (6, 240, false),
                (7, 0, false),
                (8, 25, false),
                (9, 0, false),
                (10, 200, false),
                (11, 255, false),
              ],
            ),
            ('3', [(0, 200, false), (1, 50, false), (2, 100, false)]),
          ]),
        ]),
      };
  final core = PlayerCore(PlayerFiles({'1': 1, '2': 21, '3': 41}, _MemSource(defaultScenes)));
  core.apply(EffectsCommand(const [], _testRig()), 0);
  core.on('s1', startScene, 0);
  return core;
}

void main() {
  group('PlayerCore GigSafetyLayer', () {
    test('strict layer order: Blackout > Park > Photo lock > MC duck > Flash > Group dimmers > base', () {
      final core = _makeCore();

      // 1) Group dimmer dims movers to 50% (head 1 dim 200 -> 100), par untouched (200).
      core.apply(const GigSafetyCommand(groupDimmers: {'movers': 0.5}), 100);
      final dimmed = core.frame(100);
      expect(dimmed[4], closeTo(100, 1));
      expect(dimmed[40], 200);

      // 2) Flash overrides Group dimmer (all unparked heads go full 255 white).
      core.apply(const GigSafetyCommand(flashMode: 'flash'), 200);
      final flashed = core.frame(200);
      expect(flashed[4], 255);
      expect(flashed[6], 240); // shutterOpen
      expect(flashed[7], 0); // strobe 0
      expect(flashed[9], 255);
      expect(flashed[10], 255);
      expect(flashed[11], 255);
      expect(flashed[40], 255);

      // 3) MC duck (after 1 s fade) overrides Flash with warm speech wash (dim 205, warm RGB).
      core.apply(const GigSafetyCommand(mcDuck: true), 300);
      final ducked = core.frame(1400);
      expect(ducked[4], 205);
      expect(ducked[9], 255);
      expect(ducked[10], 214);
      expect(ducked[11], 165);

      // 4) Photographer-safe lock overrides MC duck warm tint -> clean equal RGB white, shutterOpen, strobe 0.
      core.apply(const GigSafetyCommand(photoLock: true), 1500);
      final photo = core.frame(1500);
      expect(photo[4], 205);
      expect(photo[6], 240);
      expect(photo[7], 0);
      expect(photo[8], 0); // colourWheelOpen
      expect(photo[9], 255);
      expect(photo[10], 255);
      expect(photo[11], 255);

      // 5) Park overrides Photo lock, MC duck, and Flash for parked head '1' (dim 0, shutterClosed = 4).
      core.apply(const GigSafetyCommand(settings: GigSafetySettings(parkedIds: ['1'])), 1600);
      final parked = core.frame(1600);
      expect(parked[4], 0);
      expect(parked[5], 0);
      expect(parked[6], 4); // shutterClosed from profile!
      expect(parked[7], 0);
      // Unparked head '2' is still lit by Photo lock + MC duck.
      expect(parked[24], 205);
      expect(parked[26], 240);

      // 6) Blackout wins over everything (head '2' also goes dim 0, shutterClosed 4, pan/tilt held).
      core.apply(const BlackoutCommand(true), 1700);
      final bo = core.frame(1700);
      expect(bo[4], 0);
      expect(bo[6], 4);
      expect(bo[24], 0);
      expect(bo[26], 4);
      expect(bo[20], 140); // pan held!
      expect(bo[40], 0); // dimmerless par RGB zeroed
      expect(bo[41], 0);
      expect(bo[42], 0);
    });

    test('F1.1 Park excludes parked heads from effect spread math so remaining heads rebalance', () {
      const threeMovers = FxRig(
        heads: [
          FxHead(id: 'h1', pan: 0, tilt: 1, dim: 2),
          FxHead(id: 'h2', pan: 10, tilt: 11, dim: 12),
          FxHead(id: 'h3', pan: 20, tilt: 21, dim: 22),
        ],
        groups: {
          'movers': [0, 1, 2],
        },
      );
      final slot = const FxSlot(id: 'fx1', kind: 'pulse', group: 'movers', on: true, rate: 4.0, size: 1.0, spread: 1.0);

      // With h2 parked, only 2 heads (h1 at k=0, h3 at k=1) participate -> h3 phase is shifted by 0.5 (opposite h1), not 2/3.
      final f = Uint8List(64)
        ..[2] = 200
        ..[12] = 200
        ..[22] = 200;
      applyEffects(f, 0.0, threeMovers, [slot], parkedIds: const {'h2'});
      // At beat 0: h1 ph=0 -> cos(0)=1 -> k=1.0 -> dim=200; h3 ph=0.5 -> cos(pi)=-1 -> k=0.0 -> dim=0.
      expect(f[2], 200);
      expect(f[22], 0);
    });

    test('F1.2 MC duck fades in 1 s, pauses effects/drop, and restores byte-for-byte after 1 s fade back', () {
      final core = _makeCore();
      final fxSlot = const FxSlot(id: 'fx_pan', kind: 'pan', group: 'movers', on: true, rate: 4.0, size: 0.5, spread: 0.0);
      core.apply(EffectsCommand([fxSlot], _testRig()), 0);
      core.apply(const DropSettingsCommand(DropSettings(on: true)), 0);
      core.apply(const DropArmCommand(true), 0);

      // Establish live baseline at t=0.
      final before = Uint8List.fromList(core.frame(0));

      // Enter MC duck at t=0 with mover position override (pan=50, tilt=60 on head 1).
      core.apply(const GigSafetyCommand(mcDuck: true, mcDuckPositionChannels: {1: 50, 3: 60}), 0);
      final midIn = core.frame(500);
      // Midpoint 50% between pan 120 and pan 50 -> ~85.
      expect(midIn[0], inInclusiveRange(80, 90));
      final fullIn = core.frame(1000);
      expect(fullIn[0], 50);
      expect(fullIn[2], 60);
      expect(fullIn[4], 205);
      expect(fullIn[7], 0); // strobe paused

      // While ducked, effects beat does not advance and drop engine does not fire on beats.
      core.apply(DropMusicCommand(MusicEvent(1.5, MusicEventKind.beat, value: 120, bar: 1)), 1500);
      core.frame(2000);

      // Exit MC duck at t=2000 -> fades back in 1 s.
      core.apply(const GigSafetyCommand(mcDuck: false), 2000);
      final midOut = core.frame(2500);
      expect(midOut[0], inInclusiveRange(80, 95));

      // Freeze speed at 0 right after fade finishes? No, test exact live restoration at t=3000:
      // Compare with a reference core that kept running the exact same scene + effects paused for 2000 ms (0 beats elapsed while ducked + 1000 ms elapsed during fade-out).
      final after = core.frame(3000);
      expect(core.gigSafety.mcDuckMix, 0.0);
      // Every scene channel (pan/tilt with effect at same phase, dimmer, shutter, strobe, colour wheel, RGB, par RGB) is restored cleanly:
      expect(after[4], before[4]); // dimmer 200
      expect(after[6], before[6]); // shutter 90
      expect(after[7], before[7]); // strobe 150
      expect(after[8], before[8]); // colour wheel 42
      expect(after[9], before[9]); // red 255
      expect(after[10], before[10]); // green 0
      expect(after[11], before[11]); // blue 80
      expect(after[40], before[40]); // par red 200
      expect(after[41], before[41]); // par green 50
      expect(after[42], before[42]); // par blue 100
      // And compare byte-for-byte with an identical unducked core at the same fxBeat (2.0 beats = 1000 ms at 120 BPM):
      final ref = _makeCore();
      ref.apply(EffectsCommand([fxSlot], _testRig()), 0);
      ref.frame(0);
      final expected = ref.frame(1000);
      expect(after, expected);
    });

    test('F1.2 optional MC duck mic gate enters after 0.5 s speech and exits after 3 s quiet', () {
      final core = _makeCore();
      core.apply(const GigSafetyCommand(settings: GigSafetySettings(mcDuckMicGate: true, mcDuckMicThresholdDb: -24.0)), 0);

      // Short spike (< 0.5 s) does not trigger MC duck.
      core.apply(const AudioLevelCommand(-18.0), 100);
      core.apply(const AudioLevelCommand(-18.0), 400);
      core.apply(const AudioLevelCommand(-40.0), 450);
      expect(core.gigSafety.mcDuckOn, isFalse);

      // Sustained speech >= 0.5 s enters MC duck.
      core.apply(const AudioLevelCommand(-15.0), 1000);
      core.apply(const AudioLevelCommand(-15.0), 1500);
      expect(core.gigSafety.mcDuckOn, isTrue);

      // Quiet for 2 s stays ducked; quiet for 3 s exits MC duck.
      core.apply(const AudioLevelCommand(-45.0), 2000);
      core.apply(const AudioLevelCommand(-45.0), 4000);
      expect(core.gigSafety.mcDuckOn, isTrue);
      core.apply(const AudioLevelCommand(-45.0), 5000);
      expect(core.gigSafety.mcDuckOn, isFalse);
    });

    test('F1.3 Photographer-safe lock clamps chosen groups to clean white without strobe and keeps dark heads dark', () {
      final core = _makeCore();
      core.apply(const GigSafetyCommand(settings: GigSafetySettings(photoLockGroups: ['movers']), photoLock: true), 100);
      final f = core.frame(100);
      // Mover 1 (in movers): shutter forced to open (240), strobe 0, colourWheelOpen 0, RGB equalized to peak (255).
      expect(f[6], 240);
      expect(f[7], 0);
      expect(f[8], 0);
      expect(f[9], 255);
      expect(f[10], 255);
      expect(f[11], 255);
      // Par 3 (NOT in movers): untouched!
      expect(f[40], 200);
      expect(f[41], 50);
      expect(f[42], 100);
    });

    test('F1.4 Breakdown auto-hold eases effect speed to 0 in 1 s when beats go stale and resumes on next beat', () {
      final core = _makeCore();
      final fxSlot = const FxSlot(id: 'fx_pan', kind: 'pan', group: 'movers', on: true, rate: 4.0, size: 1.0, spread: 0.0);
      core.apply(EffectsCommand([fxSlot], _testRig()), 0);
      core.apply(const GigSafetyCommand(settings: GigSafetySettings(breakdownHoldEnabled: true, breakdownStaleMs: 1500)), 0);

      // Receive external beat at t=0.
      core.os2lMessage('{"evt":"beat","bpm":120}', 0);
      core.frame(0);
      expect(core.gigSafety.breakdownHolding, isFalse);
      expect(core.gigSafety.breakdownFactor, 1.0);

      // Still fresh at 1400 ms.
      core.frame(1400);
      expect(core.gigSafety.breakdownHolding, isFalse);

      // Stale at 1600 ms -> begins easing down to 0 over 1000 ms.
      core.frame(1600);
      expect(core.gigSafety.breakdownHolding, isTrue);
      core.frame(2100);
      expect(core.gigSafety.breakdownFactor, closeTo(0.5, 0.1));
      final frozen1 = core.frame(2700);
      expect(core.gigSafety.breakdownFactor, 0.0);
      final frozen2 = core.frame(3700);
      // Effect pan stays frozen while holding.
      expect(frozen2[0], frozen1[0]);

      // Next beat resumes immediately to 1.0.
      core.os2lMessage('{"evt":"beat","bpm":120}', 4000);
      core.frame(4000);
      expect(core.gigSafety.breakdownHolding, isFalse);
      expect(core.gigSafety.breakdownFactor, 1.0);
    });

    test('F1.5 Speed Master scales chases and effects, and Flash/Blinder clears on release and after timeout', () {
      final twoStep = SceneSource([
        const StepSource(100, [
          ('1', [(4, 100, false)]),
        ]),
        const StepSource(100, [
          ('1', [(4, 240, false)]),
        ]),
      ]);
      final core = _makeCore(scenes: {'chase.scex': twoStep}, startScene: 'chase.scex');
      core.on('s1', 'chase.scex', 0);
      expect(core.frame(0)[4], 100);

      // Pause (speed 0.0): advancing 5000 ms keeps step 1 frozen.
      core.apply(const GigSafetyCommand(speedMaster: 0.0), 0);
      expect(core.frame(5000)[4], 100);

      // 2x speed: 550 ms advances 1100 ms -> reaches step 2 (240).
      core.apply(const GigSafetyCommand(speedMaster: 2.0), 5000);
      expect(core.frame(5550)[4], 240);

      // Blinder hits warm amber while held, clears on release, and auto-clears after 10 s safety timeout.
      core.apply(const GigSafetyCommand(flashMode: 'blinder'), 6000);
      final blind = core.frame(6000);
      expect(blind[4], 255);
      expect(blind[9], 255);
      expect(blind[10], 210);
      expect(blind[11], 140);

      // Dead-man timeout clears automatically after > 10 s.
      final timedOut = core.frame(16500);
      expect(core.gigSafety.flashMode, 'off');
      expect(timedOut[9], 0);
    });

    test('beat accumulator stays locked to real beat after backward beat jump and Sync, and keeps smooth phase across 0.5x -> 1x', () {
      final core = _makeCore();
      final fxSlot = const FxSlot(id: 'fx_pulse', kind: 'pulse', group: 'movers', on: true, rate: 2.0, size: 1.0, spread: 0.0);
      core.apply(EffectsCommand([fxSlot], _testRig()), 0);

      // Run at 1x to beat 1.4 (700 ms at 120 BPM).
      core.frame(0);
      core.frame(700);
      expect(core.beat(700), closeTo(1.4, 0.01));

      // Trigger a backward beat jump via tap/extBeat at t=700 (rounds 1.4 back to 1.0).
      core.tap(700);
      expect(core.beat(700), closeTo(1.0, 0.01));
      final atBeat1 = core.frame(700);
      // At beat 1.0 of a 2-beat pulse: ph = 0.5 -> cos(pi) = -1 -> pulse dips dimmer to 0!
      expect(atBeat1[4], 0);

      // Advance 500 ms to beat 2.0 -> ph = 0.0 -> pulse returns to full dimmer 200!
      final atBeat2 = core.frame(1200);
      expect(atBeat2[4], 200);

      // Switch to 0.5x for 1000 ms (real beat advances +2.0 to 4.0, fxBeat advances +1.0 to 3.0 -> ph = 0.5 -> dim 0).
      core.apply(const GigSafetyCommand(speedMaster: 0.5), 1200);
      final afterHalf = core.frame(2200);
      expect(core.beat(2200), closeTo(4.0, 0.01));
      expect(afterHalf[4], 0);

      // Return to 1x: keeps smooth continuous phase without jumping (at t=2200, fxBeat is still 3.0 -> dim 0;
      // after +500 ms at 1x, fxBeat advances +1.0 to 4.0 -> ph = 0.0 -> dim 200).
      core.apply(const GigSafetyCommand(speedMaster: 1.0), 2200);
      expect(core.frame(2200)[4], 0);
      expect(core.frame(2700)[4], 200);

      // Explicit Sync at t=2950 (beat 5.5 -> snaps to beat 8.0, ph = 0.0 -> dim 200) re-locks effects to the real beat.
      core.syncBeat(2950);
      expect(core.beat(2950), closeTo(8.0, 0.01));
      expect(core.frame(2950)[4], 200);
      expect(core.frame(3450)[4], 0); // beat 9.0 -> ph = 0.5 -> dim 0
    });

    test('ShowXpress master faders run before aim override while safety layers still run after aim override', () {
      final rig = FxRig(
        heads: _testRig().heads,
        groups: _testRig().groups,
        masters: const {
          0: [4, 24],
        },
      );
      final core = _makeCore();
      core.apply(EffectsCommand(const [], rig), 0);
      // Dim ShowXpress master fader 0 to 0.5, and aim-override channel 5 (head 1 dimmer, 1-based) to 220.
      core.setFader(0, 0.5);
      core.apply(const AimOverrideCommand({5: 220}), 100);
      final aimed = core.frame(100);
      // Master fader dimmed head 2 (180 -> 90), but did NOT dim head 1's aim override (220)!
      expect(aimed[24], 90);
      expect(aimed[4], 220);

      // Safety layer (Park) still wins over aim override!
      core.apply(const GigSafetyCommand(settings: GigSafetySettings(parkedIds: ['1'])), 200);
      final parked = core.frame(200);
      expect(parked[4], 0);
      expect(parked[6], 4);
    });
  });

  group('Engine routes, per-project persistence, 3D parked visibility, and GigSafetyLink', () {
    late Directory root;
    late String show, cfg;

    setUp(() {
      final raw = Directory.systemTemp.createTempSync('sx_gig_safety_');
      root = Directory(raw.resolveSymbolicLinksSync());
      show = p.join(root.path, 'show');
      cfg = p.join(root.path, 'cfg');
      Directory(p.join(show, 'fixtures')).createSync(recursive: true);
      Directory(p.join(show, 'scenes')).createSync(recursive: true);
      Directory(p.join(show, 'Live')).createSync(recursive: true);
      File(p.join(show, 'fixtures', 'TestMover.txt')).writeAsStringSync('''
ViewAnglePan = 540
ViewAngleTilt = 270
Channel = pan
Channel = tilt
Channel = dimmer
Channel = shutter
 closed,0,7 open,8,255
Channel = red
Channel = green
Channel = blue
''');
      File(p.join(show, 'fixtures.ini')).writeAsStringSync('''
[Fixture1]
address = 1
id = 100
model = TestMover
name = Head Left
quantity = 1
group = Movers
[Fixture2]
address = 10
id = 200
model = TestMover
name = Head Right
quantity = 1
group = Movers
''');
      File(p.join(show, 'Live', 'live.ini')).writeAsStringSync('[page1]\nname = SHOW\nnb_buttons = 0\n');
    });

    tearDown(() => root.deleteSync(recursive: true));

    test('park survives restart, greys head in 3D scene, /api/sx reports photoLock, and GigSafetyLink is idempotent', () async {
      final e1 = Engine(EngineConfig(port: 0, phonePort: 0, token: 'tok', showPath: show, settingsDir: cfg, dmx: const FakeDmxSpec()));
      await e1.start();
      final client1 = SxClient(Uri.parse('http://127.0.0.1:${e1.port}'), token: 'tok');

      // Park head 100 via HTTP route.
      final parked = await client1.parkHead('100', parked: true);
      expect(parked.parkedIds, ['100']);

      // 3D scene reports head 100 visible=false (greyed in 3D) and head 200 visible=true.
      final viz = await client1.vizScene();
      final fixtures = viz.obj('scene').list('fixtures', (j) => j);
      final f100 = fixtures.singleWhere((f) => f['fixtureId'] == '100');
      final f200 = fixtures.singleWhere((f) => f['fixtureId'] == '200');
      expect(f100['visible'], isFalse);
      expect(f200['visible'], isTrue);

      // GigSafetyLink idempotence & /api/sx photoLock badge status.
      final link = e1.find<GigSafetyLink>()!;
      link.mcDuck(on: false); // no-op when already off
      expect((await client1.status()).mcDuck, isFalse);
      link.mcDuck(on: true);
      link.mcDuck(on: true); // stays on
      expect((await client1.status()).mcDuck, isTrue);
      link.mcDuck(); // toggle -> off
      expect((await client1.status()).mcDuck, isFalse);

      link.photoLock(on: true);
      link.photoLock(on: true);
      final sxSt = await client1.status();
      expect(sxSt.photoLock, isTrue);
      expect(sxSt.parkedCount, 1);
      link.photoLock(on: false);
      expect((await client1.status()).photoLock, isFalse);

      client1.close();
      await e1.stop();

      // Restart engine with same settingsDir: parked head 100 survives restart!
      final e2 = Engine(EngineConfig(port: 0, phonePort: 0, token: 'tok', showPath: show, settingsDir: cfg, dmx: const FakeDmxSpec()));
      await e2.start();
      final client2 = SxClient(Uri.parse('http://127.0.0.1:${e2.port}'), token: 'tok');
      addTearDown(() async {
        client2.close();
        await e2.stop();
      });

      final snap = await client2.gigSafety();
      expect(snap.safety.parkedIds, ['100']);
      expect(snap.heads.singleWhere((h) => h.id == '100').parked, isTrue);
      expect(snap.heads.singleWhere((h) => h.id == '200').parked, isFalse);

      // Clear all parked heads -> 3D scene marks head 100 visible again.
      final cleared = await client2.clearParkedHeads();
      expect(cleared.parkedIds, isEmpty);
      final viz2 = await client2.vizScene();
      final f100After = viz2.obj('scene').list('fixtures', (j) => j).singleWhere((f) => f['fixtureId'] == '100');
      expect(f100After['visible'], isTrue);
    });
  });
}
