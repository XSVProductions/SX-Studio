import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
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

void main() {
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
