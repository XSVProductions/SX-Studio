/**
 * Shared protocol types, coordinate conventions, and binary frame schema
 * for the SX Studio 3D Visualiser renderer.
 *
 * Coordinates: metres, +Y up, +Z towards the front (DJ/stage),
 * origin (0, 0, 0) at the dance floor centre on the floor.
 * Rotations are stored as quaternions [x, y, z, w].
 */

export type QualityTier = 'lite' | 'balanced' | 'ultra';
export type RequestedTier = QualityTier | 'auto';
export type HostMode = 'webview' | 'iframe' | 'window' | 'standalone';
export type CameraPresetName = 'home' | 'top' | 'front' | 'side' | 'fit';
export type MountKind = 'hung' | 'upright' | 'floor' | 'side';
export type FixtureCategory =
  | 'moving_head'
  | 'wash'
  | 'uplight'
  | 'strobe'
  | 'pixel_bar';

export interface FixtureKey {
  fixtureId: string;
  member: number;
}

export function fixtureKeyString(key: FixtureKey): string {
  return `${key.fixtureId}:${key.member}`;
}

export function fixtureKeysEqual(a: FixtureKey, b: FixtureKey): boolean {
  return a.fixtureId === b.fixtureId && a.member === b.member;
}

// Inbound messages (Flutter / host -> page)
export interface ActiveSetMessage {
  type: 'active.set';
  active: boolean;
}

export interface ViewOptionsPayload {
  tier?: RequestedTier;
  fpsCap?: number;
  haze?: number;
  ambient?: number;
  exposure?: number;
  labels?: boolean;
  lineMode?: boolean;
}

export interface ViewOptionsMessage extends ViewOptionsPayload {
  type: 'view.options';
}

export interface CameraPresetMessage {
  type: 'camera.preset';
  name: CameraPresetName;
}

export interface SelectSetMessage {
  type: 'select.set';
  ids: FixtureKey[];
}

export type InboundMessage =
  | ActiveSetMessage
  | ViewOptionsMessage
  | CameraPresetMessage
  | SelectSetMessage;

// Outbound messages (page -> Flutter / host)
export interface ReadyMessage {
  type: 'ready';
  webgl2: boolean;
  renderer: string;
  maxTextureUnits: number;
  tier: QualityTier;
}

export interface PerfMessage {
  type: 'perf';
  fps: number;
  frameMsP50: number;
  frameMsP95: number;
  tier: QualityTier;
  drawCalls: number;
}

export interface PickFixtureMessage {
  type: 'pick.fixture';
  fixtureId: string;
  member: number;
  additive: boolean;
}

export interface ContextLostMessage {
  type: 'contextLost';
}

export interface ErrorMessage {
  type: 'error';
  message: string;
}

export type OutboundMessage =
  | ReadyMessage
  | PerfMessage
  | PickFixtureMessage
  | ContextLostMessage
  | ErrorMessage;

// Scene & fixture model structures (used by mock in P0 and engine stream in P1)
export interface RoomSpec {
  width: number;  // X extent in metres
  length: number; // Z extent in metres
  height: number; // Y ceiling height in metres
  danceFloorWidth: number;
  danceFloorLength: number;
}

export interface TrussSpec {
  id: string;
  name: string;
  position: [number, number, number]; // centre in metres
  length: number;                     // span along X (horizontal) or Y (vertical)
  orientation: 'x' | 'z' | 'vertical';
  size: number;                       // square truss cross-section in metres (e.g. 0.29)
}

export interface FixtureSpec {
  fixtureId: string;
  member: number;
  name: string;
  category: FixtureCategory;
  position: [number, number, number];
  rotation: [number, number, number, number]; // quaternion [x, y, z, w]
  mount: MountKind;
  panRangeDeg: number;
  tiltRangeDeg: number;
  minBeamDeg: number;
  maxBeamDeg: number;
  maxFlux: number;
  rangeM: number;
  castsShadow: boolean;
  throwsLight: boolean;
  pixelCount?: number; // for multi-cell pixel bars
}

export interface FixtureDynamicState {
  panRad: number;
  tiltRad: number;
  dimmer: number;       // 0..1
  colorA: [number, number, number]; // linear RGB 0..1
  colorB: [number, number, number]; // linear RGB 0..1 for split colour wheel
  splitMix: number;     // 0 = pure colorA, 0.5 = 50/50 split wheel
  goboSlot: number;     // 0 = open, 1..N = atlas index
  goboAngle: number;    // radians
  goboRpm: number;      // continuous spin speed
  prismFacets: number;  // 1 = none, 3/5/8 = facet count
  prismSpread: number;  // angular spread factor 0..1
  prismAngle: number;   // radians
  prismRpm: number;     // continuous prism spin speed
  zoomRad: number;      // full beam cone angle in radians
  focus: number;        // 0 = sharp, 1 = soft/defocused
  frost: number;        // 0..1 frost diffusion
  strobeHz: number;     // 0 = steady, >0 = flashes per second
  strobeOn: boolean;    // evaluated shutter state
  pixels?: Array<[number, number, number]>; // linear RGB per cell for pixel bars
}

export interface VenueSceneSpec {
  room: RoomSpec;
  trusses: TrussSpec[];
  fixtures: FixtureSpec[];
}

export function createDefaultFixtureState(): FixtureDynamicState {
  return {
    panRad: 0,
    tiltRad: 0,
    dimmer: 0,
    colorA: [1, 1, 1],
    colorB: [1, 1, 1],
    splitMix: 0,
    goboSlot: 0,
    goboAngle: 0,
    goboRpm: 0,
    prismFacets: 1,
    prismSpread: 0,
    prismAngle: 0,
    prismRpm: 0,
    zoomRad: (16 * Math.PI) / 180,
    focus: 0,
    frost: 0,
    strobeHz: 0,
    strobeOn: true,
  };
}

/**
 * Binary frame schema skeleton for P1 /api/viz/stream.
 * Header: 32 bytes (magic 'SXVZ', version u16, flags u16, seq u32,
 *   clockMs f64, fixtureCount u16, generation u32, patchRev u32, reserved u16)
 * Record: 64 bytes per fixture.
 */
export const BINARY_FRAME_MAGIC = 0x5a565853; // 'SXVZ' little-endian
export const BINARY_HEADER_BYTES = 32;
export const BINARY_FIXTURE_BYTES = 64;

export interface ParsedBinaryFrameHeader {
  version: number;
  seq: number;
  clockMs: number;
  fixtureCount: number;
  generation: number;
  patchRevision: number;
}

export function parseBinaryFrameHeader(
  buffer: ArrayBuffer
): ParsedBinaryFrameHeader | null {
  if (buffer.byteLength < BINARY_HEADER_BYTES) {
    return null;
  }
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  if (magic !== BINARY_FRAME_MAGIC) {
    return null;
  }
  const version = view.getUint16(4, true);
  const seq = view.getUint32(8, true);
  const clockMs = view.getFloat64(12, true);
  const fixtureCount = view.getUint16(20, true);
  const generation = view.getUint32(22, true);
  const patchRevision = view.getUint32(26, true);
  if (
    buffer.byteLength <
    BINARY_HEADER_BYTES + fixtureCount * BINARY_FIXTURE_BYTES
  ) {
    return null;
  }
  return {
    version,
    seq,
    clockMs,
    fixtureCount,
    generation,
    patchRevision,
  };
}
