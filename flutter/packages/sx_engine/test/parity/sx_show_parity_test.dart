import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

import '../player/sx_show_frames.dart';
import 'parity.dart';

/// The real show, played from its ShowXpress files and from an .sxshow made
/// of them: every button, every frame for 8 seconds, byte for byte. Needs
/// only the show (`SX_SHOW`), not PowerShell.
void main() {
  if (realShowPath == null) {
    test('the real show from an .sxshow', () {}, skip: 'no real show (set SX_SHOW)');
    return;
  }
  late Directory tmp;
  late String show;
  setUpAll(() {
    tmp = Directory.systemTemp.createTempSync('sx_show_real_');
    show = p.join(tmp.path, 'show');
    copyDir(Directory(realShowPath!), Directory(show));
  });
  tearDownAll(() => tmp.deleteSync(recursive: true));

  test('every button plays from the .sxshow exactly as from the files', () {
    final path = p.join(tmp.path, 'Show.sxshow');
    final built = importSxShow(ShowEnv(show))..write(path);
    final sx = SxShow.read(path);
    expect(jsonEncode(sx.toJson()), jsonEncode(built.toJson()), reason: 'read back as written');
    expect(sx.board.buttons, isNotEmpty);
    expect(framesDiffer(show, sx, ms: 8000), isEmpty);
    expect(sxShowStale(sx, ShowEnv(show)), isFalse);
    final r = (jsonDecode(File(path).readAsStringSync()) as Map<String, Object?>)['report'];
    // for the report: how big a real show's .sxshow is
    printOnFailure('report $r, ${File(path).lengthSync()} bytes');
  });
}
