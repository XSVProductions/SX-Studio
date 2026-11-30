import 'dart:io';
import 'dart:math' as math;

import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import '../ps_compat.dart';
import '../show/text_files.dart';
import 'cs_compat.dart';
import 'player_files.dart' show PlayerError, mergeSortBy;

// What a scene (.scex) or movement (.gpj) says, read from its file but not yet
// placed on the DMX line. The SX Player builds what it plays from these with
// the show's patch (`PlayerFiles`). The same sources are kept in an .sxshow
// file, so playing from one gives the frames playing from the show's own
// files gives. New in SX Studio: the old player read and placed in one go.

/// A scene step: how long it lasts and what each fixture's channels do.
class StepSource {
  const StepSource(this.cs, this.fixtures);

  /// The step's `length` in hundredths of a second (100 when it isn't a number).
  final int cs;

  /// Fixture id and its channels: index on the fixture, value, and whether it fades.
  final List<(String, List<(int, int, bool)>)> fixtures;
}

/// A scene file as written: its steps in order.
class SceneSource {
  const SceneSource(this.steps);

  /// Never empty.
  final List<StepSource> steps;

  /// For an .sxshow file. Each fixture is `[id, ix, value, fade, ix, value, fade, ...]`.
  Json toJson() => {
    'steps': [
      for (final s in steps)
        [
          s.cs,
          for (final (id, chs) in s.fixtures)
            [
              id,
              for (final (ix, v, f) in chs) ...[ix, v, f ? 1 : 0],
            ],
        ],
    ],
  };

  /// Reads what [toJson] wrote.
  factory SceneSource.fromJson(Json j) => SceneSource([
    for (final s in _list(j['steps']))
      switch (_list(s)) {
        [final int cs, ...final fx] => StepSource(cs, [
          for (final f in fx)
            switch (_list(f)) {
              [final String id, ...final c] => (id, [for (var i = 0; i + 2 < c.length; i += 3) (c[i] as int, c[i + 1] as int, c[i + 2] == 1)]),
              _ => throw const FormatException('a scene fixture should be [id, ...channels]'),
            },
        ]),
        _ => throw const FormatException('a scene step should be [length, ...fixtures]'),
      },
  ]);
}

/// One `[Fixture_n]` of a movement.
class MoveHeadSource {
  const MoveHeadSource({
    required this.id,
    required this.n,
    required this.chans,
    required this.rp,
    required this.rt,
    required this.op,
    required this.ot,
    required this.zp,
    required this.zt,
  });

  /// The fixture's id in fixtures.ini.
  final String id;

  /// The n of `[Fixture_n]`, null when it isn't a number.
  final int? n;

  /// `Channels`, split on commas and trimmed. Empty names stay, for the indexes.
  final List<String> chans;

  /// Reversed pan and tilt.
  final bool rp, rt;

  /// Aim offsets, and the size as a factor (`(1 + Zoom/100)^2`).
  final double op, ot, zp, zt;

  /// For an .sxshow file.
  Json toJson() => {'id': id, 'n': n, 'chans': chans, 'rp': rp, 'rt': rt, 'op': numJson(op), 'ot': numJson(ot), 'zp': numJson(zp), 'zt': numJson(zt)};

  /// Reads what [toJson] wrote.
  factory MoveHeadSource.fromJson(Json j) => MoveHeadSource(
    id: j.str('id'),
    n: j.integerOrNull('n'),
    chans: j.strList('chans'),
    rp: j['rp'] == true,
    rt: j['rt'] == true,
    op: numOfJson(j['op']),
    ot: numOfJson(j['ot']),
    zp: numOfJson(j['zp']),
    zt: numOfJson(j['zt']),
  );
}

/// A ticked section of a movement: the pan/tilt path, or a value graph.
class MoveSectionSource {
  const MoveSectionSource(this.name, this.tr, this.dur, this.shift, this.x, this.y);

  final String name;

  /// 0 = jump, 1 = straight lines, 2 = smooth curve.
  final int tr;

  /// One cycle, ms (at least 100).
  final double dur;

  /// % of a cycle per head.
  final double shift;

  /// Points. A value graph's are in cycle order, the pan/tilt path's in point order.
  final List<double> x, y;

  /// For an .sxshow file.
  Json toJson() => {
    'name': name,
    'tr': tr,
    'dur': numJson(dur),
    'shift': numJson(shift),
    'x': [for (final v in x) numJson(v)],
    'y': [for (final v in y) numJson(v)],
  };

  /// Reads what [toJson] wrote.
  factory MoveSectionSource.fromJson(Json j) => MoveSectionSource(
    j.str('name'),
    j.integer('tr'),
    numOfJson(j['dur']),
    numOfJson(j['shift']),
    [for (final v in _list(j['x'])) numOfJson(v)],
    [for (final v in _list(j['y'])) numOfJson(v)],
  );
}

/// A movement file as written: its heads and its ticked sections.
class MoveSource {
  const MoveSource(this.heads, this.pt, this.vals);

  /// Every `[Fixture_n]` with an ID, in file order.
  final List<MoveHeadSource> heads;

  /// The pan/tilt path, null when it isn't ticked or has no points.
  final MoveSectionSource? pt;

  /// The value graphs, in file order.
  final List<MoveSectionSource> vals;

  /// For an .sxshow file.
  Json toJson() => {
    'heads': [for (final h in heads) h.toJson()],
    'pt': pt?.toJson(),
    'vals': [for (final v in vals) v.toJson()],
  };

  /// Reads what [toJson] wrote.
  factory MoveSource.fromJson(Json j) => MoveSource(
    j.list('heads', MoveHeadSource.fromJson),
    j.objOrNull('pt') == null ? null : MoveSectionSource.fromJson(j.obj('pt')),
    j.list('vals', MoveSectionSource.fromJson),
  );
}

/// Reads a scene file's text. Throws [PlayerError] with the old player's
/// message when it can't be played whatever the patch.
///
/// The reading half of `Load` in `player.ps1`.
SceneSource parseScex(String text) {
  final XmlDocument x;
  try {
    x = XmlDocument.parse(text);
  } on XmlException catch (e) {
    throw PlayerError(e.message);
  }
  final root = x.rootElement;
  final steps = [
    if (root.name.local == 'Scene')
      for (final ss in root.childElements.where((e) => e.name.local == 'Steps')) ...ss.childElements.where((e) => e.name.local == 'Step'),
  ];
  if (steps.isEmpty) throw PlayerError('the scene has no steps');
  return SceneSource([
    for (final s in steps)
      StepSource(csInt(s.getAttribute('length') ?? '') ?? 100, [
        for (final fx in s.childElements.where((e) => e.name.local == 'Fixture'))
          (
            fx.getAttribute('id') ?? '',
            [
              for (final ch in fx.childElements.where((e) => e.name.local == 'Channel'))
                if ((csInt(ch.getAttribute('index') ?? ''), csInt(ch.getAttribute('value') ?? '')) case (final int ix, final int v))
                  (ix, v, ch.getAttribute('fade') == '1'),
            ],
          ),
      ]),
  ]);
}

/// Reads a movement file's lines. A .gpj is an ini file: `[section]` then
/// `key = value`. Nothing in a movement fails to read: what can't be played
/// depends on the patch, so `PlayerFiles` says it.
///
/// The reading half of `LoadMove` in `player.ps1`.
MoveSource parseGpj(List<String> lines) {
  final secs = <(String, Map<String, String>)>[];
  Map<String, String>? cur;
  for (final raw in lines) {
    final l = _trimStartBom(raw.trim());
    if (l.startsWith('[') && l.endsWith(']') && l.length >= 2) {
      cur = psMap<String>();
      secs.add((l.substring(1, l.length - 1), cur));
      continue;
    }
    final e = l.indexOf(' = ');
    if (cur == null || e < 1) continue;
    cur[l.substring(0, e).trim()] = l.substring(e + 3).trim();
  }
  final heads = <MoveHeadSource>[];
  final vals = <MoveSectionSource>[];
  MoveSectionSource? pt;
  for (final (name, s) in secs) {
    if (name.startsWith('Fixture_')) {
      final id = s['ID'];
      if (id == null) continue;
      double zoom(String k) => math.pow(1 + _d(s, k, 0) / 100.0, 2).toDouble();

      heads.add(
        MoveHeadSource(
          id: id,
          n: csInt(name.substring(8)),
          chans: [for (final c in (s['Channels'] ?? '').split(',')) c.trim()],
          rp: _d(s, 'ReversePan', 0) != 0,
          rt: _d(s, 'ReverseTilt', 0) != 0,
          op: _d(s, 'OffsetPan', 0),
          ot: _d(s, 'OffsetTilt', 0),
          zp: zoom('ZoomPan'),
          zt: zoom('ZoomTilt'),
        ),
      );
      continue;
    }
    if (name == 'Params' || _d(s, 'Selected', 0) == 0) continue;
    final pts = <(int, double, double)>[];
    for (final MapEntry(:key, :value) in s.entries) {
      if (!key.startsWith('Point_')) continue;
      final n = csInt(key.substring(6));
      if (n == null) continue;
      final xy = value.split(',');
      if (xy.length != 2) continue;
      final x = csDouble(xy[0]), y = csDouble(xy[1]);
      if (x != null && y != null) pts.add((n, x, y));
    }
    if (pts.isEmpty) continue;
    // List.Sort in .NET is not stable, but point numbers never repeat in a real file
    pts.sort((p, q) => p.$1.compareTo(q.$1));
    var x = [for (final p in pts) p.$2], y = [for (final p in pts) p.$3];
    final isPt = name == 'Pan/Tilt/uPan/uTilt';
    if (!isPt) {
      // a value graph: in cycle order (a stable sort, as .NET's is for up to 16 points)
      final o = List<int>.generate(x.length, (i) => i);
      mergeSortBy(o, (i) => x[i]);
      (x, y) = ([for (final i in o) x[i]], [for (final i in o) y[i]]);
    }
    final sc = MoveSectionSource(name, _d(s, 'Transition', 2).truncate(), math.max(100.0, _d(s, 'Duration', 200) * 100), _d(s, 'Shift', 0), x, y);
    if (isPt) {
      pt = sc;
    } else {
      vals.add(sc);
    }
  }
  return MoveSource(heads, pt, vals);
}

/// Where the SX Player gets scenes and movements from, by path.
abstract interface class PlayerSource {
  /// When [path] last changed, to know when to build it again. Throws
  /// [PlayerError] with .NET's "file not found" message when it isn't there.
  DateTime stamp(String path);

  /// The scene at [path]. Throws [PlayerError] when it can't be played.
  SceneSource scene(String path);

  /// The movement at [path].
  MoveSource move(String path);
}

/// The show's own files on disk, as the old player read them.
class DiskPlayerSource implements PlayerSource {
  const DiskPlayerSource();

  @override
  DateTime stamp(String path) {
    final f = File(path);
    if (!f.existsSync()) throw PlayerError("Could not find file '$path'.");
    return f.lastModifiedSync();
  }

  @override
  SceneSource scene(String path) => parseScex(readText(path));

  @override
  MoveSource move(String path) => parseGpj(readLines(path));
}

/// A double for JSON: NaN and the infinities, which JSON has no number for,
/// as .NET writes them.
Object numJson(double v) => v.isFinite ? v : (v.isNaN ? 'NaN' : (v > 0 ? 'Infinity' : '-Infinity'));

/// Reads what [numJson] wrote.
double numOfJson(Object? v) => switch (v) {
  final num n => n.toDouble(),
  'NaN' => double.nan,
  'Infinity' => double.infinity,
  '-Infinity' => double.negativeInfinity,
  _ => throw FormatException('a number should be here, got $v'),
};

List<Object?> _list(Object? v) => v is List<Object?> ? v : throw FormatException('a list should be here, got $v');

String _trimStartBom(String s) {
  var i = 0;
  while (i < s.length && s.codeUnitAt(i) == 0xFEFF) {
    i++;
  }
  return s.substring(i);
}

double _d(Map<String, String> s, String k, double def) {
  final v = s[k];
  return v == null ? def : (csDouble(v) ?? def);
}
