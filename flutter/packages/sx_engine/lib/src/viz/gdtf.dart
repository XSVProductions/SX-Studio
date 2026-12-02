import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import '../show/text_files.dart';
import 'exchange_archive.dart';
import 'gdtf_geometry.dart';
import 'model_store.dart';

typedef GdtfColor = ({int low, int high, List<double> rgb});
typedef GdtfPrism = ({int offset, int low, int high, int facets, bool linear, double spread});
typedef GdtfZoom = ({int offset, double from, double to});

/// Physical metadata and DMX optics for one fixture personality.
class VizGdtf {
  VizGdtf._({
    required this.name,
    required this.mode,
    required this.wheels,
    required this.prisms,
    required this.modelNames,
    this.size,
    this.beam,
    this.zoom,
    this.lumens,
    this.kilograms,
    this.watts,
    this.geometry,
    this.meshes = const {},
  });

  /// Reads the selected GDTF mode. An omitted mode uses the first declared mode.
  factory VizGdtf.read(VizExchangeArchive archive, {String? mode, Map<String, String> meshes = const {}}) {
    final fixture = archive.xml('description.xml').getElement('FixtureType');
    if (fixture == null) throw const FormatException('The GDTF has no fixture type.');
    final modes = fixture.getElement('DMXModes')?.findElements('DMXMode') ?? const [];
    final selected = mode == null || mode.isEmpty ? modes.firstOrNull : modes.where((m) => m.getAttribute('Name') == mode).firstOrNull;
    if (selected == null) throw const FormatException('The requested DMX mode is not in the GDTF.');
    final modeName = selected.getAttribute('Name');
    if (modeName == null || modeName.isEmpty) throw const FormatException('A GDTF mode needs a name.');
    final body = fixture.getElement('Geometries');
    final rootName = selected.getAttribute('Geometry');
    final geometry = body?.children.whereType<XmlElement>().where((item) => item.getAttribute('Name') == rootName).firstOrNull;
    final beam = geometry?.findAllElements('Beam').firstOrNull ?? body?.findAllElements('Beam').firstOrNull;
    final models = fixture.getElement('Models')?.findElements('Model').toList() ?? const <XmlElement>[];
    final namedModel = geometry?.getAttribute('Model');
    final model = models.where((m) => m.getAttribute('Name') == namedModel).firstOrNull ?? models.firstOrNull;
    final length = _positive(model?.getAttribute('Length'), 20), width = _positive(model?.getAttribute('Width'), 20);
    final height = _positive(model?.getAttribute('Height'), 20);
    final modelNames = [
      for (final m in models)
        if (m.getAttribute('File') case final name? when name.isNotEmpty) name,
    ];
    final wheels = {
      for (final wheel in fixture.getElement('Wheels')?.findElements('Wheel') ?? const <XmlElement>[])
        wheel.getAttribute('Name'): wheel.findElements('Slot').toList(),
    };
    final physical = fixture.getElement('PhysicalDescriptions');
    final filters = {
      for (final filter in physical?.getElement('Filters')?.findElements('Filter') ?? const <XmlElement>[])
        filter.getAttribute('Name'): filter.getAttribute('Color'),
    };
    final colors = <int, List<GdtfColor>>{}, prisms = <GdtfPrism>[];
    GdtfZoom? zoom;
    double? watts;
    for (final channel in selected.findAllElements('DMXChannel')) {
      final offset = int.tryParse(channel.getAttribute('Offset')?.split(',').first.trim() ?? '') ?? 0;
      if (offset < 1 || offset > 512 || (channel.getAttribute('DMXBreak') ?? '1') != '1') continue;
      final functions = channel.findAllElements('ChannelFunction').toList()..sort((a, b) => _dmx(a) - _dmx(b));
      for (final (index, function) in functions.indexed) {
        final attribute = (function.getAttribute('Attribute') ?? function.parentElement?.getAttribute('Attribute') ?? '').toLowerCase();
        final end = functions.elementAtOrNull(index + 1);
        final upper = end == null ? 255 : _dmx(end) - 1;
        if (attribute == 'zoom') {
          final from = _positive(function.getAttribute('PhysicalFrom'), 160), to = _positive(function.getAttribute('PhysicalTo'), 160);
          if (from != null && to != null) zoom ??= (offset: offset - 1, from: from, to: to);
        }
        final isColor = RegExp(r'^color[0-9]+$').hasMatch(attribute);
        final isPrism = RegExp(r'^prism[0-9]+$').hasMatch(attribute);
        final slots = wheels[function.getAttribute('Wheel')];
        if (slots == null || (!isColor && !isPrism)) continue;
        final sets = function.findElements('ChannelSet').toList()..sort((a, b) => _dmx(a) - _dmx(b));
        for (final (setIndex, set) in sets.indexed) {
          final slotNumber = int.tryParse(set.getAttribute('WheelSlotIndex') ?? '') ?? 0;
          final slot = slotNumber < 1 ? null : slots.elementAtOrNull(slotNumber - 1);
          if (slot == null) continue;
          final low = math.max(_dmx(set), _dmx(function));
          final high = math.min(upper, (sets.elementAtOrNull(setIndex + 1) == null ? 256 : _dmx(sets[setIndex + 1])) - 1);
          if (low > high) continue;
          if (_rgb(slot.getAttribute('Color') ?? filters[slot.getAttribute('Filter')]) case final rgb? when isColor) {
            (colors[offset - 1] ??= []).add((low: low, high: high, rgb: rgb));
          }
          final facets = slot.findElements('Facet').length;
          if (isPrism && facets >= 2) {
            prisms.add((
              offset: offset - 1,
              low: low,
              high: high,
              facets: facets,
              linear: (slot.getAttribute('Name') ?? '').toLowerCase().contains('linear'),
              spread: 0,
            ));
          }
        }
      }
    }
    for (final lamp in body?.findAllElements('Beam') ?? const <XmlElement>[]) {
      if (_positive(lamp.getAttribute('PowerConsumption'), 50000) case final power?) watts = (watts ?? 0) + power;
    }
    return VizGdtf._(
      name: fixture.getAttribute('Name') ?? 'GDTF fixture',
      mode: modeName,
      modelNames: modelNames,
      meshes: meshes,
      geometry: VizGdtfGeometry.read(geometry, body, models, selected, meshes),
      size: length == null || width == null || height == null ? null : (x: length, y: height, z: width),
      beam: _positive(beam?.getAttribute('BeamAngle'), 160),
      lumens: _positive(beam?.getAttribute('LuminousFlux'), 10000000),
      kilograms: _positive(physical?.getElement('Properties')?.getElement('Weight')?.getAttribute('Value'), 10000),
      watts: watts,
      zoom: zoom,
      wheels: colors,
      prisms: prisms,
    );
  }

  final String name, mode;
  final VizVec? size;
  final double? beam, lumens, kilograms, watts;
  final GdtfZoom? zoom;
  final Map<int, List<GdtfColor>> wheels;
  final List<GdtfPrism> prisms;
  final List<String> modelNames;
  final Map<String, String> meshes;
  final VizGdtfGeometry? geometry;

  static double? _positive(String? text, double max) {
    final n = double.tryParse(text ?? '');
    return n != null && n > 0 && n <= max ? n : null;
  }

  static int _dmx(XmlElement node) {
    final parts = (node.getAttribute('DMXFrom') ?? '0/1').split('/');
    final code = int.tryParse(parts.first) ?? 0, byteCount = int.tryParse(parts.last) ?? 1;
    return (code >> ((byteCount.clamp(1, 4) - 1) * 8)).clamp(0, 255);
  }

  static List<double>? _rgb(String? color) {
    if (color == null) return [1, 1, 1];
    final values = color.split(',').map(double.tryParse).toList();
    if (values.length != 3 || values.any((v) => v == null || !v.isFinite)) return null;
    final [x!, y!, luminance!] = values;
    if (x < 0 || y <= 0 || x + y > 1 || luminance < 0) return null;
    final l = luminance / 100;
    final a = x * l / y, b = (1 - x - y) * l / y;
    return [
      (3.2406 * a - 1.5372 * l - .4986 * b).clamp(0.0, 1.0),
      (-.9689 * a + 1.8758 * l + .0415 * b).clamp(0.0, 1.0),
      (.0557 * a - .2040 * l + 1.0570 * b).clamp(0.0, 1.0),
    ];
  }
}

/// A visual-only GDTF association for a model already present in the SX patch.
class VizGdtfStore {
  VizGdtfStore(String settings, this.models) : _directory = Directory(p.join(settings, 'viz', 'gdtf'));

  final VizModelStore models;
  final Directory _directory;
  final _records = <String, ({VizGdtf fixture, Uint8List bytes})?>{};
  int generation = 0;

  File _file(String model) => File(p.join(_directory.path, '${sha256.convert(utf8.encode(model.toLowerCase()))}.json'));

  /// Returns both the decoded physical data and its original archive for MVR.
  ({VizGdtf fixture, Uint8List bytes})? read(String model) => _records.putIfAbsent(model.toLowerCase(), () {
    try {
      final file = _file(model);
      if (!file.existsSync()) return null;
      final saved = jsonDecode(readText(file.path)) as Json;
      final bytes = base64Decode(saved.str('data'));
      final meshes = saved.obj('meshes').map((key, value) => MapEntry(key, value.toString()));
      return (fixture: VizGdtf.read(VizExchangeArchive(bytes), mode: saved.str('mode'), meshes: meshes), bytes: bytes);
    } on Exception {
      return null;
    }
  });

  /// Copies the original GDTF and available self-contained model meshes.
  VizGdtf save(String model, Uint8List bytes, {String? mode}) {
    final archive = VizExchangeArchive(bytes);
    final fixture = VizGdtf.read(archive, mode: mode);
    final refs = <String, String>{};
    final warnings = <String>[];
    for (final name in fixture.modelNames.toSet()) {
      for (final ext in ['glb', 'gltf']) {
        final path = 'models/gltf/$name.$ext';
        if (!archive.names.contains(path.toLowerCase())) continue;
        try {
          final mesh = archive.bytes(path, max: vizModelMaxBytes)!;
          refs[name] = models.import({'name': '$name.$ext', 'data': base64Encode(mesh)}).modelRef;
          break;
        } on FormatException catch (error) {
          warnings.add(error.message);
        }
      }
    }
    final saved = refs.isEmpty ? fixture : VizGdtf.read(archive, mode: fixture.mode, meshes: refs);
    _directory.createSync(recursive: true);
    writeTextSafely(_file(model).path, jsonEncode({'mode': saved.mode, 'data': base64Encode(bytes), 'meshes': refs, 'warnings': warnings}), bom: false);
    _records[model.toLowerCase()] = (fixture: saved, bytes: bytes);
    generation++;
    return saved;
  }
}
