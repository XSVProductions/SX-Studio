import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/sx_engine.dart' show dmxFrameSize;
import 'package:test/test.dart';

/// Where the SX Player plays like ShowXpress and not like the old player.
/// Each was measured on ShowXpress's own Art-Net on 2026-11-29.
void main() {
  test('a scene step lasts its length rounded up to 50 ms, at least 50', () {
    // lengths are in hundredths of a second
    expect(
      [
        for (final cs in [0, 1, 5, 6, 10, 12, 15, 100]) stepMs(cs),
      ],
      [50, 50, 50, 100, 100, 150, 150, 1000],
    );
  });

  test("head Shift puts each head that much further along, not behind", () {
    expect(headPhase(500, 1000, 0, 25), 0.5);
    expect(headPhase(500, 1000, 1, 25), 0.75);
    expect(headPhase(500, 1000, 2, 25), 1.0);
  });

  test("a jump graph shows the next point's value as soon as it leaves a point", () {
    final tmp = Directory.systemTemp.createTempSync('sx_pf_');
    addTearDown(() => tmp.deleteSync(recursive: true));
    File(p.join(tmp.path, 'fixtures.ini')).writeAsStringSync('[Fixture1]\naddress = 1\nid = 11\n\n[Fixture2]\naddress = 10\nid = 12\n');
    final gpj = File(p.join(tmp.path, 'J.gpj'))
      ..writeAsStringSync(
        '[Params]\nPanTiltShift = 0.0\n[Fixture_0]\nID = 11\nName = A\nChannels = dimmer\n[Fixture_1]\nID = 12\nName = A #2\nChannels = dimmer\n'
        '[dimmer]\nSelected = 1\nTransition = 0\nDuration = 10\nShift = 25\nPoint_0 = 10000,0\nPoint_1 = 30000,65535\nPoint_2 = 50000,32896\n',
      );
    final m = PlayerFiles(readPlayerPatch(p.join(tmp.path, 'fixtures.ini'))).move(gpj.path);
    (int, int) at(double el) {
      final f = Uint8List(dmxFrameSize);
      evalMove(m, el, f);
      return (f[0], f[9]);
    }

    // 1 s round. Head 1 runs a quarter ahead (Shift 25).
    expect(at(100), (255, 255), reason: 'before the first point: already the second value');
    expect(at(200), (255, 255));
    expect(at(400), (255, 128), reason: 'head 1 is at 0.65, past the second point');
    expect(at(600), (128, 128));
    expect(at(900), (128, 255), reason: 'head 1 wrapped round to 0.15');
  });
}
