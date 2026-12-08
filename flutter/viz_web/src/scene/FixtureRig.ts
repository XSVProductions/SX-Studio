import * as THREE from 'three';
import {
  createDefaultFixtureState,
  fixtureKeyString,
  isVisibleInPackageTier,
  type FixtureDynamicState,
  type FixtureKey,
  type FixturePosePatch,
  type FixtureSpec,
  type LabelMode,
  type PackageTierSpec,
  type QualityTier,
} from '../protocol';
import {
  computeAxisRotationQuaternion,
  GdtfFixtureAssetCache,
  hasUsableGdtfGeometry,
  type GdtfAxisBinding,
} from './GdtfFixtureBuilder';
import type { VenuePbrAssetCache } from './VenueMaterials';

interface PendingPartSpec {
  batchKey: string;
  node: THREE.Object3D;
  material: THREE.Material;
  buildGeo: () => THREE.BufferGeometry;
  localMatrix?: THREE.Matrix4;
  colorKind?: 'lens' | 'pixel';
  pixelIndex?: number;
}

interface InstancedBatchEntry {
  fx: FixtureInstance;
  node: THREE.Object3D;
  localMatrix?: THREE.Matrix4;
  slot: number;
}

interface InstancedBatch {
  mesh: THREE.InstancedMesh;
  entries: InstancedBatchEntry[];
  hasColor: boolean;
}

export interface FixtureInstance {
  readonly key: string;
  readonly spec: FixtureSpec;
  readonly root: THREE.Group;
  readonly mountGroup: THREE.Group;
  readonly baseGroup: THREE.Group;
  readonly yokeGroup: THREE.Group;
  readonly headGroup: THREE.Group;
  readonly frontArrow: THREE.Mesh;
  readonly lensMesh: THREE.Mesh;
  readonly lensMaterial: THREE.MeshBasicMaterial;
  readonly pixelMaterials: THREE.MeshBasicMaterial[];
  readonly beamAnchor: THREE.Object3D;
  readonly selectionOutline: THREE.Object3D;
  readonly currentState: FixtureDynamicState;
  readonly worldPos: THREE.Vector3;
  readonly worldDir: THREE.Vector3;
  readonly worldRight: THREE.Vector3;
  readonly lensRadiusM: number;
  gdtfAxes: GdtfAxisBinding[];
  usingGdtf: boolean;
  strobePhase: number;
  poseDirty: boolean;
  labelEl: HTMLDivElement | null;
  pendingParts: PendingPartSpec[];
  lensBatch: { batch: InstancedBatch; slot: number } | null;
  pixelBatches: Array<{ batch: InstancedBatch; slot: number }>;
}

const PAN_SPEED_RAD_S = 6.5;
const TILT_SPEED_RAD_S = 6.0;
const EPS_POS = 1e-4;
const EPS_DIR = 5e-4;

/**
 * Merges an array of static BufferGeometries (positions + normals) into one
 * draw call and disposes all temporary inputs. Keeps detailed multi-part
 * procedural fixtures ultra-fast on desktop and phone GPUs.
 */
function mergeParts(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const nonIndexed: THREE.BufferGeometry[] = [];
  let totalVerts = 0;

  for (const raw of parts) {
    const g = raw.index ? raw.toNonIndexed() : raw;
    if (!g.getAttribute('normal')) {
      g.computeVertexNormals();
    }
    const pos = g.getAttribute('position');
    if (pos && pos.count > 0) {
      nonIndexed.push(g);
      totalVerts += pos.count;
    }
    if (g !== raw) {
      raw.dispose();
    }
  }

  const outPos = new Float32Array(totalVerts * 3);
  const outNorm = new Float32Array(totalVerts * 3);
  let offset = 0;

  for (const g of nonIndexed) {
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    const count = pos.count;
    for (let i = 0; i < count; i++) {
      const dst = (offset + i) * 3;
      outPos[dst + 0] = pos.getX(i);
      outPos[dst + 1] = pos.getY(i);
      outPos[dst + 2] = pos.getZ(i);
      outNorm[dst + 0] = norm.getX(i);
      outNorm[dst + 1] = norm.getY(i);
      outNorm[dst + 2] = norm.getZ(i);
    }
    offset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(outNorm, 3));
  return merged;
}

function transformed(
  geo: THREE.BufferGeometry,
  tx = 0,
  ty = 0,
  tz = 0,
  rx = 0,
  ry = 0,
  rz = 0
): THREE.BufferGeometry {
  if (rx !== 0) geo.rotateX(rx);
  if (ry !== 0) geo.rotateY(ry);
  if (rz !== 0) geo.rotateZ(rz);
  if (tx !== 0 || ty !== 0 || tz !== 0) geo.translate(tx, ty, tz);
  return geo;
}

/**
 * Builds crisp CAD-style 3D corner brackets around a local bounding box
 * (matches Capture / Depence / MA3 selection visuals).
 */
function createCornerBracketGeometry(
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  minZ: number,
  maxZ: number
): THREE.BufferGeometry {
  const dx = Math.min(0.11, (maxX - minX) * 0.28);
  const dy = Math.min(0.11, (maxY - minY) * 0.28);
  const dz = Math.min(0.11, (maxZ - minZ) * 0.28);

  const verts: number[] = [];
  const pushSeg = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number
  ) => {
    verts.push(x0, y0, z0, x1, y1, z1);
  };

  for (const sx of [-1, 1]) {
    const x = sx < 0 ? minX : maxX;
    for (const sy of [-1, 1]) {
      const y = sy < 0 ? minY : maxY;
      for (const sz of [-1, 1]) {
        const z = sz < 0 ? minZ : maxZ;
        pushSeg(x, y, z, x - sx * dx, y, z);
        pushSeg(x, y, z, x, y - sy * dy, z);
        pushSeg(x, y, z, x, y, z - sz * dz);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  return geo;
}

/**
 * Generates a realistic radial multi-element optical condenser lens texture
 * (incandescent hot core -> Fresnel glass gradient -> subtle coated bezel rim).
 */
function createOpticalLensTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, 2, half, half, half);
  grad.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  grad.addColorStop(0.32, 'rgba(248,250,255,0.98)');
  grad.addColorStop(0.68, 'rgba(196,208,228,0.92)');
  grad.addColorStop(0.88, 'rgba(110,126,154,0.85)');
  grad.addColorStop(1.0, 'rgba(32,40,56,0.92)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle concentric Fresnel optical condenser rings
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 1.5;
  for (const rFrac of [0.36, 0.56, 0.74]) {
    ctx.beginPath();
    ctx.arc(half, half, half * rFrac, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Manages all 3D fixtures keyed by (fixtureId, member).
 *
 * Canonical HUNG orientation (GDTF/MVR, per PROTOCOL.md addendum):
 *   - Identity rotation [0,0,0,1] with pan = tilt = 0: base up at y = 0,
 *     body hangs down along local -Y, beam straight DOWN (local -Y),
 *     fixture front = local +Z.
 *   - Pan turns yokeGroup about local Y (+panRad).
 *   - Tilt turns headGroup about yoke's local X (-tiltRad so positive tilt
 *     swings the beam toward local +Z front).
 *   - Floor/totem fixtures carry a 180-deg turn about local X in spec.rotation.
 *   - Renderer applies spec.rotation only and never infers orientation from mount kind.
 */
export class FixtureRig {
  public readonly group = new THREE.Group();
  public readonly fixtures: FixtureInstance[] = [];
  public readonly byKey = new Map<string, FixtureInstance>();

  private readonly labelsContainer: HTMLElement | null;
  private readonly onContentChanged?: () => void;
  private readonly gdtfCache = new GdtfFixtureAssetCache();
  private readonly selectedKeys = new Set<string>();
  private labelMode: LabelMode = 'off';
  private setupMode = false;
  private rigGeneration = 0;
  private activeTierId: string | null = null;
  private packageTiers: PackageTierSpec[] = [];

  private readonly chassisMat: THREE.MeshStandardMaterial;
  private readonly accentMat: THREE.MeshStandardMaterial;
  private readonly clampMat: THREE.MeshStandardMaterial;
  private readonly cableMat: THREE.MeshStandardMaterial;
  private readonly powerConMat: THREE.MeshStandardMaterial;
  private readonly lcdMat: THREE.MeshBasicMaterial;
  private readonly selectLineMat: THREE.LineBasicMaterial;
  private readonly frontArrowMat: THREE.MeshBasicMaterial;
  private readonly instancedLensMat: THREE.MeshBasicMaterial;
  private readonly instancedPixelMat: THREE.MeshBasicMaterial;
  private readonly opticalLensTex: THREE.CanvasTexture | null;
  private readonly fixtureGeometries: THREE.BufferGeometry[] = [];
  private readonly batchGeometries: THREE.BufferGeometry[] = [];
  private readonly batchesGroup = new THREE.Group();
  private readonly instancedBatches: InstancedBatch[] = [];
  private readonly zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  private readonly tmpBatchMat = new THREE.Matrix4();

  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpProj = new THREE.Vector3();
  private readonly tmpColor = new THREE.Color();
  private readonly tmpQuat = new THREE.Quaternion();

  constructor(
    labelsContainer: HTMLElement | null,
    onContentChanged?: () => void
  ) {
    this.group.name = 'FixtureRig';
    this.labelsContainer = labelsContainer;
    this.onContentChanged = onContentChanged;

    // Satin powder-coated die-cast chassis (reads cleanly under architectural IBL + key/rim)
    this.chassisMat = new THREE.MeshStandardMaterial({
      color: 0x262b36,
      roughness: 0.44,
      metalness: 0.34,
    });
    // Brushed gunmetal anodized trim (yoke hubs, lens bezels, cooling collars)
    this.accentMat = new THREE.MeshStandardMaterial({
      color: 0x485266,
      roughness: 0.32,
      metalness: 0.68,
    });
    // Bright machined aluminum clamps, omega brackets, safety cables, and thumbscrews
    this.clampMat = new THREE.MeshStandardMaterial({
      color: 0xbac4d4,
      roughness: 0.26,
      metalness: 0.84,
    });
    // Matte vulcanized rubber jacket for rigged powerCON & 5-pin DMX jumper whips
    this.cableMat = new THREE.MeshStandardMaterial({
      color: 0x13161c,
      roughness: 0.78,
      metalness: 0.08,
    });
    // Subtle anodized blue powerCON connector boot accent on rear fixture jumper
    this.powerConMat = new THREE.MeshStandardMaterial({
      color: 0x1e64b8,
      roughness: 0.42,
      metalness: 0.22,
    });
    // Subtle backlit OLED status display on fixture front (+Z)
    this.lcdMat = new THREE.MeshBasicMaterial({
      color: 0x3b8e78,
    });
    // Crisp SX Studio lime CAD selection brackets
    this.selectLineMat = new THREE.LineBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.95,
      depthTest: false,
    });
    this.frontArrowMat = new THREE.MeshBasicMaterial({
      color: 0xa3e635,
      side: THREE.DoubleSide,
    });
    this.opticalLensTex = createOpticalLensTexture();
    this.instancedLensMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: this.opticalLensTex,
      toneMapped: false,
    });
    this.instancedPixelMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      toneMapped: false,
    });
    this.batchesGroup.name = 'FixtureInstancedBatches';
    this.group.add(this.batchesGroup);
  }

  public loadFixtures(specs: FixtureSpec[]): void {
    this.rigGeneration++;
    this.clearFixtures();
    for (const spec of specs) {
      const instance = this.buildFixture(spec);
      instance.frontArrow.visible = this.setupMode && this.selectedKeys.has(instance.key);
      instance.root.visible =
        !spec.hiddenByRig &&
        isVisibleInPackageTier(spec.tier, this.activeTierId, this.packageTiers);
      this.fixtures.push(instance);
      this.byKey.set(instance.key, instance);
      this.group.add(instance.root);
    }
    this.group.updateMatrixWorld(true);
    this.rebuildInstancedBatches();
    for (const fx of this.fixtures) {
      this.syncWorldBasis(fx, true);
    }
    this.refreshLabelText();
  }

  public getGdtfStats() {
    let gdtfFixtureCount = 0;
    for (const fx of this.fixtures) {
      if (fx.usingGdtf) gdtfFixtureCount++;
    }
    return {
      gdtfFixtureCount,
      gdtfPendingLoads: this.gdtfCache.pendingLoads,
      gdtfLoadedMeshes: this.gdtfCache.loadedMeshCount,
    };
  }

  public applyPosePatches(patches: FixturePosePatch[]): void {
    let anyChanged = false;
    for (const patch of patches) {
      const fx = this.byKey.get(fixtureKeyString(patch));
      if (!fx) continue;
      if (patch.position) {
        fx.spec.position = [...patch.position];
        fx.root.position.set(
          patch.position[0],
          patch.position[1],
          patch.position[2]
        );
        anyChanged = true;
      }
      if (patch.rotation) {
        fx.spec.rotation = [...patch.rotation];
        fx.root.quaternion.set(
          patch.rotation[0],
          patch.rotation[1],
          patch.rotation[2],
          patch.rotation[3]
        );
        anyChanged = true;
      }
      if (patch.mount && patch.mount !== fx.spec.mount) {
        fx.spec.mount = patch.mount;
      }
      if (patch.parentId !== undefined) {
        fx.spec.parentId = patch.parentId;
      }
      if (patch.distanceAlongM !== undefined) {
        fx.spec.distanceAlongM = patch.distanceAlongM;
      }
      if (patch.hiddenByRig !== undefined) {
        fx.spec.hiddenByRig = patch.hiddenByRig;
        fx.root.visible =
          !patch.hiddenByRig &&
          isVisibleInPackageTier(fx.spec.tier, this.activeTierId, this.packageTiers);
        anyChanged = true;
      }
      if (patch.throwsLight !== undefined) {
        fx.spec.throwsLight = patch.throwsLight;
      }
      if (patch.locked !== undefined) {
        fx.spec.locked = patch.locked;
      }
      fx.poseDirty = true;
    }

    if (anyChanged) {
      this.group.updateMatrixWorld(true);
      this.syncInstancedBatches();
      this.invalidateBatchBounds();
      for (const fx of this.fixtures) {
        this.syncWorldBasis(fx, true);
      }
    }
  }

  /**
   * Moves and rotates every fixture hung on a moved truss/structure in place
   * with zero scene rebuilds or shadow-atlas flushes during dragging.
   */
  public applyStructureDelta(
    structureId: string,
    prevPos: readonly [number, number, number],
    prevRot: readonly [number, number, number, number],
    nextPos: readonly [number, number, number],
    nextRot: readonly [number, number, number, number]
  ): number {
    const qPrev = new THREE.Quaternion(prevRot[0], prevRot[1], prevRot[2], prevRot[3]).normalize();
    const qNext = new THREE.Quaternion(nextRot[0], nextRot[1], nextRot[2], nextRot[3]).normalize();
    const qDelta = qNext.clone().multiply(qPrev.clone().invert()).normalize();
    const pPrev = new THREE.Vector3(prevPos[0], prevPos[1], prevPos[2]);
    const pNext = new THREE.Vector3(nextPos[0], nextPos[1], nextPos[2]);
    const offset = new THREE.Vector3();

    let movedCount = 0;
    for (const fx of this.fixtures) {
      if (fx.spec.parentId !== structureId) continue;
      offset.copy(fx.root.position).sub(pPrev).applyQuaternion(qDelta).add(pNext);
      fx.root.position.copy(offset);
      fx.root.quaternion.premultiply(qDelta).normalize();
      fx.spec.position = [offset.x, offset.y, offset.z];
      fx.spec.rotation = [
        fx.root.quaternion.x,
        fx.root.quaternion.y,
        fx.root.quaternion.z,
        fx.root.quaternion.w,
      ];
      fx.root.updateMatrixWorld(true);
      this.syncWorldBasis(fx, true);
      movedCount++;
    }
    if (movedCount > 0) {
      this.syncInstancedBatches();
      this.invalidateBatchBounds();
    }
    return movedCount;
  }

  public setSetupMode(enabled: boolean): void {
    this.setupMode = enabled;
    for (const fx of this.fixtures) {
      fx.frontArrow.visible = enabled && this.selectedKeys.has(fx.key);
    }
  }

  public setSelection(ids: FixtureKey[]): void {
    this.selectedKeys.clear();
    for (const id of ids) {
      this.selectedKeys.add(fixtureKeyString(id));
    }
    for (const fx of this.fixtures) {
      const sel = this.selectedKeys.has(fx.key);
      fx.selectionOutline.visible = sel;
      fx.frontArrow.visible = this.setupMode && sel;
      if (fx.labelEl) {
        fx.labelEl.classList.toggle('selected', sel);
      }
    }
  }

  public setLabelsVisible(visible: boolean): void {
    this.setLabelMode(visible ? 'name' : 'off');
  }

  public setLabelMode(mode: LabelMode): void {
    this.labelMode = mode;
    this.refreshLabelText();
    if (mode === 'off' && this.labelsContainer) {
      for (const fx of this.fixtures) {
        if (fx.labelEl && !this.selectedKeys.has(fx.key)) {
          fx.labelEl.style.display = 'none';
        }
      }
    }
  }

  public setPackageTierVisibility(
    activeTierId: string | null,
    tiers: ReadonlyArray<PackageTierSpec>
  ): void {
    this.activeTierId = activeTierId;
    this.packageTiers = [...tiers];
    for (const fx of this.fixtures) {
      fx.root.visible =
        !fx.spec.hiddenByRig &&
        isVisibleInPackageTier(fx.spec.tier, this.activeTierId, this.packageTiers);
      fx.poseDirty = true;
    }
    this.group.updateMatrixWorld(true);
    this.syncInstancedBatches();
  }

  public setOverlaysVisibleForReflection(visible: boolean): void {
    for (const fx of this.fixtures) {
      const sel = this.selectedKeys.has(fx.key);
      fx.selectionOutline.visible = visible && sel;
      fx.frontArrow.visible = visible && this.setupMode && sel;
    }
  }

  public getPickableObjects(): THREE.Object3D[] {
    const out: THREE.Object3D[] = this.instancedBatches.map((b) => b.mesh);
    for (const fx of this.fixtures) {
      if (fx.root.visible && fx.usingGdtf) {
        out.push(fx.root);
      }
    }
    return out;
  }

  /**
   * Immediately updates world matrices and instanced batch buffers after
   * direct fixture root transforms (Setup drag / nudge).
   */
  public syncTransformImmediate(): void {
    this.group.updateMatrixWorld(true);
    this.syncInstancedBatches();
    this.invalidateBatchBounds();
  }

  private invalidateBatchBounds(): void {
    for (const batch of this.instancedBatches) {
      batch.mesh.boundingSphere = null;
      batch.mesh.boundingBox = null;
    }
  }

  /**
   * Raycasts strictly against a single fixture's real 3D meshes (handling both
   * instanced procedural fixtures and articulated GDTF trees).
   */
  public raycastFixture(
    raycaster: THREE.Raycaster,
    key: FixtureKey
  ): number | null {
    const fx = this.byKey.get(fixtureKeyString(key));
    if (!fx || !fx.root.visible) return null;
    if (fx.usingGdtf) {
      const hits = raycaster.intersectObject(fx.root, true);
      for (const hit of hits) {
        if (hit.object instanceof THREE.Mesh && hit.object.visible) {
          return hit.distance;
        }
      }
      return null;
    }
    let best: number | null = null;
    for (const batch of this.instancedBatches) {
      if (!batch.mesh.visible) continue;
      const keys = batch.mesh.userData.instanceFixtureKeys as
        | FixtureKey[]
        | undefined;
      if (!keys) continue;
      const hits = raycaster.intersectObject(batch.mesh, false);
      for (const hit of hits) {
        if (typeof hit.instanceId !== 'number') continue;
        const k = keys[hit.instanceId];
        if (
          k &&
          k.fixtureId === key.fixtureId &&
          k.member === key.member &&
          (best === null || hit.distance < best)
        ) {
          best = hit.distance;
        }
      }
    }
    return best;
  }

  /**
   * Raycasts against all visible fixtures EXCEPT an optional excluded fixture.
   */
  public raycastOtherFixture(
    raycaster: THREE.Raycaster,
    excludeKey: FixtureKey | null
  ): number | null {
    const hits = raycaster.intersectObjects(this.getPickableObjects(), true);
    for (const hit of hits) {
      if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
      let hitKey: FixtureKey | undefined;
      if (
        typeof hit.instanceId === 'number' &&
        Array.isArray(hit.object.userData?.instanceFixtureKeys)
      ) {
        hitKey = hit.object.userData.instanceFixtureKeys[hit.instanceId] as
          | FixtureKey
          | undefined;
      } else {
        let cur: THREE.Object3D | null = hit.object;
        while (cur && !hitKey) {
          hitKey = cur.userData?.fixtureKey as FixtureKey | undefined;
          cur = cur.parent;
        }
      }
      if (!hitKey) continue;
      if (
        excludeKey &&
        hitKey.fixtureId === excludeKey.fixtureId &&
        hitKey.member === excludeKey.member
      ) {
        continue;
      }
      return hit.distance;
    }
    return null;
  }

  public getVisibleFixtures(): FixtureInstance[] {
    return this.fixtures.filter((f) => f.root.visible);
  }

  public update(
    dt: number,
    targetStates: Map<string, FixtureDynamicState>,
    snap = false
  ): void {
    const safeDt = Math.min(Math.max(dt, 0), 0.1);

    for (const fx of this.fixtures) {
      if (!fx.root.visible) continue;
      const target = targetStates.get(fx.key);
      if (!target) continue;

      const cur = fx.currentState;
      const prevZoom = cur.zoomRad;
      const prevPrismFacets = cur.prismFacets;
      const prevPrismSpread = cur.prismSpread;
      const prevPrismLinear = Boolean(cur.prismLinear);

      if (snap || safeDt === 0) {
        cur.panRad = target.panRad;
        cur.tiltRad = target.tiltRad;
        cur.goboAngle = target.goboAngle;
        cur.prismAngle = target.prismAngle;
      } else {
        const maxPanStep = PAN_SPEED_RAD_S * safeDt;
        const dPan = target.panRad - cur.panRad;
        cur.panRad +=
          Math.abs(dPan) <= maxPanStep ? dPan : Math.sign(dPan) * maxPanStep;

        const maxTiltStep = TILT_SPEED_RAD_S * safeDt;
        const dTilt = target.tiltRad - cur.tiltRad;
        cur.tiltRad +=
          Math.abs(dTilt) <= maxTiltStep
            ? dTilt
            : Math.sign(dTilt) * maxTiltStep;

        if (Math.abs(target.goboRpm) > 0.001) {
          cur.goboAngle += ((target.goboRpm * Math.PI * 2) / 60) * safeDt;
        } else {
          cur.goboAngle = target.goboAngle;
        }

        if (Math.abs(target.prismRpm) > 0.001) {
          cur.prismAngle += ((target.prismRpm * Math.PI * 2) / 60) * safeDt;
        } else {
          cur.prismAngle = target.prismAngle;
        }
      }

      cur.dimmer = target.dimmer;
      cur.colorA[0] = target.colorA[0];
      cur.colorA[1] = target.colorA[1];
      cur.colorA[2] = target.colorA[2];
      cur.colorB[0] = target.colorB[0];
      cur.colorB[1] = target.colorB[1];
      cur.colorB[2] = target.colorB[2];
      cur.splitMix = target.splitMix;
      cur.goboSlot = target.goboSlot;
      cur.goboRpm = target.goboRpm;
      cur.prismFacets = target.prismFacets;
      cur.prismSpread = target.prismSpread;
      cur.prismRpm = target.prismRpm;
      cur.prismLinear = Boolean(target.prismLinear);
      cur.zoomRad = target.zoomRad;
      cur.focus = target.focus;
      cur.frost = target.frost;
      cur.iris =
        target.iris !== undefined
          ? THREE.MathUtils.clamp(target.iris, 0.12, 1.0)
          : 1.0;
      cur.beamEdge =
        target.beamEdge !== undefined
          ? THREE.MathUtils.clamp(target.beamEdge, 0, 1)
          : fx.spec.category === 'wash' || fx.spec.category === 'uplight'
            ? 0.72
            : 0.14;
      cur.strobeHz = target.strobeHz;
      cur.pixels = target.pixels;

      // Advance shutter / strobe smoothly at native display refresh
      if (target.shutterMode === 1) {
        cur.strobeOn = false;
      } else if (target.strobeHz > 0.1) {
        const duty =
          target.openDuty !== undefined && target.openDuty > 0
            ? target.openDuty
            : 0.36;
        fx.strobePhase = (fx.strobePhase + target.strobeHz * safeDt) % 1;
        if (target.shutterMode === 3) {
          const pulse =
            fx.strobePhase < 0.5
              ? fx.strobePhase * 2
              : (1 - fx.strobePhase) * 2;
          cur.dimmer = target.dimmer * (0.15 + 0.85 * pulse);
          cur.strobeOn = true;
        } else {
          cur.strobeOn = fx.strobePhase < duty;
        }
      } else {
        fx.strobePhase = 0;
        cur.strobeOn = target.strobeOn;
      }

      if (fx.usingGdtf && fx.gdtfAxes.length > 0) {
        for (const binding of fx.gdtfAxes) {
          const angle =
            binding.channel === 'pan' ? cur.panRad : cur.tiltRad;
          computeAxisRotationQuaternion(binding.axis, angle, this.tmpQuat);
          binding.pivot.quaternion.copy(this.tmpQuat);
        }
      } else if (
        fx.spec.category === 'moving_head' ||
        fx.spec.category === 'wash'
      ) {
        fx.yokeGroup.rotation.y = cur.panRad;
        // Negative X rotation swings local -Y beam toward local +Z (front)
        fx.headGroup.rotation.x = -cur.tiltRad;
      }

      const effDim = cur.strobeOn ? cur.dimmer : 0;
      if (fx.pixelMaterials.length > 0) {
        for (let i = 0; i < fx.pixelMaterials.length; i++) {
          const px = cur.pixels?.[i] ?? cur.colorA;
          const pxPeak = Math.max(px[0], px[1], px[2]);
          if (effDim > 0.005 && pxPeak > 0.005) {
            const boost = 0.14 + effDim * 2.8;
            this.tmpColor.setRGB(
              px[0] * boost,
              px[1] * boost,
              px[2] * boost,
              THREE.LinearSRGBColorSpace
            );
          } else {
            // Subtle dark coated glass lens reflection when unlit
            this.tmpColor.setRGB(0.035, 0.048, 0.072, THREE.LinearSRGBColorSpace);
          }
          fx.pixelMaterials[i].color.copy(this.tmpColor);
          const pb = fx.pixelBatches[i];
          if (pb) {
            pb.batch.mesh.setColorAt(pb.slot, this.tmpColor);
            if (pb.batch.mesh.instanceColor) {
              pb.batch.mesh.instanceColor.needsUpdate = true;
            }
          }
        }
      } else {
        if (effDim > 0.005) {
          const boost = 0.18 + effDim * 3.1;
          const r =
            (cur.colorA[0] * (1 - cur.splitMix) + cur.colorB[0] * cur.splitMix) *
            boost;
          const g =
            (cur.colorA[1] * (1 - cur.splitMix) + cur.colorB[1] * cur.splitMix) *
            boost;
          const b =
            (cur.colorA[2] * (1 - cur.splitMix) + cur.colorB[2] * cur.splitMix) *
            boost;
          this.tmpColor.setRGB(r, g, b, THREE.LinearSRGBColorSpace);
        } else {
          // Dark coated optical glass tint when fixture is at 0%
          this.tmpColor.setRGB(0.035, 0.052, 0.082, THREE.LinearSRGBColorSpace);
        }
        fx.lensMaterial.color.copy(this.tmpColor);
        if (fx.lensBatch) {
          fx.lensBatch.batch.mesh.setColorAt(fx.lensBatch.slot, this.tmpColor);
          if (fx.lensBatch.batch.mesh.instanceColor) {
            fx.lensBatch.batch.mesh.instanceColor.needsUpdate = true;
          }
        }
      }

      if (
        Math.abs(cur.zoomRad - prevZoom) > 1e-3 ||
        cur.prismFacets !== prevPrismFacets ||
        Math.abs(cur.prismSpread - prevPrismSpread) > 1e-3 ||
        Boolean(cur.prismLinear) !== prevPrismLinear
      ) {
        fx.poseDirty = true;
      }
    }

    this.group.updateMatrixWorld(true);
    this.syncInstancedBatches();
    for (const fx of this.fixtures) {
      if (!fx.root.visible) continue;
      this.syncWorldBasis(fx, snap);
    }
  }

  public updateLabels(
    camera: THREE.Camera,
    viewportWidth: number,
    viewportHeight: number,
    offsetX = 0,
    offsetY = 0
  ): void {
    if (!this.labelsContainer) return;

    interface LabelCandidate {
      el: HTMLDivElement;
      x: number;
      y: number;
      w: number;
      h: number;
      selected: boolean;
      depth: number;
    }

    const visible: LabelCandidate[] = [];

    for (const fx of this.fixtures) {
      const el = fx.labelEl;
      if (!el) continue;

      const isSelected = this.selectedKeys.has(fx.key);
      const shouldShow =
        fx.root.visible &&
        (isSelected ||
          (this.labelMode !== 'off' && this.labelMode !== 'selected'));

      if (!shouldShow) {
        el.style.display = 'none';
        continue;
      }

      this.tmpProj.copy(fx.root.position);
      this.tmpProj.y += 0.36;
      this.tmpProj.project(camera);

      if (this.tmpProj.z > 1 || this.tmpProj.z < -1) {
        el.style.display = 'none';
        continue;
      }

      const sx = (this.tmpProj.x * 0.5 + 0.5) * viewportWidth;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * viewportHeight;

      if (
        sx < -80 ||
        sx > viewportWidth + 80 ||
        sy < -36 ||
        sy > viewportHeight + 36
      ) {
        el.style.display = 'none';
        continue;
      }

      const estW = Math.min(200, Math.max(54, (el.textContent?.length ?? 6) * 6.4 + 18));
      visible.push({
        el,
        x: sx,
        y: sy,
        w: estW,
        h: 22,
        selected: isSelected,
        depth: this.tmpProj.z,
      });
    }

    // Prioritize selected fixtures, then closer fixtures, and nudge colliding pills vertically
    visible.sort((a, b) => {
      if (a.selected !== b.selected) return a.selected ? -1 : 1;
      return a.depth - b.depth;
    });

    const placed: Array<{ x0: number; x1: number; y0: number; y1: number }> = [];
    for (const item of visible) {
      let py = item.y;
      const halfW = item.w * 0.5;
      for (let attempt = 0; attempt < 5; attempt++) {
        const x0 = item.x - halfW - 3;
        const x1 = item.x + halfW + 3;
        const y0 = py - item.h - 2;
        const y1 = py + 2;
        const hit = placed.some(
          (r) => x0 < r.x1 && x1 > r.x0 && y0 < r.y1 && y1 > r.y0
        );
        if (!hit) {
          placed.push({ x0, x1, y0, y1 });
          break;
        }
        py -= item.h + 4;
      }
      py = Math.max(24, Math.min(viewportHeight - 6, py));
      item.el.style.display = 'block';
      item.el.style.left = `${(offsetX + item.x).toFixed(1)}px`;
      item.el.style.top = `${(offsetY + py).toFixed(1)}px`;
    }
  }

  public applyPbrMaterials(assets: VenuePbrAssetCache, tier: QualityTier): void {
    assets.applyToMaterial(this.chassisMat, 'metal_fixture_black', tier, {
      repeatX: 1.5,
      repeatY: 1.5,
      normalScale: 0.35,
      isMetal: true,
    });
  }

  public dispose(): void {
    this.clearFixtures();
    this.chassisMat.dispose();
    this.accentMat.dispose();
    this.clampMat.dispose();
    this.cableMat.dispose();
    this.powerConMat.dispose();
    this.lcdMat.dispose();
    this.selectLineMat.dispose();
    this.frontArrowMat.dispose();
    this.instancedLensMat.dispose();
    this.instancedPixelMat.dispose();
    this.opticalLensTex?.dispose();
  }

  private clearInstancedBatches(): void {
    this.batchesGroup.clear();
    for (const g of this.batchGeometries) {
      g.dispose();
    }
    this.batchGeometries.length = 0;
    this.instancedBatches.length = 0;
    for (const fx of this.fixtures) {
      fx.lensBatch = null;
      fx.pixelBatches.length = 0;
    }
  }

  private rebuildInstancedBatches(): void {
    this.clearInstancedBatches();

    const groups = new Map<
      string,
      Array<{ fx: FixtureInstance; part: PendingPartSpec }>
    >();
    for (const fx of this.fixtures) {
      if (fx.usingGdtf || fx.pendingParts.length === 0) continue;
      for (const part of fx.pendingParts) {
        let bucket = groups.get(part.batchKey);
        if (!bucket) {
          bucket = [];
          groups.set(part.batchKey, bucket);
        }
        bucket.push({ fx, part });
      }
    }

    const initLensCol = new THREE.Color().setRGB(
      0.035,
      0.052,
      0.082,
      THREE.LinearSRGBColorSpace
    );

    for (const items of groups.values()) {
      const first = items[0].part;
      const geo = first.buildGeo();
      this.batchGeometries.push(geo);
      const inst = new THREE.InstancedMesh(geo, first.material, items.length);
      inst.frustumCulled = false;
      inst.userData.instanceFixtureKeys = items.map((item) => ({
        fixtureId: item.fx.spec.fixtureId,
        member: item.fx.spec.member,
      }));

      const hasColor = Boolean(first.colorKind);
      const entries: InstancedBatchEntry[] = [];
      const batch: InstancedBatch = { mesh: inst, entries, hasColor };

      for (let i = 0; i < items.length; i++) {
        const { fx, part } = items[i];
        entries.push({
          fx,
          node: part.node,
          localMatrix: part.localMatrix,
          slot: i,
        });
        if (part.colorKind === 'lens') {
          inst.setColorAt(i, fx.lensMaterial.color.r > 0.001 ? fx.lensMaterial.color : initLensCol);
          fx.lensBatch = { batch, slot: i };
        } else if (part.colorKind === 'pixel' && part.pixelIndex !== undefined) {
          const pm = fx.pixelMaterials[part.pixelIndex];
          inst.setColorAt(i, pm ? pm.color : initLensCol);
          fx.pixelBatches[part.pixelIndex] = { batch, slot: i };
        }
      }
      if (hasColor && inst.instanceColor) {
        inst.instanceColor.needsUpdate = true;
      }

      this.batchesGroup.add(inst);
      this.instancedBatches.push(batch);
    }

    this.syncInstancedBatches();
  }

  private syncInstancedBatches(): void {
    for (const batch of this.instancedBatches) {
      const inst = batch.mesh;
      const entries = batch.entries;
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        if (!entry.fx.root.visible) {
          inst.setMatrixAt(i, this.zeroMatrix);
        } else if (entry.localMatrix) {
          this.tmpBatchMat.multiplyMatrices(
            entry.node.matrixWorld,
            entry.localMatrix
          );
          inst.setMatrixAt(i, this.tmpBatchMat);
        } else {
          inst.setMatrixAt(i, entry.node.matrixWorld);
        }
      }
      inst.instanceMatrix.needsUpdate = true;
    }
  }

  private clearFixtures(): void {
    this.clearInstancedBatches();
    for (const fx of this.fixtures) {
      fx.lensMaterial.dispose();
      for (const pm of fx.pixelMaterials) {
        pm.dispose();
      }
      if (fx.labelEl) {
        fx.labelEl.remove();
      }
      this.group.remove(fx.root);
    }
    for (const g of this.fixtureGeometries) {
      g.dispose();
    }
    this.fixtureGeometries.length = 0;
    this.fixtures.length = 0;
    this.byKey.clear();
  }

  private refreshLabelText(): void {
    for (const fx of this.fixtures) {
      if (!fx.labelEl) continue;
      if (this.labelMode === 'id') {
        fx.labelEl.textContent = fx.key;
      } else if (this.labelMode === 'address' && fx.spec.dmxAddress) {
        const u = fx.spec.universe ?? 1;
        fx.labelEl.textContent = `${fx.spec.name} U${u}.${String(fx.spec.dmxAddress).padStart(3, '0')}`;
      } else {
        fx.labelEl.textContent = fx.spec.name;
      }
    }
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.fixtureGeometries.push(geo);
    return geo;
  }

  private buildFixture(spec: FixtureSpec): FixtureInstance {
    const key = fixtureKeyString(spec);
    const root = new THREE.Group();
    root.name = `Fixture_${key}`;
    root.position.set(spec.position[0], spec.position[1], spec.position[2]);
    root.quaternion.set(
      spec.rotation[0],
      spec.rotation[1],
      spec.rotation[2],
      spec.rotation[3]
    );

    const mountGroup = new THREE.Group();
    const baseGroup = new THREE.Group();
    const yokeGroup = new THREE.Group();
    const headGroup = new THREE.Group();
    let beamAnchor = new THREE.Object3D();

    root.add(mountGroup);

    const pickKey: FixtureKey = {
      fixtureId: spec.fixtureId,
      member: spec.member,
    };

    const phys = spec.physical;
    const lensMaterial = new THREE.MeshBasicMaterial({
      color: 0x0e1420,
      map: this.opticalLensTex,
      toneMapped: false,
    });
    const pixelMaterials: THREE.MeshBasicMaterial[] = [];
    const pendingParts: PendingPartSpec[] = [];
    let lensMesh: THREE.Mesh = new THREE.Mesh();
    lensMesh.visible = false;
    let lensRadiusM = 0.072;
    let gdtfAxes: GdtfAxisBinding[] = [];
    let usingGdtf = false;

    // Bounding box in canonical HUNG local coordinates for tight CAD selection brackets
    let bbMinX = -0.18;
    let bbMaxX = 0.18;
    let bbMinY = -0.46;
    let bbMaxY = 0.04;
    let bbMinZ = -0.16;
    let bbMaxZ = 0.16;

    const gen = this.rigGeneration;
    if (hasUsableGdtfGeometry(spec.gdtfGeometry)) {
      usingGdtf = true;
      const gdtfBuilt = this.gdtfCache.buildArticulatedTree(
        spec.gdtfGeometry!,
        pickKey,
        {
          chassisMat: this.chassisMat,
          accentMat: this.accentMat,
          lensMat: lensMaterial,
        },
        (g) => this.trackGeo(g),
        {
          onMeshLoaded: () => {
            if (gen !== this.rigGeneration) return;
            this.onContentChanged?.();
          },
          onAllMeshesFailed: () => {
            if (gen !== this.rigGeneration) return;
            // All GDTF meshes failed to load with no primitive fallback: rebuild using built-in model
            const fallbackSpec: FixtureSpec = { ...spec, gdtfGeometry: null };
            const existing = this.byKey.get(key);
            if (!existing) return;
            const replacement = this.buildFixture(fallbackSpec);
            replacement.frontArrow.visible = this.setupMode;
            replacement.root.visible = existing.root.visible;
            const idx = this.fixtures.indexOf(existing);
            if (idx >= 0) this.fixtures[idx] = replacement;
            this.byKey.set(key, replacement);
            this.group.remove(existing.root);
            this.group.add(replacement.root);
            existing.labelEl?.remove();
            this.group.updateMatrixWorld(true);
            this.rebuildInstancedBatches();
            this.syncWorldBasis(replacement, true);
            this.onContentChanged?.();
          },
        }
      );

      mountGroup.add(gdtfBuilt.treeRoot);
      gdtfAxes = gdtfBuilt.axes;
      beamAnchor = gdtfBuilt.beamAnchor;
      lensMesh = gdtfBuilt.lensMesh;
      lensRadiusM = gdtfBuilt.lensRadiusM;

      bbMinX = Math.min(-0.14, gdtfBuilt.bounds.min.x - 0.03);
      bbMaxX = Math.max(0.14, gdtfBuilt.bounds.max.x + 0.03);
      bbMinY = Math.min(-0.32, gdtfBuilt.bounds.min.y - 0.03);
      bbMaxY = Math.max(0.04, gdtfBuilt.bounds.max.y + 0.03);
      bbMinZ = Math.min(-0.14, gdtfBuilt.bounds.min.z - 0.03);
      bbMaxZ = Math.max(0.14, gdtfBuilt.bounds.max.z + 0.03);
    } else {
      mountGroup.add(baseGroup);
      baseGroup.add(yokeGroup);
      yokeGroup.add(headGroup);
      headGroup.add(beamAnchor);
    }

    if (usingGdtf) {
      // Built above via articulated GDTF geometry tree
    } else if (spec.category === 'moving_head' || spec.category === 'wash') {
      const isWash = spec.category === 'wash';
      // Canonical HUNG local frame: clamp/omega at y = 0, yoke & head hang along local -Y
      const baseW = phys?.widthM ?? (isWash ? 0.25 : 0.30);
      const baseD = phys?.depthM ?? (isWash ? 0.22 : 0.26);
      const totalH = phys?.heightM ?? (isWash ? 0.36 : 0.48);
      const baseH = totalH * (isWash ? 0.26 : 0.23);
      const headLen = isWash ? totalH * 0.44 : totalH * 0.58;
      const headRadius = phys?.lensRadiusM
        ? phys.lensRadiusM * 1.24
        : isWash
          ? Math.max(0.092, baseW * 0.42)
          : Math.max(0.082, baseW * 0.33);
      const armH = Math.max(totalH * (isWash ? 0.52 : 0.56), headLen * 0.56 + 0.055);
      const armSpread = Math.max(baseW * 0.46, headRadius + 0.044);
      const armThick = 0.042;
      const armDepthTop = 0.105;
      const armDepthBot = 0.078;
      const lensR = phys?.lensRadiusM ?? (isWash ? headRadius * 0.86 : headRadius * 0.78);
      lensRadiusM = lensR;
      const dimsKey = `${spec.category}_${baseW.toFixed(3)}_${baseD.toFixed(3)}_${totalH.toFixed(3)}_${lensR.toFixed(3)}`;
      const upperBaseH = baseH * 0.72;
      const lowerBaseH = baseH * 0.28;

      // 1. Mount + Base (instanced across matching fixtures for minimal draw calls)
      pendingParts.push({
        batchKey: `${dimsKey}:clamp`,
        node: mountGroup,
        material: this.clampMat,
        buildGeo: () => {
          const clampParts: THREE.BufferGeometry[] = [];
          clampParts.push(
            transformed(new THREE.BoxGeometry(baseW * 0.72, 0.018, 0.056), 0, -0.009, 0)
          );
          for (const cx of [-baseW * 0.26, baseW * 0.26]) {
            clampParts.push(
              transformed(new THREE.BoxGeometry(0.026, 0.028, 0.036), cx, 0.008, 0)
            );
            clampParts.push(
              transformed(
                new THREE.TorusGeometry(0.029, 0.0095, 6, 12, Math.PI * 1.55),
                cx,
                0.036,
                0,
                0,
                Math.PI * 0.5,
                -Math.PI * 0.28
              )
            );
            clampParts.push(
              transformed(new THREE.CylinderGeometry(0.0045, 0.0045, 0.036, 6), cx, 0.054, -0.024, Math.PI * 0.35, 0, 0)
            );
            clampParts.push(
              transformed(new THREE.BoxGeometry(0.034, 0.007, 0.008), cx, 0.064, -0.036)
            );
            clampParts.push(
              transformed(new THREE.CylinderGeometry(0.008, 0.008, 0.016, 6), cx * 1.15, -0.018, 0)
            );
          }
          const safetyCurve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-baseW * 0.14, -(0.02 + baseH * 0.15), -baseD * 0.46),
            new THREE.Vector3(-baseW * 0.20, 0.022, -baseD * 0.56),
            new THREE.Vector3(-baseW * 0.06, 0.072, -0.04),
            new THREE.Vector3(baseW * 0.08, 0.058, 0.03),
            new THREE.Vector3(baseW * 0.14, -(0.02 + baseH * 0.15), -baseD * 0.44),
          ]);
          clampParts.push(new THREE.TubeGeometry(safetyCurve, 12, 0.0032, 5, false));
          for (const side of [-1, 1]) {
            const hx = side * (baseW * 0.5 + 0.014);
            const hy = -(0.018 + baseH * 0.52);
            clampParts.push(
              transformed(new THREE.CylinderGeometry(0.007, 0.007, baseD * 0.46, 6), hx, hy, 0, Math.PI * 0.5, 0, 0)
            );
            clampParts.push(
              transformed(new THREE.BoxGeometry(0.018, 0.014, 0.016), side * (baseW * 0.5 + 0.006), hy, -baseD * 0.2)
            );
            clampParts.push(
              transformed(new THREE.BoxGeometry(0.018, 0.014, 0.016), side * (baseW * 0.5 + 0.006), hy, baseD * 0.2)
            );
          }
          return mergeParts(clampParts);
        },
      });

      if (spec.mount === 'hung') {
        pendingParts.push({
          batchKey: `${dimsKey}:cable`,
          node: mountGroup,
          material: this.cableMat,
          buildGeo: () => {
            const cableParts: THREE.BufferGeometry[] = [];
            const pwrCurve = new THREE.CatmullRomCurve3([
              new THREE.Vector3(-baseW * 0.22, -(0.018 + baseH * 0.42), -baseD * 0.5),
              new THREE.Vector3(-baseW * 0.26, -(0.018 + baseH * 0.52), -baseD * 0.68),
              new THREE.Vector3(-baseW * 0.22, 0.02, -baseD * 0.58),
              new THREE.Vector3(-baseW * 0.12, 0.075, -0.14),
            ]);
            const dmxCurve = new THREE.CatmullRomCurve3([
              new THREE.Vector3(baseW * 0.20, -(0.018 + baseH * 0.44), -baseD * 0.5),
              new THREE.Vector3(baseW * 0.25, -(0.018 + baseH * 0.55), -baseD * 0.66),
              new THREE.Vector3(baseW * 0.20, 0.015, -baseD * 0.54),
              new THREE.Vector3(baseW * 0.12, 0.072, -0.14),
            ]);
            cableParts.push(new THREE.TubeGeometry(pwrCurve, 10, 0.0062, 5, false));
            cableParts.push(new THREE.TubeGeometry(dmxCurve, 10, 0.0046, 5, false));
            return mergeParts(cableParts);
          },
        });
        pendingParts.push({
          batchKey: `${dimsKey}:boot`,
          node: mountGroup,
          material: this.powerConMat,
          buildGeo: () =>
            transformed(
              new THREE.CylinderGeometry(0.010, 0.011, 0.032, 8),
              -baseW * 0.22,
              -(0.018 + baseH * 0.42),
              -baseD * 0.5 - 0.015,
              Math.PI * 0.5,
              0,
              0
            ),
        });
      }

      pendingParts.push({
        batchKey: `${dimsKey}:base`,
        node: baseGroup,
        material: this.chassisMat,
        buildGeo: () => {
          const baseChassisParts: THREE.BufferGeometry[] = [
            transformed(
              new THREE.BoxGeometry(baseW, upperBaseH, baseD),
              0,
              -(0.018 + upperBaseH * 0.5),
              0
            ),
            transformed(
              new THREE.BoxGeometry(baseW * 0.9, lowerBaseH, baseD * 0.88),
              0,
              -(0.018 + upperBaseH + lowerBaseH * 0.5),
              0
            ),
          ];
          for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
              baseChassisParts.push(
                transformed(
                  new THREE.CylinderGeometry(0.018, 0.016, upperBaseH * 0.94, 6),
                  sx * (baseW * 0.5 - 0.008),
                  -(0.018 + upperBaseH * 0.5),
                  sz * (baseD * 0.5 - 0.008)
                )
              );
            }
          }
          return mergeParts(baseChassisParts);
        },
      });

      pendingParts.push({
        batchKey: `${dimsKey}:lcd`,
        node: baseGroup,
        material: this.lcdMat,
        buildGeo: () =>
          transformed(
            new THREE.PlaneGeometry(baseW * 0.28, baseH * 0.34),
            0,
            -(0.018 + upperBaseH * 0.52),
            baseD * 0.5 + 0.002
          ),
      });

      // 2. Yoke (pivots about local Y at pan bearing seam)
      yokeGroup.position.y = -(0.018 + baseH);

      pendingParts.push({
        batchKey: `${dimsKey}:yokeChassis`,
        node: yokeGroup,
        material: this.chassisMat,
        buildGeo: () => {
          const yokeChassisParts: THREE.BufferGeometry[] = [
            transformed(
              new THREE.BoxGeometry(armSpread * 2 + armThick * 0.9, 0.044, armDepthTop),
              0,
              -0.036,
              0
            ),
          ];
          for (const side of [-1, 1]) {
            const ax = side * armSpread;
            yokeChassisParts.push(
              transformed(
                new THREE.BoxGeometry(armThick * 1.15, armH * 0.46, armDepthTop * 0.96),
                ax,
                -(0.046 + armH * 0.23),
                0
              ),
              transformed(
                new THREE.BoxGeometry(armThick, armH * 0.54, armDepthBot),
                ax,
                -(0.046 + armH * 0.46 + armH * 0.27),
                0
              ),
              transformed(
                new THREE.CylinderGeometry(armDepthBot * 0.5, armDepthBot * 0.5, armThick, 12),
                ax,
                -(0.046 + armH),
                0,
                0,
                0,
                Math.PI * 0.5
              )
            );
          }
          return mergeParts(yokeChassisParts);
        },
      });

      pendingParts.push({
        batchKey: `${dimsKey}:yokeAccent`,
        node: yokeGroup,
        material: this.accentMat,
        buildGeo: () => {
          const yokeAccentParts: THREE.BufferGeometry[] = [
            transformed(new THREE.CylinderGeometry(baseW * 0.27, baseW * 0.30, 0.024, 16), 0, -0.012, 0),
          ];
          for (const side of [-1, 1]) {
            const ax = side * armSpread;
            yokeAccentParts.push(
              transformed(
                new THREE.BoxGeometry(0.008, armH * 0.62, armDepthBot * 0.62),
                ax + side * (armThick * 0.54),
                -(0.046 + armH * 0.48),
                0
              ),
              transformed(
                new THREE.CylinderGeometry(armDepthBot * 0.34, armDepthBot * 0.34, armThick + 0.022, 12),
                ax,
                -(0.046 + armH),
                0,
                0,
                0,
                Math.PI * 0.5
              )
            );
          }
          return mergeParts(yokeAccentParts);
        },
      });

      // 3. Head (pivots cleanly around X at the tilt bearing hubs!)
      headGroup.position.y = -(0.046 + armH);

      if (isWash) {
        const mainH = headLen * 0.64;
        const rearH = headLen * 0.24;
        const frontH = headLen * 0.16;
        const faceY = -(mainH * 0.5 + frontH * 0.88);
        const cellR = lensR * 0.27;
        const ringR = lensR * 0.62;

        pendingParts.push({
          batchKey: `${dimsKey}:headChassis`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            mergeParts([
              transformed(
                new THREE.CylinderGeometry(headRadius * 0.72, headRadius * 0.94, rearH, 14),
                0,
                mainH * 0.5 + rearH * 0.5,
                0
              ),
              new THREE.CylinderGeometry(headRadius * 0.98, headRadius * 1.04, mainH, 16),
            ]),
        });

        pendingParts.push({
          batchKey: `${dimsKey}:headAccent`,
          node: headGroup,
          material: this.accentMat,
          buildGeo: () => {
            const headAccentParts: THREE.BufferGeometry[] = [];
            for (let f = 0; f < 3; f++) {
              headAccentParts.push(
                transformed(
                  new THREE.CylinderGeometry(
                    headRadius * (0.86 - f * 0.06),
                    headRadius * (0.86 - f * 0.06),
                    0.01,
                    14
                  ),
                  0,
                  mainH * 0.5 + rearH * (0.25 + f * 0.28),
                  0
                )
              );
            }
            headAccentParts.push(
              transformed(
                new THREE.CylinderGeometry(0.026, 0.026, armSpread * 2 - armThick, 10),
                0,
                0,
                0,
                0,
                0,
                Math.PI * 0.5
              ),
              transformed(
                new THREE.CylinderGeometry(headRadius * 1.03, headRadius * 1.06, frontH, 16),
                0,
                -(mainH * 0.5 + frontH * 0.45),
                0
              )
            );
            return mergeParts(headAccentParts);
          },
        });

        pendingParts.push({
          batchKey: `${dimsKey}:lens`,
          node: headGroup,
          material: this.instancedLensMat,
          colorKind: 'lens',
          buildGeo: () => {
            const ledParts: THREE.BufferGeometry[] = [];
            const dome = () =>
              new THREE.SphereGeometry(cellR, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.42);
            ledParts.push(transformed(dome(), 0, faceY, 0, Math.PI, 0, 0));
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2;
              ledParts.push(
                transformed(
                  dome(),
                  Math.cos(a) * ringR,
                  faceY,
                  Math.sin(a) * ringR,
                  Math.PI,
                  0,
                  0
                )
              );
            }
            return mergeParts(ledParts);
          },
        });

        beamAnchor.position.set(0, faceY - cellR * 0.35, 0);
        beamAnchor.rotation.x = Math.PI * 0.5;
      } else {
        const rearH = headLen * 0.28;
        const midH = headLen * 0.46;
        const snoutH = headLen * 0.26;
        const snoutTopY = -midH * 0.5;
        const frontFaceY = -(midH * 0.5 + snoutH);

        pendingParts.push({
          batchKey: `${dimsKey}:headChassis`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            mergeParts([
              transformed(
                new THREE.CylinderGeometry(headRadius * 0.68, headRadius * 0.96, rearH, 14),
                0,
                midH * 0.5 + rearH * 0.5,
                0
              ),
              new THREE.CylinderGeometry(headRadius, headRadius * 0.97, midH, 16),
              new THREE.BoxGeometry(headRadius * 1.98, midH * 0.82, headRadius * 1.15),
              transformed(
                new THREE.CylinderGeometry(headRadius * 0.95, headRadius * 0.88, snoutH, 16),
                0,
                snoutTopY - snoutH * 0.5,
                0
              ),
            ]),
        });

        pendingParts.push({
          batchKey: `${dimsKey}:headAccent`,
          node: headGroup,
          material: this.accentMat,
          buildGeo: () => {
            const headAccentParts: THREE.BufferGeometry[] = [];
            for (let f = 0; f < 4; f++) {
              const frac = (f + 0.5) / 4;
              const rFin = headRadius * (0.98 - frac * 0.22);
              headAccentParts.push(
                transformed(
                  new THREE.CylinderGeometry(rFin, rFin, 0.009, 14),
                  0,
                  midH * 0.5 + rearH * frac,
                  0
                )
              );
            }
            headAccentParts.push(
              transformed(
                new THREE.CylinderGeometry(0.024, 0.024, armSpread * 2 - armThick, 10),
                0,
                0,
                0,
                0,
                0,
                Math.PI * 0.5
              ),
              transformed(
                new THREE.TorusGeometry(headRadius * 0.82, 0.013, 8, 20),
                0,
                frontFaceY + 0.004,
                0,
                Math.PI * 0.5,
                0,
                0
              ),
              transformed(
                new THREE.CylinderGeometry(headRadius * 0.92, headRadius * 0.90, 0.022, 16),
                0,
                frontFaceY + 0.014,
                0
              )
            );
            return mergeParts(headAccentParts);
          },
        });

        pendingParts.push({
          batchKey: `${dimsKey}:lens`,
          node: headGroup,
          material: this.instancedLensMat,
          colorKind: 'lens',
          buildGeo: () =>
            transformed(
              new THREE.SphereGeometry(lensR, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.34),
              0,
              frontFaceY + lensR * 0.54,
              0,
              Math.PI,
              0,
              0
            ),
        });

        beamAnchor.position.set(0, frontFaceY - 0.012, 0);
        beamAnchor.rotation.x = Math.PI * 0.5;
      }

      const maxReach = Math.max(armSpread + armThick, baseW * 0.54);
      const bottomY = -(0.018 + baseH + 0.046 + armH + headLen * 0.55);
      bbMinX = -maxReach - 0.03;
      bbMaxX = maxReach + 0.03;
      bbMinY = bottomY - 0.03;
      bbMaxY = 0.045;
      bbMinZ = -Math.max(baseD * 0.54, headRadius) - 0.03;
      bbMaxZ = Math.max(baseD * 0.54, headRadius) + 0.03;
    } else if (spec.category === 'uplight') {
      const r = phys?.widthM ? phys.widthM * 0.5 : 0.115;
      const h = phys?.heightM ?? 0.165;
      const upLensR = phys?.lensRadiusM ?? r * 0.82;
      lensRadiusM = upLensR;
      const cellR = upLensR * 0.26;
      const ringR = upLensR * 0.58;
      const faceY = -(h + 0.015);
      const dimsKey = `uplight_${r.toFixed(3)}_${h.toFixed(3)}_${upLensR.toFixed(3)}`;

      pendingParts.push(
        {
          batchKey: `${dimsKey}:chassis`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            mergeParts([
              transformed(new THREE.CylinderGeometry(r * 0.88, r, h * 0.78, 8), 0, -(h * 0.39 + 0.016), 0),
            ]),
        },
        {
          batchKey: `${dimsKey}:accent`,
          node: headGroup,
          material: this.accentMat,
          buildGeo: () => {
            const accentParts: THREE.BufferGeometry[] = [
              transformed(new THREE.CylinderGeometry(r * 1.02, r * 0.98, h * 0.24, 8), 0, -(h * 0.88 + 0.016), 0),
            ];
            for (let f = 0; f < 3; f++) {
              accentParts.push(
                transformed(
                  new THREE.CylinderGeometry(r * (0.82 - f * 0.12), r * (0.82 - f * 0.12), 0.008, 8),
                  0,
                  -(0.02 + f * 0.014),
                  0
                )
              );
            }
            for (const side of [-1, 1]) {
              accentParts.push(
                transformed(
                  new THREE.CylinderGeometry(0.018, 0.018, 0.022, 8),
                  side * (r + 0.028),
                  -(h * 0.55 + 0.008),
                  0,
                  0,
                  0,
                  Math.PI * 0.5
                )
              );
            }
            return mergeParts(accentParts);
          },
        },
        {
          batchKey: `${dimsKey}:bracket`,
          node: headGroup,
          material: this.clampMat,
          buildGeo: () => {
            const bracketParts: THREE.BufferGeometry[] = [
              transformed(new THREE.BoxGeometry(r * 2.28, 0.016, 0.036), 0, -0.008, 0),
            ];
            for (const side of [-1, 1]) {
              bracketParts.push(
                transformed(
                  new THREE.BoxGeometry(0.014, h * 0.62, 0.032),
                  side * (r + 0.014),
                  -(h * 0.31 + 0.008),
                  0
                )
              );
            }
            return mergeParts(bracketParts);
          },
        }
      );

      const multiCells = spec.pixelCount && spec.pixelCount > 1 ? Math.min(64, spec.pixelCount) : 0;
      if (multiCells >= 2) {
        const ringCellR = Math.min(cellR, (Math.PI * ringR) / Math.max(multiCells, 6) * 0.85);
        for (let i = 0; i < multiCells; i++) {
          const idx = spec.pixelReverse ? multiCells - 1 - i : i;
          const pm = new THREE.MeshBasicMaterial({
            color: 0x0e1420,
            toneMapped: false,
          });
          pixelMaterials.push(pm);
          const a = -Math.PI * 0.5 + (idx / multiCells) * Math.PI * 2;
          const localMat = new THREE.Matrix4().makeTranslation(
            Math.cos(a) * ringR,
            faceY,
            Math.sin(a) * ringR
          );
          pendingParts.push({
            batchKey: `${dimsKey}:ringCell_${multiCells}`,
            node: headGroup,
            material: this.instancedPixelMat,
            localMatrix: localMat,
            colorKind: 'pixel',
            pixelIndex: i,
            buildGeo: () => new THREE.CylinderGeometry(ringCellR, ringCellR * 0.9, 0.008, 10),
          });
        }
      } else {
        pendingParts.push({
          batchKey: `${dimsKey}:lens`,
          node: headGroup,
          material: this.instancedLensMat,
          colorKind: 'lens',
          buildGeo: () => {
            const ledParts: THREE.BufferGeometry[] = [];
            const ledCell = () => new THREE.CylinderGeometry(cellR, cellR * 0.9, 0.008, 10);
            ledParts.push(transformed(ledCell(), 0, faceY, 0));
            for (let k = 0; k < 6; k++) {
              const a = (k / 6) * Math.PI * 2;
              ledParts.push(
                transformed(ledCell(), Math.cos(a) * ringR, faceY, Math.sin(a) * ringR)
              );
            }
            return mergeParts(ledParts);
          },
        });
      }

      beamAnchor.position.set(0, faceY - 0.008, 0);
      beamAnchor.rotation.x = Math.PI * 0.5;

      bbMinX = -(r + 0.045);
      bbMaxX = r + 0.045;
      bbMinY = -(h + 0.03);
      bbMaxY = 0.02;
      bbMinZ = -(r + 0.03);
      bbMaxZ = r + 0.03;
    } else if (spec.category === 'strobe') {
      const w = phys?.widthM ?? 0.46;
      const h = phys?.depthM ?? 0.13;
      const d = phys?.heightM ?? 0.14;
      lensRadiusM = Math.max(w, d) * 0.34;
      const dimsKey = `strobe_${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}`;

      pendingParts.push(
        {
          batchKey: `${dimsKey}:chassis`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            mergeParts([
              transformed(new THREE.BoxGeometry(w, h * 0.86, d), 0, -(h * 0.43 + 0.018), 0),
            ]),
        },
        {
          batchKey: `${dimsKey}:accent`,
          node: headGroup,
          material: this.accentMat,
          buildGeo: () => {
            const accentParts: THREE.BufferGeometry[] = [];
            const finCount = 6;
            for (let f = 0; f < finCount; f++) {
              const fx = -w * 0.42 + (f / (finCount - 1)) * w * 0.84;
              accentParts.push(
                transformed(new THREE.BoxGeometry(0.012, 0.018, d * 0.88), fx, -0.014, 0)
              );
            }
            accentParts.push(
              transformed(new THREE.BoxGeometry(w * 1.02, h * 0.2, d * 1.03), 0, -(h * 0.92 + 0.018), 0)
            );
            return mergeParts(accentParts);
          },
        },
        {
          batchKey: `${dimsKey}:bracket`,
          node: headGroup,
          material: this.clampMat,
          buildGeo: () => {
            const bracketParts: THREE.BufferGeometry[] = [
              transformed(new THREE.BoxGeometry(w + 0.06, 0.016, 0.034), 0, -0.008, 0),
            ];
            for (const side of [-1, 1]) {
              bracketParts.push(
                transformed(new THREE.BoxGeometry(0.014, h * 0.6, 0.032), side * (w * 0.5 + 0.024), -(h * 0.3 + 0.008), 0)
              );
            }
            return mergeParts(bracketParts);
          },
        },
        {
          batchKey: `${dimsKey}:lens`,
          node: headGroup,
          material: this.instancedLensMat,
          colorKind: 'lens',
          buildGeo: () =>
            transformed(
              new THREE.PlaneGeometry(w * 0.9, d * 0.7),
              0,
              -(h + 0.022),
              0,
              Math.PI * 0.5,
              0,
              0
            ),
        }
      );

      beamAnchor.position.set(0, -(h + 0.026), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;

      bbMinX = -(w * 0.5 + 0.04);
      bbMaxX = w * 0.5 + 0.04;
      bbMinY = -(h + 0.035);
      bbMaxY = 0.02;
      bbMinZ = -(d * 0.5 + 0.03);
      bbMaxZ = d * 0.5 + 0.03;
    } else {
      const cellCount = Math.max(1, Math.min(64, spec.pixelCount ?? 8));
      const shape = spec.pixelShape ?? 'bar';
      if (shape === 'tube') {
        // 360-degree vertical LED tube (e.g. Astera Titan) with glowing cylinder segments
        const tubeLen = Math.max(0.5, phys?.heightM ?? phys?.widthM ?? 1.04);
        const tubeRadius = Math.max(0.018, Math.min(0.045, (phys?.depthM ?? 0.044) * 0.5));
        const usableLen = tubeLen - 0.08;
        const segLen = usableLen / cellCount;
        const dimsKey = `pixeltube_${cellCount}_${tubeLen.toFixed(3)}_${tubeRadius.toFixed(3)}`;

        pendingParts.push({
          batchKey: `${dimsKey}:caps`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            mergeParts([
              transformed(new THREE.CylinderGeometry(tubeRadius * 1.12, tubeRadius * 1.12, 0.04, 12), 0, -0.02, 0),
              transformed(new THREE.CylinderGeometry(tubeRadius * 1.12, tubeRadius * 1.12, 0.04, 12), 0, -(tubeLen - 0.02), 0),
            ]),
        });

        for (let i = 0; i < cellCount; i++) {
          const idx = spec.pixelReverse ? cellCount - 1 - i : i;
          const pm = new THREE.MeshBasicMaterial({
            color: 0x0e1420,
            toneMapped: false,
          });
          pixelMaterials.push(pm);
          const cy = -(0.04 + (idx + 0.5) * segLen);
          const localMat = new THREE.Matrix4().makeTranslation(0, cy, 0);
          pendingParts.push({
            batchKey: `${dimsKey}:tubeCell`,
            node: headGroup,
            material: this.instancedPixelMat,
            localMatrix: localMat,
            colorKind: 'pixel',
            pixelIndex: i,
            buildGeo: () => new THREE.CylinderGeometry(tubeRadius, tubeRadius, segLen * 0.94, 12),
          });
        }

        lensRadiusM = tubeRadius * 1.4;
        beamAnchor.position.set(0, -tubeLen * 0.5, 0);
        beamAnchor.rotation.x = Math.PI * 0.5;
        bbMinX = -(tubeRadius + 0.03);
        bbMaxX = tubeRadius + 0.03;
        bbMinY = -(tubeLen + 0.02);
        bbMaxY = 0.02;
        bbMinZ = -(tubeRadius + 0.03);
        bbMaxZ = tubeRadius + 0.03;
      } else if (shape === 'ring') {
        // Multi-cell halo / uplight ring
        const outerR = Math.max(0.10, (phys?.widthM ?? 0.24) * 0.5);
        const bodyH = Math.max(0.06, phys?.depthM ?? 0.11);
        const ringR = outerR * 0.72;
        const cellR = Math.max(0.012, Math.min(outerR * 0.22, (Math.PI * ringR) / Math.max(cellCount, 6) * 0.8));
        const dimsKey = `pixelring_${cellCount}_${outerR.toFixed(3)}_${bodyH.toFixed(3)}`;

        pendingParts.push({
          batchKey: `${dimsKey}:chassis`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            transformed(new THREE.CylinderGeometry(outerR, outerR * 0.94, bodyH, 16), 0, -(bodyH * 0.5 + 0.01), 0),
        });

        for (let i = 0; i < cellCount; i++) {
          const idx = spec.pixelReverse ? cellCount - 1 - i : i;
          const pm = new THREE.MeshBasicMaterial({
            color: 0x0e1420,
            toneMapped: false,
          });
          pixelMaterials.push(pm);
          const a = -Math.PI * 0.5 + (idx / cellCount) * Math.PI * 2;
          const localMat = new THREE.Matrix4().makeTranslation(
            Math.cos(a) * ringR,
            -(bodyH + 0.014),
            Math.sin(a) * ringR
          );
          pendingParts.push({
            batchKey: `${dimsKey}:ringCell`,
            node: headGroup,
            material: this.instancedPixelMat,
            localMatrix: localMat,
            colorKind: 'pixel',
            pixelIndex: i,
            buildGeo: () => new THREE.CylinderGeometry(cellR, cellR * 0.9, 0.008, 10),
          });
        }

        lensRadiusM = outerR * 0.85;
        beamAnchor.position.set(0, -(bodyH + 0.02), 0);
        beamAnchor.rotation.x = Math.PI * 0.5;
        bbMinX = -(outerR + 0.03);
        bbMaxX = outerR + 0.03;
        bbMinY = -(bodyH + 0.03);
        bbMaxY = 0.02;
        bbMinZ = -(outerR + 0.03);
        bbMaxZ = outerR + 0.03;
      } else if (shape === 'grid') {
        // 2D LED matrix panel (cols x rows)
        const cols = spec.pixelCols && spec.pixelCols > 0 ? spec.pixelCols : Math.ceil(Math.sqrt(cellCount));
        const rows = spec.pixelRows && spec.pixelRows > 0 ? spec.pixelRows : Math.ceil(cellCount / cols);
        const panelW = Math.max(0.24, phys?.widthM ?? 0.52);
        const panelD = Math.max(0.24, phys?.heightM ?? 0.52);
        const panelThick = Math.max(0.06, phys?.depthM ?? 0.09);
        const cellW = (panelW - 0.06) / cols;
        const cellD = (panelD - 0.06) / rows;
        const dimsKey = `pixelgrid_${cols}x${rows}_${panelW.toFixed(3)}_${panelD.toFixed(3)}`;

        pendingParts.push({
          batchKey: `${dimsKey}:chassis`,
          node: headGroup,
          material: this.chassisMat,
          buildGeo: () =>
            transformed(new THREE.BoxGeometry(panelW, panelThick, panelD), 0, -(panelThick * 0.5 + 0.012), 0),
        });

        for (let i = 0; i < cellCount; i++) {
          const idx = spec.pixelReverse ? cellCount - 1 - i : i;
          const row = Math.floor(idx / cols);
          let col = idx % cols;
          if (spec.pixelSerpentine && row % 2 === 1) col = cols - 1 - col;
          const pm = new THREE.MeshBasicMaterial({
            color: 0x0e1420,
            toneMapped: false,
          });
          pixelMaterials.push(pm);
          const cx = -panelW * 0.5 + 0.03 + (col + 0.5) * cellW;
          const cz = -panelD * 0.5 + 0.03 + (row + 0.5) * cellD;
          const localMat = new THREE.Matrix4().makeRotationX(Math.PI * 0.5);
          localMat.setPosition(cx, -(panelThick + 0.014), cz);
          pendingParts.push({
            batchKey: `${dimsKey}:gridCell`,
            node: headGroup,
            material: this.instancedPixelMat,
            localMatrix: localMat,
            colorKind: 'pixel',
            pixelIndex: i,
            buildGeo: () => new THREE.PlaneGeometry(cellW * 0.82, cellD * 0.82),
          });
        }

        lensRadiusM = Math.max(panelW, panelD) * 0.45;
        beamAnchor.position.set(0, -(panelThick + 0.02), 0);
        beamAnchor.rotation.x = Math.PI * 0.5;
        bbMinX = -(panelW * 0.5 + 0.03);
        bbMaxX = panelW * 0.5 + 0.03;
        bbMinY = -(panelThick + 0.03);
        bbMaxY = 0.02;
        bbMinZ = -(panelD * 0.5 + 0.03);
        bbMaxZ = panelD * 0.5 + 0.03;
      } else {
        const barLen = phys?.widthM ?? 1.08;
        const barThick = phys?.depthM ?? 0.1;
        const barDepth = phys?.heightM ?? 0.1;
        const cellW = (barLen - 0.06) / cellCount;
        const dimsKey = `pixelbar_${cellCount}_${barLen.toFixed(3)}_${barThick.toFixed(3)}_${barDepth.toFixed(3)}`;

        pendingParts.push(
          {
            batchKey: `${dimsKey}:chassis`,
            node: headGroup,
            material: this.chassisMat,
            buildGeo: () =>
              mergeParts([
                transformed(new THREE.BoxGeometry(barLen, barThick * 0.88, barDepth), 0, -(barThick * 0.44 + 0.012), 0),
              ]),
          },
          {
            batchKey: `${dimsKey}:accent`,
            node: headGroup,
            material: this.accentMat,
            buildGeo: () => {
              const accentParts: THREE.BufferGeometry[] = [];
              for (const side of [-1, 1]) {
                accentParts.push(
                  transformed(new THREE.BoxGeometry(0.024, barThick * 1.04, barDepth * 1.06), side * (barLen * 0.5), -(barThick * 0.5 + 0.012), 0),
                  transformed(new THREE.BoxGeometry(0.04, 0.016, barDepth * 1.25), side * (barLen * 0.36), -0.008, 0)
                );
              }
              for (let i = 0; i <= cellCount; i++) {
                const bx = -barLen * 0.5 + 0.03 + i * cellW;
                accentParts.push(
                  transformed(new THREE.BoxGeometry(0.01, 0.016, barDepth * 0.88), bx, -(barThick + 0.006), 0)
                );
              }
              return mergeParts(accentParts);
            },
          }
        );

        for (let i = 0; i < cellCount; i++) {
          const idx = spec.pixelReverse ? cellCount - 1 - i : i;
          const pm = new THREE.MeshBasicMaterial({
            color: 0x0e1420,
            toneMapped: false,
          });
          pixelMaterials.push(pm);
          const cx = -barLen * 0.5 + 0.03 + (idx + 0.5) * cellW;
          const localMat = new THREE.Matrix4().makeRotationX(Math.PI * 0.5);
          localMat.setPosition(cx, -(barThick + 0.012), 0);
          pendingParts.push({
            batchKey: `${dimsKey}:pixelCell`,
            node: headGroup,
            material: this.instancedPixelMat,
            localMatrix: localMat,
            colorKind: 'pixel',
            pixelIndex: i,
            buildGeo: () =>
              new THREE.PlaneGeometry(cellW * 0.82, barDepth * 0.72),
          });
        }

        lensRadiusM = Math.max(barThick, barDepth) * 0.6;
        beamAnchor.position.set(0, -(barThick + 0.018), 0);
        beamAnchor.rotation.x = Math.PI * 0.5;

        bbMinX = -(barLen * 0.5 + 0.03);
        bbMaxX = barLen * 0.5 + 0.03;
        bbMinY = -(barThick + 0.03);
        bbMaxY = 0.02;
        bbMinZ = -(barDepth * 0.5 + 0.03);
        bbMaxZ = barDepth * 0.5 + 0.03;
      }
    }

    // Crisp front arrow indicator along local +Z (shown in Setup mode)
    const arrowGeo = this.trackGeo(new THREE.ConeGeometry(0.06, 0.18, 3));
    arrowGeo.rotateX(Math.PI * 0.5);
    const frontArrow = new THREE.Mesh(arrowGeo, this.frontArrowMat);
    frontArrow.position.set(0, -0.1, bbMaxZ + 0.14);
    frontArrow.visible = false;
    root.add(frontArrow);

    // Professional 3D CAD corner-bracket selection outline hugging the fixture body
    const bracketGeo = this.trackGeo(
      createCornerBracketGeometry(bbMinX, bbMaxX, bbMinY, bbMaxY, bbMinZ, bbMaxZ)
    );
    const selectionOutline = new THREE.LineSegments(bracketGeo, this.selectLineMat);
    selectionOutline.visible = false;
    selectionOutline.renderOrder = 999;
    root.add(selectionOutline);

    root.traverse((obj) => {
      obj.userData.fixtureKey = pickKey;
    });

    let labelEl: HTMLDivElement | null = null;
    if (this.labelsContainer) {
      labelEl = document.createElement('div');
      labelEl.className = 'viz-label';
      labelEl.textContent = spec.name;
      labelEl.style.display = 'none';
      this.labelsContainer.appendChild(labelEl);
    }

    return {
      key,
      spec,
      root,
      mountGroup,
      baseGroup,
      yokeGroup,
      headGroup,
      frontArrow,
      lensMesh: lensMesh!,
      lensMaterial,
      pixelMaterials,
      beamAnchor,
      selectionOutline,
      currentState: createDefaultFixtureState(),
      worldPos: new THREE.Vector3(),
      worldDir: new THREE.Vector3(0, -1, 0),
      worldRight: new THREE.Vector3(1, 0, 0),
      lensRadiusM,
      gdtfAxes,
      usingGdtf,
      strobePhase: 0,
      poseDirty: true,
      labelEl,
      pendingParts,
      lensBatch: null,
      pixelBatches: [],
    };
  }

  private syncWorldBasis(fx: FixtureInstance, forceDirty: boolean): void {
    const m = fx.beamAnchor.matrixWorld;
    const e = m.elements;
    this.tmpPos.set(e[12], e[13], e[14]);
    this.tmpDir.set(e[8], e[9], e[10]).normalize();
    this.tmpRight.set(e[0], e[1], e[2]).normalize();

    if (
      forceDirty ||
      fx.worldPos.distanceToSquared(this.tmpPos) > EPS_POS * EPS_POS ||
      fx.worldDir.distanceToSquared(this.tmpDir) > EPS_DIR * EPS_DIR ||
      fx.worldRight.distanceToSquared(this.tmpRight) > EPS_DIR * EPS_DIR
    ) {
      fx.worldPos.copy(this.tmpPos);
      fx.worldDir.copy(this.tmpDir);
      fx.worldRight.copy(this.tmpRight);
      fx.poseDirty = true;
    }
  }
}
