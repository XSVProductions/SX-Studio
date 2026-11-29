import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:path/path.dart' as p;

import '../dmx/dmx_output.dart';
import '../player/player_core.dart';
import '../player/player_files.dart';
import '../player/player_show.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'dmx_recording.dart';

// OUTPUT COMPARISON: does the SX Player send what ShowXpress sends? A
// ShowXpress recording of one button (compare_runner.dart) is played
// against the SX Player's frames for the same button, channel by channel.
//
// ShowXpress only sends Art-Net once something changes, so its first frame
// comes some time after the press. That frame is the player's time 0, and a
// few time shifts around it are tried, keeping the one that fits best.
//
// Port of the 2026-11-23 dev tool `artnet_cmp.ps1`, with the player in Dart.

/// The frame at [ms] after the start, for one run of a button. Asked with
/// times that only go up.
typedef FrameAt = Uint8List Function(double ms);

/// One DMX channel that came out differently.
class ChannelDiff {
  ChannelDiff({required this.ch, required this.max, required this.avg, required this.sxEnd, required this.playerEnd, required this.where});

  /// 1 to 512, on the recording's universe.
  final int ch;

  /// The largest and the average difference over the recording, 0 to 255.
  final int max;
  final double avg;

  /// The channel's value in ShowXpress's last frame, and in the player's at the same time.
  final int sxEnd, playerEnd;

  /// The fixture and its own channel number, like `@11 140SR (19ch) ch 4`. '' when no fixture is there.
  final String where;
}

/// The result of comparing one button.
class OutputComparison {
  OutputComparison({
    required this.title,
    required this.diffs,
    this.shift = 0,
    this.firstMs = 0,
    this.frames = 0,
    this.ignored = 0,
    this.tolerance = 2,
    this.note = '',
  });

  final String title;

  /// Channels further apart than [tolerance] at some point, the worst (by average) first.
  final List<ChannelDiff> diffs;

  /// The time shift that fit best, in ms. Above 0: ShowXpress is behind the player.
  final int shift;

  /// When ShowXpress's first frame came, in ms after the press.
  final int firstMs;

  /// ShowXpress frames compared.
  final int frames;

  /// Channels left out (fine pan and tilt), and the difference allowed.
  final int ignored, tolerance;

  /// Why the result can't be trusted, or why nothing was compared. '' when it can.
  final String note;

  /// Every channel within [tolerance], over enough frames to say so.
  bool get match => frames > 0 && diffs.isEmpty && note.isEmpty;

  /// The result as text, [top] channels at most.
  String report({int top = 15}) {
    final out = StringBuffer();
    final verdict = frames == 0
        ? 'NOT COMPARED'
        : diffs.isEmpty
        ? 'MATCH'
        : 'DIFFERENT';
    out.writeln('$title: $verdict');
    if (note.isNotEmpty) out.writeln('  $note');
    if (frames == 0) return out.toString();
    out.writeln('  $frames ShowXpress frames, the first $firstMs ms after the press. Best time shift $shift ms.');
    if (ignored > 0) out.writeln('  $ignored fine pan/tilt channels not judged (they jump with the smallest timing difference).');
    if (diffs.isEmpty) {
      out.writeln('  Every channel within $tolerance/255 of ShowXpress.');
      return out.toString();
    }
    out.writeln('  ${diffs.length} channels differ by more than $tolerance/255, worst first:');
    for (final d in diffs.take(top)) {
      final w = d.where.isEmpty ? '' : ' (${d.where})';
      out.writeln('    ch ${d.ch}$w: max ${d.max}, average ${d.avg.toStringAsFixed(1)}, at the end ShowXpress ${d.sxEnd} / player ${d.playerEnd}');
    }
    if (diffs.length > top) out.writeln('    and ${diffs.length - top} more');
    return out.toString();
  }
}

/// The time shifts tried first, in ms, before a finer look around the best one.
const compareShifts = [-400, -200, -100, -50, 0, 50, 100, 200, 400];

/// Compares ShowXpress's [rec] with runs of the player, each one started
/// fresh by [startRun]. Channels in [ignore] (0-based on the universe) aren't
/// judged. [where] names a channel's fixture.
OutputComparison compareRecording(
  DmxRecording rec,
  FrameAt Function() startRun, {
  Set<int> ignore = const {},
  int tolerance = 2,
  String Function(int ch)? where,
  String note = '',
  int playerOffset = 0,
}) {
  final rows = rec.frames;
  if (rows.isEmpty) return OutputComparison(title: rec.title, diffs: const [], note: note.isEmpty ? 'Nothing came from ShowXpress after the press.' : note);
  final t0 = rows.first.ms;

  ({int shift, List<int> max, List<double> sum, double total, Uint8List end}) run(int shift) {
    final at = startRun();
    final max = List<int>.filled(512, 0);
    final sum = List<double>.filled(512, 0);
    var end = Uint8List(0);
    for (final r in rows) {
      final f = at(math.max(0, r.ms - t0 - shift).toDouble());
      for (var i = 0; i < 512; i++) {
        final d = (f[playerOffset + i] - r.dmx[i]).abs();
        if (d > max[i]) max[i] = d;
        sum[i] += d;
      }
      end = f;
    }
    var total = 0.0;
    for (var i = 0; i < 512; i++) {
      if (!ignore.contains(i)) total += sum[i];
    }
    return (shift: shift, max: max, sum: sum, total: total, end: end);
  }

  var best = run(compareShifts.first);
  for (final s in compareShifts.skip(1)) {
    final r = run(s);
    if (r.total < best.total) best = r;
  }
  final c = best.shift;
  for (final s in [c - 25, c + 25]) {
    final r = run(s);
    if (r.total < best.total) best = r;
  }
  final last = rows.last.dmx;
  final diffs = [
    for (var i = 0; i < 512; i++)
      if (!ignore.contains(i) && best.max[i] > tolerance)
        ChannelDiff(
          ch: i + 1,
          max: best.max[i],
          avg: best.sum[i] / rows.length,
          sxEnd: last[i],
          playerEnd: best.end[playerOffset + i],
          where: where?.call(i + 1) ?? '',
        ),
  ]..sort((a, b) => b.avg.compareTo(a.avg));
  return OutputComparison(
    title: rec.title,
    diffs: diffs,
    shift: best.shift,
    firstMs: t0,
    frames: rows.length,
    ignored: ignore.length,
    tolerance: tolerance,
    note: note,
  );
}

/// Another recording played back as the "player" side, frame held until the
/// next one, time 0 at its first frame. For comparing two recordings, such
/// as the SX Player's own Art-Net with ShowXpress's.
FrameAt Function() recordingRun(DmxRecording other) => () {
  final rows = other.frames;
  final t0 = rows.isEmpty ? 0 : rows.first.ms;
  var i = 0;
  final dark = Uint8List(512);
  return (ms) {
    if (rows.isEmpty) return dark;
    while (i + 1 < rows.length && rows[i + 1].ms - t0 <= ms) {
      i++;
    }
    return rows[i].dmx;
  };
};

/// The SX Player, without a clock or an interface, for one show: plays any
/// of its live buttons from the start, frame by frame, at chosen times.
class PlayerUnderTest {
  PlayerUnderTest._(this.env, this.files, this._fixtures, this._bpm);

  /// Reads the show's fixtures. Throws [PlayerError] when the show has none.
  factory PlayerUnderTest(String show) {
    final fixtures = p.join(show, 'fixtures.ini');
    if (!File(fixtures).existsSync()) throw PlayerError("The show's fixture list (fixtures.ini) was not found.");
    final patch = readPlayerPatch(fixtures);
    if (patch.isEmpty) throw PlayerError("No fixtures found in the show's fixtures.ini.");
    return PlayerUnderTest._(ShowEnv(show), PlayerFiles(patch), _readFixtures(fixtures), playerStartBpm(show));
  }

  final ShowEnv env;
  final PlayerFiles files;
  final List<({int address, String name})> _fixtures;
  final double _bpm;

  PlayerCore _core() {
    final core = PlayerCore(files);
    loadPlayerBoard(core, env);
    core.setBpm(_bpm, 0, 'manual');
    return core;
  }

  /// A fresh player with only [title] pressed, at time 0. Throws
  /// [PlayerError] when the show has no such button or its file is broken.
  FrameAt Function() runOf(String title) {
    final sec = _core().secOf(title);
    return () {
      final core = _core()..press(sec, 0);
      return core.frame;
    };
  }

  /// One player kept for questions about buttons, so they don't each read the board.
  late final PlayerCore _ask = _core();

  /// True when [title] steps on the beat, so it depends on the music.
  bool isBeat(String title) => _ask.isBeat(_ask.secOf(title));

  /// What [title] plays: 'beat' (steps on the beat), 'movement', 'scene', or
  /// '' when the show has no such button or it plays no file.
  String kindOf(String title) {
    try {
      final sec = _ask.secOf(title);
      if (_ask.isBeat(sec)) return 'beat';
      final path = _ask.pathOf(sec);
      if (path.isEmpty) return '';
      return path.toLowerCase().endsWith('.gpj') ? 'movement' : 'scene';
    } on PlayerError {
      return '';
    }
  }

  /// How many universes the player's frames cover.
  int get universes => dmxFrameSize ~/ 512;

  /// The fine pan and tilt channels a movement button drives (0-based on
  /// universe 1). Empty for a scene.
  Set<int> fineChannels(String title) {
    final path = _ask.pathOf(_ask.secOf(title));
    if (!path.toLowerCase().endsWith('.gpj')) return const {};
    return {
      for (final h in files.move(path).heads)
        for (final c in const ['upan', 'utilt'])
          if (h.ix[c] case final ix?) h.a0 + ix,
    };
  }

  /// Which fixture channel [ch] (1-based) is, like `@11 Intimidator Hybrid 140SR (19ch) ch 4`.
  String where(int ch) {
    ({int address, String name})? at;
    for (final f in _fixtures) {
      if (f.address <= ch) at = f;
    }
    if (at == null) return '';
    return '@${at.address}${at.name.isEmpty ? '' : ' ${at.name}'} ch ${ch - at.address + 1}';
  }

  /// Compares ShowXpress's [rec] with this player playing the same button.
  OutputComparison compare(DmxRecording rec, {int tolerance = 2}) {
    final FrameAt Function() start;
    try {
      start = runOf(rec.title);
    } on PlayerError catch (e) {
      return OutputComparison(title: rec.title, diffs: const [], note: 'The SX Player could not play it: ${e.message}');
    }
    final note = isBeat(rec.title) ? 'A beat button: it follows the music, so it only matches when both had the same beat. Not a fair test without music.' : '';
    return compareRecording(rec, start, ignore: fineChannels(rec.title), tolerance: tolerance, where: where, note: note, playerOffset: rec.universe * 512);
  }
}

/// The fixtures in fixtures.ini: each section's `address = N` and its
/// `name = ` ('' when it has none), by address.
List<({int address, String name})> _readFixtures(String path) {
  final out = <({int address, String name})>[];
  int? a;
  var name = '';
  void flush() {
    if (a != null && a! > 0) out.add((address: a!, name: name));
    a = null;
    name = '';
  }

  for (final l in readLines(path)) {
    if (l.startsWith('[')) {
      flush();
      continue;
    }
    final am = RegExp(r'^address = (\d+)\s*$', caseSensitive: false).firstMatch(l);
    if (am != null) a = int.parse(am[1]!);
    final nm = RegExp(r'^name = (.+)$', caseSensitive: false).firstMatch(l);
    if (nm != null) name = nm[1]!.trim();
  }
  flush();
  out.sort((x, y) => x.address.compareTo(y.address));
  return out;
}
