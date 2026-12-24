import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../audio/audio_input.dart';
import '../../audio/music_runner.dart';
import '../../dmx/dmx_output.dart';
import '../../dmx/enttec_pro.dart';
import '../../dmx/helper_dmx.dart';
import '../../dmx/nova.dart';
import '../../player/midi_mac.dart' show macMidiAvailable;
import '../../player/player_links.dart';
import '../../player/player_show.dart';
import '../../show/show_env.dart';
import '../../sx/desktop_sx_app.dart';
import '../../sx/sx_app.dart';
import '../../system/laptop.dart';
import '../../tools/computer_check.dart';
import '../../tools/mac_preshow.dart';
import '../../tools/player_check.dart';
import '../../tools/preshow.dart';
import '../engine.dart';
import '../ps_body.dart';

final _fixKey = RegExp(r'^(sleep|usb|restart)$', caseSensitive: false);

/// The Pre-show Check, with the SX Player's lines after the old tool's
/// (`playerCheck`). A test can hand the engine its own [Laptop] with
/// `engine.provide<Laptop>(...)`, and its own [PlayerCheckFacts] with
/// `engine.provide<PlayerCheckFacts>(...)`.
void registerPreshowRoutes(Engine e) {
  Laptop? real;
  Laptop laptop() => e.find<Laptop>() ?? (real ??= Laptop());

  e.api.get('/api/pre', (req) async {
    final studio = e.workspace.studio;
    final project = e.workspace.project;
    if (studio && project == null) {
      return const PreReport(
        show: '',
        items: [
          PreItem(
            group: 'Show',
            level: 'warn',
            title: 'No standalone show is open',
            fix: PreFix(key: 'tab:settings', label: 'Open Settings'),
          ),
        ],
      );
    }
    final env = e.show();
    final laptopCheck = _AskOnce(laptop());
    final items = <PreItem>[];
    Future<void> check(String name, Future<List<PreItem>> Function() run) async {
      try {
        items.addAll(await run());
      } catch (error) {
        items.add(
          PreItem(
            group: 'Checks',
            level: 'warn',
            title: "Couldn't check $name",
            detail: error is ToolError ? error.message : '',
            fix: const PreFix(key: 'retry', label: 'Retry'),
          ),
        );
      }
    }

    final player = e.find<PlayerControl>();
    final status = player?.status?.json;
    final running = player?.running == true;
    final (level, title, detail) = switch ((running, status?['iface'], status?['bo'])) {
      (false, _, _) => ('info', 'SX Player is stopped', 'Start playback and check a fixture to confirm output.'),
      (true, 'none', _) => ('error', 'No DMX interface', 'SX Player is sending to 3D View only.'),
      (true, 'lost', _) => ('error', 'DMX interface disconnected', 'Reconnect the interface and check the rig.'),
      (true, 'ok', true) => ('warn', 'SX Player blackout is on', 'Open Player to check the blackout control.'),
      (true, 'ok', _) when e.dmx.spec is! FakeDmxSpec => ('ok', 'SX Player output is active', 'Check that a fixture responds.'),
      _ => ('info', 'SX Player live DMX is unconfirmed', 'Check the output destination in SX Player.'),
    };
    if (studio || running) items.add(PreItem(group: 'Output', level: level, title: title, detail: detail));

    await check('show and laptop', () async => preshowCheck(env, laptopCheck, project: project?.path, mac: Platform.isMacOS).items);
    if (Platform.isMacOS) await check('Mac hardware', () => macPreshow(env, e.dmx.spec, project: project?.path));
    await check('SX Player', () async {
      final facts = e.find<PlayerCheckFacts>() ?? await _playerFacts(e, env, studio: studio);
      return playerCheck(env, facts, laptopCheck.windows ? laptopCheck.facts() : null, studio: studio);
    });
    await check('computer capabilities', () async => computerCheck(e.find<ComputerFacts>() ?? _computerFacts(e)));
    return PreReport(show: project?.path ?? env.root, items: items);
  });

  e.api.post('/api/pre/fix', (req) {
    final key = bodyText(req.body['key']);
    if (!_fixKey.hasMatch(key)) throw ToolError('Unknown fix.');
    return preshowFix(laptop(), key);
  });
}

/// Asks the operating system once per check: the old tool's lines and the
/// SX Player's read the same facts, and asking takes a second or two.
class _AskOnce implements Laptop {
  _AskOnce(this._l);

  final Laptop _l;
  LaptopFacts? _f;

  @override
  bool get windows => _l.windows;

  @override
  LaptopFacts facts() => _f ??= _l.facts();

  @override
  String fix(LaptopFix f) => _l.fix(f);
}

/// What the SX Player's lines need, asked from this computer. Opens nothing:
/// the DMX interface and ShowXpress stay as they are.
Future<PlayerCheckFacts> _playerFacts(Engine e, ShowEnv env, {required bool studio}) async {
  Json? buttons;
  try {
    buttons = playerList(env);
  } on Object {
    buttons = null;
  }
  return PlayerCheckFacts(
    dmx: e.dmx.spec,
    sxInstalled: !studio && _sxInstalled(e.sx),
    serialPorts: serialPortNames(),
    mac: Platform.isMacOS,
    novaRunning: Platform.isWindows && await novaRunning(),
    music: e.find<MusicRunner>()?.status(),
    buttons: buttons,
  );
}

/// What this computer can do, for the "This computer" lines.
ComputerFacts _computerFacts(Engine e) {
  List<String> ask(List<String> Function() names) {
    try {
      return names();
    } on Object {
      return const [];
    }
  }

  bool chauvet(DmxSpec s) => switch (s) {
    EfkDmxSpec(:final driverDir) => driverDir.isNotEmpty && File(p.join(driverDir, Platform.isMacOS ? 'efk_hardware.dylib' : 'efk_hardware.dll')).existsSync(),
    MultiDmxSpec(:final parts) => parts.any(chauvet),
    _ => false,
  };

  return ComputerFacts(
    os: Platform.isWindows ? 'windows' : (Platform.isMacOS ? 'mac' : 'other'),
    dmx: e.dmx.spec,
    audioInputs: ask(audioInputNames),
    canListen: liveAudioAvailable,
    serialPorts: ask(serialPortNames),
    // winmm on Windows, the app's CoreMIDI calls on a Mac
    controllers: Platform.isWindows || macMidiAvailable,
    chauvetDriver: chauvet(e.dmx.spec),
  );
}

/// ShowXpress is on this computer, so the safety handover can open it.
bool _sxInstalled(SxApp sx) => switch (sx) {
  DesktopSxApp(os: final WindowsSx w) => w.exe() != null,
  DesktopSxApp(os: MacSx()) => findSxMacFolder() != null,
  _ => false,
};
