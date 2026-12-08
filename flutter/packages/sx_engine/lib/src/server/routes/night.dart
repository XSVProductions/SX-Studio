import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../tools/cues.dart';
import '../../tools/night.dart';
import '../edit_revision.dart';
import '../engine.dart';
import '../phone.dart';

/// Run the night: the Next moment rail and the kiosk. Phones run the night
/// too; only the laptop edits it or hands out the kiosk link. New in SX Studio.
void registerNightRoutes(Engine e) {
  final cues = e.find<CueControl>()!;
  final night = NightControl(folder: () => e.workspace.preferences, cues: cues);
  e.provide<NightControl>(night);

  // the player's status comes five times a second: wait for one, so the
  // answer shows the new moment playing
  Future<NightInfo> settled(NightInfo Function() change) async {
    change();
    await Future<void>.delayed(const Duration(milliseconds: 300));
    return night.info();
  }

  final edits = EditRevision(() => night.info().toJson(), otherEditor: 'Earlier session');
  e.api.get('/api/night', (req) => night.info());

  e.api.post('/api/night/save', (req) {
    if (req.body['steps'] is! List) throw ToolError('No moments were sent.');
    return edits.save(
      req,
      () => night.save(req.body.list('steps', NightStep.fromJson), req.body.strList('kiosk'), req.body['kioskNext'] == null || req.body.boolean('kioskNext')),
    );
  }, phone: false);

  e.api.post('/api/night/go', (req) {
    final i = req.body['i'];
    if (i is! num || i != i.roundToDouble()) throw ToolError('Which moment?');
    return settled(() => night.go(i.toInt()));
  });
  e.api.post('/api/night/next', (req) => settled(() => night.step(true)));
  e.api.post('/api/night/back', (req) => settled(() => night.step(false)));
  e.api.post('/api/night/end', (req) => settled(night.end));
  e.api.post('/api/night/capture', (req) => {'step': night.capture(DateTime.now()).toJson()}, phone: false);

  // the kiosk: its key reaches these two only (see `kiosk.dart`)
  e.api.get('/api/kiosk/view', (req) => night.kiosk());
  e.api.post('/api/kiosk/press', (req) async {
    if (req.body['next'] == true) {
      night.step(true);
    } else {
      night.kioskPress(req.body.str('id'));
    }
    await Future<void>.delayed(const Duration(milliseconds: 300));
    return night.kiosk();
  });

  Future<KioskLink> link() async {
    final port = e.phonePort ?? e.config.phonePort;
    final local = await localName();
    final hosts = [if (local.isNotEmpty) local, for (final a in await lanAddresses()) a.ip];
    return KioskLink(urls: [for (final h in hosts) 'http://$h:$port/kiosk?k=${e.kiosk.key}'], phoneOn: e.phones.on);
  }

  e.api.get('/api/kiosk/link', (req) => link(), phone: false);
  e.api.post('/api/kiosk/newkey', (req) {
    e.kiosk.renew();
    return link();
  }, phone: false);
}
