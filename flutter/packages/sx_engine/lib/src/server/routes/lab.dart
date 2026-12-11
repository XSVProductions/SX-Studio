import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../../player/cs_compat.dart';
import '../../player/gig_safety_control.dart';
import '../../player/lab_player.dart';
import '../../player/player_commands.dart';
import '../../player/player_links.dart';
import '../../player/player_show.dart';
import '../../ps_compat.dart';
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
  final safety = GigSafetyControl(show: e.show, settingsFolder: () => e.workspace.preferences, lab: () => lab);
  e.provide(lab);
  e.provide(safety);
  e.provide<GigSafetyLink>(safety);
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

  // Plays ({on: true}, the default) or stops one button by its title,
  // starting the SX Player first when it isn't playing. Rig Test and Aim
  // Movers use it for their check scenes (RIG ID, DF CHECK).
  e.api.post('/api/lab/title', (req) async {
    final asked = bodyText(req.body['title']).trim();
    if (asked.isEmpty) return {'ok': false, 'error': 'Which button?'};
    // the player knows a button by its title exactly as the show spells it
    String? inShow() => lab.labMap.values.where((b) => psEq(b.title.trim(), asked)).firstOrNull?.title.trim();
    if (req.body['on'] == false) {
      if (lab.running) lab.titleOff(inShow() ?? asked);
      return {'ok': true};
    }
    var started = false, noDmx = false;
    if (!lab.running) {
      if (req.body['startIfStopped'] == false) return {'ok': false, 'error': 'SX Player stopped. Open Player to start it again.'};
      final s = await lab.startFromScreen(stopNova: false);
      if (s['ok'] != true) return s;
      started = true;
      noDmx = s['noDmx'] == true;
    }
    final title = inShow();
    if (title == null) return {'ok': false, 'started': started, 'error': "$asked is not on the show's pages. Install it first."};
    if (!lab.titleOn(title)) return {'ok': false, 'gone': true, 'error': 'The SX Player stopped.'};
    return {'ok': true, 'started': started, 'noDmx': ?(noDmx ? true : null)};
  });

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

  // ---- F1 Gig Safety and Busking Strip routes (all phone-allowed)

  e.api.get('/api/lab/safety', (_) => safety.snapshot());

  e.api.post('/api/lab/safety/settings', (req) {
    final next = safety.updateSettings(req.body);
    return {'ok': true, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/park', (req) {
    final body = req.body;
    final clearAll = psTruthy(body['clearAll']);
    final parkedIds = body['parkedIds'] is List ? body.strList('parkedIds') : null;
    final headId = body.strOrNull('headId');
    final parked = body.containsKey('parked') ? psTruthy(body['parked']) : null;
    final next = safety.park(headId: headId, parked: parked, clearAll: clearAll, parkedIds: parkedIds);
    return {'ok': true, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/mc-duck', (req) {
    final body = req.body;
    final on = body.containsKey('on') ? psTruthy(body['on']) : null;
    final groups = body['groups'] is List ? body.strList('groups') : null;
    final positionPresetId = body.containsKey('positionPresetId') ? body.str('positionPresetId') : null;
    final next = safety.setMcDuck(on: on, groups: groups, positionPresetId: positionPresetId);
    return {'ok': true, 'on': next.mcDuck, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/photo-lock', (req) {
    final body = req.body;
    final on = body.containsKey('on') ? psTruthy(body['on']) : null;
    final groups = body['groups'] is List ? body.strList('groups') : null;
    final next = safety.setPhotoLock(on: on, groups: groups);
    return {'ok': true, 'on': next.photoLock, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/flash', (req) {
    final body = req.body;
    String mode = body.str('mode').trim().toLowerCase();
    if (mode.isEmpty) {
      mode = psTruthy(body['on']) ? 'flash' : 'off';
    } else if (body.containsKey('on') && !psTruthy(body['on'])) {
      mode = 'off';
    }
    final next = safety.setFlash(mode);
    return {'ok': true, 'mode': next.flash, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/group-dimmer', (req) {
    final body = req.body;
    if (psTruthy(body['reset']) || body['levels'] is Map) {
      final raw = body.objOrNull('levels');
      final levels = <String, double>{};
      if (raw != null) {
        for (final MapEntry(:key, :value) in raw.entries) {
          final v = value is num ? value.toDouble() : csDouble(bodyText(value));
          if (v != null && v.isFinite) levels[key] = v;
        }
      }
      final next = safety.setGroupDimmers(levels: levels, reset: psTruthy(body['reset']));
      return {'ok': true, 'safety': next.toJson()};
    }
    final group = bodyText(body['group']).trim();
    final level = body['level'] is num ? (body['level']! as num).toDouble() : csDouble(bodyText(body['level']));
    if (level == null || !level.isFinite) return {'ok': false, 'error': 'Bad group dimmer value.'};
    final next = safety.setGroupDimmer(group, level);
    return {'ok': true, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/speed', (req) {
    final body = req.body;
    double? speed;
    if (body.containsKey('paused')) {
      speed = psTruthy(body['paused']) ? 0.0 : 1.0;
    } else {
      speed = body['speed'] is num ? (body['speed']! as num).toDouble() : csDouble(bodyText(body['speed']));
    }
    if (speed == null || !speed.isFinite) return {'ok': false, 'error': 'Bad speed value.'};
    final next = safety.setSpeed(speed);
    return {'ok': true, 'speed': next.speed, 'safety': next.toJson()};
  });

  e.api.post('/api/lab/safety/breakdown-hold', (req) {
    final body = req.body;
    final enabled = body.containsKey('enabled') ? psTruthy(body['enabled']) : !safety.state().settings.breakdownHoldEnabled;
    final staleMs = body['staleMs'] is num ? (body['staleMs']! as num).round() : null;
    final thresholdDb = body['thresholdDb'] is num ? (body['thresholdDb']! as num).toDouble() : null;
    final next = safety.setBreakdownHold(enabled: enabled, staleMs: staleMs, thresholdDb: thresholdDb);
    return {'ok': true, 'safety': next.toJson()};
  });
}
