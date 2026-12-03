import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import 'mvr_matrix.dart';

typedef _Axis = ({String channel, double sign, double? restFraction});

/// A GDTF mode's local geometry tree, in the same basis as the fixture pose.
class VizGdtfGeometry {
  const VizGdtfGeometry._(this._name, this._transform, this._children, this._modelRef, this._size, this._primitive, this._axis, this._beam);

  final String _name;
  final ({VizPose pose, VizVec scale}) _transform;
  final List<VizGdtfGeometry> _children;
  final String? _modelRef, _primitive;
  final VizVec? _size;
  final _Axis? _axis;
  final bool _beam;

  /// Reads the selected root and expands named geometry references in place.
  static VizGdtfGeometry? read(XmlElement? root, XmlElement? geometries, List<XmlElement> models, XmlElement mode, Map<String, String> meshes) {
    if (root == null || geometries == null) return null;
    final byName = {for (final model in models) model.getAttribute('Name'): model};
    final roots = {for (final geometry in geometries.childElements) geometry.getAttribute('Name'): geometry};
    final axes = <String, _Axis>{};
    for (final channel in mode.findAllElements('DMXChannel')) {
      final name = channel.getAttribute('Geometry');
      if (name == null || name.isEmpty) continue;
      final functions = channel.findAllElements('ChannelFunction');
      final initial = channel.getAttribute('InitialFunction')?.split('.').last;
      final candidates = [
        if (initial != null) ...functions.where((f) => f.getAttribute('Name') == initial),
        ...functions,
        ...channel.findElements('LogicalChannel'),
      ];
      for (final element in candidates) {
        final attribute = (element.getAttribute('Attribute') ?? element.parentElement?.getAttribute('Attribute'))?.toLowerCase();
        if (attribute != 'pan' && attribute != 'tilt') continue;
        final from = double.tryParse(element.getAttribute('PhysicalFrom') ?? '');
        final to = double.tryParse(element.getAttribute('PhysicalTo') ?? '');
        final sign = from != null && to != null && from.isFinite && to.isFinite && from != to ? (to - from).sign : (attribute == 'pan' ? 1.0 : -1.0);
        final rest = _centeredDmx(element.getAttribute('Default') ?? channel.getAttribute('Default'));
        axes.putIfAbsent(name, () => (channel: attribute!, sign: sign, restFraction: rest));
        break;
      }
    }

    // References can multiply a small XML tree. Keep a malformed or runaway
    // model optional so its fixture still has the SX profile and optics.
    var remaining = 2048;
    VizGdtfGeometry? visit(XmlElement node, Set<XmlElement> ancestors, int depth) {
      if (depth > 64 || --remaining < 0) throw const FormatException('The GDTF geometry tree is too large.');
      final name = node.getAttribute('Name');
      if (name == null || name.isEmpty) return null;
      final reference = node.name.local == 'GeometryReference';
      final shape = reference ? roots[node.getAttribute('Geometry')] : node;
      if (shape == null || ancestors.contains(shape)) return null;
      final model = byName[node.getAttribute('Model') ?? shape.getAttribute('Model')];
      final type = shape.name.local;
      final axis = type == 'Axis' ? axes[name] ?? axes[shape.getAttribute('Name')] ?? _namedAxis(name, axes.values) : null;
      final beamType = shape.getAttribute('BeamType');
      final path = {...ancestors, shape};
      final file = model?.getAttribute('File');
      final ref = meshes[file];
      final primitive = model?.getAttribute('PrimitiveType');
      return VizGdtfGeometry._(
        name,
        _transformOf(node.getAttribute('Position')),
        [for (final child in shape.childElements) ?visit(child, path, depth + 1)],
        ref != null && vizUploadRef.hasMatch(ref) && (ref.endsWith('.glb') || ref.endsWith('.gltf')) ? ref : null,
        _sizeOf(model),
        primitive == null || primitive.isEmpty || primitive == 'Undefined' ? null : primitive,
        axis,
        type == 'Beam' && beamType != 'None' && beamType != 'Glow',
      );
    }

    try {
      return visit(root, const {}, 0);
    } on FormatException {
      return null;
    }
  }

  /// Emits local transforms and maps the authored DMX default to SX frame degrees.
  Json toJson({required double panRange, required double tiltRange}) {
    final axis = _axis;
    return {
      'name': _name,
      ..._transform.pose.toJson(),
      'scale': vizVectorJson(_transform.scale),
      'modelRef': ?_modelRef,
      if (_size case final size?) 'size': vizVectorJson(size),
      'primitive': ?_primitive,
      if (axis != null)
        'axis': {
          'channel': axis.channel,
          'direction': axis.channel == 'pan' ? [0, axis.sign, 0] : [axis.sign, 0, 0],
          if (axis.restFraction case final rest?) 'restDeg': rest * (axis.channel == 'pan' ? panRange : tiltRange) * .5,
        },
      if (_beam) 'beamDirection': [0, -1, 0],
      'children': [for (final child in _children) child.toJson(panRange: panRange, tiltRange: tiltRange)],
    };
  }

  static _Axis? _namedAxis(String name, Iterable<_Axis> bound) {
    final channel = switch (name.toLowerCase()) {
      'pan' || 'yoke' => 'pan',
      'tilt' || 'head' => 'tilt',
      _ => null,
    };
    if (channel == null || bound.any((axis) => axis.channel == channel)) return null;
    return (channel: channel, sign: channel == 'pan' ? 1 : -1, restFraction: null);
  }

  static double? _centeredDmx(String? text) {
    final parts = text?.split('/');
    if (parts == null || parts.length != 2) return null;
    final code = int.tryParse(parts[0]);
    final bytes = int.tryParse(parts[1].replaceFirst(RegExp(r's$'), ''));
    if (code == null || bytes == null || bytes < 1 || bytes > 4) return null;
    final center = 1 << (bytes * 8 - 1);
    if (code < 0 || code >= 2 * center) return null;
    return (code - center) / (code < center ? center : center - 1);
  }

  static VizVec? _sizeOf(XmlElement? model) {
    final length = double.tryParse(model?.getAttribute('Length') ?? '');
    final width = double.tryParse(model?.getAttribute('Width') ?? '');
    final height = double.tryParse(model?.getAttribute('Height') ?? '');
    if (length == null || width == null || height == null || [length, width, height].any((v) => !v.isFinite || v <= 0 || v > 20)) return null;
    return (x: length, y: height, z: width);
  }

  static ({VizPose pose, VizVec scale}) _transformOf(String? text) {
    if (text == null || text.trim().isEmpty) return VizMvrMatrix.identity.decompose();
    final rows = RegExp(r'\{([^{}]+)\}').allMatches(text).map((m) => m[1]!.split(',').map(double.tryParse).toList()).toList();
    if (rows.length != 4 || rows.any((row) => row.length != 4 || row.any((n) => n == null || !n.isFinite))) {
      throw const FormatException('The GDTF position matrix is invalid.');
    }
    final last = rows.last;
    if (last[0] != 0 || last[1] != 0 || last[2] != 0 || last[3] != 1) throw const FormatException('The GDTF position matrix is not affine.');
    // GDTF rows contain a metre translation in column 4. Conjugate the
    // rotation by the basis change (x, y, z) -> (x, z, -y).
    VizVec sx(int column, {bool negate = false}) {
      final sign = negate ? -1 : 1;
      return (x: sign * rows[0][column]!, y: sign * rows[2][column]!, z: -sign * rows[1][column]!);
    }

    return VizMvrMatrix(sx(0), sx(2), sx(1, negate: true), sx(3)).decompose();
  }
}
