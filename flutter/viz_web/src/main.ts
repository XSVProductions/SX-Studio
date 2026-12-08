import * as THREE from 'three';
import { VizBridge } from './bridge';
import {
  parseVizQueryConfig,
  shouldCollapseKeysByDefault,
  stripTicketFromUrl,
} from './config';
import { canUseWasdCameraSlide, routeVizKeyDown } from './tools/KeyRouter';
import { AtmosphereEffects, type AtmospherePatch } from './lighting/AtmosphereEffects';
import { FloorReflector } from './lighting/FloorReflector';
import {
  OfflinePathTracer,
  type OfflineRenderResult,
} from './lighting/OfflinePathTracer';
import {
  computeCinematicPostParams,
  PostPipeline,
} from './lighting/PostPipeline';
import {
  computeFloorBounceLight,
  computeWallRadiosity,
  StageLightSystem,
} from './lighting/StageLightSystem';
import { VolumetricBeams } from './lighting/VolumetricBeams';
import {
  createMockVenueSpec,
  MOCK_PHASE_NAMES,
  MockShowAnimator,
} from './mock';
import {
  adaptSceneEnvelope,
  createDefaultFixtureState,
  crowdValueToPreset,
  fixtureKeyString,
  HAZE_PRESET_VALUES,
  hazeValueToPreset,
  pruneSelectionForScene,
  resolveFixtureRecordToState,
  type AimInteractionMode,
  type AimSolvedFixture,
  type CameraPresetName,
  type CrowdDensityPreset,
  type FixtureDynamicState,
  type FixtureKey,
  type HazePreset,
  type HostMode,
  type InboundMessage,
  type LabelMode,
  type LedScreenSpec,
  type PackageTierSpec,
  type PerfMessage,
  type QualityTier,
  type RenderFormat,
  type RenderKind,
  type RenderStartOptions,
  type RequestedTier,
  type SetupToolKind,
  type VenueObjectSpec,
  type VenueSceneSpec,
  type ViewLayoutMode,
  type ViewPaneId,
  type VizMode,
} from './protocol';
import {
  clientToPaneNdc,
  isPhoneQuadViewport,
  QuadViewController,
  type OrthoPaneId,
} from './tools/QuadView';
import { pickAutoTier, type GpuCapabilities } from './quality';
import { Fallback2D } from './scene/Fallback2D';
import { FixtureRig } from './scene/FixtureRig';
import { VenueObjectsManager } from './scene/VenueObjects';
import { LedScreenSystem, resolveVenueScreens, type ScreenPatch } from './scene/LedScreenSystem';
import {
  createVenueEnvironmentMap,
  shouldShowVenuePeople,
  VenueScene,
} from './scene/VenueScene';
import { VizStreamClient } from './stream';
import {
  AimTool,
  serializeAimRequest,
  solveHungAimAngles,
  type AimHitResult,
  type AimNudgeKey,
} from './tools/AimTool';
import { CameraRig } from './tools/CameraRig';
import {
  evaluatePresentationOrbit,
  FlythroughRig,
} from './tools/FlythroughRig';
import { FixturePicker } from './tools/picking';
import { RecorderTools } from './tools/RecorderTools';
import {
  formatTransformReadoutText,
  SetupTools,
  type AttachedTargetRef,
  type LiveTransformReadout,
  type NudgeKey,
} from './tools/SetupTools';

const DEFAULT_FPS_CAP: Record<QualityTier, number> = {
  lite: 30,
  balanced: 30,
  ultra: 30,
};

const MAX_DPR: Record<QualityTier, number> = {
  lite: 1.25,
  balanced: 1.5,
  ultra: 2.0,
};

function probeCapabilities(gl: WebGL2RenderingContext): GpuCapabilities {
  let rendererStr = String(gl.getParameter(gl.RENDERER) ?? 'WebGL2');
  const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
  if (debugExt) {
    const unmasked = gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL);
    if (typeof unmasked === 'string' && unmasked.trim().length > 0) {
      rendererStr = unmasked.trim();
    }
  }
  const maxTextureUnits = Number(
    gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) ?? 16
  );
  const maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) ?? 4096);
  const halfFloatRenderTarget = Boolean(
    gl.getExtension('EXT_color_buffer_float') ||
      gl.getExtension('EXT_color_buffer_half_float')
  );
  const anisoExt = gl.getExtension('EXT_texture_filter_anisotropic');
  const maxAnisotropy = anisoExt
    ? Number(gl.getParameter(anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) ?? 1)
    : 1;

  return {
    webgl2: true,
    renderer: rendererStr,
    maxTextureUnits,
    maxTextureSize,
    maxAnisotropy,
    halfFloatRenderTarget,
  };
}

function resolveAutoTierForBrowser(
  caps: GpuCapabilities,
  host: HostMode
): QualityTier {
  const coarsePointer =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse)').matches
      : false;
  return pickAutoTier(caps, {
    userAgent: navigator.userAgent || '',
    viewportWidth: window.innerWidth || 0,
    viewportHeight: window.innerHeight || 0,
    screenWidth: window.screen?.width,
    screenHeight: window.screen?.height,
    coarsePointer,
    host,
  });
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(
    sorted.length - 1,
    Math.max(0, Math.floor((sorted.length - 1) * p))
  );
  return sorted[idx];
}

class VizApp {
  private readonly bridge = new VizBridge();
  private readonly canvas3d: HTMLCanvasElement;
  private readonly canvas2d: HTMLCanvasElement;
  private readonly labelsEl: HTMLElement | null;
  private readonly quadOverlayEl: HTMLElement | null;
  private readonly quadPhoneBarEl: HTMLElement | null;
  private readonly fallback2d: Fallback2D;
  private readonly hazeBarEl: HTMLElement | null;
  private readonly aimReadoutEl: HTMLElement | null;
  private readonly transformLabelEl: HTMLElement | null;
  private readonly gizmoTooltipEl: HTMLElement | null;
  private readonly keysPanelEl: HTMLElement | null;
  private readonly calibrationOverlayEl: HTMLElement | null;
  private readonly statusPillEl: HTMLElement | null;
  private readonly mediaBarEl: HTMLElement | null;
  private readonly pathPopoverEl: HTMLElement | null;
  private readonly renderPopoverEl: HTMLElement | null;
  private readonly renderModalEl: HTMLElement | null;
  private readonly renderPreviewCanvas: HTMLCanvasElement | null;
  private readonly renderBarEl: HTMLElement | null;
  private readonly renderMetaEl: HTMLElement | null;
  private readonly renderBadgeEl: HTMLElement | null;
  private readonly renderCancelBtn: HTMLButtonElement | null;
  private readonly recPillEl: HTMLElement | null;
  private readonly hudEl: HTMLElement | null;
  private readonly stream: VizStreamClient;
  private readonly flythrough = new FlythroughRig();
  private readonly recorder: RecorderTools;
  private offlineTracer: OfflinePathTracer | null = null;
  private renderPopoverOpen = false;
  private renderOptKind: RenderKind = 'still';
  private renderOptRes: '720p' | '1080p' | '4k' = '1080p';
  private renderOptSamples = 48;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private envMap: THREE.Texture | null = null;
  private venue: VenueScene | null = null;
  private venueObjects: VenueObjectsManager | null = null;
  private ledScreens: LedScreenSystem | null = null;
  private rig: FixtureRig | null = null;
  private lightSystem: StageLightSystem | null = null;
  private beams: VolumetricBeams | null = null;
  private atmosphere: AtmosphereEffects | null = null;
  private floorReflector: FloorReflector | null = null;
  private post: PostPipeline | null = null;
  private cameraRig: CameraRig | null = null;
  private quadView: QuadViewController | null = null;
  private viewLayout: ViewLayoutMode = 'single';
  private activePane: ViewPaneId = 'perspective';
  private lastReportedPhoneMode: boolean | null = null;
  private readonly prevCamPos = new THREE.Vector3();
  private readonly camDeltaVec = new THREE.Vector3();
  private readonly camRightVec = new THREE.Vector3();
  private readonly camUpVec = new THREE.Vector3();
  private hasPrevCamPos = false;
  private picker: FixturePicker | null = null;
  private setupTools: SetupTools | null = null;
  private aimTool: AimTool | null = null;
  private aimMode = false;
  private aimInteractionMode: AimInteractionMode = 'live';
  private aimPointLabel = '';
  private calibrationFine = false;
  private lastAimSolved: AimSolvedFixture[] = [];
  private aimEndpoint: string | null = null;
  private windowTicket: string | null = null;
  private windowSelectionTimer: number | null = null;
  private windowSelectionEdit = 0;
  private windowSelectionWrite = Promise.resolve();
  private windowAimBusy = false;
  private readonly aimPreviewOverrides = new Map<
    string,
    { panRad: number; tiltRad: number }
  >();

  private currentSceneSpec: VenueSceneSpec;
  private mockAnimator: MockShowAnimator | null = null;
  private readonly liveStates = new Map<string, FixtureDynamicState>();
  private useMockAnimation = false;

  private caps: GpuCapabilities = {
    webgl2: false,
    renderer: 'none',
    maxTextureUnits: 0,
    maxTextureSize: 0,
    maxAnisotropy: 1,
    halfFloatRenderTarget: false,
  };

  private tier: QualityTier = 'balanced';
  private fpsCapOverride: number | null = null;
  private haze = HAZE_PRESET_VALUES.medium;
  private hazePreset: HazePreset = 'medium';
  private crowdDensityPreset: CrowdDensityPreset = 'off';
  private showPeopleOption = true;
  private ambient = 0.5;
  private exposure = 1.12;
  private labelMode: LabelMode = 'off';
  private lineMode = false;
  private mode: VizMode = 'live';
  private tool: SetupToolKind = 'select';
  private selectedIds: FixtureKey[] = [];
  private selectedStructureId: string | null = null;
  private selectedObjectId: string | null = null;
  private keysPanelCollapsed = false;
  private transformLabelTimer: number | null = null;
  private shadowRefreshTimer: number | null = null;
  private lastTransformReadoutText = '';
  private readonly pressedMoveKeys = new Set<string>();
  private shiftHeld = false;
  private readonly dblClickRaycaster = new THREE.Raycaster();
  private readonly dblClickNdc = new THREE.Vector2();

  private active = true;
  private contextLost = false;
  private pendingResize = false;
  private rafId: number | null = null;
  private lastTickMs = 0;
  private lastRenderMs = 0;
  private elapsedSec = 0;

  private perfWindowStartMs = 0;
  private perfFrameCount = 0;
  private perfFrameTimes: number[] = [];
  private lastDrawCalls = 0;
  private lastPerf: PerfMessage | null = null;
  private lastPickedLabel = 'none';

  private readonly hostMode: HostMode;
  private readonly showStandaloneHud: boolean;
  private readonly showHazeBar: boolean;
  private readonly showMediaBar: boolean;
  private hideWebHaze = false;
  private hideWebAim = false;
  private calibrationActionsOwner: 'web' | 'host' = 'web';
  private readonly initialStreamPath: string | null;
  private hudMetaEl: HTMLElement | null = null;
  private hudHazeInput: HTMLInputElement | null = null;
  private sceneFog: THREE.FogExp2 | null = null;
  private presentationMode = false;
  private presentationElapsedSec = 0;
  private pathPopoverOpen = false;
  private toastTimer: number | null = null;
  private resizeRafId: number | null = null;
  private postResizeTimer: number | null = null;
  private lastResizeAtMs = 0;
  private lastCssW = 0;
  private lastCssH = 0;
  private lastDpr = 0;
  private resizeCount = 0;
  private statusText = '';
  private statusTone: 'neutral' | 'live' | 'warn' = 'neutral';
  private tierBarEl: HTMLElement | null = null;
  private fpCalibBannerEl: HTMLElement | null = null;
  private packageTiers: PackageTierSpec[] = [];
  private activePackageTierId: string | null = null;
  private floorPlanCalibrating = false;
  private floorPlanPointA: [number, number] | null = null;
  private floorPlanPointB: [number, number] | null = null;
  private readonly floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private readonly floorHitVec = new THREE.Vector3();

  constructor() {
    const config = parseVizQueryConfig(window.location.search);
    this.hostMode = config.host;
    this.showStandaloneHud = config.standaloneHud;
    this.showHazeBar = config.showHazeBar;
    this.showMediaBar = config.showMediaBar;
    this.fpsCapOverride = config.initialFpsCap;
    this.useMockAnimation = config.mock;
    this.initialStreamPath = config.initialStreamPath;
    if (this.hostMode === 'window' && this.initialStreamPath) {
      this.windowTicket = new URL(this.initialStreamPath, window.location.origin).searchParams.get('ticket');
      if (this.windowTicket) this.aimEndpoint = '/api/viz/aim';
    } else if (config.aimRoute) {
      this.aimEndpoint = config.aimRoute;
    }

    if (this.hostMode === 'dock') {
      document.body.classList.add('host-dock');
    } else if (this.hostMode === 'window') {
      document.body.classList.add('host-window');
    }
    const isEmbeddedHost =
      this.hostMode === 'iframe' || this.hostMode === 'webview';
    this.hideWebAim = isEmbeddedHost;
    this.calibrationActionsOwner = isEmbeddedHost ? 'host' : 'web';

    // Scrub one-time ticket from browser address bar immediately after parsing
    if (this.initialStreamPath) {
      try {
        const cleaned = stripTicketFromUrl(window.location.href);
        if (cleaned !== window.location.href && window.history?.replaceState) {
          window.history.replaceState(null, '', cleaned);
        }
      } catch {
        // Ignore history restrictions in sandboxed environments
      }
    }

    this.canvas3d = document.getElementById('viz-canvas-3d') as HTMLCanvasElement;
    this.canvas2d = document.getElementById('viz-canvas-2d') as HTMLCanvasElement;
    this.labelsEl = document.getElementById('viz-labels');
    this.quadOverlayEl = document.getElementById('viz-quad-overlay');
    this.quadPhoneBarEl = document.getElementById('viz-quad-phone-bar');
    this.hazeBarEl = document.getElementById('viz-haze-bar');

    if (this.hostMode !== 'dock') {
      try {
        const savedLayout = window.localStorage?.getItem('sx_viz_layout');
        if (savedLayout === 'quad' || savedLayout === 'single') {
          this.viewLayout = savedLayout;
        }
        const savedPane = window.localStorage?.getItem('sx_viz_pane');
        if (
          savedPane === 'top' ||
          savedPane === 'front' ||
          savedPane === 'side' ||
          savedPane === 'perspective'
        ) {
          this.activePane = savedPane;
        }
      } catch {
        // Ignore restricted storage
      }
    }
    this.buildQuadPhoneBar();
    this.aimReadoutEl = document.getElementById('viz-aim-readout');
    this.transformLabelEl = document.getElementById('viz-transform-label');
    this.gizmoTooltipEl = document.getElementById('viz-gizmo-tooltip');
    this.keysPanelEl = document.getElementById('viz-keys-panel');
    this.calibrationOverlayEl = document.getElementById('viz-calibration-overlay');
    this.statusPillEl = document.getElementById('viz-status-pill');

    try {
      const savedKeys = window.localStorage?.getItem('sx_viz_keys_collapsed');
      this.keysPanelCollapsed = shouldCollapseKeysByDefault(
        savedKeys,
        window.innerWidth || 1280
      );
    } catch {
      this.keysPanelCollapsed = shouldCollapseKeysByDefault(
        null,
        window.innerWidth || 1280
      );
    }
    this.mediaBarEl = document.getElementById('viz-media-bar');
    this.pathPopoverEl = document.getElementById('viz-path-popover');
    this.renderPopoverEl = document.getElementById('viz-render-popover');
    this.renderModalEl = document.getElementById('viz-render-modal');
    this.renderPreviewCanvas = document.getElementById(
      'viz-render-preview'
    ) as HTMLCanvasElement | null;
    this.renderBarEl = document.getElementById('viz-render-bar');
    this.renderMetaEl = document.getElementById('viz-render-meta');
    this.renderBadgeEl = document.getElementById('viz-render-badge');
    this.renderCancelBtn = document.getElementById(
      'viz-render-cancel'
    ) as HTMLButtonElement | null;
    this.recPillEl = document.getElementById('viz-rec-pill');
    this.hudEl = document.getElementById('viz-standalone-hud');

    if (this.renderCancelBtn) {
      this.renderCancelBtn.onclick = () => {
        if (this.offlineTracer?.isRunning()) {
          this.cancelOfflineRender();
        } else {
          this.hideRenderModal();
        }
      };
    }

    this.recorder = new RecorderTools({
      onExportChunk: (chunk) => {
        this.bridge.send(chunk);
      },
      onStatusChanged: (recording, elapsedSec, mimeType) => {
        this.bridge.send({
          type: 'media.status',
          recording,
          elapsedSec: Number(elapsedSec.toFixed(2)),
          mimeType,
        });
        this.updateRecordingUi(recording, elapsedSec);
      },
      onError: (message) => {
        this.bridge.sendError(message);
        this.showTransientToast(message);
      },
    });

    this.fallback2d = new Fallback2D(
      this.canvas2d,
      document.getElementById('viz-fallback-banner'),
      document.getElementById('viz-fallback-text')
    );
    this.fallback2d.setOnPick((fixtureId, member, additive) => {
      this.handleFixturePicked(fixtureId, member, additive);
    });

    this.stream = new VizStreamClient({
      onStatus: (state, source, message) => {
        this.updateStatusPill(state, source, message);
        if (state === 'disconnected' && this.windowTicket) {
          if (this.windowSelectionTimer !== null) window.clearInterval(this.windowSelectionTimer);
          this.windowSelectionTimer = null;
          this.active = false;
          this.stopLoop();
          this.picker?.setEnabled(false);
        }
        this.bridge.send({
          type: 'stream.status',
          state,
          source,
          message,
          lastFrameAgeMs: this.stream.getLastFrameAgeMs(),
        });
      },
      onScene: (envelope) => {
        this.useMockAnimation = false;
        const adapted = adaptSceneEnvelope(envelope);
        this.loadScene(adapted, true);
        if (this.windowTicket && this.windowSelectionTimer === null) {
          void this.readWindowSelection();
          this.windowSelectionTimer = window.setInterval(() => void this.readWindowSelection(), 2000);
        }
      },
      onTicketNeeded: () => {
        this.bridge.send({ type: 'stream.ticketNeeded' });
      },
      onError: (message) => {
        this.bridge.sendError(message);
      },
    });

    this.bridge.onMessage((msg) => this.handleInbound(msg));

    this.currentSceneSpec = createMockVenueSpec();
    this.fallback2d.setScene(this.currentSceneSpec);
    if (this.useMockAnimation) {
      this.mockAnimator = new MockShowAnimator(this.currentSceneSpec.fixtures);
    }

    try {
      this.initWebGL(config.requestedTier, this.currentSceneSpec);
    } catch (err) {
      this.fallbackTo2DOnFailure(
        `3D initialization failed: ${err instanceof Error ? err.message : String(err)}`
      );
    }

    window.addEventListener('resize', () => this.onWindowResize());
    if (typeof ResizeObserver !== 'undefined') {
      const rootEl = document.getElementById('viz-root') ?? this.canvas3d;
      const ro = new ResizeObserver(() => this.onWindowResize());
      ro.observe(rootEl);
    }

    window.sxViz = {
      ...window.sxViz!,
      getLastPerf: () => this.lastPerf,
      getStats: () => ({
        host: this.hostMode,
        tier: this.tier,
        active: this.active,
        mode: this.mode,
        tool: this.tool,
        haze: this.haze,
        hazePreset: this.hazePreset,
        aimMode: this.aimMode,
        aimTarget: this.aimTool?.getTarget() ?? null,
        selectedCount: this.selectedIds.length,
        contextLost: this.contextLost,
        rafRunning: this.rafId !== null,
        fpsCap: this.getEffectiveFpsCap(),
        capabilities: this.caps,
        lastPerf: this.lastPerf,
        fixtureCount: this.currentSceneSpec.fixtures.length,
        shaftInstances: this.beams?.getLastShaftInstanceCount() ?? 0,
        streamConnected: this.stream.isConnected(),
        blind: this.stream.isBlind(),
        useMockAnimation: this.useMockAnimation,
        hasInitialStream: this.initialStreamPath !== null,
        resizeCount: this.resizeCount,
        phase: this.mockAnimator?.getCurrentPhaseName() ?? 'live',
        recording: this.recorder.isRecording(),
        presentationMode: this.presentationMode,
        planView: Boolean(this.cameraRig?.isPlanView()),
        flythroughPlaying: this.flythrough.isPlaying(),
        flythroughKeys: this.flythrough.getKeyCount(),
        objectCount: this.venueObjects?.getObjectCount() ?? 0,
        loadedExternalCount: this.venueObjects?.getLoadedExternalCount() ?? 0,
        pendingObjectLoads: this.venueObjects?.getPendingLoads() ?? 0,
        crowdDensity: this.crowdDensityPreset,
        crowdCount: this.venueObjects?.getCrowdInstanceCount() ?? 0,
        mirrorBallCount: this.venueObjects?.getMirrorBallCount() ?? 0,
        mirrorBallSparkles: this.venueObjects?.getActiveSparkleCount() ?? 0,
        ledScreens: this.ledScreens?.getStats() ?? null,
        atmosphere: this.atmosphere?.getStats() ?? null,
        gdtf: this.rig?.getGdtfStats() ?? null,
      }),
      forceContextLoss: () => this.triggerTestContextLoss(),
      setMockPhase: (phase: number | null) => {
        this.mockAnimator?.setPinnedPhase(phase);
        this.updateHudActiveButtons();
      },
      setPreviewStates: (
        statesByKey: Record<string, Partial<FixtureDynamicState>>,
        snap = true
      ) => {
        this.useMockAnimation = false;
        this.liveStates.clear();
        for (const [k, partial] of Object.entries(statesByKey)) {
          this.liveStates.set(k, {
            ...createDefaultFixtureState(),
            ...partial,
          });
        }
        if (snap && this.rig) {
          this.rig.update(0, this.liveStates, true);
        }
      },
      setCameraPose: (
        position: [number, number, number],
        target: [number, number, number]
      ) => {
        if (!this.cameraRig) return;
        this.flythrough.stop();
        this.cameraRig.setPoseImmediate(position, target);
      },
      setAimMode: (enabled: boolean) => {
        this.setAimMode(enabled);
      },
      aimAtPoint: (x: number, y: number, z: number) => {
        const hit: AimHitResult = {
          target: [x, y, z],
          normal: y > 0.2 ? [0, 0, -1] : [0, 1, 0],
          surface: y > 0.2 ? 'wall' : 'floor',
          objectName: this.aimPointLabel || 'ManualTarget',
        };
        this.aimTool?.setTarget(hit.target, hit.normal, hit.surface);
        this.handleAimHit(hit, true, false);
      },
      nudgeAimPoint: (key: AimNudgeKey, fine = false) =>
        this.aimTool?.nudgeTarget(key, fine, this.venue?.getRoomBounds()) ?? null,
      confirmAimCalibration: () => this.emitCalibrationAction('confirm'),
      getAimState: () => ({
        enabled: this.aimMode,
        mode: this.aimInteractionMode,
        label: this.aimPointLabel,
        target: this.aimTool?.getTarget() ?? null,
        offsetM: this.aimTool?.getCalibrationOffset() ?? [0, 0, 0],
        solvedCount: this.lastAimSolved.length,
        inRangeCount: this.lastAimSolved.filter((s) => s.inRange).length,
      }),
      getCameraPose: () => this.cameraRig?.getPose() ?? null,
      setPlanView: (enabled: boolean, animate = true) =>
        this.setPlanView(enabled, animate),
      isPlanView: () => Boolean(this.cameraRig?.isPlanView()),
      setViewLayout: (layout: ViewLayoutMode, activePane?: ViewPaneId) =>
        this.setViewLayout(layout, activePane, true),
      getViewLayout: () => ({
        layout: this.viewLayout,
        activePane: this.activePane,
        phoneMode: this.isQuadPhoneMode(),
      }),
      getOrthoPaneState: (pane: OrthoPaneId) =>
        this.quadView?.getPaneState(pane) ?? null,
      captureSnapshot: (triggerDownload = true) =>
        this.captureSnapshotNow(triggerDownload),
      startRecording: (fps?: number) => this.startVideoRecording(fps),
      stopRecording: () => this.stopVideoRecording(),
      getLastMediaExport: () => this.recorder.getLastExport(),
      setPresentationMode: (enabled: boolean) =>
        this.setPresentationMode(enabled),
      setVenueObjects: (objects: VenueObjectSpec[]) => {
        this.currentSceneSpec = { ...this.currentSceneSpec, objects };
        this.loadVenueObjects(this.currentSceneSpec);
      },
      setCrowdDensity: (density: CrowdDensityPreset | number) => {
        this.setCrowdDensity(density);
      },
      setScreens: (screens: LedScreenSpec[]) => {
        this.currentSceneSpec = { ...this.currentSceneSpec, screens };
        this.loadVenueObjects(this.currentSceneSpec);
      },
      updateScreen: (patch: ScreenPatch) => {
        this.ledScreens?.applyPatch(patch);
      },
      setAtmosphere: (patch: AtmospherePatch) => {
        this.atmosphere?.applyPatch(patch);
        this.updateHazeBarButtons();
      },
      startRender: (options?: RenderStartOptions & { jobId?: string }) =>
        this.startOfflineRender(options),
      cancelRender: () => this.cancelOfflineRender(),
      getRenderState: () =>
        this.offlineTracer?.getState() ?? {
          running: false,
          jobId: null,
          lastProgress: null,
        },
      selectStructure: (structureId: string | null) => {
        this.selectStructureById(structureId, false);
      },
      selectObject: (objectId: string | null) => {
        this.selectObjectById(objectId, false);
      },
      nudgeSelected: (key: NudgeKey, mods?: { shift?: boolean; alt?: boolean }) =>
        this.setupTools?.nudgeSelected(key, mods) ?? null,
      frameSelected: () => this.frameSelectedItem(),
      scrollZoom: (deltaY: number, ndcX = 0, ndcY = 0) => {
        this.cameraRig?.zoomThrough(deltaY, ndcX, ndcY);
        return this.cameraRig?.getPose() ?? null;
      },
      getTransformReadout: () => this.lastTransformReadoutText,
      setKeysPanelCollapsed: (collapsed: boolean) => {
        this.setKeysPanelCollapsed(collapsed);
      },
    };

    this.buildHazeBar();
    this.buildMediaBar();
    this.buildKeysPanel();
    this.buildCalibrationOverlay();
    if (this.showStandaloneHud) {
      this.buildStandaloneHud();
    }

    // Ensure clicking the 3D canvas always gives it keyboard focus (WebView2 + popped-out window)
    this.canvas3d.addEventListener(
      'pointerdown',
      (ev) => {
        this.focusCanvasForKeys();
        if (this.floorPlanCalibrating && ev.button === 0) {
          this.handleFloorPlanCalibrateClick(ev);
        }
      },
      { capture: true }
    );
    this.bindSetupAndCameraShortcuts();
    this.canvas3d.addEventListener('dblclick', (ev) => {
      if (this.presentationMode) {
        this.setPresentationMode(false);
        return;
      }
      if (this.mode === 'setup' && !this.aimMode) {
        this.handleSetupDoubleClick(ev);
      }
    });
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && this.presentationMode) {
        // Only exit if browser fullscreen was actively exited after being entered
        this.updateChromeVisibility();
      }
    });

    this.bridge.send({
      type: 'ready',
      webgl2: this.caps.webgl2 && !this.contextLost,
      renderer: this.caps.renderer,
      maxTextureUnits: this.caps.maxTextureUnits,
      tier: this.tier,
    });

    if (this.initialStreamPath && !this.useMockAnimation) {
      this.stream.open(this.initialStreamPath);
    }

    this.startLoop();
  }

  private initWebGL(
    requestedTier: RequestedTier,
    venueSpec: VenueSceneSpec
  ): void {
    const gl = this.canvas3d.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: true,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    });

    if (!gl) {
      this.fallbackTo2DOnFailure('WebGL2 is not available on this device');
      return;
    }

    this.caps = probeCapabilities(gl);
    this.tier =
      requestedTier === 'auto'
        ? resolveAutoTierForBrowser(this.caps, this.hostMode)
        : requestedTier;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas3d,
      context: gl,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = false;
    this.renderer.info.autoReset = false;
    this.renderer.setClearColor(0x101520, 1);

    this.canvas3d.addEventListener(
      'webglcontextlost',
      (ev) => {
        ev.preventDefault();
        this.handleContextLost('WebGL GPU context was lost');
      },
      false
    );

    this.canvas3d.addEventListener(
      'webglcontextrestored',
      () => {
        this.handleContextRestored();
      },
      false
    );

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x080b11);
    this.sceneFog = new THREE.FogExp2(0x080c14, 0.0055);
    this.scene.fog = this.sceneFog;
    this.updateAtmosphericFog();
    this.envMap = createVenueEnvironmentMap(this.renderer);
    this.scene.environment = this.envMap;
    this.scene.environmentIntensity = 0.16 + this.ambient * 0.18;

    this.venue = new VenueScene(venueSpec, this.tier);
    this.venue.setAmbient(this.ambient);
    this.syncVenuePeopleVisibility();
    this.scene.add(this.venue.group);

    this.rig = new FixtureRig(this.labelsEl, () => {
      if (this.venue) this.venue.sceneVersion++;
      this.lightSystem?.shadowAtlas.invalidateAll();
    });
    this.rig.loadFixtures(venueSpec.fixtures);
    this.rig.setLabelMode(this.labelMode);
    this.scene.add(this.rig.group);

    this.lightSystem = new StageLightSystem(this.caps.maxAnisotropy);
    this.lightSystem.patchMaterials(this.venue.stageMaterials);

    this.venueObjects = new VenueObjectsManager({
      onPatchMaterials: (mats) => this.lightSystem?.patchMaterials(mats),
      onContentChanged: () => {
        if (this.venue) {
          this.venue.sceneVersion++;
        }
        this.lightSystem?.shadowAtlas.invalidateAll();
      },
    });
    this.scene.add(this.venueObjects.group);
    this.scene.add(this.venueObjects.effectsGroup);
    this.ledScreens = new LedScreenSystem({
      onPatchMaterials: (mats) => this.lightSystem?.patchMaterials(mats),
      onContentChanged: () => {
        if (this.venue) this.venue.sceneVersion++;
        this.lightSystem?.shadowAtlas.invalidateAll();
      },
    });
    this.scene.add(this.ledScreens.group);
    this.scene.add(this.ledScreens.lightsGroup);
    this.loadVenueObjects(venueSpec);
    if (venueSpec.crowdDensity !== undefined) {
      this.setCrowdDensity(venueSpec.crowdDensity);
    }

    this.beams = new VolumetricBeams(this.lightSystem);
    this.beams.setRoomBounds(this.venue.getRoomBounds());
    this.beams.setHaze(this.haze);
    this.beams.setLineMode(this.lineMode);
    this.scene.add(this.beams.group);

    this.atmosphere = new AtmosphereEffects({
      onPatchMaterials: (mats) => this.lightSystem?.patchMaterials(mats),
      onHazeDriven: (hazeDensity) => {
        this.setHazeDensity(hazeDensity, undefined, false, true);
      },
      onHazerStateChanged: () => {
        this.updateHazeBarButtons();
      },
    });
    this.atmosphere.setRoomBounds(this.venue.getRoomBounds());
    this.atmosphere.setManualHazeBaseline(this.haze);
    this.scene.add(this.atmosphere.hardwareGroup);
    this.scene.add(this.atmosphere.effectsGroup);

    this.floorReflector = new FloorReflector(this.caps.halfFloatRenderTarget);
    this.floorReflector.setRoom(venueSpec.room);
    this.scene.add(this.floorReflector.mesh);

    this.post = new PostPipeline(this.caps.halfFloatRenderTarget);

    const rect = this.canvas3d.getBoundingClientRect();
    const w = Math.max(1, rect.width || window.innerWidth);
    const h = Math.max(1, rect.height || window.innerHeight);

    this.cameraRig = new CameraRig(this.canvas3d, w / h);
    this.cameraRig.setRoomBounds(this.venue.getRoomBounds());
    this.cameraRig.onUserInteract(() => {
      if (this.flythrough.isPlaying()) {
        this.flythrough.stop();
        this.emitFlythroughState();
        this.updatePathPopoverUi();
      }
    });

    this.picker = new FixturePicker(
      this.canvas3d,
      this.cameraRig.camera,
      () => this.rig?.getPickableObjects() ?? [],
      (fixtureId, member, additive) => {
        this.handleFixturePicked(fixtureId, member, additive);
      },
      () => [
        ...(this.venueObjects?.getPickableObjects() ?? []),
        ...(this.ledScreens?.getAimableObjects() ?? []),
      ],
      (objectId) => {
        this.handleVenueObjectPicked(objectId);
      },
      () => (this.mode === 'setup' ? (this.venue?.getPickableStructures() ?? []) : []),
      (structureId) => {
        this.handleStructurePicked(structureId);
      }
    );

    this.quadView = new QuadViewController(this.canvas3d, {
      getBounds: () =>
        this.venue?.getRoomBounds() ?? {
          minX: -9,
          maxX: 9,
          minY: 0,
          maxY: 4.5,
          minZ: -12,
          maxZ: 12,
        },
      getCanvasSize: () => {
        const r = this.canvas3d.getBoundingClientRect();
        return {
          width: Math.max(1, Math.round(r.width || this.lastCssW || window.innerWidth)),
          height: Math.max(1, Math.round(r.height || this.lastCssH || window.innerHeight)),
        };
      },
      setPerspectiveControlsEnabled: (enabled) => {
        if (!this.cameraRig) return;
        const dragging = Boolean(this.setupTools?.isDraggingGizmo());
        this.cameraRig.controls.enabled = enabled && !dragging;
      },
      onActivePaneChanged: (pane) => {
        this.activePane = pane;
        this.persistQuadChoice();
        this.updateQuadChrome();
        this.emitLayoutChanged();
      },
      isDragBlocked: () => Boolean(this.setupTools?.isDraggingGizmo()),
    });
    this.quadView.setLayout(this.hostMode === 'dock' ? 'single' : this.viewLayout);
    this.quadView.setActivePane(this.activePane);

    this.cameraRig.setInteractionFilter(
      (clientX, clientY) => {
        if (!this.isQuadLayoutEffective()) return true;
        return this.quadView?.isPointInPerspectivePane(clientX, clientY) ?? true;
      },
      (clientX, clientY, r) => {
        if (!this.isQuadLayoutEffective() || !this.quadView) return null;
        const paneRect = this.quadView.getPaneRect('perspective');
        if (!paneRect) return null;
        return clientToPaneNdc(clientX, clientY, r, paneRect);
      }
    );

    this.picker.setViewportResolver((clientX, clientY) => {
      if (!this.isQuadLayoutEffective() || !this.quadView || !this.cameraRig) {
        return null;
      }
      const res = this.quadView.resolvePickCamera(
        clientX,
        clientY,
        this.cameraRig.camera
      );
      return res ? { camera: res.camera, ndcX: res.ndcX, ndcY: res.ndcY } : null;
    });
    this.updateQuadChrome();
    this.emitLayoutChanged();

    this.setupTools = new SetupTools(this.cameraRig.camera, this.canvas3d, {
      onDraggingChanged: (dragging) => {
        if (this.cameraRig) {
          this.cameraRig.controls.enabled = !dragging;
        }
        this.picker?.setEnabled(!dragging && this.active && !this.contextLost);
      },
      onDrag: () => {
        // Local-only smooth drag; sync instanced fixture buffers immediately without bridge spam
        this.rig?.syncTransformImmediate();
      },
      onCommit: (payload) => {
        this.rig?.syncTransformImmediate();
        this.bridge.send({ type: 'gizmo.commit', ...payload });
        this.scheduleShadowRefresh();
      },
      onStructureTransform: (payload) => {
        this.venue?.updateTrussPose(
          payload.structureId,
          payload.position,
          payload.rotation,
          false
        );
        this.rig?.applyStructureDelta(
          payload.structureId,
          payload.prevPosition,
          payload.prevRotation,
          payload.position,
          payload.rotation
        );
        if (payload.commit) {
          this.bridge.send({
            type: 'structure.transform',
            structureId: payload.structureId,
            position: payload.position,
            rotation: payload.rotation,
            commit: true,
          });
          this.scheduleShadowRefresh();
        }
      },
      onObjectTransform: (payload) => {
        this.venueObjects?.updateObjectPose(
          payload.objectId,
          payload.position,
          payload.rotation
        );
        if (payload.commit) {
          this.bridge.send({
            type: 'object.transform',
            objectId: payload.objectId,
            position: payload.position,
            rotation: payload.rotation,
            scale: payload.scale,
            commit: true,
          });
          this.scheduleShadowRefresh();
        }
      },
      onTransformReadout: (info) => {
        this.showTransformReadout(info);
      },
      onPressUnselected: (clientX, clientY) => {
        if (this.mode !== 'setup' || this.aimMode || this.presentationMode) return;
        this.picker?.pickAtClientCoords(clientX, clientY, false);
      },
      hitTestAttachedFixture: (raycaster, fixtureKey) =>
        this.rig?.raycastFixture(raycaster, fixtureKey) ?? null,
      hitTestOtherPickable: (raycaster, attached) =>
        this.hitTestOtherPickableItem(raycaster, attached),
      onAxisTooltip: (text) => {
        this.showGizmoAxisTooltip(text);
      },
    });
    this.setupTools.setVenueContext(venueSpec.room, venueSpec.trusses);
    this.scene.add(this.setupTools.group);

    this.aimTool = new AimTool(
      this.canvas3d,
      this.cameraRig.camera,
      this.aimReadoutEl,
      {
        getAimableObjects: () => [
          ...(this.venue?.getAimableObjects() ?? []),
          ...(this.venueObjects?.getAimableObjects() ?? []),
          ...(this.ledScreens?.getAimableObjects() ?? []),
        ],
        getFixtureObjects: () => this.rig?.getPickableObjects() ?? [],
        getSelectedFixtures: () => this.getAimTargetFixtures(),
        onAim: (hit, commit, nudge) => this.handleAimHit(hit, commit, Boolean(nudge)),
      }
    );
    this.scene.add(this.aimTool.group);

    this.applyTier(this.tier);
    this.handleResize();

    if (this.mockAnimator) {
      const states = this.mockAnimator.update(0);
      this.rig.update(0, states, true);
    }
  }

  private loadScene(spec: VenueSceneSpec, resetInterpolation = false): void {
    this.currentSceneSpec = spec;
    this.liveStates.clear();

    const pruned = pruneSelectionForScene(
      this.selectedIds,
      this.selectedStructureId,
      this.selectedObjectId,
      spec
    );
    this.selectedIds = pruned.selectedIds;
    this.selectedStructureId = pruned.selectedStructureId;
    this.selectedObjectId = pruned.selectedObjectId;

    this.fallback2d.setScene(spec);
    this.fallback2d.setSelection(this.selectedIds);

    if (this.venue && this.lightSystem) {
      this.venue.rebuild(spec);
      this.venue.setAmbient(this.ambient);
      this.venue.setSetupMode(this.mode === 'setup');
      this.syncVenuePeopleVisibility();
      this.lightSystem.patchMaterials(this.venue.stageMaterials);
      this.lightSystem.shadowAtlas.invalidateAll();
    }

    if (this.rig) {
      this.rig.loadFixtures(spec.fixtures);
      this.rig.setSetupMode(this.mode === 'setup');
      this.rig.setSelection(this.selectedIds);
      this.rig.setLabelMode(this.labelMode);
      if (resetInterpolation) {
        this.rig.update(0, this.liveStates, true);
      }
    }

    if (this.beams && this.venue) {
      this.beams.setRoomBounds(this.venue.getRoomBounds());
    }
    if (this.atmosphere && this.venue) {
      this.atmosphere.setRoomBounds(this.venue.getRoomBounds());
    }

    this.loadVenueObjects(spec);
    if (spec.crowdDensity !== undefined) {
      this.setCrowdDensity(spec.crowdDensity);
    }

    if (this.floorReflector) {
      this.floorReflector.setRoom(spec.room);
    }

    if (this.cameraRig && this.venue) {
      this.cameraRig.setRoomBounds(this.venue.getRoomBounds());
      this.quadView?.syncCameras();
      this.cameraRig.setNamedCameras(spec.cameras ?? []);
    }

    if (this.setupTools) {
      this.setupTools.setVenueContext(spec.room, spec.trusses);
      this.syncSetupAttachment();
    }

    this.packageTiers = spec.tiers ? [...spec.tiers] : [];
    if (
      this.activePackageTierId &&
      !this.packageTiers.some((t) => t.id === this.activePackageTierId)
    ) {
      this.activePackageTierId = null;
    }
    this.venue?.setFloorPlan(spec.floorPlan ?? null, this.presentationMode);
    this.applyPackageTierVisibility();
    this.updateTierBarUi();
  }

  private fallbackTo2DOnFailure(reason: string): void {
    this.tier = 'lite';
    this.contextLost = true;
    this.picker?.setEnabled(false);
    this.canvas3d.style.display = 'none';
    this.updateChromeVisibility();
    this.fallback2d.show(reason);
    this.bridge.sendError(reason);
  }

  private getEffectiveDpr(tier: QualityTier): number {
    const raw = window.devicePixelRatio || 1;
    const cap =
      this.hostMode === 'dock' ? Math.min(MAX_DPR[tier], 1.25) : MAX_DPR[tier];
    return Math.min(raw, cap);
  }

  private applyTier(nextTier: QualityTier): void {
    this.tier = nextTier;
    if (!this.renderer || !this.lightSystem || !this.beams || !this.post) {
      return;
    }

    const dpr = this.getEffectiveDpr(nextTier);
    this.renderer.setPixelRatio(dpr);

    const rect = this.canvas3d.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width || window.innerWidth));
    const cssH = Math.max(1, Math.round(rect.height || window.innerHeight));
    this.lastCssW = cssW;
    this.lastCssH = cssH;
    this.lastDpr = dpr;
    this.renderer.setSize(cssW, cssH, false);

    const pSize = this.getPerspectiveRenderSize(cssW, cssH);
    this.cameraRig?.resize(pSize.cssW, pSize.cssH);
    this.quadView?.syncCameras();
    const drawW = Math.max(2, Math.floor(pSize.cssW * dpr));
    const drawH = Math.max(2, Math.floor(pSize.cssH * dpr));

    this.lightSystem.setTier(nextTier);
    this.beams.setTier(nextTier);
    if (this.venue) {
      this.venue.setTier(nextTier);
      this.rig?.applyPbrMaterials(this.venue.getPbrAssets(), nextTier);
      this.venueObjects?.setTier(nextTier, this.venue.getRoomBounds());
      if (this.renderer && this.scene) {
        if (nextTier !== 'lite') {
          this.venue
            .getPbrAssets()
            .loadStudioHdri(this.renderer, nextTier, (hdrEnv) => {
              if (this.scene && this.tier !== 'lite') {
                this.scene.environment = hdrEnv;
              }
            });
        } else if (this.envMap) {
          this.scene.environment = this.envMap;
        }
      }
    }
    this.ledScreens?.setTier(nextTier);
    this.atmosphere?.setTier(nextTier);
    this.floorReflector?.setTier(nextTier);
    this.post.setTier(nextTier, drawW, drawH);
    this.post.setExposure(this.exposure);

    this.updateHudActiveButtons();
  }

  private getEffectiveFpsCap(): number {
    if (this.fpsCapOverride !== null) {
      return this.fpsCapOverride;
    }
    return DEFAULT_FPS_CAP[this.tier];
  }

  private onWindowResize(): void {
    // Defer GPU target reallocations while hidden/minimized to avoid allocation churn
    if (!this.active) {
      this.pendingResize = true;
      return;
    }
    if (this.resizeRafId !== null) {
      return;
    }
    this.resizeRafId = window.requestAnimationFrame(() => {
      this.resizeRafId = null;
      if (!this.active) {
        this.pendingResize = true;
        return;
      }
      this.handleResize();
    });
  }

  private handleResize(): void {
    this.pendingResize = false;
    if (this.fallback2d.isActive()) {
      this.fallback2d.resize();
    }
    if (!this.renderer || !this.cameraRig || !this.post) return;

    const rect = this.canvas3d.getBoundingClientRect();
    const cssW = Math.max(1, Math.round(rect.width || window.innerWidth));
    const cssH = Math.max(1, Math.round(rect.height || window.innerHeight));
    const dpr = this.getEffectiveDpr(this.tier);
    if (
      cssW === this.lastCssW &&
      cssH === this.lastCssH &&
      Math.abs(dpr - this.lastDpr) < 1e-4
    ) {
      return;
    }

    this.lastCssW = cssW;
    this.lastCssH = cssH;
    this.lastDpr = dpr;
    this.resizeCount++;

    // Fast path: update backbuffer size and projection aspect immediately
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(cssW, cssH, false);
    const pSize = this.getPerspectiveRenderSize(cssW, cssH);
    this.cameraRig.resize(pSize.cssW, pSize.cssH);
    this.quadView?.syncCameras();
    this.updateQuadChrome();
    const phoneModeNow = isPhoneQuadViewport(cssW);
    if (this.lastReportedPhoneMode !== phoneModeNow) {
      this.emitLayoutChanged(phoneModeNow);
    }

    const drawW = Math.max(2, Math.floor(pSize.cssW * dpr));
    const drawH = Math.max(2, Math.floor(pSize.cssH * dpr));
    const now = performance.now();
    const rapidResize = now - this.lastResizeAtMs < 120;
    this.lastResizeAtMs = now;

    // During rapid dock splitter dragging, debounce heavy HDR/bloom FBO reallocations
    if (this.hostMode === 'dock' && rapidResize && this.tier !== 'lite') {
      if (this.postResizeTimer !== null) {
        window.clearTimeout(this.postResizeTimer);
      }
      this.postResizeTimer = window.setTimeout(() => {
        this.postResizeTimer = null;
        if (!this.active || !this.post) return;
        const d = this.getEffectiveDpr(this.tier);
        const ps = this.getPerspectiveRenderSize(this.lastCssW, this.lastCssH);
        this.post.resize(
          Math.max(2, Math.floor(ps.cssW * d)),
          Math.max(2, Math.floor(ps.cssH * d))
        );
      }, 65);
    } else {
      if (this.postResizeTimer !== null) {
        window.clearTimeout(this.postResizeTimer);
        this.postResizeTimer = null;
      }
      this.post.resize(drawW, drawH);
    }
  }

  private handleInbound(msg: InboundMessage): void {
    switch (msg.type) {
      case 'active.set': {
        if (msg.active === this.active) return;
        this.active = msg.active;
        this.stream.setActive(this.active);
        this.picker?.setEnabled(this.active && !this.contextLost);
        if (this.active) {
          if (this.pendingResize) {
            this.handleResize();
          }
          this.startLoop();
        } else {
          this.stopLoop();
        }
        this.updateHudActiveButtons();
        break;
      }
      case 'view.options': {
        if (msg.tier !== undefined) {
          const resolved =
            msg.tier === 'auto'
              ? resolveAutoTierForBrowser(this.caps, this.hostMode)
              : msg.tier;
          this.applyTier(resolved);
        }
        if (msg.fpsCap !== undefined) {
          this.fpsCapOverride = msg.fpsCap;
        }
        if (msg.hazePreset !== undefined) {
          this.setHazeDensity(
            HAZE_PRESET_VALUES[msg.hazePreset],
            msg.hazePreset,
            false
          );
        } else if (msg.haze !== undefined) {
          this.setHazeDensity(msg.haze, undefined, false);
        }
        if (msg.ambient !== undefined) {
          this.ambient = msg.ambient;
          this.venue?.setAmbient(this.ambient);
          if (this.scene) {
            this.scene.environmentIntensity = 0.36 + this.ambient * 0.38;
          }
        }
        if (msg.exposure !== undefined) {
          this.exposure = msg.exposure;
          this.post?.setExposure(this.exposure);
        }
        if (msg.labelMode !== undefined) {
          this.labelMode = msg.labelMode;
          this.rig?.setLabelMode(this.labelMode);
          this.fallback2d.setLabelsVisible(this.labelMode !== 'off');
        } else if (msg.labels !== undefined) {
          this.labelMode = msg.labels ? 'name' : 'off';
          this.rig?.setLabelMode(this.labelMode);
          this.fallback2d.setLabelsVisible(msg.labels);
        }
        if (msg.lineMode !== undefined) {
          this.lineMode = msg.lineMode;
          this.beams?.setLineMode(this.lineMode);
        }
        if (msg.showPeople !== undefined) {
          this.showPeopleOption = msg.showPeople;
          this.syncVenuePeopleVisibility();
        }
        if (msg.crowdDensity !== undefined) {
          this.setCrowdDensity(msg.crowdDensity);
        }
        if (msg.layout !== undefined || msg.activePane !== undefined) {
          this.setViewLayout(
            msg.layout ?? this.viewLayout,
            msg.activePane ?? this.activePane,
            false
          );
        }
        if (msg.blind !== undefined) {
          this.stream.setBlind(msg.blind);
          if (msg.blind && this.aimMode) {
            this.setAimMode(false);
          }
        }
        if (msg.hideWebControls) {
          if (msg.hideWebControls.haze !== undefined) {
            this.hideWebHaze = msg.hideWebControls.haze;
          }
          if (msg.hideWebControls.aim !== undefined) {
            this.hideWebAim = msg.hideWebControls.aim;
          }
          this.updateHazeBarButtons();
        }
        this.updateHudActiveButtons();
        break;
      }
      case 'camera.preset': {
        this.applyCameraPreset(msg.name);
        break;
      }
      case 'select.set': {
        this.selectedIds = msg.ids;
        if (msg.ids.length > 0) {
          this.selectedStructureId = null;
          this.selectedObjectId = null;
          if (this.mode === 'setup') {
            this.focusCanvasForKeys();
          }
        }
        this.rig?.setSelection(msg.ids);
        this.fallback2d.setSelection(msg.ids);
        this.syncSetupAttachment();
        if (this.aimMode) {
          this.aimTool?.setEnabled(true);
        }
        break;
      }
      case 'select.structure': {
        this.selectStructureById(msg.structureId, false);
        break;
      }
      case 'select.object': {
        this.selectObjectById(msg.objectId, false);
        break;
      }
      case 'mode.set': {
        this.mode = msg.mode;
        const isSetup = this.mode === 'setup';
        if (!isSetup && this.cameraRig?.isPlanView()) {
          this.cameraRig.exitPlanView(false);
        }
        this.venue?.setSetupMode(isSetup);
        this.rig?.setSetupMode(isSetup);
        this.setupTools?.setMode(this.mode);
        this.syncPlacingControls();
        this.syncSetupAttachment();
        this.updateHazeBarButtons();
        this.updateHudActiveButtons();
        break;
      }
      case 'tool.set': {
        this.tool = msg.tool;
        if (msg.tool === 'aim') {
          this.setAimMode(true);
          this.setupTools?.setTool('select');
        } else {
          if (this.aimMode) this.setAimMode(false);
          this.setupTools?.setTool(this.tool);
        }
        this.syncSetupAttachment();
        this.updateHudActiveButtons();
        break;
      }
      case 'aim.set': {
        if (msg.aimPath) {
          this.aimEndpoint = msg.aimPath;
        }
        const nextMode: AimInteractionMode = msg.mode ?? 'live';
        this.aimInteractionMode = nextMode;
        this.aimPointLabel = msg.label ?? '';
        const isEmbeddedHost =
          this.hostMode === 'iframe' || this.hostMode === 'webview';
        this.calibrationActionsOwner =
          msg.calibrationActions ?? (isEmbeddedHost ? 'host' : 'web');
        this.aimTool?.setInteractionMode(nextMode, this.aimPointLabel, msg.nudgeStepM);
        this.setAimMode(msg.enabled);
        if (msg.target === null) {
          this.aimTool?.clearTarget();
          this.aimPreviewOverrides.clear();
          this.lastAimSolved = [];
        } else if (msg.target) {
          if (nextMode === 'calibrate') {
            this.aimTool?.setCalibrationOrigin(msg.target);
          }
          const surface = msg.target[1] <= 0.08 ? 'floor' : 'wall';
          const normal: [number, number, number] = surface === 'floor' ? [0, 1, 0] : [0, 0, -1];
          this.aimTool?.setTarget(msg.target, normal, surface);
          this.applyLocalAimPreview(msg.target);
        } else if (msg.enabled && nextMode === 'calibrate') {
          const defaultMark: [number, number, number] = [0, 0.01, 0];
          this.aimTool?.setCalibrationOrigin(defaultMark);
          this.aimTool?.setTarget(defaultMark, [0, 1, 0], 'floor');
          this.applyLocalAimPreview(defaultMark);
        }
        this.updateCalibrationOverlay();
        break;
      }
      case 'scene.load': {
        this.useMockAnimation = false;
        if (msg.envelope) {
          this.loadScene(adaptSceneEnvelope(msg.envelope), true);
        } else if (msg.scene) {
          this.loadScene(msg.scene, true);
        }
        break;
      }
      case 'scene.patch': {
        if (msg.room) {
          this.currentSceneSpec = {
            ...this.currentSceneSpec,
            room: { ...this.currentSceneSpec.room, ...msg.room },
          };
          this.loadScene(this.currentSceneSpec, false);
        }
        if (msg.fixtures && msg.fixtures.length > 0) {
          this.rig?.applyPosePatches(msg.fixtures);
          this.fallback2d.setScene(this.currentSceneSpec);
          this.lightSystem?.shadowAtlas.invalidateAll();
        }
        break;
      }
      case 'preview.ghost': {
        this.setupTools?.setPreviewGhosts(msg.items);
        break;
      }
      case 'stream.open': {
        this.useMockAnimation = false;
        this.stream.open(msg.streamPath);
        break;
      }
      case 'stream.close': {
        this.stream.close();
        break;
      }
      case 'media.snapshot': {
        this.captureSnapshotNow(true);
        break;
      }
      case 'media.record': {
        if (msg.action === 'start') {
          this.startVideoRecording(msg.fps);
        } else {
          void this.stopVideoRecording();
        }
        break;
      }
      case 'camera.path': {
        this.handleCameraPathCommand(msg.action, msg.keys, msg.loop);
        break;
      }
      case 'view.presentation': {
        this.setPresentationMode(msg.enabled);
        break;
      }
      case 'screen.set': {
        if (msg.screens) {
          this.currentSceneSpec = {
            ...this.currentSceneSpec,
            screens: msg.screens,
          };
          this.loadVenueObjects(this.currentSceneSpec);
        } else {
          this.ledScreens?.applyPatch({
            screenId: msg.screenId,
            mode: msg.mode,
            pattern: msg.pattern,
            mediaUrl: msg.mediaUrl,
            pixels: msg.pixels,
            brightness: msg.brightness,
            lightRoom: msg.lightRoom,
          });
        }
        break;
      }
      case 'atmosphere.set': {
        this.atmosphere?.applyPatch(msg);
        this.updateHazeBarButtons();
        break;
      }
      case 'render.start': {
        void this.startOfflineRender({
          jobId: msg.jobId,
          kind: msg.kind,
          width: msg.width,
          height: msg.height,
          samples: msg.samples,
          durationSec: msg.durationSec,
          fps: msg.fps,
          format: msg.format,
        });
        break;
      }
      case 'render.cancel': {
        this.cancelOfflineRender(msg.jobId);
        break;
      }
      case 'floorplan.set': {
        this.currentSceneSpec = {
          ...this.currentSceneSpec,
          floorPlan: msg.floorPlan,
        };
        this.venue?.setFloorPlan(msg.floorPlan, this.presentationMode);
        break;
      }
      case 'floorplan.calibrate': {
        this.setFloorPlanCalibrating(msg.active);
        break;
      }
      case 'view.packageTier': {
        if (msg.tiers) {
          this.packageTiers = [...msg.tiers];
        }
        this.setPackageTier(msg.tierId, false);
        break;
      }
    }
  }

  private focusCanvasForKeys(): void {
    try {
      window.focus();
      this.canvas3d.focus({ preventScroll: true });
    } catch {
      // Ignore focus errors in sandboxed frames
    }
  }

  private scheduleShadowRefresh(): void {
    if (this.shadowRefreshTimer !== null) {
      window.clearTimeout(this.shadowRefreshTimer);
    }
    this.shadowRefreshTimer = window.setTimeout(() => {
      this.shadowRefreshTimer = null;
      if (this.venue && !this.setupTools?.isDraggingGizmo()) {
        this.venue.sceneVersion++;
      }
    }, 180);
  }

  private syncVenuePeopleVisibility(): void {
    this.venue?.setShowPeople(
      shouldShowVenuePeople(this.crowdDensityPreset, this.showPeopleOption)
    );
  }

  private selectStructureById(structureId: string | null, emitPick: boolean): void {
    this.selectedStructureId = structureId;
    if (structureId) {
      this.selectedIds = [];
      this.selectedObjectId = null;
      this.rig?.setSelection([]);
      this.fallback2d.setSelection([]);
      this.lastPickedLabel = `truss:${structureId}`;
      if (this.mode === 'setup' && this.tool === 'select') {
        this.tool = 'move';
        this.setupTools?.setTool('move');
        this.updateHudActiveButtons();
      }
      if (emitPick) {
        this.bridge.send({ type: 'structure.pick', structureId });
      }
      if (this.mode === 'setup') {
        this.focusCanvasForKeys();
      }
    }
    this.syncSetupAttachment();
  }

  private selectObjectById(objectId: string | null, emitPick: boolean): void {
    this.selectedObjectId = objectId;
    if (objectId) {
      this.selectedIds = [];
      this.selectedStructureId = null;
      this.rig?.setSelection([]);
      this.fallback2d.setSelection([]);
      this.lastPickedLabel = `obj:${objectId}`;
      if (this.mode === 'setup' && this.tool === 'select') {
        this.tool = 'move';
        this.setupTools?.setTool('move');
        this.updateHudActiveButtons();
      }
      if (emitPick) {
        this.bridge.send({ type: 'object.pick', objectId });
      }
      if (this.mode === 'setup') {
        this.focusCanvasForKeys();
      }
    }
    this.syncSetupAttachment();
  }

  private syncSetupAttachment(): void {
    if (!this.setupTools) return;
    if (this.mode !== 'setup') {
      this.setupTools.attachFixture(null);
      this.updateKeysPanelVisibility();
      return;
    }
    if (this.selectedIds.length === 1 && this.rig) {
      const fx = this.rig.byKey.get(fixtureKeyString(this.selectedIds[0])) ?? null;
      this.setupTools.attachFixture(fx);
    } else if (this.selectedStructureId && this.venue) {
      const target = this.venue.getStructureTarget(this.selectedStructureId);
      this.setupTools.attachStructure(target);
    } else if (this.selectedObjectId && this.venueObjects) {
      const target = this.venueObjects.getObjectTarget(this.selectedObjectId);
      this.setupTools.attachObject(target);
    } else {
      this.setupTools.attachFixture(null);
    }
    this.updateKeysPanelVisibility();
  }

  private applyCameraPreset(name: string): void {
    if (!this.cameraRig) return;
    if (
      name === 'home' ||
      name === 'top' ||
      name === 'front' ||
      name === 'side' ||
      name === 'fit'
    ) {
      let fitObjs: THREE.Object3D[] | undefined;
      if (name === 'fit' && this.rig) {
        if (this.selectedIds.length > 0) {
          fitObjs = [];
          for (const id of this.selectedIds) {
            const fx = this.rig.byKey.get(fixtureKeyString(id));
            if (fx) fitObjs.push(fx.root);
          }
        } else {
          fitObjs = this.rig.getPickableObjects();
        }
      }
      this.cameraRig.applyPreset(name, true, fitObjs);
      return;
    }
    this.cameraRig.applyNamedCamera(name, true);
    this.updateHazeBarButtons();
    this.updateHudActiveButtons();
  }

  private setPlanView(enabled: boolean, animate = true): boolean {
    if (!this.cameraRig) return false;
    if (enabled) {
      if (this.flythrough.isPlaying()) {
        this.flythrough.stop();
        this.emitFlythroughState();
        this.updatePathPopoverUi();
      }
      this.cameraRig.enterPlanView(animate);
    } else {
      this.cameraRig.exitPlanView(animate);
    }
    this.updateHazeBarButtons();
    this.updateHudActiveButtons();
    return this.cameraRig.isPlanView();
  }

  private togglePlanView(animate = true): boolean {
    if (!this.cameraRig) return false;
    return this.setPlanView(!this.cameraRig.isPlanView(), animate);
  }

  private hitTestOtherPickableItem(
    raycaster: THREE.Raycaster,
    attached: AttachedTargetRef
  ): number | null {
    let best: number | null = null;
    const consider = (dist: number | null) => {
      if (dist !== null && (best === null || dist < best)) {
        best = dist;
      }
    };

    // 1. Other fixtures (always checked first, e.g. heads hung on the selected truss)
    if (this.rig) {
      consider(
        this.rig.raycastOtherFixture(
          raycaster,
          attached.kind === 'fixture' ? (attached.fixtureKey ?? null) : null
        )
      );
    }

    // 2. Other venue objects and LED screens
    const objTargets: THREE.Object3D[] = [
      ...(this.venueObjects?.getPickableObjects() ?? []),
      ...(this.ledScreens?.getAimableObjects() ?? []),
    ];
    if (objTargets.length > 0) {
      const hits = raycaster.intersectObjects(objTargets, true);
      for (const hit of hits) {
        if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
        let cur: THREE.Object3D | null = hit.object;
        let objectId: string | undefined;
        while (cur && !objectId) {
          if (typeof cur.userData?.venueObjectId === 'string') {
            objectId = cur.userData.venueObjectId;
          }
          cur = cur.parent;
        }
        if (
          objectId &&
          (attached.kind !== 'object' || attached.objectId !== objectId)
        ) {
          consider(hit.distance);
          break;
        }
      }
    }

    // 3. Other trusses/structures in Setup mode
    if (this.mode === 'setup' && this.venue) {
      const structTargets = this.venue.getPickableStructures();
      if (structTargets.length > 0) {
        const hits = raycaster.intersectObjects(structTargets, true);
        for (const hit of hits) {
          if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
          let cur: THREE.Object3D | null = hit.object;
          let structId: string | undefined;
          while (cur && !structId) {
            if (typeof cur.userData?.structureId === 'string') {
              structId = cur.userData.structureId;
            }
            cur = cur.parent;
          }
          if (
            structId &&
            (attached.kind !== 'structure' || attached.structureId !== structId)
          ) {
            consider(hit.distance);
            break;
          }
        }
      }
    }

    return best;
  }

  private handleStructurePicked(structureId: string): void {
    this.selectStructureById(structureId, true);
  }

  private handleVenueObjectPicked(objectId: string): void {
    if (this.mode === 'setup') {
      this.selectObjectById(objectId, true);
    } else {
      this.bridge.send({ type: 'object.pick', objectId });
      this.lastPickedLabel = `obj:${objectId}`;
    }
  }

  private loadVenueObjects(spec: VenueSceneSpec): void {
    if (!this.venue) return;
    const { objects, screens } = resolveVenueScreens(spec.objects ?? [], spec.screens ?? []);
    this.venueObjects?.loadObjects(objects, this.tier, this.venue.getRoomBounds());
    this.ledScreens?.loadScreens(screens, this.tier);
    if (this.selectedObjectId) {
      this.syncSetupAttachment();
    }
  }

  private setCrowdDensity(density: CrowdDensityPreset | number): void {
    this.crowdDensityPreset =
      typeof density === 'number' ? crowdValueToPreset(density) : density;
    this.syncVenuePeopleVisibility();
    if (this.venueObjects && this.venue) {
      this.venueObjects.setCrowdDensity(
        density,
        this.tier,
        this.venue.getRoomBounds()
      );
    }
    this.updateHazeBarButtons();
  }

  private handleFixturePicked(
    fixtureId: string,
    member: number,
    additive: boolean
  ): void {
    this.bridge.send({
      type: 'pick.fixture',
      fixtureId,
      member,
      additive,
    });
    this.lastPickedLabel = `${fixtureId}#${member}`;
    if (this.mode === 'setup') {
      this.focusCanvasForKeys();
    }

    // Setup selects at once (the app confirms it), so a press can pick a head up and drag it.
    if (this.hostMode === 'standalone' || this.hostMode === 'window' || (this.mode === 'setup' && !additive)) {
      this.selectedStructureId = null;
      this.selectedObjectId = null;
      const clickedKey = `${fixtureId}:${member}`;
      if (additive) {
        const exists = this.selectedIds.some(
          (id) => fixtureKeyString(id) === clickedKey
        );
        this.selectedIds = exists
          ? this.selectedIds.filter((id) => fixtureKeyString(id) !== clickedKey)
          : [...this.selectedIds, { fixtureId, member }];
      } else {
        this.selectedIds = [{ fixtureId, member }];
      }
      this.showSelection();
      this.publishWindowSelection();
      if (this.aimMode) {
        this.aimTool?.setEnabled(true);
      }
    }
  }

  private showSelection(): void {
    this.rig?.setSelection(this.selectedIds);
    this.fallback2d.setSelection(this.selectedIds);
    this.syncSetupAttachment();
  }

  private async windowRequest(path: string, body?: unknown): Promise<Response> {
    if (!this.windowTicket) throw new Error('The 3D window is disconnected.');
    return fetch(path, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Sx-Viz-Window': this.windowTicket },
      body: body === undefined ? undefined : JSON.stringify(body),
      redirect: 'error',
    });
  }

  private publishWindowSelection(): void {
    if (!this.windowTicket || !this.stream.isConnected()) return;
    const edit = ++this.windowSelectionEdit;
    const fixtures = this.selectedIds;
    this.windowSelectionWrite = this.windowSelectionWrite.then(async () => {
      if (edit !== this.windowSelectionEdit || !this.stream.isConnected()) return;
      await this.windowRequest('/api/viz/selection/set', { fixtures });
    }).catch(() => {});
  }

  private async readWindowSelection(): Promise<void> {
    const edit = this.windowSelectionEdit;
    try {
      await this.windowSelectionWrite;
      const response = await this.windowRequest('/api/viz/selection');
      if (!response.ok) return;
      const selection = await response.json() as { fixtures: FixtureKey[] };
      if (edit !== this.windowSelectionEdit || !this.stream.isConnected()) return;
      this.selectedIds = selection.fixtures;
      this.showSelection();
    } catch {
      // Keep the selection while the engine is unavailable.
    }
  }

  private async windowAim(path: string, body: unknown, success: string): Promise<void> {
    if (this.windowAimBusy) return;
    this.windowAimBusy = true;
    try {
      const response = await this.windowRequest(path, body);
      const result = await response.json() as { ok: boolean; error?: string };
      this.showTransientToast(response.ok && result.ok ? success : result.error || 'The aim command failed.');
    } catch {
      this.showTransientToast('The aim command could not reach SX Studio.');
    } finally {
      this.windowAimBusy = false;
    }
  }

  private getSelectedFixtureInstances() {
    if (!this.rig) return [];
    const out = [];
    for (const id of this.selectedIds) {
      const fx = this.rig.byKey.get(fixtureKeyString(id));
      if (fx && fx.root.visible) out.push(fx);
    }
    return out;
  }

  private getAimTargetFixtures() {
    const selected = this.getSelectedFixtureInstances();
    if (selected.length > 0) return selected;
    if (
      this.rig &&
      (this.aimInteractionMode === 'calibrate' || this.aimInteractionMode === 'point')
    ) {
      return this.rig.fixtures.filter(
        (fx) =>
          fx.root.visible &&
          (fx.spec.category === 'moving_head' || fx.spec.category === 'wash')
      );
    }
    return [];
  }

  /**
   * Setup without aiming uses the placing controls: left-drag on empty space
   * slides the view over the floor, right-drag turns. Everywhere else the
   * left button orbits as before.
   */
  private syncPlacingControls(): void {
    const on = this.mode === 'setup' && !this.aimMode;
    this.cameraRig?.setPlacingControls(on, () =>
      this.mode === 'setup' &&
      !this.aimMode &&
      !this.presentationMode &&
      !this.flythrough.isPlaying() &&
      !(this.setupTools?.isPointerBusy() ?? false)
    );
  }

  private setAimMode(enabled: boolean): void {
    this.aimMode = enabled;
    if (enabled) {
      this.pressedMoveKeys.clear();
    }
    this.aimTool?.setEnabled(enabled);
    this.syncPlacingControls();
    if (!enabled) {
      this.aimPreviewOverrides.clear();
      this.lastAimSolved = [];
      this.aimInteractionMode = 'live';
      this.aimPointLabel = '';
      this.aimTool?.setInteractionMode('live', '');
    }
    this.updateCalibrationOverlay();
    this.updateHazeBarButtons();
    this.updateHudActiveButtons();
  }

  private applyLocalAimPreview(target: [number, number, number]): AimSolvedFixture[] {
    const fixtures = this.getAimTargetFixtures();
    const solvedList: AimSolvedFixture[] = [];
    for (const fx of fixtures) {
      if (fx.spec.category !== 'moving_head' && fx.spec.category !== 'wash') {
        continue;
      }
      const solved = solveHungAimAngles(
        fx.spec.position,
        fx.spec.rotation,
        target,
        fx.spec.panRangeDeg,
        fx.spec.tiltRangeDeg
      );
      solvedList.push({
        fixtureId: fx.spec.fixtureId,
        member: fx.spec.member,
        panDeg: Number(solved.panDeg.toFixed(2)),
        tiltDeg: Number(solved.tiltDeg.toFixed(2)),
        inRange: solved.inRange,
      });
      if (!this.stream.isConnected() || this.aimInteractionMode !== 'live') {
        this.aimPreviewOverrides.set(fx.key, {
          panRad: solved.panRad,
          tiltRad: solved.tiltRad,
        });
      }
    }
    this.lastAimSolved = solvedList;
    return solvedList;
  }

  private handleAimHit(hit: AimHitResult, commit: boolean, nudge = false): void {
    if (this.aimInteractionMode === 'calibrate' && !nudge) {
      this.aimTool?.setCalibrationOrigin(hit.target);
    }
    const targetFixtures = this.getAimTargetFixtures();
    const keys = targetFixtures.map((fx) => ({
      fixtureId: fx.spec.fixtureId,
      member: fx.spec.member,
    }));
    const solved = this.applyLocalAimPreview(hit.target);

    // Notify host bridge (display-only solved angles; Flutter explicit Save owns scene writes)
    this.bridge.send({
      type: 'aim.target',
      target: hit.target,
      normal: hit.normal,
      surface: hit.surface,
      fixtures: keys,
      commit,
      mode: this.aimInteractionMode,
      ...(this.aimPointLabel ? { label: this.aimPointLabel } : {}),
      ...(nudge ? { nudge: true } : {}),
      solved,
    });

    if (this.aimInteractionMode === 'calibrate' && nudge) {
      this.bridge.send({
        type: 'aim.calibration',
        action: 'nudge',
        target: hit.target,
        offsetM: this.aimTool?.getCalibrationOffset() ?? [0, 0, 0],
        fixtures: keys,
      });
    }

    // Live mode continues to use existing temporary override route when configured
    if (
      this.aimInteractionMode === 'live' &&
      this.aimEndpoint &&
      keys.length > 0 &&
      (!this.windowTicket || commit)
    ) {
      const body = serializeAimRequest(
        hit.target,
        keys,
        commit,
        this.currentSceneSpec.venueId,
        this.currentSceneSpec.rigId
      );
      if (this.windowTicket) {
        void this.windowAim('/api/viz/aim', body, 'Aim applied.');
      } else {
        void fetch(this.aimEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        }).catch(() => {});
      }
    }

    this.updateCalibrationOverlay();
  }

  private emitCalibrationAction(action: 'confirm' | 'nudge' | 'reset' | 'cancel') {
    const target = this.aimTool?.getTarget() ?? ([0, 0.01, 0] as [number, number, number]);
    const offsetM = this.aimTool?.getCalibrationOffset() ?? ([0, 0, 0] as [number, number, number]);
    const fixtures = this.getAimTargetFixtures().map((fx) => ({
      fixtureId: fx.spec.fixtureId,
      member: fx.spec.member,
    }));
    const msg = {
      type: 'aim.calibration' as const,
      action,
      target,
      offsetM,
      fixtures,
    };
    this.bridge.send(msg);
    if (action === 'confirm') {
      this.showTransientToast('Calibration mark confirmed');
    } else if (action === 'reset') {
      const origin = this.aimTool?.getCalibrationOrigin() ?? ([0, 0.01, 0] as [number, number, number]);
      this.aimTool?.setTarget(origin, [0, 1, 0], 'floor');
      this.applyLocalAimPreview(origin);
      this.updateCalibrationOverlay();
    }
    return msg;
  }

  private buildCalibrationOverlay(): void {
    const el = this.calibrationOverlayEl;
    if (!el) return;
    el.innerHTML = '';
    el.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    el.addEventListener('pointerup', (ev) => ev.stopPropagation());
    el.addEventListener('wheel', (ev) => ev.stopPropagation());

    const title = document.createElement('div');
    title.className = 'calib-title';
    title.textContent = 'Floor Calibration Check';

    const sub = document.createElement('div');
    sub.className = 'calib-sub';
    sub.textContent =
      'All heads aim at one floor mark. Click the floor or use arrows to nudge until the real beams match the mark, then confirm.';

    const meta = document.createElement('div');
    meta.className = 'calib-meta';
    meta.dataset.calibMeta = '1';
    meta.textContent = 'Mark: L/R 0.00 ft, F/B 0.00 ft';

    const grid = document.createElement('div');
    grid.className = 'calib-nudge-grid';
    const makePadBtn = (label: string, key?: AimNudgeKey) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'calib-btn';
      b.textContent = label;
      if (key) {
        b.onclick = () => {
          this.aimTool?.nudgeTarget(key, this.calibrationFine, this.venue?.getRoomBounds());
        };
      }
      return b;
    };

    const sp1 = document.createElement('div');
    sp1.className = 'calib-spacer';
    const upBtn = makePadBtn('Up', 'ArrowUp');
    const fineBtn = makePadBtn('Fine');
    fineBtn.dataset.calibFine = '1';
    fineBtn.onclick = () => {
      this.calibrationFine = !this.calibrationFine;
      fineBtn.classList.toggle('active', this.calibrationFine);
    };
    const leftBtn = makePadBtn('Left', 'ArrowLeft');
    const downBtn = makePadBtn('Down', 'ArrowDown');
    const rightBtn = makePadBtn('Right', 'ArrowRight');
    grid.append(sp1, upBtn, fineBtn, leftBtn, downBtn, rightBtn);

    const actions = document.createElement('div');
    actions.className = 'calib-actions';
    actions.dataset.calibActions = '1';
    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'calib-confirm-btn';
    confirmBtn.textContent = 'Confirm Mark';
    confirmBtn.onclick = () => {
      this.emitCalibrationAction('confirm');
    };
    const resetBtn = makePadBtn('Reset');
    resetBtn.onclick = () => {
      this.emitCalibrationAction('reset');
    };
    const exitBtn = makePadBtn('Exit');
    exitBtn.onclick = () => {
      this.emitCalibrationAction('cancel');
      this.setAimMode(false);
    };
    actions.append(confirmBtn, resetBtn, exitBtn);

    el.append(title, sub, meta, grid, actions);
    this.updateCalibrationOverlay();
  }

  private updateCalibrationOverlay(): void {
    const el = this.calibrationOverlayEl;
    if (!el) return;
    const show =
      this.aimMode &&
      this.aimInteractionMode === 'calibrate' &&
      !this.presentationMode &&
      !this.contextLost;
    el.style.display = show ? 'flex' : 'none';
    document.body.classList.toggle('viz-calibrating', show);
    if (!show) return;

    const actions = el.querySelector<HTMLElement>('[data-calib-actions="1"]');
    if (actions) {
      actions.style.display =
        this.calibrationActionsOwner === 'host' ? 'none' : 'flex';
    }

    const meta = el.querySelector<HTMLElement>('[data-calib-meta="1"]');
    if (meta) {
      const t = this.aimTool?.getTarget() ?? [0, 0, 0];
      const off = this.aimTool?.getCalibrationOffset() ?? [0, 0, 0];
      const ft = 3.2808399;
      const inRange = this.lastAimSolved.filter((s) => s.inRange).length;
      const total = this.lastAimSolved.length;
      const lbl = this.aimPointLabel ? `Target: ${this.aimPointLabel}\n` : '';
      meta.textContent =
        `${lbl}Mark: L/R ${(t[0] * ft).toFixed(2)} ft, F/B ${(t[2] * ft).toFixed(2)} ft\n` +
        `Offset: L/R ${(off[0] * ft).toFixed(2)} ft, F/B ${(off[2] * ft).toFixed(2)} ft\n` +
        `Heads aimed: ${inRange}/${total} in range`;
    }
  }

  private handleContextLost(reason: string): void {
    if (this.contextLost) return;
    this.contextLost = true;
    this.picker?.setEnabled(false);
    this.canvas3d.style.display = 'none';
    this.updateChromeVisibility();
    this.fallback2d.show(reason);
    this.bridge.send({ type: 'contextLost' });
  }

  private handleContextRestored(): void {
    if (!this.contextLost) return;
    this.contextLost = false;
    this.picker?.setEnabled(this.active);
    this.fallback2d.hide();
    this.canvas3d.style.display = 'block';
    this.updateChromeVisibility();
    this.lightSystem?.shadowAtlas.invalidateAll();
    if (this.renderer && this.scene) {
      this.envMap?.dispose();
      this.envMap = createVenueEnvironmentMap(this.renderer);
      this.scene.environment = this.envMap;
      this.scene.environmentIntensity = 0.36 + this.ambient * 0.38;
    }
    this.floorReflector?.forceRebuild();
    if (this.renderer && this.post) {
      const dpr = this.getEffectiveDpr(this.tier);
      const rect = this.canvas3d.getBoundingClientRect();
      const cssW = Math.max(1, Math.round(rect.width || window.innerWidth));
      const cssH = Math.max(1, Math.round(rect.height || window.innerHeight));
      this.post.forceRebuild(Math.floor(cssW * dpr), Math.floor(cssH * dpr));
    }
    this.applyTier(this.tier);
  }

  private triggerTestContextLoss(): void {
    if (!this.renderer) {
      this.handleContextLost('Simulated GPU context loss');
      return;
    }
    const gl = this.renderer.getContext();
    const ext = gl.getExtension('WEBGL_lose_context');
    if (ext) {
      ext.loseContext();
    } else {
      this.handleContextLost('Simulated GPU context loss');
    }
  }

  private startLoop(): void {
    if (!this.active || this.rafId !== null) return;
    const now = performance.now();
    this.lastTickMs = now;
    this.lastRenderMs = 0;
    this.perfWindowStartMs = now;
    this.perfFrameCount = 0;
    this.perfFrameTimes.length = 0;

    const tick = (ts: number) => {
      if (!this.active) {
        this.rafId = null;
        return;
      }
      this.rafId = window.requestAnimationFrame(tick);

      const fpsCap = this.getEffectiveFpsCap();
      if (fpsCap > 0 && this.lastRenderMs > 0) {
        const minInterval = 1000 / fpsCap;
        if (ts - this.lastRenderMs < minInterval - 1.5) {
          return;
        }
      }

      // Strictly pause live loop while an on-demand offline path-traced render is active
      if (this.offlineTracer?.isRunning()) {
        return;
      }

      const dt = Math.min(0.1, Math.max(0.001, (ts - this.lastTickMs) * 0.001));
      this.lastTickMs = ts;
      this.lastRenderMs = ts;
      this.elapsedSec += dt;

      const t0 = performance.now();
      try {
        this.renderFrame(dt);
      } catch (err) {
        this.fallbackTo2DOnFailure(
          `3D render error: ${err instanceof Error ? err.message : String(err)}`
        );
      }
      const frameMs = performance.now() - t0;

      this.perfFrameCount++;
      this.perfFrameTimes.push(frameMs);

      const elapsedPerfMs = ts - this.perfWindowStartMs;
      if (elapsedPerfMs >= 1000) {
        this.emitPerf(elapsedPerfMs, ts);
      }
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private pullDynamicStates(): Map<string, FixtureDynamicState> {
    const snap = this.stream.takeLatestSnapshot();
    if (snap) {
      const specs = this.currentSceneSpec.fixtures;
      const modelsById = this.currentSceneSpec.modelsById;
      for (const rec of snap.records) {
        const spec = specs[rec.slotIndex];
        if (!spec) continue;
        const model = spec.modelId ? modelsById?.get(spec.modelId) : undefined;
        const resolved = resolveFixtureRecordToState(
          rec,
          model,
          snap.header.clockMs
        );
        this.liveStates.set(fixtureKeyString(spec), resolved);
      }
      return this.liveStates;
    }

    if (this.useMockAnimation && this.mockAnimator) {
      const mockStates = this.mockAnimator.update(this.elapsedSec);
      if (this.aimPreviewOverrides.size > 0) {
        for (const [k, ov] of this.aimPreviewOverrides) {
          const st = mockStates.get(k);
          if (st) {
            st.panRad = ov.panRad;
            st.tiltRad = ov.tiltRad;
          }
        }
      }
      return mockStates;
    }
    if (this.aimPreviewOverrides.size > 0) {
      for (const [k, ov] of this.aimPreviewOverrides) {
        const st = this.liveStates.get(k) ?? createDefaultFixtureState();
        st.panRad = ov.panRad;
        st.tiltRad = ov.tiltRad;
        this.liveStates.set(k, st);
      }
    }
    return this.liveStates;
  }

  private renderFrame(dt: number): void {
    const states = this.pullDynamicStates();

    if (this.contextLost || !this.renderer || !this.scene) {
      this.fallback2d.render(states);
      this.lastDrawCalls = 0;
      return;
    }

    if (this.rig) {
      this.rig.update(dt, states, false);
    }

    if (this.cameraRig) {
      const allowWasd = canUseWasdCameraSlide({
        aimMode: this.aimMode,
        presentationMode: this.presentationMode,
        renderRunning: Boolean(this.offlineTracer?.isRunning()),
        renderModalOpen: this.renderModalEl?.style.display === 'flex',
      });
      if (!allowWasd && this.pressedMoveKeys.size > 0) {
        this.pressedMoveKeys.clear();
      }
      if (this.pressedMoveKeys.size > 0 && allowWasd) {
        const fwd =
          (this.pressedMoveKeys.has('w') ? 1 : 0) -
          (this.pressedMoveKeys.has('s') ? 1 : 0);
        const right =
          (this.pressedMoveKeys.has('d') ? 1 : 0) -
          (this.pressedMoveKeys.has('a') ? 1 : 0);
        if (fwd !== 0 || right !== 0) {
          this.cameraRig.slideOnFloor(fwd, right, dt, this.shiftHeld);
        }
      }
      // Dragging an item to the edge of the view carries the view along.
      const edge = this.setupTools?.edgePanInput();
      if (edge) {
        this.cameraRig.slideOnFloor(edge.forward, edge.right, dt, false);
        this.setupTools?.refreshBodyDrag();
      }
      if (this.flythrough.isPlaying()) {
        const wasPlaying = true;
        const pose = this.flythrough.step(dt);
        if (pose) {
          this.cameraRig.setPoseImmediate(pose.position, pose.target, pose.fovDeg);
        }
        if (wasPlaying && !this.flythrough.isPlaying()) {
          this.emitFlythroughState();
          this.updatePathPopoverUi();
        }
      } else if (this.presentationMode && this.venue) {
        this.presentationElapsedSec += Math.max(0, dt);
        const orbit = evaluatePresentationOrbit(
          this.venue.getRoomBounds(),
          this.presentationElapsedSec
        );
        this.cameraRig.setPoseImmediate(orbit.position, orbit.target, orbit.fovDeg);
      } else {
        this.cameraRig.update(dt);
      }
      if (this.venue) {
        const bounds = this.venue.getRoomBounds();
        this.venue.setCeilingRiggingVisible(
          !this.cameraRig.isPlanView() &&
            this.cameraRig.camera.position.y < bounds.maxY - 0.05
        );
      }
    }
    this.aimTool?.update(dt);

    this.renderer.info.reset();

    if (this.lightSystem && this.rig && this.venue && this.beams) {
      const shadowProxy = this.lightSystem.shadowAtlas.isEnabled()
        ? this.venue.syncShadowProxy()
        : null;
      const hideDuringShadow: THREE.Object3D[] = [
        this.beams.group,
        this.rig.group,
        this.venue.getSetupGuidesGroup(),
        ...this.venue.getNonShadowObjects(),
      ];
      if (shadowProxy) {
        hideDuringShadow.push(
          this.venue.getContentGroup(),
          this.venue.getPeopleGroup()
        );
        shadowProxy.visible = true;
      }
      if (this.floorReflector) {
        hideDuringShadow.push(this.floorReflector.mesh);
      }
      if (this.setupTools) {
        hideDuringShadow.push(this.setupTools.group);
      }
      if (this.aimTool) {
        hideDuringShadow.push(this.aimTool.group);
      }
      if (this.venueObjects) {
        hideDuringShadow.push(this.venueObjects.effectsGroup);
      }
      if (this.atmosphere) {
        hideDuringShadow.push(this.atmosphere.effectsGroup);
      }
      this.lightSystem.update(
        this.renderer,
        this.scene,
        this.rig.getVisibleFixtures(),
        this.venue.sceneVersion,
        hideDuringShadow,
        this.lineMode
      );
      if (shadowProxy) {
        shadowProxy.visible = false;
      }
      this.beams.update(this.lightSystem.activeSlots, this.elapsedSec);
      const bounce = computeFloorBounceLight(this.lightSystem.activeSlots);
      this.venue.applyFloorBounce(
        bounce.color[0],
        bounce.color[1],
        bounce.color[2],
        bounce.energy,
        dt
      );
      const room = this.venue.getRoom();
      const wallRad = computeWallRadiosity(
        this.lightSystem.activeSlots,
        room.width,
        room.length
      );
      this.venue.applyWallRadiosity(wallRad, dt);
      this.venueObjects?.update(
        dt,
        this.lightSystem.activeSlots,
        this.venue.getRoomBounds()
      );
      if (this.atmosphere && this.cameraRig) {
        this.atmosphere.update(
          dt,
          this.elapsedSec,
          this.cameraRig.camera,
          this.currentSceneSpec.fixtures,
          states,
          this.lightSystem.activeSlots,
          this.haze
        );
      }
    }
    this.ledScreens?.update(dt, this.elapsedSec);

    const quadActive = this.isQuadLayoutEffective();
    const perspRect = quadActive
      ? this.quadView!.getPaneRect('perspective')
      : null;
    if (quadActive) {
      this.quadView!.syncCameras();
    }

    if (
      (!quadActive || perspRect !== null) &&
      this.floorReflector?.isEnabled() &&
      this.cameraRig &&
      this.venue &&
      this.beams
    ) {
      const hideDuringReflection: THREE.Object3D[] = [
        this.venue.getSetupGuidesGroup(),
      ];
      if (this.setupTools) {
        hideDuringReflection.push(this.setupTools.group);
      }
      if (this.aimTool) {
        hideDuringReflection.push(this.aimTool.group);
      }
      this.rig?.setOverlaysVisibleForReflection(false);
      this.beams.setReflectionPass(true);
      this.floorReflector.render(
        this.renderer,
        this.scene,
        this.cameraRig.camera,
        hideDuringReflection
      );
      this.beams.setReflectionPass(false);
      this.rig?.setOverlaysVisibleForReflection(!this.presentationMode);
    }

    if ((!quadActive || perspRect !== null) && this.post && this.cameraRig && this.beams) {
      const cam = this.cameraRig.camera;
      const target = this.cameraRig.controls.target;
      const focusDist = cam.position.distanceTo(target);
      const cinematicActive =
        this.presentationMode || this.flythrough.isPlaying();
      let velX = 0;
      let velY = 0;
      if (this.hasPrevCamPos && cinematicActive) {
        this.camDeltaVec.subVectors(cam.position, this.prevCamPos);
        this.camRightVec.setFromMatrixColumn(cam.matrixWorld, 0);
        this.camUpVec.setFromMatrixColumn(cam.matrixWorld, 1);
        const normDist = Math.max(2.5, focusDist);
        velX = (-this.camDeltaVec.dot(this.camRightVec) / normDist) * 0.55;
        velY = (-this.camDeltaVec.dot(this.camUpVec) / normDist) * 0.55;
      }
      this.prevCamPos.copy(cam.position);
      this.hasPrevCamPos = true;

      this.post.setCinematicParams(
        computeCinematicPostParams(
          cinematicActive,
          focusDist,
          [velX, velY],
          this.tier,
          0.95
        )
      );
      this.post.render(
        this.renderer,
        this.scene,
        this.cameraRig.camera,
        this.beams,
        perspRect ?? undefined
      );
    }

    // Orthographic Top / Front / Side panes in 4-view mode (direct LDR AgX, 0 FBOs/bloom/reflections)
    if (quadActive && this.quadView && this.venue && this.beams) {
      const orthoPanes: OrthoPaneId[] = ['top', 'front', 'side'];
      const prevTone = this.renderer.toneMapping;
      const prevExp = this.renderer.toneMappingExposure;
      this.renderer.toneMapping = THREE.AgXToneMapping;
      this.renderer.toneMappingExposure = this.exposure * 1.45;
      this.renderer.setRenderTarget(null);
      this.beams.setReflectionPass(true);

      for (const pane of orthoPanes) {
        const paneRect = this.quadView.getPaneRect(pane);
        if (!paneRect) continue;

        const hidden: THREE.Object3D[] = [
          ...this.venue.getOrthoHiddenObjects(pane),
        ];
        if (this.floorReflector) {
          hidden.push(this.floorReflector.mesh);
        }
        if (this.atmosphere) {
          hidden.push(this.atmosphere.effectsGroup);
        }
        if (this.setupTools) {
          hidden.push(this.setupTools.group);
        }
        const prevVis = hidden.map((o) => o.visible);
        for (const o of hidden) {
          o.visible = false;
        }

        this.renderer.setScissorTest(true);
        this.renderer.setScissor(
          paneRect.x,
          paneRect.y,
          paneRect.width,
          paneRect.height
        );
        this.renderer.setViewport(
          paneRect.x,
          paneRect.y,
          paneRect.width,
          paneRect.height
        );
        this.renderer.clear(true, true, false);
        this.renderer.render(this.scene, this.quadView.cameras[pane]);

        for (let i = 0; i < hidden.length; i++) {
          hidden[i].visible = prevVis[i];
        }
      }

      this.renderer.setScissorTest(false);
      this.beams.setReflectionPass(false);
      this.renderer.toneMapping = prevTone;
      this.renderer.toneMappingExposure = prevExp;
    }

    this.lastDrawCalls = this.renderer.info.render.calls;

    if (this.rig && this.cameraRig) {
      const rect = this.canvas3d.getBoundingClientRect();
      if (quadActive && this.quadView) {
        const pane = this.activePane;
        const paneRect = this.quadView.getPaneRect(pane);
        if (paneRect) {
          const cam =
            pane === 'perspective'
              ? this.cameraRig.camera
              : this.quadView.cameras[pane];
          const cssTop = rect.height - (paneRect.y + paneRect.height);
          this.rig.updateLabels(cam, paneRect.width, paneRect.height, paneRect.x, cssTop);
        }
      } else {
        this.rig.updateLabels(this.cameraRig.camera, rect.width, rect.height);
      }
    }
  }

  private emitPerf(elapsedMs: number, nowMs: number): void {
    const fps = Number(((this.perfFrameCount * 1000) / elapsedMs).toFixed(1));
    const sorted = this.perfFrameTimes.slice().sort((a, b) => a - b);
    const frameMsP50 = Number(percentile(sorted, 0.5).toFixed(2));
    const frameMsP95 = Number(percentile(sorted, 0.95).toFixed(2));

    const perf: PerfMessage = {
      type: 'perf',
      fps,
      frameMsP50,
      frameMsP95,
      tier: this.tier,
      drawCalls: this.lastDrawCalls,
    };
    this.lastPerf = perf;
    this.bridge.send(perf);

    if (this.hudMetaEl) {
      const phaseName = this.useMockAnimation
        ? (this.mockAnimator?.getCurrentPhaseName() ?? 'Mock')
        : this.stream.getSourceName();
      const cap = this.getEffectiveFpsCap();
      this.hudMetaEl.textContent =
        `FPS: ${perf.fps} (cap ${cap === 0 ? 'off' : cap}) | p50: ${perf.frameMsP50} ms | p95: ${perf.frameMsP95} ms\n` +
        `Tier: ${perf.tier} | Draws: ${perf.drawCalls} | Mode: ${this.mode}\n` +
        `Look: ${phaseName} | Pick: ${this.lastPickedLabel}`;
    }

    this.perfWindowStartMs = nowMs;
    this.perfFrameCount = 0;
    this.perfFrameTimes.length = 0;
  }

  private buildStandaloneHud(): void {
    const hud = this.hudEl;
    if (!hud) return;
    hud.style.display = 'flex';
    hud.innerHTML = '';

    const title = document.createElement('div');
    title.className = 'hud-title';
    title.textContent = 'SX 3D Visualiser (Standalone Test)';
    hud.appendChild(title);

    this.hudMetaEl = document.createElement('div');
    this.hudMetaEl.className = 'hud-meta';
    this.hudMetaEl.style.whiteSpace = 'pre-line';
    this.hudMetaEl.textContent = 'Starting...';
    hud.appendChild(this.hudMetaEl);

    const tierRow = document.createElement('div');
    tierRow.className = 'hud-row';
    for (const t of ['lite', 'balanced', 'ultra'] as QualityTier[]) {
      const btn = document.createElement('button');
      btn.className = 'hud-btn';
      btn.dataset.tier = t;
      btn.textContent = t.toUpperCase();
      btn.onclick = () => this.applyTier(t);
      tierRow.appendChild(btn);
    }
    hud.appendChild(tierRow);

    const camRow = document.createElement('div');
    camRow.className = 'hud-row';
    for (const p of ['home', 'top', 'front', 'side', 'fit'] as CameraPresetName[]) {
      const btn = document.createElement('button');
      btn.className = 'hud-btn';
      btn.textContent = p[0].toUpperCase() + p.slice(1);
      btn.onclick = () => this.applyCameraPreset(p);
      camRow.appendChild(btn);
    }
    hud.appendChild(camRow);

    // Mode + Setup tools row
    const modeRow = document.createElement('div');
    modeRow.className = 'hud-row';
    const setupBtn = document.createElement('button');
    setupBtn.className = 'hud-btn';
    setupBtn.dataset.toggle = 'setup';
    setupBtn.textContent = 'Setup Mode';
    setupBtn.onclick = () => {
      const next: VizMode = this.mode === 'live' ? 'setup' : 'live';
      this.handleInbound({ type: 'mode.set', mode: next });
      if (next === 'setup' && this.tool === 'select') {
        this.handleInbound({ type: 'tool.set', tool: 'move' });
      }
    };
    modeRow.appendChild(setupBtn);

    const toolTips: Record<SetupToolKind, string> = {
      select: 'Click any fixture, truss, or object to select it',
      move: 'Drag red, green, or blue arrows to move (snaps to trusses, walls, and floor)',
      rotate: 'Drag colored rings to rotate (or press Q and E keys)',
      aim: 'Click a surface in 3D to aim selected fixtures there',
    };
    for (const tk of ['select', 'move', 'rotate'] as SetupToolKind[]) {
      const btn = document.createElement('button');
      btn.className = 'hud-btn';
      btn.dataset.tool = tk;
      btn.textContent = tk[0].toUpperCase() + tk.slice(1);
      btn.title = toolTips[tk];
      btn.onclick = () => this.handleInbound({ type: 'tool.set', tool: tk });
      modeRow.appendChild(btn);
    }
    const planHudBtn = document.createElement('button');
    planHudBtn.className = 'hud-btn';
    planHudBtn.dataset.toggle = 'plan';
    planHudBtn.textContent = 'Plan';
    planHudBtn.title = 'Straight-down plan view for placing items (press again or Esc to go back)';
    planHudBtn.onclick = () => this.togglePlanView(true);
    modeRow.appendChild(planHudBtn);
    hud.appendChild(modeRow);

    const actRow = document.createElement('div');
    actRow.className = 'hud-row';

    const labelsBtn = document.createElement('button');
    labelsBtn.className = 'hud-btn';
    labelsBtn.dataset.toggle = 'labels';
    labelsBtn.textContent = 'Labels';
    labelsBtn.onclick = () => {
      this.labelMode = this.labelMode === 'off' ? 'name' : 'off';
      this.rig?.setLabelMode(this.labelMode);
      this.fallback2d.setLabelsVisible(this.labelMode !== 'off');
      this.updateHudActiveButtons();
    };
    actRow.appendChild(labelsBtn);

    const lineBtn = document.createElement('button');
    lineBtn.className = 'hud-btn';
    lineBtn.dataset.toggle = 'line';
    lineBtn.textContent = 'Lines';
    lineBtn.onclick = () => {
      this.lineMode = !this.lineMode;
      this.beams?.setLineMode(this.lineMode);
      this.updateHudActiveButtons();
    };
    actRow.appendChild(lineBtn);

    const pauseBtn = document.createElement('button');
    pauseBtn.className = 'hud-btn';
    pauseBtn.dataset.toggle = 'pause';
    pauseBtn.textContent = 'Pause';
    pauseBtn.onclick = () => {
      this.handleInbound({ type: 'active.set', active: !this.active });
    };
    actRow.appendChild(pauseBtn);

    const lossBtn = document.createElement('button');
    lossBtn.className = 'hud-btn';
    lossBtn.textContent = 'Test 2D';
    lossBtn.onclick = () => this.triggerTestContextLoss();
    actRow.appendChild(lossBtn);
    hud.appendChild(actRow);

    const phaseRow = document.createElement('div');
    phaseRow.className = 'hud-row';
    const autoBtn = document.createElement('button');
    autoBtn.className = 'hud-btn active';
    autoBtn.dataset.phase = 'auto';
    autoBtn.textContent = 'Auto';
    autoBtn.onclick = () => {
      this.mockAnimator?.setPinnedPhase(null);
      this.updateHudActiveButtons();
    };
    phaseRow.appendChild(autoBtn);

    MOCK_PHASE_NAMES.forEach((name, idx) => {
      const b = document.createElement('button');
      b.className = 'hud-btn';
      b.dataset.phase = String(idx);
      b.textContent = String(idx + 1);
      b.title = name;
      b.onclick = () => {
        this.mockAnimator?.setPinnedPhase(idx);
        this.updateHudActiveButtons();
      };
      phaseRow.appendChild(b);
    });
    hud.appendChild(phaseRow);

    const hazeWrap = document.createElement('label');
    hazeWrap.className = 'hud-slider';
    hazeWrap.innerHTML = '<span>Haze</span>';
    const hazeInput = document.createElement('input');
    hazeInput.type = 'range';
    hazeInput.min = '0';
    hazeInput.max = '1';
    hazeInput.step = '0.02';
    hazeInput.value = String(this.haze);
    this.hudHazeInput = hazeInput;
    hazeInput.oninput = () => {
      this.setHazeDensity(Number(hazeInput.value), undefined, true);
    };
    hazeWrap.appendChild(hazeInput);
    hud.appendChild(hazeWrap);

    const ambWrap = document.createElement('label');
    ambWrap.className = 'hud-slider';
    ambWrap.innerHTML = '<span>Ambient</span>';
    const ambInput = document.createElement('input');
    ambInput.type = 'range';
    ambInput.min = '0';
    ambInput.max = '1';
    ambInput.step = '0.02';
    ambInput.value = String(this.ambient);
    ambInput.oninput = () => {
      this.ambient = Number(ambInput.value);
      this.venue?.setAmbient(this.ambient);
      if (this.scene) {
        this.scene.environmentIntensity = 0.36 + this.ambient * 0.38;
      }
    };
    ambWrap.appendChild(ambInput);
    hud.appendChild(ambWrap);

    this.updateHudActiveButtons();
  }

  private setHazeDensity(
    value: number,
    presetOverride?: HazePreset,
    notifyBridge = false,
    fromHazer = false
  ): void {
    this.haze = Math.max(0, Math.min(1, value));
    this.hazePreset = presetOverride ?? hazeValueToPreset(this.haze);
    this.beams?.setHaze(this.haze);
    this.updateAtmosphericFog();
    if (!fromHazer && this.atmosphere) {
      this.atmosphere.applyPatch({ hazerAuto: false });
      this.atmosphere.setManualHazeBaseline(this.haze);
    }
    if (this.hudHazeInput) {
      this.hudHazeInput.value = String(this.haze);
    }
    this.updateHazeBarButtons();
    if (notifyBridge) {
      this.bridge.send({
        type: 'view.haze',
        preset: this.hazePreset,
        haze: this.haze,
      });
      this.emitViewState();
    }
  }

  private emitViewState(): void {
    this.bridge.send({
      type: 'view.state',
      hazePreset: this.hazePreset,
      haze: this.haze,
      aimEnabled: this.aimMode,
      mode: this.mode,
      tool: this.tool,
    });
  }

  private updateAtmosphericFog(): void {
    if (!this.sceneFog) return;
    // Gentle atmospheric room depth veil scaled by haze density (0 when Off)
    this.sceneFog.density =
      this.haze <= 0.01 ? 0 : 0.0012 + Math.pow(this.haze, 1.35) * 0.0115;
  }

  private buildHazeBar(): void {
    const bar = this.hazeBarEl;
    if (!bar) return;
    if (!this.showHazeBar || this.contextLost) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'flex';
    bar.innerHTML = '';

    // Prevent clicks on the haze bar from triggering 3D picking or OrbitControls
    bar.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    bar.addEventListener('pointerup', (ev) => ev.stopPropagation());
    bar.addEventListener('wheel', (ev) => ev.stopPropagation());

    const label = document.createElement('span');
    label.className = 'haze-bar-label';
    label.dataset.hazeGroup = '1';
    label.textContent = 'Haze';
    bar.appendChild(label);

    const isDock = this.hostMode === 'dock';
    const autoBtn = document.createElement('button');
    autoBtn.type = 'button';
    autoBtn.className = 'haze-bar-btn';
    autoBtn.dataset.hazeAuto = '1';
    autoBtn.textContent = 'Auto';
    autoBtn.title = 'Follow live haze machine fixture';
    autoBtn.style.display = 'none';
    autoBtn.onclick = () => {
      if (!this.atmosphere) return;
      this.atmosphere.applyPatch({ hazerAuto: true });
      this.updateHazeBarButtons();
    };
    bar.appendChild(autoBtn);

    const presets: Array<{ id: HazePreset; label: string }> = [
      { id: 'off', label: 'Off' },
      { id: 'light', label: 'Light' },
      { id: 'medium', label: isDock ? 'Med' : 'Medium' },
      { id: 'heavy', label: 'Heavy' },
    ];
    for (const p of presets) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'haze-bar-btn';
      btn.dataset.hazePreset = p.id;
      btn.textContent = p.label;
      btn.onclick = () => {
        this.setHazeDensity(HAZE_PRESET_VALUES[p.id], p.id, true);
      };
      bar.appendChild(btn);
    }

    const sep = document.createElement('span');
    sep.className = 'haze-bar-sep';
    sep.dataset.hazeGroup = '1';
    bar.appendChild(sep);

    if (isDock) {
      const homeBtn = document.createElement('button');
      homeBtn.type = 'button';
      homeBtn.className = 'haze-bar-btn';
      homeBtn.dataset.action = 'home';
      homeBtn.textContent = 'Home';
      homeBtn.onclick = () => {
        this.applyCameraPreset('home');
      };
      bar.appendChild(homeBtn);
    } else {
      const planBtn = document.createElement('button');
      planBtn.type = 'button';
      planBtn.className = 'haze-bar-btn';
      planBtn.dataset.action = 'plan';
      planBtn.textContent = 'Plan';
      planBtn.title = 'Straight-down plan view for placing items (press again or Esc to go back)';
      planBtn.style.display = this.mode === 'setup' ? '' : 'none';
      planBtn.onclick = () => {
        this.togglePlanView(true);
      };
      bar.appendChild(planBtn);

      const aimBtn = document.createElement('button');
      aimBtn.type = 'button';
      aimBtn.className = 'haze-bar-btn';
      aimBtn.dataset.action = 'aim';
      aimBtn.textContent = 'Aim';
      aimBtn.onclick = () => {
        this.setAimMode(!this.aimMode);
        this.emitViewState();
      };
      bar.appendChild(aimBtn);

      const crowdBtn = document.createElement('button');
      crowdBtn.type = 'button';
      crowdBtn.className = 'haze-bar-btn';
      crowdBtn.dataset.action = 'crowd';
      crowdBtn.textContent = 'Crowd: Off';
      crowdBtn.onclick = () => {
        const order: CrowdDensityPreset[] = ['off', 'light', 'medium', 'packed'];
        const nextIdx = (order.indexOf(this.crowdDensityPreset) + 1) % order.length;
        this.setCrowdDensity(order[nextIdx]);
      };
      bar.appendChild(crowdBtn);
      const fxSep = document.createElement('span');
      fxSep.className = 'haze-bar-sep';
      bar.appendChild(fxSep);

      const fxItems: Array<{
        key: 'lowFog' | 'co2' | 'sparkulars' | 'lasers';
        label: string;
      }> = [
        { key: 'lowFog', label: 'Fog' },
        { key: 'co2', label: 'CO2' },
        { key: 'sparkulars', label: 'Sparks' },
        { key: 'lasers', label: 'Laser' },
      ];
      for (const item of fxItems) {
        const fxBtn = document.createElement('button');
        fxBtn.type = 'button';
        fxBtn.className = 'haze-bar-btn';
        fxBtn.dataset.fxKey = item.key;
        fxBtn.textContent = item.label;
        fxBtn.onclick = () => {
          if (!this.atmosphere) return;
          const st = this.atmosphere.getState();
          const cur = st[item.key];
          this.atmosphere.applyPatch({ [item.key]: cur > 0.05 ? 0 : 1 });
          this.updateHazeBarButtons();
        };
        bar.appendChild(fxBtn);
      }
      if (this.hostMode === 'window' || this.hostMode === 'standalone') {
        const quadBtn = document.createElement('button');
        quadBtn.type = 'button';
        quadBtn.className = 'haze-bar-btn';
        quadBtn.dataset.action = 'quad';
        quadBtn.textContent = '4-view';
        quadBtn.onclick = () => {
          this.setViewLayout(
            this.viewLayout === 'quad' ? 'single' : 'quad',
            undefined,
            true
          );
          this.updateHazeBarButtons();
        };
        bar.appendChild(quadBtn);
      }
      if (this.windowTicket) {
        const release = document.createElement('button');
        release.type = 'button';
        release.className = 'haze-bar-btn';
        release.textContent = 'Release aim';
        release.onclick = () => void this.windowAim('/api/viz/aim/release', {}, 'Aim released.');
        bar.appendChild(release);
      }
    }

    this.updateHazeBarButtons();
  }

  private updateHazeBarButtons(): void {
    if (!this.hazeBarEl) return;
    const atmosState = this.atmosphere?.getState();
    const hazerAuto = atmosState?.hazerAuto ?? false;
    const hasHazer = (atmosState?.hazerFixtureCount ?? 0) > 0;
    const hazeGroupEls =
      this.hazeBarEl.querySelectorAll<HTMLElement>('[data-haze-group="1"]');
    for (const el of hazeGroupEls) {
      el.style.display = this.hideWebHaze ? 'none' : '';
    }
    const buttons =
      this.hazeBarEl.querySelectorAll<HTMLButtonElement>('.haze-bar-btn');
    for (const btn of buttons) {
      if (btn.dataset.hazeAuto) {
        btn.style.display =
          !this.hideWebHaze && (hasHazer || hazerAuto) ? '' : 'none';
        btn.classList.toggle('active', hazerAuto);
      } else if (btn.dataset.hazePreset) {
        btn.style.display = this.hideWebHaze ? 'none' : '';
        btn.classList.toggle(
          'active',
          !hazerAuto && btn.dataset.hazePreset === this.hazePreset
        );
      } else if (btn.dataset.action === 'quad') {
        btn.classList.toggle('active', this.viewLayout === 'quad');
      } else if (btn.dataset.action === 'plan') {
        btn.style.display = this.mode === 'setup' ? '' : 'none';
        btn.classList.toggle('active', Boolean(this.cameraRig?.isPlanView()));
      } else if (btn.dataset.action === 'aim') {
        btn.style.display = this.hideWebAim ? 'none' : '';
        btn.classList.toggle('active', this.aimMode);
      } else if (btn.dataset.action === 'crowd') {
        const labelMap: Record<CrowdDensityPreset, string> = {
          off: 'Crowd: Off',
          light: 'Crowd: Light',
          medium: 'Crowd: Med',
          packed: 'Crowd: Full',
        };
        btn.textContent = labelMap[this.crowdDensityPreset];
        btn.classList.toggle('active', this.crowdDensityPreset !== 'off');
      } else if (btn.dataset.fxKey && atmosState) {
        const key = btn.dataset.fxKey as 'lowFog' | 'co2' | 'sparkulars' | 'lasers';
        btn.classList.toggle('active', atmosState[key] > 0.05);
      }
    }
  }

  private captureSnapshotNow(triggerDownload = true): unknown {
    if (this.contextLost || !this.renderer) {
      this.bridge.sendError('Cannot capture snapshot while 3D renderer is inactive');
      return null;
    }
    const res = this.recorder.captureSnapshot(
      this.canvas3d,
      () => this.renderFrame(0),
      triggerDownload
    );
    if (res) {
      this.showTransientToast('Saved PNG');
    }
    return res;
  }

  private startVideoRecording(fps?: number): boolean {
    if (this.contextLost || !this.renderer) {
      this.bridge.sendError('Cannot record video while 3D renderer is inactive');
      return false;
    }
    const targetFps = fps ?? this.getEffectiveFpsCap();
    const ok = this.recorder.startRecording(this.canvas3d, targetFps);
    this.updateMediaBarUi();
    return ok;
  }

  private async stopVideoRecording(): Promise<unknown> {
    const res = await this.recorder.stopRecording();
    this.updateMediaBarUi();
    if (res) {
      this.showTransientToast('Saved Video');
    }
    return res;
  }

  private handleCameraPathCommand(
    action: 'addKey' | 'clear' | 'play' | 'stop' | 'setKeys',
    keys?: Array<{
      position: [number, number, number];
      target: [number, number, number];
      fovDeg?: number;
      durationSec?: number;
    }>,
    loop = true
  ): void {
    if (action === 'addKey' && this.cameraRig) {
      const pose = this.cameraRig.getPose();
      this.flythrough.addKey(pose.position, pose.target, pose.fovDeg);
    } else if (action === 'setKeys' && keys) {
      this.flythrough.setKeys(keys);
    } else if (action === 'clear') {
      this.flythrough.clearKeys();
    } else if (action === 'play') {
      const started = this.flythrough.play(loop);
      if (!started) {
        this.showTransientToast('Add at least 2 keys');
      }
    } else if (action === 'stop') {
      this.flythrough.stop();
    }
    this.emitFlythroughState();
    this.updatePathPopoverUi();
    this.updateMediaBarUi();
  }

  private emitFlythroughState(): void {
    this.bridge.send({
      type: 'camera.pathState',
      playing: this.flythrough.isPlaying(),
      keyCount: this.flythrough.getKeyCount(),
    });
  }

  private setPresentationMode(enabled: boolean): void {
    if (this.presentationMode === enabled) return;
    this.presentationMode = enabled;
    if (enabled) {
      this.presentationElapsedSec = 0;
      this.pathPopoverOpen = false;
      this.renderPopoverOpen = false;
      const rootEl = document.documentElement;
      if (typeof rootEl.requestFullscreen === 'function' && !document.fullscreenElement) {
        void rootEl.requestFullscreen().catch(() => {
          // Non-fatal in headless or embedded WebView environments
        });
      }
    } else if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      void document.exitFullscreen().catch(() => {
        // Ignore fullscreen exit errors
      });
    }
    this.venue?.setFloorPlanPresentationMode(this.presentationMode);
    if (this.presentationMode && this.floorPlanCalibrating) {
      this.setFloorPlanCalibrating(false);
    }
    this.updateChromeVisibility();
    this.bridge.send({
      type: 'view.presentationChanged',
      enabled: this.presentationMode,
    });
  }

  private setPackageTier(tierId: string | null, emit = true): void {
    const next =
      tierId && this.packageTiers.some((t) => t.id === tierId) ? tierId : null;
    this.activePackageTierId = next;
    this.applyPackageTierVisibility();
    this.updateTierBarUi();
    if (emit) {
      this.bridge.send({
        type: 'view.packageTierChanged',
        tierId: this.activePackageTierId,
      });
    }
  }

  private applyPackageTierVisibility(): void {
    this.venue?.setPackageTierVisibility(
      this.activePackageTierId,
      this.packageTiers
    );
    this.rig?.setPackageTierVisibility(
      this.activePackageTierId,
      this.packageTiers
    );
    this.venueObjects?.setPackageTierVisibility(
      this.activePackageTierId,
      this.packageTiers
    );
    this.lightSystem?.shadowAtlas.invalidateAll();
  }

  private updateTierBarUi(): void {
    const el = this.tierBarEl ?? document.getElementById('viz-tier-bar');
    if (!el) return;
    this.tierBarEl = el;
    const show =
      this.presentationMode && !this.contextLost && this.packageTiers.length > 0;
    if (!show) {
      el.style.display = 'none';
      return;
    }
    el.innerHTML = '';
    for (const tier of this.packageTiers) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tier-pill-btn';
      btn.textContent = tier.name;
      const isLast = tier.id === this.packageTiers[this.packageTiers.length - 1]?.id;
      const active =
        this.activePackageTierId === tier.id ||
        (this.activePackageTierId === null && isLast);
      btn.classList.toggle('active', active);
      btn.onclick = (ev) => {
        ev.stopPropagation();
        this.setPackageTier(tier.id, true);
      };
      el.appendChild(btn);
    }
    el.style.display = 'flex';
  }

  private setFloorPlanCalibrating(active: boolean): void {
    this.floorPlanCalibrating = active;
    this.floorPlanPointA = null;
    this.floorPlanPointB = null;
    this.venue?.setFloorPlanCalibrationMarkers(null, null);
    this.updateFloorPlanCalibBanner();
  }

  private updateFloorPlanCalibBanner(): void {
    const el =
      this.fpCalibBannerEl ?? document.getElementById('viz-fp-calib-banner');
    if (!el) return;
    this.fpCalibBannerEl = el;
    if (!this.floorPlanCalibrating || this.presentationMode || this.contextLost) {
      el.style.display = 'none';
      return;
    }
    el.textContent = !this.floorPlanPointA
      ? 'Floor plan scale: click first point on a known wall or length'
      : !this.floorPlanPointB
        ? 'Floor plan scale: click second point on the plan'
        : 'Floor plan scale: 2 points picked - enter distance in Setup';
    el.style.display = 'block';
  }

  private handleFloorPlanCalibrateClick(ev: PointerEvent): void {
    if (!this.cameraRig || !this.venue) return;
    const rect = this.canvas3d.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    this.dblClickNdc.set(nx, ny);
    const cam = this.cameraRig.camera;
    this.dblClickRaycaster.setFromCamera(this.dblClickNdc, cam);
    const hit = this.dblClickRaycaster.ray.intersectPlane(
      this.floorPlane,
      this.floorHitVec
    );
    if (!hit) return;
    ev.stopPropagation();
    const pt: [number, number] = [hit.x, hit.z];
    if (!this.floorPlanPointA || this.floorPlanPointB) {
      this.floorPlanPointA = pt;
      this.floorPlanPointB = null;
      this.venue.setFloorPlanCalibrationMarkers(this.floorPlanPointA, null);
      this.updateFloorPlanCalibBanner();
      return;
    }
    this.floorPlanPointB = pt;
    this.venue.setFloorPlanCalibrationMarkers(
      this.floorPlanPointA,
      this.floorPlanPointB
    );
    const measuredM = Math.hypot(
      this.floorPlanPointB[0] - this.floorPlanPointA[0],
      this.floorPlanPointB[1] - this.floorPlanPointA[1]
    );
    this.updateFloorPlanCalibBanner();
    if (measuredM > 1e-4) {
      this.bridge.send({
        type: 'floorplan.calibrated',
        pointA: this.floorPlanPointA,
        pointB: this.floorPlanPointB,
        measuredM,
      });
    }
  }

  private updateChromeVisibility(): void {
    const hide = this.presentationMode || this.contextLost;
    if (this.hazeBarEl) {
      this.hazeBarEl.style.display = !hide && this.showHazeBar ? 'flex' : 'none';
    }
    if (this.mediaBarEl) {
      this.mediaBarEl.style.display =
        !hide && this.showMediaBar ? 'flex' : 'none';
    }
    if (this.pathPopoverEl) {
      this.pathPopoverEl.style.display =
        !hide && this.showMediaBar && this.pathPopoverOpen ? 'flex' : 'none';
    }
    if (this.renderPopoverEl) {
      this.renderPopoverEl.style.display =
        !hide && this.showMediaBar && this.renderPopoverOpen ? 'flex' : 'none';
    }
    if (this.hudEl) {
      this.hudEl.style.display =
        !hide && this.showStandaloneHud ? 'flex' : 'none';
    }
    if (this.labelsEl) {
      this.labelsEl.style.display = hide ? 'none' : 'block';
    }
    this.updateKeysPanelVisibility();
    this.updateCalibrationOverlay();
    if (this.statusPillEl) {
      this.statusPillEl.style.display =
        !hide && this.hostMode === 'window' && this.statusText.length > 0
          ? 'flex'
          : 'none';
    }
    if (this.aimReadoutEl) {
      if (hide) {
        this.aimReadoutEl.style.display = 'none';
      } else if (this.aimMode || this.aimTool?.getTarget()) {
        this.aimReadoutEl.style.display = 'block';
      }
    }
    if (this.aimTool) {
      this.aimTool.group.visible = !hide;
    }
    this.rig?.setOverlaysVisibleForReflection(!hide);
    if (this.recPillEl && this.presentationMode) {
      this.recPillEl.style.display = 'none';
    }
    this.updateQuadChrome();
    this.updateTierBarUi();
    this.updateFloorPlanCalibBanner();
  }

  private isQuadLayoutEffective(): boolean {
    return (
      this.viewLayout === 'quad' &&
      this.hostMode !== 'dock' &&
      !this.presentationMode &&
      !this.contextLost &&
      Boolean(this.quadView)
    );
  }

  private isQuadPhoneMode(): boolean {
    const r = this.canvas3d.getBoundingClientRect();
    const w = Math.round(r.width || this.lastCssW || window.innerWidth);
    return isPhoneQuadViewport(w);
  }

  private getPerspectiveRenderSize(
    cssW: number,
    cssH: number
  ): { cssW: number; cssH: number } {
    if (this.isQuadLayoutEffective() && !isPhoneQuadViewport(cssW)) {
      const halfW = Math.max(1, Math.floor(cssW * 0.5));
      const halfH = Math.max(1, Math.floor(cssH * 0.5));
      return { cssW: Math.max(1, cssW - halfW), cssH: halfH };
    }
    return { cssW: Math.max(1, cssW), cssH: Math.max(1, cssH) };
  }

  private persistQuadChoice(): void {
    if (this.hostMode === 'dock') return;
    try {
      window.localStorage?.setItem('sx_viz_layout', this.viewLayout);
      window.localStorage?.setItem('sx_viz_pane', this.activePane);
    } catch {
      // Ignore restricted storage
    }
  }

  private emitLayoutChanged(phoneOverride?: boolean): void {
    const phoneMode = phoneOverride ?? this.isQuadPhoneMode();
    this.lastReportedPhoneMode = phoneMode;
    this.bridge.send({
      type: 'view.layoutChanged',
      layout: this.viewLayout,
      activePane: this.activePane,
      phoneMode,
    });
  }

  private setViewLayout(
    layout: ViewLayoutMode,
    activePane?: ViewPaneId,
    emit = true
  ): void {
    const nextLayout: ViewLayoutMode =
      this.hostMode === 'dock' ? 'single' : layout;
    const nextPane: ViewPaneId = activePane ?? this.activePane;
    const phoneMode = this.isQuadPhoneMode();
    const phoneChanged = phoneMode !== this.lastReportedPhoneMode;
    const changed =
      nextLayout !== this.viewLayout ||
      nextPane !== this.activePane ||
      phoneChanged;
    this.viewLayout = nextLayout;
    this.activePane = nextPane;
    this.quadView?.setLayout(nextLayout);
    this.quadView?.setActivePane(nextPane);
    this.persistQuadChoice();
    this.updateQuadChrome();

    if (this.renderer && this.cameraRig && this.post) {
      const rect = this.canvas3d.getBoundingClientRect();
      const cssW = Math.max(1, Math.round(rect.width || this.lastCssW || window.innerWidth));
      const cssH = Math.max(1, Math.round(rect.height || this.lastCssH || window.innerHeight));
      const dpr = this.getEffectiveDpr(this.tier);
      const pSize = this.getPerspectiveRenderSize(cssW, cssH);
      this.cameraRig.resize(pSize.cssW, pSize.cssH);
      this.quadView?.syncCameras();
      this.post.resize(
        Math.max(2, Math.floor(pSize.cssW * dpr)),
        Math.max(2, Math.floor(pSize.cssH * dpr))
      );
    }

    if ((changed && emit) || phoneChanged) {
      this.emitLayoutChanged(phoneMode);
    }
    this.updateHazeBarButtons();
  }

  private buildQuadPhoneBar(): void {
    const bar = this.quadPhoneBarEl;
    if (!bar) return;
    bar.innerHTML = '';
    const items: Array<{ id: ViewPaneId; label: string }> = [
      { id: 'top', label: 'Top' },
      { id: 'front', label: 'Front' },
      { id: 'side', label: 'Side' },
      { id: 'perspective', label: '3D' },
    ];
    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quad-phone-btn';
      btn.dataset.pane = item.id;
      btn.textContent = item.label;
      btn.onclick = () => {
        this.setViewLayout('quad', item.id, true);
      };
      bar.appendChild(btn);
    }
  }

  private updateQuadChrome(): void {
    const quad = this.isQuadLayoutEffective();
    const phone = this.isQuadPhoneMode();
    if (this.quadOverlayEl) {
      this.quadOverlayEl.classList.toggle('quad-grid', quad && !phone);
      const tags = this.quadOverlayEl.querySelectorAll<HTMLElement>('.quad-pane-tag');
      tags.forEach((tag) => {
        tag.classList.toggle('active', tag.dataset.pane === this.activePane);
      });
    }
    if (this.quadPhoneBarEl) {
      const showWebSwitcher =
        quad &&
        phone &&
        this.hostMode !== 'webview' &&
        this.hostMode !== 'iframe';
      this.quadPhoneBarEl.style.display = showWebSwitcher ? 'flex' : 'none';
      const btns = this.quadPhoneBarEl.querySelectorAll<HTMLButtonElement>('.quad-phone-btn');
      btns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.pane === this.activePane);
      });
    }
  }

  private showTransientToast(text: string): void {
    if (!this.recPillEl || this.presentationMode || this.recorder.isRecording()) {
      return;
    }
    this.recPillEl.classList.remove('recording');
    this.recPillEl.textContent = text;
    this.recPillEl.style.display = 'flex';
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastTimer = null;
      if (this.recPillEl && !this.recorder.isRecording()) {
        this.recPillEl.style.display = 'none';
      }
    }, 2000);
  }

  private updateRecordingUi(recording: boolean, elapsedSec: number): void {
    const mins = Math.floor(elapsedSec / 60);
    const secs = Math.floor(elapsedSec % 60);
    const clock = `${mins}:${String(secs).padStart(2, '0')}`;
    if (this.recPillEl) {
      if (recording && !this.presentationMode) {
        this.recPillEl.classList.add('recording');
        this.recPillEl.textContent = `REC ${clock}`;
        this.recPillEl.style.display = 'flex';
      } else if (!recording) {
        this.recPillEl.classList.remove('recording');
        if (this.toastTimer === null) {
          this.recPillEl.style.display = 'none';
        }
      }
    }
    this.updateMediaBarUi(clock);
  }

  private updateStatusPill(
    state:
      | 'disconnected'
      | 'connecting'
      | 'connected'
      | 'idle'
      | 'live'
      | 'blind'
      | 'patchMismatch'
      | 'outputLost',
    source?: string,
    message?: string
  ): void {
    if (this.hostMode !== 'window') return;
    if (state === 'blind') {
      const detail = message && message.trim().length > 0 ? message.replace(/^Blind preview:\s*/i, '') : 'Offline preview';
      this.statusText = `BLIND PREVIEW (NOT LIVE) - ${detail}. Stage lights are unchanged.`;
      this.statusTone = 'warn';
    } else if (state === 'live') {
      const label = message && message.trim().length > 0 ? message : source ?? 'SX Player';
      this.statusText = `Live: ${label}`;
      this.statusTone = 'live';
    } else if (state === 'idle') {
      this.statusText = message && message.trim().length > 0 ? message : 'Idle';
      this.statusTone = 'neutral';
    } else if (state === 'connecting') {
      this.statusText = 'Connecting to live stream...';
      this.statusTone = 'neutral';
    } else if (state === 'connected') {
      this.statusText = 'Connected';
      this.statusTone = 'live';
    } else if (state === 'patchMismatch' || state === 'outputLost') {
      this.statusText = message && message.trim().length > 0 ? message : state;
      this.statusTone = 'warn';
    } else {
      this.statusText = 'Stream disconnected';
      this.statusTone = 'warn';
    }

    if (this.statusPillEl) {
      this.statusPillEl.textContent = this.statusText;
      this.statusPillEl.classList.toggle('live', this.statusTone === 'live');
      this.statusPillEl.classList.toggle('warn', this.statusTone === 'warn');
      this.statusPillEl.style.display =
        !this.presentationMode && !this.contextLost && this.statusText.length > 0
          ? 'flex'
          : 'none';
    }
  }

  private buildMediaBar(): void {
    const bar = this.mediaBarEl;
    if (!bar) return;
    if (!this.showMediaBar) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'flex';
    bar.innerHTML = '';

    bar.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    bar.addEventListener('pointerup', (ev) => ev.stopPropagation());
    bar.addEventListener('wheel', (ev) => ev.stopPropagation());

    const pngBtn = document.createElement('button');
    pngBtn.type = 'button';
    pngBtn.className = 'haze-bar-btn';
    pngBtn.dataset.mediaAction = 'snapshot';
    pngBtn.textContent = 'PNG';
    pngBtn.onclick = () => {
      this.captureSnapshotNow(true);
    };
    bar.appendChild(pngBtn);

    const recBtn = document.createElement('button');
    recBtn.type = 'button';
    recBtn.className = 'haze-bar-btn';
    recBtn.dataset.mediaAction = 'record';
    recBtn.textContent = 'Rec';
    recBtn.onclick = () => {
      if (this.recorder.isRecording()) {
        void this.stopVideoRecording();
      } else {
        this.startVideoRecording();
      }
    };
    bar.appendChild(recBtn);

    const pathBtn = document.createElement('button');
    pathBtn.type = 'button';
    pathBtn.className = 'haze-bar-btn';
    pathBtn.dataset.mediaAction = 'path';
    pathBtn.textContent = 'Path';
    pathBtn.onclick = () => {
      this.pathPopoverOpen = !this.pathPopoverOpen;
      if (this.pathPopoverOpen) this.renderPopoverOpen = false;
      this.updateChromeVisibility();
      this.updateMediaBarUi();
      this.updatePathPopoverUi();
    };
    bar.appendChild(pathBtn);

    const presBtn = document.createElement('button');
    presBtn.type = 'button';
    presBtn.className = 'haze-bar-btn';
    presBtn.dataset.mediaAction = 'present';
    presBtn.textContent = 'Present';
    presBtn.onclick = () => {
      this.setPresentationMode(!this.presentationMode);
    };
    bar.appendChild(presBtn);

    const renderBtn = document.createElement('button');
    renderBtn.type = 'button';
    renderBtn.className = 'haze-bar-btn';
    renderBtn.dataset.mediaAction = 'render';
    renderBtn.textContent = 'Render';
    renderBtn.onclick = () => {
      this.renderPopoverOpen = !this.renderPopoverOpen;
      if (this.renderPopoverOpen) this.pathPopoverOpen = false;
      this.updateChromeVisibility();
      this.updateMediaBarUi();
      this.updateRenderPopoverUi();
    };
    bar.appendChild(renderBtn);

    this.buildPathPopover();
    this.buildRenderPopover();
    this.updateMediaBarUi();
  }

  private buildRenderPopover(): void {
    const pop = this.renderPopoverEl;
    if (!pop) return;
    pop.innerHTML = '';
    pop.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    pop.addEventListener('pointerup', (ev) => ev.stopPropagation());
    pop.addEventListener('wheel', (ev) => ev.stopPropagation());

    const title = document.createElement('div');
    title.className = 'render-pop-title';
    title.textContent = 'Offline Path-Traced Render';
    pop.appendChild(title);

    // Mode selector: Still / Turntable / Flythrough
    const modeRow = document.createElement('div');
    modeRow.className = 'render-pop-row';
    const modeLbl = document.createElement('span');
    modeLbl.className = 'render-pop-label';
    modeLbl.textContent = 'Mode';
    const modeGrp = document.createElement('div');
    modeGrp.className = 'render-pop-group';
    for (const [k, label] of [
      ['still', 'Still'],
      ['turntable', 'Turntable'],
      ['flythrough', 'Fly'],
    ] as Array<[RenderKind, string]>) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'haze-bar-btn';
      btn.dataset.renderKind = k;
      btn.textContent = label;
      btn.onclick = () => {
        this.renderOptKind = k;
        if (k !== 'still' && this.renderOptRes === '4k') {
          this.renderOptRes = '720p';
        }
        this.renderOptSamples = k === 'still' ? 48 : 16;
        this.updateRenderPopoverUi();
      };
      modeGrp.appendChild(btn);
    }
    modeRow.append(modeLbl, modeGrp);
    pop.appendChild(modeRow);

    // Resolution selector
    const resRow = document.createElement('div');
    resRow.className = 'render-pop-row';
    const resLbl = document.createElement('span');
    resLbl.className = 'render-pop-label';
    resLbl.textContent = 'Size';
    const resGrp = document.createElement('div');
    resGrp.className = 'render-pop-group';
    for (const [r, label] of [
      ['720p', '720p'],
      ['1080p', '1080p'],
      ['4k', '4K'],
    ] as Array<['720p' | '1080p' | '4k', string]>) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'haze-bar-btn';
      btn.dataset.renderRes = r;
      btn.textContent = label;
      btn.onclick = () => {
        this.renderOptRes = r;
        this.updateRenderPopoverUi();
      };
      resGrp.appendChild(btn);
    }
    resRow.append(resLbl, resGrp);
    pop.appendChild(resRow);

    // Quality / Samples selector
    const sppRow = document.createElement('div');
    sppRow.className = 'render-pop-row';
    const sppLbl = document.createElement('span');
    sppLbl.className = 'render-pop-label';
    sppLbl.textContent = 'Quality';
    const sppGrp = document.createElement('div');
    sppGrp.className = 'render-pop-group';
    for (const [spp, label] of [
      [16, 'Fast'],
      [48, 'High'],
      [96, 'Ultra'],
    ] as Array<[number, string]>) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'haze-bar-btn';
      btn.dataset.renderSpp = String(spp);
      btn.textContent = label;
      btn.onclick = () => {
        this.renderOptSamples = spp;
        this.updateRenderPopoverUi();
      };
      sppGrp.appendChild(btn);
    }
    sppRow.append(sppLbl, sppGrp);
    pop.appendChild(sppRow);

    const startBtn = document.createElement('button');
    startBtn.type = 'button';
    startBtn.className = 'render-start-btn';
    startBtn.textContent = 'Start Render';
    startBtn.onclick = () => {
      this.requestOrStartOfflineRender();
    };
    pop.appendChild(startBtn);

    this.updateRenderPopoverUi();
  }

  private updateRenderPopoverUi(): void {
    const pop = this.renderPopoverEl;
    if (!pop) return;
    pop.querySelectorAll<HTMLButtonElement>('[data-render-kind]').forEach((b) => {
      b.classList.toggle('active', b.dataset.renderKind === this.renderOptKind);
    });
    pop.querySelectorAll<HTMLButtonElement>('[data-render-res]').forEach((b) => {
      b.classList.toggle('active', b.dataset.renderRes === this.renderOptRes);
    });
    pop.querySelectorAll<HTMLButtonElement>('[data-render-spp]').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.renderSpp) === this.renderOptSamples);
    });
  }

  private buildSelectedRenderOptions(): RenderStartOptions {
    const dims =
      this.renderOptRes === '4k'
        ? [3840, 2160]
        : this.renderOptRes === '720p'
          ? [1280, 720]
          : [1920, 1080];
    const isClip = this.renderOptKind !== 'still';
    const format: RenderFormat = isClip ? 'mp4' : 'png';
    return {
      kind: this.renderOptKind,
      width: dims[0],
      height: dims[1],
      samples: this.renderOptSamples,
      durationSec: isClip ? 4 : undefined,
      fps: isClip ? 24 : undefined,
      format,
    };
  }

  private requestOrStartOfflineRender(): void {
    this.pressedMoveKeys.clear();
    const opts = this.buildSelectedRenderOptions();
    this.renderPopoverOpen = false;
    this.updateChromeVisibility();
    this.updateMediaBarUi();
    // Inside embedded Flutter hosts (iframe/webview), emit render.request so C16
    // allocates the engine job ID and sends render.start back. Standalone runs directly.
    if (this.hostMode === 'iframe' || this.hostMode === 'webview') {
      this.bridge.send({ type: 'render.request', ...opts });
      return;
    }
    void this.startOfflineRender(opts);
  }

  private hideRenderModal(): void {
    if (this.renderModalEl) {
      this.renderModalEl.style.display = 'none';
    }
  }

  private cancelOfflineRender(jobId?: string): void {
    this.offlineTracer?.cancel(jobId);
  }

  private async startOfflineRender(
    options?: RenderStartOptions & { jobId?: string }
  ): Promise<OfflineRenderResult | null> {
    if (
      !this.renderer ||
      !this.scene ||
      !this.cameraRig ||
      !this.venue ||
      !this.beams ||
      !this.lightSystem ||
      !this.renderPreviewCanvas
    ) {
      return null;
    }
    if (this.offlineTracer?.isRunning()) {
      return null;
    }

    this.renderPopoverOpen = false;
    this.pathPopoverOpen = false;
    this.updateChromeVisibility();
    this.updateMediaBarUi();

    if (this.renderModalEl) {
      this.renderModalEl.style.display = 'flex';
    }
    if (this.renderBarEl) {
      this.renderBarEl.style.width = '0%';
    }
    if (this.renderMetaEl) {
      this.renderMetaEl.textContent = 'Building path-tracing scene...';
    }
    if (this.renderBadgeEl) {
      this.renderBadgeEl.textContent = 'Path Tracer';
    }
    if (this.renderCancelBtn) {
      this.renderCancelBtn.textContent = 'Cancel';
    }

    // Lazily allocate OfflinePathTracer strictly on demand (never in live loop)
    if (!this.offlineTracer) {
      this.offlineTracer = new OfflinePathTracer();
    }

    const excludeSet = new Set<THREE.Object3D>([
      this.beams.group,
      this.venue.getSetupGuidesGroup(),
    ]);
    if (this.floorReflector) excludeSet.add(this.floorReflector.mesh);
    if (this.setupTools) excludeSet.add(this.setupTools.group);
    if (this.aimTool) excludeSet.add(this.aimTool.group);
    if (this.venueObjects) excludeSet.add(this.venueObjects.effectsGroup);
    if (this.atmosphere) excludeSet.add(this.atmosphere.effectsGroup);

    const res = await this.offlineTracer.runJob(options, {
      renderer: this.renderer,
      liveScene: this.scene,
      liveCamera: this.cameraRig.camera,
      orbitTarget: this.cameraRig.controls.target,
      roomBounds: this.venue.getRoomBounds(),
      beams: this.beams,
      activeSlots: this.lightSystem.activeSlots,
      flythroughKeys: this.flythrough.getKeys(),
      exposure: this.exposure,
      halfFloatSupported: this.caps.halfFloatRenderTarget,
      excludeFromPathTrace: excludeSet,
      previewCanvas: this.renderPreviewCanvas,
      browserDownload: this.hostMode !== 'webview',
      onProgress: (msg) => {
        this.bridge.send(msg);
        if (this.renderBarEl) {
          this.renderBarEl.style.width = `${Math.round(msg.progress * 100)}%`;
        }
        if (this.renderMetaEl) {
          const pct = Math.round(msg.progress * 100);
          this.renderMetaEl.textContent = `${msg.message ?? msg.status} (${pct}%)`;
        }
      },
      onExportChunk: (chunk) => {
        this.bridge.send(chunk);
      },
      renderFallbackRaster: (cam) => {
        if (!this.post || !this.renderer || !this.scene || !this.beams) return;
        this.post.render(this.renderer, this.scene, cam, this.beams);
      },
    });

    if (this.renderBadgeEl) {
      this.renderBadgeEl.textContent =
        res.engine === 'pathtracer' ? 'Path Tracer + Volumetrics' : 'HDR Raster Fallback';
    }

    if (res.status === 'cancelled') {
      this.hideRenderModal();
      this.showTransientToast('Render cancelled');
    } else if (res.status === 'completed') {
      if (this.renderCancelBtn) {
        this.renderCancelBtn.textContent = 'Close';
      }
      if (this.renderMetaEl) {
        const secs = (res.elapsedMs / 1000).toFixed(1);
        this.renderMetaEl.textContent = `Complete: ${res.samplesRendered} samples in ${secs}s`;
      }
      this.showTransientToast(this.hostMode === 'webview' ? 'Render ready to save' : 'Render complete');
    } else {
      if (this.renderCancelBtn) {
        this.renderCancelBtn.textContent = 'Close';
      }
      this.showTransientToast(res.message || 'Render failed');
    }

    // Re-sync live render targets after restoring renderer dimensions
    this.lastCssW = 0;
    this.handleResize();
    return res;
  }

  private buildPathPopover(): void {
    const pop = this.pathPopoverEl;
    if (!pop) return;
    pop.innerHTML = '';
    pop.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    pop.addEventListener('pointerup', (ev) => ev.stopPropagation());
    pop.addEventListener('wheel', (ev) => ev.stopPropagation());

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'haze-bar-btn';
    addBtn.dataset.pathAction = 'addKey';
    addBtn.textContent = 'Add Key';
    addBtn.onclick = () => this.handleCameraPathCommand('addKey');
    pop.appendChild(addBtn);

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'haze-bar-btn';
    playBtn.dataset.pathAction = 'playToggle';
    playBtn.textContent = 'Play';
    playBtn.onclick = () => {
      this.handleCameraPathCommand(
        this.flythrough.isPlaying() ? 'stop' : 'play',
        undefined,
        true
      );
    };
    pop.appendChild(playBtn);

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'haze-bar-btn';
    clearBtn.dataset.pathAction = 'clear';
    clearBtn.textContent = 'Clear';
    clearBtn.onclick = () => this.handleCameraPathCommand('clear');
    pop.appendChild(clearBtn);

    const countEl = document.createElement('span');
    countEl.className = 'path-key-count';
    countEl.dataset.pathCount = '1';
    countEl.textContent = '0 keys';
    pop.appendChild(countEl);
  }

  private updateMediaBarUi(clock?: string): void {
    if (!this.mediaBarEl) return;
    const recBtn = this.mediaBarEl.querySelector<HTMLButtonElement>(
      '[data-media-action="record"]'
    );
    if (recBtn) {
      const rec = this.recorder.isRecording();
      recBtn.classList.toggle('recording', rec);
      recBtn.textContent = rec ? `Stop ${clock ?? '0:00'}` : 'Rec';
    }
    const pathBtn = this.mediaBarEl.querySelector<HTMLButtonElement>(
      '[data-media-action="path"]'
    );
    if (pathBtn) {
      pathBtn.classList.toggle(
        'active',
        this.pathPopoverOpen || this.flythrough.isPlaying()
      );
    }
    const presBtn = this.mediaBarEl.querySelector<HTMLButtonElement>(
      '[data-media-action="present"]'
    );
    if (presBtn) {
      presBtn.classList.toggle('active', this.presentationMode);
    }
    const renderBtn = this.mediaBarEl.querySelector<HTMLButtonElement>(
      '[data-media-action="render"]'
    );
    if (renderBtn) {
      renderBtn.classList.toggle(
        'active',
        this.renderPopoverOpen || Boolean(this.offlineTracer?.isRunning())
      );
    }
  }

  private updatePathPopoverUi(): void {
    if (!this.pathPopoverEl) return;
    const playBtn = this.pathPopoverEl.querySelector<HTMLButtonElement>(
      '[data-path-action="playToggle"]'
    );
    if (playBtn) {
      const playing = this.flythrough.isPlaying();
      playBtn.classList.toggle('active', playing);
      playBtn.textContent = playing ? 'Stop' : 'Play';
    }
    const countEl = this.pathPopoverEl.querySelector<HTMLElement>(
      '[data-path-count="1"]'
    );
    if (countEl) {
      const n = this.flythrough.getKeyCount();
      countEl.textContent = n === 1 ? '1 key' : `${n} keys`;
    }
  }

  private buildKeysPanel(): void {
    const panel = this.keysPanelEl;
    if (!panel) return;
    panel.innerHTML = '';
    panel.addEventListener('pointerdown', (ev) => ev.stopPropagation());
    panel.addEventListener('pointerup', (ev) => ev.stopPropagation());
    panel.addEventListener('wheel', (ev) => ev.stopPropagation());

    const head = document.createElement('div');
    head.className = 'keys-head';
    const title = document.createElement('span');
    title.className = 'keys-title';
    title.textContent = 'Keys';
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'keys-toggle-btn';
    toggleBtn.dataset.keysToggle = '1';
    toggleBtn.textContent = this.keysPanelCollapsed ? 'Keys' : 'Hide';
    toggleBtn.title = 'Show or hide the Setup keyboard and mouse help panel';
    toggleBtn.onclick = () => {
      this.setKeysPanelCollapsed(!this.keysPanelCollapsed);
    };
    head.append(title, toggleBtn);
    panel.appendChild(head);

    const body = document.createElement('div');
    body.className = 'keys-body';

    const addSection = (label: string) => {
      const sec = document.createElement('div');
      sec.className = 'keys-section';
      sec.textContent = label;
      body.appendChild(sec);
    };
    const addRow = (kbd: string, desc: string, tip: string) => {
      const row = document.createElement('div');
      row.className = 'keys-row';
      row.title = tip;
      const k = document.createElement('span');
      k.className = 'keys-kbd';
      k.textContent = kbd;
      const d = document.createElement('span');
      d.className = 'keys-desc';
      d.textContent = desc;
      row.append(k, d);
      body.appendChild(row);
    };

    addSection('Selected Item');
    addRow('Drag body', 'Slide on floor', 'Drag the selected truss, object, or fixture body to slide it across the floor');
    addRow('Drag to edge', 'Carry it across', 'Hold a dragged item near the edge of the view and the view follows it across the room');
    addRow('Arrows / Ring', 'Move or Turn', 'Drag colored Move arrows or Rotate ring on the selected item');
    addRow('Arrow keys', 'Nudge 1 in (hold)', 'Move the selected item by 1 inch on the floor; hold key to repeat');
    addRow('Shift + Arrow', 'Nudge 1 ft', 'Move the selected item by 1 foot per step');
    addRow('Alt + Arrow', 'Nudge 0.1 in', 'Fine tune the selected item by 0.1 inch per step');
    addRow('Page Up / Down', 'Change height', 'Raise or lower the selected item (Shift 1 ft, Alt 0.1 inch)');
    addRow('Q / E', 'Turn 1 deg', 'Rotate the selected item 1 degree left or right (Shift for 15 degrees)');
    addRow('Auto Snap', 'Floor, walls, ends', 'Dragging snaps to trusses, truss ends, walls, and floor');

    addSection('Camera Reach');
    addRow('Scroll / Pinch', 'Zoom through room', 'Scroll wheel glides past the dance floor right up to the far wall and trusses');
    addRow('Left drag', 'Slide the view', 'In Setup, drag empty floor to slide the room under you like a map. The view never turns');
    addRow('Right drag', 'Turn the view', 'Right-drag to look around');
    addRow('Double-click', 'Go there', 'Double-click any spot or item to glide up close to it');
    addRow('F', 'Frame item', 'Fit the camera neatly around the selected fixture, truss, or object');
    addRow('W A S D', 'Slide over floor', 'Slide the camera over the floor to reach the far wall (Shift faster)');
    addRow('Plan / Esc', 'Top-down plan', 'Toggle straight-down plan view for placing items; press again or Esc to go back');
    addRow('Two fingers', 'Touch', 'On a touch screen, one finger turns and two fingers slide and zoom');

    panel.appendChild(body);
    panel.classList.toggle('collapsed', this.keysPanelCollapsed);
    this.updateKeysPanelVisibility();
  }

  private setKeysPanelCollapsed(collapsed: boolean): void {
    this.keysPanelCollapsed = collapsed;
    try {
      window.localStorage?.setItem('sx_viz_keys_collapsed', collapsed ? '1' : '0');
    } catch {
      // Ignore storage errors in sandboxed frames
    }
    if (this.keysPanelEl) {
      this.keysPanelEl.classList.toggle('collapsed', collapsed);
      const btn = this.keysPanelEl.querySelector<HTMLButtonElement>('[data-keys-toggle="1"]');
      if (btn) {
        btn.textContent = collapsed ? 'Keys' : 'Hide';
      }
    }
  }

  private updateKeysPanelVisibility(): void {
    if (!this.keysPanelEl) return;
    const hasSelection =
      this.selectedIds.length > 0 ||
      this.selectedStructureId !== null ||
      this.selectedObjectId !== null;
    const visible =
      this.mode === 'setup' &&
      hasSelection &&
      !this.aimMode &&
      !this.presentationMode &&
      !this.contextLost;
    this.keysPanelEl.style.display = visible ? 'flex' : 'none';
  }

  private showTransformReadout(info: LiveTransformReadout | null): void {
    if (!this.transformLabelEl) return;
    if (this.transformLabelTimer !== null) {
      window.clearTimeout(this.transformLabelTimer);
      this.transformLabelTimer = null;
    }
    if (!info) {
      this.transformLabelTimer = window.setTimeout(() => {
        if (this.transformLabelEl) {
          this.transformLabelEl.style.display = 'none';
        }
        this.transformLabelTimer = null;
      }, 1200);
      return;
    }
    const text = formatTransformReadoutText(info);
    this.lastTransformReadoutText = text;
    this.transformLabelEl.textContent = text;
    this.transformLabelEl.style.display = 'block';
    this.transformLabelTimer = window.setTimeout(() => {
      if (this.transformLabelEl && !this.setupTools?.isDraggingGizmo()) {
        this.transformLabelEl.style.display = 'none';
      }
      this.transformLabelTimer = null;
    }, 2400);
  }

  private showGizmoAxisTooltip(text: string | null): void {
    if (!this.gizmoTooltipEl) return;
    if (!text || this.mode !== 'setup' || this.presentationMode) {
      this.gizmoTooltipEl.style.display = 'none';
      return;
    }
    this.gizmoTooltipEl.textContent = text;
    this.gizmoTooltipEl.style.display = 'block';
  }

  private frameSelectedItem(): boolean {
    if (!this.cameraRig) return false;
    const targets: THREE.Object3D[] = [];
    if (this.selectedIds.length > 0 && this.rig) {
      for (const id of this.selectedIds) {
        const fx = this.rig.byKey.get(fixtureKeyString(id));
        if (fx) targets.push(fx.root);
      }
    } else if (this.selectedStructureId && this.venue) {
      const t = this.venue.getStructureTarget(this.selectedStructureId);
      if (t) targets.push(t.group);
    } else if (this.selectedObjectId && this.venueObjects) {
      const t = this.venueObjects.getObjectTarget(this.selectedObjectId);
      if (t) targets.push(t.group);
    }
    if (targets.length === 0) return false;
    this.cameraRig.applyPreset('fit', true, targets);
    return true;
  }

  private handleSetupDoubleClick(ev: MouseEvent): void {
    if (!this.cameraRig) return;
    const rect = this.canvas3d.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.dblClickNdc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    this.dblClickNdc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    this.dblClickRaycaster.setFromCamera(this.dblClickNdc, this.cameraRig.camera);

    const targets: THREE.Object3D[] = [
      ...(this.rig?.getPickableObjects() ?? []),
      ...(this.venue?.getPickableStructures() ?? []),
      ...(this.venueObjects?.getPickableObjects() ?? []),
      ...(this.venue?.getAimableObjects() ?? []),
    ];
    const hits = this.dblClickRaycaster.intersectObjects(targets, true);
    for (const hit of hits) {
      if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
      this.cameraRig.flyTargetTo([hit.point.x, hit.point.y, hit.point.z], true);
      return;
    }
  }

  private bindSetupAndCameraShortcuts(): void {
    const isTyping = (target: EventTarget | null): boolean => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
    };

    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Shift') this.shiftHeld = true;

      const action = routeVizKeyDown(
        ev.key,
        {
          shift: ev.shiftKey,
          alt: ev.altKey,
          ctrl: ev.ctrlKey,
          meta: ev.metaKey,
        },
        {
          mode: this.mode,
          aimMode: this.aimMode,
          aimInteractionMode: this.aimInteractionMode,
          presentationMode: this.presentationMode,
          planView: Boolean(this.cameraRig?.isPlanView()),
          popoverOpen: this.pathPopoverOpen || this.renderPopoverOpen,
          renderRunning: Boolean(this.offlineTracer?.isRunning()),
          renderModalOpen: this.renderModalEl?.style.display === 'flex',
          hasSetupSelection: Boolean(this.setupTools?.hasSelection()),
          isTypingTarget: isTyping(ev.target),
          defaultPrevented: ev.defaultPrevented,
        }
      );

      switch (action.type) {
        case 'cancelRender':
          ev.preventDefault();
          this.cancelOfflineRender();
          break;
        case 'closeRenderModal':
          ev.preventDefault();
          this.hideRenderModal();
          break;
        case 'closePopovers':
          ev.preventDefault();
          this.pathPopoverOpen = false;
          this.renderPopoverOpen = false;
          this.updateChromeVisibility();
          this.updateMediaBarUi();
          break;
        case 'cancelCalibration':
          ev.preventDefault();
          this.emitCalibrationAction('cancel');
          this.setAimMode(false);
          break;
        case 'exitPresentation':
          ev.preventDefault();
          this.setPresentationMode(false);
          break;
        case 'exitPlanView':
          ev.preventDefault();
          this.setPlanView(false);
          break;
        case 'aimNudge':
          ev.preventDefault();
          this.aimTool?.nudgeTarget(
            action.key,
            ev.shiftKey || this.calibrationFine,
            this.venue?.getRoomBounds()
          );
          break;
        case 'wasdMove':
          this.pressedMoveKeys.add(action.key);
          break;
        case 'frameSelected':
          if (this.frameSelectedItem()) {
            ev.preventDefault();
          }
          break;
        case 'setupNudge':
          ev.preventDefault();
          this.setupTools?.nudgeSelected(action.key, {
            shift: ev.shiftKey,
            alt: ev.altKey,
          });
          break;
      }
    });

    window.addEventListener('keyup', (ev) => {
      if (ev.key === 'Shift') this.shiftHeld = false;
      const lower = ev.key.toLowerCase();
      this.pressedMoveKeys.delete(lower);
    });

    window.addEventListener('blur', () => {
      this.pressedMoveKeys.clear();
      this.shiftHeld = false;
    });
  }

  private updateHudActiveButtons(): void {
    if (!this.hudEl) return;
    const buttons = this.hudEl.querySelectorAll<HTMLButtonElement>('.hud-btn');
    for (const btn of buttons) {
      if (btn.dataset.tier) {
        btn.classList.toggle('active', btn.dataset.tier === this.tier);
      } else if (btn.dataset.tool) {
        btn.classList.toggle('active', btn.dataset.tool === this.tool);
      } else if (btn.dataset.toggle === 'setup') {
        btn.classList.toggle('active', this.mode === 'setup');
      } else if (btn.dataset.toggle === 'plan') {
        btn.classList.toggle('active', Boolean(this.cameraRig?.isPlanView()));
      } else if (btn.dataset.toggle === 'labels') {
        btn.classList.toggle('active', this.labelMode !== 'off');
      } else if (btn.dataset.toggle === 'line') {
        btn.classList.toggle('active', this.lineMode);
      } else if (btn.dataset.toggle === 'pause') {
        btn.classList.toggle('active', !this.active);
        btn.textContent = this.active ? 'Pause' : 'Resume';
      }
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new VizApp();
});
