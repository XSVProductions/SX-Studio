import 'dart:convert';
import 'dart:io';

import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:test/test.dart';

const _bpm = 120.0; // a beat every 0.5 s
const _on = DropSettings(on: true, position: 'p1', beam: 'p2');

/// Feeds [events] in time order with ticks every 10 ms between them, and
/// returns every state the engine went through, with its time.
List<(double, DropState)> _run(DropEngine d, List<MusicEvent> events, {double until = -1}) {
  final out = <(double, DropState)>[];
  final evs = [...events]..sort((a, b) => a.t.compareTo(b.t));
  final end = until >= 0 ? until : (evs.isEmpty ? 0.0 : evs.last.t + 0.01);
  var i = 0;
  for (var t = 0.0; t <= end + 1e-9; t += 0.01) {
    while (i < evs.length && evs[i].t <= t + 1e-9) {
      if (d.event(evs[i], evs[i].t)) out.add((evs[i].t, d.state));
      i++;
    }
    if (d.tick(t)) out.add((t, d.state));
  }
  return out;
}

/// Beats from [from] for [count] beats, bar position counting 1 to 4 from [bar].
List<MusicEvent> _beats(double from, int count, {int bar = 1}) => [
  for (var k = 0; k < count; k++) MusicEvent(from + k * 60 / _bpm, MusicEventKind.beat, value: _bpm, bar: (bar - 1 + k) % 4 + 1),
];

MusicEvent _section(double t, MusicSection s) => MusicEvent(t, MusicEventKind.section, section: s);
MusicEvent _build(double t, double v) => MusicEvent(t, MusicEventKind.build, value: v);

/// A 16-beat build climbing to 1.0, a gap, and a drop at 10.0 s on a downbeat.
List<MusicEvent> _buildAndDrop() => [
  ..._beats(0, 40),
  _section(1.0, MusicSection.build),
  for (var k = 0; k < 40; k++) _build(1.0 + k * 0.2, k / 40 * 1.05),
  const MusicEvent(9.6, MusicEventKind.gap, value: 1),
  const MusicEvent(10.0, MusicEventKind.drop, value: 1),
];

DropState _at(List<(double, DropState)> states, double t) => states.lastWhere((s) => s.$1 <= t + 1e-9, orElse: () => (0, const DropState())).$2;

void main() {
  test('the SX Player arms on the VirtualDJ bar, ignores its detector echo, and fires without audio', () {
    final player = PlayerCore(PlayerFiles({}));
    DropState state() => DropState.fromJson((player.status()['drop'] as Map).cast<String, Object?>());
    void external(int pos, double now, {bool echo = false}) =>
        player.os2lMessage(jsonEncode({'evt': 'beat', 'pos': pos, 'bpm': 120, if (echo) 'origin': 'sx-audio'}), now);
    player.apply(const DropSettingsCommand(DropSettings(on: true, holdBars: 1)), 0);
    expect(state().colour, presetTonight);
    player.apply(const DropArmCommand(true), 0);
    external(3, 500);
    expect(state().armed, isTrue);
    external(4, 990, echo: true);
    expect(state().phase, 'idle');
    external(4, 1000);
    expect(state().phase, 'drop');
    expect(state().white, isTrue);
    expect(state().armed, isFalse);
    player.frame(1501);
    expect(state().white, isFalse);
    player.apply(const BlackoutCommand(true), 1550);
    player.apply(const DropFireCommand(), 1551);
    expect(state().phase, 'idle');
    player.apply(const BlackoutCommand(false), 1600);
    player.apply(const DropFireCommand(), 1601);
    expect(state().phase, 'drop');
  });

  test('OS2L beats the detector sends itself (sent unmarked, as ShowXpress gets them) are not counted twice', () {
    final player = PlayerCore(PlayerFiles({}));
    DropState state() => DropState.fromJson((player.status()['drop'] as Map).cast<String, Object?>());
    player.apply(const DropSettingsCommand(DropSettings(on: true)), 0);
    player.apply(const DropMusicCommand(MusicEvent(0.5, MusicEventKind.beat, value: 120, bar: 4)), 500);
    player.apply(const DropArmCommand(true), 600);
    // the detector's echo, pos 0 would read as bar 1: ignored, a detector beat came less than two beats ago
    player.os2lMessage(jsonEncode({'evt': 'beat', 'change': false, 'pos': 0, 'bpm': 120.0, 'strength': 10}), 1000);
    expect(state().phase, 'idle');
    player.apply(const DropMusicCommand(MusicEvent(1.0, MusicEventKind.beat, value: 120, bar: 1)), 1005);
    expect(state().phase, 'drop', reason: 'the bar 1 from the detector fires it');
  });

  test('the SX Player feeds the same detector events into the drop layer', () {
    final player = PlayerCore(PlayerFiles({}));
    player.apply(const DropSettingsCommand(DropSettings(on: true)), 0);
    player.apply(const DropArmCommand(true), 0);
    player.apply(const DropMusicCommand(MusicEvent(1, MusicEventKind.beat, value: 120, bar: 1)), 1000);
    expect(DropState.fromJson((player.status()['drop'] as Map).cast<String, Object?>()).phase, 'drop');
    player.apply(const AllOffCommand(), 1100);
    expect(DropState.fromJson((player.status()['drop'] as Map).cast<String, Object?>()).phase, 'idle');
  });

  test('drop routes save only SX metadata and refuse a trigger when the Player is stopped', () async {
    final root = Directory.systemTemp.createTempSync('sx-drop-test-');
    final show = Directory('${root.path}/show')..createSync();
    final e = Engine(
      EngineConfig(token: 'test', showPath: show.path, settingsDir: '${root.path}/settings', dmx: const FakeDmxSpec()),
      sx: const NoSxApp(),
    );
    try {
      Future<Json> call(String path, [Json body = const {}]) => runRoute(e.api.find(path)!, ApiRequest(body: body, query: const {}, fromPhone: true));
      expect((await call('/api/drop')).obj('settings').boolean('hold'), isTrue);
      expect(
        (await call('/api/drop/save', {
          'settings': {'on': true, 'depth': 35},
        })).boolean('ok'),
        isTrue,
      );
      expect(
        (await call('/api/drop/save', {
          'settings': {'holdBars': 3},
        })).boolean('ok'),
        isTrue,
      );
      final settings = DropSettings.fromJson((await call('/api/drop')).obj('settings'));
      expect((settings.on, settings.depth, settings.holdBars, settings.hold), (true, 35, 3, true));
      expect(show.listSync().whereType<File>().map((file) => file.uri.pathSegments.last), ['sx_drop.json']);
      expect((await call('/api/drop/fire')).boolean('ok'), isFalse);
    } finally {
      await e.stop();
      root.deleteSync(recursive: true);
    }
  });

  test('a build climbs a stage at a time in colour 1, the gap goes dark, the drop snaps with a white hit and holds', () {
    final d = DropEngine(_on.copyWith(depth: 100, holdBars: 2));
    final states = _run(d, _buildAndDrop(), until: 16);

    expect([for (final s in states) s.$2.stage].where((s) => s > 0).toSet(), {1, 2, 3});
    final b1 = states.firstWhere((s) => s.$2.phase == 'build').$2;
    expect([b1.stage, b1.colour, b1.position, b1.white], [1, presetTonight, '', false]);
    expect(b1.level, lessThan(1), reason: 'a build starts down');
    final b3 = states.lastWhere((s) => s.$2.phase == 'build').$2;
    expect([b3.stage, b3.tighten, b3.level], [3, 1.0, 1.0], reason: 'full tight and full level by stage 3');
    final stages = [
      for (final s in states)
        if (s.$2.phase == 'build') s.$2.stage,
    ];
    for (var k = 1; k < stages.length; k++) {
      expect(stages[k], greaterThanOrEqualTo(stages[k - 1]), reason: 'only climbs during a build');
    }

    final gap = _at(states, 9.7);
    expect([gap.phase, gap.level, gap.tighten, gap.fadeS], ['gap', 0.0, 1.0, 0.0]);

    final hit = _at(states, 10.0);
    expect([hit.phase, hit.colour, hit.position, hit.beam, hit.white, hit.fadeS, hit.barsLeft], ['drop', presetTonight, 'p1', 'p2', true, 0.0, 2]);
    final after = _at(states, 10.6);
    expect([after.phase, after.white, after.colour], ['drop', false, presetTonight], reason: 'the hit lasts one beat');

    // the drop at 10.0 is on the downbeat after beat 19 (t = 9.5); 8 more beats hold it to 14.0
    expect(_at(states, 13.9).phase, 'drop');
    final back = _at(states, 14.1);
    expect([back.phase, back.fadeS, back.position], ['idle', DropEngine.releaseS, '']);
  });

  test('the palettes: single has no white, couple swaps colours every bar of the drop', () {
    final single = DropEngine(_on.copyWith(palette: 'single'));
    final s = _run(single, _buildAndDrop(), until: 12);
    expect(s.any((x) => x.$2.white), isFalse);
    expect(_at(s, 10.0).colour, presetTonight);

    final couple = DropEngine(_on.copyWith(palette: 'couple', colour1: 'p7', colour2: 'p8'));
    final c = _run(couple, _buildAndDrop(), until: 16);
    expect([_at(c, 10.0).colour, _at(c, 11.9).colour, _at(c, 12.0).colour, _at(c, 14.0).colour], ['p7', 'p7', 'p8', 'p7']);

    final accent = DropEngine(_on);
    final a = _run(accent, [..._buildAndDrop(), const MusicEvent(8.0, MusicEventKind.snare)], until: 9);
    expect(_at(a, 8.0).white, isTrue, reason: 'accent snares flash white in a build');
    expect(_at(a, 8.06).white, isFalse);
  });

  test('a build the detector takes back within two beats does nothing (seen on real tracks)', () {
    final d = DropEngine(_on);
    final s = _run(d, [
      ..._beats(0, 8),
      _section(0.5, MusicSection.breakdown),
      _section(1.0, MusicSection.build),
      _build(1.0, 0.4),
      _build(1.2, 0.45),
      _build(1.4, 0.45),
      MusicEvent(1.5, MusicEventKind.back, value: 0.4),
      _section(1.5, MusicSection.groove),
      _build(1.6, 0.5),
    ], until: 4);
    expect(s.every((x) => x.$2.idle), isTrue);
  });

  test('a looped 4-bar vocal: the detector hears no drop, so nothing fires until Arm Drop, then the next downbeat', () {
    // a break, a small rise, the kick back, again and again: what a looped vocal over a pad looks like
    final loop = <MusicEvent>[
      ..._beats(0, 64),
      for (var k = 0; k < 4; k++) ...[
        _section(k * 8.0, MusicSection.breakdown),
        _build(k * 8.0 + 2, 0.2),
        _build(k * 8.0 + 4, 0.3),
        MusicEvent(k * 8.0 + 7.5, MusicEventKind.back),
        _section(k * 8.0 + 7.5, MusicSection.groove),
      ],
    ];
    final d = DropEngine(_on);
    final states = _run(d, loop, until: 32);
    expect(states.every((s) => s.$2.idle), isTrue, reason: 'no build stage, no drop');

    final armed = DropEngine(_on);
    final events = [...loop]..sort((a, b) => a.t.compareTo(b.t));
    final out = <(double, DropState)>[];
    var didArm = false;
    for (final e in events) {
      if (e.t >= 5.2 && !didArm) {
        didArm = true;
        armed.arm(true);
        out.add((5.2, armed.state));
      }
      if (armed.event(e, e.t)) out.add((e.t, armed.state));
    }
    expect(out.firstWhere((s) => s.$1 == 5.2).$2.armed, isTrue);
    final fired = out.firstWhere((s) => s.$2.phase == 'drop');
    expect(fired.$1, 6.0, reason: 'beat 13 (t = 6.0) is the next downbeat after arming at 5.2');
    expect(fired.$2.armed, isFalse, reason: 'arming is used up');
  });

  test('with Auto off the detector\'s drop does nothing; Fire Drop Now fires at once; release lets go', () {
    final d = DropEngine(_on.copyWith(auto: false));
    final states = _run(d, _buildAndDrop(), until: 11);
    expect(states.any((s) => s.$2.phase == 'drop'), isFalse);
    expect(_at(states, 10.0).phase, 'idle', reason: 'the build lets go when the drop is not taken');

    expect(d.fire(20), isTrue);
    expect([d.state.phase, d.state.white], ['drop', true]);
    expect(d.release(), isTrue);
    expect(d.state, const DropState(colour: presetTonight), reason: 'the colour hold stays');
  });

  test('the colour hold: on keeps colour 1 between drops, off leaves the scenes their colours', () {
    final d = DropEngine(_on.copyWith(colour1: 'p5'));
    expect(d.event(_beats(0, 1).first, 0), isTrue);
    expect([d.state.phase, d.state.colour, d.state.position, d.state.white], ['idle', 'p5', '', false]);
    d.settings = d.settings.copyWith(hold: false);
    expect(d.state.colour, '');
    d.settings = d.settings.copyWith(on: false, hold: true);
    expect(d.state, const DropState(), reason: 'off puts out nothing');
  });

  test('off does nothing; turning off mid-drop lets go; a gap with no drop and a drop with no beats end on their own', () {
    final off = DropEngine(const DropSettings());
    expect(_run(off, _buildAndDrop(), until: 11), isEmpty);
    expect(off.fire(0), isFalse);
    expect(off.arm(true), isFalse);

    final d = DropEngine(_on);
    d.fire(0);
    d.settings = d.settings.copyWith(on: false);
    expect(d.state.idle, isTrue);

    final g = DropEngine(_on);
    final s = _run(g, [_section(0, MusicSection.build), _build(0.1, 0.9), const MusicEvent(1, MusicEventKind.gap)], until: 6);
    expect(_at(s, 1.0).phase, 'gap');
    expect(_at(s, 1 + DropEngine.gapMaxS + 0.02).phase, 'idle');

    final n = DropEngine(_on.copyWith(holdBars: 1));
    n.fire(0);
    expect(n.tick(3.9), isTrue, reason: 'the hit ends');
    expect(n.state.phase, 'drop');
    n.tick(4.01);
    expect(n.state.idle, isTrue, reason: 'no beats: it gives up after twice the hold at the last tempo');
  });

  test('a breakdown under a drop lets the scenes have it; settings round trip and clamp', () {
    final d = DropEngine(_on.copyWith(holdBars: 4));
    d.fire(0);
    d.event(_section(0.7, MusicSection.breakdown), 0.7);
    expect(d.state.phase, 'drop', reason: 'a break right after the drop is a stutter (seen on a real mash-up)');
    for (final b in _beats(0.5, 8, bar: 2)) {
      d.event(b, b.t);
    }
    d.event(_section(4.6, MusicSection.breakdown), 4.6);
    expect([d.state.phase, d.state.fadeS], ['idle', DropEngine.releaseS], reason: 'half the hold is done');

    final s = DropSettings.fromJson(jsonDecode('{"on":true,"palette":"nope","depth":500,"holdBars":0,"colour1":" p3 "}') as Map<String, Object?>);
    expect([s.on, s.auto, s.palette, s.depth, s.holdBars, s.colour1, s.colour2], [true, true, 'accent', 100, 1, 'p3', presetWhite]);
    expect(DropSettings.fromJson(s.toJson()).toJson(), s.toJson());
    final st = DropState.fromJson(jsonDecode(jsonEncode(d.state.toJson())) as Map<String, Object?>);
    expect(st, d.state);
  });
}
