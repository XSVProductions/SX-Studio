import * as THREE from 'three';
import {
  GradientEquirectTexture,
  PhysicalCamera,
  PhysicalSpotLight,
  WebGLPathTracer,
} from 'three-gpu-pathtracer';
import type {
  RenderFormat,
  RenderKind,
  RenderProgressMessage,
  RenderStartOptions,
  Vec3,
} from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';
import type { ActiveBeamSlot } from './StageLightSystem';
import type { VolumetricBeams } from './VolumetricBeams';
import {
  evaluateFlythroughPath,
  evaluatePresentationOrbit,
  type CameraKeyframe,
} from '../tools/FlythroughRig';
import {
  base64ToBlob,
  blobToBase64,
  extensionForMime,
  formatTimestamp,
  makeExportId,
  pickPreferredRenderVideoMimeType,
  splitBase64IntoExportChunks,
  triggerBrowserDownload,
  type MediaExportChunk,
  type RecordedMediaSummary,
} from '../tools/RecorderTools';

export interface NormalizedRenderJobSpec {
  jobId: string;
  kind: RenderKind;
  width: number;
  height: number;
  samples: number;
  durationSec: number;
  fps: number;
  format: RenderFormat;
}

export interface OfflineRenderResult {
  jobId: string;
  kind: RenderKind;
  status: 'completed' | 'cancelled' | 'error';
  engine: 'pathtracer' | 'montecarlo-fallback';
  samplesRendered: number;
  framesRendered: number;
  elapsedMs: number;
  media?: RecordedMediaSummary;
  message?: string;
}

export interface OfflineRenderContext {
  renderer: THREE.WebGLRenderer;
  liveScene: THREE.Scene;
  liveCamera: THREE.PerspectiveCamera;
  orbitTarget: THREE.Vector3;
  roomBounds: RoomBounds;
  beams: VolumetricBeams;
  activeSlots: readonly ActiveBeamSlot[];
  flythroughKeys: readonly CameraKeyframe[];
  exposure: number;
  halfFloatSupported: boolean;
  /** Live scene groups to hide from the path-traced geometry snapshot (beams, gizmos, overlays) */
  excludeFromPathTrace: ReadonlySet<THREE.Object3D>;
  /** Called with the live preview canvas whenever progressive samples advance */
  previewCanvas: HTMLCanvasElement;
  onProgress: (msg: RenderProgressMessage) => void;
  onExportChunk: (chunk: MediaExportChunk) => void;
  browserDownload: boolean;
  /** Optional fallback raster frame renderer if WebGLPathTracer cannot compile on a constrained GPU */
  renderFallbackRaster: (camera: THREE.PerspectiveCamera) => void;
}

// Some WebViews advertise H.264 even when the platform encoder cannot open.
// Probe at the job dimensions so a failed encoder can fall back before tracing.
async function checkVideoEncoder(width: number, height: number, fps: number, mimeType: string): Promise<boolean> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx || typeof canvas.captureStream !== 'function') return false;
  const stream = canvas.captureStream(fps);
  try {
    const clip = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 10_000_000 });
    const parts: Blob[] = [];
    const finished = new Promise<Blob | null>((resolve) => {
      clip.ondataavailable = (event) => {
        if (event.data.size) parts.push(event.data);
      };
      clip.onstop = () => resolve(new Blob(parts));
      clip.onerror = () => resolve(null);
    });
    clip.start();
    ctx.fillRect(0, 0, width, height);
    await new Promise((resolve) => window.setTimeout(resolve, 2 * Math.ceil(1000 / fps)));
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);
    await new Promise((resolve) => window.setTimeout(resolve, 2 * Math.ceil(1000 / fps)));
    if (clip.state !== 'inactive') clip.stop();
    const blob = await Promise.race([finished, new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 750))]);
    if (!blob || blob.size < 16) return false;
    const prefix = new Uint8Array(await blob.slice(0, 8).arrayBuffer());
    const signature = mimeType.includes('mp4') ? [102, 116, 121, 112] : [26, 69, 223, 163];
    const start = mimeType.includes('mp4') ? 4 : 0;
    return signature.every((byte, i) => byte === prefix[start + i]);
  } catch {
    return false;
  } finally {
    for (const track of stream.getTracks()) track.stop();
  }
}

export function normalizeRenderJobSpec(
  raw?: RenderStartOptions & { jobId?: string }
): NormalizedRenderJobSpec {
  const kind: RenderKind =
    raw?.kind === 'turntable' || raw?.kind === 'flythrough' ? raw.kind : 'still';
  const isClip = kind !== 'still';
  const defaultW = isClip ? 1280 : 1920;
  const defaultH = isClip ? 720 : 1080;
  const defaultSamples = isClip ? 16 : 48;
  const width =
    typeof raw?.width === 'number' && Number.isFinite(raw.width)
      ? Math.max(320, Math.min(3840, Math.round(raw.width)))
      : defaultW;
  const height =
    typeof raw?.height === 'number' && Number.isFinite(raw.height)
      ? Math.max(240, Math.min(2160, Math.round(raw.height)))
      : defaultH;
  const samples =
    typeof raw?.samples === 'number' && Number.isFinite(raw.samples)
      ? Math.max(4, Math.min(256, Math.round(raw.samples)))
      : defaultSamples;
  const durationSec =
    typeof raw?.durationSec === 'number' && Number.isFinite(raw.durationSec)
      ? Math.max(1, Math.min(30, raw.durationSec))
      : 4;
  const fps =
    typeof raw?.fps === 'number' && Number.isFinite(raw.fps)
      ? Math.max(12, Math.min(60, Math.round(raw.fps)))
      : 24;
  const format: RenderFormat = isClip
    ? raw?.format === 'webm'
      ? 'webm'
      : 'mp4'
    : 'png';
  const jobId =
    typeof raw?.jobId === 'string' && raw.jobId.trim().length > 0
      ? raw.jobId.trim().slice(0, 128)
      : makeExportId('render');

  return { jobId, kind, width, height, samples, durationSec, fps, format };
}

export function computeRenderProgress(
  frameIndex: number,
  totalFrames: number,
  sampleIndex: number,
  totalSamples: number
): number {
  const tf = Math.max(1, totalFrames);
  const ts = Math.max(1, totalSamples);
  const f = Math.max(0, Math.min(tf - 1, frameIndex));
  const s = Math.max(0, Math.min(ts, sampleIndex));
  return Math.max(0, Math.min(1, (f + s / ts) / tf));
}

export function evaluateTurntablePose(
  target: Vec3,
  basePos: Vec3,
  tFrac: number,
  bounds?: RoomBounds
): { position: Vec3; target: Vec3 } {
  const dx = basePos[0] - target[0];
  const dz = basePos[2] - target[2];
  const baseRadius = Math.max(2.2, Math.hypot(dx, dz));
  const baseAngle = Math.atan2(dx, dz);
  const angle = baseAngle + tFrac * Math.PI * 2;
  let rx = baseRadius;
  let rz = baseRadius;
  if (bounds) {
    const maxHalfX = Math.max(1.8, (bounds.maxX - bounds.minX) * 0.44);
    const maxHalfZ = Math.max(1.8, (bounds.maxZ - bounds.minZ) * 0.44);
    rx = Math.min(rx, maxHalfX);
    rz = Math.min(rz, maxHalfZ);
  }
  const px = target[0] + Math.sin(angle) * rx;
  const pz = target[2] + Math.cos(angle) * rz;
  const py = bounds
    ? Math.max(0.8, Math.min(bounds.maxY - 0.5, basePos[1]))
    : basePos[1];
  return { position: [px, py, pz], target: [target[0], target[1], target[2]] };
}

const COMPOSITE_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`;

// Linear HDR composite of WebGLPathTracer accumulation + supersampled VolumetricBeams + AgX filmic tone map
const COMPOSITE_FRAG = /* glsl */ `
uniform sampler2D uPathTraced;
uniform sampler2D uVolumetric;
uniform vec2 uPathTexelSize;
uniform vec2 uVolTexelSize;
uniform float uUseVolumetric;
uniform float uExposure;
uniform float uVolGain;
uniform float uIsLinearInput;
uniform float uDenoiseStrength;
varying vec2 vUv;

vec3 suppressFirefly( vec3 c ) {
  float peak = max( c.r, max( c.g, c.b ) );
  if ( peak > 4.5 ) {
    return c * ( ( 4.5 + log( 1.0 + ( peak - 4.5 ) ) ) / peak );
  }
  return c;
}

// Fast edge-preserving cross-bilateral denoiser for progressive Monte Carlo path-traced HDR
vec3 denoisePathTraced( vec2 uv ) {
  vec3 center = suppressFirefly( texture2D( uPathTraced, uv ).rgb );
  if ( uDenoiseStrength <= 0.01 ) return center;

  vec3 acc = center * 0.28;
  float wSum = 0.28;
  float sigmaColor = mix( 0.45, 1.35, uDenoiseStrength );

  for ( int dy = -2; dy <= 2; dy++ ) {
    for ( int dx = -2; dx <= 2; dx++ ) {
      if ( dx == 0 && dy == 0 ) continue;
      vec2 off = vec2( float( dx ), float( dy ) ) * uPathTexelSize * 1.35;
      vec3 s = suppressFirefly( texture2D( uPathTraced, clamp( uv + off, vec2( 0.001 ), vec2( 0.999 ) ) ).rgb );
      float d2 = float( dx * dx + dy * dy );
      float spatialW = exp( -d2 * 0.22 );
      // Log-domain color distance preserves high-contrast silhouettes & specular edges cleanly
      vec3 diff = log( max( s, vec3( 0.0 ) ) + vec3( 0.06 ) ) - log( max( center, vec3( 0.0 ) ) + vec3( 0.06 ) );
      float rangeW = exp( -dot( diff, diff ) / ( 2.0 * sigmaColor * sigmaColor ) );
      float w = spatialW * rangeW;
      acc += s * w;
      wSum += w;
    }
  }
  vec3 filtered = acc / max( wSum, 0.0001 );
  return mix( center, filtered, clamp( uDenoiseStrength, 0.0, 1.0 ) );
}

vec3 agxDefaultContrastApprox( vec3 x ) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return + 15.5     * x4 * x2
         - 40.14    * x4 * x
         + 31.96    * x4
         - 6.868    * x2 * x
         + 0.4298   * x2
         + 0.1191   * x
         - 0.00232;
}

vec3 agxToneMap( vec3 val ) {
  const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
    vec3( 0.6274, 0.0691, 0.0164 ),
    vec3( 0.3293, 0.9195, 0.0880 ),
    vec3( 0.0433, 0.0113, 0.8956 )
  );
  const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
    vec3( 1.6605, -0.1246, -0.0182 ),
    vec3( -0.5876, 1.1329, -0.1006 ),
    vec3( -0.0728, -0.0083, 1.1187 )
  );
  const mat3 AgXInsetMatrix = mat3(
    vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
    vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
    vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
  );
  const mat3 AgXOutsetMatrix = mat3(
    vec3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826 ),
    vec3( -0.11060664309660323, 1.157823702216272, -0.11060664309660294 ),
    vec3( -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 )
  );

  val = max( val, vec3( 0.0 ) );
  val = LINEAR_SRGB_TO_LINEAR_REC2020 * val;
  val = AgXInsetMatrix * val;
  val = max( val, vec3( 1e-10 ) );
  val = log2( val );
  val = ( val - ( -12.47393 ) ) / ( 4.026069 - ( -12.47393 ) );
  val = clamp( val, 0.0, 1.0 );
  val = agxDefaultContrastApprox( val );
  val = AgXOutsetMatrix * val;
  val = pow( max( vec3( 0.0 ), val ), vec3( 2.2 ) );
  val = LINEAR_REC2020_TO_LINEAR_SRGB * val;
  return clamp( val, 0.0, 1.0 );
}

vec3 linearToSrgb( vec3 c ) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow( max( c, vec3( 0.0 ) ), vec3( 1.0 / 2.4 ) ) - 0.055;
  return mix( lo, hi, step( vec3( 0.0031308 ), c ) );
}

void main() {
  vec3 base = denoisePathTraced( vUv );

  vec3 vol = vec3( 0.0 );
  if ( uUseVolumetric > 0.5 ) {
    vec2 o = uVolTexelSize * 0.9;
    vol += texture2D( uVolumetric, vUv ).rgb * 0.36;
    vol += texture2D( uVolumetric, vUv + vec2( -o.x, -o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2(  o.x, -o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2( -o.x,  o.y ) ).rgb * 0.16;
    vol += texture2D( uVolumetric, vUv + vec2(  o.x,  o.y ) ).rgb * 0.16;
    // Soft bloom halo from bright beams & lens flares
    vec2 b2 = uVolTexelSize * 3.5;
    vec3 glow = texture2D( uVolumetric, vUv + vec2( -b2.x, 0.0 ) ).rgb
              + texture2D( uVolumetric, vUv + vec2(  b2.x, 0.0 ) ).rgb
              + texture2D( uVolumetric, vUv + vec2( 0.0, -b2.y ) ).rgb
              + texture2D( uVolumetric, vUv + vec2( 0.0,  b2.y ) ).rgb;
    vol += max( glow * 0.25 - vec3( 0.35 ), vec3( 0.0 ) ) * 0.32;
  }

  vec3 hdr = base + vol * uVolGain;
  float vigR = length( ( vUv - 0.5 ) * vec2( 1.30, 1.16 ) );
  float vignette = mix( 1.0, 0.86, smoothstep( 0.48, 1.18, vigR ) );
  hdr *= uExposure * vignette;

  vec3 mapped = uIsLinearInput > 0.5 ? agxToneMap( hdr ) : clamp( hdr, 0.0, 1.0 );
  gl_FragColor = vec4( linearToSrgb( mapped ), 1.0 );
}
`;

function nextFrame(): Promise<void> {
  return new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
}

function isExcludedObject(
  obj: THREE.Object3D,
  excludeSet: ReadonlySet<THREE.Object3D>
): boolean {
  let cur: THREE.Object3D | null = obj;
  while (cur) {
    if (excludeSet.has(cur) || !cur.visible) return true;
    const n = cur.name;
    if (
      n === 'FloorGridOverlay' ||
      n === 'FloorReflectionOverlay' ||
      n === 'VenueSetupGuides' ||
      n === 'AimToolGroup' ||
      n === 'VolumetricBeams' ||
      n === 'FeetScaleRulers' ||
      n.startsWith('FeetRuler')
    ) {
      return true;
    }
    cur = cur.parent;
  }
  return false;
}

interface SnapshotBundle {
  scene: THREE.Scene;
  disposableMaterials: THREE.Material[];
  disposableGeometries: THREE.BufferGeometry[];
  disposableTextures: THREE.Texture[];
}

/**
 * Builds a clean, isolated path-tracing scene snapshot from the live venue,
 * sharing existing BufferGeometries and PBR textures while upgrading materials
 * (physically glossy marble dance floor, emissive lenses/screens) and creating
 * PhysicalSpotLights from active DMX StageLightSystem slots.
 */
function buildPathTracingSnapshot(
  liveScene: THREE.Scene,
  activeSlots: readonly ActiveBeamSlot[],
  excludeSet: ReadonlySet<THREE.Object3D>,
  roomBounds: RoomBounds
): SnapshotBundle {
  const ptScene = new THREE.Scene();
  const disposableMaterials: THREE.Material[] = [];
  const disposableGeometries: THREE.BufferGeometry[] = [];
  const disposableTextures: THREE.Texture[] = [];

  liveScene.updateMatrixWorld(true);

  const clonePbrMaterial = (
    rawMat: THREE.Material,
    meshName: string
  ): THREE.MeshStandardMaterial => {
    const std = rawMat as THREE.MeshStandardMaterial;
    const basic = rawMat as THREE.MeshBasicMaterial;

    if (meshName === 'DanceFloor') {
      const danceMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0x28303e),
        map: std.map ?? null,
        normalMap: std.normalMap ?? null,
        normalScale: std.normalScale ? std.normalScale.clone() : new THREE.Vector2(0.18, 0.18),
        roughness: 0.10,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.06,
      });
      disposableMaterials.push(danceMat);
      return danceMat;
    }

    if ((rawMat as THREE.MeshBasicMaterial).isMeshBasicMaterial) {
      // Glowing fixture lenses, DJ pads, LED screens emit true path-traced bounce light
      const col = basic.color ? basic.color.clone() : new THREE.Color(0xffffff);
      const emissiveMat = new THREE.MeshStandardMaterial({
        color: col.clone().multiplyScalar(0.2),
        emissive: col,
        emissiveMap: basic.map ?? null,
        emissiveIntensity: basic.map ? 2.6 : 4.2,
        roughness: 0.2,
        metalness: 0.0,
        side: rawMat.side,
      });
      disposableMaterials.push(emissiveMat);
      return emissiveMat;
    }

    const cloned = new THREE.MeshStandardMaterial({
      color: std.color ? std.color.clone() : new THREE.Color(0x666c78),
      map: std.map ?? null,
      normalMap: std.normalMap ?? null,
      normalScale: std.normalScale ? std.normalScale.clone() : new THREE.Vector2(1, 1),
      roughnessMap: std.roughnessMap ?? null,
      metalnessMap: std.metalnessMap ?? null,
      roughness: typeof std.roughness === 'number' ? std.roughness : 0.7,
      metalness: typeof std.metalness === 'number' ? std.metalness : 0.08,
      emissive: std.emissive ? std.emissive.clone() : new THREE.Color(0x000000),
      emissiveMap: std.emissiveMap ?? null,
      emissiveIntensity: std.emissiveIntensity ?? 1.0,
      side: rawMat.side,
      transparent: Boolean(std.transparent),
      opacity: typeof std.opacity === 'number' ? std.opacity : 1.0,
    });
    disposableMaterials.push(cloned);
    return cloned;
  };

  liveScene.traverse((obj) => {
    if (isExcludedObject(obj, excludeSet)) return;
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    if ((mesh as THREE.InstancedMesh).isInstancedMesh) {
      const srcInst = mesh as THREE.InstancedMesh;
      if (srcInst.count <= 0) return;
      const mat = Array.isArray(srcInst.material)
        ? clonePbrMaterial(srcInst.material[0], srcInst.name)
        : clonePbrMaterial(srcInst.material, srcInst.name);
      const cloneInst = new THREE.InstancedMesh(srcInst.geometry, mat, srcInst.count);
      cloneInst.name = srcInst.name;
      cloneInst.matrixAutoUpdate = false;
      cloneInst.matrix.copy(srcInst.matrixWorld);
      cloneInst.matrixWorld.copy(srcInst.matrixWorld);
      for (let i = 0; i < srcInst.count; i++) {
        const m = new THREE.Matrix4();
        srcInst.getMatrixAt(i, m);
        cloneInst.setMatrixAt(i, m);
      }
      cloneInst.instanceMatrix.needsUpdate = true;
      ptScene.add(cloneInst);
      return;
    }

    const mat = Array.isArray(mesh.material)
      ? mesh.material.map((m) => clonePbrMaterial(m, mesh.name))
      : clonePbrMaterial(mesh.material, mesh.name);
    const cloneMesh = new THREE.Mesh(mesh.geometry, mat);
    cloneMesh.name = mesh.name;
    cloneMesh.matrixAutoUpdate = false;
    cloneMesh.matrix.copy(mesh.matrixWorld);
    cloneMesh.matrixWorld.copy(mesh.matrixWorld);
    ptScene.add(cloneMesh);
  });

  // Subtle dark studio environment + interior ceiling softbox area lights
  // (room is an enclosed 6-sided hall, so interior area lights supply clean
  // multi-bounce architectural GI & specular reflections on trusses and marble)
  const envTex = new GradientEquirectTexture(64);
  envTex.topColor.set(0x28364e);
  envTex.bottomColor.set(0x090c13);
  envTex.exponent = 1.6;
  envTex.update();
  disposableTextures.push(envTex);
  ptScene.environment = envTex;
  ptScene.environmentIntensity = 0.25;
  ptScene.background = new THREE.Color(0x070a10);

  const roomW = Math.max(6, roomBounds.maxX - roomBounds.minX);
  const roomL = Math.max(6, roomBounds.maxZ - roomBounds.minZ);
  const ceilY = Math.max(2.5, roomBounds.maxY - 0.14);
  const softboxA = new THREE.RectAreaLight(0x9ab4da, 2.6, roomW * 0.68, roomL * 0.34);
  softboxA.position.set(0, ceilY, -roomL * 0.18);
  softboxA.lookAt(0, 0, -roomL * 0.18);
  ptScene.add(softboxA);

  const softboxB = new THREE.RectAreaLight(0xc8d5e8, 2.2, roomW * 0.62, roomL * 0.30);
  softboxB.position.set(0, ceilY, roomL * 0.22);
  softboxB.lookAt(0, 0, roomL * 0.22);
  ptScene.add(softboxB);

  // Gentle floor-upward architectural bounce card keeps truss undersides & ceiling deck readable
  const floorCard = new THREE.RectAreaLight(0x4b5c78, 0.72, roomW * 0.55, roomL * 0.50);
  floorCard.position.set(0, 0.06, 0);
  floorCard.lookAt(0, ceilY, 0);
  ptScene.add(floorCard);

  // Convert top active DMX stage fixtures into genuine PhysicalSpotLights
  // Offset +0.18m forward along beamDir so shadow rays clear the fixture's own lens bezel.
  const litSlots = activeSlots
    .filter((s) => s.intensity > 0.05 && s.fixture.spec.throwsLight)
    .slice()
    .sort((a, b) => b.intensity - a.intensity)
    .slice(0, 28);

  for (const s of litSlots) {
    const col = new THREE.Color(
      s.colorA[0] * (1 - s.splitMix) + s.colorB[0] * s.splitMix,
      s.colorA[1] * (1 - s.splitMix) + s.colorB[1] * s.splitMix,
      s.colorA[2] * (1 - s.splitMix) + s.colorB[2] * s.splitMix
    );
    const angle = Math.max(0.06, Math.min(Math.PI * 0.46, s.outerAngleRad * 1.18));
    const penumbra = Math.max(0.18, Math.min(0.95, 0.26 + s.edgeSoftness * 0.65));
    // Calibrated physical radiometric flux (path tracer applies 1/(4*pi*d^2))
    const flux = Math.min(900, s.intensity * 92.0);
    const spot = new PhysicalSpotLight(col, flux, Math.max(12, s.rangeM), angle, penumbra, 2);
    spot.radius = Math.max(0.04, Math.min(0.16, s.lensRadiusM * 1.1));
    spot.position
      .copy(s.fixture.worldPos)
      .addScaledVector(s.fixture.worldDir, 0.18);
    spot.target.position
      .copy(spot.position)
      .addScaledVector(s.fixture.worldDir, 6.0);
    ptScene.add(spot);
    ptScene.add(spot.target);
  }

  ptScene.updateMatrixWorld(true);
  return { scene: ptScene, disposableMaterials, disposableGeometries, disposableTextures };
}

/**
 * On-demand offline progressive GPU path-tracer for client-pitch stills and
 * turntable/flythrough clips. Strictly never runs inside the live show loop;
 * allocates GPU state only while rendering and disposes everything immediately
 * on completion or cancel.
 */
export class OfflinePathTracer {
  private running = false;
  private cancelRequested = false;
  private currentJobId: string | null = null;
  private lastProgress: RenderProgressMessage | null = null;

  public isRunning(): boolean {
    return this.running;
  }

  public getState(): {
    running: boolean;
    jobId: string | null;
    lastProgress: RenderProgressMessage | null;
  } {
    return {
      running: this.running,
      jobId: this.currentJobId,
      lastProgress: this.lastProgress,
    };
  }

  public cancel(jobId?: string): void {
    if (!this.running) return;
    if (jobId && this.currentJobId && jobId !== this.currentJobId) return;
    this.cancelRequested = true;
  }

  public async runJob(
    rawSpec: RenderStartOptions & { jobId?: string } | undefined,
    ctx: OfflineRenderContext
  ): Promise<OfflineRenderResult> {
    if (this.running) {
      return {
        jobId: this.currentJobId ?? 'busy',
        kind: 'still',
        status: 'error',
        engine: 'pathtracer',
        samplesRendered: 0,
        framesRendered: 0,
        elapsedMs: 0,
        message: 'A render job is already in progress',
      };
    }

    const spec = normalizeRenderJobSpec(rawSpec);
    this.running = true;
    this.cancelRequested = false;
    this.currentJobId = spec.jobId;
    const startMs = performance.now();

    const isClip = spec.kind !== 'still';
    const totalFrames = isClip
      ? Math.max(4, Math.round(spec.durationSec * spec.fps))
      : 1;

    const emitProgress = (
      status: RenderProgressMessage['status'],
      frame: number,
      sample: number,
      message?: string
    ) => {
      const progress =
        status === 'completed'
          ? 1
          : status === 'starting'
            ? 0
            : computeRenderProgress(frame - 1, totalFrames, sample, spec.samples);
      const msg: RenderProgressMessage = {
        type: 'render.progress',
        jobId: spec.jobId,
        kind: spec.kind,
        status,
        progress: Number(progress.toFixed(4)),
        sample,
        totalSamples: spec.samples,
        frame,
        totalFrames,
        ...(message ? { message } : {}),
      };
      this.lastProgress = msg;
      ctx.onProgress(msg);
    };

    emitProgress('starting', 1, 0, 'Building path-tracing acceleration structure...');
    await nextFrame();

    const { renderer, previewCanvas } = ctx;
    const prevSize = new THREE.Vector2();
    renderer.getSize(prevSize);
    const prevDpr = renderer.getPixelRatio();
    const prevToneMapping = renderer.toneMapping;
    const prevToneExposure = renderer.toneMappingExposure;
    const prevAutoClear = renderer.autoClear;

    previewCanvas.width = spec.width;
    previewCanvas.height = spec.height;
    const previewCtx = previewCanvas.getContext('2d');

    let snapshot: SnapshotBundle | null = null;
    let pt: WebGLPathTracer | null = null;
    let depthTarget: THREE.WebGLRenderTarget | null = null;
    let volTarget: THREE.WebGLRenderTarget | null = null;
    let compGeo: THREE.PlaneGeometry | null = null;
    let compMat: THREE.ShaderMaterial | null = null;
    let dummyTex: THREE.DataTexture | null = null;

    let engine: 'pathtracer' | 'montecarlo-fallback' = 'pathtracer';
    let samplesRendered = 0;
    let framesRendered = 0;
    const cancelled = (): OfflineRenderResult => {
      emitProgress('cancelled', Math.max(1, framesRendered), 0, 'Render cancelled');
      return {
        jobId: spec.jobId,
        kind: spec.kind,
        status: 'cancelled',
        engine,
        samplesRendered,
        framesRendered,
        elapsedMs: Math.round(performance.now() - startMs),
      };
    };

    try {
      // Configure renderer drawing buffer to requested offline output resolution
      // (keep CSS styling intact via updateStyle = false)
      renderer.setPixelRatio(1);
      renderer.setSize(spec.width, spec.height, false);
      renderer.toneMapping = THREE.NoToneMapping;

      const basePos: Vec3 = [
        ctx.liveCamera.position.x,
        ctx.liveCamera.position.y,
        ctx.liveCamera.position.z,
      ];
      const baseTarget: Vec3 = [
        ctx.orbitTarget.x,
        ctx.orbitTarget.y,
        ctx.orbitTarget.z,
      ];

      const ptCamera = new PhysicalCamera(
        ctx.liveCamera.fov,
        spec.width / spec.height,
        ctx.liveCamera.near,
        ctx.liveCamera.far
      );
      ptCamera.position.set(basePos[0], basePos[1], basePos[2]);
      ptCamera.lookAt(baseTarget[0], baseTarget[1], baseTarget[2]);
      ptCamera.focusDistance = Math.max(
        1.8,
        ptCamera.position.distanceTo(ctx.orbitTarget)
      );
      ptCamera.fStop = 5.6;
      ptCamera.bokehSize = 0.018;
      ptCamera.updateProjectionMatrix();
      ptCamera.updateMatrixWorld(true);

      const texType = ctx.halfFloatSupported
        ? THREE.HalfFloatType
        : THREE.UnsignedByteType;

      const depthTex = new THREE.DepthTexture(spec.width, spec.height);
      depthTex.format = THREE.DepthFormat;
      depthTex.type = THREE.UnsignedIntType;
      depthTex.minFilter = THREE.NearestFilter;
      depthTex.magFilter = THREE.NearestFilter;

      depthTarget = new THREE.WebGLRenderTarget(spec.width, spec.height, {
        type: THREE.UnsignedByteType,
        format: THREE.RGBAFormat,
        depthBuffer: true,
        depthTexture: depthTex,
      });

      const vw = Math.max(2, Math.floor(spec.width * 0.5));
      const vh = Math.max(2, Math.floor(spec.height * 0.5));
      volTarget = new THREE.WebGLRenderTarget(vw, vh, {
        type: texType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        depthBuffer: false,
        stencilBuffer: false,
      });

      dummyTex = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, THREE.RGBAFormat);
      dummyTex.needsUpdate = true;

      compGeo = new THREE.PlaneGeometry(2, 2);
      compMat = new THREE.ShaderMaterial({
        vertexShader: COMPOSITE_VERT,
        fragmentShader: COMPOSITE_FRAG,
        uniforms: {
          uPathTraced: { value: dummyTex },
          uVolumetric: { value: volTarget.texture },
          uPathTexelSize: { value: new THREE.Vector2(1 / spec.width, 1 / spec.height) },
          uVolTexelSize: { value: new THREE.Vector2(1 / vw, 1 / vh) },
          uUseVolumetric: { value: 1.0 },
          uExposure: { value: ctx.exposure * 1.72 },
          uVolGain: { value: 0.96 },
          uIsLinearInput: { value: 1.0 },
          uDenoiseStrength: { value: 0.85 },
        },
        depthTest: false,
        depthWrite: false,
      });
      const compScene = new THREE.Scene();
      const compCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const compMesh = new THREE.Mesh(compGeo, compMat);
      compMesh.frustumCulled = false;
      compScene.add(compMesh);

      // Initialize GPU path tracer strictly on demand (with safe fallback on constrained GPUs)
      try {
        snapshot = buildPathTracingSnapshot(
          ctx.liveScene,
          ctx.activeSlots,
          ctx.excludeFromPathTrace,
          ctx.roomBounds
        );
        pt = new WebGLPathTracer(renderer);
        // Three.js 0.187 compileAsync(scene, camera) requires a camera arg, whereas
        // WebGLPathTracer's PathTracingRenderer calls compileAsync(mesh) without one.
        // Resolving compileMaterial immediately lets WebGL compile synchronously on first sample.
        const ptInternal = pt as unknown as {
          _pathTracer?: {
            compileMaterial?: () => Promise<void>;
            _compilePromise?: Promise<void> | null;
          };
        };
        if (ptInternal._pathTracer) {
          ptInternal._pathTracer.compileMaterial = () => Promise.resolve();
          ptInternal._pathTracer._compilePromise = null;
        }
        pt.tiles.set(1, 1);
        pt.bounces = 3;
        pt.transmissiveBounces = 2;
        pt.filterGlossyFactor = 0.45;
        pt.multipleImportanceSampling = true;
        pt.renderDelay = 0;
        pt.minSamples = 1;
        pt.fadeDuration = 0;
        pt.rasterizeScene = false;
        pt.renderToCanvas = false;
        pt.dynamicLowRes = false;
        pt.synchronizeRenderSize = true;
        pt.renderScale = 1.0;
        pt.textureSize.set(1024, 1024);
        pt.setScene(snapshot.scene, ptCamera);
        // Prime first onBeforeRender define check and wait a microtask for compileMaterial
        pt.renderSample();
        await nextFrame();
      } catch {
        engine = 'montecarlo-fallback';
        if (pt) {
          pt.dispose();
          pt = null;
        }
      }

      if (this.cancelRequested) {
        emitProgress('cancelled', 1, 0, 'Render cancelled');
        return {
          jobId: spec.jobId,
          kind: spec.kind,
          status: 'cancelled',
          engine,
          samplesRendered: 0,
          framesRendered: 0,
          elapsedMs: Math.round(performance.now() - startMs),
        };
      }

      const renderVolumetricOverlay = (cam: THREE.PerspectiveCamera) => {
        // Depth pre-pass of live opaque venue so volumetric beams occlude cleanly against people & stage
        const prevBeamsVis = ctx.beams.group.visible;
        ctx.beams.group.visible = false;
        renderer.setRenderTarget(depthTarget);
        renderer.setViewport(0, 0, spec.width, spec.height);
        renderer.clear(true, true, false);
        renderer.render(ctx.liveScene, cam);
        ctx.beams.group.visible = prevBeamsVis;

        ctx.beams.renderUltraPass(renderer, cam, volTarget!, depthTarget!.depthTexture!);
      };

      const compositeAndBlit = () => {
        if (pt && compMat) {
          compMat.uniforms.uPathTraced.value = pt.target.texture;
          compMat.uniforms.uVolumetric.value = volTarget!.texture;
          compMat.uniforms.uUseVolumetric.value = 1.0;
          compMat.uniforms.uIsLinearInput.value = 1.0;
          renderer.setRenderTarget(null);
          renderer.setViewport(0, 0, spec.width, spec.height);
          renderer.clear(true, true, false);
          renderer.render(compScene, compCam);
        }
        if (previewCtx) {
          previewCtx.clearRect(0, 0, spec.width, spec.height);
          previewCtx.drawImage(renderer.domElement, 0, 0, spec.width, spec.height);
        }
      };

      // Optional MediaRecorder setup for Turntable / Flythrough clips
      let recorder: MediaRecorder | null = null;
      let clipStream: MediaStream | null = null;
      let clipVideoTrack: (MediaStreamTrack & { requestFrame?: () => void }) | null = null;
      const recordedChunks: Blob[] = [];
      let clipMime = '';
      if (isClip) {
        const preferred = pickPreferredRenderVideoMimeType(spec.format === 'webm' ? 'webm' : 'mp4');
        const fallback = pickPreferredRenderVideoMimeType(spec.format === 'webm' ? 'mp4' : 'webm');
        for (const candidate of new Set([preferred, fallback])) {
          if (!candidate || this.cancelRequested) break;
          if (await checkVideoEncoder(spec.width, spec.height, spec.fps, candidate)) {
            clipMime = candidate;
            break;
          }
        }
        if (this.cancelRequested) return cancelled();
        if (!clipMime) throw new Error('This device could not encode an MP4 or WebM render.');
        const capFn = (
          previewCanvas as HTMLCanvasElement & {
            captureStream?: (fps?: number) => MediaStream;
          }
        ).captureStream;
        if (typeof capFn === 'function' && clipMime) {
          clipStream = capFn.call(previewCanvas, spec.fps);
          clipVideoTrack =
            (clipStream.getVideoTracks()[0] as
              | (MediaStreamTrack & { requestFrame?: () => void })
              | undefined) ?? null;
          recorder = new MediaRecorder(clipStream, {
            mimeType: clipMime,
            videoBitsPerSecond: 10_000_000,
          });
          recorder.ondataavailable = (ev) => {
            if (ev.data && ev.data.size > 0) recordedChunks.push(ev.data);
          };
          recorder.start();
        }
      }

      const prevTier = ctx.beams.getTier();
      ctx.beams.setTier('ultra');

      try {
        for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
          if (this.cancelRequested) break;

          // Update camera pose for Turntable or Flythrough clips
          if (isClip) {
            const tFrac = totalFrames > 1 ? frameIdx / totalFrames : 0;
            if (spec.kind === 'flythrough' && ctx.flythroughKeys.length >= 2) {
              const totalDur = ctx.flythroughKeys
                .slice(0, -1)
                .reduce((acc, k) => acc + Math.max(0.25, k.durationSec ?? 3.2), 0);
              const sample = evaluateFlythroughPath(
                ctx.flythroughKeys,
                tFrac * Math.max(0.5, totalDur),
                true
              );
              if (sample) {
                ptCamera.position.set(
                  sample.position[0],
                  sample.position[1],
                  sample.position[2]
                );
                ptCamera.fov = sample.fovDeg;
                ptCamera.lookAt(sample.target[0], sample.target[1], sample.target[2]);
                ptCamera.focusDistance = Math.max(
                  1.8,
                  ptCamera.position.distanceTo(
                    new THREE.Vector3(sample.target[0], sample.target[1], sample.target[2])
                  )
                );
                ptCamera.updateProjectionMatrix();
              }
            } else if (spec.kind === 'flythrough') {
              const orb = evaluatePresentationOrbit(
                ctx.roomBounds,
                tFrac * spec.durationSec * 3.0
              );
              ptCamera.position.set(orb.position[0], orb.position[1], orb.position[2]);
              ptCamera.lookAt(orb.target[0], orb.target[1], orb.target[2]);
              ptCamera.focusDistance = Math.max(
                1.8,
                ptCamera.position.distanceTo(
                  new THREE.Vector3(orb.target[0], orb.target[1], orb.target[2])
                )
              );
            } else {
              const tt = evaluateTurntablePose(
                baseTarget,
                basePos,
                tFrac,
                ctx.roomBounds
              );
              ptCamera.position.set(tt.position[0], tt.position[1], tt.position[2]);
              ptCamera.lookAt(tt.target[0], tt.target[1], tt.target[2]);
              ptCamera.focusDistance = Math.max(
                1.8,
                ptCamera.position.distanceTo(
                  new THREE.Vector3(tt.target[0], tt.target[1], tt.target[2])
                )
              );
            }
            ptCamera.updateMatrixWorld(true);
            if (pt) {
              pt.updateCamera();
            }
          }

          renderVolumetricOverlay(ptCamera);

          if (pt) {
            const previewStride = isClip ? spec.samples : Math.max(2, Math.floor(spec.samples / 12));
            let lastShown = 0;
            let guard = 0;
            const maxIters = spec.samples * 4 + 24;
            while (pt.samples < spec.samples && !this.cancelRequested && guard++ < maxIters) {
              pt.renderSample();
              const cur = Math.floor(pt.samples);
              if (cur > lastShown) {
                samplesRendered += cur - lastShown;
                lastShown = cur;
                if (cur === 1 || cur >= spec.samples || cur % previewStride === 0) {
                  compositeAndBlit();
                  emitProgress(
                    'running',
                    frameIdx + 1,
                    cur,
                    isClip
                      ? `Path tracing frame ${frameIdx + 1}/${totalFrames} (${cur}/${spec.samples} spp)`
                      : `Path tracing sample ${cur}/${spec.samples}`
                  );
                  await nextFrame();
                }
              } else {
                await nextFrame();
              }
            }
          } else {
            // Constrained-GPU fallback: high-res raster + Ultra volumetric pass
            ctx.renderFallbackRaster(ptCamera);
            if (previewCtx) {
              previewCtx.clearRect(0, 0, spec.width, spec.height);
              previewCtx.drawImage(renderer.domElement, 0, 0, spec.width, spec.height);
            }
            samplesRendered += spec.samples;
            emitProgress(
              'running',
              frameIdx + 1,
              spec.samples,
              `Rendering frame ${frameIdx + 1}/${totalFrames}`
            );
            await nextFrame();
          }

          if (!this.cancelRequested) {
            framesRendered = frameIdx + 1;
            if (isClip && recorder) {
              clipVideoTrack?.requestFrame?.();
              await new Promise((r) =>
                window.setTimeout(r, Math.max(24, Math.round(1000 / spec.fps)))
              );
            }
          }
        }
      } finally {
        ctx.beams.setTier(prevTier);
      }

      if (!this.cancelRequested) {
        emitProgress('encoding', totalFrames, spec.samples, 'Encoding output');
        await nextFrame();
      }
      if (this.cancelRequested) {
        if (recorder && recorder.state !== 'inactive') {
          try {
            recorder.stop();
          } catch {}
        }
        if (clipStream) {
          for (const t of clipStream.getTracks()) t.stop();
        }
        return cancelled();
      }

      // Encode and emit chunked media.export (with jobId for C16 engine save path)
      let media: RecordedMediaSummary | undefined;
      if (!isClip) {
        const dataUrl = previewCanvas.toDataURL('image/png');
        const comma = dataUrl.indexOf(',');
        const dataBase64 = comma >= 0 ? dataUrl.slice(comma + 1) : '';
        const byteLength = Math.floor((dataBase64.length * 3) / 4);
        const filename = `sx-render-${formatTimestamp()}.png`;
        const exportId = makeExportId('render');
        const chunks = splitBase64IntoExportChunks(
          exportId,
          'snapshot',
          'image/png',
          filename,
          byteLength,
          dataBase64,
          undefined,
          spec.jobId
        );
        for (const ch of chunks) ctx.onExportChunk(ch);
        if (ctx.browserDownload) triggerBrowserDownload(base64ToBlob(dataBase64, 'image/png'), filename);
        media = {
          exportId,
          jobId: spec.jobId,
          kind: 'snapshot',
          mimeType: 'image/png',
          filename,
          byteLength,
          chunkCount: chunks.length,
          dataBase64,
        };
      } else if (recorder) {
        const blob = await new Promise<Blob>((resolve) => {
          recorder!.onstop = () => {
            resolve(new Blob(recordedChunks, { type: clipMime || 'video/webm' }));
          };
          if (recorder!.state === 'recording') {
            try {
              recorder!.requestData();
            } catch {}
            recorder!.stop();
          } else {
            resolve(new Blob(recordedChunks, { type: clipMime || 'video/webm' }));
          }
        });
        if (clipStream) {
          for (const t of clipStream.getTracks()) t.stop();
        }
        if (this.cancelRequested) return cancelled();
        if (blob.size === 0) throw new Error('The video encoder produced an empty file.');
        const actualMime = clipMime || blob.type || 'video/webm';
        const ext = extensionForMime(actualMime);
        const filename = `sx-render-${spec.kind}-${formatTimestamp()}.${ext}`;
        const exportId = makeExportId('render');
        const dataBase64 = await blobToBase64(blob);
        if (this.cancelRequested) return cancelled();
        const chunks = splitBase64IntoExportChunks(
          exportId,
          'video',
          actualMime,
          filename,
          blob.size,
          dataBase64,
          undefined,
          spec.jobId
        );
        for (const ch of chunks) ctx.onExportChunk(ch);
        if (ctx.browserDownload) triggerBrowserDownload(blob, filename);
        media = {
          exportId,
          jobId: spec.jobId,
          kind: 'video',
          mimeType: actualMime,
          filename,
          byteLength: blob.size,
          chunkCount: chunks.length,
          dataBase64,
        };
      }

      emitProgress('completed', totalFrames, spec.samples, 'Render complete');
      return {
        jobId: spec.jobId,
        kind: spec.kind,
        status: 'completed',
        engine,
        samplesRendered,
        framesRendered,
        elapsedMs: Math.round(performance.now() - startMs),
        media,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      emitProgress('error', Math.max(1, framesRendered), 0, msg);
      return {
        jobId: spec.jobId,
        kind: spec.kind,
        status: 'error',
        engine,
        samplesRendered,
        framesRendered,
        elapsedMs: Math.round(performance.now() - startMs),
        message: msg,
      };
    } finally {
      // Dispose EVERY offline path-tracer GPU resource immediately so live loop stays lean
      if (pt) {
        try {
          const internal = pt as unknown as {
            _lowResPathTracer?: { dispose?: () => void };
            _colorBackground?: { dispose?: () => void };
          };
          internal._lowResPathTracer?.dispose?.();
          internal._colorBackground?.dispose?.();
          pt.dispose();
        } catch {}
      }
      if (snapshot) {
        for (const m of snapshot.disposableMaterials) m.dispose();
        for (const g of snapshot.disposableGeometries) g.dispose();
        for (const t of snapshot.disposableTextures) t.dispose();
      }
      depthTarget?.depthTexture?.dispose();
      depthTarget?.dispose();
      volTarget?.dispose();
      compGeo?.dispose();
      compMat?.dispose();
      dummyTex?.dispose();

      // Restore live WebGLRenderer state cleanly
      renderer.setRenderTarget(null);
      renderer.setPixelRatio(prevDpr);
      renderer.setSize(prevSize.x, prevSize.y, false);
      renderer.toneMapping = prevToneMapping;
      renderer.toneMappingExposure = prevToneExposure;
      renderer.autoClear = prevAutoClear;

      this.running = false;
      this.cancelRequested = false;
      this.currentJobId = null;
    }
  }
}
