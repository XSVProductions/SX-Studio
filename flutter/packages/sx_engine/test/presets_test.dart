import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/src/player/preset_layers.dart';
import 'package:sx_engine/src/tools/preset_scene_links.dart';
import 'package:test/test.dart';

/// Two movers (pan, upan, tilt, utilt, colour wheel, dimmer, zoom, prism) at
/// 1 and 11, a colour par at 21 (dimmer, red, green, blue, white) and a hazer
/// with no colour or movement at 31.
ShowEnv _show() {
  final tmp = Directory.systemTemp.createTempSync('sx_presets_');
  addTearDown(() => tmp.deleteSync(recursive: true));
  final root = p.join(tmp.path, 'show');
  for (final d in ['fixtures', 'scenes', 'Live']) {
    Directory(p.join(root, d)).createSync(recursive: true);
  }
  void write(String rel, String text) => File(p.join(root, rel)).writeAsStringSync(text);
  write(
    'fixtures/MOVER.txt',
    'ViewType = VIEW_TYPE_HEAD\r\n\r\nChannel = pan\r\n\r\nChannel = upan\r\n\r\nChannel = tilt\r\n\r\nChannel = utilt\r\n\r\n'
        'Channel = color\r\n white,0,9 red,10,19 blue,20,29 index,30,127 \r\n\r\nChannel = dimmer\r\n dimmer,0,255 \r\n\r\n'
        'Channel = zoom\r\n zoom,0,255 \r\n\r\nChannel = 8 facet prism\r\n no_function,0,7 8 facet prism,8,12 right_rotate,13,130 \r\n\r\n',
  );
  write(
    'fixtures/PAR.txt',
    'ViewType = VIEW_TYPE_PAR_CAN\r\n\r\nChannel = dimmer\r\n\r\nChannel = red\r\n\r\nChannel = green\r\n\r\nChannel = blue\r\n\r\nChannel = white\r\n\r\n',
  );
  write('fixtures/HAZER.txt', 'Channel = output\r\n\r\nChannel = fan\r\n\r\n');
  write(
    'fixtures.ini',
    '[Fixture1]\r\naddress = 1\r\nname = Mover A\r\nmodel = MOVER\r\nquantity = 1\r\nid = 11\r\n'
        '[Fixture2]\r\naddress = 11\r\nname = Mover B\r\nmodel = MOVER\r\nquantity = 1\r\nid = 12\r\n'
        '[Fixture3]\r\naddress = 21\r\nname = Par\r\nmodel = PAR\r\nquantity = 1\r\nid = 13\r\n'
        '[Fixture4]\r\naddress = 31\r\nname = Hazer\r\nmodel = HAZER\r\nquantity = 1\r\nid = 14\r\n',
  );
  write('Live/live.ini', '[live]\r\nmaster_faders = 0\r\n');
  String ch(int ix, String name, int v) => '        <Channel index="$ix" name="$name" value="$v"/>\n';
  String fx(String id, int pan, int upan, int tilt, int utilt, int zoom, int prism) =>
      '      <Fixture id="$id">\n${ch(0, 'pan', pan)}${ch(1, 'upan', upan)}${ch(2, 'tilt', tilt)}${ch(3, 'utilt', utilt)}'
      '${ch(6, 'zoom', zoom)}${ch(7, '8 facet prism', prism)}      </Fixture>\n';
  write(
    'scenes/BEAM WALL.scex',
    '<?xml version="1.0" encoding="UTF-8"?>\n\n<Scene>\n  <Fixtures>\n    <Fixture id="11" name="Mover A" model="MOVER"/>\n'
        '    <Fixture id="12" name="Mover B" model="MOVER"/>\n  </Fixtures>\n  <Steps>\n    <Step length="100">\n'
        '${fx('11', 95, 211, 188, 103, 243, 10)}${fx('12', 160, 0, 190, 5, 243, 10)}'
        '    </Step>\n    <Step length="100">\n${fx('11', 1, 1, 1, 1, 1, 1)}    </Step>\n  </Steps>\n</Scene>\n',
  );
  return ShowEnv(root);
}

class _TestSx implements SxApp {
  @override
  bool running = true;

  @override
  Future<ToolResult> close({bool force = false}) async {
    running = false;
    return const ToolResult(ok: true);
  }

  @override
  Future<ToolResult> launch() async {
    running = true;
    return const ToolResult(ok: true);
  }
}

void main() {
  test('linked scenes are reviewed, queued, written together and undoable', () async {
    final env = _show();
    final scene = env.file('scenes/BEAM WALL.scex');
    final untouched = env.file('scenes/Untouched.scex')..writeAsBytesSync(scene.readAsBytesSync());
    final original = scene.readAsStringSync().replaceAll('\n', '\r\n').replaceFirst('name="pan" value="95"', 'name="pan" value="95" fade="1"');
    final before = [0xef, 0xbb, 0xbf, ...utf8.encode(original)];
    scene.writeAsBytesSync(before);
    final sx = _TestSx();
    final engine = Engine(
      EngineConfig(port: 0, token: 'k', showPath: env.root, dmx: const FakeDmxSpec()),
      sx: sx,
    );
    await engine.start();
    addTearDown(engine.stop);
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'k');
    addTearDown(client.close);
    final preset = presetSave(env, 0, const Preset(id: '', name: 'Stage', kind: 'position', heads: {'11': PresetPos(0x3164, 0x7f8a)})).presets.last;
    const links = [PresetSceneLink('BEAM WALL.scex', 'movers')];
    final review = await client.presetSceneReview(1, preset, links);
    final files = review.list('changes', (json) => json);
    expect(files.map((e) => e.str('file')), ['scenes/BEAM WALL.scex', 'sx_preset_links.json', 'sx_presets.json']);
    expect(files.first.strList('heads'), ['11']);
    expect(files.first.list('diff', (json) => json).map((e) => e.integer('step')).toSet(), {1, 2});
    expect(scene.readAsBytesSync(), before);
    expect(env.file(presetSceneLinksFile).existsSync(), isFalse);

    final queued = await client.presetSceneApply(1, preset, links, review.str('revision'));
    expect(queued.extra['queued'], isTrue);
    expect(scene.readAsBytesSync(), before);
    sx.running = false;
    await engine.queue.run(reopen: false);
    final after = scene.readAsBytesSync();
    expect(after.take(3), before.take(3));
    expect(utf8.decode(after), contains('name="pan" value="49" fade="1"'));
    expect(utf8.decode(after), contains('name="upan" value="100"'));
    expect(utf8.decode(after), contains('name="pan" value="160"'));
    expect(utf8.decode(after), contains('name="zoom" value="243"'));
    expect(utf8.decode(after).replaceAll('\r\n', ''), isNot(contains('\n')));
    expect(untouched.readAsBytesSync(), isNot(after));
    expect((await client.presetEditor()).sceneLinks[preset.id], links);
    final impact = await client.sceneImpact('BEAM WALL.scex');
    expect(impact.list('items', (e) => e).any((item) => item.str('area') == 'ShowXpress preset' && item.str('detail').contains('Stage')), isTrue);
    await expectLater(client.presetSave(2, preset.copyWith(name: 'Bypass')), throwsA(isA<ApiException>()));
    final history = (await client.showHistory(file: 'scenes/BEAM WALL.scex')).list('entries', (e) => e);
    expect(history.single.str('action'), 'ShowXpress preset links');
    expect((await client.showHistoryUndo(history.single.str('id'))).ok, isTrue);
    expect(scene.readAsBytesSync(), before);
    expect(env.file(presetSceneLinksFile).existsSync(), isFalse);
    expect((await client.presets()).rev, 1);
  });

  test('a linked scene changed after review is left alone, and traversal is refused', () {
    final env = _show();
    final scene = env.file('scenes/BEAM WALL.scex');
    final preset = presetSave(
      env,
      0,
      const Preset(
        id: '',
        name: 'Zoom',
        kind: 'beam',
        beam: {
          'MOVER': {'zoom': 0},
        },
      ),
    ).presets.last;
    const links = [PresetSceneLink('BEAM WALL.scex', 'movers')];
    final reviewed = reviewPresetScenes(env, 1, preset, links);
    final externalEdit = scene.readAsStringSync().replaceFirst('length="100"', 'length="200"');
    scene.writeAsStringSync(externalEdit);
    expect(() => reviewPresetScenes(env, 1, preset, links).apply(reviewed.revision), throwsA(isA<ToolError>()));
    expect(() => reviewPresetScenes(env, 1, preset, const [PresetSceneLink('../fixtures.ini', '')]), throwsA(isA<ToolError>()));
    expect(presetBook(env).rev, 1);
    expect(scene.readAsStringSync(), externalEdit);
    expect(env.file(presetSceneLinksFile).existsSync(), isFalse);
  });

  test('preset channels fade over a scene, stay below effects and masters, refresh, and release', () {
    final env = _show();
    final rig = presetRig(env);
    final core = PlayerCore(PlayerFiles({'11': 1, '12': 11, '13': 21, '14': 31}));
    core.on('scene', env.path('scenes/BEAM WALL.scex'), 0);
    const position = Preset(id: 'p1', name: 'Centre', kind: 'position', heads: {'11': PresetPos(40000, 51020)});
    void catalog(Preset p, double now) => core.apply(PresetCatalogCommand(PresetPlayback(rig, {p.id: p})), now);
    int pan(List<int> frame) => frame[0] * 256 + frame[1];
    const base = 95 * 256 + 211;
    expect(pan(core.frame(0)), base);
    catalog(position, 0);
    core.apply(const PresetLayerCommand([PresetRef('movers', 'p1')], .4), 0);
    expect(pan(core.frame(200)), ((base + 40000) / 2).round());
    expect(pan(core.frame(400)), 40000);
    expect(core.frame(400)[6], 243, reason: 'a position owns only pan and tilt');
    catalog(position.copyWith(heads: const {'11': PresetPos(50000, 51020)}), 410);
    expect(pan(core.frame(425)), 50000, reason: 'preset edits reach the next frame');

    const fx = FxRig(
      heads: [FxHead(id: '11', pan: 0, upan: 1, tilt: 2, utilt: 3)],
      groups: {
        'movers': [0],
      },
      masters: {
        0: [6],
      },
    );
    core.setBpm(120, 0, 'manual');
    core.apply(const EffectsCommand([FxSlot(kind: 'pan', group: 'movers', rate: 4, size: 1, on: true)], fx), 425);
    core.setFader(0, 0.5);
    final frame = core.frame(500);
    expect(pan(frame), greaterThan(50000));
    expect(frame[6], 122);
    core.apply(const BlackoutCommand(true), 500);
    expect(core.frame(520).every((v) => v == 0), isTrue);
    core.apply(const BlackoutCommand(false), 520);
    core.apply(const EffectsCommand([]), 520);
    core.apply(const PresetLayerCommand([], .2), 520);
    expect(pan(core.frame(620)), ((50000 + base) / 2).round());
    expect(pan(core.frame(720)), base);
  });

  test('drop palette holds on idle, white wins on the hit, and tight and level only affect the active drop', () {
    final env = _show();
    final rig = presetRig(env);
    final layers = PlayerPresetLayers();
    const red = Preset(id: 'red', name: 'Red', kind: 'color', group: 'movers', hex: 'ff0000');
    const position = Preset(id: 'stage', name: 'Stage', kind: 'position', heads: {'11': PresetPos(51200, 0)});
    layers.catalog(PresetPlayback(rig, {...presetsById(env), red.id: red, position.id: position}, zoomAtTight: {7: 0}), 0);

    Uint8List base() {
      return Uint8List(dmxFrameSize)
        ..[0] = 80
        ..[4] = 25
        ..[5] = 200
        ..[6] = 100
        ..[20] = 100;
    }

    layers.drop(const DropState(colour: 'red', position: 'stage', tighten: 1, level: .1), 0);
    final held = base();
    layers.apply(held, 0);
    expect([held[0], held[4], held[5], held[6]], [80, 15, 200, 100]);
    expect(held[21], 255, reason: 'the single palette also holds RGB heads outside the preset group');
    layers.drop(const DropState(phase: 'drop', colour: 'red', position: 'stage', white: true, tighten: .5, level: .4), 100);
    final hit = base();
    layers.apply(hit, 100);
    expect([hit[0], hit[4], hit[5], hit[6], hit[20]], [200, 5, 80, 50, 40]);
    expect(hit[24], 255, reason: 'the RGBW head uses dedicated white');
    layers.drop(const DropState(colour: 'red', fadeS: .2), 150);
    final after = base();
    layers.apply(after, 350);
    expect([after[0], after[4], after[5], after[6]], [80, 15, 200, 100]);
  });

  test('a held palette preserves scene brightness on RGB fixtures without a dimmer', () {
    final env = _show();
    final fixture = env.file('fixtures/PAR.txt');
    fixture.writeAsStringSync(fixture.readAsStringSync().replaceFirst('Channel = dimmer\r\n\r\n', ''));
    final layers = PlayerPresetLayers();
    layers.catalog(PresetPlayback(presetRig(env), {'red': const Preset(id: 'red', kind: 'color', hex: 'ff0000')}), 0);
    layers.drop(const DropState(colour: 'red'), 0);
    final dark = Uint8List(dmxFrameSize);
    layers.apply(dark, 0);
    expect(dark.sublist(20, 24), [0, 0, 0, 0]);
    final dimBlue = Uint8List(dmxFrameSize)..[22] = 100;
    layers.apply(dimBlue, 0);
    expect(dimBlue.sublist(20, 24), [100, 0, 0, 0]);
  });

  test('cue GO follows IDs, missing presets leave scenes playing, and hotkeys release their own overlays', () {
    final env = _show();
    final rig = presetRig(env);
    var book = presetBook(env);
    book = presetSave(env, book.rev, const Preset(id: '', name: 'Set pan', kind: 'position', heads: {'11': PresetPos(40000, 0)}));
    final id = book.presets.last.id;
    final ref = PresetRef('movers', id);
    final cue = Cue(looks: const ['Wall'], presets: [ref], fade: 0);
    expect(Cue.fromJson(cue.toJson()), cue);
    expect(Cue.fromJson(const {}).presets, isEmpty);
    final key = Hotkey(key: 'b', presets: [ref]);
    expect(Hotkey.fromJson(key.toJson()), key);
    final player = PlayerCore(PlayerFiles({'11': 1, '12': 11}));
    player.addButton('page0_button0', env.path('scenes/BEAM WALL.scex'), 'Wall', 0, false, -1, null, 1, -1, 1, -1, 0, 0);
    int pan() {
      final frame = player.frame(50);
      return 256 * frame[0] + frame[1];
    }

    final list = CueList(id: 'c1', name: 'Preset cue', cues: [cue]);
    player.apply(PresetCatalogCommand(PresetPlayback(rig, presetsById(env))), 0);
    player.apply(CuesCommand([list], [key]), 0);
    player.apply(const CueGoCommand('c1'), 0);
    expect(pan(), 40000);
    player.apply(const CueReleaseCommand(), 0);
    expect(pan(), 0);
    final stack = StackCommand(const [], 0, false, key: key.key, presets: key.presets);
    player.apply(stack, 0);
    expect(pan(), 40000);
    player.apply(stack, 0);
    expect(pan(), 0);
    player.apply(stack, 0);
    player.apply(CuesCommand([list]), 0);
    expect(pan(), 0, reason: 'deleting an active preset hotkey clears its overlay');
    book = presetDelete(env, book.rev, id);
    book = presetSave(env, book.rev, const Preset(id: '', name: 'Replacement', kind: 'position', heads: {'11': PresetPos(50000, 0)}));
    expect(book.presets.last.id, isNot(id), reason: 'a deleted preset ID is never reused');
    player.apply(PresetCatalogCommand(PresetPlayback(rig, presetsById(env))), 0);
    player.apply(const CueGoCommand('c1'), 0);
    expect(pan(), 95 * 256 + 211, reason: 'the scene continues without the missing preset');
  });

  test('every show has White and Tonight\'s Color, which follows the Tonight\'s Color tab', () {
    final env = _show();
    var book = presetBook(env);
    expect([for (final p in book.presets) p.id], [presetWhite, presetTonight]);
    expect(book.presets[1].name, contains('not set'));
    File(env.path('tonights_color.json')).writeAsStringSync('{"hex": "ff3fa4", "name": "Blush"}');
    book = presetBook(env);
    expect(book.presets[1].hex, 'ff3fa4');
    expect([for (final g in book.groups) g.key], containsAll(['all', 'movers', 'color']));
    expect(book.starters, ['WALL', 'Prism wall'], reason: 'only BEAM WALL is in this show');
  });

  test('a colour puts movers on the nearest wheel slot and mixes it on colour heads', () {
    final env = _show();
    final rig = presetRig(env);
    final out = presetOutput(rig, const Preset(id: 'x', kind: 'color', hex: 'ff0000'));
    expect(out.channels[5], isNotNull, reason: 'mover A colour wheel at 5');
    expect(out.channels[15], out.channels[5], reason: 'mover B the same slot');
    expect([out.channels[22], out.channels[23], out.channels[24], out.channels[25]], [255, 0, 0, 0], reason: 'par red, green, blue, white');
    expect(out.channels.containsKey(21), isFalse, reason: 'the dimmer stays with the scene');
    expect(out.skipped, ['14'], reason: 'the hazer has no colour');

    final white = presetOutput(rig, const Preset(id: 'x', kind: 'color', hex: 'ffffff'));
    expect([white.channels[22], white.channels[25]], [0, 255], reason: 'white goes on the white LED');
  });

  test('a position and a beam taken from a scene put the same values back out', () {
    final env = _show();
    final rig = presetRig(env);
    final pos = presetFromScene(env, 'position', 'movers', 'BEAM WALL');
    expect(Preset.fromJson(pos.toJson()).sourceScene, 'BEAM WALL');
    expect(pos.heads['11'], const PresetPos(95 * 256 + 211, 188 * 256 + 103), reason: 'step 1 only');
    final out = presetOutput(rig, pos);
    expect([out.channels[1], out.channels[2], out.channels[3], out.channels[4]], [95, 211, 188, 103]);
    expect([out.channels[11], out.channels[12], out.channels[13], out.channels[14]], [160, 0, 190, 5]);
    expect(out.skipped, isEmpty, reason: 'only the movers group');

    final beam = presetFromScene(env, 'beam', '', 'BEAM WALL.scex');
    expect(beam.beam['MOVER'], {'zoom': 243, 'prism': 10});
    final b = presetOutput(rig, beam.copyWith(group: 'movers'));
    expect([b.channels[7], b.channels[8], b.channels[17], b.channels[18]], [243, 10, 243, 10]);

    expect(() => presetFromScene(env, 'color', '', 'BEAM WALL'), throwsA(isA<ToolError>()));
    expect(() => presetFromScene(env, 'position', '', 'NOPE'), throwsA(isA<ToolError>()));
    expect(() => presetFromScene(env, 'position', 'nogroup', 'BEAM WALL'), throwsA(isA<ToolError>()));
  });

  test('saves, renames, refuses stale revisions, clashes and built-ins, and deletes', () {
    final env = _show();
    var book = presetSave(env, 0, const Preset(id: '', name: 'Couple', kind: 'color', hex: '#AABBCC'));
    expect(book.rev, 1);
    final mine = book.presets.last;
    expect([mine.id, mine.name, mine.hex], ['p1', 'Couple', 'aabbcc']);

    expect(() => presetSave(env, 0, mine.copyWith(name: 'Old screen')), throwsA(isA<ToolError>()), reason: 'stale revision');
    expect(
      () => presetSave(env, 1, const Preset(id: '', name: 'couple', kind: 'color')),
      throwsA(isA<ToolError>()),
      reason: 'same name, same kind',
    );
    expect(() => presetSave(env, 1, const Preset(id: '', name: '  ', kind: 'color')), throwsA(isA<ToolError>()));
    expect(() => presetSave(env, 1, const Preset(id: presetWhite, name: 'White', kind: 'color', hex: '000000')), throwsA(isA<ToolError>()));
    expect(() => presetDelete(env, 1, presetTonight), throwsA(isA<ToolError>()));

    book = presetSave(env, 1, const Preset(id: '', name: 'Couple', kind: 'beam'));
    expect(book.presets.last.id, 'p2', reason: 'the same name is fine for another kind');
    book = presetSave(env, 2, mine.copyWith(name: 'Couple colour'));
    expect(book.byId('p1')?.name, 'Couple colour');
    expect(() => presetSave(env, 3, book.byId('p1')!.copyWith(id: 'p9')), throwsA(isA<ToolError>()), reason: 'gone');

    book = presetDelete(env, 3, 'p1');
    expect(book.byId('p1'), isNull);
    final saved = jsonDecode(File(env.path('sx_presets.json')).readAsStringSync()) as Map<String, Object?>;
    expect(saved['rev'], 4);
    expect((saved['presets'] as List).length, 1, reason: 'built-ins are never written');

    book = presetSave(env, 4, const Preset(id: '', name: 'Next', kind: 'color'));
    expect(book.byId('p3'), isNotNull, reason: 'ids are never reused while a higher one exists');
  });

  test('drop lights dim-0 heads in its group during hit and hold, keeps builds scaled, returns dark after hold, and yields to Blackout and All off', () {
    final env = _show();
    final rig = presetRig(env);
    final core = PlayerCore(PlayerFiles({'11': 1, '12': 11, '13': 21, '14': 31}));
    // Scene lights Mover A (11) at dim 200 and leaves Mover B (12) at dim 0.
    File(env.path('scenes/PARTIAL.scex')).writeAsStringSync(
      '<?xml version="1.0" encoding="UTF-8"?>\n<Scene>\n  <Fixtures>\n'
      '    <Fixture id="11" name="Mover A" model="MOVER"/>\n'
      '    <Fixture id="12" name="Mover B" model="MOVER"/>\n'
      '  </Fixtures>\n  <Steps>\n    <Step length="100">\n'
      '      <Fixture id="11">\n        <Channel index="5" name="dimmer" value="200"/>\n        <Channel index="6" name="zoom" value="0"/>\n      </Fixture>\n'
      '      <Fixture id="12">\n        <Channel index="5" name="dimmer" value="0"/>\n        <Channel index="6" name="zoom" value="0"/>\n      </Fixture>\n'
      '    </Step>\n  </Steps>\n</Scene>\n',
    );
    core.on('partial', env.path('scenes/PARTIAL.scex'), 0);
    const red = Preset(id: 'red', name: 'Red', kind: 'color', group: '', hex: 'ff0000');
    const fan = Preset(id: 'fan', name: 'FAN', kind: 'position', group: 'movers', heads: {'11': PresetPos(40000, 0), '12': PresetPos(20000, 0)});
    const beam = Preset(
      id: 'prism',
      name: 'Prism wall',
      kind: 'beam',
      group: 'movers',
      beam: {
        'MOVER': {'zoom': 243, 'prism': 10},
      },
    );
    core.apply(PresetCatalogCommand(PresetPlayback(rig, {...presetsById(env), red.id: red, fan.id: fan, beam.id: beam})), 0);
    core.setBpm(120, 0, 'manual');
    core.apply(
      const DropSettingsCommand(DropSettings(on: true, hold: true, palette: 'accent', colour1: 'red', position: 'fan', beam: 'prism', depth: 100, holdBars: 1)),
      0,
    );

    // Idle colour hold: Mover A stays 200, Mover B and Par stay 0.
    final idle = core.frame(0);
    expect([idle[5], idle[15], idle[20]], [200, 0, 0]);

    // Build stage 1: scales Mover A down, keeps Mover B at dim 0.
    core.apply(const DropMusicCommand(MusicEvent(0.0, MusicEventKind.beat, value: 120, bar: 1)), 0);
    core.apply(const DropMusicCommand(MusicEvent(0.0, MusicEventKind.section, section: MusicSection.build)), 0);
    core.apply(const DropMusicCommand(MusicEvent(0.0, MusicEventKind.build, value: 0.45)), 0);
    core.apply(const DropMusicCommand(MusicEvent(1.1, MusicEventKind.build, value: 0.45)), 1100);
    final build1 = core.frame(1700);
    expect(build1[5], lessThan(200), reason: 'build stage 1 scales lit mover down');
    expect(build1[15], 0, reason: 'build keeps dim-0 mover dark');

    // Drop fire -> 1-beat white hit: Mover B lights to 255 in White, Par outside movers stays dark.
    core.apply(const DropFireCommand(), 2000);
    final hit = core.frame(2100);
    expect([hit[4], hit[5], hit[14], hit[15], hit[20]], [5, 255, 5, 255, 0], reason: 'white hit lights dim-0 head in drop group');

    // Held drop look (after 1-beat white flash at 120 BPM = 500 ms): Mover B stays lit in Red.
    final hold = core.frame(2600);
    expect([hold[4], hold[5], hold[14], hold[15], hold[20]], [15, 255, 15, 255, 0], reason: 'drop hold keeps dim-0 head lit in palette colour');

    // Blackout wins over the active drop and keeps every channel at 0.
    core.apply(const BlackoutCommand(true), 2700);
    expect(core.frame(2750).every((v) => v == 0), isTrue);
    core.apply(const BlackoutCommand(false), 2800);
    expect(core.frame(2850)[15], 0, reason: 'blackout released the drop so dim-0 head stays dark');

    // Re-fire and verify All off wins over the drop (dimmers and positions release to 0).
    core.apply(const DropFireCommand(), 3000);
    expect(core.frame(3050)[15], 255);
    core.apply(const AllOffCommand(), 3100);
    final afterAllOff = core.frame(3150);
    expect([afterAllOff[0], afterAllOff[5], afterAllOff[10], afterAllOff[15], afterAllOff[20]], [0, 0, 0, 0, 0]);

    // Re-fire with partial scene active again and let the 1-bar hold end + 2s release fade finish.
    core.on('partial', env.path('scenes/PARTIAL.scex'), 4000);
    core.apply(const DropFireCommand(), 4000);
    expect(core.frame(4100)[15], 255);
    for (var b = 1; b <= 4; b++) {
      core.apply(DropMusicCommand(MusicEvent(4.0 + b * 0.5, MusicEventKind.beat, value: 120, bar: (b % 4) + 1)), 4000 + b * 500);
    }
    // Hold ended at 6000 ms; release fade takes 2000 ms (done by 8100 ms).
    final afterHold = core.frame(8100);
    expect([afterHold[5], afterHold[15]], [200, 0], reason: 'dim-0 head is dark again after the drop hold ends');
  });

  test('starter Prism wall covers every mover model with zoom and prism using each model\'s own channels', () {
    final env = _show();
    File(env.path('fixtures/MOVER251.txt')).writeAsStringSync(
      'ViewType = VIEW_TYPE_HEAD\r\n\r\nChannel = pan\r\n\r\nChannel = tilt\r\n\r\n'
      'Channel = gobo\r\n open,0,5 gobo1,6,20 \r\n\r\n'
      'Channel = prism\r\n no_function,0,7 prism_5,40,50 right_rotate,51,130 \r\n\r\n'
      'Channel = prism2\r\n no_function,0,7 prism_8,8,12 \r\n\r\n'
      'Channel = zoom\r\n zoom,0,255 \r\n\r\n'
      'Channel = frost\r\n no_function,0,7 frost,8,255 \r\n\r\n'
      'Channel = shutter\r\n closed,0,7 open,16,32 strobe,33,200 \r\n\r\n',
    );
    File(
      env.path('fixtures/WASHMOVER.txt'),
    ).writeAsStringSync('ViewType = VIEW_TYPE_HEAD\r\n\r\nChannel = pan\r\n\r\nChannel = tilt\r\n\r\nChannel = zoom\r\n zoom,0,255 \r\n\r\n');
    final ini = env.file('fixtures.ini');
    ini.writeAsStringSync(
      '${ini.readAsStringSync()}'
      '[Fixture5]\r\naddress = 41\r\nname = Mover 251\r\nmodel = MOVER251\r\nquantity = 1\r\nid = 15\r\n'
      '[Fixture6]\r\naddress = 55\r\nname = Wash Mover\r\nmodel = WASHMOVER\r\nquantity = 1\r\nid = 16\r\n',
    );

    final book = presetStartersAdd(env, 0, const []);
    final prismWall = book.presets.firstWhere((p) => p.kind == 'beam' && p.name == 'Prism wall');
    expect(prismWall.beam['MOVER'], {'zoom': 243, 'prism': 10});
    expect(prismWall.beam['MOVER251'], {'zoom': 243, 'prism': 46, 'prism2': 0, 'gobo': 0, 'frost': 0, 'shutter': 32});
    expect(prismWall.beam.containsKey('WASHMOVER'), isFalse, reason: 'zoom-only mover without prism is not added');
    expect(prismWall.beam.containsKey('PAR'), isFalse);

    final out = presetOutput(presetRig(env), prismWall);
    // MOVER251 at address 41: gobo=43, prism=44, prism2=45, zoom=46, frost=47, shutter=48
    expect([out.channels[43], out.channels[44], out.channels[45], out.channels[46], out.channels[47], out.channels[48]], [0, 46, 0, 243, 0, 32]);
  });

  test('adds the starter presets from the BEAM scenes once', () {
    final env = _show();
    var book = presetStartersAdd(env, 0, const []);
    expect([for (final p in book.presets.skip(2)) '${p.kind} ${p.name} ${p.group}'], ['position WALL movers', 'beam Prism wall movers']);
    expect(book.starters, isEmpty);
    expect(() => presetStartersAdd(env, book.rev, const []), throwsA(isA<ToolError>()));
  });

  test('a broken presets file is reported, not overwritten', () {
    final env = _show();
    File(env.path('sx_presets.json')).writeAsStringSync('{not json');
    expect(() => presetBook(env), throwsA(isA<ToolError>()));
    expect(() => presetSave(env, 0, const Preset(id: '', name: 'A', kind: 'color')), throwsA(isA<ToolError>()));
    expect(File(env.path('sx_presets.json')).readAsStringSync(), '{not json');
  });

  test('the wire types round trip', () {
    const pr = Preset(
      id: 'p1',
      name: 'FAN',
      kind: 'position',
      group: 'movers',
      heads: {'11': PresetPos(1, 65535)},
      target: PresetTarget(venueId: 'v', x: 1, y: 0, z: -2),
    );
    expect(Preset.fromJson(jsonDecode(jsonEncode(pr.toJson())) as Map<String, Object?>), pr);
    const out = PresetOutput(channels: {1: 2, 512: 255}, skipped: ['9']);
    final back = PresetOutput.fromJson(jsonDecode(jsonEncode(out.toJson())) as Map<String, Object?>);
    expect([back.channels, back.skipped], [out.channels, out.skipped]);
  });
}
