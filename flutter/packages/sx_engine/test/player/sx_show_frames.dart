import 'dart:convert';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/src/player/player_show.dart';
import 'package:sx_engine/sx_engine.dart';

/// Plays every button of the show at [root] from its files and from [sx],
/// side by side, and says where they differ: each frame every 25 ms for
/// [ms], what pressing it said, and the player's status. Empty when the
/// .sxshow plays exactly as the files do.
List<String> framesDiffer(String root, SxShow sx, {double ms = 4000}) {
  PlayerCore files() {
    final c = PlayerCore(PlayerFiles(readPlayerPatch(p.join(root, 'fixtures.ini'))));
    loadPlayerBoard(c, ShowEnv(root));
    c.setBpm(playerStartBpm(root), 0, 'manual');
    return c;
  }

  PlayerCore show() {
    final c = PlayerCore(PlayerFiles(sx.patch, SxShowSource(sx, root)));
    loadBoard(c, sx.board, root);
    c.setBpm(sx.startBpm, 0, 'manual');
    return c;
  }

  String press(PlayerCore c, String sec) {
    try {
      c.press(sec, 0);
      return 'ok';
    } on PlayerError catch (e) {
      return e.message;
    }
  }

  final out = <String>[];
  final a0 = files(), b0 = show();
  if (a0.checkShow() != b0.checkShow()) out.add('checkShow: ${a0.checkShow()} vs ${b0.checkShow()}');
  for (final btn in sx.board.buttons) {
    final a = files(), b = show();
    final pa = press(a, btn.sec), pb = press(b, btn.sec);
    if (pa != pb) {
      out.add('${btn.title}: pressing says "$pa" from the files, "$pb" from the .sxshow');
      continue;
    }
    for (var t = 0.0; t <= ms; t += 25) {
      final fa = a.frame(t), fb = b.frame(t);
      if (!_same(fa, fb)) {
        out.add('${btn.title}: frame at $t ms differs');
        break;
      }
    }
    final sa = jsonEncode(a.status()), sb = jsonEncode(b.status());
    if (sa != sb) out.add('${btn.title}: status $sa vs $sb');
  }
  return out;
}

bool _same(Uint8List a, Uint8List b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}
