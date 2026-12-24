import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../show/text_files.dart';

// Settings > Fixture list: the show's own fixture list (fixtures.ini), kept
// in SX Studio. Move a fixture to another DMX address, add one more of a
// model the show has a profile for, or take one out, without ShowXpress.
// The file keeps its byte order mark, line endings and every line this
// doesn't change, so ShowXpress reads it as before. ShowXpress must be
// closed, and the screen asks before each change (the user's rule: ask
// before changing fixtures.ini). The 2D and 3D views are not changed: a new
// fixture is placed there in ShowXpress, a removed one's place stays.
//
// New in SX Studio (step 4 of moving off ShowXpress, phase 4). No old tool to
// compare with.

const _maxAddress = 2048;
const _universe = 512;

/// fixtures.ini as sections of lines, written back as it was read.
class _Ini {
  _Ini(this.path) {
    final bytes = File(path).readAsBytesSync();
    bom = hasBom(bytes);
    final text = readText(path);
    eol = text.contains('\r\n') ? '\r\n' : '\n';
    final lines = text.split(RegExp(r'\r\n|\n|\r'));
    endsWithEol = lines.isNotEmpty && lines.last.isEmpty;
    if (endsWithEol) lines.removeLast();
    for (final l in lines) {
      final m = _header.firstMatch(l);
      if (m != null) {
        secs.add(_Sec(m[1]!, l));
      } else if (secs.isEmpty) {
        head.add(l);
      } else {
        secs.last.lines.add(l);
      }
    }
  }

  static final _header = RegExp(r'^\s*\[(.+?)\]\s*$');
  static final fixtureName = RegExp(r'^Fixture(\d+)$', caseSensitive: false);

  final String path;
  late final bool bom, endsWithEol;
  late final String eol;
  final head = <String>[];
  final secs = <_Sec>[];

  Iterable<_Sec> get fixtures => secs.where((s) => fixtureName.hasMatch(s.name));

  void write() {
    final all = [
      ...head,
      for (final s in secs) ...[s.header, ...s.lines],
    ];
    writeTextSafely(path, '${all.join(eol)}${endsWithEol ? eol : ''}', bom: bom);
  }
}

class _Sec {
  _Sec(this.name, this.header);

  String name, header;
  final lines = <String>[];

  int get number => int.parse(_Ini.fixtureName.firstMatch(name)![1]!);

  RegExp _key(String key) => RegExp('^\\s*${RegExp.escape(key)}\\s*=(.*)\$', caseSensitive: false);

  String operator [](String key) {
    final rx = _key(key);
    for (final l in lines) {
      final m = rx.firstMatch(l);
      if (m != null) return m[1]!.trim();
    }
    return '';
  }

  void operator []=(String key, String value) {
    final rx = _key(key);
    for (var i = 0; i < lines.length; i++) {
      if (rx.hasMatch(lines[i])) {
        lines[i] = '${lines[i].substring(0, lines[i].indexOf('=')).trimRight()} = $value';
        return;
      }
    }
    // after the last key, before any blank lines that end the section
    var at = lines.length;
    while (at > 0 && lines[at - 1].trim().isEmpty) {
      at--;
    }
    lines.insert(at, '$key = $value');
  }

  void rename(String to) {
    header = header.replaceFirst('[$name]', '[$to]');
    name = to;
  }

  int get address => int.tryParse(this['address']) ?? 0;
  int get quantity => int.tryParse(this['quantity']) ?? 1;
}

/// The models with a profile in the show's `fixtures` folder, by name, with
/// their channel counts. The `_backup` copies ShowXpress keeps are left out.
Map<String, int> _models(ShowEnv env) {
  final d = Directory(env.path('fixtures'));
  if (!d.existsSync()) return const {};
  final out = <String, int>{};
  final channel = RegExp(r'^Channel = ', caseSensitive: false, multiLine: true);
  for (final f in d.listSync().whereType<File>().where(isShowInput)) {
    final name = p.basename(f.path);
    if (!name.toLowerCase().endsWith('.txt') || name.toLowerCase().endsWith('_backup.txt')) continue;
    out[name.substring(0, name.length - 4)] = channel.allMatches(readText(f.path)).length;
  }
  return out;
}

int _channelsOf(Map<String, int> models, String model) {
  for (final MapEntry(:key, :value) in models.entries) {
    if (key.toLowerCase() == model.toLowerCase()) return value;
  }
  return 0;
}

/// How many scenes and movements use each fixture id.
Map<String, int> _uses(ShowEnv env) {
  final out = <String, int>{};
  final scene = RegExp(r'<Fixture\s+id="([^"]+)"', caseSensitive: false), move = RegExp(r'^\s*ID\s*=\s*(\S+)', caseSensitive: false, multiLine: true);
  for (final (dir, ext, rx) in [('scenes', '.scex', scene), ('Editor/Generator/projects', '.gpj', move)]) {
    final d = Directory(env.path(dir));
    if (!d.existsSync()) continue;
    for (final f in d.listSync(recursive: true).whereType<File>().where(isShowInput)) {
      if (!f.path.toLowerCase().endsWith(ext)) continue;
      final String text;
      try {
        text = readText(f.path);
      } on FileSystemException {
        continue;
      }
      for (final id in {for (final m in rx.allMatches(text)) m[1]!}) {
        out[id] = (out[id] ?? 0) + 1;
      }
    }
  }
  return out;
}

FixtureRow _row(_Sec s, Map<String, int> models, Map<String, int> uses) => FixtureRow(
  section: s.name,
  id: s['id'],
  name: s['name'],
  model: s['model'],
  address: s.address,
  quantity: s.quantity,
  channels: _channelsOf(models, s['model']),
  groups: s['group'],
  uses: uses[s['id']] ?? 0,
);

String _span(FixtureRow f) => f.last == f.address ? 'address ${f.address}' : 'addresses ${f.address} to ${f.last}';

/// Fixtures whose channels overlap, in words.
List<String> _clashes(List<FixtureRow> rows) {
  final patched = [...rows.where((f) => f.address > 0)]..sort((a, b) => a.address.compareTo(b.address));
  return [
    for (var i = 0; i < patched.length; i++)
      for (var j = i + 1; j < patched.length && patched[j].address <= patched[i].last; j++)
        '${patched[i].name} (${_span(patched[i])}) and ${patched[j].name} (${_span(patched[j])}) share channels.',
  ];
}

File _iniFile(ShowEnv env) {
  final f = env.file('fixtures.ini');
  if (!f.existsSync()) throw ToolError("The show's fixture list (fixtures.ini) was not found.");
  return f;
}

/// The show's fixture list with each fixture's channels and uses, and the
/// models it can add. Reads only.
FixtureListInfo readFixtureList(ShowEnv env, {String message = ''}) {
  final ini = _Ini(_iniFile(env).path);
  final models = _models(env), uses = _uses(env);
  final rows = [for (final s in ini.fixtures) _row(s, models, uses)];
  return FixtureListInfo(
    fixtures: rows,
    models: [
      for (final MapEntry(:key, :value) in (models.entries.toList()..sort((a, b) => a.key.toLowerCase().compareTo(b.key.toLowerCase()))))
        FixtureModel(key, value),
    ],
    clashes: _clashes(rows),
    message: message,
  );
}

/// Reads patch rows in section order without scanning scenes or profiles.
List<FixtureRow> readFixturePatch(ShowEnv env) => [for (final s in _Ini(_iniFile(env).path).fixtures) _row(s, const {}, const {})];

_Sec _find(_Ini ini, String section, String id) {
  for (final s in ini.fixtures) {
    if (s.name.toLowerCase() == section.toLowerCase() && s['id'] == id) return s;
  }
  throw ToolError('That fixture is not in the fixture list any more. Nothing was changed. Read the list again and try again.');
}

/// Refuses an address [at] for [width] channels that is out of range, runs
/// over a universe's end, or overlaps a fixture other than [self].
void _checkFree(List<FixtureRow> rows, int at, int width, {String? self}) {
  final last = at + width - 1;
  if (at < 1 || last > _maxAddress) throw ToolError('The address has to be 1 to ${_maxAddress - width + 1}. Nothing was changed.');
  if ((at - 1) ~/ _universe != (last - 1) ~/ _universe) {
    throw ToolError('Addresses $at to $last run over the end of a universe (channel ${((at - 1) ~/ _universe + 1) * _universe}). Nothing was changed.');
  }
  for (final f in rows) {
    if (f.section == self || f.address < 1) continue;
    if (at <= f.last && f.address <= last) throw ToolError('Addresses $at to $last overlap ${f.name} (${_span(f)}). Nothing was changed.');
  }
}

/// The first address with [width] free channels in one universe.
int _firstFree(List<FixtureRow> rows, int width) {
  for (var at = 1; at + width - 1 <= _maxAddress; at++) {
    if ((at - 1) ~/ _universe != (at + width - 2) ~/ _universe) continue;
    final clash = rows.where((f) => f.address > 0 && at <= f.last && f.address <= at + width - 1).firstOrNull;
    if (clash == null) return at;
    at = clash.last; // the loop adds one
  }
  throw ToolError('There is no room for $width more channels. Nothing was changed.');
}

int _widthOf(int channels, int quantity) => (channels < 1 ? 1 : channels) * (quantity < 1 ? 1 : quantity);

/// Moves the fixture in [section] with [id] to DMX [address]. ShowXpress must be closed.
FixtureListInfo setFixtureAddress(ShowEnv env, String section, String id, int address) {
  env.requireSxClosed();
  final ini = _Ini(_iniFile(env).path);
  final models = _models(env);
  final rows = [for (final s in ini.fixtures) _row(s, models, const {})];
  final sec = _find(ini, section, id);
  final row = rows.firstWhere((r) => r.section == sec.name);
  if (row.address == address) return readFixtureList(env, message: '${row.name} is at address $address already.');
  _checkFree(rows, address, _widthOf(row.channels, row.quantity), self: sec.name);
  sec['address'] = '$address';
  ini.write();
  final moved = FixtureRow(section: row.section, id: id, name: row.name, model: row.model, address: address, quantity: row.quantity, channels: row.channels);
  return readFixtureList(env, message: 'Moved ${row.name} from address ${row.address} to ${_span(moved)}.');
}

/// Adds one more fixture of [model] at [address], or the first free one.
/// It copies the last fixture of that model (its groups and how many share
/// the section), with a new id, a new name and no offsets. ShowXpress must be closed.
FixtureListInfo addFixture(ShowEnv env, String model, {int? address}) {
  env.requireSxClosed();
  final ini = _Ini(_iniFile(env).path);
  final models = _models(env);
  final known = models.keys.where((k) => k.toLowerCase() == model.toLowerCase()).firstOrNull;
  if (known == null) throw ToolError('There is no profile for $model in the fixtures folder. Nothing was changed.');
  final rows = [for (final s in ini.fixtures) _row(s, models, const {})];
  final like = ini.fixtures.where((s) => s['model'].toLowerCase() == known.toLowerCase()).lastOrNull;
  final quantity = like?.quantity ?? 1;
  final width = _widthOf(models[known]!, quantity);
  final at = address ?? _firstFree(rows, width);
  _checkFree(rows, at, width);

  final names = {for (final r in rows) r.name.toLowerCase()};
  var name = known;
  for (var k = 2; names.contains(name.toLowerCase()); k++) {
    name = '$known #$k';
  }
  final ids = [for (final r in rows) int.tryParse(r.id) ?? 0];
  final now = env.now().millisecondsSinceEpoch ~/ 1000;
  final id = '${[now, for (final i in ids) i + 1].reduce((a, b) => a > b ? a : b)}';
  final n = ini.fixtures.map((s) => s.number).fold(0, (a, b) => a > b ? a : b) + 1;

  final sec = _Sec('Fixture$n', '[Fixture$n]');
  if (like != null) {
    sec.lines.addAll(like.lines.where((l) => l.trim().isNotEmpty));
  } else {
    sec.lines.addAll(['address = ', 'name = ', 'model = $known', 'quantity = 1', 'group = ', 'id = ']);
  }
  sec['address'] = '$at';
  sec['name'] = name;
  sec['id'] = id;
  for (final k in ['offset_pan', 'offset_tilt', 'zoom_pan', 'zoom_tilt']) {
    sec[k] = '0';
  }
  // after the last fixture, before anything that isn't one
  final lastFixture = ini.secs.lastIndexWhere((s) => _Ini.fixtureName.hasMatch(s.name));
  ini.secs.insert(lastFixture + 1, sec);
  ini.write();
  final added = FixtureRow(section: sec.name, id: id, name: name, model: known, address: at, quantity: quantity, channels: models[known]!);
  return readFixtureList(
    env,
    message: 'Added $name at ${_span(added)} (id $id). Place it in the 2D and 3D views in ShowXpress, and add it to scenes, to make it do something.',
  );
}

/// Takes the fixture in [section] with [id] out of fixtures.ini, and numbers
/// the sections after it down by one, so they stay one after another as
/// ShowXpress writes them. Scenes, movements and the 2D and 3D views are not
/// changed. ShowXpress must be closed.
FixtureListInfo removeFixture(ShowEnv env, String section, String id) {
  env.requireSxClosed();
  final ini = _Ini(_iniFile(env).path);
  final sec = _find(ini, section, id);
  final name = sec['name'];
  if (ini.fixtures.length == 1) throw ToolError('$name is the only fixture in the show, so it stays. Nothing was changed.');
  final gone = sec.number;
  final uses = _uses(env)[id] ?? 0;
  ini.secs.remove(sec);
  for (final s in ini.fixtures) {
    if (s.number > gone) s.rename('Fixture${s.number - 1}');
  }
  ini.write();
  final left = uses == 0
      ? ''
      : ' ${uses == 1 ? '1 scene or movement still has' : '$uses scenes and movements still have'} lines for its id, which do nothing now.';
  return readFixtureList(env, message: 'Took $name out of the fixture list.$left Its place in the 2D and 3D views is left as it is.');
}

/// A body's whole number, or null.
int? fixtureInt(Object? v) => switch (v) {
  int i => i,
  double d when d == d.roundToDouble() => d.toInt(),
  String s => int.tryParse(s.trim()),
  _ => null,
};
