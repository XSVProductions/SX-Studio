import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../../dmx/default_dmx.dart';
import '../../dmx/dmx_output.dart';
import '../../dmx/enttec_pro.dart';
import '../../dmx/net_adapters.dart';
import '../../dmx/output_settings.dart';
import '../../player/lab_player.dart';
import '../../show/show_env.dart';
import '../engine.dart';

/// Settings > DMX output: which interface SX Studio itself sends DMX
/// through (the Chauvet box, an Enttec DMX USB Pro, Art-Net, sACN, or two at once).
/// New in the Flutter app. Laptop only, like the other settings that change
/// how this computer works.
///
/// The saved setting is put to use at start-up, and after a save it applies
/// the next time the SX Player, Live Aim or a preview opens the output. When
/// the engine was started with a test output (`--dmx-log`), that one stays.
void registerDmxOutputRoutes(Engine e) {
  File file() => dmxOutputFile(e.workspace.preferences);
  final test = e.config.dmx != null;
  void apply(DmxOutputSettings s) {
    if (!test) e.dmx.spec = dmxSpecFor(s, defaultDmxSpec());
  }

  apply(readDmxOutput(file()));

  Future<DmxOutputInfo> info({String message = '', String warning = '', DmxOutputSettings? s, String found = ''}) async {
    final current = s ?? readDmxOutput(file());
    List<String> ports;
    try {
      ports = serialPortNames();
    } on Object {
      ports = const [];
    }
    final adapters = await listIpv4Adapters();
    var warn = warning;
    if (warn.isEmpty) {
      warn = e.dmx.live?.warning ?? '';
      if (warn.isEmpty) warn = e.find<LabPlayer>()?.dmxWarning ?? '';
      if (warn.isEmpty && (current.kind.usesArtnet || current.kind.usesSacn) && current.netInterface.isNotEmpty) {
        final addr = InternetAddress.tryParse(current.netInterface);
        final present = (addr != null && addr.isLoopback) || adapters.any((a) => a.address == current.netInterface);
        if (!present) warn = 'Saved network adapter ${current.netInterface} was not found; using Automatic.';
      }
    }
    return DmxOutputInfo(settings: current, ports: ports, adapters: adapters, busy: e.dmx.busy, test: test, warning: warn, message: message, found: found);
  }

  e.api.get('/api/dmx-output', (req) => info(), phone: false);

  e.api.post('/api/dmx-output/save', (req) async {
    final raw = req.body['settings'];
    if (raw is! Map) throw ToolError('Nothing to save.');
    final s = DmxOutputSettings.fromJson(raw.cast<String, Object?>());
    writeDmxOutput(file(), s);
    apply(s);
    return info(
      s: s,
      message: test
          ? 'Saved. This copy of SX Studio runs with its test output, so it is not used here.'
          : e.dmx.busy
          ? 'Saved. It applies the next time the SX Player or Live Aim starts.'
          : 'Saved.',
    );
  }, phone: false);

  e.api.post('/api/dmx-output/find', (req) async {
    if (e.dmx.busy) throw ToolError('SX Studio is sending DMX right now. Stop the SX Player or Live Aim first.');
    final port = findEnttecPort();
    return info(
      message: port == null ? 'No Enttec DMX USB Pro answered. Check its USB cable.' : 'Found an Enttec DMX USB Pro on $port. Save to keep it.',
      found: port ?? '',
    );
  }, phone: false);

  e.api.post('/api/dmx-output/check', (req) async {
    if (e.dmx.busy) throw ToolError('SX Studio is sending DMX right now, so the output works. Stop the SX Player or Live Aim to check it again.');
    final s = readDmxOutput(file());
    if (s.kind.usesChauvet && e.sx.running) throw ToolError('ShowXpress is open and holds the Chauvet box. Close it first, then check again.');
    try {
      final out = await openDmx(e.dmx.spec);
      final name = out.name;
      final warn = dmxWarning(out);
      await out.close();
      return await info(
        warning: warn,
        message:
            'Opened $name and closed it again.${s.kind.usesArtnet || s.kind.usesSacn ? ' ${s.kind.usesSacn ? 'sACN' : 'Art-Net'} sends without an answer, so check a light to be sure.' : ''}',
      );
    } on DmxError catch (err) {
      return info(message: err.message);
    }
  }, phone: false);
}
