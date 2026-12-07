import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

// Rig Test from 2.0.28: RIG ID has one color of each (no light green or sky
// blue next to green and blue), then the same colors pulsing, then through the
// prism. And a head can go anywhere on the 2D view grid, not only on a truss.

const _m = 'Intimidator Hybrid 140SR (19ch)';
String _name(int n) => n == 1 ? _m : '$_m #$n';
String _id(int n) => '${100 + n}';

void main() {
  late Directory tmp;
  late String root;
  ShowEnv env() => ShowEnv(root, sxRunning: () => false, now: () => DateTime(2026, 12, 7, 20));
  String read(String rel) => File(p.join(root, rel)).readAsStringSync();
  void write(String rel, String text) => File(p.join(root, rel))
    ..parent.createSync(recursive: true)
    ..writeAsStringSync(text);

  setUp(() {
    tmp = Directory.systemTemp.createTempSync('sx_rt_looks_');
    root = p.join(tmp.path, 'show');
    final fixtures = [for (var n = 1; n <= 16; n++) '    <Fixture id="${_id(n)}" name="${_name(n)}" model="$_m"/>'].join('\n');
    write('scenes/CENTER SPOT.scex', '<?xml version="1.0" encoding="UTF-8"?>\n<Scene>\n  <Fixtures>\n$fixtures\n  </Fixtures>\n  <Steps/>\n</Scene>\n');
    write('Live/live.ini', '[live]\n\n[page1]\nname = SETUP\nnb_buttons = 0\n');
    write('Editor/2DView/fixtures.ini', [for (var n = 1; n <= 16; n++) '[${_name(n)}]\nPosition = 400,300'].join('\n'));
  });
  tearDown(() => tmp.deleteSync(recursive: true));

  test('every head has its own look: six colors, none a shade of another, then pulsing, then prism', () {
    final heads = rtPreview(env()).heads;
    expect(heads.take(6).map((h) => h.look), ['White', 'Deep red', 'Yellow', 'Green', 'Blue', 'Purple']);
    expect(heads.map((h) => h.look), isNot(anyOf(contains('Light green'), contains('Sky blue'))));
    expect([for (final h in heads) h.flash], [for (var n = 1; n <= 16; n++) n >= 7 && n <= 12]);
    expect([for (final h in heads) h.prism], [for (var n = 1; n <= 16; n++) n >= 13]);
    expect(heads.map((h) => h.lookText).toSet(), hasLength(16));
    expect(heads[6].lookText, 'White flashing');
    expect(heads[15].lookText, 'Green prism');
  });

  test('the RIG ID scene: colors from the six, the pulse on #7 to #12, the prism on #13 to #16', () {
    rtInstall(env());
    final scene = read('scenes/RIG ID.scex');
    Map<String, String> channels(int n) {
      final block = RegExp('<Fixture id="${_id(n)}">(.*?)</Fixture>', dotAll: true).firstMatch(scene)![1]!;
      return {for (final c in RegExp(r'name="([^"]+)" value="(\d+)"').allMatches(block)) c[1]!: c[2]!};
    }

    expect([for (var n = 1; n <= 6; n++) channels(n)['color']], ['1', '5', '9', '13', '31', '36']);
    expect(scene, isNot(contains('name="color" value="41"')));
    expect(scene, isNot(contains('name="color" value="17"')));
    expect((channels(1)['shutter'], channels(1)['8 facet prism']), ('255', '0'));
    expect((channels(7)['shutter'], channels(7)['8 facet prism'], channels(7)['color']), ('195', '0', '1'));
    expect((channels(13)['shutter'], channels(13)['8 facet prism'], channels(13)['color']), ('255', '8', '1'));
    expect(rtPreview(env()).install.old, isFalse);
    expect(rtInstall(env()), contains('nothing to change'));
  });

  test('a RIG ID scene with the old light green or sky blue counts as out of date and is rewritten', () {
    rtInstall(env());
    final fresh = read('scenes/RIG ID.scex');
    write('scenes/RIG ID.scex', fresh.replaceFirst('name="color" value="9"', 'name="color" value="41"'));
    expect(rtPreview(env()).install.old, isTrue);
    expect(rtInstall(env()), contains('updated the scene RIG ID'));
    expect(read('scenes/RIG ID.scex'), fresh);
  });

  test('a head anywhere on the grid: saved to the 2D view, counted as hung, and read back where it is', () {
    final out = rtApply(env(), {'tl-l': _id(1)}, extra: false, free: {_id(2): const RtPlace(448, 560), _id(3): const RtPlace(2000, 300)});
    expect(read('Editor/2DView/fixtures.ini'), contains('[${_name(2)}]\nPosition = 448,560'));
    expect(read('Editor/2DView/fixtures.ini'), contains('[${_name(3)}]\nPosition = 896,300'));
    expect(out, contains('140 #2: on the grid at 448,560'));
    expect(out, contains('RIGHEADS: ${_id(1)},${_id(2)},${_id(3)}'));
    final state = jsonDecode(read('rig_test.json')) as Map;
    expect(state['hung'], [_id(1), _id(2), _id(3)]);
    expect(state['free'], [_id(2), _id(3)]);

    final back = rtPreview(env());
    expect(back.assign, {'tl-l': _id(1)});
    expect(back.free, {_id(2): const RtPlace(448, 560), _id(3): const RtPlace(896, 300)});
    // the heads left over go to the middle of the page and are not read back as placed
    expect(back.free.containsKey(_id(4)), isFalse);
  });

  test('grid only, no truss, is a valid save; a head in two spots is refused', () {
    rtApply(env(), const {}, extra: false, free: {_id(5): const RtPlace(100, 200)});
    expect(rtPreview(env()).free, {_id(5): const RtPlace(100, 200)});
    expect(
      () => rtApply(env(), {'tl-l': _id(5)}, extra: false, free: {_id(5): const RtPlace(100, 200)}),
      throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('in two spots'))),
    );
    expect(() => rtApply(env(), const {}, extra: false), throwsA(isA<ToolError>()));
  });
}
