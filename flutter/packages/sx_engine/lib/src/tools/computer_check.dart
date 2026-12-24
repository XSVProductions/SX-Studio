import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart';

// THIS COMPUTER: which of the rig checks can be done on the computer the
// Pre-show Check runs on. A Windows laptop and a Mac can do different ones,
// so the operator knows what to check by hand. Reads only.
//   Music detection (Windows audio inputs), BPM input, the DMX output's
//   driver or port, MIDI controllers, and the gear and laptop checks.
//
// New in SX Studio, no old tool to match.

/// What this computer can do, asked by the route so the lines stay testable.
class ComputerFacts {
  const ComputerFacts({
    required this.os,
    required this.dmx,
    this.audioInputs = const [],
    this.serialPorts = const [],
    this.controllers = false,
    this.chauvetDriver = false,
  });

  /// `windows`, `mac` or `other`.
  final String os;

  /// The DMX output set in Settings.
  final DmxSpec dmx;

  /// Audio inputs the music detector could listen to. Windows only.
  final List<String> audioInputs;

  /// Serial ports there are now, for an Enttec.
  final List<String> serialPorts;

  /// SX Studio can read an APC mini or APC40 here.
  final bool controllers;

  /// ShowXpress's Chauvet interface driver is on this computer.
  final bool chauvetDriver;
}

String _list(List<String> names) => names.take(3).join(', ') + (names.length > 3 ? ' and ${names.length - 3} more' : '');

/// The "This computer" lines of the Pre-show Check.
List<PreItem> computerCheck(ComputerFacts f) {
  const group = 'This computer';
  final items = <PreItem>[];
  void add(String level, String title, [String detail = '', String advice = '']) {
    // two outputs of one kind say it once
    if (items.any((i) => i.title == title)) return;
    items.add(PreItem(group: group, level: level, title: title, detail: detail, advice: advice));
  }

  final windows = f.os == 'windows';
  final mac = f.os == 'mac';

  // Music detection listens to an audio input, which SX Studio reads on Windows only.
  if (!windows) {
    add('info', 'Music detection needs Windows', 'Here beat buttons follow VirtualDJ or the BPM you set.');
  } else if (f.audioInputs.isEmpty) {
    add(
      'warn',
      'No audio input for music detection',
      'Beat buttons can still follow VirtualDJ or the BPM you set.',
      'Plug in or switch on a microphone or line input.',
    );
  } else {
    add('ok', 'Music detection can listen here', _list(f.audioInputs));
  }

  if (windows || mac) {
    add('ok', 'BPM input works here', 'A BPM you set, and the VirtualDJ beat link.');
  } else {
    add('info', 'Only a BPM you set works here', 'The VirtualDJ beat link needs Windows or a Mac.');
  }

  void output(DmxSpec s) {
    switch (s) {
      case FakeDmxSpec():
        add('info', 'DMX goes to a test file here', 'No lights get anything from this computer.');
      case EfkDmxSpec():
        if (f.chauvetDriver) {
          add('ok', 'The Chauvet interface driver is here', 'It comes with ShowXpress.');
        } else {
          add(
            'warn',
            'The Chauvet interface driver is not on this computer',
            'It comes with ShowXpress.',
            'Install ShowXpress, or pick Enttec, Art-Net or sACN in Settings, DMX output.',
          );
        }
      case EnttecProSpec():
        if (mac) {
          add('info', 'Check the Enttec in DMX output settings', 'A USB serial port alone cannot identify an Enttec.');
        } else if (f.serialPorts.isEmpty) {
          add('warn', 'No serial port for an Enttec here', 'An Enttec shows up as a serial port once it is plugged in.', 'Plug it in.');
        } else {
          add('ok', 'An Enttec can be used here', 'Serial ports now: ${_list(f.serialPorts)}.');
        }
      case ArtNetSpec() || SacnSpec():
        add('ok', 'Network DMX works here', 'Art-Net and sACN go out over the network from any computer.');
      case MultiDmxSpec(:final parts):
        parts.forEach(output);
    }
  }

  output(f.dmx);

  if (f.controllers) {
    add('ok', 'APC mini and APC40 work here');
  } else {
    add('info', 'APC mini and APC40 do not work here', 'SX Studio reads MIDI controllers on Windows, and on a Mac in the SX Studio app.');
  }

  if (!windows && !mac) {
    add('info', 'Gear and laptop checks need Windows', 'Check the controller, the DMX interface, the charger and sleep settings by hand.');
  }
  return items;
}
