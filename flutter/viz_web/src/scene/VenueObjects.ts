import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import type { ActiveBeamSlot } from '../lighting/StageLightSystem';
import {
  CROWD_DENSITY_VALUES,
  isVisibleInPackageTier,
  type CrowdDensityPreset,
  type PackageTierSpec,
  type QualityTier,
  type Vec3,
  type VenueObjectSpec,
} from '../protocol';
import { buildStylizedPersonGeometry } from './PeopleProps';
import type { RoomBounds } from './VenueScene';

/**
 * Built-in CC0-1.0 GLB library bundled under ./assets/models/ (all models CC0-1.0
 * Public Domain from Innerscene 3D Parts Library, zero Draco/KTX2 WASM required).
 */
export const BUILTIN_CC0_GLB_FILES: Record<string, string> = {
  dj_booth: './assets/models/dj_booth.glb',
  banquet_table_round: './assets/models/banquet_table_round.glb',
  table_round: './assets/models/banquet_table_round.glb',
  cocktail_table: './assets/models/cocktail_table.glb',
  chiavari_chair: './assets/models/chiavari_chair.glb',
  chair: './assets/models/chiavari_chair.glb',
  pa_column_array: './assets/models/pa_column_array.glb',
  pa_sub_stack: './assets/models/pa_sub_stack.glb',
  stage_monitor: './assets/models/stage_monitor.glb',
  mic_stand: './assets/models/mic_stand.glb',
  floral_centerpiece: './assets/models/floral_centerpiece.glb',
  chandelier_8arm: './assets/models/chandelier_8arm.glb',
  ceremony_arch: './assets/models/ceremony_arch.glb',
  person: './assets/models/person_standing_man.glb',
  person_standing_man: './assets/models/person_standing_man.glb',
  person_standing_woman: './assets/models/person_standing_woman.glb',
  person_guest_seated: './assets/models/person_guest_seated.glb',
};

const BUILTIN_PROCEDURAL_IDS = new Set([
  'table_long',
  'table_rect',
  'led_wall',
  'pillar',
  'mirror_ball',
  'stage',
]);

const SAFE_UPLOAD_FILE_RE = /^[A-Za-z0-9._-]{1,128}\.(glb|gltf|obj)$/i;

export type ResolvedModelRef =
  | { kind: 'builtin'; builtinId: string; glbUrl: string | null }
  | { kind: 'external'; format: 'gltf' | 'obj'; url: string };

/**
 * Resolves a venue object `modelRef` (or `model`) string into either a built-in
 * library ID or a strictly validated same-origin URL for GLTF/GLB/OBJ loading.
 * Rejects path traversal (`..`), protocol-relative (`//`), and external hosts.
 */
export function resolveVenueObjectRef(rawRef: string): ResolvedModelRef | null {
  const trimmed = (rawRef || '').trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) {
    return null;
  }
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    // Allow explicit canonical prefixes builtin: and file: only
    if (trimmed.startsWith('builtin:')) {
      const bare = trimmed.slice('builtin:'.length).trim().toLowerCase();
      if (bare in BUILTIN_CC0_GLB_FILES) {
        return { kind: 'builtin', builtinId: bare, glbUrl: BUILTIN_CC0_GLB_FILES[bare] };
      }
      if (BUILTIN_PROCEDURAL_IDS.has(bare)) {
        return { kind: 'builtin', builtinId: bare, glbUrl: null };
      }
      return null;
    }
    if (trimmed.startsWith('file:')) {
      const fname = trimmed.slice('file:'.length).trim();
      if (!SAFE_UPLOAD_FILE_RE.test(fname)) return null;
      const ext = fname.toLowerCase().endsWith('.obj') ? 'obj' : 'gltf';
      return { kind: 'external', format: ext, url: `/api/viz/models/${fname}` };
    }
    return null;
  }

  // Canonical Codex upload ref: upload/<generated-id>.<glb|gltf|obj> -> /viz/models/<generated-id>.<ext>
  if (trimmed.startsWith('upload/')) {
    const fname = trimmed.slice('upload/'.length);
    if (!SAFE_UPLOAD_FILE_RE.test(fname)) return null;
    const ext = fname.toLowerCase().endsWith('.obj') ? 'obj' : 'gltf';
    return { kind: 'external', format: ext, url: `/viz/models/${fname}` };
  }

  // Direct same-origin relative path (/viz/models/... or /api/viz/models/...)
  if (trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) return null;
    if (trimmed.startsWith('/viz/models/')) {
      const fname = trimmed.slice('/viz/models/'.length);
      if (!SAFE_UPLOAD_FILE_RE.test(fname)) return null;
      const ext = fname.toLowerCase().endsWith('.obj') ? 'obj' : 'gltf';
      return { kind: 'external', format: ext, url: trimmed };
    }
    if (trimmed.startsWith('/api/viz/models/')) {
      const fname = trimmed.slice('/api/viz/models/'.length);
      if (!SAFE_UPLOAD_FILE_RE.test(fname)) return null;
      const ext = fname.toLowerCase().endsWith('.obj') ? 'obj' : 'gltf';
      return { kind: 'external', format: ext, url: trimmed };
    }
    return null;
  }

  // Bare built-in ID (canonical agreed form)
  const lower = trimmed.toLowerCase();
  if (lower in BUILTIN_CC0_GLB_FILES) {
    return { kind: 'builtin', builtinId: lower, glbUrl: BUILTIN_CC0_GLB_FILES[lower] };
  }
  if (BUILTIN_PROCEDURAL_IDS.has(lower)) {
    return { kind: 'builtin', builtinId: lower, glbUrl: null };
  }
  return null;
}

export function parseObjectTint(
  color?: string | Vec3 | null
): THREE.Color | null {
  if (!color) return null;
  if (typeof color === 'string') {
    const c = color.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(c)) {
      return new THREE.Color(c);
    }
    return null;
  }
  if (
    Array.isArray(color) &&
    color.length === 3 &&
    Number.isFinite(color[0]) &&
    Number.isFinite(color[1]) &&
    Number.isFinite(color[2])
  ) {
    return new THREE.Color(
      THREE.MathUtils.clamp(color[0], 0, 1),
      THREE.MathUtils.clamp(color[1], 0, 1),
      THREE.MathUtils.clamp(color[2], 0, 1)
    );
  }
  return null;
}

export function computeCrowdCount(
  density: CrowdDensityPreset | number,
  tier: QualityTier
): number {
  const norm =
    typeof density === 'number'
      ? THREE.MathUtils.clamp(density, 0, 1)
      : CROWD_DENSITY_VALUES[density] ?? 0;
  if (norm <= 0.02) return 0;
  // Phone Lite caps instanced crowd <= 12 to hold locked 30 fps
  const maxPeople = tier === 'lite' ? 12 : tier === 'balanced' ? 26 : 40;
  return Math.max(2, Math.round(norm * maxPeople));
}

export interface MirrorBallHitSummary {
  totalEnergy: number;
  colors: Array<{ color: [number, number, number]; weight: number }>;
}

/**
 * Evaluates which active stage beams strike a mirror ball sphere in world space.
 */
export function computeMirrorBallBeamHits(
  ballPos: THREE.Vector3,
  ballRadius: number,
  slots: readonly ActiveBeamSlot[]
): MirrorBallHitSummary {
  const colors: Array<{ color: [number, number, number]; weight: number }> = [];
  let totalEnergy = 0;

  for (const slot of slots) {
    if (slot.intensity <= 0.05) continue;
    const fx = slot.fixture;
    const dx = ballPos.x - fx.worldPos.x;
    const dy = ballPos.y - fx.worldPos.y;
    const dz = ballPos.z - fx.worldPos.z;
    const along = dx * fx.worldDir.x + dy * fx.worldDir.y + dz * fx.worldDir.z;
    if (along <= 0.1 || along > slot.rangeM) continue;

    const distSq = dx * dx + dy * dy + dz * dz;
    const perpSq = Math.max(0, distSq - along * along);
    const beamRadiusAtBall =
      slot.lensRadiusM + Math.tan(Math.min(1.2, slot.outerAngleRad)) * along;
    const hitLimit = beamRadiusAtBall + ballRadius * 1.15;
    if (perpSq > hitLimit * hitLimit) continue;

    const perp = Math.sqrt(perpSq);
    const radialFactor = THREE.MathUtils.clamp(
      1 - perp / Math.max(hitLimit, 0.05),
      0.15,
      1
    );
    const distAtten = 1 / (1 + 0.04 * distSq);
    const weight = Math.min(2.5, slot.intensity * 0.14 * radialFactor * distAtten);
    if (weight <= 0.02) continue;

    totalEnergy += weight;
    colors.push({
      color: [
        Math.min(1, slot.colorA[0] * 1.15 + 0.12),
        Math.min(1, slot.colorA[1] * 1.15 + 0.12),
        Math.min(1, slot.colorA[2] * 1.15 + 0.12),
      ],
      weight,
    });
  }

  return { totalEnergy, colors };
}

interface MirrorBallInstance {
  objectId: string;
  sphereMesh: THREE.Mesh;
  worldCenter: THREE.Vector3;
  radius: number;
  spinAngle: number;
}

interface SparkleRay {
  dir: THREE.Vector3;
  size: number;
  phase: number;
}

function createMirrorTileTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 128;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#181e28';
  ctx.fillRect(0, 0, w, h);
  const cols = 32;
  const rows = 16;
  const cw = w / cols;
  const ch = h / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Subtle per-tile reflectivity variation so adjacent mirror squares catch different light
      const shade = 185 + ((r * 37 + c * 73) % 68);
      ctx.fillStyle = `rgb(${shade},${Math.min(255, shade + 6)},${Math.min(255, shade + 14)})`;
      ctx.fillRect(c * cw + 0.8, r * ch + 0.8, cw - 1.6, ch - 1.6);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createSparkleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.28, 'rgba(255,255,255,0.92)');
  grad.addColorStop(0.62, 'rgba(220,238,255,0.28)');
  grad.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Ray-box exit intersection from an interior point inside [bmin, bmax].
 * Returns hit point + inward surface normal so mirror ball pinspots stick flush
 * onto walls, floor, and ceiling.
 */
function intersectRoomInterior(
  origin: THREE.Vector3,
  dir: THREE.Vector3,
  bounds: RoomBounds,
  outPos: THREE.Vector3,
  outNormal: THREE.Vector3
): boolean {
  let bestT = Infinity;
  let nx = 0;
  let ny = 1;
  let nz = 0;

  if (Math.abs(dir.x) > 1e-5) {
    const t = ((dir.x > 0 ? bounds.maxX : bounds.minX) - origin.x) / dir.x;
    if (t > 0.1 && t < bestT) {
      bestT = t;
      nx = dir.x > 0 ? -1 : 1;
      ny = 0;
      nz = 0;
    }
  }
  if (Math.abs(dir.y) > 1e-5) {
    const t = ((dir.y > 0 ? bounds.maxY : bounds.minY) - origin.y) / dir.y;
    if (t > 0.1 && t < bestT) {
      bestT = t;
      nx = 0;
      ny = dir.y > 0 ? -1 : 1;
      nz = 0;
    }
  }
  if (Math.abs(dir.z) > 1e-5) {
    const t = ((dir.z > 0 ? bounds.maxZ : bounds.minZ) - origin.z) / dir.z;
    if (t > 0.1 && t < bestT) {
      bestT = t;
      nx = 0;
      ny = 0;
      nz = dir.z > 0 ? -1 : 1;
    }
  }

  if (!Number.isFinite(bestT)) return false;
  outNormal.set(nx, ny, nz);
  outPos.copy(origin).addScaledVector(dir, bestT).addScaledVector(outNormal, 0.025);
  return true;
}

const MAX_SPARKLES = 128;

export interface VenueObjectsCallbacks {
  onPatchMaterials: (mats: THREE.MeshStandardMaterial[]) => void;
  onContentChanged: () => void;
}

/**
 * Manages G5 venue objects (user glTF/GLB/OBJ imports + CC0-1.0 / procedural
 * library: DJ booth, round/long tables, LED wall, pillars, mirror ball with
 * live beam reflections, stage, audio/decor) and instanced crowd density.
 */
export class VenueObjectsManager {
  public readonly group = new THREE.Group();
  public readonly effectsGroup = new THREE.Group();

  private readonly callbacks: VenueObjectsCallbacks;
  private readonly gltfLoader = new GLTFLoader();
  private readonly objLoader = new OBJLoader();
  private readonly templateCache = new Map<string, Promise<THREE.Group | null>>();
  private readonly disposables: Array<{ dispose(): void }> = [];

  private readonly objectsGroup = new THREE.Group();
  private readonly crowdGroup = new THREE.Group();
  private readonly mirrorBalls: MirrorBallInstance[] = [];

  private readonly sparkleMesh: THREE.InstancedMesh;
  private readonly sparkleRays: SparkleRay[] = [];
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpNorm = new THREE.Vector3();
  private readonly tmpQuat = new THREE.Quaternion();
  private readonly tmpScale = new THREE.Vector3();
  private readonly tmpMat = new THREE.Matrix4();
  private readonly tmpCol = new THREE.Color();
  private readonly zAxis = new THREE.Vector3(0, 0, 1);

  private currentObjects: VenueObjectSpec[] = [];
  private activeTierId: string | null = null;
  private packageTiers: PackageTierSpec[] = [];
  private crowdDensity: CrowdDensityPreset | number = 'off';
  private tier: QualityTier = 'balanced';
  private roomBounds: RoomBounds = {
    minX: -9,
    maxX: 9,
    minY: 0,
    maxY: 4.5,
    minZ: -12,
    maxZ: 12,
  };
  private loadGeneration = 0;
  private pendingLoads = 0;
  private loadedExternalCount = 0;

  // Shared CC0 crowd geometries (resolved lazily once, fallback to stylized procedural)
  private crowdManGeo: THREE.BufferGeometry | null = null;
  private crowdWomanGeo: THREE.BufferGeometry | null = null;
  private crowdLoadStarted = false;

  constructor(callbacks: VenueObjectsCallbacks) {
    this.callbacks = callbacks;
    this.group.name = 'VenueObjectsRoot';
    this.objectsGroup.name = 'VenuePlacedObjects';
    this.crowdGroup.name = 'VenueInstancedCrowd';
    this.effectsGroup.name = 'VenueObjectEffects';
    this.group.add(this.objectsGroup, this.crowdGroup);

    // Precompute 128 golden-spiral mirror ball facet reflection directions
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < MAX_SPARKLES; i++) {
      const y = 1 - (i / (MAX_SPARKLES - 1)) * 1.85 - 0.05; // mostly outward/down/wall
      const r = Math.sqrt(Math.max(0.01, 1 - y * y));
      const theta = goldenAngle * i;
      const dir = new THREE.Vector3(
        Math.cos(theta) * r,
        y,
        Math.sin(theta) * r
      ).normalize();
      this.sparkleRays.push({
        dir,
        size: 0.14 + (i % 5) * 0.035,
        phase: (i * 0.6180339) % 1,
      });
    }

    const sparkleGeo = new THREE.PlaneGeometry(1, 1);
    const sparkleTex = createSparkleTexture();
    const sparkleMat = new THREE.MeshBasicMaterial({
      map: sparkleTex,
      color: 0xffffff,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.sparkleMesh = new THREE.InstancedMesh(
      sparkleGeo,
      sparkleMat,
      MAX_SPARKLES
    );
    this.sparkleMesh.count = 0;
    this.sparkleMesh.visible = false;
    this.sparkleMesh.frustumCulled = false;
    this.sparkleMesh.renderOrder = 22;
    this.effectsGroup.add(this.sparkleMesh);
  }

  public getCrowdDensity(): CrowdDensityPreset | number {
    return this.crowdDensity;
  }

  public getObjectCount(): number {
    return this.currentObjects.filter((o) => o.visible).length;
  }

  public setPackageTierVisibility(
    activeTierId: string | null,
    tiers: ReadonlyArray<PackageTierSpec>
  ): void {
    this.activeTierId = activeTierId;
    this.packageTiers = [...tiers];
    for (const child of this.objectsGroup.children) {
      const id = child.userData?.venueObjectId;
      if (typeof id !== 'string') continue;
      const spec = this.currentObjects.find((o) => o.id === id);
      if (!spec) continue;
      child.visible =
        spec.visible &&
        isVisibleInPackageTier(spec.tier, this.activeTierId, this.packageTiers);
    }
    this.callbacks.onContentChanged();
  }

  public getCrowdInstanceCount(): number {
    let total = 0;
    this.crowdGroup.traverse((obj) => {
      if (obj instanceof THREE.InstancedMesh) {
        total += obj.count;
      }
    });
    return total;
  }

  public getMirrorBallCount(): number {
    return this.mirrorBalls.length;
  }

  public getActiveSparkleCount(): number {
    return this.sparkleMesh.visible ? this.sparkleMesh.count : 0;
  }

  public getAimableObjects(): THREE.Object3D[] {
    return [this.objectsGroup, this.crowdGroup];
  }

  public getPickableObjects(): THREE.Object3D[] {
    return [this.objectsGroup];
  }

  public getObjectTarget(
    objectId: string
  ): { group: THREE.Object3D; spec: VenueObjectSpec } | null {
    const spec = this.currentObjects.find((o) => o.id === objectId && o.visible);
    if (!spec) return null;
    const group =
      this.objectsGroup.children.find(
        (c) => c.userData?.venueObjectId === objectId
      ) ?? null;
    if (!group) return null;
    return { group, spec };
  }

  public updateObjectPose(
    objectId: string,
    position: Vec3,
    rotation: [number, number, number, number]
  ): void {
    const spec = this.currentObjects.find((o) => o.id === objectId);
    if (spec) {
      spec.position = [...position] as Vec3;
      spec.rotation = [...rotation] as [number, number, number, number];
    }
    this.callbacks.onContentChanged();
  }

  public getPendingLoads(): number {
    return this.pendingLoads;
  }

  public getLoadedExternalCount(): number {
    return this.loadedExternalCount;
  }

  public setTier(tier: QualityTier, roomBounds: RoomBounds): void {
    const changed = this.tier !== tier;
    this.tier = tier;
    this.roomBounds = { ...roomBounds };
    if (changed) {
      this.rebuildCrowd();
      if (this.currentObjects.length > 0) {
        this.loadObjects(this.currentObjects, tier, roomBounds);
      }
    }
  }

  public setCrowdDensity(
    density: CrowdDensityPreset | number,
    tier: QualityTier,
    roomBounds: RoomBounds
  ): void {
    this.crowdDensity = density;
    this.tier = tier;
    this.roomBounds = { ...roomBounds };
    this.rebuildCrowd();
    this.callbacks.onContentChanged();
  }

  public loadObjects(
    objects: VenueObjectSpec[],
    tier: QualityTier,
    roomBounds: RoomBounds
  ): void {
    this.tier = tier;
    this.roomBounds = { ...roomBounds };
    this.currentObjects = objects.map((o) => ({
      ...o,
      position: [...o.position] as Vec3,
      rotation: [...o.rotation] as [number, number, number, number],
      scale: [...o.scale] as Vec3,
    }));

    this.loadGeneration++;
    const gen = this.loadGeneration;
    this.pendingLoads = 0;
    this.loadedExternalCount = 0;
    this.clearObjectsOnly();

    const newStageMats: THREE.MeshStandardMaterial[] = [];

    for (const spec of this.currentObjects) {
      if (!spec.visible) continue;
      const resolved = resolveVenueObjectRef(spec.modelRef);
      if (!resolved) continue;

      // Phone Lite guardrail: skip high-count small decorative chairs on Lite
      if (
        this.tier === 'lite' &&
        resolved.kind === 'builtin' &&
        (resolved.builtinId === 'chiavari_chair' || resolved.builtinId === 'chair')
      ) {
        continue;
      }

      const container = new THREE.Group();
      container.name = spec.name || spec.id;
      container.userData.venueObjectId = spec.id;
      container.userData.modelRef = spec.modelRef;
      container.position.set(spec.position[0], spec.position[1], spec.position[2]);
      container.quaternion.set(
        spec.rotation[0],
        spec.rotation[1],
        spec.rotation[2],
        spec.rotation[3]
      ).normalize();
      container.scale.set(spec.scale[0], spec.scale[1], spec.scale[2]);
      container.visible =
        spec.visible &&
        isVisibleInPackageTier(spec.tier, this.activeTierId, this.packageTiers);
      this.objectsGroup.add(container);

      const tint = parseObjectTint(spec.color);

      if (resolved.kind === 'builtin' && !resolved.glbUrl) {
        this.buildProceduralBuiltin(
          resolved.builtinId,
          spec,
          container,
          tint,
          newStageMats
        );
      } else {
        // Place clean immediate procedural placeholder while async GLB/OBJ loads
        const placeholder = this.buildFallbackPlaceholder(
          resolved.kind === 'builtin' ? resolved.builtinId : 'custom',
          tint,
          newStageMats
        );
        container.add(placeholder);

        const url =
          resolved.kind === 'builtin' ? resolved.glbUrl! : resolved.url;
        const format = resolved.kind === 'builtin' ? 'gltf' : resolved.format;
        const isPerson =
          resolved.kind === 'builtin' && resolved.builtinId.startsWith('person');

        this.pendingLoads++;
        void this.loadExternalTemplate(url, format).then((template) => {
          if (gen === this.loadGeneration) {
            this.pendingLoads = Math.max(0, this.pendingLoads - 1);
          }
          if (!template || gen !== this.loadGeneration) return;
          this.loadedExternalCount++;
          container.remove(placeholder);
          const clone = this.cloneAndPrepareModel(template, tint, isPerson);
          if (!spec.preserveModelOrigin) this.groundModelToFloor(clone);
          const patchMats: THREE.MeshStandardMaterial[] = [];
          clone.traverse((child) => {
            child.userData.venueObjectId = spec.id;
            if (child instanceof THREE.Mesh) {
              const mats = Array.isArray(child.material)
                ? child.material
                : [child.material];
              for (const m of mats) {
                if (m instanceof THREE.MeshStandardMaterial) {
                  patchMats.push(m);
                }
              }
            }
          });
          if (patchMats.length > 0) {
            this.callbacks.onPatchMaterials(patchMats);
          }
          container.add(clone);
          this.callbacks.onContentChanged();
        });
      }
    }

    if (newStageMats.length > 0) {
      this.callbacks.onPatchMaterials(newStageMats);
    }
    this.callbacks.onContentChanged();
  }

  public update(
    dt: number,
    activeSlots: readonly ActiveBeamSlot[],
    roomBounds: RoomBounds
  ): void {
    this.roomBounds = { ...roomBounds };
    if (this.mirrorBalls.length === 0) {
      this.sparkleMesh.visible = false;
      this.sparkleMesh.count = 0;
      return;
    }

    const maxDots = this.tier === 'lite' ? 48 : this.tier === 'balanced' ? 88 : MAX_SPARKLES;
    const perBall = Math.max(12, Math.floor(maxDots / this.mirrorBalls.length));
    let written = 0;

    for (const ball of this.mirrorBalls) {
      // Gentle classic ballroom mirror ball rotation (~5.5 RPM)
      ball.spinAngle = (ball.spinAngle + dt * 0.58) % (Math.PI * 2);
      ball.sphereMesh.rotation.y = ball.spinAngle;
      ball.sphereMesh.getWorldPosition(ball.worldCenter);

      const hits = computeMirrorBallBeamHits(
        ball.worldCenter,
        ball.radius,
        activeSlots
      );
      if (hits.totalEnergy <= 0.04 || hits.colors.length === 0) continue;

      const energyScale = THREE.MathUtils.clamp(
        0.55 + hits.totalEnergy * 0.65,
        0.4,
        1.55
      );
      const cosA = Math.cos(ball.spinAngle);
      const sinA = Math.sin(ball.spinAngle);

      for (let i = 0; i < perBall && written < MAX_SPARKLES; i++) {
        const ray = this.sparkleRays[i % this.sparkleRays.length];
        // Rotate facet ray around Y by mirror ball spin
        this.tmpDir.set(
          ray.dir.x * cosA - ray.dir.z * sinA,
          ray.dir.y,
          ray.dir.x * sinA + ray.dir.z * cosA
        );

        if (
          !intersectRoomInterior(
            ball.worldCenter,
            this.tmpDir,
            this.roomBounds,
            this.tmpPos,
            this.tmpNorm
          )
        ) {
          continue;
        }

        const cEntry = hits.colors[i % hits.colors.length];
        const twinkle =
          0.7 + 0.3 * Math.sin(ball.spinAngle * 6.0 + ray.phase * Math.PI * 2);
        const dotSize = ray.size * (0.85 + 0.25 * twinkle);

        this.tmpQuat.setFromUnitVectors(this.zAxis, this.tmpNorm);
        this.tmpScale.set(dotSize, dotSize, 1);
        this.tmpMat.compose(this.tmpPos, this.tmpQuat, this.tmpScale);
        this.sparkleMesh.setMatrixAt(written, this.tmpMat);

        this.tmpCol.setRGB(
          cEntry.color[0] * energyScale * twinkle,
          cEntry.color[1] * energyScale * twinkle,
          cEntry.color[2] * energyScale * twinkle,
          THREE.LinearSRGBColorSpace
        );
        this.sparkleMesh.setColorAt(written, this.tmpCol);
        written++;
      }
    }

    this.sparkleMesh.count = written;
    this.sparkleMesh.visible = written > 0;
    if (written > 0) {
      this.sparkleMesh.instanceMatrix.needsUpdate = true;
      if (this.sparkleMesh.instanceColor) {
        this.sparkleMesh.instanceColor.needsUpdate = true;
      }
    }
  }

  public dispose(): void {
    this.clearObjectsOnly();
    this.crowdGroup.clear();
    this.crowdManGeo?.dispose();
    this.crowdWomanGeo?.dispose();
    this.sparkleMesh.geometry.dispose();
    (this.sparkleMesh.material as THREE.Material).dispose();
  }

  private clearObjectsOnly(): void {
    this.objectsGroup.clear();
    this.mirrorBalls.length = 0;
    for (const d of this.disposables) {
      d.dispose();
    }
    this.disposables.length = 0;
    this.sparkleMesh.count = 0;
    this.sparkleMesh.visible = false;
  }

  private track<T extends { dispose(): void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private buildProceduralBuiltin(
    id: string,
    spec: VenueObjectSpec,
    container: THREE.Group,
    tint: THREE.Color | null,
    stageMats: THREE.MeshStandardMaterial[]
  ): void {
    if (id === 'mirror_ball') {
      const r = 0.28;
      // Square-faceted mirror ball sphere with procedural silver mirror-tile grout texture
      const ballGeo = this.track(new THREE.SphereGeometry(r, 28, 16));
      const tileTex = this.track(createMirrorTileTexture());
      const ballMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ?? new THREE.Color(0xf0f6ff),
          map: tileTex,
          roughness: 0.08,
          metalness: 0.96,
          flatShading: true,
        })
      );
      stageMats.push(ballMat);
      const sphereMesh = new THREE.Mesh(ballGeo, ballMat);
      sphereMesh.name = 'MirrorBallSphere';
      sphereMesh.userData.venueObjectId = spec.id;
      container.add(sphereMesh);

      // Overhead motor housing + steel drop cable up toward ceiling
      const cableH = Math.max(0.25, this.roomBounds.maxY - spec.position[1] - r);
      const cableGeo = this.track(
        new THREE.CylinderGeometry(0.012, 0.012, cableH, 8)
      );
      const motorGeo = this.track(
        new THREE.CylinderGeometry(0.07, 0.085, 0.14, 14)
      );
      const darkMat = this.track(
        new THREE.MeshStandardMaterial({
          color: 0x1e2430,
          roughness: 0.45,
          metalness: 0.75,
        })
      );
      stageMats.push(darkMat);
      const cable = new THREE.Mesh(cableGeo, darkMat);
      cable.position.y = r + cableH * 0.5;
      const motor = new THREE.Mesh(motorGeo, darkMat);
      motor.position.y = r + Math.min(cableH, 0.28);
      container.add(cable, motor);

      const avgScale = (spec.scale[0] + spec.scale[1] + spec.scale[2]) / 3;
      this.mirrorBalls.push({
        objectId: spec.id,
        sphereMesh,
        worldCenter: new THREE.Vector3(...spec.position),
        radius: r * avgScale,
        spinAngle: 0,
      });
      return;
    }

    if (id === 'pillar') {
      const h = Math.max(2.4, this.roomBounds.maxY);
      const colMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ?? new THREE.Color(0x4a5264),
          roughness: 0.62,
          metalness: 0.08,
        })
      );
      const trimMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ? tint.clone().multiplyScalar(0.8) : new THREE.Color(0x303746),
          roughness: 0.5,
          metalness: 0.18,
        })
      );
      stageMats.push(colMat, trimMat);

      const plinth = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.68, 0.34, 0.68)),
        trimMat
      );
      plinth.position.y = 0.17;
      const shaft = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.26, 0.28, h - 0.6, 16)),
        colMat
      );
      shaft.position.y = h * 0.5;
      const capital = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.7, 0.26, 0.7)),
        trimMat
      );
      capital.position.y = h - 0.13;
      container.add(plinth, shaft, capital);
      return;
    }

    if (id === 'table_long' || id === 'table_rect') {
      const w = 2.44;
      const h = 0.76;
      const d = 0.9;
      const skirtMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ?? new THREE.Color(0x3a4252),
          roughness: 0.84,
          metalness: 0.02,
        })
      );
      const topMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ? tint.clone().offsetHSL(0, 0, 0.06) : new THREE.Color(0x4c566b),
          roughness: 0.68,
          metalness: 0.04,
        })
      );
      stageMats.push(skirtMat, topMat);
      const body = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(w - 0.06, h - 0.05, d - 0.06)),
        skirtMat
      );
      body.position.y = (h - 0.05) * 0.5;
      const top = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(w, 0.06, d)),
        topMat
      );
      top.position.y = h - 0.03;
      container.add(body, top);
      return;
    }

    if (id === 'led_wall') {
      const w = 4.0;
      const h = 2.25;
      const d = 0.16;
      const frameMat = this.track(
        new THREE.MeshStandardMaterial({
          color: 0x181c24,
          roughness: 0.42,
          metalness: 0.78,
        })
      );
      const screenMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ?? new THREE.Color(0x162238),
          emissive: tint ? tint.clone().multiplyScalar(0.35) : new THREE.Color(0x142c54),
          emissiveIntensity: 0.9,
          roughness: 0.24,
          metalness: 0.15,
        })
      );
      stageMats.push(frameMat, screenMat);
      const cabinet = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(w, h, d)),
        frameMat
      );
      cabinet.position.y = h * 0.5;
      const face = new THREE.Mesh(
        this.track(new THREE.PlaneGeometry(w - 0.1, h - 0.1)),
        screenMat
      );
      // Face faces -Z toward dance floor by default
      face.position.set(0, h * 0.5, -(d * 0.5 + 0.005));
      face.rotation.y = Math.PI;
      container.add(cabinet, face);
      return;
    }

    if (id === 'stage') {
      const w = 6.0;
      const h = 0.45;
      const d = 3.0;
      const deckMat = this.track(
        new THREE.MeshStandardMaterial({
          color: tint ?? new THREE.Color(0x282e3b),
          roughness: 0.52,
          metalness: 0.14,
        })
      );
      const skirtMat = this.track(
        new THREE.MeshStandardMaterial({
          color: 0x161a22,
          roughness: 0.88,
          metalness: 0.02,
        })
      );
      const railMat = this.track(
        new THREE.MeshStandardMaterial({
          color: 0x9aa4b6,
          roughness: 0.34,
          metalness: 0.82,
        })
      );
      stageMats.push(deckMat, skirtMat, railMat);
      const skirt = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(w - 0.06, h - 0.04, d - 0.06)),
        skirtMat
      );
      skirt.position.y = (h - 0.04) * 0.5;
      const deck = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(w, 0.045, d)),
        deckMat
      );
      deck.position.y = h - 0.0225;
      const trim = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(w + 0.02, 0.032, 0.03)),
        railMat
      );
      trim.position.set(0, h - 0.016, -(d * 0.5 + 0.01));
      container.add(skirt, deck, trim);
    }
  }

  private buildFallbackPlaceholder(
    id: string,
    tint: THREE.Color | null,
    stageMats: THREE.MeshStandardMaterial[]
  ): THREE.Object3D {
    const mat = this.track(
      new THREE.MeshStandardMaterial({
        color: tint ?? new THREE.Color(0x3a4254),
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    stageMats.push(mat);

    if (id.startsWith('person')) {
      const geo = this.track(buildStylizedPersonGeometry('standing', 1.74));
      return new THREE.Mesh(geo, mat);
    }
    if (id === 'table_round' || id === 'banquet_table_round') {
      const geo = this.track(new THREE.CylinderGeometry(0.9, 0.9, 0.76, 20));
      const m = new THREE.Mesh(geo, mat);
      m.position.y = 0.38;
      return m;
    }
    if (id === 'cocktail_table') {
      const geo = this.track(new THREE.CylinderGeometry(0.4, 0.35, 1.1, 16));
      const m = new THREE.Mesh(geo, mat);
      m.position.y = 0.55;
      return m;
    }
    const geo = this.track(new THREE.BoxGeometry(1.2, 1.0, 0.8));
    const m = new THREE.Mesh(geo, mat);
    m.position.y = 0.5;
    return m;
  }

  private loadExternalTemplate(
    url: string,
    format: 'gltf' | 'obj'
  ): Promise<THREE.Group | null> {
    const existing = this.templateCache.get(url);
    if (existing) return existing;

    const p = new Promise<THREE.Group | null>((resolve) => {
      if (format === 'obj') {
        this.objLoader.load(
          url,
          (obj) => {
            obj.traverse((child) => {
              if (child instanceof THREE.Mesh) {
                if (!child.geometry.getAttribute('normal')) {
                  child.geometry.computeVertexNormals();
                }
                child.material = new THREE.MeshStandardMaterial({
                  color: 0x9aa4b8,
                  roughness: 0.62,
                  metalness: 0.14,
                });
              }
            });
            resolve(obj);
          },
          undefined,
          () => resolve(null)
        );
      } else {
        this.gltfLoader.load(
          url,
          (gltf) => {
            const root = gltf.scene || new THREE.Group();
            // Compact glTF meshes may rely on flat shading without a NORMAL
            // accessor. The stage lighting shader also needs vertex normals.
            root.traverse((child) => {
              if (child instanceof THREE.Mesh && !child.geometry.getAttribute('normal')) {
                child.geometry.computeVertexNormals();
              }
            });
            resolve(root);
          },
          undefined,
          () => resolve(null)
        );
      }
    });

    this.templateCache.set(url, p);
    return p;
  }

  private groundModelToFloor(root: THREE.Object3D): void {
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root);
    if (!box.isEmpty() && Number.isFinite(box.min.y)) {
      root.position.y -= box.min.y;
    }
  }

  private cloneAndPrepareModel(
    template: THREE.Group,
    tint: THREE.Color | null,
    isPerson: boolean
  ): THREE.Group {
    const clone = template.clone(true);
    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const srcMat = Array.isArray(child.material)
          ? child.material[0]
          : child.material;
        const std =
          srcMat instanceof THREE.MeshStandardMaterial
            ? srcMat.clone()
            : new THREE.MeshStandardMaterial({
                color: 0x8e99ad,
                roughness: 0.65,
                metalness: 0.1,
              });
        if (isPerson) {
          // Neutral dark matte architectural silhouette so stage beams & rim lights read naturally
          std.color.copy(tint ?? new THREE.Color(0x2f3646));
          std.roughness = 0.82;
          std.metalness = 0.06;
        } else if (tint) {
          std.color.copy(tint);
        }
        std.userData = { ...std.userData, sxStagePatched: false };
        child.material = std;
      }
    });
    return clone;
  }

  private ensureCrowdGeometriesLoaded(): void {
    if (this.crowdLoadStarted || typeof window === 'undefined') return;
    this.crowdLoadStarted = true;

    const extractFirstGeo = (group: THREE.Group | null): THREE.BufferGeometry | null => {
      if (!group) return null;
      let found: THREE.BufferGeometry | null = null;
      group.traverse((c) => {
        if (!found && c instanceof THREE.Mesh && c.geometry) {
          const cloned = c.geometry.clone();
          cloned.computeBoundingBox();
          if (cloned.boundingBox) {
            cloned.translate(0, -cloned.boundingBox.min.y, 0);
          }
          found = cloned;
        }
      });
      return found;
    };

    void Promise.all([
      this.loadExternalTemplate(BUILTIN_CC0_GLB_FILES.person_standing_man, 'gltf'),
      this.loadExternalTemplate(BUILTIN_CC0_GLB_FILES.person_standing_woman, 'gltf'),
    ]).then(([man, woman]) => {
      this.crowdManGeo = extractFirstGeo(man);
      this.crowdWomanGeo = extractFirstGeo(woman);
      if (this.crowdManGeo || this.crowdWomanGeo) {
        this.rebuildCrowd();
        this.callbacks.onContentChanged();
      }
    });
  }

  private rebuildCrowd(): void {
    this.crowdGroup.clear();
    const count = computeCrowdCount(this.crowdDensity, this.tier);
    if (count <= 0) return;

    this.ensureCrowdGeometriesLoaded();

    const manGeo = this.crowdManGeo ?? buildStylizedPersonGeometry('standing', 1.78);
    const womanGeo =
      this.crowdWomanGeo ?? buildStylizedPersonGeometry('performer', 1.66);

    const crowdMat = new THREE.MeshStandardMaterial({
      color: 0x32394a,
      roughness: 0.78,
      metalness: 0.06,
    });
    this.callbacks.onPatchMaterials([crowdMat]);

    const menCount = Math.ceil(count / 2);
    const womenCount = Math.floor(count / 2);
    const menMesh = new THREE.InstancedMesh(manGeo, crowdMat, Math.max(1, menCount));
    const womenMesh = new THREE.InstancedMesh(
      womanGeo,
      crowdMat,
      Math.max(1, womenCount)
    );
    menMesh.name = 'InstancedCrowdMen';
    womenMesh.name = 'InstancedCrowdWomen';

    // Deterministic seeded Halton-like scatter across the dance floor facing DJ (+Z)
    const spanX = Math.min(7.6, (this.roomBounds.maxX - this.roomBounds.minX) * 0.44);
    const spanZ = Math.min(7.4, (this.roomBounds.maxZ - this.roomBounds.minZ) * 0.34);

    let mIdx = 0;
    let wIdx = 0;
    const dummy = new THREE.Object3D();

    for (let i = 0; i < count; i++) {
      // 2D R2 plastic-constant quasirandom sequence for natural, even crowd spacing
      const fx = (((i * 0.75487766625 + 0.13) % 1) - 0.5) * spanX;
      const fz = (((i * 0.56984029099 + 0.29) % 1) - 0.5) * spanZ + 0.35;
      const yaw = Math.sin(i * 2.37) * 0.55; // mostly facing +Z toward DJ/stage
      const scaleH = 0.94 + ((i * 19) % 13) * 0.011;

      dummy.position.set(fx, 0, fz);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(scaleH, scaleH, scaleH);
      dummy.updateMatrix();

      if (i % 2 === 0 && mIdx < menCount) {
        menMesh.setMatrixAt(mIdx++, dummy.matrix);
      } else if (wIdx < womenCount) {
        womenMesh.setMatrixAt(wIdx++, dummy.matrix);
      }
    }

    menMesh.count = mIdx;
    womenMesh.count = wIdx;
    menMesh.instanceMatrix.needsUpdate = true;
    womenMesh.instanceMatrix.needsUpdate = true;

    if (mIdx > 0) this.crowdGroup.add(menMesh);
    if (wIdx > 0) this.crowdGroup.add(womenMesh);
  }
}
