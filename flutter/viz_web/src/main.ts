import * as THREE from 'three';
import { VizBridge } from './bridge';
import { FloorReflector } from './lighting/FloorReflector';
import { PostPipeline } from './lighting/PostPipeline';
import { StageLightSystem } from './lighting/StageLightSystem';
import { VolumetricBeams } from './lighting/VolumetricBeams';
import {
  createMockVenueSpec,
  MOCK_PHASE_NAMES,
  MockShowAnimator,
} from './mock';
import {
  adaptSceneEnvelope,
  createDefaultFixtureState,
  fixtureKeyString,
  HAZE_PRESET_VALUES,
  hazeValueToPreset,
  resolveFixtureRecordToState,
  type CameraPresetName,
  type FixtureDynamicState,
  type FixtureKey,
  type HazePreset,
  type HostMode,
  type InboundMessage,
  type LabelMode,
  type PerfMessage,
  type QualityTier,
  type RequestedTier,
  type SetupToolKind,
  type VenueSceneSpec,
  type VizMode,
} from './protocol';
import { pickAutoTier, type GpuCapabilities } from './quality';
import { Fallback2D } from './scene/Fallback2D';
import { FixtureRig } from './scene/FixtureRig';
import { createVenueEnvironmentMap, VenueScene } from './scene/VenueScene';
import { VizStreamClient } from './stream';
import {
  AimTool,
  serializeAimRequest,
  solveHungAimAngles,
  type AimHitResult,
} from './tools/AimTool';
import { CameraRig } from './tools/CameraRig';
import { FixturePicker } from './tools/picking';
import { SetupTools } from './tools/SetupTools';

const DEFAULT_FPS_CAP: Record<QualityTier, number> = {
  lite: 20,
  balanced: 30,
  ultra: 30,
};

const MAX_DPR: Record<QualityTier, number> = {
  lite: 1.25,
  balanced: 1.5,
  ultra: 2.0,
};

function parseQueryParams(): {
  mock: boolean;
  requestedTier: RequestedTier;
  host: HostMode;
  standaloneHud: boolean;
  showHazeBar: boolean;
  initialFpsCap: number | null;
} {
  const params = new URLSearchParams(window.location.search);
  const hostParam = params.get('host');
  let host: HostMode = 'standalone';
  if (
    hostParam === 'webview' ||
    hostParam === 'iframe' ||
    hostParam === 'window'
  ) {
    host = hostParam;
  }

  const tierParam = params.get('tier');
  const requestedTier: RequestedTier =
    tierParam === 'lite' ||
    tierParam === 'balanced' ||
    tierParam === 'ultra' ||
    tierParam === 'auto'
      ? tierParam
      : 'auto';

  const mock = params.get('mock') === '1' || host === 'standalone';
  const standaloneHud =
    params.get('standalone') === '1' ||
    (host === 'standalone' && params.get('standalone') !== '0');
  const showHazeBar = params.get('hazeBar') !== '0';

  const fpsCapStr = params.get('fpsCap');
  const parsedFps = fpsCapStr !== null ? Number(fpsCapStr) : NaN;
  const initialFpsCap =
    Number.isFinite(parsedFps) && parsedFps >= 0 ? parsedFps : null;

  return { mock, requestedTier, host, standaloneHud, showHazeBar, initialFpsCap };
}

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

function resolveAutoTierForBrowser(caps: GpuCapabilities): QualityTier {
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
  private readonly fallback2d: Fallback2D;
  private readonly hazeBarEl: HTMLElement | null;
  private readonly aimReadoutEl: HTMLElement | null;
  private readonly hudEl: HTMLElement | null;
  private readonly stream: VizStreamClient;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private envMap: THREE.Texture | null = null;
  private venue: VenueScene | null = null;
  private rig: FixtureRig | null = null;
  private lightSystem: StageLightSystem | null = null;
  private beams: VolumetricBeams | null = null;
  private floorReflector: FloorReflector | null = null;
  private post: PostPipeline | null = null;
  private cameraRig: CameraRig | null = null;
  private picker: FixturePicker | null = null;
  private setupTools: SetupTools | null = null;
  private aimTool: AimTool | null = null;
  private aimMode = false;
  private aimEndpoint: string | null = null;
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
  private ambient = 0.5;
  private exposure = 1.12;
  private labelMode: LabelMode = 'off';
  private lineMode = false;
  private mode: VizMode = 'live';
  private tool: SetupToolKind = 'select';
  private selectedIds: FixtureKey[] = [];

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
  private hudMetaEl: HTMLElement | null = null;
  private hudHazeInput: HTMLInputElement | null = null;
  private sceneFog: THREE.FogExp2 | null = null;

  constructor() {
    const config = parseQueryParams();
    this.hostMode = config.host;
    this.showStandaloneHud = config.standaloneHud;
    this.showHazeBar = config.showHazeBar;
    this.fpsCapOverride = config.initialFpsCap;
    this.useMockAnimation = config.mock;

    this.canvas3d = document.getElementById('viz-canvas-3d') as HTMLCanvasElement;
    this.canvas2d = document.getElementById('viz-canvas-2d') as HTMLCanvasElement;
    this.labelsEl = document.getElementById('viz-labels');
    this.hazeBarEl = document.getElementById('viz-haze-bar');
    this.aimReadoutEl = document.getElementById('viz-aim-readout');
    this.hudEl = document.getElementById('viz-standalone-hud');
    const aimRouteParam = new URLSearchParams(window.location.search).get('aimRoute');
    if (aimRouteParam && aimRouteParam.startsWith('/')) {
      this.aimEndpoint = aimRouteParam;
    }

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

    window.sxViz = {
      ...window.sxViz!,
      getLastPerf: () => this.lastPerf,
      getStats: () => ({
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
        phase: this.mockAnimator?.getCurrentPhaseName() ?? 'live',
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
        this.cameraRig.camera.position.set(position[0], position[1], position[2]);
        this.cameraRig.controls.target.set(target[0], target[1], target[2]);
        this.cameraRig.controls.update();
      },
      setAimMode: (enabled: boolean) => {
        this.setAimMode(enabled);
      },
      aimAtPoint: (x: number, y: number, z: number) => {
        const hit: AimHitResult = {
          target: [x, y, z],
          normal: y > 0.2 ? [0, 0, -1] : [0, 1, 0],
          surface: y > 0.2 ? 'wall' : 'floor',
          objectName: 'ManualTarget',
        };
        this.aimTool?.setTarget(hit.target, hit.normal, hit.surface);
        this.handleAimHit(hit, true);
      },
    };

    this.buildHazeBar();
    if (this.showStandaloneHud) {
      this.buildStandaloneHud();
    }

    this.bridge.send({
      type: 'ready',
      webgl2: this.caps.webgl2 && !this.contextLost,
      renderer: this.caps.renderer,
      maxTextureUnits: this.caps.maxTextureUnits,
      tier: this.tier,
    });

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
        ? resolveAutoTierForBrowser(this.caps)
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
    this.scene.background = new THREE.Color(0x0d111a);
    this.sceneFog = new THREE.FogExp2(0x101624, 0.0055);
    this.scene.fog = this.sceneFog;
    this.updateAtmosphericFog();
    this.envMap = createVenueEnvironmentMap(this.renderer);
    this.scene.environment = this.envMap;
    this.scene.environmentIntensity = 0.36 + this.ambient * 0.38;

    this.venue = new VenueScene(venueSpec);
    this.venue.setAmbient(this.ambient);
    this.scene.add(this.venue.group);

    this.rig = new FixtureRig(this.labelsEl);
    this.rig.loadFixtures(venueSpec.fixtures);
    this.rig.setLabelMode(this.labelMode);
    this.scene.add(this.rig.group);

    this.lightSystem = new StageLightSystem(this.caps.maxAnisotropy);
    this.lightSystem.patchMaterials(this.venue.stageMaterials);

    this.beams = new VolumetricBeams(this.lightSystem);
    this.beams.setRoomBounds(this.venue.getRoomBounds());
    this.beams.setHaze(this.haze);
    this.beams.setLineMode(this.lineMode);
    this.scene.add(this.beams.group);

    this.floorReflector = new FloorReflector(this.caps.halfFloatRenderTarget);
    this.floorReflector.setRoom(venueSpec.room);
    this.scene.add(this.floorReflector.mesh);

    this.post = new PostPipeline(this.caps.halfFloatRenderTarget);

    const rect = this.canvas3d.getBoundingClientRect();
    const w = Math.max(1, rect.width || window.innerWidth);
    const h = Math.max(1, rect.height || window.innerHeight);

    this.cameraRig = new CameraRig(this.canvas3d, w / h);
    this.cameraRig.setRoomBounds(this.venue.getRoomBounds());

    this.picker = new FixturePicker(
      this.canvas3d,
      this.cameraRig.camera,
      () => this.rig?.getPickableObjects() ?? [],
      (fixtureId, member, additive) => {
        this.handleFixturePicked(fixtureId, member, additive);
      }
    );

    this.setupTools = new SetupTools(this.cameraRig.camera, this.canvas3d, {
      onDraggingChanged: (dragging) => {
        if (this.cameraRig) {
          this.cameraRig.controls.enabled = !dragging;
        }
        this.picker?.setEnabled(!dragging && this.active && !this.contextLost);
      },
      onDrag: (payload) => {
        this.bridge.send({ type: 'gizmo.drag', ...payload });
      },
      onCommit: (payload) => {
        this.bridge.send({ type: 'gizmo.commit', ...payload });
      },
    });
    this.setupTools.setVenueContext(venueSpec.room, venueSpec.trusses);
    this.scene.add(this.setupTools.group);

    this.aimTool = new AimTool(
      this.canvas3d,
      this.cameraRig.camera,
      this.aimReadoutEl,
      {
        getAimableObjects: () => this.venue?.getAimableObjects() ?? [],
        getFixtureObjects: () => this.rig?.getPickableObjects() ?? [],
        getSelectedFixtures: () => this.getSelectedFixtureInstances(),
        onAim: (hit, commit) => this.handleAimHit(hit, commit),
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

    this.fallback2d.setScene(spec);
    this.fallback2d.setSelection(this.selectedIds);

    if (this.venue && this.lightSystem) {
      this.venue.rebuild(spec);
      this.venue.setAmbient(this.ambient);
      this.venue.setSetupMode(this.mode === 'setup');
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

    if (this.floorReflector) {
      this.floorReflector.setRoom(spec.room);
    }

    if (this.cameraRig && this.venue) {
      this.cameraRig.setRoomBounds(this.venue.getRoomBounds());
      this.cameraRig.setNamedCameras(spec.cameras ?? []);
    }

    if (this.setupTools) {
      this.setupTools.setVenueContext(spec.room, spec.trusses);
      this.syncSetupAttachment();
    }
  }

  private fallbackTo2DOnFailure(reason: string): void {
    this.tier = 'lite';
    this.contextLost = true;
    this.picker?.setEnabled(false);
    this.canvas3d.style.display = 'none';
    if (this.labelsEl) {
      this.labelsEl.style.display = 'none';
    }
    if (this.hazeBarEl) {
      this.hazeBarEl.style.display = 'none';
    }
    this.fallback2d.show(reason);
    this.bridge.sendError(reason);
  }

  private applyTier(nextTier: QualityTier): void {
    this.tier = nextTier;
    if (!this.renderer || !this.lightSystem || !this.beams || !this.post) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR[nextTier]);
    this.renderer.setPixelRatio(dpr);

    const rect = this.canvas3d.getBoundingClientRect();
    const cssW = Math.max(1, rect.width || window.innerWidth);
    const cssH = Math.max(1, rect.height || window.innerHeight);
    this.renderer.setSize(cssW, cssH, false);

    const drawW = Math.max(2, Math.floor(cssW * dpr));
    const drawH = Math.max(2, Math.floor(cssH * dpr));

    this.lightSystem.setTier(nextTier);
    this.beams.setTier(nextTier);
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
    this.handleResize();
  }

  private handleResize(): void {
    this.pendingResize = false;
    if (this.fallback2d.isActive()) {
      this.fallback2d.resize();
    }
    if (!this.renderer || !this.cameraRig || !this.post) return;

    const rect = this.canvas3d.getBoundingClientRect();
    const cssW = Math.max(1, rect.width || window.innerWidth);
    const cssH = Math.max(1, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR[this.tier]);

    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(cssW, cssH, false);
    this.cameraRig.resize(cssW, cssH);
    this.post.resize(Math.floor(cssW * dpr), Math.floor(cssH * dpr));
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
              ? resolveAutoTierForBrowser(this.caps)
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
          this.venue?.setShowPeople(msg.showPeople);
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
        this.rig?.setSelection(msg.ids);
        this.fallback2d.setSelection(msg.ids);
        this.syncSetupAttachment();
        if (this.aimMode) {
          this.aimTool?.setEnabled(true);
        }
        break;
      }
      case 'mode.set': {
        this.mode = msg.mode;
        const isSetup = this.mode === 'setup';
        this.venue?.setSetupMode(isSetup);
        this.rig?.setSetupMode(isSetup);
        this.setupTools?.setMode(this.mode);
        this.syncSetupAttachment();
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
        this.setAimMode(msg.enabled);
        if (msg.target === null) {
          this.aimTool?.clearTarget();
          this.aimPreviewOverrides.clear();
        } else if (msg.target) {
          this.aimTool?.setTarget(msg.target, [0, 1, 0], 'floor');
        }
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
    }
  }

  private syncSetupAttachment(): void {
    if (!this.setupTools || !this.rig) return;
    if (this.mode === 'setup' && this.selectedIds.length === 1) {
      const fx = this.rig.byKey.get(fixtureKeyString(this.selectedIds[0])) ?? null;
      this.setupTools.attachFixture(fx);
    } else {
      this.setupTools.attachFixture(null);
    }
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

    if (this.hostMode === 'standalone') {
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
      this.rig?.setSelection(this.selectedIds);
      this.fallback2d.setSelection(this.selectedIds);
      this.syncSetupAttachment();
      if (this.aimMode) {
        this.aimTool?.setEnabled(true);
      }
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

  private setAimMode(enabled: boolean): void {
    this.aimMode = enabled;
    this.aimTool?.setEnabled(enabled);
    if (!enabled) {
      this.aimPreviewOverrides.clear();
    }
    this.updateHazeBarButtons();
    this.updateHudActiveButtons();
  }

  private handleAimHit(hit: AimHitResult, commit: boolean): void {
    const selected = this.getSelectedFixtureInstances();
    const keys = selected.map((fx) => ({
      fixtureId: fx.spec.fixtureId,
      member: fx.spec.member,
    }));

    // Notify host bridge so Flutter can call Codex's authenticated aim route
    this.bridge.send({
      type: 'aim.target',
      target: hit.target,
      normal: hit.normal,
      surface: hit.surface,
      fixtures: keys,
      commit,
    });

    // Optional direct same-origin POST to Codex's aim route when configured
    if (this.aimEndpoint && keys.length > 0) {
      const body = JSON.stringify(
        serializeAimRequest(
          hit.target,
          keys,
          commit,
          this.currentSceneSpec.venueId,
          this.currentSceneSpec.rigId
        )
      );
      void fetch(this.aimEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      }).catch(() => {
        // Non-fatal in offline/mock sessions where no engine aim route is mounted
      });
    }

    // Immediate local aim preview for selected moving heads/washes
    if (selected.length > 0 && !this.stream.isConnected()) {
      for (const fx of selected) {
        if (
          fx.spec.category !== 'moving_head' &&
          fx.spec.category !== 'wash'
        ) {
          continue;
        }
        const solved = solveHungAimAngles(
          fx.spec.position,
          fx.spec.rotation,
          hit.target,
          fx.spec.panRangeDeg,
          fx.spec.tiltRangeDeg
        );
        this.aimPreviewOverrides.set(fx.key, {
          panRad: solved.panRad,
          tiltRad: solved.tiltRad,
        });
      }
    }
  }

  private handleContextLost(reason: string): void {
    if (this.contextLost) return;
    this.contextLost = true;
    this.picker?.setEnabled(false);
    this.canvas3d.style.display = 'none';
    if (this.labelsEl) {
      this.labelsEl.style.display = 'none';
    }
    if (this.hazeBarEl) {
      this.hazeBarEl.style.display = 'none';
    }
    this.fallback2d.show(reason);
    this.bridge.send({ type: 'contextLost' });
  }

  private handleContextRestored(): void {
    if (!this.contextLost) return;
    this.contextLost = false;
    this.picker?.setEnabled(this.active);
    this.fallback2d.hide();
    this.canvas3d.style.display = 'block';
    if (this.labelsEl) {
      this.labelsEl.style.display = 'block';
    }
    if (this.hazeBarEl && this.showHazeBar) {
      this.hazeBarEl.style.display = 'flex';
    }
    this.lightSystem?.shadowAtlas.invalidateAll();
    if (this.renderer && this.scene) {
      this.envMap?.dispose();
      this.envMap = createVenueEnvironmentMap(this.renderer);
      this.scene.environment = this.envMap;
      this.scene.environmentIntensity = 0.36 + this.ambient * 0.38;
    }
    this.floorReflector?.forceRebuild();
    if (this.renderer && this.post) {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR[this.tier]);
      const rect = this.canvas3d.getBoundingClientRect();
      const cssW = Math.max(1, rect.width || window.innerWidth);
      const cssH = Math.max(1, rect.height || window.innerHeight);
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
      this.cameraRig.update(dt);
      if (this.venue) {
        const bounds = this.venue.getRoomBounds();
        this.venue.setCeilingRiggingVisible(
          this.cameraRig.camera.position.y < bounds.maxY - 0.05
        );
      }
    }
    this.aimTool?.update(dt);

    this.renderer.info.reset();

    if (this.lightSystem && this.rig && this.venue && this.beams) {
      const hideDuringShadow: THREE.Object3D[] = [
        this.beams.group,
        this.rig.group,
        this.venue.getSetupGuidesGroup(),
      ];
      if (this.floorReflector) {
        hideDuringShadow.push(this.floorReflector.mesh);
      }
      if (this.setupTools) {
        hideDuringShadow.push(this.setupTools.group);
      }
      if (this.aimTool) {
        hideDuringShadow.push(this.aimTool.group);
      }
      this.lightSystem.update(
        this.renderer,
        this.scene,
        this.rig.getVisibleFixtures(),
        this.venue.sceneVersion,
        hideDuringShadow,
        this.lineMode
      );
      this.beams.update(this.lightSystem.activeSlots, this.elapsedSec);
    }

    if (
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
      this.rig?.setOverlaysVisibleForReflection(true);
    }

    if (this.post && this.cameraRig && this.beams) {
      this.post.render(
        this.renderer,
        this.scene,
        this.cameraRig.camera,
        this.beams
      );
    }

    this.lastDrawCalls = this.renderer.info.render.calls;

    if (this.rig && this.cameraRig) {
      const rect = this.canvas3d.getBoundingClientRect();
      this.rig.updateLabels(this.cameraRig.camera, rect.width, rect.height);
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

    for (const tk of ['select', 'move', 'rotate'] as SetupToolKind[]) {
      const btn = document.createElement('button');
      btn.className = 'hud-btn';
      btn.dataset.tool = tk;
      btn.textContent = tk[0].toUpperCase() + tk.slice(1);
      btn.onclick = () => this.handleInbound({ type: 'tool.set', tool: tk });
      modeRow.appendChild(btn);
    }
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
    notifyBridge = false
  ): void {
    this.haze = Math.max(0, Math.min(1, value));
    this.hazePreset = presetOverride ?? hazeValueToPreset(this.haze);
    this.beams?.setHaze(this.haze);
    this.updateAtmosphericFog();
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
    }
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
    label.textContent = 'Haze';
    bar.appendChild(label);

    const presets: Array<{ id: HazePreset; label: string }> = [
      { id: 'off', label: 'Off' },
      { id: 'light', label: 'Light' },
      { id: 'medium', label: 'Medium' },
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
    bar.appendChild(sep);

    const aimBtn = document.createElement('button');
    aimBtn.type = 'button';
    aimBtn.className = 'haze-bar-btn';
    aimBtn.dataset.action = 'aim';
    aimBtn.textContent = 'Aim';
    aimBtn.onclick = () => {
      this.setAimMode(!this.aimMode);
    };
    bar.appendChild(aimBtn);

    this.updateHazeBarButtons();
  }

  private updateHazeBarButtons(): void {
    if (!this.hazeBarEl) return;
    const buttons =
      this.hazeBarEl.querySelectorAll<HTMLButtonElement>('.haze-bar-btn');
    for (const btn of buttons) {
      if (btn.dataset.hazePreset) {
        btn.classList.toggle('active', btn.dataset.hazePreset === this.hazePreset);
      } else if (btn.dataset.action === 'aim') {
        btn.classList.toggle('active', this.aimMode);
      }
    }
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
