import 'dart:math' as math;

import 'package:sx_api/sx_api.dart';

/// Converts the MVR millimetre convention to SX's metre coordinates.
class VizMvrMatrix {
  const VizMvrMatrix(this.x, this.y, this.z, this.origin);

  static const identity = VizMvrMatrix((x: 1, y: 0, z: 0), (x: 0, y: 1, z: 0), (x: 0, y: 0, z: 1), (x: 0, y: 0, z: 0));
  final VizVec x, y, z, origin;

  factory VizMvrMatrix.read(String? text) {
    if (text == null || text.trim().isEmpty) return identity;
    final axes = RegExp(r'\{([^{}]+)\}').allMatches(text).map((m) => m[1]!.split(',').map(double.tryParse).toList()).toList();
    if (axes.length != 4 || axes.any((a) => a.length != 3 || a.any((n) => n == null || !n.isFinite || n.abs() > 1e9))) {
      throw const FormatException('The MVR position matrix is invalid.');
    }
    VizVec sx(int i) => (x: axes[i][0]!, y: axes[i][2]!, z: -axes[i][1]!);
    return VizMvrMatrix(sx(0), sx(2), _times(sx(1), -1), _times(sx(3), .001));
  }

  /// Encodes the orthonormal axes of the pose with separate scale per axis.
  factory VizMvrMatrix.pose(VizPose pose, {VizVec scale = (x: 1, y: 1, z: 1)}) {
    final base = VizPose(vizIdentity.position, pose.rotation);
    return VizMvrMatrix(
      base.compose(VizPose((x: scale.x, y: 0, z: 0), vizIdentity.rotation)).position,
      base.compose(VizPose((x: 0, y: scale.y, z: 0), vizIdentity.rotation)).position,
      base.compose(VizPose((x: 0, y: 0, z: scale.z), vizIdentity.rotation)).position,
      pose.position,
    );
  }

  VizMvrMatrix compose(VizMvrMatrix child) => VizMvrMatrix(_axis(child.x), _axis(child.y), _axis(child.z), _plus(origin, _axis(child.origin)));

  VizVec _axis(VizVec axis) => _plus(_plus(_times(x, axis.x), _times(y, axis.y)), _times(z, axis.z));

  /// Decomposes a normal MVR rigid transform with positive axis scales.
  ({VizPose pose, VizVec scale}) decompose() {
    final scale = (x: _length(x), y: _length(y), z: _length(z));
    if ([scale.x, scale.y, scale.z].any((v) => v < 1e-9 || !v.isFinite)) throw const FormatException('The MVR object scale is invalid.');
    final u = _times(x, 1 / scale.x), v = _times(y, 1 / scale.y), w = _times(z, 1 / scale.z);
    final determinant = u.x * (v.y * w.z - v.z * w.y) - v.x * (u.y * w.z - u.z * w.y) + w.x * (u.y * v.z - u.z * v.y);
    if ((determinant - 1).abs() > .001) throw const FormatException('A mirrored or skewed MVR transform cannot be placed.');
    final trace = u.x + v.y + w.z;
    final List<double> quaternion;
    if (trace > 0) {
      final s = 2 * math.sqrt(trace + 1);
      quaternion = [(v.z - w.y) / s, (w.x - u.z) / s, (u.y - v.x) / s, s / 4];
    } else if (u.x > v.y && u.x > w.z) {
      final s = 2 * math.sqrt(1 + u.x - v.y - w.z);
      quaternion = [s / 4, (v.x + u.y) / s, (w.x + u.z) / s, (v.z - w.y) / s];
    } else if (v.y > w.z) {
      final s = 2 * math.sqrt(1 + v.y - u.x - w.z);
      quaternion = [(v.x + u.y) / s, s / 4, (w.y + v.z) / s, (w.x - u.z) / s];
    } else {
      final s = 2 * math.sqrt(1 + w.z - u.x - v.y);
      quaternion = [(w.x + u.z) / s, (w.y + v.z) / s, s / 4, (u.y - v.x) / s];
    }
    return (pose: VizPose.fromJson({'position': vizVectorJson(origin), 'rotation': quaternion}), scale: scale);
  }

  String toXml() {
    String mvr(VizVec v) => '{${v.x},${-v.z},${v.y}}';
    return '${mvr(x)}${mvr(_times(z, -1))}${mvr(y)}${mvr(_times(origin, 1000))}';
  }

  static double _length(VizVec v) => math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
  static VizVec _times(VizVec v, double factor) => (x: v.x * factor, y: v.y * factor, z: v.z * factor);
  static VizVec _plus(VizVec a, VizVec b) => (x: a.x + b.x, y: a.y + b.y, z: a.z + b.z);
}
