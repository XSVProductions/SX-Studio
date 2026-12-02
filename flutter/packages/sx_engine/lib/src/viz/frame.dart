import 'dart:typed_data';

/// Wire version of SX visualiser scenes, handshakes and full snapshots.
const vizProtocolVersion = 1;

/// The maximum number of fixture slots in one v1 scene.
const vizMaxFixtures = 8192;

/// The reserved wheel slot for unfiltered light.
const vizNoWheel = 65535;

/// Per-fixture flag bits for one v1 frame.
abstract final class VizFlags {
  static const valid = 1, approximate = 2, hidden = 4, shutter = 8, dimmer = 16;
}

/// Gating of a fixture's beam, independent of its dimmer channels.
enum VizShutter { open, closed, strobe, pulse, random }

/// A fixture's interpreted state in the order described in PROTOCOL.md.
class FixtureState {
  const FixtureState({
    required this.flags,
    this.panDeg = 0,
    this.tiltDeg = 0,
    this.dimmer = 0,
    this.mix = const [0, 0, 0, 0, 0, 0],
    this.beamDeg = 20,
    this.wheel1 = vizNoWheel,
    this.wheel2 = vizNoWheel,
    this.shutter = VizShutter.open,
    this.rateHz = 0,
    this.duty = 1,
    this.anchorMs = 0,
    this.prismFacets = 0,
    this.prismLinear = false,
    this.prismSpreadDeg = 0,
    this.prismSpinRpm = 0,
  });

  final int flags, wheel1, wheel2, anchorMs;
  final double panDeg, tiltDeg, dimmer, beamDeg, rateHz, duty;
  final List<double> mix;
  final VizShutter shutter;
  final int prismFacets, prismSpinRpm;
  final bool prismLinear;
  final double prismSpreadDeg;
}

/// Encodes a full v1 frame in the scene's slot order.
Uint8List encodeVizFrame({
  required int sequence,
  required double clockMs,
  required int generation,
  required int patchRevision,
  required List<FixtureState> states,
}) {
  if (states.length > vizMaxFixtures) throw ArgumentError.value(states.length, 'states', 'too many fixtures');
  const header = 32, stride = 64, endian = Endian.little;
  final data = ByteData(header + states.length * stride)
    ..setUint32(0, 0x5a565853, endian)
    ..setUint16(4, vizProtocolVersion, endian)
    ..setUint32(8, sequence, endian)
    ..setFloat64(12, clockMs, endian)
    ..setUint16(20, states.length, endian)
    ..setUint32(22, generation, endian)
    ..setUint32(26, patchRevision, endian)
    ..setUint16(30, stride, endian);
  for (final (i, state) in states.indexed) {
    final at = header + i * stride;
    data
      ..setUint32(at, state.flags, endian)
      ..setFloat32(at + 4, state.panDeg, endian)
      ..setFloat32(at + 8, state.tiltDeg, endian)
      ..setFloat32(at + 12, state.dimmer, endian)
      ..setFloat32(at + 40, state.beamDeg, endian)
      ..setUint16(at + 44, state.wheel1, endian)
      ..setUint16(at + 46, state.wheel2, endian)
      ..setUint8(at + 48, state.shutter.index)
      ..setFloat32(at + 52, state.rateHz, endian)
      ..setFloat32(at + 56, state.duty, endian)
      ..setUint32(at + 60, state.anchorMs, endian);
    if (state.prismFacets >= 2) {
      final spread = state.prismSpreadDeg;
      data
        ..setUint8(at + 49, state.prismFacets.clamp(2, 8) | (state.prismLinear ? 0x80 : 0))
        ..setUint8(at + 50, spread.isFinite && spread > 0 ? (spread.clamp(0, 63.75) * 4).round().clamp(1, 255) : 0)
        ..setInt8(at + 51, state.prismSpinRpm.clamp(-127, 127));
    }
    for (var channel = 0; channel < 6; channel++) {
      data.setFloat32(at + 16 + channel * 4, state.mix[channel], endian);
    }
  }
  return data.buffer.asUint8List();
}
