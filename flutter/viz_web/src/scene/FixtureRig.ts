import * as THREE from 'three';
import {
  createDefaultFixtureState,
  fixtureKeyString,
  type FixtureDynamicState,
  type FixtureKey,
  type FixturePosePatch,
  type FixtureSpec,
  type LabelMode,
  type QualityTier,
} from '../protocol';
import {
  computeAxisRotationQuaternion,
  GdtfFixtureAssetCache,
  hasUsableGdtfGeometry,
  type GdtfAxisBinding,
} from './GdtfFixtureBuilder';
import type { VenuePbrAssetCache } from './VenueMaterials';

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

  private readonly chassisMat: THREE.MeshStandardMaterial;
  private readonly accentMat: THREE.MeshStandardMaterial;
  private readonly clampMat: THREE.MeshStandardMaterial;
  private readonly cableMat: THREE.MeshStandardMaterial;
  private readonly powerConMat: THREE.MeshStandardMaterial;
  private readonly lcdMat: THREE.MeshBasicMaterial;
  private readonly selectLineMat: THREE.LineBasicMaterial;
  private readonly frontArrowMat: THREE.MeshBasicMaterial;
  private readonly opticalLensTex: THREE.CanvasTexture | null;
  private readonly fixtureGeometries: THREE.BufferGeometry[] = [];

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
  }

  public loadFixtures(specs: FixtureSpec[]): void {
    this.rigGeneration++;
    this.clearFixtures();
    for (const spec of specs) {
      const instance = this.buildFixture(spec);
      instance.frontArrow.visible = this.setupMode && this.selectedKeys.has(instance.key);
      instance.root.visible = !spec.hiddenByRig;
      this.fixtures.push(instance);
      this.byKey.set(instance.key, instance);
      this.group.add(instance.root);
    }
    this.group.updateMatrixWorld(true);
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
        fx.root.visible = !patch.hiddenByRig;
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

  public setOverlaysVisibleForReflection(visible: boolean): void {
    for (const fx of this.fixtures) {
      const sel = this.selectedKeys.has(fx.key);
      fx.selectionOutline.visible = visible && sel;
      fx.frontArrow.visible = visible && this.setupMode && sel;
    }
  }

  public getPickableObjects(): THREE.Object3D[] {
    return this.fixtures.filter((f) => f.root.visible).map((f) => f.root);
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
          if (effDim > 0.005) {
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
    for (const fx of this.fixtures) {
      if (!fx.root.visible) continue;
      this.syncWorldBasis(fx, snap);
    }
  }

  public updateLabels(
    camera: THREE.Camera,
    viewportWidth: number,
    viewportHeight: number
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
      item.el.style.left = `${item.x.toFixed(1)}px`;
      item.el.style.top = `${py.toFixed(1)}px`;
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
    this.opticalLensTex?.dispose();
  }

  private clearFixtures(): void {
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
    let lensMesh: THREE.Mesh;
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

      // 1. Mount + Base (merged per material for clean silhouette & minimal draw calls)
      const clampParts: THREE.BufferGeometry[] = [];
      // Omega quick-lock bracket bar + quarter-turn camlock pins
      clampParts.push(
        transformed(new THREE.BoxGeometry(baseW * 0.72, 0.018, 0.056), 0, -0.009, 0)
      );
      for (const cx of [-baseW * 0.26, baseW * 0.26]) {
        // Forged dual trigger C-clamps gripping overhead truss chord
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
        // Clamp wingnut T-handle tightening bolt
        clampParts.push(
          transformed(new THREE.CylinderGeometry(0.0045, 0.0045, 0.036, 6), cx, 0.054, -0.024, Math.PI * 0.35, 0, 0)
        );
        clampParts.push(
          transformed(new THREE.BoxGeometry(0.034, 0.007, 0.008), cx, 0.064, -0.036)
        );
        // Quick-lock omega camlock thumb pin
        clampParts.push(
          transformed(new THREE.CylinderGeometry(0.008, 0.008, 0.016, 6), cx * 1.15, -0.018, 0)
        );
      }
      // Braided steel safety bond cable looping from rear anchor eye up over truss chord
      const safetyCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-baseW * 0.14, -(0.02 + baseH * 0.15), -baseD * 0.46),
        new THREE.Vector3(-baseW * 0.20, 0.022, -baseD * 0.56),
        new THREE.Vector3(-baseW * 0.06, 0.072, -0.04),
        new THREE.Vector3(baseW * 0.08, 0.058, 0.03),
        new THREE.Vector3(baseW * 0.14, -(0.02 + baseH * 0.15), -baseD * 0.44),
      ]);
      clampParts.push(new THREE.TubeGeometry(safetyCurve, 12, 0.0032, 5, false));

      // Side carrying handles on base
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
      const clampMesh = new THREE.Mesh(this.trackGeo(mergeParts(clampParts)), this.clampMat);
      mountGroup.add(clampMesh);

      // Rigged powerCON + 5-pin DMX jumper whips curving cleanly from rear I/O panel up into truss
      if (spec.mount === 'hung') {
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
        const cableMesh = new THREE.Mesh(this.trackGeo(mergeParts(cableParts)), this.cableMat);
        mountGroup.add(cableMesh);

        // powerCON blue connector boot at rear panel socket
        const bootGeo = this.trackGeo(new THREE.CylinderGeometry(0.010, 0.011, 0.032, 8));
        bootGeo.rotateX(Math.PI * 0.5);
        const bootMesh = new THREE.Mesh(bootGeo, this.powerConMat);
        bootMesh.position.set(-baseW * 0.22, -(0.018 + baseH * 0.42), -baseD * 0.5 - 0.015);
        mountGroup.add(bootMesh);
      }

      // Sculpted two-tier base chassis (upper box + tapered lower shroud)
      const baseChassisParts: THREE.BufferGeometry[] = [];
      const upperBaseH = baseH * 0.72;
      const lowerBaseH = baseH * 0.28;
      baseChassisParts.push(
        transformed(
          new THREE.BoxGeometry(baseW, upperBaseH, baseD),
          0,
          -(0.018 + upperBaseH * 0.5),
          0
        )
      );
      baseChassisParts.push(
        transformed(
          new THREE.BoxGeometry(baseW * 0.9, lowerBaseH, baseD * 0.88),
          0,
          -(0.018 + upperBaseH + lowerBaseH * 0.5),
          0
        )
      );
      // Corner chamfers / protective bumpers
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
      const baseMesh = new THREE.Mesh(
        this.trackGeo(mergeParts(baseChassisParts)),
        this.chassisMat
      );
      baseGroup.add(baseMesh);

      // Front (+Z) backlit OLED menu screen so fixture orientation is always obvious
      const lcdGeo = this.trackGeo(new THREE.PlaneGeometry(baseW * 0.28, baseH * 0.34));
      const lcd = new THREE.Mesh(lcdGeo, this.lcdMat);
      lcd.position.set(0, -(0.018 + upperBaseH * 0.52), baseD * 0.5 + 0.002);
      baseGroup.add(lcd);

      // 2. Yoke (pivots about local Y at pan bearing seam)
      yokeGroup.position.y = -(0.018 + baseH);
      const headLen = isWash ? totalH * 0.44 : totalH * 0.58;
      const headRadius = phys?.lensRadiusM
        ? phys.lensRadiusM * 1.24
        : isWash
          ? Math.max(0.092, baseW * 0.42)
          : Math.max(0.082, baseW * 0.33);
      // Ensure yoke arms give full tilt clearance around the head rear cap
      const armH = Math.max(totalH * (isWash ? 0.52 : 0.56), headLen * 0.56 + 0.055);
      const armSpread = Math.max(baseW * 0.46, headRadius + 0.044);
      const armThick = 0.042;
      const armDepthTop = 0.105;
      const armDepthBot = 0.078;

      const yokeChassisParts: THREE.BufferGeometry[] = [];
      const yokeAccentParts: THREE.BufferGeometry[] = [];

      // Pan bearing collar
      yokeAccentParts.push(
        transformed(new THREE.CylinderGeometry(baseW * 0.27, baseW * 0.30, 0.024, 16), 0, -0.012, 0)
      );
      // Sculpted yoke saddle crossbar
      yokeChassisParts.push(
        transformed(
          new THREE.BoxGeometry(armSpread * 2 + armThick * 0.9, 0.044, armDepthTop),
          0,
          -0.036,
          0
        )
      );
      // Contoured tapered yoke arms (upper shoulder + lower tapered limb + rounded tilt endcap)
      for (const side of [-1, 1]) {
        const ax = side * armSpread;
        // Upper shoulder section
        yokeChassisParts.push(
          transformed(
            new THREE.BoxGeometry(armThick * 1.15, armH * 0.46, armDepthTop * 0.96),
            ax,
            -(0.046 + armH * 0.23),
            0
          )
        );
        // Lower arm limb tapering toward tilt pivot
        yokeChassisParts.push(
          transformed(
            new THREE.BoxGeometry(armThick, armH * 0.54, armDepthBot),
            ax,
            -(0.046 + armH * 0.46 + armH * 0.27),
            0
          )
        );
        // Rounded cylindrical tilt-pivot endcap
        yokeChassisParts.push(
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
        // Machined outer side accent trim plate & circular tilt bearing hub
        yokeAccentParts.push(
          transformed(
            new THREE.BoxGeometry(0.008, armH * 0.62, armDepthBot * 0.62),
            ax + side * (armThick * 0.54),
            -(0.046 + armH * 0.48),
            0
          )
        );
        yokeAccentParts.push(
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

      yokeGroup.add(
        new THREE.Mesh(this.trackGeo(mergeParts(yokeChassisParts)), this.chassisMat),
        new THREE.Mesh(this.trackGeo(mergeParts(yokeAccentParts)), this.accentMat)
      );

      // 3. Head (pivots cleanly around X at the tilt bearing hubs!)
      headGroup.position.y = -(0.046 + armH);

      const headChassisParts: THREE.BufferGeometry[] = [];
      const headAccentParts: THREE.BufferGeometry[] = [];

      if (isWash) {
        // Compact, wider, chunky multi-LED wash head silhouette
        const mainH = headLen * 0.64;
        const rearH = headLen * 0.24;
        const frontH = headLen * 0.16;

        // Rear tapered heatsink cap (+Y side)
        headChassisParts.push(
          transformed(
            new THREE.CylinderGeometry(headRadius * 0.72, headRadius * 0.94, rearH, 14),
            0,
            mainH * 0.5 + rearH * 0.5,
            0
          )
        );
        // 3 radial cooling fins on rear cap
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
        // Main wide wash drum
        headChassisParts.push(
          new THREE.CylinderGeometry(headRadius * 0.98, headRadius * 1.04, mainH, 16)
        );
        // Side tilt-axle bosses connecting head cleanly to yoke bearings
        headAccentParts.push(
          transformed(
            new THREE.CylinderGeometry(0.026, 0.026, armSpread * 2 - armThick, 10),
            0,
            0,
            0,
            0,
            0,
            Math.PI * 0.5
          )
        );
        // Recessed metallic front shroud bezel (-Y side)
        headAccentParts.push(
          transformed(
            new THREE.CylinderGeometry(headRadius * 1.03, headRadius * 1.06, frontH, 16),
            0,
            -(mainH * 0.5 + frontH * 0.45),
            0
          )
        );

        headGroup.add(
          new THREE.Mesh(this.trackGeo(mergeParts(headChassisParts)), this.chassisMat),
          new THREE.Mesh(this.trackGeo(mergeParts(headAccentParts)), this.accentMat)
        );

        // Multi-LED 7-optic wash face (1 center + 6 ring LED domes sharing lensMaterial)
        const faceY = -(mainH * 0.5 + frontH * 0.88);
        const lensR = phys?.lensRadiusM ?? headRadius * 0.86;
        lensRadiusM = lensR;
        const cellR = lensR * 0.27;
        const ringR = lensR * 0.62;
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
        lensMesh = new THREE.Mesh(this.trackGeo(mergeParts(ledParts)), lensMaterial);
        headGroup.add(lensMesh);

        beamAnchor.position.set(0, faceY - cellR * 0.35, 0);
        beamAnchor.rotation.x = Math.PI * 0.5;
      } else {
        // Sculpted beam / spot / hybrid moving-head optical barrel
        const rearH = headLen * 0.28;
        const midH = headLen * 0.46;
        const snoutH = headLen * 0.26;
        const snoutTopY = -midH * 0.5;
        const frontFaceY = -(midH * 0.5 + snoutH);

        // Tapered rear lamp/heatsink housing (+Y side)
        headChassisParts.push(
          transformed(
            new THREE.CylinderGeometry(headRadius * 0.68, headRadius * 0.96, rearH, 14),
            0,
            midH * 0.5 + rearH * 0.5,
            0
          )
        );
        // 4 machined cooling fin rings wrapping the rear cap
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

        // Main optical shell + sleek side cheek cowls
        headChassisParts.push(
          new THREE.CylinderGeometry(headRadius, headRadius * 0.97, midH, 16)
        );
        headChassisParts.push(
          new THREE.BoxGeometry(headRadius * 1.98, midH * 0.82, headRadius * 1.15)
        );

        // Side tilt-axle spindle connecting head to yoke bearing hubs
        headAccentParts.push(
          transformed(
            new THREE.CylinderGeometry(0.024, 0.024, armSpread * 2 - armThick, 10),
            0,
            0,
            0,
            0,
            0,
            Math.PI * 0.5
          )
        );

        // Stepped front optical snout (-Y side)
        headChassisParts.push(
          transformed(
            new THREE.CylinderGeometry(headRadius * 0.95, headRadius * 0.88, snoutH, 16),
            0,
            snoutTopY - snoutH * 0.5,
            0
          )
        );

        // Machined brushed-metal front lens bezel ring + outer collar
        headAccentParts.push(
          transformed(
            new THREE.TorusGeometry(headRadius * 0.82, 0.013, 8, 20),
            0,
            frontFaceY + 0.004,
            0,
            Math.PI * 0.5,
            0,
            0
          )
        );
        headAccentParts.push(
          transformed(
            new THREE.CylinderGeometry(headRadius * 0.92, headRadius * 0.90, 0.022, 16),
            0,
            frontFaceY + 0.014,
            0
          )
        );

        headGroup.add(
          new THREE.Mesh(this.trackGeo(mergeParts(headChassisParts)), this.chassisMat),
          new THREE.Mesh(this.trackGeo(mergeParts(headAccentParts)), this.accentMat)
        );

        // Convex glowing glass lens dome recessed inside the front bezel
        const lensR = phys?.lensRadiusM ?? headRadius * 0.78;
        lensRadiusM = lensR;
        const domeGeo = transformed(
          new THREE.SphereGeometry(lensR, 18, 8, 0, Math.PI * 2, 0, Math.PI * 0.34),
          0,
          frontFaceY + lensR * 0.54,
          0,
          Math.PI,
          0,
          0
        );
        lensMesh = new THREE.Mesh(this.trackGeo(domeGeo), lensMaterial);
        headGroup.add(lensMesh);

        // beamAnchor local +Z points straight DOWN (local -Y of headGroup)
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
      // Distinct octagonal LED Par / wireless uplight with split yoke kickstand & 7-LED cluster
      // Canonical HUNG frame: base at y = 0, body extends -Y, beam points local -Y.
      const r = phys?.widthM ? phys.widthM * 0.5 : 0.115;
      const h = phys?.heightM ?? 0.165;

      const chassisParts: THREE.BufferGeometry[] = [];
      const accentParts: THREE.BufferGeometry[] = [];
      const bracketParts: THREE.BufferGeometry[] = [];

      // Main octagonal die-cast housing
      chassisParts.push(
        transformed(new THREE.CylinderGeometry(r * 0.88, r, h * 0.78, 8), 0, -(h * 0.39 + 0.016), 0)
      );
      // Front snoot bezel collar
      accentParts.push(
        transformed(new THREE.CylinderGeometry(r * 1.02, r * 0.98, h * 0.24, 8), 0, -(h * 0.88 + 0.016), 0)
      );
      // Rear heatsink fins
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

      // Split double-yoke floor/hanging bracket + thumbscrew knobs
      bracketParts.push(
        transformed(new THREE.BoxGeometry(r * 2.28, 0.016, 0.036), 0, -0.008, 0)
      );
      for (const side of [-1, 1]) {
        bracketParts.push(
          transformed(
            new THREE.BoxGeometry(0.014, h * 0.62, 0.032),
            side * (r + 0.014),
            -(h * 0.31 + 0.008),
            0
          )
        );
        // Side thumbscrew knob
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

      headGroup.add(
        new THREE.Mesh(this.trackGeo(mergeParts(chassisParts)), this.chassisMat),
        new THREE.Mesh(this.trackGeo(mergeParts(accentParts)), this.accentMat),
        new THREE.Mesh(this.trackGeo(mergeParts(bracketParts)), this.clampMat)
      );

      // 7-LED collimating par lens cluster
      const upLensR = phys?.lensRadiusM ?? r * 0.82;
      lensRadiusM = upLensR;
      const cellR = upLensR * 0.26;
      const ringR = upLensR * 0.58;
      const faceY = -(h + 0.015);
      const ledParts: THREE.BufferGeometry[] = [];
      const ledCell = () => new THREE.CylinderGeometry(cellR, cellR * 0.9, 0.008, 10);
      ledParts.push(transformed(ledCell(), 0, faceY, 0));
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        ledParts.push(
          transformed(ledCell(), Math.cos(a) * ringR, faceY, Math.sin(a) * ringR)
        );
      }
      lensMesh = new THREE.Mesh(this.trackGeo(mergeParts(ledParts)), lensMaterial);
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, faceY - 0.008, 0);
      beamAnchor.rotation.x = Math.PI * 0.5;

      bbMinX = -(r + 0.045);
      bbMaxX = r + 0.045;
      bbMinY = -(h + 0.03);
      bbMaxY = 0.02;
      bbMinZ = -(r + 0.03);
      bbMaxZ = r + 0.03;
    } else if (spec.category === 'strobe') {
      // Pro linear strobe / blinder with heatsink ribs, side yoke brackets, and reflector trough
      const w = phys?.widthM ?? 0.46;
      const h = phys?.depthM ?? 0.13;
      const d = phys?.heightM ?? 0.14;

      const chassisParts: THREE.BufferGeometry[] = [];
      const accentParts: THREE.BufferGeometry[] = [];
      const bracketParts: THREE.BufferGeometry[] = [];

      // Main extruded housing
      chassisParts.push(
        transformed(new THREE.BoxGeometry(w, h * 0.86, d), 0, -(h * 0.43 + 0.018), 0)
      );
      // Rear heatsink fins
      const finCount = 6;
      for (let f = 0; f < finCount; f++) {
        const fx = -w * 0.42 + (f / (finCount - 1)) * w * 0.84;
        accentParts.push(
          transformed(new THREE.BoxGeometry(0.012, 0.018, d * 0.88), fx, -0.014, 0)
        );
      }
      // Front bevelled reflector bezel
      accentParts.push(
        transformed(new THREE.BoxGeometry(w * 1.02, h * 0.2, d * 1.03), 0, -(h * 0.92 + 0.018), 0)
      );
      // Side hanging yoke arms
      bracketParts.push(
        transformed(new THREE.BoxGeometry(w + 0.06, 0.016, 0.034), 0, -0.008, 0)
      );
      for (const side of [-1, 1]) {
        bracketParts.push(
          transformed(new THREE.BoxGeometry(0.014, h * 0.6, 0.032), side * (w * 0.5 + 0.024), -(h * 0.3 + 0.008), 0)
        );
      }

      headGroup.add(
        new THREE.Mesh(this.trackGeo(mergeParts(chassisParts)), this.chassisMat),
        new THREE.Mesh(this.trackGeo(mergeParts(accentParts)), this.accentMat),
        new THREE.Mesh(this.trackGeo(mergeParts(bracketParts)), this.clampMat)
      );

      lensRadiusM = Math.max(w, d) * 0.34;
      const lensGeo = this.trackGeo(new THREE.PlaneGeometry(w * 0.9, d * 0.7));
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.y = -(h + 0.022);
      lensMesh.rotation.x = Math.PI * 0.5;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, -(h + 0.026), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;

      bbMinX = -(w * 0.5 + 0.04);
      bbMaxX = w * 0.5 + 0.04;
      bbMinY = -(h + 0.035);
      bbMaxY = 0.02;
      bbMinZ = -(d * 0.5 + 0.03);
      bbMaxZ = d * 0.5 + 0.03;
    } else {
      // Linear multi-cell LED pixel bar with end caps, mounting feet, and recessed cell baffles
      const cellCount = spec.pixelCount ?? 8;
      const barLen = phys?.widthM ?? 1.08;
      const barThick = phys?.depthM ?? 0.1;
      const barDepth = phys?.heightM ?? 0.1;

      const chassisParts: THREE.BufferGeometry[] = [];
      const accentParts: THREE.BufferGeometry[] = [];

      chassisParts.push(
        transformed(new THREE.BoxGeometry(barLen, barThick * 0.88, barDepth), 0, -(barThick * 0.44 + 0.012), 0)
      );
      // Machined end-caps & mounting feet
      for (const side of [-1, 1]) {
        accentParts.push(
          transformed(new THREE.BoxGeometry(0.024, barThick * 1.04, barDepth * 1.06), side * (barLen * 0.5), -(barThick * 0.5 + 0.012), 0)
        );
        accentParts.push(
          transformed(new THREE.BoxGeometry(0.04, 0.016, barDepth * 1.25), side * (barLen * 0.36), -0.008, 0)
        );
      }

      // Cell divider baffles
      const cellW = (barLen - 0.06) / cellCount;
      for (let i = 0; i <= cellCount; i++) {
        const bx = -barLen * 0.5 + 0.03 + i * cellW;
        accentParts.push(
          transformed(new THREE.BoxGeometry(0.01, 0.016, barDepth * 0.88), bx, -(barThick + 0.006), 0)
        );
      }

      headGroup.add(
        new THREE.Mesh(this.trackGeo(mergeParts(chassisParts)), this.chassisMat),
        new THREE.Mesh(this.trackGeo(mergeParts(accentParts)), this.accentMat)
      );

      const cellGeo = this.trackGeo(
        new THREE.PlaneGeometry(cellW * 0.82, barDepth * 0.72)
      );
      for (let i = 0; i < cellCount; i++) {
        const pm = new THREE.MeshBasicMaterial({
          color: 0x0e1420,
          toneMapped: false,
        });
        pixelMaterials.push(pm);
        const cell = new THREE.Mesh(cellGeo, pm);
        const cx = -barLen * 0.5 + 0.03 + (i + 0.5) * cellW;
        cell.position.set(cx, -(barThick + 0.012), 0);
        cell.rotation.x = Math.PI * 0.5;
        headGroup.add(cell);
      }

      lensRadiusM = Math.max(barThick, barDepth) * 0.6;
      const anchorGeo = this.trackGeo(new THREE.PlaneGeometry(0.01, 0.01));
      lensMesh = new THREE.Mesh(anchorGeo, lensMaterial);
      lensMesh.visible = false;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, -(barThick + 0.018), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;

      bbMinX = -(barLen * 0.5 + 0.03);
      bbMaxX = barLen * 0.5 + 0.03;
      bbMinY = -(barThick + 0.03);
      bbMaxY = 0.02;
      bbMinZ = -(barDepth * 0.5 + 0.03);
      bbMaxZ = barDepth * 0.5 + 0.03;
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
