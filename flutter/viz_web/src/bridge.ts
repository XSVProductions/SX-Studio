import {
  HAZE_PRESET_VALUES,
  isSafeFloorPlanUrl,
  type AimInteractionMode,
  type CameraPresetName,
  type CrowdDensityPreset,
  type FixtureKey,
  type FixturePosePatch,
  type FloorPlanSpec,
  type HazePreset,
  type InboundMessage,
  type LabelMode,
  type LedScreenMode,
  type LedScreenPattern,
  type LedScreenSpec,
  type LaserPattern,
  type MountKind,
  type OutboundMessage,
  type PackageTierSpec,
  type PreviewGhostItem,
  type RenderFormat,
  type RenderKind,
  type RenderStartOptions,
  type RequestedTier,
  type SceneEnvelope,
  type SetupToolKind,
  type VenueObjectSpec,
  type Vec3,
  type VenueSceneSpec,
  type VizMode,
} from './protocol';
import { validateScreenMediaUrl } from './scene/LedScreenSystem';

declare global {
  interface Window {
    chrome?: {
      webview?: {
        postMessage(message: string): void;
      };
    };
    webkit?: {
      messageHandlers?: {
        sx?: {
          postMessage(message: string): void;
        };
      };
    };
    sxViz?: {
      receive(raw: string | InboundMessage): void;
      getLastPerf?: () => unknown;
      getStats?: () => unknown;
      forceContextLoss?: () => void;
      setMockPhase?: (index: number | null) => void;
      setPreviewStates?: (
        statesByKey: Record<string, Partial<import('./protocol').FixtureDynamicState>>,
        snap?: boolean
      ) => void;
      setCameraPose?: (
        position: [number, number, number],
        target: [number, number, number]
      ) => void;
      setAimMode?: (enabled: boolean) => void;
      aimAtPoint?: (x: number, y: number, z: number) => void;
      nudgeAimPoint?: (
        key: 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'PageUp' | 'PageDown',
        fine?: boolean
      ) => unknown;
      confirmAimCalibration?: () => unknown;
      getAimState?: () => unknown;
      getCameraPose?: () => {
        position: [number, number, number];
        target: [number, number, number];
        fovDeg: number;
      } | null;
      setPlanView?: (enabled: boolean, animate?: boolean) => boolean;
      isPlanView?: () => boolean;
      setViewLayout?: (layout: 'single' | 'quad', activePane?: 'top' | 'front' | 'side' | 'perspective') => void;
      getViewLayout?: () => { layout: 'single' | 'quad'; activePane: 'top' | 'front' | 'side' | 'perspective'; phoneMode: boolean };
      getOrthoPaneState?: (pane: 'top' | 'front' | 'side') => { panU: number; panV: number; zoom: number } | null;
      captureSnapshot?: (triggerDownload?: boolean) => unknown;
      startRecording?: (fps?: number) => boolean;
      stopRecording?: () => Promise<unknown>;
      getLastMediaExport?: () => unknown;
      setPresentationMode?: (enabled: boolean) => void;
      setVenueObjects?: (objects: VenueObjectSpec[]) => void;
      setCrowdDensity?: (density: CrowdDensityPreset | number) => void;
      setScreens?: (screens: LedScreenSpec[]) => void;
      updateScreen?: (
        patch: import('./scene/LedScreenSystem').ScreenPatch
      ) => void;
      setAtmosphere?: (
        patch: import('./lighting/AtmosphereEffects').AtmospherePatch
      ) => void;
      startRender?: (options?: RenderStartOptions & { jobId?: string }) => Promise<unknown>;
      cancelRender?: () => void;
      getRenderState?: () => unknown;
      selectStructure?: (structureId: string | null) => void;
      selectObject?: (objectId: string | null) => void;
      nudgeSelected?: (
        key: 'ArrowUp' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'PageUp' | 'PageDown' | 'q' | 'e',
        mods?: { shift?: boolean; alt?: boolean }
      ) => unknown;
      frameSelected?: () => boolean;
      scrollZoom?: (deltaY: number, ndcX?: number, ndcY?: number) => unknown;
      getTransformReadout?: () => string;
      setKeysPanelCollapsed?: (collapsed: boolean) => void;
    };
  }
}

export type InboundHandler = (msg: InboundMessage) => void;

const VALID_PRESETS = new Set<CameraPresetName>([
  'home',
  'top',
  'front',
  'side',
  'fit',
]);

const VALID_TIERS = new Set<RequestedTier>([
  'auto',
  'lite',
  'balanced',
  'ultra',
]);

const VALID_HAZE_PRESETS = new Set<HazePreset>([
  'off',
  'light',
  'medium',
  'heavy',
]);

const VALID_CROWD_PRESETS = new Set<CrowdDensityPreset>([
  'off',
  'light',
  'medium',
  'packed',
]);

const VALID_LABEL_MODES = new Set<LabelMode>([
  'off',
  'name',
  'id',
  'address',
  'selected',
]);

const VALID_MODES = new Set<VizMode>(['live', 'setup']);
const VALID_SCREEN_MODES = new Set<LedScreenMode>([
  'pixels',
  'image',
  'video',
  'pattern',
]);
const VALID_SCREEN_PATTERNS = new Set<LedScreenPattern>([
  'spectrum',
  'wave',
  'bars',
  'grid',
  'logo',
]);
const VALID_LASER_PATTERNS = new Set<LaserPattern>(['fan', 'sheet', 'tunnel']);
const VALID_RENDER_KINDS = new Set<RenderKind>(['still', 'turntable', 'flythrough']);
const VALID_RENDER_FORMATS = new Set<RenderFormat>(['png', 'mp4', 'webm']);
const VALID_AIM_MODES = new Set<AimInteractionMode>(['live', 'point', 'calibrate']);
const VALID_TOOLS = new Set<SetupToolKind>(['select', 'move', 'rotate', 'aim']);
const VALID_MOUNTS = new Set<MountKind>([
  'hung',
  'upright',
  'floor',
  'side',
  'world',
]);

function isFiniteTuple3(v: unknown): v is [number, number, number] {
  return (
    Array.isArray(v) &&
    v.length === 3 &&
    typeof v[0] === 'number' &&
    typeof v[1] === 'number' &&
    typeof v[2] === 'number' &&
    Number.isFinite(v[0]) &&
    Number.isFinite(v[1]) &&
    Number.isFinite(v[2])
  );
}

function isFiniteTuple4(v: unknown): v is [number, number, number, number] {
  return (
    Array.isArray(v) &&
    v.length === 4 &&
    typeof v[0] === 'number' &&
    typeof v[1] === 'number' &&
    typeof v[2] === 'number' &&
    typeof v[3] === 'number' &&
    Number.isFinite(v[0]) &&
    Number.isFinite(v[1]) &&
    Number.isFinite(v[2]) &&
    Number.isFinite(v[3])
  );
}

/**
 * Validates whether a window 'message' event comes from the trusted same-origin parent iframe.
 */
export function isTrustedIframeEvent(
  eventSource: unknown,
  eventOrigin: string,
  selfWindow: unknown,
  parentWindow: unknown,
  selfOrigin: string
): boolean {
  if (!parentWindow || parentWindow === selfWindow) {
    return false;
  }
  if (eventSource !== parentWindow) {
    return false;
  }
  if (selfOrigin && selfOrigin !== 'null') {
    return eventOrigin === selfOrigin;
  }
  return true;
}

/**
 * Bidirectional JSON bridge between the 3D renderer page and Flutter host.
 *
 * Outbound priority:
 *   1. window.chrome.webview.postMessage(s) (WebView2)
 *   2. window.webkit.messageHandlers.sx.postMessage(s) (WKWebView)
 *   3. window.parent.postMessage(s, targetOrigin) (same-origin iframe)
 *
 * Inbound channels:
 *   - window.sxViz.receive(jsonString) (desktop native WebViews)
 *   - window 'message' event (restricted to same-origin window.parent)
 */
export class VizBridge {
  private readonly handlers = new Set<InboundHandler>();
  private readonly onMessageBound: (ev: MessageEvent) => void;
  private disposed = false;

  constructor() {
    this.onMessageBound = (ev: MessageEvent) => {
      if (this.disposed) return;
      if (
        !isTrustedIframeEvent(
          ev.source,
          ev.origin,
          window,
          window.parent,
          window.location.origin
        )
      ) {
        return;
      }
      this.handleRawInbound(ev.data);
    };

    window.addEventListener('message', this.onMessageBound);

    window.sxViz = {
      ...(window.sxViz ?? {}),
      receive: (raw: string | InboundMessage) => {
        if (this.disposed) return;
        this.handleRawInbound(raw);
      },
    };
  }

  public onMessage(handler: InboundHandler): () => void {
    this.handlers.add(handler);
    return () => {
      this.handlers.delete(handler);
    };
  }

  public send(msg: OutboundMessage): void {
    if (this.disposed) return;
    const payload = JSON.stringify(msg);
    try {
      const webview = window.chrome?.webview;
      if (webview && typeof webview.postMessage === 'function') {
        webview.postMessage(payload);
        return;
      }
      const webkitHandler = window.webkit?.messageHandlers?.sx;
      if (webkitHandler && typeof webkitHandler.postMessage === 'function') {
        webkitHandler.postMessage(payload);
        return;
      }
      if (
        window.parent &&
        typeof window.parent.postMessage === 'function' &&
        window.parent !== window
      ) {
        const origin =
          window.location.origin && window.location.origin !== 'null'
            ? window.location.origin
            : '*';
        window.parent.postMessage(payload, origin);
      }
    } catch (err) {
      console.error('[sxViz] bridge send failed:', err);
    }
  }

  public sendError(message: string): void {
    this.send({ type: 'error', message });
  }

  public dispose(): void {
    this.disposed = true;
    window.removeEventListener('message', this.onMessageBound);
    this.handlers.clear();
  }

  private handleRawInbound(raw: unknown): void {
    let parsed: unknown = raw;
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (!trimmed.startsWith('{')) return;
      try {
        parsed = JSON.parse(trimmed);
      } catch (err) {
        this.sendError(`Invalid JSON message: ${String(err)}`);
        return;
      }
    }

    const msg = validateInboundMessage(parsed);
    if (!msg) return;

    for (const handler of this.handlers) {
      try {
        handler(msg);
      } catch (err) {
        this.sendError(`Bridge handler error: ${String(err)}`);
      }
    }
  }
}

export function validateInboundMessage(value: unknown): InboundMessage | null {
  if (!value || typeof value !== 'object') return null;
  const obj = value as Record<string, unknown>;
  const type = obj.type;
  if (typeof type !== 'string') return null;

  switch (type) {
    case 'active.set': {
      if (typeof obj.active !== 'boolean') return null;
      return { type: 'active.set', active: obj.active };
    }
    case 'view.options': {
      const out: InboundMessage = { type: 'view.options' };
      if (
        typeof obj.tier === 'string' &&
        VALID_TIERS.has(obj.tier as RequestedTier)
      ) {
        out.tier = obj.tier as RequestedTier;
      }
      if (typeof obj.fpsCap === 'number' && Number.isFinite(obj.fpsCap)) {
        out.fpsCap = Math.max(0, Math.min(120, obj.fpsCap));
      }
      if (typeof obj.haze === 'boolean') {
        const preset: HazePreset = obj.haze ? 'medium' : 'off';
        out.hazePreset = preset;
        out.haze = HAZE_PRESET_VALUES[preset];
      } else if (typeof obj.haze === 'number' && Number.isFinite(obj.haze)) {
        out.haze = Math.max(0, Math.min(1, obj.haze));
      } else if (
        typeof obj.haze === 'string' &&
        VALID_HAZE_PRESETS.has(obj.haze as HazePreset)
      ) {
        const preset = obj.haze as HazePreset;
        out.hazePreset = preset;
        out.haze = HAZE_PRESET_VALUES[preset];
      }
      if (
        typeof obj.hazePreset === 'string' &&
        VALID_HAZE_PRESETS.has(obj.hazePreset as HazePreset)
      ) {
        const preset = obj.hazePreset as HazePreset;
        out.hazePreset = preset;
        out.haze = HAZE_PRESET_VALUES[preset];
      }
      if (typeof obj.ambient === 'number' && Number.isFinite(obj.ambient)) {
        out.ambient = Math.max(0, Math.min(1, obj.ambient));
      }
      if (typeof obj.exposure === 'number' && Number.isFinite(obj.exposure)) {
        out.exposure = Math.max(0.2, Math.min(3.0, obj.exposure));
      }
      if (typeof obj.labels === 'boolean') {
        out.labels = obj.labels;
      }
      if (
        typeof obj.labelMode === 'string' &&
        VALID_LABEL_MODES.has(obj.labelMode as LabelMode)
      ) {
        out.labelMode = obj.labelMode as LabelMode;
      }
      if (typeof obj.lineMode === 'boolean') {
        out.lineMode = obj.lineMode;
      }
      if (typeof obj.showPeople === 'boolean') {
        out.showPeople = obj.showPeople;
      }
      if (
        typeof obj.crowdDensity === 'string' &&
        VALID_CROWD_PRESETS.has(obj.crowdDensity as CrowdDensityPreset)
      ) {
        out.crowdDensity = obj.crowdDensity as CrowdDensityPreset;
      } else if (
        typeof obj.crowdDensity === 'number' &&
        Number.isFinite(obj.crowdDensity)
      ) {
        out.crowdDensity = Math.max(0, Math.min(1, obj.crowdDensity));
      }
      if (obj.layout === 'single' || obj.layout === 'quad') {
        out.layout = obj.layout;
      }
      if (
        obj.activePane === 'top' ||
        obj.activePane === 'front' ||
        obj.activePane === 'side' ||
        obj.activePane === 'perspective'
      ) {
        out.activePane = obj.activePane;
      }
      if (typeof obj.blind === 'boolean') {
        out.blind = obj.blind;
      }
      if (obj.hideWebControls && typeof obj.hideWebControls === 'object') {
        const hc = obj.hideWebControls as Record<string, unknown>;
        const hideOut: { haze?: boolean; aim?: boolean } = {};
        if (typeof hc.haze === 'boolean') hideOut.haze = hc.haze;
        if (typeof hc.aim === 'boolean') hideOut.aim = hc.aim;
        if (hideOut.haze !== undefined || hideOut.aim !== undefined) {
          out.hideWebControls = hideOut;
        }
      }
      return out;
    }
    case 'camera.preset': {
      if (typeof obj.name === 'string') {
        const trimmed = obj.name.trim();
        if (
          VALID_PRESETS.has(trimmed as CameraPresetName) ||
          (trimmed.length > 0 && trimmed.length <= 64 && /^[a-zA-Z0-9 _-]+$/.test(trimmed))
        ) {
          return { type: 'camera.preset', name: trimmed };
        }
      }
      return null;
    }
    case 'select.set': {
      if (!Array.isArray(obj.ids)) return null;
      const ids: FixtureKey[] = [];
      for (const item of obj.ids) {
        if (
          item &&
          typeof item === 'object' &&
          typeof (item as Record<string, unknown>).fixtureId === 'string'
        ) {
          const rec = item as Record<string, unknown>;
          const member =
            typeof rec.member === 'number' && Number.isFinite(rec.member)
              ? Math.max(0, Math.floor(rec.member))
              : 0;
          ids.push({ fixtureId: rec.fixtureId as string, member });
        }
      }
      return { type: 'select.set', ids };
    }
    case 'select.structure': {
      const structureId =
        typeof obj.structureId === 'string' && obj.structureId.trim().length > 0
          ? obj.structureId.trim()
          : null;
      return { type: 'select.structure', structureId };
    }
    case 'select.object': {
      const objectId =
        typeof obj.objectId === 'string' && obj.objectId.trim().length > 0
          ? obj.objectId.trim()
          : null;
      return { type: 'select.object', objectId };
    }
    case 'mode.set': {
      if (
        typeof obj.mode === 'string' &&
        VALID_MODES.has(obj.mode as VizMode)
      ) {
        return { type: 'mode.set', mode: obj.mode as VizMode };
      }
      return null;
    }
    case 'tool.set': {
      if (
        typeof obj.tool === 'string' &&
        VALID_TOOLS.has(obj.tool as SetupToolKind)
      ) {
        return { type: 'tool.set', tool: obj.tool as SetupToolKind };
      }
      return null;
    }
    case 'scene': {
      // Accepts a PROTOCOL.md SceneEnvelope pushed directly over the bridge
      if (obj.version === 1 && obj.scene && typeof obj.scene === 'object') {
        return {
          type: 'scene.load',
          envelope: obj as unknown as SceneEnvelope,
        };
      }
      return null;
    }
    case 'scene.load': {
      if (obj.envelope && typeof obj.envelope === 'object') {
        return {
          type: 'scene.load',
          envelope: obj.envelope as SceneEnvelope,
        };
      }
      if (obj.scene && typeof obj.scene === 'object') {
        const sc = obj.scene as Record<string, unknown>;
        if (sc.type === 'scene' && sc.version === 1 && sc.scene) {
          return {
            type: 'scene.load',
            envelope: sc as unknown as SceneEnvelope,
          };
        }
        if (sc.room && Array.isArray(sc.fixtures)) {
          return {
            type: 'scene.load',
            scene: obj.scene as VenueSceneSpec,
            revision: typeof obj.revision === 'number' ? obj.revision : undefined,
            patchRevision:
              typeof obj.patchRevision === 'number'
                ? obj.patchRevision
                : undefined,
          };
        }
      }
      return null;
    }
    case 'scene.patch': {
      const patches: FixturePosePatch[] = [];
      if (Array.isArray(obj.fixtures)) {
        for (const item of obj.fixtures) {
          if (!item || typeof item !== 'object') continue;
          const r = item as Record<string, unknown>;
          if (typeof r.fixtureId !== 'string') continue;
          const patch: FixturePosePatch = {
            fixtureId: r.fixtureId,
            member:
              typeof r.member === 'number' && Number.isFinite(r.member)
                ? Math.max(0, Math.floor(r.member))
                : 0,
          };
          if (isFiniteTuple3(r.position)) patch.position = r.position;
          if (isFiniteTuple4(r.rotation)) patch.rotation = r.rotation;
          if (
            typeof r.mount === 'string' &&
            VALID_MOUNTS.has(r.mount as MountKind)
          ) {
            patch.mount = r.mount as MountKind;
          }
          if (typeof r.parentId === 'string' || r.parentId === null) {
            patch.parentId = r.parentId;
          }
          if (
            typeof r.distanceAlongM === 'number' &&
            Number.isFinite(r.distanceAlongM)
          ) {
            patch.distanceAlongM = r.distanceAlongM;
          }
          if (typeof r.hiddenByRig === 'boolean') {
            patch.hiddenByRig = r.hiddenByRig;
          }
          if (typeof r.throwsLight === 'boolean') {
            patch.throwsLight = r.throwsLight;
          }
          if (typeof r.locked === 'boolean') {
            patch.locked = r.locked;
          }
          patches.push(patch);
        }
      }
      return {
        type: 'scene.patch',
        revision: typeof obj.revision === 'number' ? obj.revision : undefined,
        room:
          obj.room && typeof obj.room === 'object'
            ? (obj.room as Partial<VenueSceneSpec['room']>)
            : undefined,
        fixtures: patches,
      };
    }
    case 'preview.ghost': {
      if (!Array.isArray(obj.items)) return null;
      const items: PreviewGhostItem[] = [];
      for (const raw of obj.items) {
        if (!raw || typeof raw !== 'object') continue;
        const r = raw as Record<string, unknown>;
        if (!isFiniteTuple3(r.position) || !isFiniteTuple4(r.rotation)) {
          continue;
        }
        const mount: MountKind =
          typeof r.mount === 'string' && VALID_MOUNTS.has(r.mount as MountKind)
            ? (r.mount as MountKind)
            : 'hung';
        items.push({
          label: typeof r.label === 'string' ? r.label : undefined,
          position: r.position,
          rotation: r.rotation,
          mount,
        });
      }
      return { type: 'preview.ghost', items };
    }
    case 'stream.open': {
      if (typeof obj.streamPath !== 'string' || obj.streamPath.length === 0) {
        return null;
      }
      const version = typeof obj.version === 'number' ? obj.version : 1;
      return {
        type: 'stream.open',
        version,
        streamPath: obj.streamPath,
      };
    }
    case 'stream.close': {
      return { type: 'stream.close' };
    }
    case 'aim.set': {
      if (typeof obj.enabled !== 'boolean') return null;
      const out: InboundMessage = { type: 'aim.set', enabled: obj.enabled };
      if (obj.target === null) {
        out.target = null;
      } else if (isFiniteTuple3(obj.target)) {
        out.target = obj.target;
      }
      if (typeof obj.aimPath === 'string' && obj.aimPath.startsWith('/')) {
        out.aimPath = obj.aimPath;
      }
      if (
        typeof obj.mode === 'string' &&
        VALID_AIM_MODES.has(obj.mode as AimInteractionMode)
      ) {
        out.mode = obj.mode as AimInteractionMode;
      }
      if (typeof obj.label === 'string' && obj.label.trim().length > 0) {
        out.label = obj.label.trim().slice(0, 64);
      }
      if (
        typeof obj.nudgeStepM === 'number' &&
        Number.isFinite(obj.nudgeStepM) &&
        obj.nudgeStepM > 0
      ) {
        out.nudgeStepM = Math.max(0.01, Math.min(1.0, obj.nudgeStepM));
      }
      if (obj.calibrationActions === 'web' || obj.calibrationActions === 'host') {
        out.calibrationActions = obj.calibrationActions;
      }
      return out;
    }
    case 'media.snapshot': {
      return { type: 'media.snapshot' };
    }
    case 'media.record': {
      if (obj.action !== 'start' && obj.action !== 'stop') return null;
      const fps =
        typeof obj.fps === 'number' && Number.isFinite(obj.fps)
          ? Math.max(15, Math.min(30, obj.fps))
          : undefined;
      return { type: 'media.record', action: obj.action, fps };
    }
    case 'camera.path': {
      const action = obj.action;
      if (
        action !== 'addKey' &&
        action !== 'clear' &&
        action !== 'play' &&
        action !== 'stop' &&
        action !== 'setKeys'
      ) {
        return null;
      }
      const keys = Array.isArray(obj.keys)
        ? obj.keys
            .filter(
              (raw): raw is Record<string, unknown> =>
                Boolean(raw) && typeof raw === 'object'
            )
            .filter(
              (r) => isFiniteTuple3(r.position) && isFiniteTuple3(r.target)
            )
            .map((r) => ({
              position: r.position as [number, number, number],
              target: r.target as [number, number, number],
              fovDeg:
                typeof r.fovDeg === 'number' && Number.isFinite(r.fovDeg)
                  ? Math.max(15, Math.min(100, r.fovDeg))
                  : undefined,
              durationSec:
                typeof r.durationSec === 'number' &&
                Number.isFinite(r.durationSec)
                  ? Math.max(0.2, Math.min(60, r.durationSec))
                  : undefined,
            }))
        : undefined;
      return {
        type: 'camera.path',
        action,
        keys,
        loop: typeof obj.loop === 'boolean' ? obj.loop : undefined,
      };
    }
    case 'view.presentation': {
      if (typeof obj.enabled !== 'boolean') return null;
      return { type: 'view.presentation', enabled: obj.enabled };
    }
    case 'screen.set': {
      const out: InboundMessage = { type: 'screen.set' };
      if (typeof obj.screenId === 'string' && obj.screenId.trim().length > 0) {
        out.screenId = obj.screenId.trim();
      }
      if (
        typeof obj.mode === 'string' &&
        VALID_SCREEN_MODES.has(obj.mode as LedScreenMode)
      ) {
        out.mode = obj.mode as LedScreenMode;
      }
      if (
        typeof obj.pattern === 'string' &&
        VALID_SCREEN_PATTERNS.has(obj.pattern as LedScreenPattern)
      ) {
        out.pattern = obj.pattern as LedScreenPattern;
      }
      if (obj.mediaUrl === null) {
        out.mediaUrl = null;
      } else if (typeof obj.mediaUrl === 'string') {
        const safe = validateScreenMediaUrl(obj.mediaUrl);
        if (safe) out.mediaUrl = safe;
      }
      if (typeof obj.brightness === 'number' && Number.isFinite(obj.brightness)) {
        out.brightness = Math.max(0, Math.min(2.5, obj.brightness));
      }
      if (typeof obj.lightRoom === 'boolean') {
        out.lightRoom = obj.lightRoom;
      }
      if (Array.isArray(obj.pixels)) {
        const px: Vec3[] = [];
        for (const p of obj.pixels) {
          if (isFiniteTuple3(p)) px.push(p);
        }
        out.pixels = px;
      }
      if (Array.isArray(obj.screens)) {
        const screens: LedScreenSpec[] = [];
        for (const raw of obj.screens) {
          if (!raw || typeof raw !== 'object') continue;
          const r = raw as Record<string, unknown>;
          if (typeof r.id !== 'string' || !isFiniteTuple3(r.position)) continue;
          screens.push({
            id: r.id,
            name: typeof r.name === 'string' ? r.name : r.id,
            position: r.position,
            rotation: isFiniteTuple4(r.rotation) ? r.rotation : [0, 0, 0, 1],
            width:
              typeof r.width === 'number' && Number.isFinite(r.width)
                ? Math.max(0.4, r.width)
                : 4.0,
            height:
              typeof r.height === 'number' && Number.isFinite(r.height)
                ? Math.max(0.3, r.height)
                : 2.25,
            cols:
              typeof r.cols === 'number' && Number.isFinite(r.cols)
                ? Math.max(2, Math.min(256, Math.round(r.cols)))
                : 48,
            rows:
              typeof r.rows === 'number' && Number.isFinite(r.rows)
                ? Math.max(2, Math.min(128, Math.round(r.rows)))
                : 24,
            mode:
              typeof r.mode === 'string' &&
              VALID_SCREEN_MODES.has(r.mode as LedScreenMode)
                ? (r.mode as LedScreenMode)
                : 'pattern',
            pattern:
              typeof r.pattern === 'string' &&
              VALID_SCREEN_PATTERNS.has(r.pattern as LedScreenPattern)
                ? (r.pattern as LedScreenPattern)
                : 'spectrum',
            mediaUrl:
              typeof r.mediaUrl === 'string'
                ? validateScreenMediaUrl(r.mediaUrl)
                : null,
            brightness:
              typeof r.brightness === 'number' && Number.isFinite(r.brightness)
                ? Math.max(0, Math.min(2.5, r.brightness))
                : 1.35,
            lightRoom: typeof r.lightRoom === 'boolean' ? r.lightRoom : true,
            visible: typeof r.visible === 'boolean' ? r.visible : true,
          });
        }
        out.screens = screens;
      }
      return out;
    }
    case 'atmosphere.set': {
      const out: InboundMessage = { type: 'atmosphere.set' };
      const parseLevel = (val: unknown): number | undefined => {
        if (typeof val === 'boolean') return val ? 1 : 0;
        if (typeof val === 'number' && Number.isFinite(val)) {
          return Math.max(0, Math.min(1, val));
        }
        return undefined;
      };
      if (typeof obj.hazerAuto === 'boolean') out.hazerAuto = obj.hazerAuto;
      const hazerOut = parseLevel(obj.hazerOutput);
      if (hazerOut !== undefined) out.hazerOutput = hazerOut;
      const lowFog = parseLevel(obj.lowFog);
      if (lowFog !== undefined) out.lowFog = lowFog;
      const co2 = parseLevel(obj.co2);
      if (co2 !== undefined) out.co2 = co2;
      const sparkulars = parseLevel(obj.sparkulars);
      if (sparkulars !== undefined) out.sparkulars = sparkulars;
      const lasers = parseLevel(obj.lasers);
      if (lasers !== undefined) out.lasers = lasers;
      if (
        typeof obj.laserPattern === 'string' &&
        VALID_LASER_PATTERNS.has(obj.laserPattern as LaserPattern)
      ) {
        out.laserPattern = obj.laserPattern as LaserPattern;
      }
      if (isFiniteTuple3(obj.laserColor)) {
        out.laserColor = [
          Math.max(0, Math.min(1, obj.laserColor[0])),
          Math.max(0, Math.min(1, obj.laserColor[1])),
          Math.max(0, Math.min(1, obj.laserColor[2])),
        ];
      }
      return out;
    }
    case 'render.start': {
      const out: InboundMessage = { type: 'render.start' };
      if (typeof obj.jobId === 'string' && obj.jobId.trim().length > 0) {
        out.jobId = obj.jobId.trim().slice(0, 128);
      }
      if (
        typeof obj.kind === 'string' &&
        VALID_RENDER_KINDS.has(obj.kind as RenderKind)
      ) {
        out.kind = obj.kind as RenderKind;
      }
      if (typeof obj.width === 'number' && Number.isFinite(obj.width)) {
        out.width = Math.max(320, Math.min(3840, Math.round(obj.width)));
      }
      if (typeof obj.height === 'number' && Number.isFinite(obj.height)) {
        out.height = Math.max(240, Math.min(2160, Math.round(obj.height)));
      }
      if (typeof obj.samples === 'number' && Number.isFinite(obj.samples)) {
        out.samples = Math.max(4, Math.min(256, Math.round(obj.samples)));
      }
      if (typeof obj.durationSec === 'number' && Number.isFinite(obj.durationSec)) {
        out.durationSec = Math.max(1, Math.min(30, obj.durationSec));
      }
      if (typeof obj.fps === 'number' && Number.isFinite(obj.fps)) {
        out.fps = Math.max(12, Math.min(60, Math.round(obj.fps)));
      }
      if (
        typeof obj.format === 'string' &&
        VALID_RENDER_FORMATS.has(obj.format as RenderFormat)
      ) {
        out.format = obj.format as RenderFormat;
      }
      return out;
    }
    case 'render.cancel': {
      const out: InboundMessage = { type: 'render.cancel' };
      if (typeof obj.jobId === 'string' && obj.jobId.trim().length > 0) {
        out.jobId = obj.jobId.trim().slice(0, 128);
      }
      return out;
    }
    case 'floorplan.set': {
      if (obj.floorPlan === null) {
        return { type: 'floorplan.set', floorPlan: null };
      }
      if (!obj.floorPlan || typeof obj.floorPlan !== 'object') return null;
      const fp = obj.floorPlan as Record<string, unknown>;
      if (!isSafeFloorPlanUrl(fp.url)) return null;
      if (
        typeof fp.widthM !== 'number' ||
        !Number.isFinite(fp.widthM) ||
        typeof fp.lengthM !== 'number' ||
        !Number.isFinite(fp.lengthM)
      ) {
        return null;
      }
      const parsed: FloorPlanSpec = {
        imageRef: typeof fp.imageRef === 'string' ? fp.imageRef.trim().slice(0, 160) : '',
        url: fp.url.trim(),
        name: typeof fp.name === 'string' && fp.name.trim().length > 0 ? fp.name.trim().slice(0, 160) : 'Floor plan',
        imageWidth:
          typeof fp.imageWidth === 'number' && Number.isFinite(fp.imageWidth) && fp.imageWidth >= 1
            ? Math.round(fp.imageWidth)
            : undefined,
        imageHeight:
          typeof fp.imageHeight === 'number' && Number.isFinite(fp.imageHeight) && fp.imageHeight >= 1
            ? Math.round(fp.imageHeight)
            : undefined,
        widthM: Math.max(0.1, Math.min(500, fp.widthM)),
        lengthM: Math.max(0.1, Math.min(500, fp.lengthM)),
        offsetX:
          typeof fp.offsetX === 'number' && Number.isFinite(fp.offsetX)
            ? Math.max(-500, Math.min(500, fp.offsetX))
            : 0,
        offsetZ:
          typeof fp.offsetZ === 'number' && Number.isFinite(fp.offsetZ)
            ? Math.max(-500, Math.min(500, fp.offsetZ))
            : 0,
        rotationDeg:
          typeof fp.rotationDeg === 'number' && Number.isFinite(fp.rotationDeg)
            ? Math.max(-180, Math.min(180, fp.rotationDeg))
            : 0,
        opacity:
          typeof fp.opacity === 'number' && Number.isFinite(fp.opacity)
            ? Math.max(0.05, Math.min(1, fp.opacity))
            : 0.65,
        visible: fp.visible !== false,
        showInPresentation: fp.showInPresentation === true,
      };
      return { type: 'floorplan.set', floorPlan: parsed };
    }
    case 'floorplan.calibrate': {
      if (typeof obj.active !== 'boolean') return null;
      return { type: 'floorplan.calibrate', active: obj.active };
    }
    case 'view.packageTier': {
      let tierId: string | null = null;
      if (obj.tierId === null || obj.tierId === undefined) {
        tierId = null;
      } else if (typeof obj.tierId === 'string') {
        const trimmed = obj.tierId.trim();
        if (trimmed.length === 0) {
          tierId = null;
        } else if (trimmed.length <= 80 && /^[a-zA-Z0-9._-]+$/.test(trimmed)) {
          tierId = trimmed;
        } else {
          return null;
        }
      } else {
        return null;
      }
      const out: InboundMessage = { type: 'view.packageTier', tierId };
      if (Array.isArray(obj.tiers)) {
        const tiers: PackageTierSpec[] = [];
        for (const raw of obj.tiers.slice(0, 12)) {
          if (!raw || typeof raw !== 'object') continue;
          const r = raw as Record<string, unknown>;
          if (typeof r.id !== 'string' || typeof r.name !== 'string') continue;
          const id = r.id.trim();
          const name = r.name.trim();
          if (!id || id.length > 80 || !/^[a-zA-Z0-9._-]+$/.test(id) || !name) continue;
          tiers.push({ id, name: name.slice(0, 80) });
        }
        out.tiers = tiers;
      }
      return out;
    }
    default:
      return null;
  }
}
