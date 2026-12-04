import 'dart:io';

import '../../player/cs_compat.dart';
import '../../player/lab_player.dart';
import '../../player/player_commands.dart';
import '../../player/player_links.dart';
import '../../player/player_show.dart';
import '../../sx/auto_player.dart';
import '../engine.dart';
import '../ps_body.dart';

/// The SX Player: its list, start, stop, commands, status, and the hand-over
/// to ShowXpress. Port of the `/api/lab...` routes of `df_aim_gui.ps1`.
///
/// Shares the player with the other areas: `e.find<PlayerControl>()` for
/// the Auto Show and `e.find<LabPlayerHooks>()` for settings.
void registerLabRoutes(Engine e) {
  final lab = LabPlayer(e);
  e.provide(lab);
  e.provide<PlayerControl>(lab);
  e.provide<LabPlayerHooks>(lab);

  e.api.get('/api/lab', (req) => playerList(e.show()));

  e.api.get(
    '/api/lab/status',
    (req) => {
      'ok': true,
      'running': lab.running,
      'status': lab.statusJson,
      'event': lab.event?.toJson(),
      if (lab.handAt case final at?) 'handAt': roundTripDate(at),
    },
  );

  // Hand over to ShowXpress later: {mins: 1..600} from now, {at: 'HH:MM'} the
  // next time the clock says so, or {} to cancel. New in SX Studio.
  e.api.post('/api/lab/handat', (req) {
    final mins = req.body['mins'], at = bodyText(req.body['at']).trim();
    if (mins == null && at.isEmpty) {
      lab.handOverAt(null);
      return {'ok': true};
    }
    if (!lab.running) return {'ok': false, 'error': "The SX Player isn't playing."};
    final now = DateTime.now();
    DateTime when;
    if (mins != null) {
      if (mins is! int || mins < 1 || mins > 600) return {'ok': false, 'error': 'Pick 1 to 600 minutes.'};
      when = now.add(Duration(minutes: mins));
    } else {
      final m = RegExp(r'^(\d{1,2})[:.](\d{2})$').firstMatch(at);
      final h = m == null ? -1 : int.parse(m[1]!), mm = m == null ? -1 : int.parse(m[2]!);
      if (h < 0 || h > 23 || mm < 0 || mm > 59) return {'ok': false, 'error': 'Type a time like 20:30.'};
      when = DateTime(now.year, now.month, now.day, h, mm);
      if (!when.isAfter(now)) when = when.add(const Duration(days: 1));
    }
    lab.handOverAt(when);
    return {'ok': true, 'handAt': roundTripDate(when), 'out': '  Hands over to ShowXpress at ${clockText(when)}'};
  });

  e.api.post('/api/lab/snap', (req) async => {'ok': true, 'titles': await lab.snap()});

  e.api.post('/api/lab/handoff', (req) async {
    if (!lab.running) {
      final r = await e.sx.launch();
      return {'ok': r.ok, 'error': r.error, 'titles': <String>[], 'test': lab.test};
    }
    return lab.handoff(launch: true, why: 'Handed over to ShowXpress.');
  });

  e.api.post('/api/lab/start', (req) => lab.startFromScreen(stopNova: psTruthy(req.body['stopNova'])));

  e.api.post('/api/lab/cmd', (req) {
    const gone = {'ok': false, 'gone': true, 'error': 'The SX Player stopped.'};
    if (!lab.running) return gone;
    final body = req.body;
    // `$c -eq 'press'` and the rest ignore case
    final c = bodyText(body['cmd']).toLowerCase();
    PlayerCommand? cmd;
    var err = '';
    const notThere = 'That button is not in the show any more - press Reload.';
    switch (c) {
      case 'press':
        final b = lab.labButton(bodyText(body['sec']));
        if (b != null && extraButtonRx.hasMatch(b.sec) && b.kind == 'missing') {
          err = 'The file for ${b.title} is missing.';
        } else if (!lab.isPlayable(b)) {
          err = notThere;
        } else {
          cmd = PressCommand(b!.sec);
        }
      case 'fader':
        final k = csInt(bodyText(body['k'])), v = csDouble(bodyText(body['v']));
        // NaN is refused here: the old server let it through and it garbled the button's clock
        if (k == null || k < 0 || k > 15 || v == null || v.isNaN) {
          err = 'Bad fader value.';
        } else {
          cmd = FaderCommand(k, double.parse(v.clamp(0.0, 1.0).toStringAsFixed(4)));
        }
      case 'tap':
        cmd = const TapCommand();
      case 'sync':
        cmd = const SyncCommand();
      case 'bpm':
        final v = csDouble(bodyText(body['v']));
        if (v != null && v >= 40 && v <= 250) {
          cmd = BpmCommand(double.parse(v.toStringAsFixed(2)));
        } else {
          err = 'The BPM has to be 40 to 250.';
        }
      case 'key':
        final k = bodyText(body['key']).toLowerCase();
        if (RegExp(r'^[a-z0-9]$').hasMatch(k)) {
          cmd = KeyCommand(k);
        } else {
          err = 'Bad key.';
        }
      case 'on' || 'off':
        final b = lab.labButton(bodyText(body['sec']));
        if (!lab.isPlayable(b)) {
          err = notThere;
        } else if (c == 'off') {
          cmd = PlayOff(b!.sec);
        } else if (!(b!.kind == 'scex' || b.kind == 'gpj') || !File(b.path).existsSync()) {
          err = 'The file for ${b.title} is missing.';
        } else {
          cmd = PlayOn(b.sec, b.path);
        }
      case 'alloff':
        cmd = const AllOffCommand();
      case 'bo':
        cmd = BlackoutCommand(psTruthy(body['on']));
      default:
        err = 'Unknown player command.';
    }
    if (err.isNotEmpty) return {'ok': false, 'error': err};
    if (!lab.send(cmd!)) return gone;
    return {'ok': true};
  });

  e.api.post('/api/lab/stop', (req) async {
    lab.handOverAt(null);
    await lab.stop();
    // an Auto Show on the player goes back to ShowXpress (it waits there until ShowXpress is open)
    final auto = e.find<PlayerAutoShowLink>();
    if ((auto?.running ?? false) && auto!.onPlayer) {
      if (e.workspace.studio) {
        await e.find<AutoShow>()?.stop();
      } else {
        await auto.restart();
      }
    }
    return {'ok': true};
  });
}
