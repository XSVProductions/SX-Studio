import 'dart:convert';
import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';

/// Generates a portable glTF fallback from known prop dimensions.
Uint8List mvrBox(VizVec size, {String? color}) {
  final x = size.x / 2, z = size.z / 2, y = size.y;
  return _gltf(
    [(-x, 0.0, -z), (x, 0.0, -z), (x, y, -z), (-x, y, -z), (-x, 0.0, z), (x, 0.0, z), (x, y, z), (-x, y, z)],
    [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 4, 7, 0, 7, 3, 1, 2, 6, 1, 6, 5, 0, 1, 5, 0, 5, 4, 3, 7, 6, 3, 6, 2],
    color,
  );
}

/// Converts ordinary OBJ polygon geometry to glTF for standards-based MVR export.
Uint8List mvrObj(Uint8List bytes, {String? color}) {
  final positions = <(double, double, double)>[], indices = <int>[];
  for (final raw in const LineSplitter().convert(utf8.decode(bytes))) {
    final words = raw.split('#').first.trim().split(RegExp(r'\s+'));
    if (words.first == 'v' && words.length >= 4) {
      final values = words.skip(1).take(3).map(double.tryParse).toList();
      if (values.any((n) => n == null || !n.isFinite)) throw const FormatException('The OBJ has an invalid vertex.');
      positions.add((values[0]!, values[1]!, values[2]!));
    } else if (words.first == 'f' && words.length >= 4) {
      final face = <int>[];
      for (final word in words.skip(1)) {
        final n = int.tryParse(word.split('/').first);
        if (n == null || n == 0) throw const FormatException('The OBJ has an invalid face.');
        face.add(n > 0 ? n - 1 : positions.length + n);
      }
      for (var i = 1; i < face.length - 1; i++) {
        indices.addAll([face.first, face[i], face[i + 1]]);
      }
    }
  }
  if (positions.isEmpty || indices.isEmpty || indices.any((n) => n < 0 || n >= positions.length)) {
    throw const FormatException('The OBJ has no usable polygon mesh.');
  }
  return _gltf(positions, indices, color);
}

Uint8List _gltf(List<(double, double, double)> positions, List<int> indices, String? color) {
  final vertexBytes = positions.length * 12;
  final bytes = ByteData(vertexBytes + indices.length * 4);
  final min = [double.infinity, double.infinity, double.infinity], max = [double.negativeInfinity, double.negativeInfinity, double.negativeInfinity];
  for (final (i, (x, y, z)) in positions.indexed) {
    for (final (axis, value) in [x, y, z].indexed) {
      bytes.setFloat32(i * 12 + axis * 4, value, Endian.little);
      min[axis] = math.min(min[axis], value);
      max[axis] = math.max(max[axis], value);
    }
  }
  for (final (i, index) in indices.indexed) {
    bytes.setUint32(vertexBytes + i * 4, index, Endian.little);
  }
  final rgb = color != null && vizObjectColor.hasMatch(color) ? int.parse(color.substring(1), radix: 16) : 0xc0c0c0;
  return utf8.encode(
    jsonEncode({
      'asset': {'version': '2.0', 'generator': 'SX Studio'},
      'scene': 0,
      'scenes': [
        {
          'nodes': [0],
        },
      ],
      'nodes': [
        {'mesh': 0},
      ],
      'meshes': [
        {
          'primitives': [
            {
              'attributes': {'POSITION': 0},
              'indices': 1,
              'material': 0,
            },
          ],
        },
      ],
      'materials': [
        {
          'pbrMetallicRoughness': {
            'baseColorFactor': [
              for (final shift in [16, 8, 0]) ((rgb >> shift) & 255) / 255,
              1,
            ],
            'metallicFactor': 0,
          },
        },
      ],
      'buffers': [
        {'byteLength': bytes.lengthInBytes, 'uri': 'data:application/octet-stream;base64,${base64Encode(bytes.buffer.asUint8List())}'},
      ],
      'bufferViews': [
        {'buffer': 0, 'byteLength': vertexBytes, 'target': 34962},
        {'buffer': 0, 'byteOffset': vertexBytes, 'byteLength': indices.length * 4, 'target': 34963},
      ],
      'accessors': [
        {'bufferView': 0, 'componentType': 5126, 'count': positions.length, 'type': 'VEC3', 'min': min, 'max': max},
        {'bufferView': 1, 'componentType': 5125, 'count': indices.length, 'type': 'SCALAR'},
      ],
    }),
  );
}
