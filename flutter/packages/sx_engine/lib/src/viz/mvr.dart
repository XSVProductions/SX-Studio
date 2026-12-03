import 'dart:convert';
import 'dart:io';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import 'exchange_archive.dart';
import 'gdtf.dart';
import 'model_store.dart';
import 'mvr_matrix.dart';
import 'mvr_mesh.dart';
import 'scene.dart';
import 'venue_store.dart';

const _description = 'GeneralSceneDescription.xml';
const _provider = 'SX Studio';
const _metadata = 'SXStudioVenue.json';
const _geometryTags = {'SceneObject', 'Support', 'Truss', 'VideoScreen', 'Projector'};
final _uuid = RegExp(r'^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$', caseSensitive: false);

/// Imports and exports venue geometry without rewriting the ShowXpress patch.
class VizMvr {
  VizMvr(String settings, this.venues, this.models, this.gdtf, {this.webDir}) : _cache = Directory(p.join(settings, 'viz', 'mvr'));

  final VizVenueStore venues;
  final VizModelStore models;
  final VizGdtfStore gdtf;
  final String? webDir;
  final Directory _cache;

  File _device(String venue, String spec) => File(p.join(_cache.path, venue, '${sha256.convert(utf8.encode(spec.toLowerCase()))}.gdtf'));

  /// Saves a new venue, matching fixtures to the local patch where possible.
  ({VizVenue venue, List<String> warnings}) import(String name, Uint8List bytes, VizPatch patch) {
    final archive = VizExchangeArchive(bytes);
    final root = archive.xml(_description);
    final scene = root.getElement('Scene');
    final layers = scene?.getElement('Layers')?.findElements('Layer').toList();
    if (root.name.local != 'GeneralSceneDescription' || root.getAttribute('verMajor') != '1' || layers == null || layers.isEmpty) {
      throw const FormatException('Choose an MVR version 1 file with at least one layer.');
    }
    final sx = _ourMetadata(root, archive);
    final id = vizExchangeId(), warnings = <String>[];
    final fixtures = <VizMvrFixture>[], objects = <VizObject>[], placements = <VizMemberId, VizPlacement>{};
    final objectInfo = sx.obj('objects');
    final modelsByName = <String, String>{};
    final symbols = {
      for (final symbol in scene?.getElement('AUXData')?.findElements('Symdef') ?? const <XmlElement>[]) symbol.getAttribute('uuid')?.toLowerCase(): symbol,
    };
    final positions = <VizVec>[];
    final seen = <String>{};
    final embedded = <String, Uint8List>{};
    final sxStructures = sx.list('structures', VizStructure.fromJson);
    final sxStructureIds = sx.strList('structureNodes').toSet();
    final addresses = <int>{}, duplicates = <int>{};
    for (final fixture in layers.expand((layer) => layer.findAllElements('Fixture'))) {
      if (_address(fixture) case final address? when !addresses.add(address)) duplicates.add(address);
    }

    void addGeometry(XmlElement node, String name, String id, VizMvrMatrix world, Set<String> resolving) {
      final pose = world.compose(_matrix(node));
      if (node.name.local == 'Symbol') {
        final ref = node.getAttribute('symdef')?.toLowerCase();
        if (ref == null || resolving.length >= 20 || !resolving.add(ref)) throw const FormatException('Invalid MVR symbol reference.');
        final parts = symbols[ref]?.getElement('ChildList')?.children.whereType<XmlElement>() ?? const <XmlElement>[];
        for (final (i, part) in parts.indexed) {
          addGeometry(part, name, i == 0 ? id : vizExchangeId(), pose, resolving);
        }
        resolving.remove(ref);
        return;
      }
      if (node.name.local != 'Geometry3D') return;
      final fileName = node.getAttribute('fileName') ?? '';
      final extra = objectInfo.obj(id);
      final ref = extra.str('modelRef');
      final file = archive.bytes(fileName, max: vizModelMaxBytes);
      final modelRef = ref.isNotEmpty && !ref.startsWith('upload/')
          ? ref
          : modelsByName.putIfAbsent(fileName.toLowerCase(), () {
              if (file == null || !RegExp(r'\.(glb|gltf|obj)$', caseSensitive: false).hasMatch(fileName)) {
                throw const FormatException('The MVR object has no supported GLB, glTF or OBJ model.');
              }
              final portable = _embedGltf(archive, fileName, file);
              return models.import({'name': p.posix.basename(fileName), 'data': base64Encode(portable)}).modelRef;
            });
      final transform = pose.decompose();
      final object = VizObject.fromJson({
        'id': id,
        'name': name,
        'modelRef': modelRef,
        ...transform.pose.toJson(),
        'scale': vizVectorJson(transform.scale),
        'color': extra['color'],
        'visible': extra['visible'],
        'preserveModelOrigin': extra.isEmpty || extra.boolean('preserveModelOrigin'),
      });
      objects.add(object);
      positions.add(object.pose.position);
    }

    void visit(XmlElement node, VizMvrMatrix parent, int depth) {
      if (depth > 64) throw const FormatException('The MVR groups are nested too deeply.');
      if (seen.length >= 10000) throw const FormatException('The MVR contains too many objects.');
      final label = _label(node.getAttribute('name') ?? '', node.name.local);
      final id = _nodeId(node.getAttribute('uuid'), seen);
      final world = parent.compose(_matrix(node));
      if (node.name.local == 'Fixture') {
        final pose = world.decompose().pose;
        final dmx = _fixtureAddresses(node);
        final address = _primaryAddress(dmx);
        dmx.remove(dmx.containsKey(0) ? 0 : 1);
        final number = node.getElement('FixtureID')?.innerText.trim();
        final numeric = int.tryParse(node.getElement('FixtureIDNumeric')?.innerText.trim() ?? '');
        final member = _match(patch, placements, number, numeric?.toString(), address, allowAddressMatch: !duplicates.contains(address));
        if (member != null) placements[member] = VizPlacement(member.member, pose, null, null);
        final spec = node.getElement('GDTFSpec')?.innerText.trim();
        final mode = node.getElement('GDTFMode')?.innerText.trim();
        if (spec != null && spec.isNotEmpty && !embedded.containsKey(spec)) {
          final provided = archive.bytes(spec) ?? archive.bytes('$spec.gdtf');
          if (provided != null) embedded[spec] = provided;
        }
        fixtures.add(
          VizMvrFixture(
            id,
            label,
            pose,
            address: address,
            otherAddresses: dmx,
            patchMember: member,
            fixtureNumber: number,
            fixtureNumberNumeric: numeric,
            gdtfSpec: spec,
            gdtfMode: mode,
          ),
        );
        positions.add(pose.position);
      } else if (_geometryTags.contains(node.name.local) && !sxStructureIds.contains(id)) {
        final geometry = node.getElement('Geometries')?.children.whereType<XmlElement>() ?? const <XmlElement>[];
        for (final (i, model) in geometry.indexed) {
          try {
            addGeometry(model, label, i == 0 ? id : vizExchangeId(), world, {});
          } on FormatException catch (error) {
            warnings.add('$label: ${error.message}');
          }
        }
      }
      for (final child in node.getElement('ChildList')?.children.whereType<XmlElement>() ?? const <XmlElement>[]) {
        visit(child, world, depth + 1);
      }
    }

    for (final layer in layers) {
      visit(layer, VizMvrMatrix.identity, 0);
    }
    final unmatched = fixtures.length - placements.length;
    if (unmatched > 0) warnings.add('$unmatched fixtures do not match this patch. They are kept for export.');
    final room = sx.objOrNull('room') == null ? _estimateRoom(positions) : VizRoom.fromJson(sx.obj('room'));
    final venue = VizVenue(
      id,
      _label(name.replaceFirst(RegExp(r'\.mvr$', caseSensitive: false), ''), 'Imported venue'),
      0,
      room,
      sxStructures,
      [VizRig('mvr', 'Imported rig', patch.binding, placements)],
      const [],
      const [],
      objects: objects,
      mvrFixtures: fixtures,
    );
    VizVenueGeometry(venue);
    for (final MapEntry(:key, :value) in embedded.entries) {
      final target = _device(id, key);
      target.parent.createSync(recursive: true);
      target.writeAsBytesSync(value);
    }
    return (venue: venues.save(venue, 0), warnings: warnings);
  }

  /// Packages the selected venue and rig as a standards-based ZIP archive.
  Uint8List export(VizScene scene) {
    final venue = scene.venue;
    if (venue == null) throw const FormatException('Choose a saved venue to export.');
    final zip = Archive(), files = <String>{}, children = <XmlElement>[], used = <String>{};
    final objectInfo = <String, Json>{}, structureNodes = <String>[];
    var total = 0;
    void add(String name, Uint8List data) {
      if (!files.add(name.toLowerCase())) return;
      total += data.length;
      if (total > 64 * 1024 * 1024) throw const FormatException('The venue contains too much data to export.');
      zip.add(ArchiveFile.bytes(name, data));
    }

    void fixture(VizMvrFixture record, VizPose pose, int? address, {String? model}) {
      final id = _nodeId(record.uuid, used);
      final number = record.fixtureNumber ?? '0';
      String? spec;
      var mode = record.gdtfMode;
      if (record.gdtfSpec case final original? when original.isNotEmpty && mode?.isNotEmpty == true) {
        final source = _device(venue.id, original);
        if (source.existsSync()) {
          spec = p.posix.basename(original.replaceAll('\\', '/'));
          if (!spec.toLowerCase().endsWith('.gdtf')) spec = '$spec.gdtf';
          add(spec, source.readAsBytesSync());
        }
      }
      if ((model == null ? null : gdtf.read(model)) case final saved? when spec == null) {
        spec = 'sx-${sha256.convert(utf8.encode(model!)).toString().substring(0, 24)}.gdtf';
        mode = saved.fixture.mode;
        add(spec, saved.bytes);
      }
      final numeric = math.max(0, record.fixtureNumberNumeric ?? int.tryParse(number) ?? 0);
      children.add(
        _xml(
          'Fixture',
          {'name': record.name, 'uuid': id},
          [
            _text('Matrix', VizMvrMatrix.pose(pose).toXml()),
            if (spec != null) ...[_text('GDTFSpec', spec), _text('GDTFMode', mode!)],
            _text('FixtureID', number),
            _text('FixtureIDNumeric', '$numeric'),
            _text('UnitNumber', '$numeric'),
            if ((address ?? 0) > 0 || record.otherAddresses.isNotEmpty)
              _xml('Addresses', {}, [
                if ((address ?? 0) > 0) _xml('Address', {'break': '0'}, [XmlText('$address')]),
                for (final entry in record.otherAddresses.entries) _xml('Address', {'break': '${entry.key}'}, [XmlText('${entry.value}')]),
              ]),
            _xml('ChildList', {}, []),
          ],
        ),
      );
    }

    final envelope = scene.toJson().obj('scene');
    final imported = {
      for (final item in venue.mvrFixtures)
        if (item.patchMember != null) item.patchMember!: item,
    };
    final exported = <VizMemberId>{};
    final importedRig = scene.rig?.id == 'mvr' && venue.mvrFixtures.isNotEmpty;
    for (final row in envelope.list('fixtures', (j) => j)) {
      final member = vizMemberId(row);
      final fromMvr = imported[member];
      if (importedRig && fromMvr == null && !scene.rig!.placements.containsKey(member)) continue;
      final pose = VizPose.fromJson(row);
      fixture(
        fromMvr ?? VizMvrFixture(vizExchangeId(), row.str('name'), pose, fixtureNumber: member.fixtureId),
        pose,
        row.integerOrNull('address'),
        model: row.str('modelId'),
      );
      exported.add(member);
    }
    for (final row in venue.mvrFixtures) {
      if (!exported.contains(row.patchMember)) fixture(row, row.pose, row.address);
    }

    void geometry(String tag, String id, String name, VizPose pose, VizVec scale, String filename) {
      final number = children.length + 1;
      children.add(
        _xml(
          tag,
          {'uuid': id, 'name': name},
          [
            _text('Matrix', VizMvrMatrix.pose(pose, scale: scale).toXml()),
            _xml('Geometries', {}, [
              _xml('Geometry3D', {'fileName': filename}, []),
            ]),
            _text('FixtureID', '$number'),
            _text('FixtureIDNumeric', '$number'),
            _text('UnitNumber', '$number'),
          ],
        ),
      );
    }

    for (final object in venue.objects) {
      final id = _nodeId(object.id, used);
      final asset = _asset(object);
      final filename = '$id.${asset.extension}';
      add(filename, asset.bytes);
      geometry('SceneObject', id, object.name, object.pose, object.scale, filename);
      objectInfo[id] = object.toJson();
    }
    final venueGeometry = VizVenueGeometry(venue);
    for (final item in venue.structures) {
      final id = _nodeId(item.id, used);
      structureNodes.add(id);
      final filename = '$id.gltf';
      add(filename, mvrBox(item.size));
      geometry(item.kind == VizStructureKind.truss ? 'Truss' : 'SceneObject', id, item.name, venueGeometry.structurePose(item.id), (
        x: 1,
        y: 1,
        z: 1,
      ), filename);
    }
    add(
      _metadata,
      utf8.encode(
        jsonEncode({
          'room': venue.room.toJson(),
          'structures': [for (final item in venue.structures) item.toJson()],
          'structureNodes': structureNodes,
          'objects': objectInfo,
        }),
      ),
    );
    final document = XmlDocument([
      XmlDeclaration([XmlAttribute(XmlName('version'), '1.0'), XmlAttribute(XmlName('encoding'), 'UTF-8')]),
      _xml(
        'GeneralSceneDescription',
        {'verMajor': '1', 'verMinor': '6', 'provider': _provider, 'providerVersion': '1'},
        [
          _xml('UserData', {}, [
            _xml('Data', {'provider': _provider, 'ver': '2'}, []),
          ]),
          _xml('Scene', {}, [
            _xml('Layers', {}, [
              _xml('Layer', {'uuid': vizExchangeId(), 'name': venue.name}, [_xml('ChildList', {}, children)]),
            ]),
          ]),
        ],
      ),
    ]);
    add(_description, utf8.encode(document.toXmlString()));
    final bytes = ZipEncoder().encodeBytes(zip);
    if (bytes.length > vizExchangeMaxBytes) throw const FormatException('The venue export exceeds 16 MB.');
    return bytes;
  }

  ({Uint8List bytes, String extension}) _asset(VizObject object) {
    if (models.asset(object.modelRef) case final file?) {
      final extension = p.extension(object.modelRef).substring(1);
      return extension == 'obj' ? (bytes: mvrObj(file, color: object.color), extension: 'gltf') : (bytes: file, extension: extension);
    }
    if (webDir case final root? when RegExp(r'^[a-z][a-z0-9_]{0,79}$').hasMatch(object.modelRef)) {
      final local = File(p.join(root, 'viz', 'assets', 'models', '${object.modelRef}.glb'));
      if (local.existsSync() && local.lengthSync() <= vizModelMaxBytes) return (bytes: local.readAsBytesSync(), extension: 'glb');
    }
    final size = switch (object.modelRef) {
      'stage' => (x: 5.0, y: .4, z: 3.0),
      'led_wall' => (x: 4.0, y: 2.25, z: .2),
      'table_long' => (x: 2.0, y: .75, z: .8),
      'pillar' => (x: .4, y: 3.0, z: .4),
      'dj_booth' => (x: 1.8, y: 1.1, z: .7),
      _ => (x: .8, y: .8, z: .8),
    };
    return (bytes: mvrBox(size, color: object.color), extension: 'gltf');
  }
}

String _label(String name, String fallback) => name.trim().isEmpty ? fallback : name.trim().substring(0, math.min(160, name.trim().length));

String _nodeId(String? candidate, Set<String> used) {
  if (candidate != null && _uuid.hasMatch(candidate) && used.add(candidate.toLowerCase())) return candidate.toLowerCase();
  final id = vizExchangeId();
  used.add(id);
  return id;
}

VizMvrMatrix _matrix(XmlElement node) => VizMvrMatrix.read(node.getElement('Matrix')?.innerText);

int? _address(XmlElement node) => _primaryAddress(_fixtureAddresses(node));

int? _primaryAddress(Map<int, int> addresses) => addresses[0] ?? addresses[1];

Map<int, int> _fixtureAddresses(XmlElement node) {
  final dmx = <int, int>{};
  for (final item in node.getElement('Addresses')?.findElements('Address') ?? const <XmlElement>[]) {
    final id = int.tryParse(item.getAttribute('break') ?? '0');
    final address = _parseAddress(item.innerText.trim());
    if (id == null || id < 0 || id > 0xffffffff || address == null) continue;
    dmx.putIfAbsent(id, () => address);
  }
  return dmx;
}

int? _parseAddress(String address) {
  final parts = address.split('.');
  final universe = int.tryParse(parts.first) ?? 0, channel = int.tryParse(parts.last) ?? 0;
  if (parts.length == 1 && universe > 0 && universe <= 0xffffffff) return universe;
  if (parts.length == 2 && universe >= 1 && universe <= 65536 && channel >= 1 && channel <= 512) return (universe - 1) * 512 + channel;
  return null;
}

VizMemberId? _match(VizPatch patch, Map<VizMemberId, VizPlacement> used, String? number, String? numeric, int? address, {required bool allowAddressMatch}) {
  final slots = patch.slots.where((slot) => !used.containsKey(slot.id));
  final compatible = slots.where((slot) => address == null || patch.addresses[slot.id.fixtureId] == address);
  final byId = compatible.where((slot) => slot.id.fixtureId == number).firstOrNull;
  final byNumeric = numeric == null ? null : compatible.where((slot) => slot.id.fixtureId == numeric).firstOrNull;
  if (byId != null || byNumeric != null) return (byId ?? byNumeric)!.id;
  if (address == null || !allowAddressMatch) return null;
  final candidates = slots.where((slot) => patch.addresses[slot.id.fixtureId] == address);
  return candidates.map((slot) => slot.id.fixtureId).toSet().length == 1 ? candidates.first.id : null;
}

VizRoom _estimateRoom(List<VizVec> points) {
  var width = 18.0, height = 4.5, length = 24.0;
  for (final point in points) {
    width = math.max(width, point.x.abs() * 2 + 2);
    height = math.max(height, point.y + 1);
    length = math.max(length, point.z.abs() * 2 + 2);
  }
  return VizRoom(width.clamp(.1, 1000), length.clamp(.1, 1000), height.clamp(.1, 1000), 8, 8);
}

Json _ourMetadata(XmlElement root, VizExchangeArchive archive) {
  final data = root.getElement('UserData')?.findElements('Data').where((d) => d.getAttribute('provider') == _provider).firstOrNull;
  if (data == null) return {};
  try {
    final sidecar = data.getAttribute('ver') == '2' ? archive.bytes(_metadata, max: 4 * 1024 * 1024) : null;
    final result = jsonDecode(sidecar == null ? data.innerText : utf8.decode(sidecar));
    return result is Json ? result : {};
  } on FormatException {
    return {};
  }
}

Uint8List _embedGltf(VizExchangeArchive archive, String name, Uint8List file) {
  if (!name.toLowerCase().endsWith('.gltf')) return file;
  final decoded = jsonDecode(utf8.decode(file));
  if (decoded is! Json) throw const FormatException('The glTF model is invalid.');
  for (final key in ['buffers', 'images']) {
    for (final entry in decoded.list(key, (row) => row)) {
      final uri = Uri.tryParse(entry.str('uri'));
      if (uri == null || uri.toString().isEmpty || uri.scheme == 'data') continue;
      if (uri.hasScheme || uri.hasAuthority || uri.path.startsWith('/') || uri.hasQuery || uri.hasFragment) {
        throw const FormatException('The glTF references an external file.');
      }
      final path = p.posix.normalize(p.posix.join(p.posix.dirname(name), Uri.decodeComponent(uri.path)));
      final data = archive.bytes(path, max: vizModelMaxBytes);
      if (data == null) throw const FormatException('The MVR has a missing glTF resource.');
      final mime = key == 'buffers'
          ? 'application/octet-stream'
          : switch (p.extension(path).toLowerCase()) {
              '.png' => 'image/png',
              '.jpg' || '.jpeg' => 'image/jpeg',
              '.webp' => 'image/webp',
              _ => throw const FormatException('The glTF uses an unsupported image type.'),
            };
      entry['uri'] = 'data:$mime;base64,${base64Encode(data)}';
    }
  }
  return utf8.encode(jsonEncode(decoded));
}

XmlElement _xml(String node, Map<String, String> attrs, List<XmlNode> children) =>
    XmlElement(XmlName(node), [for (final MapEntry(:key, :value) in attrs.entries) XmlAttribute(XmlName(key), value)], children);

XmlElement _text(String node, String value) => _xml(node, {}, [XmlText(value)]);
