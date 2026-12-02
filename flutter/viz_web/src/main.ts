import * as THREE from 'three';
import { VizBridge } from './bridge';
import { PostPipeline } from './lighting/PostPipeline';
import { StageLightSystem } from './lighting/StageLightSystem';
import { VolumetricBeams } from './lighting/VolumetricBeams';
import {
  createMockVenueSpec,
  MOCK_PHASE_NAMES,
  MockShowAnimator,
} from './mock';
import {
  fixtureKeyString,
  type CameraPresetName,
  type FixtureKey,
  type HostMode,
  type InboundMessage,
  type PerfMessage,
  type QualityTier,
  type RequestedTier,
} from './protocol';
import { Fallback2D } from './scene/Fallback2D';
import { FixtureRig } from './scene/FixtureRig';
import { VenueScene } from './scene/VenueScene';
import { CameraRig } from './tools/CameraRig';
import { FixturePicker } from './tools/picking';

interface GpuCapabilities {
  webgl2: boolean;
  renderer: string;
  maxTextureUnits: number;
  maxTextureSize: number;
  maxAnisotropy: number;
  halfFloatRenderTarget: boolean;
}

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

  const fpsCapStr = params.get('fpsCap');
  const parsedFps = fpsCapStr !== null ? Number(fpsCapStr) : NaN;
  const initialFpsCap =
    Number.isFinite(parsedFps) && parsedFps >= 0 ? parsedFps : null;

  return { mock, requestedTier, host, standaloneHud, initialFpsCap };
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

function pickAutoTier(caps: GpuCapabilities): QualityTier {
  const ua = navigator.userAgent || '';
  const isMobileUa = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  const isNarrow = Math.min(window.innerWidth, window.innerHeight) < 620;
  const isSoftwareGpu = /SwiftShader|llvmpipe|Software|Basic Render/i.test(
    caps.renderer
  );

  if (
    !caps.webgl2 ||
    isMobileUa ||
    isNarrow ||
    isSoftwareGpu ||
    caps.maxTextureUnits < 16 ||
    !caps.halfFloatRenderTarget
  ) {
    return 'lite';
  }
  // Balanced is the safe gig default for laptops (30 fps, shadows, bloom, AgX)
  return 'balanced';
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
  private readonly hudEl: HTMLElement | null;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private venue: VenueScene | null = null;
  private rig: FixtureRig | null = null;
  private lightSystem: StageLightSystem | null = null;
  private beams: VolumetricBeams | null = null;
  private post: PostPipeline | null = null;
  private cameraRig: CameraRig | null = null;
  private picker: FixturePicker | null = null;

  private mockAnimator: MockShowAnimator | null = null;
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
  private haze = 0.55;
  private ambient = 0.25;
  private exposure = 1.12;
  private labelsVisible = false;
  private lineMode = false;
  private selectedIds: FixtureKey[] = [];

  private active = true;
  private contextLost = false;
  private rafId: number | null = null;
  private lastTickMs = 0;
  private lastRenderMs = 0;
  private elapsedSec = 0;

  // Perf metrics accumulator (reported every 1000 ms)
  private perfWindowStartMs = 0;
  private perfFrameCount = 0;
  private perfFrameTimes: number[] = [];
  private lastDrawCalls = 0;
  private lastPerf: PerfMessage | null = null;
  private lastPickedLabel = 'none';

  private readonly hostMode: HostMode;
  private readonly showStandaloneHud: boolean;
  private hudMetaEl: HTMLElement | null = null;

  constructor() {
    const config = parseQueryParams();
    this.hostMode = config.host;
    this.showStandaloneHud = config.standaloneHud;
    this.fpsCapOverride = config.initialFpsCap;

    this.canvas3d = document.getElementById('viz-canvas-3d') as HTMLCanvasElement;
    this.canvas2d = document.getElementById('viz-canvas-2d') as HTMLCanvasElement;
    this.labelsEl = document.getElementById('viz-labels');
    this.hudEl = document.getElementById('viz-standalone-hud');

    this.fallback2d = new Fallback2D(
      this.canvas2d,
      document.getElementById('viz-fallback-banner'),
      document.getElementById('viz-fallback-text')
    );
    this.fallback2d.setOnPick((fixtureId, member, additive) => {
      this.handleFixturePicked(fixtureId, member, additive);
    });

    this.bridge.onMessage((msg) => this.handleInbound(msg));

    const venueSpec = createMockVenueSpec();
    this.fallback2d.setScene(venueSpec);
    if (config.mock) {
      this.mockAnimator = new MockShowAnimator(venueSpec.fixtures);
    }

    this.initWebGL(config.requestedTier, venueSpec);

    window.addEventListener('resize', () => this.handleResize());

    // Expose inspection & test hooks on window.sxViz
    window.sxViz = {
      ...window.sxViz!,
      getLastPerf: () => this.lastPerf,
      getStats: () => ({
        tier: this.tier,
        active: this.active,
        contextLost: this.contextLost,
        rafRunning: this.rafId !== null,
        fpsCap: this.getEffectiveFpsCap(),
        capabilities: this.caps,
        lastPerf: this.lastPerf,
        phase: this.mockAnimator?.getCurrentPhaseName() ?? 'none',
      }),
      forceContextLoss: () => this.triggerTestContextLoss(),
      setMockPhase: (phase: number | null) => {
        this.mockAnimator?.setPinnedPhase(phase);
        this.updateHudActiveButtons();
      },
    };

    if (this.showStandaloneHud) {
      this.buildStandaloneHud();
    }

    this.bridge.send({
      type: 'ready',
      webgl2: this.caps.webgl2,
      renderer: this.caps.renderer,
      maxTextureUnits: this.caps.maxTextureUnits,
      tier: this.tier,
    });

    this.startLoop();
  }

  private initWebGL(
    requestedTier: RequestedTier,
    venueSpec: ReturnType<typeof createMockVenueSpec>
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
      this.tier = 'lite';
      this.contextLost = true;
      this.canvas3d.style.display = 'none';
      this.fallback2d.show('WebGL2 is not available on this device');
      this.bridge.sendError('WebGL2 context could not be created');
      return;
    }

    this.caps = probeCapabilities(gl);
    this.tier =
      requestedTier === 'auto' ? pickAutoTier(this.caps) : requestedTier;

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas3d,
      context: gl,
      antialias: false,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.autoClear = false;
    this.renderer.info.autoReset = false;
    this.renderer.setClearColor(0x090b10, 1);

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
    this.scene.background = new THREE.Color(0x090b10);

    this.venue = new VenueScene(venueSpec.room, venueSpec.trusses);
    this.venue.setAmbient(this.ambient);
    this.scene.add(this.venue.group);

    this.rig = new FixtureRig(this.labelsEl);
    this.rig.loadFixtures(venueSpec.fixtures);
    this.rig.setLabelsVisible(this.labelsVisible);
    this.scene.add(this.rig.group);

    this.lightSystem = new StageLightSystem(this.caps.maxAnisotropy);
    this.lightSystem.patchMaterials(this.venue.stageMaterials);

    this.beams = new VolumetricBeams(this.lightSystem);
    this.beams.setRoomBounds(this.venue.getRoomBounds());
    this.beams.setHaze(this.haze);
    this.beams.setLineMode(this.lineMode);
    this.scene.add(this.beams.group);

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

    this.applyTier(this.tier);
    this.handleResize();

    // Seed initial frame pose immediately so first paint is never blank
    if (this.mockAnimator) {
      const states = this.mockAnimator.update(0);
      this.rig.update(0, states, true);
    }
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

  private handleResize(): void {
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
        this.picker?.setEnabled(this.active && !this.contextLost);
        if (this.active) {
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
            msg.tier === 'auto' ? pickAutoTier(this.caps) : msg.tier;
          this.applyTier(resolved);
        }
        if (msg.fpsCap !== undefined) {
          this.fpsCapOverride = msg.fpsCap;
        }
        if (msg.haze !== undefined) {
          this.haze = msg.haze;
          this.beams?.setHaze(this.haze);
        }
        if (msg.ambient !== undefined) {
          this.ambient = msg.ambient;
          this.venue?.setAmbient(this.ambient);
        }
        if (msg.exposure !== undefined) {
          this.exposure = msg.exposure;
          this.post?.setExposure(this.exposure);
        }
        if (msg.labels !== undefined) {
          this.labelsVisible = msg.labels;
          this.rig?.setLabelsVisible(this.labelsVisible);
          this.fallback2d.setLabelsVisible(this.labelsVisible);
        }
        if (msg.lineMode !== undefined) {
          this.lineMode = msg.lineMode;
          this.beams?.setLineMode(this.lineMode);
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
        break;
      }
    }
  }

  private applyCameraPreset(name: CameraPresetName): void {
    if (!this.cameraRig) return;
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

    // In standalone mode (no Flutter host echoing select.set), update selection locally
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
    this.lightSystem?.shadowAtlas.invalidateAll();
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
        // 1.5 ms tolerance prevents jittery frame skipping at 30 fps on 60 Hz screens
        if (ts - this.lastRenderMs < minInterval - 1.5) {
          return;
        }
      }

      const dt = Math.min(0.1, Math.max(0.001, (ts - this.lastTickMs) * 0.001));
      this.lastTickMs = ts;
      this.lastRenderMs = ts;
      this.elapsedSec += dt;

      const t0 = performance.now();
      this.renderFrame(dt);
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

  private renderFrame(dt: number): void {
    const states = this.mockAnimator
      ? this.mockAnimator.update(this.elapsedSec)
      : new Map();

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
    }

    this.renderer.info.reset();

    if (this.lightSystem && this.rig && this.venue && this.beams) {
      const hideDuringShadow: THREE.Object3D[] = [
        this.beams.group,
        this.rig.group,
      ];
      this.lightSystem.update(
        this.renderer,
        this.scene,
        this.rig.fixtures,
        this.venue.sceneVersion,
        hideDuringShadow,
        this.lineMode
      );
      this.beams.update(this.lightSystem.activeSlots, this.elapsedSec);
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
      const phaseName = this.mockAnimator?.getCurrentPhaseName() ?? 'Live';
      const cap = this.getEffectiveFpsCap();
      this.hudMetaEl.textContent =
        `FPS: ${perf.fps} (cap ${cap === 0 ? 'off' : cap}) | p50: ${perf.frameMsP50} ms | p95: ${perf.frameMsP95} ms\n` +
        `Tier: ${perf.tier} | Draws: ${perf.drawCalls} | Look: ${phaseName}\n` +
        `Pick: ${this.lastPickedLabel}`;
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

    // Tier buttons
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

    // Camera presets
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

    // Toggles: Labels, Line mode, Pause/Resume, Context Loss test
    const actRow = document.createElement('div');
    actRow.className = 'hud-row';

    const labelsBtn = document.createElement('button');
    labelsBtn.className = 'hud-btn';
    labelsBtn.dataset.toggle = 'labels';
    labelsBtn.textContent = 'Labels';
    labelsBtn.onclick = () => {
      this.labelsVisible = !this.labelsVisible;
      this.rig?.setLabelsVisible(this.labelsVisible);
      this.fallback2d.setLabelsVisible(this.labelsVisible);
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
    lossBtn.textContent = 'Test 2D Fallback';
    lossBtn.onclick = () => this.triggerTestContextLoss();
    actRow.appendChild(lossBtn);
    hud.appendChild(actRow);

    // Mock look phase buttons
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

    // Haze slider
    const hazeWrap = document.createElement('label');
    hazeWrap.className = 'hud-slider';
    hazeWrap.innerHTML = '<span>Haze</span>';
    const hazeInput = document.createElement('input');
    hazeInput.type = 'range';
    hazeInput.min = '0';
    hazeInput.max = '1';
    hazeInput.step = '0.02';
    hazeInput.value = String(this.haze);
    hazeInput.oninput = () => {
      this.haze = Number(hazeInput.value);
      this.beams?.setHaze(this.haze);
    };
    hazeWrap.appendChild(hazeInput);
    hud.appendChild(hazeWrap);

    // Ambient slider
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
    };
    ambWrap.appendChild(ambInput);
    hud.appendChild(ambWrap);

    this.updateHudActiveButtons();
  }

  private updateHudActiveButtons(): void {
    if (!this.hudEl) return;
    const buttons = this.hudEl.querySelectorAll<HTMLButtonElement>('.hud-btn');
    for (const btn of buttons) {
      if (btn.dataset.tier) {
        btn.classList.toggle('active', btn.dataset.tier === this.tier);
      } else if (btn.dataset.toggle === 'labels') {
        btn.classList.toggle('active', this.labelsVisible);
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
