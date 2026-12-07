import 'package:sx_api/sx_api.dart';

import '../../player/player_links.dart';
import '../../ps_compat.dart';
import '../../show/show_env.dart';
import '../../sx/auto_player.dart';
import '../../tools/auto_show.dart';
import '../engine.dart';
import '../ps_body.dart';

/// The Auto Show: its settings, and start, stop and commands while it plays.
/// Shares it as a [PlayerAutoShowLink] for the Lab.
///
/// Port of `/api/auto*` and the AUTO SHOW block in `df_aim_gui.ps1`.
void registerAutoRoutes(Engine e) {
  final auto = AutoShow(
    show: e.show,
    sxOpen: () => !e.workspace.studio && e.sx.running,
    studio: () => e.workspace.studio,
    player: () => e.find<PlayerControl>(),
  );
  e.provide<AutoShow>(auto);
  e.onStop(auto.stop);
  e.provide<PlayerAutoShowLink>(auto);

  e.api.get('/api/auto', (req) {
    final i = autoGet(e.show());
    return AutoInfo(
      show: i.show,
      config: i.config,
      buttons: i.buttons,
      ready: i.ready,
      open: i.open,
      setup: i.setup,
      player: e.find<PlayerControl>()?.running ?? false,
      status: auto.status(),
    );
  });

  e.api.get('/api/auto/status', (req) => AutoAnswer(ok: true, status: auto.status()));

  e.api.post('/api/auto/save', (req) {
    // `if (-not $body.config)`. Settings that are not an object are refused too.
    final config = req.body['config'];
    if (!psTruthy(config) || config is! Map) throw ToolError('Nothing to save.');
    final r = autoSave(e.show(), config.cast<String, Object?>());
    auto.reload();
    return {'ok': true, 'out': r.report, 'error': '', 'config': autoConfigJson(r.config)};
  });

  e.api.post('/api/auto/start', (req) {
    if (e.workspace.studio && e.find<PlayerControl>()?.running != true) throw ToolError('Start the SX Player before starting Auto Show.');
    return auto.start(bodyText(req.body['look']));
  });

  e.api.post('/api/auto/stop', (req) async => AutoAnswer(ok: true, status: await auto.stop()));

  e.api.post('/api/auto/cmd', (req) async {
    final c = bodyText(req.body['cmd']), v = bodyText(req.body['v']);
    final cmd = AutoCmd.values.where((x) => psEq(x.name, c)).firstOrNull;
    if (cmd == null ||
        (cmd == AutoCmd.bpm && !RegExp(r'^\d{2,3}(\.\d)?$').hasMatch(v)) ||
        (cmd == AutoCmd.go && !RegExp(r'^[0-9a-f]{8}$', caseSensitive: false).hasMatch(v))) {
      throw ToolError('Unknown command.');
    }
    final ok = auto.command(cmd, v);
    await auto.tick();
    return AutoAnswer(ok: ok, error: ok ? '' : "The Auto Show isn't playing.", status: auto.status());
  });
}
