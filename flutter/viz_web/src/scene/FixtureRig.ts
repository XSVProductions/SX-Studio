import * as THREE from 'three';
import {
  createDefaultFixtureState,
  fixtureKeyString,
  type FixtureDynamicState,
  type FixtureKey,
  type FixturePosePatch,
  type FixtureSpec,
  type LabelMode,
} from '../protocol';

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
  readonly selectionRing: THREE.Mesh;
  readonly currentState: FixtureDynamicState;
  readonly worldPos: THREE.Vector3;
  readonly worldDir: THREE.Vector3;
  readonly worldRight: THREE.Vector3;
  readonly lensRadiusM: number;
  strobePhase: number;
  poseDirty: boolean;
  labelEl: HTMLDivElement | null;
}

const PAN_SPEED_RAD_S = 6.5;
const TILT_SPEED_RAD_S = 6.0;
const EPS_POS = 1e-4;
const EPS_DIR = 5e-4;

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
  private readonly selectedKeys = new Set<string>();
  private labelMode: LabelMode = 'off';
  private setupMode = false;

  private readonly chassisMat: THREE.MeshStandardMaterial;
  private readonly accentMat: THREE.MeshStandardMaterial;
  private readonly clampMat: THREE.MeshStandardMaterial;
  private readonly selectMat: THREE.MeshBasicMaterial;
  private readonly frontArrowMat: THREE.MeshBasicMaterial;
  private readonly fixtureGeometries: THREE.BufferGeometry[] = [];

  private readonly tmpPos = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly tmpRight = new THREE.Vector3();
  private readonly tmpProj = new THREE.Vector3();
  private readonly tmpColor = new THREE.Color();

  constructor(labelsContainer: HTMLElement | null) {
    this.group.name = 'FixtureRig';
    this.labelsContainer = labelsContainer;

    this.chassisMat = new THREE.MeshStandardMaterial({
      color: 0x16181f,
      roughness: 0.55,
      metalness: 0.35,
    });
    this.accentMat = new THREE.MeshStandardMaterial({
      color: 0x2a303d,
      roughness: 0.42,
      metalness: 0.55,
    });
    this.clampMat = new THREE.MeshStandardMaterial({
      color: 0x8e99ad,
      roughness: 0.3,
      metalness: 0.8,
    });
    this.selectMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthTest: false,
    });
    this.frontArrowMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      side: THREE.DoubleSide,
    });
  }

  public loadFixtures(specs: FixtureSpec[]): void {
    this.clearFixtures();
    for (const spec of specs) {
      const instance = this.buildFixture(spec);
      instance.frontArrow.visible = this.setupMode;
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

  public setSetupMode(enabled: boolean): void {
    this.setupMode = enabled;
    for (const fx of this.fixtures) {
      fx.frontArrow.visible = enabled;
    }
  }

  public setSelection(ids: FixtureKey[]): void {
    this.selectedKeys.clear();
    for (const id of ids) {
      this.selectedKeys.add(fixtureKeyString(id));
    }
    for (const fx of this.fixtures) {
      const sel = this.selectedKeys.has(fx.key);
      fx.selectionRing.visible = sel;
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
          // Smooth pulse modulation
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

      if (
        fx.spec.category === 'moving_head' ||
        fx.spec.category === 'wash'
      ) {
        fx.yokeGroup.rotation.y = cur.panRad;
        // Negative X rotation swings local -Y beam toward local +Z (front)
        fx.headGroup.rotation.x = -cur.tiltRad;
      }

      const effDim = cur.strobeOn ? cur.dimmer : 0;
      if (fx.pixelMaterials.length > 0 && cur.pixels) {
        for (let i = 0; i < fx.pixelMaterials.length; i++) {
          const px = cur.pixels[i] ?? cur.colorA;
          const boost = 0.08 + effDim * 2.6;
          this.tmpColor.setRGB(
            px[0] * boost,
            px[1] * boost,
            px[2] * boost,
            THREE.LinearSRGBColorSpace
          );
          fx.pixelMaterials[i].color.copy(this.tmpColor);
        }
      } else {
        const boost = effDim > 0.005 ? 0.12 + effDim * 3.0 : 0.04;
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

      this.tmpProj.copy(fx.worldPos);
      this.tmpProj.y += fx.spec.mount === 'hung' ? 0.34 : 0.42;
      this.tmpProj.project(camera);

      if (this.tmpProj.z > 1 || this.tmpProj.z < -1) {
        el.style.display = 'none';
        continue;
      }

      const sx = (this.tmpProj.x * 0.5 + 0.5) * viewportWidth;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * viewportHeight;

      if (
        sx < -60 ||
        sx > viewportWidth + 60 ||
        sy < -30 ||
        sy > viewportHeight + 30
      ) {
        el.style.display = 'none';
        continue;
      }

      el.style.display = 'block';
      el.style.left = `${sx.toFixed(1)}px`;
      el.style.top = `${sy.toFixed(1)}px`;
    }
  }

  public dispose(): void {
    this.clearFixtures();
    this.chassisMat.dispose();
    this.accentMat.dispose();
    this.clampMat.dispose();
    this.selectMat.dispose();
    this.frontArrowMat.dispose();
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
        fx.labelEl.textContent = `${fx.spec.name} (${u}.${String(fx.spec.dmxAddress).padStart(3, '0')})`;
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
    const beamAnchor = new THREE.Object3D();

    root.add(mountGroup);
    mountGroup.add(baseGroup);
    baseGroup.add(yokeGroup);
    yokeGroup.add(headGroup);
    headGroup.add(beamAnchor);

    const phys = spec.physical;
    const lensMaterial = new THREE.MeshBasicMaterial({
      color: 0x20242c,
      toneMapped: false,
    });
    const pixelMaterials: THREE.MeshBasicMaterial[] = [];
    let lensMesh: THREE.Mesh;
    let lensRadiusM = 0.072;

    if (spec.category === 'moving_head' || spec.category === 'wash') {
      const isWash = spec.category === 'wash';
      // Canonical HUNG local frame: clamp/base at y=0, yoke & head hang down (-Y)
      const baseW = phys?.widthM ?? (isWash ? 0.24 : 0.28);
      const baseD = phys?.depthM ?? (isWash ? 0.22 : 0.26);
      const totalH = phys?.heightM ?? (isWash ? 0.36 : 0.45);
      const baseH = totalH * 0.24;

      const clampGeo = this.trackGeo(new THREE.BoxGeometry(0.14, 0.04, 0.14));
      const clamp = new THREE.Mesh(clampGeo, this.clampMat);
      clamp.position.y = -0.02;
      mountGroup.add(clamp);

      const baseGeo = this.trackGeo(new THREE.BoxGeometry(baseW, baseH, baseD));
      const baseMesh = new THREE.Mesh(baseGeo, this.chassisMat);
      baseMesh.position.y = -(0.04 + baseH * 0.5);
      baseGroup.add(baseMesh);

      yokeGroup.position.y = -(0.04 + baseH);
      const armH = totalH * 0.6;
      const armSpread = baseW * 0.5;
      const crossbarGeo = this.trackGeo(
        new THREE.BoxGeometry(armSpread * 2 + 0.04, 0.04, 0.08)
      );
      const crossbar = new THREE.Mesh(crossbarGeo, this.accentMat);
      crossbar.position.y = -0.02;
      yokeGroup.add(crossbar);

      const armGeo = this.trackGeo(new THREE.BoxGeometry(0.045, armH, 0.08));
      const armL = new THREE.Mesh(armGeo, this.chassisMat);
      armL.position.set(-armSpread, -(armH * 0.5 + 0.02), 0);
      const armR = new THREE.Mesh(armGeo, this.chassisMat);
      armR.position.set(armSpread, -(armH * 0.5 + 0.02), 0);
      yokeGroup.add(armL, armR);

      headGroup.position.y = -(armH - 0.01);
      const headLen = isWash ? totalH * 0.52 : totalH * 0.66;
      const headRadius =
        phys?.lensRadiusM
          ? phys.lensRadiusM * 1.2
          : isWash
            ? 0.095
            : 0.09;
      const headGeo = this.trackGeo(
        new THREE.CylinderGeometry(
          headRadius,
          headRadius * 0.92,
          headLen,
          12,
          1
        )
      );
      const headBody = new THREE.Mesh(headGeo, this.chassisMat);
      headGroup.add(headBody);

      const bezelGeo = this.trackGeo(
        new THREE.CylinderGeometry(
          headRadius * 0.95,
          headRadius * 0.98,
          0.03,
          12,
          1
        )
      );
      const bezel = new THREE.Mesh(bezelGeo, this.accentMat);
      bezel.position.y = -headLen * 0.5;
      headGroup.add(bezel);

      // Emissive lens at head -Y face (beam straight down at neutral)
      const lensR = phys?.lensRadiusM ?? headRadius * 0.78;
      lensRadiusM = lensR;
      const lensGeo = this.trackGeo(new THREE.CircleGeometry(lensR, 16));
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.y = -(headLen * 0.5 + 0.017);
      lensMesh.rotation.x = Math.PI * 0.5;
      headGroup.add(lensMesh);

      // beamAnchor local +Z points straight DOWN (local -Y of headGroup)
      beamAnchor.position.set(0, -(headLen * 0.5 + 0.02), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;
    } else if (spec.category === 'uplight') {
      // Canonical HUNG frame: base at y=0, body extends -Y, beam points local -Y.
      // Standing floor uplights carry a 180-deg X turn in spec.rotation -> beam points world +Y.
      const r = phys?.widthM ? phys.widthM * 0.5 : 0.11;
      const h = phys?.heightM ?? 0.16;
      const canGeo = this.trackGeo(
        new THREE.CylinderGeometry(r * 0.92, r, h, 12, 1)
      );
      const can = new THREE.Mesh(canGeo, this.chassisMat);
      can.position.y = -(h * 0.5 + 0.01);
      headGroup.add(can);

      const upLensR = phys?.lensRadiusM ?? r * 0.8;
      lensRadiusM = upLensR;
      const lensGeo = this.trackGeo(new THREE.CircleGeometry(upLensR, 14));
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.y = -(h + 0.012);
      lensMesh.rotation.x = Math.PI * 0.5;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, -(h + 0.015), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;
    } else if (spec.category === 'strobe') {
      // Canonical HUNG frame: beam points local -Y; rotation aims it anywhere in room
      const w = phys?.widthM ?? 0.46;
      const h = phys?.depthM ?? 0.13;
      const d = phys?.heightM ?? 0.14;
      const bodyGeo = this.trackGeo(new THREE.BoxGeometry(w, h, d));
      const body = new THREE.Mesh(bodyGeo, this.chassisMat);
      body.position.y = -h * 0.5;
      headGroup.add(body);

      lensRadiusM = Math.max(w, d) * 0.35;
      const lensGeo = this.trackGeo(new THREE.PlaneGeometry(w * 0.89, d * 0.68));
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.y = -(h + 0.002);
      lensMesh.rotation.x = Math.PI * 0.5;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, -(h + 0.005), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;
    } else {
      // Canonical HUNG frame: linear 8-cell pixel bar with beam along local -Y
      const cellCount = spec.pixelCount ?? 8;
      const barLen = phys?.widthM ?? 1.08;
      const barThick = phys?.depthM ?? 0.1;
      const barDepth = phys?.heightM ?? 0.1;
      const barGeo = this.trackGeo(
        new THREE.BoxGeometry(barLen, barThick, barDepth)
      );
      const bar = new THREE.Mesh(barGeo, this.chassisMat);
      bar.position.y = -barThick * 0.5;
      headGroup.add(bar);

      const cellW = (barLen - 0.08) / cellCount;
      const cellGeo = this.trackGeo(
        new THREE.PlaneGeometry(cellW * 0.84, barDepth * 0.68)
      );
      for (let i = 0; i < cellCount; i++) {
        const pm = new THREE.MeshBasicMaterial({
          color: 0x20242c,
          toneMapped: false,
        });
        pixelMaterials.push(pm);
        const cell = new THREE.Mesh(cellGeo, pm);
        const cx = -barLen * 0.5 + 0.04 + (i + 0.5) * cellW;
        cell.position.set(cx, -(barThick + 0.002), 0);
        cell.rotation.x = Math.PI * 0.5;
        headGroup.add(cell);
      }

      lensRadiusM = Math.max(barThick, barDepth) * 0.6;
      const anchorGeo = this.trackGeo(new THREE.PlaneGeometry(0.01, 0.01));
      lensMesh = new THREE.Mesh(anchorGeo, lensMaterial);
      lensMesh.visible = false;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, -(barThick + 0.01), 0);
      beamAnchor.rotation.x = Math.PI * 0.5;
    }

    // Bright front arrow indicator along local +Z (shown in Setup mode)
    const arrowGeo = this.trackGeo(new THREE.ConeGeometry(0.065, 0.2, 3));
    arrowGeo.rotateX(Math.PI * 0.5);
    const frontArrow = new THREE.Mesh(arrowGeo, this.frontArrowMat);
    frontArrow.position.set(0, -0.1, 0.28);
    frontArrow.visible = false;
    root.add(frontArrow);

    // Selection ring around fixture
    const ringGeo = this.trackGeo(new THREE.RingGeometry(0.24, 0.29, 24));
    const selectionRing = new THREE.Mesh(ringGeo, this.selectMat);
    selectionRing.rotation.x = -Math.PI * 0.5;
    selectionRing.position.y = -0.22;
    selectionRing.visible = false;
    selectionRing.renderOrder = 999;
    root.add(selectionRing);

    const pickKey: FixtureKey = {
      fixtureId: spec.fixtureId,
      member: spec.member,
    };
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
      lensMesh,
      lensMaterial,
      pixelMaterials,
      beamAnchor,
      selectionRing,
      currentState: createDefaultFixtureState(),
      worldPos: new THREE.Vector3(),
      worldDir: new THREE.Vector3(0, -1, 0),
      worldRight: new THREE.Vector3(1, 0, 0),
      lensRadiusM,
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
