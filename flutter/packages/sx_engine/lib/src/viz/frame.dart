import 'dart:typed_data';

/// Wire version of SX visualiser scenes, handshakes and full snapshots.
const vizProtocolVersion = 1;

/// The maximum number of fixture slots in one v1 scene.
const vizMaxFixtures = 8192;

/// The maximum number of RGB cells encoded per fixture in one v1 pixel tail.
const vizMaxPixelsPerFixture = 256;

/// The reserved wheel slot for unfiltered light.
const vizNoWheel = 65535;

/// Optional header flags for one v1 frame (u16 at byte offset 6).
abstract final class VizHeaderFlags {
  /// When set, a compact per-cell RGB pixel tail follows the 64-byte records.
  static const pixels = 1;
}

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
    this.pixels = const [],
  });

  final int flags, wheel1, wheel2, anchorMs;
  final double panDeg, tiltDeg, dimmer, beamDeg, rateHz, duty;
  final List<double> mix;
  final VizShutter shutter;
  final int prismFacets, prismSpinRpm;
  final bool prismLinear;
  final double prismSpreadDeg;

  /// Optional per-cell RGB bytes `[r0, g0, b0, r1, g1, b1, ...]` (`0..255`) for
  /// multi-cell fixtures. Empty for single-cell fixtures so v1 frames stay
  /// byte-for-byte identical to the original fixed-stride layout.
  final List<int> pixels;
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

  final pixelEntries = <(int slotIndex, int cellCount, List<int> rgb)>[];
  var tailBytes = 0;
  for (final (i, state) in states.indexed) {
    final cellCount = (state.pixels.length ~/ 3).clamp(0, vizMaxPixelsPerFixture);
    if (cellCount >= 2) {
      pixelEntries.add((i, cellCount, state.pixels));
      tailBytes += 4 + cellCount * 3;
    }
  }
  final hasPixels = pixelEntries.isNotEmpty;
  final totalBytes = header + states.length * stride + (hasPixels ? 2 + tailBytes : 0);

  final data = ByteData(totalBytes)
    ..setUint32(0, 0x5a565853, endian)
    ..setUint16(4, vizProtocolVersion, endian)
    ..setUint16(6, hasPixels ? VizHeaderFlags.pixels : 0, endian)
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
  if (hasPixels) {
    var cursor = header + states.length * stride;
    data.setUint16(cursor, pixelEntries.length, endian);
    cursor += 2;
    for (final (slotIndex, cellCount, rgb) in pixelEntries) {
      data
        ..setUint16(cursor, slotIndex, endian)
        ..setUint16(cursor + 2, cellCount, endian);
      cursor += 4;
      for (var c = 0; c < cellCount * 3; c++) {
        data.setUint8(cursor++, rgb[c].clamp(0, 255));
      }
    }
  }
  return data.buffer.asUint8List();
}
