/**
 * Shared protocol v1 types, coordinate conventions, SceneEnvelope adapter,
 * and binary snapshot codec matching C:/Users/m4lse/sx-3d/PROTOCOL.md.
 *
 * Coordinates: metres, +Y up, +Z towards the front (DJ/stage),
 * origin (0, 0, 0) at the dance floor centre on the floor.
 * Rotations are normalized XYZW quaternions [x, y, z, w].
 */

export type QualityTier = 'lite' | 'balanced' | 'ultra';
export type RequestedTier = QualityTier | 'auto';
export type HazePreset = 'off' | 'light' | 'medium' | 'heavy';
export type CrowdDensityPreset = 'off' | 'light' | 'medium' | 'packed';

export const CROWD_DENSITY_VALUES: Record<CrowdDensityPreset, number> = {
  off: 0.0,
  light: 0.25,
  medium: 0.55,
  packed: 1.0,
};

export function crowdValueToPreset(value: number): CrowdDensityPreset {
  if (value <= 0.05) return 'off';
  if (value <= 0.38) return 'light';
  if (value <= 0.75) return 'medium';
  return 'packed';
}

export const HAZE_PRESET_VALUES: Record<HazePreset, number> = {
  off: 0.0,
  light: 0.22,
  medium: 0.56,
  heavy: 0.96,
};

export function hazeValueToPreset(value: number): HazePreset {
  if (value <= 0.02) return 'off';
  if (value <= 0.38) return 'light';
  if (value <= 0.76) return 'medium';
  return 'heavy';
}
export type HostMode = 'webview' | 'iframe' | 'window' | 'dock' | 'standalone';
export type ViewLayoutMode = 'single' | 'quad';
export type ViewPaneId = 'top' | 'front' | 'side' | 'perspective';
export type CameraPresetName = 'home' | 'top' | 'front' | 'side' | 'fit';
export type MountKind = 'hung' | 'upright' | 'floor' | 'side' | 'world';
export type VizMode = 'live' | 'setup';
export type SetupToolKind = 'select' | 'move' | 'rotate' | 'aim';
export type AimSurfaceKind =
  | 'floor'
  | 'wall'
  | 'stage'
  | 'structure'
  | 'prop'
  | 'ceiling';
export type LabelMode = 'off' | 'name' | 'id' | 'address' | 'selected';
export type FixtureCategory =
  | 'moving_head'
  | 'wash'
  | 'uplight'
  | 'strobe'
  | 'pixel_bar';
export type PixelShapeKind = 'bar' | 'tube' | 'ring' | 'grid';
export type ColorMixerKind = 'none' | 'rgb' | 'cmy';
export type OpticsSourceKind = 'verified' | 'ofl' | 'fallback';

export type Vec3 = [number, number, number];
export type Quaternion = [number, number, number, number];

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

// ---------------------------------------------------------------------------
// PROTOCOL.md v1 SceneEnvelope types (engine -> renderer)
// ---------------------------------------------------------------------------

export interface WheelAppearance {
  id: number;
  colorA: Vec3;
  colorB: Vec3;
  splitMix: number;
}

export interface ProtocolGdtfAxis {
  channel: 'pan' | 'tilt';
  direction: Vec3;
  restDeg?: number;
}

export interface ProtocolGdtfGeometryNode {
  name: string;
  position: Vec3;
  rotation: Quaternion;
  scale: Vec3;
  modelRef?: string | null;
  size?: Vec3 | null;
  primitive?: string | null;
  axis?: ProtocolGdtfAxis | null;
  beamDirection?: Vec3 | null;
  children?: ProtocolGdtfGeometryNode[];
}

export interface ProtocolGdtfInfo {
  name?: string;
  mode?: string;
  size?: Vec3;
  kilograms?: number;
  watts?: number;
  meshes?: Record<string, string>;
  geometry?: ProtocolGdtfGeometryNode | null;
}

export interface ProtocolFixtureModel {
  id: string;
  name: string;
  category: FixtureCategory;
  size: Vec3;
  panRangeDeg: number;
  tiltRangeDeg: number;
  minBeamDeg: number;
  maxBeamDeg: number;
  maxFlux: number;
  rangeM: number;
  castsShadow: boolean;
  throwsLight: boolean;
  pixelCount: number;
  pixelShape?: PixelShapeKind;
  pixelCols?: number;
  pixelRows?: number;
  mixer: ColorMixerKind;
  source: OpticsSourceKind;
  wheel1: WheelAppearance[];
  wheel2: WheelAppearance[];
  gdtf?: ProtocolGdtfInfo | null;
}

export interface ProtocolStructure {
  id: string;
  name: string;
  kind: 'truss' | 'totem' | 'pipe' | 'stage' | 'booth' | 'table' | 'other';
  position: Vec3;
  rotation: Quaternion;
  size: Vec3;
  tier?: string | null;
}

export interface ProtocolFixturePlacement {
  fixtureId: string;
  member: number;
  name: string;
  modelId: string;
  address: number;
  groups: string[];
  position: Vec3;
  rotation: Quaternion;
  placement: 'placed' | 'approximate' | 'needsReview';
  visible: boolean;
  tier?: string | null;
  pixelShape?: PixelShapeKind;
  pixelCols?: number;
  pixelRows?: number;
  pixelSerpentine?: boolean;
  pixelReverse?: boolean;
}

export interface ProtocolCameraSpec {
  id: string;
  name: string;
  position: Vec3;
  target: Vec3;
  projection: 'perspective' | 'orthographic';
  fovDeg: number;
  orthoScaleM: number;
}

export interface ProtocolVenueObject {
  id: string;
  name: string;
  modelRef?: string;
  model?: string;
  position: Vec3;
  rotation?: Quaternion;
  scale?: Vec3;
  color?: string | Vec3 | null;
  visible?: boolean;
  preserveModelOrigin?: boolean;
  tier?: string | null;
}

export interface PackageTierSpec {
  id: string;
  name: string;
}

export interface FloorPlanSpec {
  imageRef: string;
  url: string;
  name: string;
  imageWidth?: number;
  imageHeight?: number;
  widthM: number;
  lengthM: number;
  offsetX: number;
  offsetZ: number;
  rotationDeg: number;
  opacity: number;
  visible: boolean;
  showInPresentation: boolean;
}

const SAFE_FLOORPLAN_URL_RE = /^\/viz\/floorplans\/[a-f0-9]{32}\.(?:png|jpg|jpeg|webp)$/i;
const SAFE_FLOORPLAN_DATA_URL_RE = /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/i;

/**
 * Validates that a floor-plan texture URL is either an engine-served relative
 * `/viz/floorplans/<id>.<ext>` URL or a safe inline `data:image/...;base64,` URI.
 */
export function isSafeFloorPlanUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return false;
  return SAFE_FLOORPLAN_URL_RE.test(trimmed) || SAFE_FLOORPLAN_DATA_URL_RE.test(trimmed);
}

/**
 * Cumulative package tier visibility: an item tagged with `itemTierId`
 * (or untagged / lowest tier) is visible whenever `itemIndex <= activeIndex`.
 */
export function isVisibleInPackageTier(
  itemTierId: string | null | undefined,
  activeTierId: string | null | undefined,
  tiers: ReadonlyArray<PackageTierSpec>
): boolean {
  if (!activeTierId || tiers.length === 0) return true;
  const activeIdx = tiers.findIndex((t) => t.id === activeTierId);
  if (activeIdx < 0) return true;
  if (!itemTierId) return true;
  const itemIdx = tiers.findIndex((t) => t.id === itemTierId);
  if (itemIdx < 0) return true;
  return itemIdx <= activeIdx;
}

/**
 * Scales a floor plan's dimensions proportionally so two picked points
 * separated by `measuredM` metres match `realDistanceM` metres.
 */
export function scaleFloorPlanFromDistance(
  widthM: number,
  lengthM: number,
  measuredM: number,
  realDistanceM: number
): { widthM: number; lengthM: number } | null {
  if (
    !Number.isFinite(widthM) ||
    !Number.isFinite(lengthM) ||
    !Number.isFinite(measuredM) ||
    !Number.isFinite(realDistanceM) ||
    measuredM <= 1e-4 ||
    realDistanceM <= 1e-4
  ) {
    return null;
  }
  const factor = realDistanceM / measuredM;
  const nextW = Math.max(0.1, Math.min(500, widthM * factor));
  const nextL = Math.max(0.1, Math.min(500, lengthM * factor));
  return { widthM: nextW, lengthM: nextL };
}

export type LedScreenMode = 'pixels' | 'image' | 'video' | 'pattern';
export type LedScreenPattern = 'spectrum' | 'wave' | 'bars' | 'grid' | 'logo';

export interface LedScreenSpec {
  id: string;
  name: string;
  position: Vec3;
  rotation: Quaternion;
  width: number;
  height: number;
  cols?: number;
  rows?: number;
  cabinetCols?: number;
  cabinetRows?: number;
  mode?: LedScreenMode;
  pattern?: LedScreenPattern;
  mediaUrl?: string | null;
  pixels?: Vec3[];
  brightness?: number;
  lightRoom?: boolean;
  visible?: boolean;
  objectId?: string;
}

export interface ScreenSetMessage {
  type: 'screen.set';
  screens?: LedScreenSpec[];
  screenId?: string;
  mode?: LedScreenMode;
  pattern?: LedScreenPattern;
  mediaUrl?: string | null;
  pixels?: Vec3[];
  brightness?: number;
  lightRoom?: boolean;
}

export interface ProtocolSceneBody {
  venueId: string | null;
  rigId: string | null;
  name: string;
  room: {
    width: number;
    length: number;
    height: number;
    danceFloorWidth: number;
    danceFloorLength: number;
  };
  structures: ProtocolStructure[];
  objects?: ProtocolVenueObject[];
  floorPlan?: FloorPlanSpec | null;
  tiers?: PackageTierSpec[];
  crowdDensity?: CrowdDensityPreset | number;
  screens?: LedScreenSpec[];
  fixtures: ProtocolFixturePlacement[];
  models: ProtocolFixtureModel[];
  focusPoints: Array<{ id: string; name: string; position: Vec3 }>;
  cameras: ProtocolCameraSpec[];
  diagnostics: string[];
}

export interface SceneEnvelope {
  type: 'scene';
  version: 1;
  generation: number;
  patchRevision: number;
  sceneRevision: number;
  scene: ProtocolSceneBody;
}

// ---------------------------------------------------------------------------
// Bridge inbound & outbound messages (Flutter <-> Renderer)
// ---------------------------------------------------------------------------

export interface ActiveSetMessage {
  type: 'active.set';
  active: boolean;
}

export interface ViewOptionsPayload {
  tier?: RequestedTier;
  fpsCap?: number;
  haze?: number;
  hazePreset?: HazePreset;
  ambient?: number;
  exposure?: number;
  labels?: boolean;
  labelMode?: LabelMode;
  lineMode?: boolean;
  showPeople?: boolean;
  crowdDensity?: CrowdDensityPreset | number;
  layout?: ViewLayoutMode;
  activePane?: ViewPaneId;
  blind?: boolean;
  hideWebControls?: {
    haze?: boolean;
    aim?: boolean;
  };
}

export interface ViewOptionsMessage extends ViewOptionsPayload {
  type: 'view.options';
}

export interface CameraPresetMessage {
  type: 'camera.preset';
  name: CameraPresetName | string;
}

export interface SelectSetMessage {
  type: 'select.set';
  ids: FixtureKey[];
}

export interface SelectStructureMessage {
  type: 'select.structure';
  structureId: string | null;
}

export interface SelectObjectMessage {
  type: 'select.object';
  objectId: string | null;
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
  envelope?: SceneEnvelope;
  scene?: VenueSceneSpec;
  revision?: number;
  patchRevision?: number;
}

export interface FixturePosePatch {
  fixtureId: string;
  member: number;
  position?: Vec3;
  rotation?: Quaternion;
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
  position: Vec3;
  rotation: Quaternion;
  mount: MountKind;
}

export interface PreviewGhostMessage {
  type: 'preview.ghost';
  items: PreviewGhostItem[];
}

export interface StreamOpenMessage {
  type: 'stream.open';
  version: number;
  streamPath: string;
}

export interface StreamCloseMessage {
  type: 'stream.close';
}

export type AimInteractionMode = 'live' | 'point' | 'calibrate';

export interface AimSolvedFixture {
  fixtureId: string;
  member: number;
  panDeg: number;
  tiltDeg: number;
  inRange: boolean;
}

export interface AimSetMessage {
  type: 'aim.set';
  enabled: boolean;
  target?: Vec3 | null;
  aimPath?: string;
  mode?: AimInteractionMode;
  label?: string;
  nudgeStepM?: number;
  calibrationActions?: 'web' | 'host';
}

export interface MediaSnapshotMessage {
  type: 'media.snapshot';
}

export interface MediaRecordMessage {
  type: 'media.record';
  action: 'start' | 'stop';
  fps?: number;
}

export interface CameraPathKeyframeSpec {
  position: Vec3;
  target: Vec3;
  fovDeg?: number;
  durationSec?: number;
}

export interface CameraPathMessage {
  type: 'camera.path';
  action: 'addKey' | 'clear' | 'play' | 'stop' | 'setKeys';
  keys?: CameraPathKeyframeSpec[];
  loop?: boolean;
}

export type LaserPattern = 'fan' | 'sheet' | 'tunnel';

export interface AtmosphereSetMessage {
  type: 'atmosphere.set';
  hazerAuto?: boolean;
  hazerOutput?: number;
  lowFog?: number;
  co2?: number;
  sparkulars?: number;
  lasers?: number;
  laserPattern?: LaserPattern;
  laserColor?: Vec3;
}

export interface ViewPresentationMessage {
  type: 'view.presentation';
  enabled: boolean;
}

export type RenderKind = 'still' | 'turntable' | 'flythrough';
export type RenderFormat = 'png' | 'mp4' | 'webm';
export type RenderStatus =
  | 'starting'
  | 'running'
  | 'encoding'
  | 'completed'
  | 'cancelled'
  | 'error';

export interface RenderStartOptions {
  kind?: RenderKind;
  width?: number;
  height?: number;
  samples?: number;
  durationSec?: number;
  fps?: number;
  format?: RenderFormat;
}

export interface RenderStartMessage extends RenderStartOptions {
  type: 'render.start';
  jobId?: string;
}

export interface RenderCancelMessage {
  type: 'render.cancel';
  jobId?: string;
}

export interface FloorPlanSetMessage {
  type: 'floorplan.set';
  floorPlan: FloorPlanSpec | null;
}

export interface FloorPlanCalibrateMessage {
  type: 'floorplan.calibrate';
  active: boolean;
}

export interface ViewPackageTierMessage {
  type: 'view.packageTier';
  tierId: string | null;
  tiers?: PackageTierSpec[];
}

export type InboundMessage =
  | ActiveSetMessage
  | ViewOptionsMessage
  | CameraPresetMessage
  | SelectSetMessage
  | SelectStructureMessage
  | SelectObjectMessage
  | ModeSetMessage
  | ToolSetMessage
  | SceneLoadMessage
  | ScenePatchMessage
  | PreviewGhostMessage
  | StreamOpenMessage
  | StreamCloseMessage
  | AimSetMessage
  | MediaSnapshotMessage
  | MediaRecordMessage
  | CameraPathMessage
  | ViewPresentationMessage
  | ScreenSetMessage
  | AtmosphereSetMessage
  | RenderStartMessage
  | RenderCancelMessage
  | FloorPlanSetMessage
  | FloorPlanCalibrateMessage
  | ViewPackageTierMessage;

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
  position: Vec3;
  rotation: Quaternion;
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

export interface StreamTicketNeededMessage {
  type: 'stream.ticketNeeded';
}

export interface StreamStatusMessage {
  type: 'stream.status';
  state:
    | 'disconnected'
    | 'connecting'
    | 'connected'
    | 'idle'
    | 'live'
    | 'blind'
    | 'patchMismatch'
    | 'outputLost';
  source?: string;
  message?: string;
  lastFrameAgeMs?: number;
}

export interface ViewHazeMessage {
  type: 'view.haze';
  preset: HazePreset;
  haze: number;
}

export interface AimTargetMessage {
  type: 'aim.target';
  target: Vec3;
  normal: Vec3;
  surface: AimSurfaceKind;
  fixtures: FixtureKey[];
  commit: boolean;
  mode?: AimInteractionMode;
  label?: string;
  nudge?: boolean;
  solved?: AimSolvedFixture[];
}

export interface AimCalibrationMessage {
  type: 'aim.calibration';
  action: 'confirm' | 'nudge' | 'reset' | 'cancel';
  target: Vec3;
  offsetM: Vec3;
  fixtures: FixtureKey[];
}

export interface MediaExportMessage {
  type: 'media.export';
  exportId: string;
  jobId?: string;
  kind: 'snapshot' | 'video';
  mimeType: string;
  filename: string;
  byteLength: number;
  chunkIndex: number;
  chunkCount: number;
  dataBase64: string;
}

export interface RenderRequestMessage extends RenderStartOptions {
  type: 'render.request';
}

export interface RenderProgressMessage {
  type: 'render.progress';
  jobId: string;
  kind: RenderKind;
  status: RenderStatus;
  progress: number;
  sample: number;
  totalSamples: number;
  frame: number;
  totalFrames: number;
  message?: string;
}

export interface MediaStatusMessage {
  type: 'media.status';
  recording: boolean;
  elapsedSec: number;
  mimeType?: string;
}

export interface CameraPathStateMessage {
  type: 'camera.pathState';
  playing: boolean;
  keyCount: number;
}

export interface ViewPresentationChangedMessage {
  type: 'view.presentationChanged';
  enabled: boolean;
}

export interface ObjectPickMessage {
  type: 'object.pick';
  objectId: string;
}

export interface ObjectTransformMessage {
  type: 'object.transform';
  objectId: string;
  position: Vec3;
  rotation: Quaternion;
  scale: Vec3;
  commit?: boolean;
}

export interface StructurePickMessage {
  type: 'structure.pick';
  structureId: string;
}

export interface StructureTransformMessage {
  type: 'structure.transform';
  structureId: string;
  position: Vec3;
  rotation: Quaternion;
  commit?: boolean;
}

export interface ViewStateMessage {
  type: 'view.state';
  hazePreset: HazePreset;
  haze: number;
  aimEnabled: boolean;
  mode: VizMode;
  tool: SetupToolKind;
}

export interface ViewLayoutChangedMessage {
  type: 'view.layoutChanged';
  layout: ViewLayoutMode;
  activePane: ViewPaneId;
  phoneMode: boolean;
}

export interface FloorPlanCalibratedMessage {
  type: 'floorplan.calibrated';
  pointA: [number, number];
  pointB: [number, number];
  measuredM: number;
}

export interface ViewPackageTierChangedMessage {
  type: 'view.packageTierChanged';
  tierId: string | null;
}

export type OutboundMessage =
  | ReadyMessage
  | PerfMessage
  | PickFixtureMessage
  | ContextLostMessage
  | ErrorMessage
  | GizmoDragMessage
  | GizmoCommitMessage
  | StreamTicketNeededMessage
  | StreamStatusMessage
  | ViewHazeMessage
  | ViewStateMessage
  | ViewLayoutChangedMessage
  | AimTargetMessage
  | AimCalibrationMessage
  | MediaExportMessage
  | MediaStatusMessage
  | CameraPathStateMessage
  | ViewPresentationChangedMessage
  | ObjectPickMessage
  | ObjectTransformMessage
  | RenderRequestMessage
  | RenderProgressMessage
  | StructurePickMessage
  | StructureTransformMessage
  | FloorPlanCalibratedMessage
  | ViewPackageTierChangedMessage;

// ---------------------------------------------------------------------------
// Internal Venue & Fixture representations (used by VenueScene, FixtureRig, Fallback2D)
// ---------------------------------------------------------------------------

export interface RoomSpec {
  width: number;
  length: number;
  height: number;
  danceFloorWidth: number;
  danceFloorLength: number;
  danceFloorOffsetX?: number;
  danceFloorOffsetZ?: number;
  stageWidth?: number;
  stageLength?: number;
  stageHeight?: number;
  stageOffsetZ?: number;
}

export interface TrussSpec {
  id: string;
  name: string;
  kind?: 'truss' | 'pipe' | 'totem';
  position: Vec3;
  rotation?: Quaternion;
  length: number;
  orientation: 'x' | 'z' | 'vertical';
  size: number;
  tier?: string | null;
}

export interface StructurePropSpec {
  id: string;
  name: string;
  kind: 'dj_booth' | 'table_round' | 'table_rect' | 'stage' | 'speaker' | 'person';
  position: Vec3;
  rotationY?: number;
  width: number;
  height: number;
  depth: number;
  tier?: string | null;
}

export interface FocusPointSpec {
  id: string;
  name: string;
  position: Vec3;
}

export interface FixturePhysicalSpec {
  widthM?: number;
  depthM?: number;
  heightM?: number;
  lensRadiusM?: number;
  source?: OpticsSourceKind;
}

export interface FixtureSpec {
  fixtureId: string;
  member: number;
  name: string;
  modelId?: string;
  dmxAddress?: number;
  universe?: number;
  category: FixtureCategory;
  position: Vec3;
  rotation: Quaternion;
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
  tier?: string | null;
  locked?: boolean;
  pixelCount?: number;
  pixelShape?: PixelShapeKind;
  pixelCols?: number;
  pixelRows?: number;
  pixelSerpentine?: boolean;
  pixelReverse?: boolean;
  physical?: FixturePhysicalSpec;
  gdtfGeometry?: ProtocolGdtfGeometryNode | null;
}

export interface FixtureDynamicState {
  panRad: number;
  tiltRad: number;
  dimmer: number;
  colorA: Vec3;
  colorB: Vec3;
  splitMix: number;
  goboSlot: number;
  goboAngle: number;
  goboRpm: number;
  prismFacets: number;
  prismSpread: number;
  prismAngle: number;
  prismRpm: number;
  prismLinear?: boolean;
  zoomRad: number;
  focus: number;
  frost: number;
  iris?: number;
  beamEdge?: number;
  strobeHz: number;
  strobeOn: boolean;
  shutterMode?: number;
  openDuty?: number;
  shutterAnchorMs?: number;
  pixels?: Vec3[];
}

export interface VenueObjectSpec {
  id: string;
  name: string;
  modelRef: string;
  position: Vec3;
  rotation: Quaternion;
  scale: Vec3;
  color?: string | Vec3 | null;
  visible: boolean;
  preserveModelOrigin?: boolean;
  tier?: string | null;
}

export interface VenueSceneSpec {
  venueId?: string | null;
  rigId?: string | null;
  name?: string;
  generation?: number;
  revision?: number;
  patchRevision?: number;
  room: RoomSpec;
  trusses: TrussSpec[];
  props?: StructurePropSpec[];
  objects?: VenueObjectSpec[];
  floorPlan?: FloorPlanSpec | null;
  tiers?: PackageTierSpec[];
  crowdDensity?: CrowdDensityPreset | number;
  screens?: LedScreenSpec[];
  focusPoints?: FocusPointSpec[];
  cameras?: ProtocolCameraSpec[];
  fixtures: FixtureSpec[];
  modelsById?: Map<string, ProtocolFixtureModel>;
  diagnostics?: string[];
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
    prismLinear: false,
    zoomRad: (16 * Math.PI) / 180,
    focus: 0,
    frost: 0,
    iris: 1.0,
    beamEdge: 0.14,
    strobeHz: 0,
    strobeOn: true,
  };
}

/**
 * Single normalization function converting physical lumens (maxFlux from OFL/GDTF
 * or engine fallback estimates) into shader radiance units.
 * P3 can replace this with calibrated exposure-based photometry in one place.
 */
export function normalizeModelFlux(rawFlux: number): number {
  if (!Number.isFinite(rawFlux) || rawFlux <= 0) return 12;
  if (rawFlux > 100) {
    return Math.min(32, Math.pow(rawFlux / 1000, 0.72) * 1.45);
  }
  return rawFlux;
}

/**
 * Adapts a PROTOCOL.md v1 SceneEnvelope into our renderer's VenueSceneSpec.
 * Follows the HUNG convention addendum: rotation is passed through verbatim
 * and orientation is never inferred from mount kind.
 */
export function adaptSceneEnvelope(envelope: SceneEnvelope): VenueSceneSpec {
  const s = envelope.scene;
  const modelsById = new Map<string, ProtocolFixtureModel>();
  for (const m of s.models ?? []) {
    modelsById.set(m.id, m);
  }

  const trusses: TrussSpec[] = [];
  const props: StructurePropSpec[] = [];

  for (const st of s.structures ?? []) {
    const [sx, sy, sz] = st.size;
    if (st.kind === 'truss' || st.kind === 'pipe' || st.kind === 'totem') {
      const isVertical = st.kind === 'totem' || (sy > sx && sy > sz);
      const orientation: 'x' | 'z' | 'vertical' = isVertical
        ? 'vertical'
        : sx >= sz
          ? 'x'
          : 'z';
      const length = isVertical ? sy : Math.max(sx, sz);
      const cross = isVertical
        ? Math.max(sx, sz)
        : st.kind === 'pipe'
          ? 0.06
          : Math.max(0.12, Math.min(sy, Math.min(sx, sz)));
      trusses.push({
        id: st.id,
        name: st.name,
        kind: st.kind,
        position: [...st.position] as Vec3,
        rotation: [...st.rotation] as Quaternion,
        length: Math.max(0.5, length),
        orientation,
        size: cross,
        ...(typeof st.tier === 'string' && st.tier.trim().length > 0 ? { tier: st.tier.trim() } : {}),
      });
    } else {
      const kind =
        st.kind === 'booth'
          ? 'dj_booth'
          : st.kind === 'stage'
            ? 'stage'
            : st.kind === 'table'
              ? Math.abs(sx - sz) < 0.15
                ? 'table_round'
                : 'table_rect'
              : 'speaker';
      // Extract yaw around Y from quaternion [x, y, z, w]
      const [qx, qy, qz, qw] = st.rotation;
      const yaw = Math.atan2(
        2 * (qw * qy + qx * qz),
        1 - 2 * (qy * qy + qz * qz)
      );
      props.push({
        id: st.id,
        name: st.name,
        kind,
        position: [...st.position] as Vec3,
        rotationY: yaw,
        width: Math.max(0.1, sx),
        height: Math.max(0.05, sy),
        depth: Math.max(0.1, sz),
        ...(typeof st.tier === 'string' && st.tier.trim().length > 0 ? { tier: st.tier.trim() } : {}),
      });
    }
  }

  const fixtures: FixtureSpec[] = s.fixtures.map((f) => {
    const model = modelsById.get(f.modelId);
    const flatAddr = f.address > 0 ? f.address : 0;
    const universe = flatAddr > 0 ? Math.floor((flatAddr - 1) / 512) + 1 : 0;
    const channel = flatAddr > 0 ? ((flatAddr - 1) % 512) + 1 : 0;
    const category = model?.category ?? 'moving_head';
    return {
      fixtureId: f.fixtureId,
      member: f.member,
      name: f.name,
      modelId: f.modelId,
      dmxAddress: channel || undefined,
      universe: universe || undefined,
      category,
      position: [...f.position] as Vec3,
      rotation: [...f.rotation] as Quaternion,
      mount: 'world',
      panRangeDeg: model?.panRangeDeg ?? 540,
      tiltRangeDeg: model?.tiltRangeDeg ?? 270,
      minBeamDeg: model?.minBeamDeg ?? 6,
      maxBeamDeg: model?.maxBeamDeg ?? 28,
      maxFlux: normalizeModelFlux(model?.maxFlux ?? 14),
      rangeM: model?.rangeM ?? 16,
      castsShadow: model?.castsShadow ?? true,
      throwsLight: model?.throwsLight ?? true,
      hiddenByRig: f.visible === false,
      ...(typeof f.tier === 'string' && f.tier.trim().length > 0 ? { tier: f.tier.trim() } : {}),
      pixelCount: model?.pixelCount ?? 1,
      pixelShape: f.pixelShape ?? model?.pixelShape,
      pixelCols: f.pixelCols ?? model?.pixelCols,
      pixelRows: f.pixelRows ?? model?.pixelRows,
      pixelSerpentine: f.pixelSerpentine,
      pixelReverse: f.pixelReverse,
      physical:
        model && Array.isArray(model.size) && model.size.length >= 3
          ? {
              widthM: model.size[0],
              heightM: model.size[1],
              depthM: model.size[2],
              source: model.source,
            }
          : undefined,
      gdtfGeometry: model?.gdtf?.geometry ?? null,
    };
  });

  const objects: VenueObjectSpec[] = Array.isArray(s.objects)
    ? s.objects
        .filter((o) => o && typeof o.id === 'string' && Array.isArray(o.position))
        .map((o) => {
          const ref = (o.modelRef ?? o.model ?? '').trim();
          const rot: Quaternion =
            Array.isArray(o.rotation) && o.rotation.length === 4
              ? ([o.rotation[0], o.rotation[1], o.rotation[2], o.rotation[3]] as Quaternion)
              : [0, 0, 0, 1];
          const sc: Vec3 =
            Array.isArray(o.scale) && o.scale.length === 3
              ? ([
                  Math.max(0.001, o.scale[0]),
                  Math.max(0.001, o.scale[1]),
                  Math.max(0.001, o.scale[2]),
                ] as Vec3)
              : [1, 1, 1];
          return {
            id: o.id,
            name: typeof o.name === 'string' ? o.name : o.id,
            modelRef: ref,
            position: [o.position[0], o.position[1], o.position[2]] as Vec3,
            rotation: rot,
            scale: sc,
            color: o.color ?? null,
            visible: o.visible !== false,
            ...(o.preserveModelOrigin === true ? { preserveModelOrigin: true } : {}),
            ...(typeof o.tier === 'string' && o.tier.trim().length > 0 ? { tier: o.tier.trim() } : {}),
          };
        })
        .filter((o) => o.modelRef.length > 0)
    : [];

  const screens: LedScreenSpec[] = Array.isArray(s.screens)
    ? s.screens
        .filter((sc) => sc && typeof sc.id === 'string' && Array.isArray(sc.position))
        .map((sc) => ({
          id: sc.id,
          name: typeof sc.name === 'string' ? sc.name : sc.id,
          position: [sc.position[0], sc.position[1], sc.position[2]] as Vec3,
          rotation:
            Array.isArray(sc.rotation) && sc.rotation.length === 4
              ? ([sc.rotation[0], sc.rotation[1], sc.rotation[2], sc.rotation[3]] as Quaternion)
              : ([0, 0, 0, 1] as Quaternion),
          width: Math.max(0.4, Number(sc.width) || 4.0),
          height: Math.max(0.3, Number(sc.height) || 2.25),
          cols: sc.cols ? Math.max(2, Math.min(256, Math.round(sc.cols))) : 48,
          rows: sc.rows ? Math.max(2, Math.min(128, Math.round(sc.rows))) : 24,
          cabinetCols: sc.cabinetCols,
          cabinetRows: sc.cabinetRows,
          mode: sc.mode ?? 'pattern',
          pattern: sc.pattern ?? 'spectrum',
          mediaUrl: sc.mediaUrl ?? null,
          pixels: Array.isArray(sc.pixels) ? sc.pixels : undefined,
          brightness:
            typeof sc.brightness === 'number' && Number.isFinite(sc.brightness)
              ? Math.max(0, Math.min(2.5, sc.brightness))
              : 1.35,
          lightRoom: sc.lightRoom !== false,
          visible: sc.visible !== false,
        }))
    : [];

  const rawPlan = s.floorPlan;
  const floorPlan: FloorPlanSpec | null =
    rawPlan &&
    typeof rawPlan === 'object' &&
    isSafeFloorPlanUrl(rawPlan.url) &&
    typeof rawPlan.widthM === 'number' &&
    Number.isFinite(rawPlan.widthM) &&
    typeof rawPlan.lengthM === 'number' &&
    Number.isFinite(rawPlan.lengthM)
      ? {
          imageRef: typeof rawPlan.imageRef === 'string' ? rawPlan.imageRef : '',
          url: rawPlan.url.trim(),
          name: typeof rawPlan.name === 'string' ? rawPlan.name : 'Floor plan',
          imageWidth: typeof rawPlan.imageWidth === 'number' ? rawPlan.imageWidth : undefined,
          imageHeight: typeof rawPlan.imageHeight === 'number' ? rawPlan.imageHeight : undefined,
          widthM: Math.max(0.1, Math.min(500, rawPlan.widthM)),
          lengthM: Math.max(0.1, Math.min(500, rawPlan.lengthM)),
          offsetX:
            typeof rawPlan.offsetX === 'number' && Number.isFinite(rawPlan.offsetX)
              ? Math.max(-500, Math.min(500, rawPlan.offsetX))
              : 0,
          offsetZ:
            typeof rawPlan.offsetZ === 'number' && Number.isFinite(rawPlan.offsetZ)
              ? Math.max(-500, Math.min(500, rawPlan.offsetZ))
              : 0,
          rotationDeg:
            typeof rawPlan.rotationDeg === 'number' && Number.isFinite(rawPlan.rotationDeg)
              ? Math.max(-180, Math.min(180, rawPlan.rotationDeg))
              : 0,
          opacity:
            typeof rawPlan.opacity === 'number' && Number.isFinite(rawPlan.opacity)
              ? Math.max(0.05, Math.min(1, rawPlan.opacity))
              : 0.65,
          visible: rawPlan.visible !== false,
          showInPresentation: rawPlan.showInPresentation === true,
        }
      : null;

  const tiers: PackageTierSpec[] = Array.isArray(s.tiers)
    ? s.tiers
        .filter(
          (t): t is PackageTierSpec =>
            Boolean(t) &&
            typeof t === 'object' &&
            typeof t.id === 'string' &&
            t.id.trim().length > 0 &&
            typeof t.name === 'string' &&
            t.name.trim().length > 0
        )
        .slice(0, 12)
        .map((t) => ({ id: t.id.trim(), name: t.name.trim() }))
    : [];

  return {
    venueId: s.venueId,
    rigId: s.rigId,
    name: s.name,
    generation: envelope.generation,
    revision: envelope.sceneRevision,
    patchRevision: envelope.patchRevision,
    room: { ...s.room },
    trusses,
    props,
    objects,
    ...(floorPlan ? { floorPlan } : {}),
    ...(tiers.length > 0 ? { tiers } : {}),
    crowdDensity: s.crowdDensity,
    screens,
    focusPoints: (s.focusPoints ?? []).map((fp) => ({
      id: fp.id,
      name: fp.name,
      position: [...fp.position] as Vec3,
    })),
    cameras: (s.cameras ?? []).map((c) => ({
      ...c,
      position: [...c.position] as Vec3,
      target: [...c.target] as Vec3,
    })),
    fixtures,
    modelsById,
    diagnostics: [...(s.diagnostics ?? [])],
  };
}

/**
 * Drops selection references to fixtures, structures, or venue objects that no
 * longer exist in a freshly loaded scene (for example after Delete in Setup).
 */
export function pruneSelectionForScene(
  selectedIds: readonly FixtureKey[],
  selectedStructureId: string | null,
  selectedObjectId: string | null,
  spec: Pick<VenueSceneSpec, 'fixtures' | 'trusses' | 'objects'>
): {
  selectedIds: FixtureKey[];
  selectedStructureId: string | null;
  selectedObjectId: string | null;
} {
  const validFixtureKeys = new Set(spec.fixtures.map((f) => fixtureKeyString(f)));
  const nextFixtureIds = selectedIds.filter((id) =>
    validFixtureKeys.has(fixtureKeyString(id))
  );
  const nextStructureId =
    selectedStructureId &&
    spec.trusses.some((t) => t.id === selectedStructureId)
      ? selectedStructureId
      : null;
  const nextObjectId =
    selectedObjectId &&
    (spec.objects ?? []).some((o) => o.id === selectedObjectId)
      ? selectedObjectId
      : null;
  return {
    selectedIds: nextFixtureIds,
    selectedStructureId: nextStructureId,
    selectedObjectId: nextObjectId,
  };
}

// ---------------------------------------------------------------------------
// PROTOCOL.md v1 Binary Full Snapshot Codec (32 byte header + 64 byte records)
// ---------------------------------------------------------------------------

export const BINARY_FRAME_MAGIC = 0x5a565853; // 'SXVZ' little-endian
export const BINARY_PROTOCOL_VERSION = 1;
export const BINARY_HEADER_BYTES = 32;
export const BINARY_FIXTURE_BYTES = 64;
export const BINARY_MAX_FIXTURES = 8192;
export const BINARY_MAX_PIXELS_PER_FIXTURE = 256;
export const HEADER_FLAG_PIXELS = 1;
export const WHEEL_NONE_ID = 65535;

export const FLAG_USABLE_DMX = 1 << 0;
export const FLAG_APPROX_OPTICS = 1 << 1;
export const FLAG_HIDDEN_BY_RIG = 1 << 2;
export const FLAG_HAS_SHUTTER = 1 << 3;
export const FLAG_HAS_DIMMER = 1 << 4;
/**
 * Optional backward-compatible V3 optics bitfield in flags high 24 bits:
 * - bit 5 (FLAG_HAS_OPTICS): 1 when iris/frost/beamEdge bytes are populated.
 * - bits 8..15: irisByte (0..255 -> iris 0.12..1.0, 255 = full open)
 * - bits 16..23: frostByte (0..255 -> frost 0.0..1.0)
 * - bits 24..31: edgeByte (0..255 -> beamEdge 0.0 hard..1.0 soft)
 * Legacy v1 streams leave bits 5..31 as 0 and preserve viz_golden byte-for-byte.
 */
export const FLAG_HAS_OPTICS = 1 << 5;

export interface BinaryFrameHeader {
  version: number;
  flags: number;
  sequence: number;
  clockMs: number;
  fixtureCount: number;
  generation: number;
  patchRevision: number;
  stride: number;
}

export interface BinaryFixtureRecord {
  slotIndex: number;
  flags: number;
  panDeg: number;
  tiltDeg: number;
  dimmer: number;
  c0: number;
  c1: number;
  c2: number;
  white: number;
  amber: number;
  uv: number;
  beamAngleDeg: number;
  wheel1Id: number;
  wheel2Id: number;
  shutterMode: number;
  strobeRateHz: number;
  openDuty: number;
  shutterAnchorMs: number;
  prismFacets?: number;
  prismLinear?: boolean;
  prismSpreadDeg?: number;
  prismRpm?: number;
  iris?: number;
  frost?: number;
  beamEdge?: number;
  pixels?: Vec3[];
}

export interface DecodedBinarySnapshot {
  header: BinaryFrameHeader;
  records: BinaryFixtureRecord[];
}

export function parseBinaryFrameHeader(
  buffer: ArrayBuffer
): BinaryFrameHeader | null {
  if (buffer.byteLength < BINARY_HEADER_BYTES) {
    return null;
  }
  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  if (magic !== BINARY_FRAME_MAGIC) {
    return null;
  }
  const version = view.getUint16(4, true);
  if (version !== BINARY_PROTOCOL_VERSION) {
    return null;
  }
  const flags = view.getUint16(6, true);
  const sequence = view.getUint32(8, true);
  const clockMs = view.getFloat64(12, true);
  const fixtureCount = view.getUint16(20, true);
  const generation = view.getUint32(22, true);
  const patchRevision = view.getUint32(26, true);
  const stride = view.getUint16(30, true);

  const baseBytes = BINARY_HEADER_BYTES + fixtureCount * stride;
  const hasPixels = (flags & HEADER_FLAG_PIXELS) !== 0;
  if (
    stride !== BINARY_FIXTURE_BYTES ||
    fixtureCount > BINARY_MAX_FIXTURES ||
    (!hasPixels && buffer.byteLength !== baseBytes) ||
    (hasPixels && buffer.byteLength < baseBytes + 2)
  ) {
    return null;
  }

  return {
    version,
    flags,
    sequence,
    clockMs,
    fixtureCount,
    generation,
    patchRevision,
    stride,
  };
}

export function decodeBinarySnapshot(
  buffer: ArrayBuffer
): DecodedBinarySnapshot | null {
  const header = parseBinaryFrameHeader(buffer);
  if (!header) return null;

  const view = new DataView(buffer);
  const records: BinaryFixtureRecord[] = new Array(header.fixtureCount);

  for (let i = 0; i < header.fixtureCount; i++) {
    const off = BINARY_HEADER_BYTES + i * BINARY_FIXTURE_BYTES;
    const prismByte = view.getUint8(off + 49);
    const rawFacets = prismByte & 0x0f;
    const prismFacets = rawFacets >= 2 ? Math.min(8, rawFacets) : 1;
    const prismLinear = (prismByte & 0x80) !== 0;
    const spreadByte = view.getUint8(off + 50);
    const prismSpreadDeg =
      prismFacets >= 2
        ? spreadByte > 0
          ? spreadByte * 0.25
          : prismLinear
            ? 14
            : 10
        : 0;
    const prismRpm = prismFacets >= 2 ? view.getInt8(off + 51) : 0;
    const rawFlags = view.getUint32(off + 0, true);
    const hasOptics = (rawFlags & FLAG_HAS_OPTICS) !== 0;
    const iris = hasOptics
      ? 0.12 + (((rawFlags >>> 8) & 0xff) / 255) * 0.88
      : undefined;
    const frost = hasOptics ? ((rawFlags >>> 16) & 0xff) / 255 : undefined;
    const beamEdge = hasOptics ? ((rawFlags >>> 24) & 0xff) / 255 : undefined;

    records[i] = {
      slotIndex: i,
      flags: rawFlags,
      panDeg: view.getFloat32(off + 4, true),
      tiltDeg: view.getFloat32(off + 8, true),
      dimmer: view.getFloat32(off + 12, true),
      c0: view.getFloat32(off + 16, true),
      c1: view.getFloat32(off + 20, true),
      c2: view.getFloat32(off + 24, true),
      white: view.getFloat32(off + 28, true),
      amber: view.getFloat32(off + 32, true),
      uv: view.getFloat32(off + 36, true),
      beamAngleDeg: view.getFloat32(off + 40, true),
      wheel1Id: view.getUint16(off + 44, true),
      wheel2Id: view.getUint16(off + 46, true),
      shutterMode: view.getUint8(off + 48),
      strobeRateHz: view.getFloat32(off + 52, true),
      openDuty: view.getFloat32(off + 56, true),
      shutterAnchorMs: view.getUint32(off + 60, true),
      prismFacets,
      prismLinear,
      prismSpreadDeg,
      prismRpm,
      ...(hasOptics ? { iris, frost, beamEdge } : {}),
    };
  }

  if ((header.flags & HEADER_FLAG_PIXELS) !== 0) {
    let cursor = BINARY_HEADER_BYTES + header.fixtureCount * BINARY_FIXTURE_BYTES;
    if (cursor + 2 > buffer.byteLength) return null;
    const entryCount = view.getUint16(cursor, true);
    cursor += 2;
    for (let e = 0; e < entryCount; e++) {
      if (cursor + 4 > buffer.byteLength) return null;
      const slotIndex = view.getUint16(cursor, true);
      const cellCount = view.getUint16(cursor + 2, true);
      cursor += 4;
      if (
        slotIndex >= header.fixtureCount ||
        cellCount < 1 ||
        cellCount > BINARY_MAX_PIXELS_PER_FIXTURE ||
        cursor + cellCount * 3 > buffer.byteLength
      ) {
        return null;
      }
      const pixels: Vec3[] = new Array(cellCount);
      for (let c = 0; c < cellCount; c++) {
        pixels[c] = [
          view.getUint8(cursor) / 255,
          view.getUint8(cursor + 1) / 255,
          view.getUint8(cursor + 2) / 255,
        ];
        cursor += 3;
      }
      records[slotIndex].pixels = pixels;
    }
    if (cursor !== buffer.byteLength) return null;
  }

  return { header, records };
}

export function encodeBinarySnapshot(
  header: Omit<BinaryFrameHeader, 'fixtureCount' | 'stride' | 'version'>,
  records: Omit<BinaryFixtureRecord, 'slotIndex'>[]
): ArrayBuffer {
  const pixelEntries: Array<{ slotIndex: number; pixels: Vec3[] }> = [];
  let tailBytes = 0;
  for (let i = 0; i < records.length; i++) {
    const px = records[i].pixels;
    if (px && px.length >= 2) {
      const clamped = px.slice(0, BINARY_MAX_PIXELS_PER_FIXTURE);
      pixelEntries.push({ slotIndex: i, pixels: clamped });
      tailBytes += 4 + clamped.length * 3;
    }
  }
  const hasPixels = pixelEntries.length > 0;
  const totalBytes =
    BINARY_HEADER_BYTES +
    records.length * BINARY_FIXTURE_BYTES +
    (hasPixels ? 2 + tailBytes : 0);
  const buf = new ArrayBuffer(totalBytes);
  const view = new DataView(buf);
  view.setUint32(0, BINARY_FRAME_MAGIC, true);
  view.setUint16(4, BINARY_PROTOCOL_VERSION, true);
  view.setUint16(
    6,
    hasPixels ? header.flags | HEADER_FLAG_PIXELS : header.flags & ~HEADER_FLAG_PIXELS,
    true
  );
  view.setUint32(8, header.sequence, true);
  view.setFloat64(12, header.clockMs, true);
  view.setUint16(20, records.length, true);
  view.setUint32(22, header.generation, true);
  view.setUint32(26, header.patchRevision, true);
  view.setUint16(30, BINARY_FIXTURE_BYTES, true);

  for (let i = 0; i < records.length; i++) {
    const r = records[i];
    const off = BINARY_HEADER_BYTES + i * BINARY_FIXTURE_BYTES;
    let packedFlags = r.flags >>> 0;
    const hasOpticsFields =
      r.iris !== undefined ||
      r.frost !== undefined ||
      r.beamEdge !== undefined;
    if (hasOpticsFields) {
      const irisNorm = clamp01(((r.iris ?? 1.0) - 0.12) / 0.88);
      const irisByte = Math.round(irisNorm * 255) & 0xff;
      const frostByte = Math.round(clamp01(r.frost ?? 0) * 255) & 0xff;
      const edgeByte = Math.round(clamp01(r.beamEdge ?? 0.14) * 255) & 0xff;
      packedFlags =
        ((packedFlags & 0xdf) |
          FLAG_HAS_OPTICS |
          (irisByte << 8) |
          (frostByte << 16) |
          (edgeByte << 24)) >>>
        0;
    }
    view.setUint32(off + 0, packedFlags, true);
    view.setFloat32(off + 4, r.panDeg, true);
    view.setFloat32(off + 8, r.tiltDeg, true);
    view.setFloat32(off + 12, r.dimmer, true);
    view.setFloat32(off + 16, r.c0, true);
    view.setFloat32(off + 20, r.c1, true);
    view.setFloat32(off + 24, r.c2, true);
    view.setFloat32(off + 28, r.white, true);
    view.setFloat32(off + 32, r.amber, true);
    view.setFloat32(off + 36, r.uv, true);
    view.setFloat32(off + 40, r.beamAngleDeg, true);
    view.setUint16(off + 44, r.wheel1Id, true);
    view.setUint16(off + 46, r.wheel2Id, true);
    view.setUint8(off + 48, r.shutterMode);
    const pFacets =
      r.prismFacets !== undefined && r.prismFacets >= 2
        ? Math.min(8, Math.round(r.prismFacets))
        : 0;
    const prismByte = pFacets >= 2 ? pFacets | (r.prismLinear ? 0x80 : 0) : 0;
    const spreadByte =
      pFacets >= 2 && r.prismSpreadDeg !== undefined && r.prismSpreadDeg > 0
        ? Math.max(1, Math.min(255, Math.round(r.prismSpreadDeg * 4)))
        : 0;
    const rpmByte =
      pFacets >= 2 && r.prismRpm !== undefined
        ? Math.max(-127, Math.min(127, Math.round(r.prismRpm)))
        : 0;
    view.setUint8(off + 49, prismByte);
    view.setUint8(off + 50, spreadByte);
    view.setInt8(off + 51, rpmByte);
    view.setFloat32(off + 52, r.strobeRateHz, true);
    view.setFloat32(off + 56, r.openDuty, true);
    view.setUint32(off + 60, r.shutterAnchorMs, true);
  }
  if (hasPixels) {
    let cursor = BINARY_HEADER_BYTES + records.length * BINARY_FIXTURE_BYTES;
    view.setUint16(cursor, pixelEntries.length, true);
    cursor += 2;
    for (const entry of pixelEntries) {
      view.setUint16(cursor, entry.slotIndex, true);
      view.setUint16(cursor + 2, entry.pixels.length, true);
      cursor += 4;
      for (const rgb of entry.pixels) {
        view.setUint8(cursor++, Math.round(clamp01(rgb[0]) * 255));
        view.setUint8(cursor++, Math.round(clamp01(rgb[1]) * 255));
        view.setUint8(cursor++, Math.round(clamp01(rgb[2]) * 255));
      }
    }
  }
  return buf;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/**
 * Converts a decoded PROTOCOL.md v1 binary fixture record + model metadata
 * into FixtureDynamicState for FixtureRig / StageLightSystem.
 */
export function resolveFixtureRecordToState(
  rec: BinaryFixtureRecord,
  model: ProtocolFixtureModel | undefined,
  clockMs: number
): FixtureDynamicState {
  const mixer = model?.mixer ?? 'rgb';

  // Base colour before wheel filters
  let r = 1;
  let g = 1;
  let b = 1;

  if (mixer === 'rgb') {
    r = clamp01(rec.c0 + rec.white * 0.92 + rec.amber * 1.0 + rec.uv * 0.35);
    g = clamp01(rec.c1 + rec.white * 0.92 + rec.amber * 0.55 + rec.uv * 0.05);
    b = clamp01(rec.c2 + rec.white * 0.92 + rec.uv * 0.95);
  } else if (mixer === 'cmy') {
    r = clamp01((1 - rec.c0) + rec.white * 0.35 + rec.amber * 0.45);
    g = clamp01((1 - rec.c1) + rec.white * 0.35 + rec.amber * 0.2);
    b = clamp01((1 - rec.c2) + rec.white * 0.35 + rec.uv * 0.45);
  }

  let colorA: Vec3 = [r, g, b];
  let colorB: Vec3 = [r, g, b];
  let splitMix = 0;

  if (model && rec.wheel1Id !== WHEEL_NONE_ID) {
    const w1 = model.wheel1.find((w) => w.id === rec.wheel1Id);
    if (w1) {
      colorA = [r * w1.colorA[0], g * w1.colorA[1], b * w1.colorA[2]];
      colorB = [r * w1.colorB[0], g * w1.colorB[1], b * w1.colorB[2]];
      splitMix = clamp01(w1.splitMix);
    }
  }
  if (model && rec.wheel2Id !== WHEEL_NONE_ID) {
    const w2 = model.wheel2.find((w) => w.id === rec.wheel2Id);
    if (w2) {
      colorA = [
        colorA[0] * w2.colorA[0],
        colorA[1] * w2.colorA[1],
        colorA[2] * w2.colorA[2],
      ];
      colorB = [
        colorB[0] * w2.colorB[0],
        colorB[1] * w2.colorB[1],
        colorB[2] * w2.colorB[2],
      ];
      splitMix = Math.max(splitMix, clamp01(w2.splitMix));
    }
  }

  // Evaluate shutter gating from shutterMode, strobeRateHz, openDuty, shutterAnchorMs
  let strobeOn = true;
  let dimmer = clamp01(rec.dimmer);
  const duty = clamp01(rec.openDuty > 0 ? rec.openDuty : 0.35);

  if ((rec.flags & FLAG_HIDDEN_BY_RIG) !== 0) {
    dimmer = 0;
    strobeOn = false;
  } else if (rec.shutterMode === 1) {
    strobeOn = false;
  } else if (rec.shutterMode === 2 && rec.strobeRateHz > 0.05) {
    const elapsedSec = Math.max(0, (clockMs - rec.shutterAnchorMs) * 0.001);
    const phase = (elapsedSec * rec.strobeRateHz) % 1;
    strobeOn = phase < duty;
  } else if (rec.shutterMode === 3 && rec.strobeRateHz > 0.05) {
    const elapsedSec = Math.max(0, (clockMs - rec.shutterAnchorMs) * 0.001);
    const phase = (elapsedSec * rec.strobeRateHz) % 1;
    const pulse = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
    dimmer *= 0.15 + 0.85 * pulse;
    strobeOn = true;
  } else if (rec.shutterMode === 4 && rec.strobeRateHz > 0.05) {
    const elapsedSec = Math.max(0, (clockMs - rec.shutterAnchorMs) * 0.001);
    const bucket = Math.floor(elapsedSec * rec.strobeRateHz);
    const hash = Math.sin((bucket + 1) * 12.9898 + rec.slotIndex * 78.233) * 43758.5453;
    strobeOn = hash - Math.floor(hash) < duty;
  }

  const beamDeg = rec.beamAngleDeg > 0.5 ? rec.beamAngleDeg : (model?.minBeamDeg ?? 16);
  const prismFacets =
    rec.prismFacets !== undefined && rec.prismFacets >= 2
      ? Math.min(8, Math.round(rec.prismFacets))
      : 1;
  const prismLinear = prismFacets >= 2 ? Boolean(rec.prismLinear) : false;
  const prismSpreadDeg =
    prismFacets >= 2
      ? rec.prismSpreadDeg && rec.prismSpreadDeg > 0
        ? rec.prismSpreadDeg
        : prismLinear
          ? 14
          : 10
      : 0;
  const prismRpm = prismFacets >= 2 ? (rec.prismRpm ?? 0) : 0;
  const prismAngle =
    prismFacets >= 2 && Math.abs(prismRpm) > 0.01
      ? ((clockMs * 0.001) * ((prismRpm * Math.PI * 2) / 60)) % (Math.PI * 2)
      : 0;

  const defaultEdge =
    model?.category === 'wash' || model?.category === 'uplight' ? 0.72 : 0.14;
  const iris =
    rec.iris !== undefined ? Math.max(0.12, Math.min(1, rec.iris)) : 1.0;
  const frost = rec.frost !== undefined ? clamp01(rec.frost) : 0;
  const beamEdge =
    rec.beamEdge !== undefined ? clamp01(rec.beamEdge) : defaultEdge;

  return {
    panRad: (rec.panDeg * Math.PI) / 180,
    tiltRad: (rec.tiltDeg * Math.PI) / 180,
    dimmer,
    colorA,
    colorB,
    splitMix,
    goboSlot: 0,
    goboAngle: 0,
    goboRpm: 0,
    prismFacets,
    prismSpread: (prismSpreadDeg * Math.PI) / 180,
    prismAngle,
    prismRpm,
    prismLinear,
    zoomRad: (Math.max(1.5, Math.min(140, beamDeg)) * Math.PI) / 180,
    focus: 0,
    frost,
    iris,
    beamEdge,
    strobeHz: rec.shutterMode === 2 ? rec.strobeRateHz : 0,
    strobeOn,
    shutterMode: rec.shutterMode,
    openDuty: duty,
    shutterAnchorMs: rec.shutterAnchorMs,
    ...(rec.pixels ? { pixels: rec.pixels } : {}),
  };
}
