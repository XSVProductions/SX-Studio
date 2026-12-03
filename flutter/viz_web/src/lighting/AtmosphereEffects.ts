import * as THREE from 'three';
import type { ActiveBeamSlot } from './StageLightSystem';
import {
  fixtureKeyString,
  type FixtureDynamicState,
  type FixtureSpec,
  type LaserPattern,
  type QualityTier,
  type Vec3,
} from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';

export interface AtmospherePatch {
  hazerAuto?: boolean;
  hazerOutput?: number;
  lowFog?: number | boolean;
  co2?: number | boolean;
  sparkulars?: number | boolean;
  lasers?: number | boolean;
  laserPattern?: LaserPattern;
  laserColor?: Vec3;
}

export interface AtmosphereState {
  hazerAuto: boolean;
  hazerManualOverride: boolean;
  hazerOutput: number;
  hazerDensity: number;
  hazerFixtureCount: number;
  lowFog: number;
  co2: number;
  sparkulars: number;
  lasers: number;
  laserPattern: LaserPattern;
  laserColor: Vec3;
}

export interface HazerControlStep {
  hazerAuto: boolean;
  hazerManualOverride: boolean;
  hazerOutput: number;
  hazerDensity: number;
  hazerFixtureCount: number;
  hazeDriven: boolean;
}

/**
 * Pure state-transition step for automatic haze-machine fixture integration.
 * - Automatically engages hazerAuto when a haze machine fixture is present
 *   and the user has not explicitly chosen a manual haze level.
 * - Preserves an explicit manual override (hazerManualOverride = true) across
 *   subsequent frames even while the hazer fixture stays active, until the
 *   user explicitly returns to automatic mode.
 */
export function stepHazerControl(
  current: {
    hazerAuto: boolean;
    hazerManualOverride: boolean;
    hazerOutput: number;
    hazerDensity: number;
  },
  detected: { found: number; output: number },
  dtSec: number,
  publishedHaze = current.hazerDensity
): HazerControlStep {
  const hazerFixtureCount = detected.found;
  const hazerOutput =
    detected.found > 0 ? detected.output : current.hazerOutput;
  let hazerAuto = current.hazerAuto;
  const hazerManualOverride = current.hazerManualOverride;

  if (detected.found > 0 && !hazerManualOverride) {
    hazerAuto = true;
  }

  // Integrate every frame, even when a low-output hazer changes the density
  // too little to update the renderer's controls on that particular frame.
  const hazerDensity = hazerAuto
    ? stepHazerDensity(current.hazerDensity, hazerOutput, dtSec)
    : current.hazerDensity;

  return {
    hazerAuto,
    hazerManualOverride,
    hazerOutput,
    hazerDensity,
    hazerFixtureCount,
    hazeDriven: hazerAuto && Math.abs(hazerDensity - publishedHaze) > 0.002,
  };
}

const HAZER_NAME_RE = /\b(haze|hazer|fog|fogger|mdg|antari|unique\s*2|smoke)\b/i;

/**
 * Inspects scene fixtures + live dynamic states to find any haze machine fixture(s)
 * and returns the maximum active DMX output (0..1) and matched fixture count.
 */
export function detectHazerFixtureOutput(
  fixtures: readonly FixtureSpec[],
  states: ReadonlyMap<string, FixtureDynamicState>
): { found: number; output: number } {
  let found = 0;
  let maxOut = 0;
  for (const fx of fixtures) {
    const haystack = `${fx.name || ''} ${fx.fixtureId || ''} ${fx.modelId || ''}`;
    if (!HAZER_NAME_RE.test(haystack)) continue;
    found++;
    const st = states.get(fixtureKeyString(fx));
    if (st && Number.isFinite(st.dimmer)) {
      maxOut = Math.max(maxOut, Math.max(0, Math.min(1, st.dimmer)));
    }
  }
  return { found, output: maxOut };
}

/**
 * Integrates haze machine output into room atmospheric haze density (0..1):
 * pumping raises density smoothly (~3.2 s rise); shutting off dissipates gently (~18 s decay).
 */
export function stepHazerDensity(
  currentDensity: number,
  hazerOutput: number,
  dtSec: number
): number {
  const dt = Math.max(0, Math.min(0.25, dtSec));
  const cur = Math.max(0, Math.min(1, currentDensity));
  const target = Math.max(0, Math.min(0.98, hazerOutput * 0.96));
  const tau = target > cur ? 3.2 : 18.0;
  const alpha = 1 - Math.exp(-dt / tau);
  return Math.max(0, Math.min(1, cur + (target - cur) * alpha));
}

// ---------------------------------------------------------------------------
// Low-Lying Floor Fog Shader (undulating multi-layer dry-ice cloud)
// ---------------------------------------------------------------------------

const LOW_FOG_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const LOW_FOG_FRAG = /* glsl */ `
uniform float uTime;
uniform float uDensity;
uniform float uLayerHeight;
uniform vec3 uTintA;
uniform vec3 uTintB;

varying vec2 vUv;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  for (int i = 0; i < 4; i++) {
    v += amp * valueNoise(p);
    p = p * 2.03 + vec2(17.1, 9.7);
    amp *= 0.5;
  }
  return v;
}

void main() {
  if (uDensity <= 0.01) discard;

  // Soft elliptical radial falloff across dance floor so zero hard edges exist
  vec2 centered = (vUv - 0.5) * 2.0;
  float r = length(centered);
  float radial = 1.0 - smoothstep(0.42, 0.98, r);
  if (radial <= 0.005) discard;

  // Slow billowing dry-ice curl drift
  vec2 p = vWorldPos.xz * 0.42;
  vec2 driftA = vec2(uTime * 0.14, -uTime * 0.11);
  vec2 driftB = vec2(-uTime * 0.09, uTime * 0.16);
  float n1 = fbm(p + driftA + uLayerHeight * 2.7);
  float n2 = fbm(p * 1.45 + driftB - uLayerHeight * 1.9);
  float billow = smoothstep(0.24, 0.86, n1 * 0.62 + n2 * 0.52);

  // Upper layers are wispier than dense floor-hugging base layer
  float layerFade = mix(0.68, 0.28, uLayerHeight);
  float alpha = radial * billow * uDensity * layerFade;
  if (alpha < 0.01) discard;

  // Pick up warm/cool stage light spill across the rolling fog billows
  float colorMix = clamp(0.5 + 0.5 * sin(vWorldPos.x * 0.35 + uTime * 0.25 + n1 * 2.2), 0.0, 1.0);
  vec3 spill = mix(uTintA, uTintB, colorMix);
  vec3 baseFog = vec3(0.66, 0.74, 0.86);
  vec3 col = mix(baseFog, spill * 1.25 + vec3(0.28), 0.55) * (0.72 + 0.38 * n2);

  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
}
`;

// ---------------------------------------------------------------------------
// Laser Beam Fan Shader (crisp multi-ray fan, liquid-sky sheet, or tunnel)
// ---------------------------------------------------------------------------

const LASER_VERT = /* glsl */ `
varying vec2 vUv;
varying float vDist;

void main() {
  vUv = uv;
  vDist = length(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const LASER_FRAG = /* glsl */ `
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uMode; // 0 = fan, 1 = sheet, 2 = tunnel
uniform float uHazeGain;

varying vec2 vUv;
varying float vDist;

void main() {
  if (uIntensity <= 0.01) discard;

  // vUv.y = 0 at laser projector aperture, 1 at far end
  float along = clamp(vUv.y, 0.0, 1.0);
  float across = vUv.x; // 0..1 across fan width

  // Aperture hotspot + smooth distance fade
  float lengthAtten = smoothstep(0.0, 0.04, along) * pow(1.0 - along * 0.72, 1.35);
  float edgeFade = smoothstep(0.0, 0.05, across) * smoothstep(1.0, 0.95, across);

  float pattern = 0.0;
  vec3 col = uColorA;

  if (uMode < 0.5) {
    // 'fan': 13 razor-sharp individual laser rays + subtle atmospheric veil
    float rayCount = 13.0;
    float phase = across * rayCount + sin(uTime * 1.4) * 0.35;
    float cell = abs(fract(phase) - 0.5) * 2.0;
    float sharpRay = pow(clamp(1.0 - cell, 0.0, 1.0), 12.0);
    float coreRay = pow(clamp(1.0 - cell, 0.0, 1.0), 34.0);
    float veil = 0.08 * uHazeGain;
    pattern = (sharpRay * 0.9 + coreRay * 1.45 + veil) * edgeFade;
    col = mix(uColorA, uColorB, smoothstep(0.15, 0.85, across));
  } else if (uMode < 1.5) {
    // 'sheet': undulating liquid-sky laser sheet with bright scanline waves
    float wave = 0.5 + 0.5 * sin(across * 18.0 + uTime * 4.5 + along * 5.0);
    float fine = 0.5 + 0.5 * sin(across * 62.0 - uTime * 9.0);
    float edgeBoost = pow(abs(across - 0.5) * 2.0, 2.2) * 0.55;
    pattern = (0.34 + 0.42 * wave + 0.25 * fine + edgeBoost) * edgeFade * (0.65 + 0.45 * uHazeGain);
    col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(uTime * 0.8 + across * 4.0));
  } else {
    // 'tunnel': crisp spinning multi-beam laser cone rays
    float spokes = 16.0;
    float ang = across * spokes + uTime * 1.8;
    float c = abs(fract(ang) - 0.5) * 2.0;
    float ray = pow(clamp(1.0 - c, 0.0, 1.0), 10.0);
    float pulse = 0.72 + 0.28 * sin(along * 14.0 - uTime * 7.5);
    pattern = (ray * 1.3 + 0.14 * uHazeGain) * pulse;
    col = mix(uColorA, uColorB, fract(across * 2.0 + uTime * 0.25));
  }

  float energy = pattern * lengthAtten * uIntensity * 1.85;
  if (energy < 0.008) discard;

  // Blazing white-hot laser core at peaks
  vec3 finalCol = col * energy + vec3(1.0) * pow(clamp(energy * 0.65, 0.0, 1.4), 2.4) * 0.55;
  gl_FragColor = vec4(finalCol, clamp(energy, 0.0, 1.0));
}
`;

function createSoftPuffTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, 2, half, half, half);
  grad.addColorStop(0.0, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.35, 'rgba(235,244,255,0.72)');
  grad.addColorStop(0.7, 'rgba(205,222,245,0.22)');
  grad.addColorStop(1.0, 'rgba(180,205,240,0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSparkStreakTexture(): THREE.CanvasTexture {
  const w = 32;
  const h = 64;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.28, 1, w * 0.5, h * 0.5, h * 0.5);
  grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  grad.addColorStop(0.28, 'rgba(255,232,165,0.95)');
  grad.addColorStop(0.65, 'rgba(255,168,55,0.45)');
  grad.addColorStop(1.0, 'rgba(255,110,10,0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface SparkParticle {
  emitterIdx: number;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  age: number;
  life: number;
  size: number;
}

const MAX_SPARKS = 240;
const MAX_CO2_PUFFS = 72;

export interface AtmosphereCallbacks {
  onPatchMaterials: (mats: THREE.MeshStandardMaterial[]) => void;
  onHazeDriven: (hazeDensity: number) => void;
  onHazerStateChanged?: () => void;
}

/**
 * G8 Atmosphere FX engine:
 * - Haze machine fixture integration (smooth rise & dissipation driving room haze)
 * - Low-lying dry-ice floor fog (multi-layer curl-drift shader picking up stage beam tint)
 * - Pressurized CO2 cryo jets (1-draw-call instanced billowing plumes + floor cannons)
 * - Cold-spark Sparkular fountains (1-draw-call instanced HDR ballistic spark trails)
 * - Overhead RGB laser projectors (fan, liquid-sky sheet, and tunnel modes)
 */
export class AtmosphereEffects {
  public readonly hardwareGroup = new THREE.Group();
  public readonly effectsGroup = new THREE.Group();

  private readonly callbacks: AtmosphereCallbacks;
  private readonly disposables: Array<{ dispose(): void }> = [];

  private tier: QualityTier = 'balanced';
  private roomBounds: RoomBounds = {
    minX: -9,
    maxX: 9,
    minY: 0,
    maxY: 4.5,
    minZ: -12,
    maxZ: 12,
  };

  private state: AtmosphereState = {
    hazerAuto: false,
    hazerManualOverride: false,
    hazerOutput: 0,
    hazerDensity: 0.56,
    hazerFixtureCount: 0,
    lowFog: 0,
    co2: 0,
    sparkulars: 0,
    lasers: 0,
    laserPattern: 'fan',
    laserColor: [0.1, 1.0, 0.45],
  };

  // Low fog layers
  private readonly lowFogGroup = new THREE.Group();
  private readonly lowFogMats: THREE.ShaderMaterial[] = [];

  // CO2 jets
  private readonly co2Mesh: THREE.InstancedMesh;
  private readonly co2Origins: THREE.Vector3[] = [];
  private readonly co2HardwareGroup = new THREE.Group();

  // Sparkular fountains
  private readonly sparkMesh: THREE.InstancedMesh;
  private readonly sparkOrigins: THREE.Vector3[] = [];
  private readonly sparkParticles: SparkParticle[] = [];
  private readonly sparkHardwareGroup = new THREE.Group();

  // Laser fans
  private readonly laserGroup = new THREE.Group();
  private readonly laserHardwareGroup = new THREE.Group();
  private readonly laserMats: THREE.ShaderMaterial[] = [];
  private readonly laserMeshes: THREE.Mesh[] = [];
  private readonly laserFanGeo: THREE.BufferGeometry;
  private readonly laserTunnelGeo: THREE.BufferGeometry;

  // Scratch math objects (zero per-frame GC churn)
  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpScale = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpCol = new THREE.Color();
  private readonly upVec = new THREE.Vector3(0, 1, 0);
  private readonly tintA = new THREE.Color(0.35, 0.65, 1.0);
  private readonly tintB = new THREE.Color(0.95, 0.35, 0.75);
  private rngSeed = 1337;

  constructor(callbacks: AtmosphereCallbacks) {
    this.callbacks = callbacks;
    this.hardwareGroup.name = 'AtmosphereHardware';
    this.effectsGroup.name = 'AtmosphereEffects';

    // 1. Low-lying floor fog (3 soft volumetric height sheets)
    const fogGeo = this.track(new THREE.PlaneGeometry(10.6, 10.2, 1, 1));
    fogGeo.rotateX(-Math.PI * 0.5);
    const layerHeights = [0.07, 0.21, 0.38];
    for (let i = 0; i < layerHeights.length; i++) {
      const mat = this.track(
        new THREE.ShaderMaterial({
          vertexShader: LOW_FOG_VERT,
          fragmentShader: LOW_FOG_FRAG,
          uniforms: {
            uTime: { value: 0 },
            uDensity: { value: 0 },
            uLayerHeight: { value: i / (layerHeights.length - 1) },
            uTintA: { value: this.tintA.clone() },
            uTintB: { value: this.tintB.clone() },
          },
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      const mesh = new THREE.Mesh(fogGeo, mat);
      mesh.position.set(0, layerHeights[i], 0.3);
      mesh.renderOrder = 14 + i;
      this.lowFogMats.push(mat);
      this.lowFogGroup.add(mesh);
    }
    this.lowFogGroup.visible = false;
    this.effectsGroup.add(this.lowFogGroup);

    // 2. CO2 cryo plumes (1 instanced draw call)
    const puffTex = this.track(createSoftPuffTexture());
    const puffGeo = this.track(new THREE.PlaneGeometry(1, 1));
    const puffMat = this.track(
      new THREE.MeshBasicMaterial({
        map: puffTex,
        color: 0xf4f9ff,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
      })
    );
    this.co2Mesh = new THREE.InstancedMesh(puffGeo, puffMat, MAX_CO2_PUFFS);
    this.co2Mesh.count = 0;
    this.co2Mesh.visible = false;
    this.co2Mesh.frustumCulled = false;
    this.co2Mesh.renderOrder = 19;
    this.effectsGroup.add(this.co2Mesh);
    this.hardwareGroup.add(this.co2HardwareGroup);

    // 3. Sparkular cold-spark fountains (1 instanced draw call)
    const sparkTex = this.track(createSparkStreakTexture());
    const sparkGeo = this.track(new THREE.PlaneGeometry(0.055, 0.28));
    const sparkMat = this.track(
      new THREE.MeshBasicMaterial({
        map: sparkTex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.98,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      })
    );
    this.sparkMesh = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
    this.sparkMesh.count = 0;
    this.sparkMesh.visible = false;
    this.sparkMesh.frustumCulled = false;
    this.sparkMesh.renderOrder = 21;
    this.effectsGroup.add(this.sparkMesh);
    this.hardwareGroup.add(this.sparkHardwareGroup);

    for (let i = 0; i < MAX_SPARKS; i++) {
      this.sparkParticles.push({
        emitterIdx: i % 4,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        age: (i / MAX_SPARKS) * 1.1,
        life: 0.8 + (i % 7) * 0.08,
        size: 0.75 + (i % 5) * 0.16,
      });
    }

    // 4. Laser beam fans & tunnel geometry
    this.laserFanGeo = this.track(this.buildLaserFanGeometry(13.0, 52));
    this.laserTunnelGeo = this.track(this.buildLaserTunnelGeometry(13.0, 22));
    this.effectsGroup.add(this.laserGroup);
    this.hardwareGroup.add(this.laserHardwareGroup);

    this.rebuildHardwareLayout();
  }

  public getState(): AtmosphereState {
    return {
      ...this.state,
      laserColor: [...this.state.laserColor] as Vec3,
    };
  }

  public getStats() {
    return {
      hazerAuto: this.state.hazerAuto,
      hazerManualOverride: this.state.hazerManualOverride,
      hazerOutput: Number(this.state.hazerOutput.toFixed(2)),
      hazerDensity: Number(this.state.hazerDensity.toFixed(2)),
      hazerFixtureCount: this.state.hazerFixtureCount,
      lowFog: Number(this.state.lowFog.toFixed(2)),
      co2: Number(this.state.co2.toFixed(2)),
      sparkulars: Number(this.state.sparkulars.toFixed(2)),
      lasers: Number(this.state.lasers.toFixed(2)),
      laserPattern: this.state.laserPattern,
      activeSparkCount: this.sparkMesh.visible ? this.sparkMesh.count : 0,
      activeCo2Puffs: this.co2Mesh.visible ? this.co2Mesh.count : 0,
    };
  }

  public setRoomBounds(bounds: RoomBounds): void {
    this.roomBounds = { ...bounds };
    this.rebuildHardwareLayout();
  }

  public setTier(tier: QualityTier): void {
    this.tier = tier;
    // On Lite, keep 2 low-fog layers instead of 3 for fast mobile fillrate
    for (let i = 0; i < this.lowFogGroup.children.length; i++) {
      this.lowFogGroup.children[i].visible = tier !== 'lite' || i < 2;
    }
  }

  public setManualHazeBaseline(haze: number): void {
    this.state.hazerDensity = Math.max(0, Math.min(1, haze));
  }

  public applyPatch(patch: AtmospherePatch): void {
    const toLevel = (v: number | boolean | undefined, cur: number): number => {
      if (v === undefined) return cur;
      if (typeof v === 'boolean') return v ? 1 : 0;
      return Math.max(0, Math.min(1, Number.isFinite(v) ? v : cur));
    };

    if (typeof patch.hazerAuto === 'boolean') {
      this.state.hazerAuto = patch.hazerAuto;
      this.state.hazerManualOverride = !patch.hazerAuto;
    }
    if (typeof patch.hazerOutput === 'number' && Number.isFinite(patch.hazerOutput)) {
      this.state.hazerOutput = Math.max(0, Math.min(1, patch.hazerOutput));
      if (patch.hazerAuto === undefined) {
        this.state.hazerAuto = true;
        this.state.hazerManualOverride = false;
      }
    }
    this.state.lowFog = toLevel(patch.lowFog, this.state.lowFog);
    this.state.co2 = toLevel(patch.co2, this.state.co2);
    this.state.sparkulars = toLevel(patch.sparkulars, this.state.sparkulars);
    this.state.lasers = toLevel(patch.lasers, this.state.lasers);

    if (patch.laserPattern) {
      const changed = this.state.laserPattern !== patch.laserPattern;
      this.state.laserPattern = patch.laserPattern;
      if (changed) this.syncLaserGeometryMode();
    }
    if (patch.laserColor) {
      this.state.laserColor = [
        Math.max(0, Math.min(1, patch.laserColor[0])),
        Math.max(0, Math.min(1, patch.laserColor[1])),
        Math.max(0, Math.min(1, patch.laserColor[2])),
      ];
    }

    // Show hardware housings cleanly when effects are engaged
    this.co2HardwareGroup.visible = this.state.co2 > 0.01;
    this.sparkHardwareGroup.visible = this.state.sparkulars > 0.01;
    this.laserHardwareGroup.visible = this.state.lasers > 0.01;
  }

  public update(
    dt: number,
    timeSec: number,
    camera: THREE.Camera,
    fixtures: readonly FixtureSpec[],
    states: ReadonlyMap<string, FixtureDynamicState>,
    activeSlots: readonly ActiveBeamSlot[],
    currentHaze: number
  ): void {
    // 1. Haze machine fixture integration (respects explicit manual override)
    const prevAuto = this.state.hazerAuto;
    const prevCount = this.state.hazerFixtureCount;
    const hazer = detectHazerFixtureOutput(fixtures, states);
    const step = stepHazerControl(this.state, hazer, dt, currentHaze);
    this.state.hazerFixtureCount = step.hazerFixtureCount;
    this.state.hazerOutput = step.hazerOutput;
    this.state.hazerAuto = step.hazerAuto;
    this.state.hazerDensity = step.hazerDensity;
    if (step.hazeDriven) {
      this.callbacks.onHazeDriven(step.hazerDensity);
    }
    if (
      (prevAuto !== this.state.hazerAuto ||
        (prevCount > 0) !== (this.state.hazerFixtureCount > 0)) &&
      this.callbacks.onHazerStateChanged
    ) {
      this.callbacks.onHazerStateChanged();
    }

    // Extract dominant stage colors from active moving beams so fog & CO2 react to show lighting
    this.extractStageTint(activeSlots);

    // 2. Low-lying dry-ice floor fog
    if (this.state.lowFog > 0.01) {
      this.lowFogGroup.visible = true;
      for (const mat of this.lowFogMats) {
        mat.uniforms.uTime.value = timeSec;
        mat.uniforms.uDensity.value = this.state.lowFog;
        mat.uniforms.uTintA.value.copy(this.tintA);
        mat.uniforms.uTintB.value.copy(this.tintB);
      }
    } else {
      this.lowFogGroup.visible = false;
    }

    // 3. CO2 cryo jets
    this.updateCo2Jets(timeSec, camera);

    // 4. Cold-spark Sparkular fountains
    this.updateSparkulars(dt, camera);

    // 5. Laser beam fans
    this.updateLasers(timeSec, currentHaze);
  }

  public dispose(): void {
    for (const d of this.disposables) {
      d.dispose();
    }
    this.disposables.length = 0;
  }

  private nextRand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 0xffffffff;
  }

  private track<T extends { dispose(): void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private extractStageTint(activeSlots: readonly ActiveBeamSlot[]): void {
    let foundA = false;
    for (let i = 0; i < activeSlots.length; i++) {
      const s = activeSlots[i];
      if (s.intensity < 0.5) continue;
      if (!foundA) {
        this.tintA.setRGB(s.colorA[0], s.colorA[1], s.colorA[2]);
        foundA = true;
      } else {
        this.tintB.setRGB(s.colorA[0], s.colorA[1], s.colorA[2]);
        return;
      }
    }
    if (!foundA) {
      this.tintA.setRGB(0.45, 0.68, 1.0);
      this.tintB.setRGB(0.72, 0.42, 0.96);
    }
  }

  private buildLaserFanGeometry(lengthM: number, halfAngleDeg: number): THREE.BufferGeometry {
    // Flat fan triangle/trapezoid radiating from origin (0,0,0) along -Z (toward dance floor)
    const halfSpread = Math.tan((halfAngleDeg * Math.PI) / 180) * lengthM;
    const nearHalf = 0.04;
    const positions = new Float32Array([
      -nearHalf, 0, 0,
       nearHalf, 0, 0,
       halfSpread, 0, -lengthM,
      -halfSpread, 0, -lengthM,
    ]);
    const uvs = new Float32Array([
      0, 0,
      1, 0,
      1, 1,
      0, 1,
    ]);
    const indices = [0, 1, 2, 0, 2, 3];
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  private buildLaserTunnelGeometry(lengthM: number, halfAngleDeg: number): THREE.BufferGeometry {
    // Open hollow cone radiating from (0,0,0) along -Z
    const segs = 32;
    const farR = Math.tan((halfAngleDeg * Math.PI) / 180) * lengthM;
    const nearR = 0.04;
    const positions: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const a = u * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      positions.push(ca * nearR, sa * nearR, 0);
      uvs.push(u, 0);
      positions.push(ca * farR, sa * farR, -lengthM);
      uvs.push(u, 1);
      if (i < segs) {
        const b = i * 2;
        indices.push(b, b + 1, b + 3, b, b + 3, b + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }

  private rebuildHardwareLayout(): void {
    this.co2HardwareGroup.clear();
    this.sparkHardwareGroup.clear();
    this.laserHardwareGroup.clear();
    this.laserGroup.clear();
    this.laserMats.length = 0;
    this.laserMeshes.length = 0;

    const halfW = (this.roomBounds.maxX - this.roomBounds.minX) * 0.5;
    const stageZ = Math.min(5.2, this.roomBounds.maxZ - 2.2);
    const trussY = Math.min(3.38, this.roomBounds.maxY - 0.85);

    const chassisMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1b202b,
        roughness: 0.42,
        metalness: 0.72,
      })
    );
    const chromeMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xa8b4c8,
        roughness: 0.25,
        metalness: 0.9,
      })
    );
    this.callbacks.onPatchMaterials([chassisMat, chromeMat]);

    // CO2 cannons left & right
    const co2X = Math.min(3.3, halfW * 0.42);
    this.co2Origins.length = 0;
    this.co2Origins.push(
      new THREE.Vector3(-co2X, 0.24, stageZ - 0.15),
      new THREE.Vector3(co2X, 0.24, stageZ - 0.15)
    );
    const nozzleGeo = this.track(new THREE.CylinderGeometry(0.055, 0.075, 0.26, 12));
    const baseGeo = this.track(new THREE.BoxGeometry(0.26, 0.12, 0.26));
    for (const orig of this.co2Origins) {
      const unit = new THREE.Group();
      unit.position.set(orig.x, 0, orig.z);
      const base = new THREE.Mesh(baseGeo, chassisMat);
      base.position.y = 0.06;
      const nozzle = new THREE.Mesh(nozzleGeo, chromeMat);
      nozzle.position.y = 0.19;
      unit.add(base, nozzle);
      this.co2HardwareGroup.add(unit);
    }

    // 4 Sparkular cold-spark machines across stage front
    this.sparkOrigins.length = 0;
    const spX1 = Math.min(2.1, halfW * 0.26);
    const spX2 = Math.min(4.3, halfW * 0.52);
    this.sparkOrigins.push(
      new THREE.Vector3(-spX1, 0.28, stageZ + 0.1),
      new THREE.Vector3(spX1, 0.28, stageZ + 0.1),
      new THREE.Vector3(-spX2, 0.28, stageZ + 0.35),
      new THREE.Vector3(spX2, 0.28, stageZ + 0.35)
    );
    const sparkBoxGeo = this.track(new THREE.BoxGeometry(0.24, 0.27, 0.24));
    const sparkRingGeo = this.track(new THREE.CylinderGeometry(0.045, 0.045, 0.04, 12));
    for (const orig of this.sparkOrigins) {
      const unit = new THREE.Group();
      unit.position.set(orig.x, 0, orig.z);
      const box = new THREE.Mesh(sparkBoxGeo, chassisMat);
      box.position.y = 0.135;
      const ring = new THREE.Mesh(sparkRingGeo, chromeMat);
      ring.position.y = 0.28;
      unit.add(box, ring);
      this.sparkHardwareGroup.add(unit);
    }

    // Dual overhead RGB laser projectors mounted on front truss
    const laserXs = [-Math.min(2.2, halfW * 0.28), Math.min(2.2, halfW * 0.28)];
    const laserZ = Math.min(3.6, stageZ - 1.2);
    const projGeo = this.track(new THREE.BoxGeometry(0.32, 0.18, 0.28));

    for (let i = 0; i < laserXs.length; i++) {
      const px = laserXs[i];
      const housing = new THREE.Mesh(projGeo, chassisMat);
      housing.position.set(px, trussY, laserZ);
      this.laserHardwareGroup.add(housing);

      const mat = this.track(
        new THREE.ShaderMaterial({
          vertexShader: LASER_VERT,
          fragmentShader: LASER_FRAG,
          uniforms: {
            uTime: { value: 0 },
            uIntensity: { value: 0 },
            uColorA: { value: new THREE.Color(0.1, 1.0, 0.45) },
            uColorB: { value: new THREE.Color(0.15, 0.82, 1.0) },
            uMode: { value: 0 },
            uHazeGain: { value: 0.6 },
          },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.DoubleSide,
        })
      );
      const mesh = new THREE.Mesh(this.laserFanGeo, mat);
      mesh.position.set(px, trussY - 0.04, laserZ - 0.14);
      mesh.renderOrder = 22;
      mesh.frustumCulled = false;
      this.laserMats.push(mat);
      this.laserMeshes.push(mesh);
      this.laserGroup.add(mesh);
    }

    this.syncLaserGeometryMode();
    this.co2HardwareGroup.visible = this.state.co2 > 0.01;
    this.sparkHardwareGroup.visible = this.state.sparkulars > 0.01;
    this.laserHardwareGroup.visible = this.state.lasers > 0.01;
  }

  private syncLaserGeometryMode(): void {
    const isTunnel = this.state.laserPattern === 'tunnel';
    const modeVal =
      this.state.laserPattern === 'fan'
        ? 0
        : this.state.laserPattern === 'sheet'
          ? 1
          : 2;
    for (let i = 0; i < this.laserMeshes.length; i++) {
      this.laserMeshes[i].geometry = isTunnel
        ? this.laserTunnelGeo
        : this.laserFanGeo;
      this.laserMats[i].uniforms.uMode.value = modeVal;
    }
  }

  private updateCo2Jets(timeSec: number, camera: THREE.Camera): void {
    if (this.state.co2 <= 0.01 || this.co2Origins.length === 0) {
      this.co2Mesh.visible = false;
      this.co2Mesh.count = 0;
      return;
    }

    const perCannon = this.tier === 'lite' ? 14 : this.tier === 'balanced' ? 24 : 36;
    const plumeHeight = (2.6 + 1.35 * this.state.co2);
    let written = 0;

    for (let c = 0; c < this.co2Origins.length; c++) {
      const origin = this.co2Origins[c];
      const outwardSign = origin.x < 0 ? -1 : 1;

      for (let i = 0; i < perCannon && written < MAX_CO2_PUFFS; i++) {
        // Rapid upward advection cycle (0 = nozzle mouth, 1 = billowing top curl)
        const t = ((i / perCannon) + timeSec * 2.35 + c * 0.37) % 1.0;
        const rise = Math.pow(t, 0.78) * plumeHeight;
        const flare = outwardSign * (0.12 * rise) + Math.sin(timeSec * 9.0 + i * 2.1) * (0.04 + t * 0.24);
        const swirlZ = Math.cos(timeSec * 8.2 + i * 1.7) * (0.03 + t * 0.22);

        this.tmpPos.set(origin.x + flare, origin.y + rise, origin.z + swirlZ);
        // Billboard facing camera
        this.tmpQuat.copy(camera.quaternion);
        // Tight pressurized jet at bottom expanding into thick white cryo cloud at top
        const width = (0.24 + Math.pow(t, 0.85) * 1.35) * (0.65 + 0.35 * this.state.co2);
        const height = width * (1.28 - t * 0.35);
        this.tmpScale.set(width, height, 1);

        this.tmpMat.compose(this.tmpPos, this.tmpQuat, this.tmpScale);
        this.co2Mesh.setMatrixAt(written, this.tmpMat);

        // Bright snowy core tinted lightly by active stage beams toward top
        const fade = Math.sin(t * Math.PI);
        const bright = (0.52 + 0.48 * fade) * this.state.co2;
        this.tmpCol.setRGB(
          Math.min(1.4, (0.86 + this.tintA.r * 0.25) * bright),
          Math.min(1.4, (0.92 + this.tintA.g * 0.22) * bright),
          Math.min(1.4, (0.98 + this.tintA.b * 0.2) * bright)
        );
        this.co2Mesh.setColorAt(written, this.tmpCol);
        written++;
      }
    }

    this.co2Mesh.count = written;
    this.co2Mesh.visible = written > 0;
    this.co2Mesh.instanceMatrix.needsUpdate = true;
    if (this.co2Mesh.instanceColor) {
      this.co2Mesh.instanceColor.needsUpdate = true;
    }
  }

  private respawnSpark(p: SparkParticle, emitterCount: number): void {
    const idx = p.emitterIdx % emitterCount;
    const orig = this.sparkOrigins[idx];
    p.pos.set(
      orig.x + (this.nextRand() - 0.5) * 0.06,
      orig.y,
      orig.z + (this.nextRand() - 0.5) * 0.06
    );
    // High-velocity vertical fountain with tight realistic sparkular cone spread
    const speedY = (5.2 + this.nextRand() * 3.1) * (0.65 + 0.45 * this.state.sparkulars);
    const spread = 0.55 + this.nextRand() * 0.75;
    const ang = this.nextRand() * Math.PI * 2;
    p.vel.set(Math.cos(ang) * spread, speedY, Math.sin(ang) * spread);
    p.age = 0;
    p.life = 0.55 + this.nextRand() * 0.65;
    p.size = 0.72 + this.nextRand() * 0.75;
  }

  private updateSparkulars(dt: number, camera: THREE.Camera): void {
    if (this.state.sparkulars <= 0.01 || this.sparkOrigins.length === 0) {
      this.sparkMesh.visible = false;
      this.sparkMesh.count = 0;
      return;
    }

    const activeCount =
      this.tier === 'lite' ? 88 : this.tier === 'balanced' ? 160 : MAX_SPARKS;
    const emitterCount = this.tier === 'lite' ? 2 : 4;
    const stepDt = Math.max(0.004, Math.min(0.05, dt));
    const camPos = camera.position;

    for (let i = 0; i < activeCount; i++) {
      const p = this.sparkParticles[i];
      p.age += stepDt;
      if (p.age >= p.life || p.pos.y < 0.02 || p.vel.lengthSq() < 0.001) {
        this.respawnSpark(p, emitterCount);
      } else {
        // Ballistic gravity + light air drag
        p.vel.y -= 9.6 * stepDt;
        p.vel.multiplyScalar(1 - 0.35 * stepDt);
        p.pos.addScaledVector(p.vel, stepDt);
      }

      const lifeFrac = Math.min(1, p.age / Math.max(0.05, p.life));
      const speed = p.vel.length();

      // Orient streak quad along velocity vector while facing camera horizontally
      this.tmpDir.copy(p.vel).normalize();
      this.tmpQuat.setFromUnitVectors(this.upVec, this.tmpDir);
      // Slight yaw toward camera so streaks stay wide from any angle
      const toCamX = camPos.x - p.pos.x;
      const toCamZ = camPos.z - p.pos.z;
      const yaw = Math.atan2(toCamX, toCamZ);
      const qYaw = new THREE.Quaternion().setFromAxisAngle(this.upVec, yaw);
      this.tmpQuat.multiply(qYaw);

      const streakLen = Math.max(0.45, Math.min(2.1, speed * 0.24)) * p.size;
      const fade = 1 - Math.pow(lifeFrac, 1.5);
      this.tmpScale.set(p.size * (0.7 + 0.4 * fade), streakLen, 1);

      this.tmpMat.compose(p.pos, this.tmpQuat, this.tmpScale);
      this.sparkMesh.setMatrixAt(i, this.tmpMat);

      // Blazing white-gold near nozzle -> rich amber-orange embers as sparks fall
      const hdr = (1.35 + 1.15 * fade) * this.state.sparkulars;
      this.tmpCol.setRGB(
        hdr * 1.15,
        hdr * (0.95 - lifeFrac * 0.46),
        hdr * Math.max(0.06, 0.72 - lifeFrac * 0.75)
      );
      this.sparkMesh.setColorAt(i, this.tmpCol);
    }

    this.sparkMesh.count = activeCount;
    this.sparkMesh.visible = true;
    this.sparkMesh.instanceMatrix.needsUpdate = true;
    if (this.sparkMesh.instanceColor) {
      this.sparkMesh.instanceColor.needsUpdate = true;
    }
  }

  private updateLasers(timeSec: number, currentHaze: number): void {
    if (this.state.lasers <= 0.01) {
      this.laserGroup.visible = false;
      return;
    }

    this.laserGroup.visible = true;
    const hazeGain = Math.max(0.25, currentHaze);
    const colA = this.state.laserColor;
    // Complementary vivid cyan/magenta secondary laser color for multi-color RGB sweeps
    const colB: Vec3 = [
      Math.min(1, colA[2] * 0.85 + 0.12),
      Math.min(1, colA[0] * 0.55 + colA[1] * 0.65),
      Math.min(1, colA[1] * 0.95 + 0.15),
    ];

    for (let i = 0; i < this.laserMeshes.length; i++) {
      const mesh = this.laserMeshes[i];
      const mat = this.laserMats[i];
      const sign = i === 0 ? 1 : -1;

      if (this.state.laserPattern === 'fan') {
        // Gentle concert downward pitch sweep + subtle roll rock
        mesh.rotation.set(
          -0.24 + Math.sin(timeSec * 0.85 + i * 1.4) * 0.14,
          sign * 0.12 + Math.cos(timeSec * 0.6) * 0.08,
          Math.sin(timeSec * 1.1 + i * 1.8) * 0.24
        );
      } else if (this.state.laserPattern === 'sheet') {
        // Horizontal liquid-sky wave sheet floating above crowd heads
        mesh.rotation.set(
          -0.11 + Math.sin(timeSec * 0.7 + i) * 0.07,
          sign * 0.06,
          Math.sin(timeSec * 0.9 + i * Math.PI) * 0.12
        );
      } else {
        // Tunnel radiating cleanly down the dance floor
        mesh.rotation.set(
          -0.21 + Math.sin(timeSec * 0.65) * 0.06,
          sign * 0.08,
          0
        );
      }

      mat.uniforms.uTime.value = timeSec + i * 0.65;
      mat.uniforms.uIntensity.value = this.state.lasers;
      mat.uniforms.uColorA.value.setRGB(colA[0], colA[1], colA[2]);
      mat.uniforms.uColorB.value.setRGB(colB[0], colB[1], colB[2]);
      mat.uniforms.uHazeGain.value = hazeGain;
    }
  }
}
