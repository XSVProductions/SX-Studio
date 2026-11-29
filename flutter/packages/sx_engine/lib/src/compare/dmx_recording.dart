import 'dart:typed_data';

// A RECORDING of one button: what came out on one DMX universe after it was
// pressed, frame by frame. Kept as text, one line per frame that changed
// something:
//   # <title>  recorded <date>  universe <n>
//   # pressed
//   <ms after the press> <channel>=<value> <channel>=<value> ...
// Channels count from 1. The first line after "# pressed" has all 512.
//
// The same format as the 2026-11-23 dev tool `artnet_rec.ps1`, so the
// recordings made with it still load.

/// One frame of a recording: [ms] after the press, and all 512 channels.
class RecordedFrame {
  RecordedFrame(this.ms, this.dmx);

  final int ms;
  final Uint8List dmx;
}

/// What one button sent on one universe, frame by frame, after it was pressed.
class DmxRecording {
  DmxRecording({required this.title, required this.frames, this.universe = 0, this.when = ''});

  /// The button's title, as ShowXpress shows it.
  final String title;

  /// The Art-Net universe (port-address) it was recorded from. 0 is the first.
  final int universe;

  /// When it was recorded, as written in the file. '' when unknown.
  final String when;

  /// Oldest first. Only frames that changed something.
  final List<RecordedFrame> frames;

  static final _head = RegExp(r'^#\s*(.*?)\s+recorded\s+(\S*)(?:\s+universe\s+(\d+))?\s*$');

  /// Reads a recording. [title] is used when the file doesn't name its button.
  /// Throws [FormatException] for a line that isn't a frame.
  factory DmxRecording.parse(String text, {String title = ''}) {
    var t = title, when = '';
    var universe = 0;
    var pressed = false;
    final cur = Uint8List(512);
    final frames = <RecordedFrame>[];
    for (final raw in text.split('\n')) {
      final l = raw.trim();
      if (l.isEmpty) continue;
      if (l.startsWith('#')) {
        if (l.startsWith('# pressed')) {
          pressed = true;
        } else if (_head.firstMatch(l) case final m?) {
          if (m[1]!.isNotEmpty) t = m[1]!;
          when = m[2]!;
          universe = int.tryParse(m[3] ?? '') ?? 0;
        }
        continue;
      }
      if (!pressed) continue;
      final parts = l.split(' ');
      final ms = int.tryParse(parts.first);
      if (ms == null) throw FormatException('not a frame line: $l');
      for (final kv in parts.skip(1)) {
        final eq = kv.indexOf('=');
        final ch = eq > 0 ? int.tryParse(kv.substring(0, eq)) : null;
        final v = eq > 0 ? int.tryParse(kv.substring(eq + 1)) : null;
        if (ch == null || v == null || ch < 1 || ch > 512 || v < 0 || v > 255) throw FormatException('not channel=value: $kv');
        cur[ch - 1] = v;
      }
      frames.add(RecordedFrame(ms, Uint8List.fromList(cur)));
    }
    return DmxRecording(title: t, frames: frames, universe: universe, when: when);
  }

  /// The text form, the one [DmxRecording.parse] reads. Lines end in CRLF,
  /// as the old tool wrote them.
  String format() {
    final out = StringBuffer('# $title  recorded ${when.isEmpty ? '-' : when}  universe $universe\r\n# pressed\r\n');
    Uint8List? last;
    for (final f in frames) {
      final ch = [
        for (var i = 0; i < 512; i++)
          if (last == null || f.dmx[i] != last[i]) '${i + 1}=${f.dmx[i]}',
      ];
      if (ch.isNotEmpty) out.write('${f.ms} ${ch.join(' ')}\r\n');
      last = f.dmx;
    }
    return out.toString();
  }

  /// A file name for this button: its title with the characters Windows
  /// refuses in a file name made `_`, then `.rec`.
  String get fileName => '${title.replaceAll(RegExp(r'[\\/:*?"<>|]'), '_')}.rec';
}
