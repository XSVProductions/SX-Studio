import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../sx/remote_setup.dart';

typedef MacQuery = Future<String?> Function(String program, List<String> args);

Future<String?> _query(String program, List<String> args) async {
  Process? child;
  try {
    final p = await Process.start(program, args, environment: {'LC_ALL': 'C'});
    child = p;
    final result = await Future.wait<Object>([p.exitCode, p.stdout.transform(utf8.decoder).join(), p.stderr.drain<int>(0)]).timeout(const Duration(seconds: 2));
    return result.first == 0 ? result[1] as String : null;
  } on TimeoutException {
    child?.kill(ProcessSignal.sigkill);
    return null;
  } on Exception {
    return null;
  }
}

/// Read only. Never open a MIDI or DMX port to see whether a box is there.
Future<List<PreItem>> macPreshow(ShowEnv env, DmxSpec output, {String? project, MacQuery query = _query}) async {
  final items = <PreItem>[];
  void add(String group, String level, String title, [String detail = '']) => items.add(PreItem(group: group, level: level, title: title, detail: detail));
  void unknown(String group, String what) => add(group, 'info', 'Could not check $what');

  final data = await Future.wait([
    query('/usr/bin/pmset', ['-g', 'batt']),
    query('/usr/bin/pmset', ['-g', 'custom']),
    query('/bin/df', ['-Pk', project ?? env.root]),
    query('/usr/sbin/ioreg', ['-p', 'IOUSB', '-l', '-w', '0']),
    if (project == null) query('/usr/sbin/netstat', ['-an', '-p', 'tcp']),
    if (project == null) query('/bin/ps', ['-axo', 'comm=']),
  ]);

  final power = data[0] ?? '';
  final source = RegExp("Now drawing from '(AC|Battery) Power'").firstMatch(power)?[1];
  final percent = int.tryParse(RegExp(r'InternalBattery[^\n]*?\b(\d{1,3})%').firstMatch(power)?[1] ?? '');
  if (source == null) {
    unknown('Laptop', 'the power source');
  } else {
    add('Laptop', source == 'AC' ? 'ok' : 'error', source == 'AC' ? 'On AC power' : 'Running on battery', source == 'AC' ? '' : 'Plug in the charger.');
  }
  if (percent == null || percent > 100) {
    unknown('Laptop', 'the battery level');
  } else {
    add('Laptop', 'info', 'Battery $percent%');
  }

  // Only the sleep setting under AC Power, never displaysleep or the battery profile.
  int? sleep;
  var ac = false;
  for (final line in const LineSplitter().convert(data[1] ?? '')) {
    final text = line.trim();
    if (text.endsWith(':')) ac = text == 'AC Power:';
    if (ac && RegExp(r'^sleep\s+\d+$').hasMatch(text)) sleep = int.tryParse(text.split(RegExp(r'\s+')).last);
  }
  if (sleep == null) {
    unknown('Laptop', 'sleep settings on AC power');
  } else if (sleep == 0) {
    add('Laptop', 'ok', 'Idle sleep is off on AC power');
  } else {
    add('Laptop', 'warn', 'Idle sleep is set to $sleep min on AC power', 'Check the sleep settings before the show.');
  }

  final disk = RegExp(r'^/dev/\S+\s+\d+\s+\d+\s+(\d+)\s+\d+%', multiLine: true).firstMatch(data[2] ?? '');
  final free = int.tryParse(disk?[1] ?? '');
  if (free == null) {
    unknown('Laptop', 'free space on the show disk');
  } else {
    final gb = (free / 1048576).toStringAsFixed(1);
    add('Laptop', free < 1048576 ? 'warn' : 'info', '$gb GiB free on the show disk');
  }

  final products = RegExp(r'"USB Product Name"\s*=\s*"([^"]+)"').allMatches(data[3] ?? '').map((m) => m[1]!).toSet();
  void device(String label, String pattern) {
    final match = products.where(RegExp(pattern, caseSensitive: false).hasMatch).firstOrNull;
    if (match != null) {
      add('Gear', 'ok', '$label detected over USB', match);
    } else {
      add('Gear', 'info', 'Could not confirm $label over USB', 'Check the device and cable.');
    }
  }

  device('APC mini', r'\bAPC\s*mini\b');
  device('APC40', r'\bAPC\s*40\b');
  if (efkPart(output) != null) device('Chauvet DMX interface', r'\b(?:D512S?|Xpress[- ]?(?:512S?|1024))\b');
  if (output is EnttecProSpec || (output is MultiDmxSpec && output.parts.any((p) => p is EnttecProSpec))) {
    device('Enttec DMX USB Pro', r'\bDMX USB PRO\b');
  }

  if (project == null) {
    String settings = '';
    try {
      settings = readText(paramIniPath(env));
    } on FileSystemException {
      // The beat link settings are unknown.
    }
    String? setting(String key) => RegExp('^$key = (.+)', multiLine: true, caseSensitive: false).firstMatch(settings)?[1]?.trim();
    final enabled = setting('OS2LENABLE')?.toLowerCase();
    final port = int.tryParse(setting('OS2LPORT') ?? '7350');
    final tcp = data[4] ?? '';
    final processes = data[5] ?? '';
    if (enabled == 'no') {
      add('Gear', 'info', 'VirtualDJ beat link is off in ShowXpress');
    } else if (enabled != 'yes' || port == null || port < 1 || port > 65535 || !tcp.contains('Local Address')) {
      unknown('Gear', 'the VirtualDJ beat link');
    } else if (RegExp(
      r'^tcp\S*\s+\d+\s+\d+\s+\S+\.'
      '$port'
      r'\s+\S+\s+ESTABLISHED\b',
      multiLine: true,
    ).hasMatch(tcp)) {
      add('Gear', 'ok', 'Beat link port $port has a connection');
    } else if (processes.trim().isEmpty) {
      unknown('Gear', 'whether VirtualDJ is running');
    } else if (RegExp(r'(^|/)VirtualDJ[^/\r\n]*$', multiLine: true, caseSensitive: false).hasMatch(processes)) {
      add('Gear', 'warn', 'VirtualDJ is running but the beat link is not connected');
    } else {
      add('Gear', 'info', 'No connection on beat link port $port');
    }
  }
  return items;
}
