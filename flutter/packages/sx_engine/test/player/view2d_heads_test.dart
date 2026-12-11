import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_engine/src/player/sx_show_rig.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  test('the 2D head picker gets every fixture, placed where the 2D view has it', () {
    final d = Directory.systemTemp.createTempSync('sx_view2d_');
    addTearDown(() => d.deleteSync(recursive: true));
    void put(String rel, String text) => File(p.join(d.path, rel))
      ..parent.createSync(recursive: true)
      ..writeAsStringSync(text);
    String fixture(int n, String id, String name) => '[Fixture$n]\r\naddress = $n\r\nname = $name\r\nmodel = Spot\r\nquantity = 1\r\nid = $id\r\n';
    put('fixtures.ini', '${fixture(1, '100', 'SPOT')}${fixture(2, '200', 'SPOT #2')}${fixture(3, '300', 'SPOT #3')}${fixture(4, '', 'NO ID')}');
    // Names ignore case, as ShowXpress's do. #3 is hidden (not hung), NO ID has no id.
    put('Editor/2DView/fixtures.ini', '﻿\r\n[spot]\r\nPosition = 329,222\r\n[SPOT #3]\r\nPosition = 10,10\r\nHidden = 1\r\n');

    final v = sxView2dHeads(ShowEnv(d.path));
    expect(
      [for (final h in v.heads) h.toJson()],
      [
        {'id': '100', 'name': 'SPOT', 'model': 'Spot', 'x': 329, 'y': 222},
        {'id': '200', 'name': 'SPOT #2', 'model': 'Spot'},
        {'id': '300', 'name': 'SPOT #3', 'model': 'Spot'},
      ],
    );
  });

  test('a show without a 2D view places no head', () {
    final d = Directory.systemTemp.createTempSync('sx_view2d_');
    addTearDown(() => d.deleteSync(recursive: true));
    File(p.join(d.path, 'fixtures.ini')).writeAsStringSync('[Fixture1]\r\naddress = 1\r\nname = PAR\r\nmodel = Par\r\nid = 7\r\n');
    expect(sxView2dHeads(ShowEnv(d.path)).heads.single.placed, isFalse);
  });
}
