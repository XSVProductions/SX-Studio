import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart';
import '../ps_compat.dart';
import '../show/show_env.dart';
import '../system/laptop.dart';

// THE SX PLAYER AT A GIG: the lines the Pre-show Check adds for a warm-up
// hour or formalities on the SX Player. Reads only.
//   SX Player: ShowXpress can take over, the DMX output the player uses,
//              buttons with no file, NovaLCT, the music detector
//   Laptop:    Windows can't restart for updates tonight
// None of them is an error: a night on ShowXpress alone needs none of this.
//
// New in SX Studio, no old tool to match.

/// What the SX Player lines need from the computer, asked by the route so
/// the lines themselves stay testable.
class PlayerCheckFacts {
  const PlayerCheckFacts({
    required this.dmx,
    this.sxInstalled = false,
    this.mac = false,
    this.serialPorts = const [],
    this.novaRunning = false,
    this.music,
    this.buttons,
  });

  /// The output the SX Player plays on (Settings, DMX output).
  final DmxSpec dmx;

  /// ShowXpress is on this computer, so the safety handover can open it.
  final bool sxInstalled;
  final bool mac;

  /// The serial ports there are now, for an Enttec.
  final List<String> serialPorts;

  /// NovaLCT's USB scanner is running (Windows).
  final bool novaRunning;

  /// What the music detector is doing, or null where it doesn't exist.
  final MusicStatus? music;

  /// `playerList` of the show, or null when it couldn't be read.
  final Json? buttons;
}

const _months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/// [laptop] supplies Windows Update details only on Windows.
List<PreItem> playerCheck(ShowEnv env, PlayerCheckFacts f, LaptopFacts? laptop, {bool studio = false}) {
  final items = <PreItem>[];
  void add(String level, String title, [String detail = '', String advice = '', String group = 'SX Player']) =>
      items.add(PreItem(group: group, level: level, title: title, detail: detail, advice: advice));

  if (!studio && f.sxInstalled) {
    add('ok', 'ShowXpress can take over', "If the SX Player stops and can't start again, SX Studio opens ShowXpress, which carries on with what was playing.");
  } else if (!studio) {
    add('warn', 'ShowXpress not found', "If the SX Player stops and can't start again, nothing takes over.", 'Install ShowXpress on this laptop.');
  }

  void output(DmxSpec s) {
    void line(String level, String title, [String detail = '', String advice = '']) => add(level, title, detail, advice, 'Output');
    switch (s) {
      case FakeDmxSpec():
        line('warn', 'The SX Player sends to a test file', 'No lights get anything from it.');
      case EfkDmxSpec():
        line(
          'info',
          'SX Player output is set to the Chauvet interface',
          studio ? 'Check the interface and DMX cable before starting playback.' : 'This is the saved interface setting.',
        );
      case EnttecProSpec(:final port):
        final set = port.trim();
        if (f.mac) {
          line('info', 'The SX Player uses the Enttec', set.isEmpty ? 'Automatic port selection.' : 'Selected port: $set');
        } else if (set.isNotEmpty) {
          if (f.serialPorts.any((x) => psEq(x, set))) {
            line('ok', 'The SX Player uses the Enttec on $set', 'Its port is there.');
          } else {
            line(studio ? 'error' : 'warn', 'Enttec on $set not found', 'The SX Player plays on it.', 'Plug it in, or pick its port in Settings, DMX output.');
          }
        } else if (f.serialPorts.isEmpty) {
          line(studio ? 'error' : 'warn', 'No DMX interface: no Enttec found', 'The SX Player plays on an Enttec, and no serial port is there.', 'Plug it in.');
        } else {
          line('info', 'The SX Player uses the Enttec', 'It looks for it on ${f.serialPorts.join(', ')}.');
        }
      case ArtNetSpec(:final host):
        line('info', 'The SX Player sends Art-Net to $host', "SX Studio can't see the node from here. Check its lights react once the player plays.");
      case SacnSpec(:final host, :final first):
        line(
          'info',
          'The SX Player sends sACN to ${host.isEmpty ? 'the network (multicast), universe $first' : host}',
          "SX Studio can't see the node from here. Check its lights react once the player plays.",
        );
      case MultiDmxSpec(:final parts):
        parts.forEach(output);
    }
  }

  output(f.dmx);

  final board = f.buttons;
  if (board == null) {
    add(
      'warn',
      "The show's buttons can't be read",
      studio ? '' : 'The SX Player plays the buttons of ShowXpress Live.',
      studio ? 'Open the SX Player tab for details.' : 'Open the SX Player tab: it says what is wrong.',
    );
  } else {
    final missing = <String>[];
    var ready = 0;
    for (final pg in board.list('pages', (j) => j)) {
      for (final b in pg.list('buttons', (j) => j)) {
        if (b['kind'] == 'missing') {
          missing.add('${b['title']}');
        } else {
          ready++;
        }
      }
    }
    if (studio && ready == 0 && missing.isEmpty) {
      add('warn', 'No buttons ready to play', '', 'Add scenes to the SX Player layout.');
    } else if (missing.isEmpty) {
      add('ok', '$ready buttons ready to play');
    } else {
      final names = missing.take(5).join(', ') + (missing.length > 5 ? ' and ${missing.length - 5} more' : '');
      add(
        'warn',
        missing.length == 1 ? '1 button has no file' : '${missing.length} buttons have no file',
        names,
        studio ? 'Open the SX Player layout to review these buttons.' : 'The SX Player skips them. The Health Check shows what is missing.',
      );
    }
  }

  if (f.novaRunning) {
    add(
      'warn',
      'NovaLCT is running',
      'Its USB scanner can hold the DMX interface.',
      'If the SX Player says the interface is not found, let it pause NovaLCT. NovaLCT starts it again by itself.',
    );
  }

  if (f.music case final m?) {
    if (m.running && m.bpm > 0) {
      add('ok', 'The music detector hears a beat', '${m.bpm.round()} BPM from ${m.device}.');
    } else if (m.running) {
      add('warn', 'The music detector hears no beat', 'Listening to ${m.device}.', 'Play some music to check it, or turn its input up.');
    } else if (m.error.isNotEmpty) {
      add('warn', 'The music detector is not listening', m.error);
    } else {
      add('info', 'The music detector is off', 'Beat buttons follow VirtualDJ or the BPM you set.');
    }
  }

  if (laptop != null && !laptop.rebootPending) {
    final now = env.now();
    final until = laptop.updatesPausedUntil;
    final hours = laptop.activeHours;
    if (until != null && until.isAfter(now.add(const Duration(hours: 12)))) {
      final u = until.toLocal();
      add('ok', 'Windows updates are paused', 'Until ${_months[u.month - 1]} ${u.day}.', '', 'Laptop');
    } else if (hours != null) {
      bool covered(int h) => hours.start <= hours.end ? h >= hours.start && h < hours.end : h >= hours.start || h < hours.end;
      final ok = [for (var i = 0; i < 6; i++) (now.hour + i) % 24].every(covered);
      final span = 'Its active hours are ${hours.start}:00 to ${hours.end}:00.';
      if (ok) {
        add('ok', "Windows won't restart for updates in the next hours", span, '', 'Laptop');
      } else {
        add(
          'warn',
          'Windows may restart for updates during the gig',
          '$span Outside them it can restart by itself to finish an update.',
          'Windows Settings, Windows Update: pause updates for 1 week, or set active hours to cover the gig.',
          'Laptop',
        );
      }
    }
  }
  return items;
}
