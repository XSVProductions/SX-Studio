import '../../audio/music_runner.dart';
import '../../compare/compare_runner.dart';
import '../../compare/sx_artnet.dart';
import '../../player/player_links.dart';
import '../../show/file_edits.dart';
import '../../show/show_env.dart';
import '../../sx/sx_remote.dart';
import '../api.dart';
import '../engine.dart';
import '../ps_body.dart';

/// The output comparison, in the SX Player tab: set ShowXpress up to send
/// Art-Net, press and record each button, compare with the SX Player. New in
/// the Flutter app. Phones reach all of it.
void registerCompareRoutes(Engine e) {
  final runner = CompareRunner(
    show: e.show,
    settingsFolder: e.settingsFolder,
    press: (action, titles, {solo = false}) => remoteAction(e.show(), action, titles: titles, solo: solo),
    launch: () => e.sx.launch(),
    busy: () {
      if (e.dmx.busy) return 'SX Studio is sending DMX itself (the SX Player or a live tool). Stop it first.';
      if (e.find<MusicRunner>()?.running ?? false) return 'The music detector is listening and would press buttons too. Stop it first (Strobe tab).';
      if (e.find<PlayerAutoShowLink>()?.running ?? false) return 'The Auto Show is running. Stop it first.';
      return '';
    },
  );
  e.provide<CompareRunner>(runner);
  e.onStop(() async {
    runner.stop();
    await runner.done;
  });

  e.api.get('/api/compare', (req) => runner.info().toJson());

  e.api.get('/api/compare/artnet/preview', (req) {
    final plan = sxArtNetPlan(e.show(), e.settingsFolder, on: req.query['on'] == 'true');
    return {'ok': true, 'revision': plan.revision, 'files': plan.files};
  });

  e.api.post('/api/compare/artnet', queue: Queueable('ShowXpress Art-Net', detail: (b) => psTruthy(b['on']) ? 'on' : 'put back'), (req) {
    final env = e.show();
    env.requireSxClosed();
    final plan = sxArtNetPlan(env, e.settingsFolder, on: psTruthy(req.body['on']));
    if (req.body['revision'] != plan.revision) throw ToolError('The Art-Net changes or show changed. Review both files again.');
    applyFileEdits(plan.edits);
    return {...runner.info().toJson(), 'out': plan.out};
  });

  e.api.post('/api/compare/start', (req) async {
    final titles = [for (final t in bodyTexts(req.body['titles'])) t.trim()].where((t) => t.isNotEmpty).toList();
    final valid = RegExp(r'^[^"|\r\n]{1,80}$');
    if (titles.length > 500 || titles.any((t) => !valid.hasMatch(t))) throw ToolError('Unknown button.');
    final secs = int.tryParse('${req.body['secs'] ?? 20}') ?? 20;
    return (await runner.start(titles, secs)).toJson();
  });

  e.api.post('/api/compare/stop', (req) {
    runner.stop();
    return runner.info().toJson();
  });
}
