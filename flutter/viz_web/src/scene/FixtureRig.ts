import * as THREE from 'three';
import {
  createDefaultFixtureState,
  fixtureKeyString,
  type FixtureDynamicState,
  type FixtureKey,
  type FixtureSpec,
} from '../protocol';

export interface FixtureInstance {
  readonly key: string;
  readonly spec: FixtureSpec;
  readonly root: THREE.Group;
  readonly mountGroup: THREE.Group;
  readonly baseGroup: THREE.Group;
  readonly yokeGroup: THREE.Group;
  readonly headGroup: THREE.Group;
  readonly lensMesh: THREE.Mesh;
  readonly lensMaterial: THREE.MeshBasicMaterial;
  readonly pixelMaterials: THREE.MeshBasicMaterial[];
  readonly beamAnchor: THREE.Object3D;
  readonly selectionRing: THREE.Mesh;
  readonly currentState: FixtureDynamicState;
  readonly worldPos: THREE.Vector3;
  readonly worldDir: THREE.Vector3;
  readonly worldRight: THREE.Vector3;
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
 * Real kinematic hierarchy: root -> mount -> base -> yoke (pan) -> head (tilt) -> lens + beamAnchor.
 *
 * In beamAnchor local space:
 *   +Z = beam forward axis
 *   +X = beam right axis
 *   +Y = beam up axis
 */
export class FixtureRig {
  public readonly group = new THREE.Group();
  public readonly fixtures: FixtureInstance[] = [];
  public readonly byKey = new Map<string, FixtureInstance>();

  private readonly labelsContainer: HTMLElement | null;
  private readonly selectedKeys = new Set<string>();
  private labelsVisible = false;

  // Shared geometries & chassis materials to keep draw calls and memory minimal
  private readonly chassisMat: THREE.MeshStandardMaterial;
  private readonly accentMat: THREE.MeshStandardMaterial;
  private readonly clampMat: THREE.MeshStandardMaterial;
  private readonly selectMat: THREE.MeshBasicMaterial;
  private readonly sharedGeometries: THREE.BufferGeometry[] = [];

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
  }

  public loadFixtures(specs: FixtureSpec[]): void {
    this.clearFixtures();
    for (const spec of specs) {
      const instance = this.buildFixture(spec);
      this.fixtures.push(instance);
      this.byKey.set(instance.key, instance);
      this.group.add(instance.root);
    }
    this.group.updateMatrixWorld(true);
    for (const fx of this.fixtures) {
      this.syncWorldBasis(fx, true);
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
    this.labelsVisible = visible;
    if (!visible && this.labelsContainer) {
      for (const fx of this.fixtures) {
        if (fx.labelEl && !this.selectedKeys.has(fx.key)) {
          fx.labelEl.style.display = 'none';
        }
      }
    }
  }

  public getPickableObjects(): THREE.Object3D[] {
    return this.fixtures.map((f) => f.root);
  }

  /**
   * Advances fixture kinematics, smooth pan/tilt inertia, continuous gobo/prism spin,
   * strobe timing, and emissive lens colors.
   */
  public update(
    dt: number,
    targetStates: Map<string, FixtureDynamicState>,
    snap = false
  ): void {
    const safeDt = Math.min(Math.max(dt, 0), 0.1);

    for (const fx of this.fixtures) {
      const target = targetStates.get(fx.key);
      if (!target) continue;

      const cur = fx.currentState;
      const prevZoom = cur.zoomRad;

      if (snap || safeDt === 0) {
        cur.panRad = target.panRad;
        cur.tiltRad = target.tiltRad;
        cur.goboAngle = target.goboAngle;
        cur.prismAngle = target.prismAngle;
      } else {
        // Velocity-limited smooth interpolation toward target pan/tilt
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

        // Continuous gobo and prism rotation at native display refresh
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
      cur.zoomRad = target.zoomRad;
      cur.focus = target.focus;
      cur.frost = target.frost;
      cur.strobeHz = target.strobeHz;
      cur.pixels = target.pixels;

      // Evaluate shutter / strobe
      if (target.strobeHz > 0.1) {
        fx.strobePhase = (fx.strobePhase + target.strobeHz * safeDt) % 1;
        cur.strobeOn = fx.strobePhase < 0.36;
      } else {
        fx.strobePhase = 0;
        cur.strobeOn = target.strobeOn;
      }

      // Apply pan & tilt to kinematic joints
      if (
        fx.spec.category === 'moving_head' ||
        fx.spec.category === 'wash'
      ) {
        fx.yokeGroup.rotation.y = cur.panRad;
        fx.headGroup.rotation.x = cur.tiltRad;
      }

      // Update emissive lens / pixel bar visuals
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

      if (Math.abs(cur.zoomRad - prevZoom) > 1e-3) {
        fx.poseDirty = true;
      }
    }

    // Update world matrices once and extract world basis for StageLightSystem
    this.group.updateMatrixWorld(true);
    for (const fx of this.fixtures) {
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
      if (!this.labelsVisible && !isSelected) {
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
    for (const g of this.sharedGeometries) {
      g.dispose();
    }
    this.sharedGeometries.length = 0;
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
    this.fixtures.length = 0;
    this.byKey.clear();
  }

  private trackGeo<T extends THREE.BufferGeometry>(geo: T): T {
    this.sharedGeometries.push(geo);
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

    const lensMaterial = new THREE.MeshBasicMaterial({
      color: 0x20242c,
      toneMapped: false,
    });
    const pixelMaterials: THREE.MeshBasicMaterial[] = [];
    let lensMesh: THREE.Mesh;

    if (spec.category === 'moving_head' || spec.category === 'wash') {
      const isWash = spec.category === 'wash';
      // Flip local Y when hung upside-down under a truss
      if (spec.mount === 'hung') {
        mountGroup.rotation.z = Math.PI;
      }

      // Clamp or mounting bracket
      const clampGeo = this.trackGeo(new THREE.BoxGeometry(0.14, 0.04, 0.14));
      const clamp = new THREE.Mesh(clampGeo, this.clampMat);
      clamp.position.y = 0.02;
      mountGroup.add(clamp);

      // Base housing
      const baseGeo = this.trackGeo(
        new THREE.BoxGeometry(
          isWash ? 0.24 : 0.28,
          isWash ? 0.09 : 0.11,
          isWash ? 0.22 : 0.26
        )
      );
      const baseMesh = new THREE.Mesh(baseGeo, this.chassisMat);
      baseMesh.position.y = 0.09;
      baseGroup.add(baseMesh);

      // Yoke (pivots in pan around Y)
      yokeGroup.position.y = 0.145;
      const armH = isWash ? 0.22 : 0.28;
      const armSpread = isWash ? 0.115 : 0.14;
      const crossbarGeo = this.trackGeo(
        new THREE.BoxGeometry(armSpread * 2 + 0.04, 0.04, 0.08)
      );
      const crossbar = new THREE.Mesh(crossbarGeo, this.accentMat);
      crossbar.position.y = 0.02;
      yokeGroup.add(crossbar);

      const armGeo = this.trackGeo(new THREE.BoxGeometry(0.045, armH, 0.08));
      const armL = new THREE.Mesh(armGeo, this.chassisMat);
      armL.position.set(-armSpread, armH * 0.5 + 0.02, 0);
      const armR = new THREE.Mesh(armGeo, this.chassisMat);
      armR.position.set(armSpread, armH * 0.5 + 0.02, 0);
      yokeGroup.add(armL, armR);

      // Head (pivots in tilt around X)
      headGroup.position.y = armH - 0.01;
      const headLen = isWash ? 0.2 : 0.3;
      const headRadius = isWash ? 0.095 : 0.09;
      const headGeo = this.trackGeo(
        new THREE.CylinderGeometry(
          headRadius * 0.92,
          headRadius,
          headLen,
          12,
          1
        )
      );
      const headBody = new THREE.Mesh(headGeo, this.chassisMat);
      headGroup.add(headBody);

      // Front bezel ring
      const bezelGeo = this.trackGeo(
        new THREE.CylinderGeometry(
          headRadius * 0.98,
          headRadius * 0.95,
          0.03,
          12,
          1
        )
      );
      const bezel = new THREE.Mesh(bezelGeo, this.accentMat);
      bezel.position.y = headLen * 0.5;
      headGroup.add(bezel);

      // Emissive lens at head +Y face
      const lensGeo = this.trackGeo(
        new THREE.CircleGeometry(headRadius * 0.78, 16)
      );
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.y = headLen * 0.5 + 0.017;
      lensMesh.rotation.x = -Math.PI * 0.5;
      headGroup.add(lensMesh);

      // beamAnchor: local +Z points out of the lens (+Y in headGroup)
      beamAnchor.position.set(0, headLen * 0.5 + 0.02, 0);
      beamAnchor.rotation.x = -Math.PI * 0.5;
    } else if (spec.category === 'uplight') {
      // Floor par / uplight aimed straight up along local +Y
      const canGeo = this.trackGeo(
        new THREE.CylinderGeometry(0.11, 0.1, 0.16, 12, 1)
      );
      const can = new THREE.Mesh(canGeo, this.chassisMat);
      can.position.y = 0.09;
      headGroup.add(can);

      const lensGeo = this.trackGeo(new THREE.CircleGeometry(0.088, 14));
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.y = 0.172;
      lensMesh.rotation.x = -Math.PI * 0.5;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, 0.175, 0);
      beamAnchor.rotation.x = -Math.PI * 0.5;
    } else if (spec.category === 'strobe') {
      // Linear strobe panel aimed along local +Z
      const bodyGeo = this.trackGeo(new THREE.BoxGeometry(0.46, 0.14, 0.13));
      const body = new THREE.Mesh(bodyGeo, this.chassisMat);
      headGroup.add(body);

      const lensGeo = this.trackGeo(new THREE.PlaneGeometry(0.41, 0.095));
      lensMesh = new THREE.Mesh(lensGeo, lensMaterial);
      lensMesh.position.z = 0.067;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, 0, 0.07);
    } else {
      // pixel_bar: 1.0 m linear RGBW 8-cell LED bar aimed along local +Z
      const cellCount = spec.pixelCount ?? 8;
      const barLen = 1.08;
      const barGeo = this.trackGeo(new THREE.BoxGeometry(barLen, 0.1, 0.1));
      const bar = new THREE.Mesh(barGeo, this.chassisMat);
      headGroup.add(bar);

      const cellW = (barLen - 0.08) / cellCount;
      const cellGeo = this.trackGeo(
        new THREE.PlaneGeometry(cellW * 0.84, 0.068)
      );
      for (let i = 0; i < cellCount; i++) {
        const pm = new THREE.MeshBasicMaterial({
          color: 0x20242c,
          toneMapped: false,
        });
        pixelMaterials.push(pm);
        const cell = new THREE.Mesh(cellGeo, pm);
        const cx = -barLen * 0.5 + 0.04 + (i + 0.5) * cellW;
        cell.position.set(cx, 0, 0.052);
        headGroup.add(cell);
      }

      // Invisible/small anchor lens mesh for type consistency
      const anchorGeo = this.trackGeo(new THREE.PlaneGeometry(0.01, 0.01));
      lensMesh = new THREE.Mesh(anchorGeo, lensMaterial);
      lensMesh.visible = false;
      headGroup.add(lensMesh);

      beamAnchor.position.set(0, 0, 0.06);
    }

    // Selection ring around the fixture mount
    const ringGeo = this.trackGeo(new THREE.RingGeometry(0.24, 0.29, 24));
    const selectionRing = new THREE.Mesh(ringGeo, this.selectMat);
    selectionRing.rotation.x = -Math.PI * 0.5;
    selectionRing.position.y = spec.mount === 'hung' ? -0.25 : 0.15;
    selectionRing.visible = false;
    selectionRing.renderOrder = 999;
    root.add(selectionRing);

    // Tag all meshes for fast raycast picking
    const pickKey: FixtureKey = {
      fixtureId: spec.fixtureId,
      member: spec.member,
    };
    root.traverse((obj) => {
      obj.userData.fixtureKey = pickKey;
    });

    // Optional DOM label element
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
      lensMesh,
      lensMaterial,
      pixelMaterials,
      beamAnchor,
      selectionRing,
      currentState: createDefaultFixtureState(),
      worldPos: new THREE.Vector3(),
      worldDir: new THREE.Vector3(0, -1, 0),
      worldRight: new THREE.Vector3(1, 0, 0),
      strobePhase: 0,
      poseDirty: true,
      labelEl,
    };
  }

  private syncWorldBasis(fx: FixtureInstance, forceDirty: boolean): void {
    const m = fx.beamAnchor.matrixWorld;
    const e = m.elements;
    this.tmpPos.set(e[12], e[13], e[14]);
    // Local +Z axis of beamAnchor
    this.tmpDir.set(e[8], e[9], e[10]).normalize();
    // Local +X axis of beamAnchor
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
