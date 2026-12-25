import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../ps_compat.dart';
import '../show/live_ini.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'cs_compat.dart';
import 'player_core.dart';
import 'player_source.dart' show numJson, numOfJson;

// What the SX Player reads from the show before it plays: the live board,
// ShowXpress's MIDI and OS2L settings, the start tempo, and the list the
// SX Player screen draws its buttons from.

final _intRx = RegExp(r'^-?\d+$');
final _digitsRx = RegExp(r'^\d+$');
final _extRx = RegExp(r'\.(scex|gpj)$', caseSensitive: false);

int _int(String? v, int d) => _intRx.hasMatch(v ?? '') ? int.parse(v!) : d;

/// A button's title, or its file name without the extension when it has none.
String _title(LiveButton b) => b.title.isNotEmpty ? b.title : b.name.replaceFirst(_extRx, '');

/// `[double]::TryParse` of live.ini `beats`: 0 when it isn't a number (the
/// failed parse writes 0 over the default of 1).
double _beats(String? v) => csDouble(v ?? '') ?? 0;

/// A master fader as the player listens to it.
class BoardFader {
  const BoardFader(this.k, this.speed, this.ch, this.cc);

  /// 0-based fader number.
  final int k;

  /// A speed fader, not a dimmer.
  final bool speed;

  /// MIDI channel, and the APC mini CC that moves it (-1 for none).
  final int ch, cc;

  /// For an .sxshow file.
  List<Object> toJson() => [k, speed, ch, cc];

  /// Reads what [toJson] wrote.
  factory BoardFader.fromJson(Object? j) => switch (j) {
    [final int k, final bool speed, final int ch, final int cc] => BoardFader(k, speed, ch, cc),
    _ => throw FormatException('a fader should be [k, speed, channel, cc], got $j'),
  };
}

/// A live.ini button as the player plays it.
class BoardButton {
  const BoardButton({
    required this.sec,
    required this.rel,
    required this.title,
    required this.page,
    required this.swap,
    required this.fader,
    required this.key,
    required this.inCh,
    required this.note,
    required this.outCh,
    required this.outNote,
    required this.onV,
    required this.offV,
    this.beat,
  });

  /// Its live.ini section.
  final String sec;

  /// Its file from the show folder (`scenes/RED.scex`), '' when none was found.
  final String rel;
  final String title;
  final int page;

  /// Its page swaps (one button on at a time).
  final bool swap;

  /// The master speed fader it follows, 0 for none.
  final int fader;

  /// Keyboard trigger.
  final String key;

  /// APC mini pad in (channel, note) and its light out (channel, note, on and off values). -1 for none.
  final int inCh, note, outCh, outNote, onV, offV;

  /// Runs to the beat: flash mode, and beats per round.
  final ({bool flash, double beats})? beat;

  /// For an .sxshow file.
  Json toJson() => {
    'sec': sec,
    'rel': rel,
    'title': title,
    'page': page,
    'swap': swap,
    'fader': fader,
    'key': key,
    'midi': [inCh, note, outCh, outNote, onV, offV],
    if (beat case final b?) 'beat': {'flash': b.flash, 'beats': numJson(b.beats)},
  };

  /// Reads what [toJson] wrote.
  factory BoardButton.fromJson(Json j) {
    final m = j.intList('midi');
    if (m.length != 6) throw FormatException('"midi" should have 6 numbers, got $m');
    final b = j.objOrNull('beat');
    return BoardButton(
      sec: j.str('sec'),
      rel: j.str('rel'),
      title: j.str('title'),
      page: j.integer('page'),
      swap: j['swap'] == true,
      fader: j.integer('fader'),
      key: j.str('key'),
      inCh: m[0],
      note: m[1],
      outCh: m[2],
      outNote: m[3],
      onV: m[4],
      offV: m[5],
      beat: b == null ? null : (flash: b['flash'] == true, beats: numOfJson(b['beats'])),
    );
  }
}

/// What the player needs from live.ini: its master faders and buttons.
class PlayerBoard {
  const PlayerBoard(this.faders, this.buttons);

  final List<BoardFader> faders;
  final List<BoardButton> buttons;

  /// For an .sxshow file.
  Json toJson() => {
    'faders': [for (final f in faders) f.toJson()],
    'buttons': [for (final b in buttons) b.toJson()],
  };

  /// Reads what [toJson] wrote.
  factory PlayerBoard.fromJson(Json j) => PlayerBoard([
    if (j['faders'] case final List<Object?> fs)
      for (final f in fs) BoardFader.fromJson(f),
  ], j.list('buttons', BoardButton.fromJson));
}

/// Reads live.ini's buttons and master faders. The reading half of
/// `Set-PlayerBoard`.
PlayerBoard boardOf(ShowEnv env) {
  final info = LiveInfo.read(env);
  final faders = <BoardFader>[];
  for (final f in info.faders) {
    final n = f.k + 1;
    // A fader on another controller gets no CC: the player only listens to the APC mini (MIDI device 0).
    final ty = _int(info.live['fader${n}_midi_device'], 0) != 0 ? -1 : _int(info.live['fader${n}_midi_type'], -1);
    faders.add(BoardFader(f.k, f.type == '1', _int(info.live['fader${n}_midi_channel'], 1), ty == 1 ? _int(info.live['fader${n}_midi_note'], -1) : -1));
  }
  final swap = <int>{};
  final pageRx = RegExp(r'^page(\d+)$', caseSensitive: false);
  for (final (name, keys) in info.sections) {
    final m = pageRx.firstMatch(name);
    if (m != null && psEq(keys['swap'] ?? '', 'yes')) swap.add(int.parse(m[1]!));
  }
  final buttons = <BoardButton>[];
  for (final b in info.buttons) {
    final k = b.keys;
    final path = scenePath(env, b.name);
    // Only the APC mini's pads (MIDI device 0). A button on another controller (the APC40) isn't on a pad here.
    final note = _int(k['trigger_midi_type'], -1) == 0 && _int(k['trigger_midi_device'], 0) == 0 ? _int(k['trigger_midi_note'], -1) : -1;
    final onote = _int(k['trigger_midiout_type'], -1) == 0 && _int(k['trigger_midiout_device'], 0) == 0 ? _int(k['trigger_midiout_note'], -1) : -1;
    buttons.add(
      BoardButton(
        sec: b.sec,
        rel: path == null ? '' : path.substring(env.root.length + 1),
        title: _title(b),
        page: b.page,
        swap: swap.contains(b.page),
        fader: _int(k['masterspeedfader'], 0),
        key: k['trigger_keyboard'] ?? '',
        inCh: _int(k['trigger_midi_channel'], 1),
        note: note,
        outCh: _int(k['trigger_midiout_channel'], 1),
        outNote: onote,
        onV: _int(k['trigger_midiout_data'], 0),
        offV: _int(k['trigger_midiout_data_off'], 0),
        beat: psEq(k['speed'] ?? '', 'auto_bpm') ? (flash: psEq(k['bpm_trigger'] ?? '', 'flash_mode'), beats: _beats(k['beats'])) : null,
      ),
    );
  }
  return PlayerBoard(faders, buttons);
}

/// Puts [board] into [core], each button's file under the show folder [root].
/// Returns the number of buttons. The loading half of `Set-PlayerBoard`.
int loadBoard(PlayerCore core, PlayerBoard board, String root) {
  core.clearBoard();
  for (final f in board.faders) {
    core.addFader(f.k, f.speed, f.ch, f.cc);
  }
  for (final b in board.buttons) {
    core.addButton(b.sec, b.rel.isEmpty ? '' : '$root/${b.rel}', b.title, b.page, b.swap, b.fader, b.key, b.inCh, b.note, b.outCh, b.outNote, b.onV, b.offV);
    if (b.beat case final t?) core.setBeat(b.sec, t.flash, t.beats);
  }
  return core.buttons;
}

/// Loads live.ini's buttons and master faders into [core]. Returns the
/// number of buttons. Port of `Set-PlayerBoard`.
int loadPlayerBoard(PlayerCore core, ShowEnv env) => loadBoard(core, boardOf(env), env.root);

/// ShowXpress's own MIDI and OS2L choices, from `param.ini` two folders above
/// the show. Port of `Get-MidiNames`.
class PlayerDevices {
  const PlayerDevices({this.midiIn = '', this.midiOut = '', this.os2lPort = 7350});

  /// Read from the show at [root].
  factory PlayerDevices.read(String root) {
    final f = File(p.join(p.dirname(p.dirname(root)), 'param.ini'));
    var midiIn = '', midiOut = '', os2l = 0;
    var inOff = false, outOff = false, os2lOff = false;
    if (f.existsSync()) {
      RegExp rx(String s) => RegExp(s, caseSensitive: false);
      final port = rx(r'^OS2LPORT = (\d+)'), os2lNo = rx(r'^OS2LENABLE = no');
      final inDev = rx(r'^MIDIINDEVICE = (.*)$'), outDev = rx(r'^MIDIOUTDEVICE = (.*)$');
      final inNo = rx(r'^MIDIENABLE = no'), outNo = rx(r'^MIDIOUTENABLE = no');
      for (final l in readLines(f.path)) {
        final pm = port.firstMatch(l);
        if (pm != null) {
          os2l = int.parse(pm[1]!);
        } else if (os2lNo.hasMatch(l)) {
          os2lOff = true;
        }
        final im = inDev.firstMatch(l), om = outDev.firstMatch(l);
        if (im != null) {
          midiIn = im[1]!.trim();
        } else if (om != null) {
          midiOut = om[1]!.trim();
        } else if (inNo.hasMatch(l)) {
          inOff = true;
        } else if (outNo.hasMatch(l)) {
          outOff = true;
        }
      }
    }
    if (os2l == 0) os2l = 7350;
    return PlayerDevices(midiIn: inOff ? '' : midiIn, midiOut: outOff ? '' : midiOut, os2lPort: os2lOff ? 0 : os2l);
  }

  /// Reads Studio-mode MIDI and OS2L device choices from [prefsDir], seeding
  /// once from [legacyRoot]'s ShowXpress `param.ini` when present so APC mini
  /// and OS2L keep working in standalone mode.
  factory PlayerDevices.readForWorkspace(String prefsDir, {String legacyRoot = ''}) {
    final file = File(p.join(prefsDir, 'player_devices.json'));
    if (file.existsSync()) {
      try {
        final raw = jsonDecode(file.readAsStringSync());
        if (raw is Map) {
          final j = raw.cast<String, Object?>();
          final port = j.integerOrNull('os2lPort') ?? 7350;
          return PlayerDevices(midiIn: j.str('midiIn').trim(), midiOut: j.str('midiOut').trim(), os2lPort: port >= 0 && port <= 65535 ? port : 7350);
        }
      } on Object {
        // Damaged file falls back to seeding/defaults below.
      }
    }
    final seeded = legacyRoot.trim().isNotEmpty ? PlayerDevices.read(legacyRoot) : const PlayerDevices();
    try {
      seeded.write(prefsDir);
    } on Object {
      // Read-only settings folder still returns the seeded devices.
    }
    return seeded;
  }

  void write(String prefsDir) {
    final file = File(p.join(prefsDir, 'player_devices.json'));
    file.parent.createSync(recursive: true);
    writeTextSafely(file.path, '${const JsonEncoder.withIndent('  ').convert({'midiIn': midiIn, 'midiOut': midiOut, 'os2lPort': os2lPort})}\n', bom: false);
  }

  /// MIDI device names, '' for none.
  final String midiIn, midiOut;

  /// VirtualDJ's OS2L port, 0 when OS2L is off.
  final int os2lPort;
}

/// The Auto Show's BPM (`auto_show.json`), else 120. live.ini `manual_bpm`
/// is ShowXpress's sound-to-light setting, not a tempo. Port of `Get-StartBpm`.
double playerStartBpm(String root) {
  final f = File(p.join(root, 'auto_show.json'));
  if (!f.existsSync()) return 120;
  try {
    final j = jsonDecode(readText(f.path));
    if (j is Map && j['bpm'] is num) {
      final b = (j['bpm'] as num).toDouble();
      if (b >= 40 && b <= 250) return b;
    }
  } on FormatException {
    // not JSON: the default
  }
  return 120;
}

/// The show's live pages and buttons for the SX Player screen, and every
/// scene and movement file its own pages can use. Reads only.
///
/// Port of `player.ps1 -List`.
Json playerList(ShowEnv env) {
  final info = LiveInfo.read(env);
  final root = env.root;
  bool pageSwap(int pg) {
    for (final (name, keys) in info.sections) {
      if (psEq(name, 'page$pg')) return psEq(keys['swap'] ?? '', 'yes');
    }
    return false;
  }

  final pages = [
    for (final pg in psSorted<int>(info.pages.keys, [(n) => n]))
      {
        'n': pg,
        'name': info.pages[pg],
        'swap': pageSwap(pg),
        'buttons': [
          for (final b in psSorted<LiveButton>(info.buttons.where((b) => b.page == pg), [
            (b) => psInt('0${b.keys['line'] ?? ''}'),
            (b) => psInt('0${b.keys['column'] ?? ''}'),
          ]))
            _listButton(env, b),
        ],
      },
  ];
  final files = <String>[];
  void addFiles(String dir, bool Function(String name) keep) {
    final d = Directory(p.join(root, dir));
    if (!d.existsSync()) return;
    for (final e in d.listSync().whereType<File>().where(isShowInput)) {
      final n = p.basename(e.path);
      if (keep(n)) files.add(n);
    }
  }

  addFiles('scenes', (n) {
    final x = p.extension(n).toLowerCase();
    return x == '.scex' || x == '.gpj';
  });
  addFiles('Editor/Generator/projects', (n) => n.toLowerCase().endsWith('.gpj'));
  final unique = <String>[];
  for (final n in psSorted<String>(files, [(n) => n])) {
    if (unique.isEmpty || !psEq(unique.last, n)) unique.add(n);
  }
  return {
    'ok': true,
    'show': root,
    'pages': pages,
    'faders': [for (final f in info.faders) f.toJson()],
    'files': unique,
  };
}

Json _listButton(ShowEnv env, LiveButton b) {
  final k = b.keys;
  final path = scenePath(env, b.name);
  final kind = path == null ? 'missing' : (path.toLowerCase().endsWith('.gpj') ? 'gpj' : 'scex');
  final steps = kind == 'scex' ? RegExp(r'<Step[ >]').allMatches(readText(path!)).length : 0;
  final color = k['color'] ?? '';
  final pad = k['trigger_midi_note'] ?? '';
  // A pad only on the APC mini, MIDI device 0 (or no device written).
  final onApcMini = RegExp(r'^0?$').hasMatch(k['trigger_midi_device'] ?? '');
  return {
    'sec': b.sec,
    'title': _title(b),
    'file': b.name,
    'path': path ?? '',
    'kind': kind,
    'steps': steps,
    'line': psInt('0${k['line'] ?? ''}'),
    'col': psInt('0${k['column'] ?? ''}'),
    'color': _digitsRx.hasMatch(color) ? int.parse(color) : -1,
    'bpm': psEq(k['speed'] ?? '', 'auto_bpm'),
    'fader': psInt('0${k['masterspeedfader'] ?? ''}'),
    'key': k['trigger_keyboard'] ?? '',
    'flash': psEq(k['bpm_trigger'] ?? '', 'flash_mode'),
    'beats': _beats(k['beats']),
    'pad': _digitsRx.hasMatch(pad) && onApcMini ? int.parse(pad) : -1,
  };
}
