/**
 * Shared protocol types, coordinate conventions, venue/fixture schemas,
 * and binary stream frame codec for the SX Studio 3D Visualiser renderer.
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
export type VizMode = 'live' | 'setup';
export type SetupToolKind = 'select' | 'move' | 'rotate';
export type LabelMode = 'off' | 'name' | 'id' | 'address' | 'selected';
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
  labelMode?: LabelMode;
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

export interface ModeSetMessage {
  type: 'mode.set';
  mode: VizMode;
}

export interface ToolSetMessage {
  type: 'tool.set';
  tool: SetupToolKind;
}

export interface SceneLoadMessage {
  type: 'scene.load';
  scene: VenueSceneSpec;
  revision?: number;
  patchRevision?: number;
}

export interface FixturePosePatch {
  fixtureId: string;
  member: number;
  position?: [number, number, number];
  rotation?: [number, number, number, number];
  mount?: MountKind;
  parentId?: string | null;
  distanceAlongM?: number;
  hiddenByRig?: boolean;
  throwsLight?: boolean;
  locked?: boolean;
}

export interface ScenePatchMessage {
  type: 'scene.patch';
  revision?: number;
  room?: Partial<RoomSpec>;
  fixtures?: FixturePosePatch[];
}

export interface PreviewGhostItem {
  label?: string;
  position: [number, number, number];
  rotation: [number, number, number, number];
  mount: MountKind;
}

export interface PreviewGhostMessage {
  type: 'preview.ghost';
  items: PreviewGhostItem[];
}

export interface StreamConnectMessage {
  type: 'stream.connect';
  url: string;
  ticket: string;
}

export interface StreamDisconnectMessage {
  type: 'stream.disconnect';
}

export type InboundMessage =
  | ActiveSetMessage
  | ViewOptionsMessage
  | CameraPresetMessage
  | SelectSetMessage
  | ModeSetMessage
  | ToolSetMessage
  | SceneLoadMessage
  | ScenePatchMessage
  | PreviewGhostMessage
  | StreamConnectMessage
  | StreamDisconnectMessage;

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

export interface GizmoTransformPayload {
  fixtureId: string;
  member: number;
  position: [number, number, number];
  rotation: [number, number, number, number];
  mount: MountKind;
  parentId: string | null;
  distanceAlongM: number | null;
}

export interface GizmoDragMessage extends GizmoTransformPayload {
  type: 'gizmo.drag';
}

export interface GizmoCommitMessage extends GizmoTransformPayload {
  type: 'gizmo.commit';
}

export interface StreamStatusMessage {
  type: 'stream.status';
  state: 'disconnected' | 'connecting' | 'connected' | 'reconnecting';
  source?: string;
  lastFrameAgeMs?: number;
}

export interface StreamMismatchMessage {
  type: 'stream.mismatch';
  expectedPatchRevision: number;
  receivedPatchRevision: number;
  generation: number;
}

export type OutboundMessage =
  | ReadyMessage
  | PerfMessage
  | PickFixtureMessage
  | ContextLostMessage
  | ErrorMessage
  | GizmoDragMessage
  | GizmoCommitMessage
  | StreamStatusMessage
  | StreamMismatchMessage;

// Venue & fixture model structures
export interface RoomSpec {
  width: number;  // X extent in metres
  length: number; // Z extent in metres
  height: number; // Y ceiling height in metres
  danceFloorWidth: number;
  danceFloorLength: number;
  danceFloorOffsetX?: number;
  danceFloorOffsetZ?: number;
}

export interface TrussSpec {
  id: string;
  name: string;
  position: [number, number, number]; // centre in metres
  length: number;                     // span along X, Z, or vertical Y
  orientation: 'x' | 'z' | 'vertical';
  size: number;                       // square truss cross-section in metres
}

export interface StructurePropSpec {
  id: string;
  name: string;
  kind: 'dj_booth' | 'table_round' | 'table_rect' | 'stage' | 'speaker';
  position: [number, number, number];
  rotationY?: number;
  width: number;
  height: number;
  depth: number;
}

export interface FocusPointSpec {
  id: string;
  name: string;
  position: [number, number, number];
}

export interface FixturePhysicalSpec {
  widthM?: number;
  depthM?: number;
  heightM?: number;
  lensRadiusM?: number;
  source?: 'gdtf' | 'ofl' | 'profile_fallback';
}

export interface FixtureSpec {
  fixtureId: string;
  member: number;
  name: string;
  dmxAddress?: number;
  universe?: number;
  category: FixtureCategory;
  position: [number, number, number];
  rotation: [number, number, number, number]; // quaternion [x, y, z, w]
  mount: MountKind;
  parentId?: string | null;
  distanceAlongM?: number;
  panRangeDeg: number;
  tiltRangeDeg: number;
  minBeamDeg: number;
  maxBeamDeg: number;
  maxFlux: number;
  rangeM: number;
  castsShadow: boolean;
  throwsLight: boolean;
  hiddenByRig?: boolean;
  locked?: boolean;
  pixelCount?: number;
  physical?: FixturePhysicalSpec;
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
  prismSpread: number;  // angular spread radians
  prismAngle: number;   // radians
  prismRpm: number;     // continuous prism spin speed
  zoomRad: number;      // full beam cone angle in radians
  focus: number;        // 0 = sharp, 1 = soft/defocused
  frost: number;        // 0..1 frost diffusion
  strobeHz: number;     // 0 = steady, >0 = flashes per second
  strobeOn: boolean;    // evaluated shutter state
  pixels?: Array<[number, number, number]>; // linear RGB per cell
}

export interface VenueSceneSpec {
  venueId?: string;
  name?: string;
  revision?: number;
  patchRevision?: number;
  room: RoomSpec;
  trusses: TrussSpec[];
  props?: StructurePropSpec[];
  focusPoints?: FocusPointSpec[];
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
 * Binary frame schema (32 byte header + 64 bytes per fixture, little-endian).
 *
 * Header (32 bytes):
 *   0..3   u32 magic ('SXVZ' = 0x5a565853)
 *   4..5   u16 version (1)
 *   6..7   u16 flags
 *   8..11  u32 seq
 *   12..19 f64 clockMs
 *   20..21 u16 fixtureCount
 *   22..23 u16 reserved
 *   24..27 u32 generation
 *   28..31 u32 patchRevision
 *
 * Per-fixture record (64 bytes):
 *   0..1   u16 slotIndex (index into scene.fixtures)
 *   2..3   u16 flags (bit 0 = strobeOn, bit 1 = valid/active)
 *   4..7   f32 panRad
 *   8..11  f32 tiltRad
 *   12..15 f32 dimmer
 *   16..19 f32 colorA.r
 *   20..23 f32 colorA.g
 *   24..27 f32 colorA.b
 *   28..31 f32 colorB.r
 *   32..35 f32 colorB.g
 *   36..39 f32 colorB.b
 *   40..43 f32 splitMix
 *   44..45 u16 goboSlot
 *   46..47 u16 prismFacets
 *   48..51 f32 goboRpm
 *   52..55 f32 prismRpm
 *   56..59 f32 zoomRad
 *   60..61 u16 focusFrost (low byte focus 0..255, high byte frost 0..255)
 *   62..63 u16 strobeHzQ8 (strobe Hz * 16, 0..4095.9)
 */
export const BINARY_FRAME_MAGIC = 0x5a565853;
export const BINARY_PROTOCOL_VERSION = 1;
export const BINARY_HEADER_BYTES = 32;
export const BINARY_FIXTURE_BYTES = 64;

export interface ParsedBinaryFrameHeader {
  version: number;
  flags: number;
  seq: number;
  clockMs: number;
  fixtureCount: number;
  generation: number;
  patchRevision: number;
}

export interface DecodedFixtureFrameRecord {
  slotIndex: number;
  state: FixtureDynamicState;
}

export interface DecodedBinaryFrame {
  header: ParsedBinaryFrameHeader;
  records: DecodedFixtureFrameRecord[];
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
  const flags = view.getUint16(6, true);
  const seq = view.getUint32(8, true);
  const clockMs = view.getFloat64(12, true);
  const fixtureCount = view.getUint16(20, true);
  const generation = view.getUint32(24, true);
  const patchRevision = view.getUint32(28, true);
  if (
    buffer.byteLength <
    BINARY_HEADER_BYTES + fixtureCount * BINARY_FIXTURE_BYTES
  ) {
    return null;
  }
  return {
    version,
    flags,
    seq,
    clockMs,
    fixtureCount,
    generation,
    patchRevision,
  };
}

export function decodeBinaryFrame(
  buffer: ArrayBuffer
): DecodedBinaryFrame | null {
  const header = parseBinaryFrameHeader(buffer);
  if (!header) return null;

  const view = new DataView(buffer);
  const records: DecodedFixtureFrameRecord[] = [];

  for (let i = 0; i < header.fixtureCount; i++) {
    const off = BINARY_HEADER_BYTES + i * BINARY_FIXTURE_BYTES;
    const slotIndex = view.getUint16(off + 0, true);
    const recFlags = view.getUint16(off + 2, true);
    const panRad = view.getFloat32(off + 4, true);
    const tiltRad = view.getFloat32(off + 8, true);
    const dimmer = Math.max(0, Math.min(1, view.getFloat32(off + 12, true)));
    const rA = Math.max(0, view.getFloat32(off + 16, true));
    const gA = Math.max(0, view.getFloat32(off + 20, true));
    const bA = Math.max(0, view.getFloat32(off + 24, true));
    const rB = Math.max(0, view.getFloat32(off + 28, true));
    const gB = Math.max(0, view.getFloat32(off + 32, true));
    const bB = Math.max(0, view.getFloat32(off + 36, true));
    const splitMix = Math.max(0, Math.min(1, view.getFloat32(off + 40, true)));
    const goboSlot = view.getUint16(off + 44, true);
    const prismFacets = Math.max(1, view.getUint16(off + 46, true));
    const goboRpm = view.getFloat32(off + 48, true);
    const prismRpm = view.getFloat32(off + 52, true);
    const zoomRad = Math.max(0.03, Math.min(2.4, view.getFloat32(off + 56, true)));
    const focusFrost = view.getUint16(off + 60, true);
    const focus = (focusFrost & 0xff) / 255;
    const frost = ((focusFrost >> 8) & 0xff) / 255;
    const strobeHz = view.getUint16(off + 62, true) / 16;

    records.push({
      slotIndex,
      state: {
        panRad,
        tiltRad,
        dimmer,
        colorA: [rA, gA, bA],
        colorB: [rB, gB, bB],
        splitMix,
        goboSlot,
        goboAngle: 0,
        goboRpm,
        prismFacets,
        prismSpread: prismFacets > 1 ? (10 * Math.PI) / 180 : 0,
        prismAngle: 0,
        prismRpm,
        zoomRad,
        focus,
        frost,
        strobeHz,
        strobeOn: (recFlags & 1) !== 0,
      },
    });
  }

  return { header, records };
}

export function encodeBinaryFrame(
  header: Omit<ParsedBinaryFrameHeader, 'fixtureCount'>,
  records: DecodedFixtureFrameRecord[]
): ArrayBuffer {
  const buf = new ArrayBuffer(
    BINARY_HEADER_BYTES + records.length * BINARY_FIXTURE_BYTES
  );
  const view = new DataView(buf);
  view.setUint32(0, BINARY_FRAME_MAGIC, true);
  view.setUint16(4, header.version, true);
  view.setUint16(6, header.flags, true);
  view.setUint32(8, header.seq, true);
  view.setFloat64(12, header.clockMs, true);
  view.setUint16(20, records.length, true);
  view.setUint16(22, 0, true);
  view.setUint32(24, header.generation, true);
  view.setUint32(28, header.patchRevision, true);

  for (let i = 0; i < records.length; i++) {
    const rec = records[i];
    const st = rec.state;
    const off = BINARY_HEADER_BYTES + i * BINARY_FIXTURE_BYTES;
    view.setUint16(off + 0, rec.slotIndex, true);
    view.setUint16(off + 2, (st.strobeOn ? 1 : 0) | 2, true);
    view.setFloat32(off + 4, st.panRad, true);
    view.setFloat32(off + 8, st.tiltRad, true);
    view.setFloat32(off + 12, st.dimmer, true);
    view.setFloat32(off + 16, st.colorA[0], true);
    view.setFloat32(off + 20, st.colorA[1], true);
    view.setFloat32(off + 24, st.colorA[2], true);
    view.setFloat32(off + 28, st.colorB[0], true);
    view.setFloat32(off + 32, st.colorB[1], true);
    view.setFloat32(off + 36, st.colorB[2], true);
    view.setFloat32(off + 40, st.splitMix, true);
    view.setUint16(off + 44, st.goboSlot, true);
    view.setUint16(off + 46, st.prismFacets, true);
    view.setFloat32(off + 48, st.goboRpm, true);
    view.setFloat32(off + 52, st.prismRpm, true);
    view.setFloat32(off + 56, st.zoomRad, true);
    const focusByte = Math.round(Math.max(0, Math.min(1, st.focus)) * 255);
    const frostByte = Math.round(Math.max(0, Math.min(1, st.frost)) * 255);
    view.setUint16(off + 60, (frostByte << 8) | focusByte, true);
    view.setUint16(
      off + 62,
      Math.min(65535, Math.round(Math.max(0, st.strobeHz) * 16)),
      true
    );
  }
  return buf;
}
