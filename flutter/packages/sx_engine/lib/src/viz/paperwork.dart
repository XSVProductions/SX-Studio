import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';
import 'package:tiny_pdf/tiny_pdf.dart';

import 'scene.dart';

const _width = 841.89, _height = 595.28, _margin = 42.0;
const _ink = '#172330', _secondary = '#475566', _rule = '#AAB5BE', _wash = '#EDF2F5', _white = '#FFFFFF';
const _noTruss = 'No truss assignment';

/// Builds a landscape PDF from the same fixture and venue scene used by 3D View.
Uint8List vizPaperwork(VizScene scene, Map<String, VizPaperRating> ratings, {VizPaperPower? power}) {
  final data = scene.toJson().obj('scene');
  final room = VizRoom.fromJson(data.obj('room'));
  final fixtureRows = data.list('fixtures', (row) => row);
  final fixtureModels = {for (final row in data.list('models', (row) => row)) row.str('id'): row};
  final structures = data.list('structures', _Structure.read);
  final trusses = <String, _TrussLoad>{
    for (final structure in structures)
      if (structure.kind == 'truss') structure.id: _TrussLoad(structure.id, structure.name),
  };
  final parents = {for (final structure in scene.venue?.structures ?? const <VizStructure>[]) structure.id: structure.parentId};
  final unassigned = _TrussLoad(vizPaperFloor, _noTruss);
  final counts = <String, int>{};
  for (final slot in scene.patch.slots) {
    counts.update(slot.id.fixtureId, (n) => n + 1, ifAbsent: () => 1);
  }
  final fixtures = <_PaperFixture>[];
  for (final (i, slot) in scene.patch.slots.indexed) {
    final row = fixtureRows[i], id = slot.id, model = fixtureModels[slot.modelId];
    final match = scene.rig?.placements[id];
    final measured = row.str('placement') == 'placed';
    var parent = measured ? match?.attachment?.structureId : null;
    while (parent != null && !trusses.containsKey(parent)) {
      parent = parents[parent];
    }
    final load = trusses[parent] ?? unassigned;
    final override = ratings[slot.modelId];
    final gdtf = model?.objOrNull('gdtf');
    final kg = override?.weightKg ?? gdtf?.numberOrNull('weightKg') ?? slot.profile.weightKg;
    final watts = override?.powerWatts ?? gdtf?.numberOrNull('powerWatts') ?? slot.profile.powerWatts;
    final name = row.str('name');
    final label = counts[id.fixtureId]! > 1 ? '$name (${id.member + 1})' : name;
    final fixture = _PaperFixture(
      id: id,
      name: label,
      model: model?.str('name') ?? slot.modelId,
      address: row.integer('address'),
      position: vizVector(row, 'position'),
      visible: slot.visible,
      measured: measured,
      location: switch ((row.str('placement'), slot.visible)) {
        (_, false) => 'Off in Tonight\'s Rig',
        ('approximate', _) => 'Approximate',
        ('needsReview', _) => 'Review patch',
        _ => parent == null ? 'Placed' : load.name,
      },
      kg: kg,
      watts: watts,
    );
    fixtures.add(fixture);
    if (slot.visible) load.add(fixture);
  }
  fixtures.sort((a, b) {
    final x = a.address == 0 ? 0x100000000 : a.address;
    final y = b.address == 0 ? 0x100000000 : b.address;
    final byAddress = x.compareTo(y);
    if (byAddress != 0) return byAddress;
    final byId = a.id.fixtureId.compareTo(b.id.fixtureId);
    return byId == 0 ? a.id.member.compareTo(b.id.member) : byId;
  });

  final loads = [...trusses.values, if (unassigned.count > 0) unassigned];
  final document = pdf();
  final title = data.str('name');
  final rig = scene.rig?.name ?? 'Current patch';
  final patchPages = _pageCount(fixtures.length);
  final loadPages = _pageCount(loads.length);
  final circuits = power == null ? const <_Circuit>[] : _circuits(loads, power);
  final circuitPages = power == null ? 0 : _pageCount(circuits.length);
  final pages = 1 + patchPages + loadPages + circuitPages;
  document.page(_width, _height, (page) {
    _header(page, title, rig, 'Top view plot', 1, pages);
    _plot(page, room, structures, fixtures);
  });
  for (var i = 0; i < patchPages; i++) {
    document.page(_width, _height, (page) {
      _header(page, title, rig, 'DMX patch sheet', 2 + i, pages);
      final start = i * _rowsPerPage;
      _table(page, _patchColumns, [
        for (final (index, f) in fixtures.skip(start).take(_rowsPerPage).indexed)
          [
            '${start + index + 1}',
            f.address > 0 ? '${(f.address - 1) ~/ 512 + 1}' : '',
            f.address > 0 ? '${(f.address - 1) % 512 + 1}' : '',
            f.name,
            f.model,
            f.location,
            _rating(f.kg),
            _rating(f.watts),
          ],
      ], empty: 'No fixtures are patched.');
      _text(page, 'Fixtures sharing an address retain separate plot numbers.', _margin, 63, 9, color: _secondary);
    });
  }
  for (var i = 0; i < loadPages; i++) {
    document.page(_width, _height, (page) {
      _header(page, title, rig, 'Truss weight and power', 2 + patchPages + i, pages);
      _table(page, _loadColumns, [
        for (final load in loads.skip(i * _rowsPerPage).take(_rowsPerPage))
          [
            load.name,
            '${load.count}',
            _rating(load.count == 0 ? 0 : load.knownKg),
            '${load.missingKg}',
            _rating(load.count == 0 ? 0 : load.knownWatts),
            '${load.missingWatts}',
          ],
      ], empty: 'No trusses or active fixtures in this rig.');
      _text(page, 'Figures cover active fixtures. Fixture ratings and rigging hardware weights are separate.', _margin, 69, 9, color: _secondary);
      _text(page, 'Missing ratings are counted separately.', _margin, 56, 9, color: _secondary);
    });
  }
  for (var i = 0; i < circuitPages; i++) {
    final p = power!, limit = p.breakerAmps * vizPaperCircuitLimit;
    document.page(_width, _height, (page) {
      _header(page, title, rig, 'Circuits and amps', 2 + patchPages + loadPages + i, pages);
      _table(page, _circuitColumns, [
        for (final c in circuits.skip(i * _rowsPerPage).take(_rowsPerPage))
          [
            c.name,
            c.on.join(', '),
            '${c.count}',
            _rating(c.watts),
            (c.watts / p.volts).toStringAsFixed(1),
            '${(c.watts / p.volts / p.breakerAmps * 100).round()}',
            c.note(p),
          ],
      ], empty: 'No active fixtures in this rig.');
      _text(
        page,
        'Amps are known watts at ${p.volts} V. Keep each ${p.breakerAmps} A circuit under ${limit.toStringAsFixed(1)} A (80 percent).',
        _margin,
        69,
        9,
        color: _secondary,
      );
      _text(page, 'Fixtures with no power rating are not in the amps. Check them on the patch sheet.', _margin, 56, 9, color: _secondary);
    });
  }
  return document.build();
}

/// Validates the mains, breaker and circuit names entered for this print
/// run. Null when the request has none.
VizPaperPower? vizPaperPower(Json? json) {
  if (json == null) return null;
  final volts = json['volts'], amps = json['breakerAmps'];
  if (volts is! int || volts < 90 || volts > 260) throw const FormatException('The mains voltage has to be between 90 and 260 V.');
  if (amps is! int || amps < 5 || amps > 63) throw const FormatException('A breaker has to be between 5 and 63 A.');
  final circuits = <String, String>{};
  for (final MapEntry(:key, :value) in json.obj('circuits').entries) {
    if (value is! String) throw const FormatException('A circuit name has to be text.');
    final name = value.trim();
    if (name.length > 24) throw const FormatException('A circuit name can be 24 letters at most.');
    if (name.isNotEmpty) circuits[key] = name;
  }
  return (volts: volts, breakerAmps: amps, circuits: circuits);
}

/// Adds up each circuit: trusses named alike share one. Empty trusses are left out.
List<_Circuit> _circuits(List<_TrussLoad> loads, VizPaperPower power) {
  final byName = <String, _Circuit>{};
  for (final load in loads) {
    if (load.count == 0) continue;
    final name = power.circuits[load.id] ?? (load.id == vizPaperFloor ? 'Floor' : load.name);
    final c = byName.putIfAbsent(name.toLowerCase(), () => _Circuit(name));
    c.on.add(load.id == vizPaperFloor ? 'No truss' : load.name);
    c.count += load.count;
    c.watts += load.knownWatts ?? 0;
    c.missing += load.missingWatts;
  }
  return byName.values.toList();
}

class _Circuit {
  _Circuit(this.name);

  final String name;
  final on = <String>[];
  var count = 0, missing = 0;
  var watts = 0.0;

  String note(VizPaperPower p) {
    final amps = watts / p.volts;
    if (amps > p.breakerAmps) return 'Over the breaker';
    if (amps > p.breakerAmps * vizPaperCircuitLimit) return 'Over 80 percent';
    if (missing > 0) return '$missing not rated';
    return '';
  }
}

/// Validates per-model weights and power entered for this print run.
Map<String, VizPaperRating> vizPaperRatings(Json json) => {
  for (final key in json.keys) key: (weightKg: _entered(json.obj(key), 'weightKg', 10000), powerWatts: _entered(json.obj(key), 'powerWatts', 100000)),
};

double? _entered(Json json, String field, int max) {
  final n = json[field];
  if (n == null) return null;
  if (n is! num || !n.isFinite || n < 0 || n > max) throw const FormatException('A fixture rating is outside the supported range.');
  return n.toDouble();
}

class _PaperFixture {
  const _PaperFixture({
    required this.id,
    required this.name,
    required this.model,
    required this.address,
    required this.position,
    required this.visible,
    required this.measured,
    required this.location,
    required this.kg,
    required this.watts,
  });

  final VizMemberId id;
  final String name, model, location;
  final int address;
  final VizVec position;
  final bool visible, measured;
  final double? kg, watts;
}

class _TrussLoad {
  _TrussLoad(this.id, this.name);

  final String id, name;
  var count = 0, missingKg = 0, missingWatts = 0;
  double? knownKg, knownWatts;

  void add(_PaperFixture f) {
    count++;
    if (f.kg case final kg?) {
      knownKg = (knownKg ?? 0) + kg;
    } else {
      missingKg++;
    }
    if (f.watts case final watts?) {
      knownWatts = (knownWatts ?? 0) + watts;
    } else {
      missingWatts++;
    }
  }
}

class _Structure {
  _Structure(this.id, this.name, this.kind, this.pose, this.size);

  factory _Structure.read(Json json) => _Structure(json.str('id'), json.str('name'), json.str('kind'), VizPose.fromJson(json), vizVector(json, 'size'));

  final String id, name, kind;
  final VizPose pose;
  final VizVec size;

  List<VizVec> outline() => [
    for (final (x, z) in [(-1, -1), (1, -1), (1, 1), (-1, 1)])
      pose.compose(VizPose((x: size.x * x / 2, y: 0, z: size.z * z / 2), vizIdentity.rotation)).position,
  ];
}

const _rowsPerPage = 21;

int _pageCount(int rows) => math.max(1, (rows + _rowsPerPage - 1) ~/ _rowsPerPage);

const _patchColumns = [
  ('Plot', 44.0),
  ('Universe', 63.0),
  ('Address', 65.0),
  ('Fixture', 165.0),
  ('Model', 142.0),
  ('Location', 152.0),
  ('Weight kg', 62.0),
  ('Power W', 63.0),
];
const _circuitColumns = [('Circuit', 140.0), ('Trusses', 220.0), ('Fixtures', 66.0), ('Known W', 78.0), ('Amps', 66.0), ('Load pct', 74.0), ('Note', 113.0)];
const _loadColumns = [('Truss', 275.0), ('Fixtures', 78.0), ('Known kg', 102.0), ('Missing weight', 98.0), ('Known W', 101.0), ('Missing power', 102.0)];

String _rating(double? value) {
  if (value == null) return 'Unknown';
  return value.toStringAsFixed(value == value.roundToDouble() ? 0 : 2);
}

void _header(PageContext page, String title, String rig, String section, int number, int pages) {
  page.rect(_margin, 551, 757, 3, _ink);
  _text(page, 'SX STUDIO', _margin, 562, 10, color: _secondary);
  _text(page, section, _margin, 514, 27);
  _text(page, '$title / $rig', _margin, 490, 12, max: 754, color: _secondary);
  page.line(_margin, 44, 799, 44, _rule, .55);
  _text(page, 'SX Studio  /  3D View', _margin, 28, 9, color: _secondary);
  _text(page, '$number of $pages', 743, 28, 9, color: _secondary);
}

void _table(PageContext page, List<(String, double)> columns, List<List<String>> rows, {required String empty}) {
  const top = 454.0, step = 17.0;
  page.rect(_margin, top, 756, 22, _ink);
  var x = _margin + 7;
  for (final (label, width) in columns) {
    _text(page, label, x, top + 7, 10, color: _white, max: width - 11);
    x += width;
  }
  if (rows.isEmpty) _text(page, empty, _margin + 7, top - 21, 10);
  for (final (i, row) in rows.indexed) {
    final bottom = top - step * (i + 1);
    if (i.isOdd) page.rect(_margin, bottom, 756, step, _wash);
    var x = _margin + 7;
    for (final (c, cell) in row.indexed) {
      final width = columns[c].$2;
      _text(page, cell, x, bottom + 5.2, 9.2, max: width - 11);
      x += width;
    }
    page.line(_margin, bottom, 798, bottom, _rule, .24);
  }
}

void _plot(PageContext page, VizRoom room, List<_Structure> structures, List<_PaperFixture> fixtures) {
  const left = 52.0, right = 535.0, bottom = 102.0, top = 447.0;
  final visible = fixtures.indexed.where((entry) => entry.$2.visible).toList();
  final corners = [for (final structure in structures) ...structure.outline(), for (final (_, fixture) in visible) fixture.position];
  var minX = -room.width / 2, maxX = room.width / 2, minZ = -room.length / 2, maxZ = room.length / 2;
  for (final point in corners) {
    minX = math.min(minX, point.x);
    maxX = math.max(maxX, point.x);
    minZ = math.min(minZ, point.z);
    maxZ = math.max(maxZ, point.z);
  }
  final scale = math.min((right - left - 24) / (maxX - minX), (top - bottom - 24) / (maxZ - minZ));
  double x(double v) => (left + right) / 2 + (v - (minX + maxX) / 2) * scale;
  double y(double v) => (top + bottom) / 2 + (v - (minZ + maxZ) / 2) * scale;
  final roomLeft = x(-room.width / 2), roomRight = x(room.width / 2), roomBottom = y(-room.length / 2), roomTop = y(room.length / 2);
  page.rect(roomLeft, roomBottom, roomRight - roomLeft, roomTop - roomBottom, '#F4F6F7');
  final step = math.max(1, (math.max(room.width, room.length) / 24).ceil());
  for (var gx = (-room.width / (2 * step)).ceil() * step; gx < room.width / 2; gx += step) {
    page.line(x(gx.toDouble()), roomBottom, x(gx.toDouble()), roomTop, '#DCE2E7', .35);
  }
  for (var gz = (-room.length / (2 * step)).ceil() * step; gz < room.length / 2; gz += step) {
    page.line(roomLeft, y(gz.toDouble()), roomRight, y(gz.toDouble()), '#DCE2E7', .35);
  }

  void rectangle(double x1, double y1, double x2, double y2, String color) {
    page.line(x1, y1, x2, y1, color, .7);
    page.line(x2, y1, x2, y2, color, .7);
    page.line(x2, y2, x1, y2, color, .7);
    page.line(x1, y2, x1, y1, color, .7);
  }

  rectangle(roomLeft, roomBottom, roomRight, roomTop, _ink);
  rectangle(x(-room.danceFloorWidth / 2), y(-room.danceFloorLength / 2), x(room.danceFloorWidth / 2), y(room.danceFloorLength / 2), _rule);
  final labels = <({double left, double top, double right, double bottom})>[];
  bool reserve(double x, double y, double width, double height) {
    final maxX = x + width + 2, maxY = y + height + 2, minY = y - 2;
    if (x < left || maxX > right || minY < bottom || maxY > top) return false;
    if (labels.any((label) => x < label.right && maxX > label.left && minY < label.top && maxY > label.bottom)) return false;
    labels.add((left: x, top: maxY, right: maxX, bottom: minY));
    return true;
  }

  for (final structure in structures) {
    final outline = structure.outline();
    for (final (index, a) in outline.indexed) {
      final b = outline[(index + 1) % outline.length];
      page.line(x(a.x), y(a.z), x(b.x), y(b.z), structure.kind == 'truss' ? _ink : _secondary, structure.kind == 'truss' ? 1.35 : .7);
    }
    if (const {'truss', 'stage', 'booth'}.contains(structure.kind)) {
      final labelX = (x(structure.pose.position.x) + 6).clamp(left, right - 96);
      final labelY = (y(structure.pose.position.z) + 15).clamp(bottom + 2, top - 12);
      if (reserve(labelX, labelY, math.min(96, measureText(_printable(structure.name), 8.2)), 8.2)) {
        _text(page, structure.name, labelX, labelY, 8.2, max: 96, color: _secondary);
      }
    }
  }
  for (final (index, fixture) in visible) {
    final px = x(fixture.position.x), py = y(fixture.position.z);
    page.rect(px - 2.5, py - 2.5, 5, 5, _ink);
    if (!fixture.measured) page.rect(px - 1.6, py - 1.6, 3.2, 3.2, _white);
    final label = '${index + 1}';
    for (final (dx, dy) in [(5, 4), (5, -9), (-21, 4), (-21, -9)]) {
      final lx = px + dx, ly = py + dy;
      if (reserve(lx, ly, measureText(label, 7.3), 7.3)) {
        _text(page, label, lx, ly, 7.3);
        break;
      }
    }
  }
  _text(page, 'Stage end', left, top + 12, 10, color: _secondary);
  _text(page, 'Back of room', left, bottom - 14, 10, color: _secondary);
  final bar = math.min(5, math.min(room.width, room.length) / 2);
  page.line(left, 67, left + scale * bar, 67, _ink, 1.2);
  page.line(left, 64, left, 70, _ink, 1.2);
  page.line(left + scale * bar, 64, left + scale * bar, 70, _ink, 1.2);
  _text(page, '${_rating(bar.toDouble())} m', left + scale * bar + 7, 64, 9);

  const legend = 560.0;
  page.line(legend, 445, 799, 445, _rule, .55);
  _text(page, 'Plot key', legend, 420, 17);
  page.rect(legend, 394, 7, 7, _ink);
  _text(page, 'Measured fixture', legend + 17, 394, 10);
  page.rect(legend, 371, 7, 7, _ink);
  page.rect(legend + 1.2, 372.2, 4.6, 4.6, _white);
  _text(page, 'Approximate or needs review', legend + 17, 371, 10);
  page.line(legend, 351, legend + 8, 351, _ink, 1.35);
  _text(page, 'Truss', legend + 17, 348, 10);
  page.line(legend, 328, legend + 8, 328, _rule, .7);
  _text(page, 'Dance floor', legend + 17, 325, 10);
  page.line(legend, 307, 799, 307, _rule, .55);
  _text(page, '${visible.length} visible fixtures', legend, 284, 12);
  _text(page, '${_rating(room.width)} m wide by ${_rating(room.length)} m long', legend, 262, 10, color: _secondary);
  _text(page, 'Fixture numbers refer to the patch sheet.', legend, 237, 10, color: _secondary);
}

void _text(PageContext page, String value, double x, double y, double size, {String color = _ink, double max = 757}) {
  var text = _printable(value);
  if (measureText(text, size) > max) {
    var cut = text.length;
    while (cut > 0 && measureText('${text.substring(0, cut)}...', size) > max) {
      cut--;
    }
    text = '${text.substring(0, cut).trimRight()}...';
  }
  page.text(text, x, y, size, TextOptions(color: color));
}

String _printable(String text) {
  const parts = {
    'A': 'ÀÁÂÃÄÅ',
    'a': 'àáâãäå',
    'C': 'Ç',
    'c': 'ç',
    'E': 'ÈÉÊË',
    'e': 'èéêë',
    'I': 'ÌÍÎÏ',
    'i': 'ìíîï',
    'N': 'Ñ',
    'n': 'ñ',
    'O': 'ÒÓÔÕÖØ',
    'o': 'òóôõöø',
    'U': 'ÙÚÛÜ',
    'u': 'ùúûü',
    'Y': 'ÝŸ',
    'y': 'ýÿ',
    'ss': 'ß',
    'AE': 'Æ',
    'ae': 'æ',
    'OE': 'Œ',
    'oe': 'œ',
    '-': '–—',
    "'": '‘’',
    '"': '“”',
  };
  final result = StringBuffer();
  for (final rune in text.runes) {
    if (rune >= 32 && rune <= 126) {
      result.writeCharCode(rune);
    } else {
      final char = String.fromCharCode(rune);
      result.write(parts.entries.where((entry) => entry.value.contains(char)).firstOrNull?.key ?? (rune < 32 ? ' ' : '?'));
    }
  }
  return result.toString();
}
