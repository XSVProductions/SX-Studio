import * as THREE from 'three';
import type {
  AimInteractionMode,
  AimSurfaceKind,
  FixtureKey,
  Quaternion,
  Vec3,
} from '../protocol';
import type { FixtureInstance } from '../scene/FixtureRig';
import type { RoomBounds } from '../scene/VenueScene';

export type AimNudgeKey =
  | 'ArrowUp'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'PageUp'
  | 'PageDown';

export const DEFAULT_AIM_NUDGE_M = 0.15;
export const FINE_AIM_NUDGE_M = 0.03;

/**
 * Computes a world-space aim-point nudge vector aligned with the camera's nearest
 * room floor axis (ArrowUp = away from camera, ArrowRight = right of camera,
 * PageUp/Down = height). Shift uses fine 0.03 m (~1.2 in) steps.
 */
export function computeAimNudgeDelta(
  key: AimNudgeKey,
  stepM = DEFAULT_AIM_NUDGE_M,
  fine = false,
  camForwardXZ: readonly [number, number] = [0, 1]
): Vec3 {
  const s = fine ? Math.min(FINE_AIM_NUDGE_M, stepM * 0.25) : stepM;
  if (key === 'PageUp') return [0, s, 0];
  if (key === 'PageDown') return [0, -s, 0];

  let fx = 0;
  let fz = 0;
  if (Math.abs(camForwardXZ[1]) >= Math.abs(camForwardXZ[0])) {
    fz = camForwardXZ[1] >= 0 ? 1 : -1;
  } else {
    fx = camForwardXZ[0] >= 0 ? 1 : -1;
  }
  const rx = -fz;
  const rz = fx;

  if (key === 'ArrowUp') return [fx * s || 0, 0, fz * s || 0];
  if (key === 'ArrowDown') return [-fx * s || 0, 0, -fz * s || 0];
  if (key === 'ArrowRight') return [rx * s || 0, 0, rz * s || 0];
  return [-rx * s || 0, 0, -rz * s || 0];
}

export function applyAimTargetNudge(
  target: Vec3,
  delta: Vec3,
  bounds?: RoomBounds
): Vec3 {
  let x = target[0] + delta[0];
  let y = target[1] + delta[1];
  let z = target[2] + delta[2];
  if (bounds) {
    const pad = 0.08;
    x = Math.max(bounds.minX + pad, Math.min(bounds.maxX - pad, x));
    y = Math.max(bounds.minY, Math.min(bounds.maxY - pad, y));
    z = Math.max(bounds.minZ + pad, Math.min(bounds.maxZ - pad, z));
  } else {
    y = Math.max(0, y);
  }
  return [
    Number(x.toFixed(4)),
    Number(y.toFixed(4)),
    Number(z.toFixed(4)),
  ];
}

export interface SolvedAimAngles {
  panRad: number;
  tiltRad: number;
  panDeg: number;
  tiltDeg: number;
  inRange: boolean;
}

export interface AimHitResult {
  target: Vec3;
  normal: Vec3;
  surface: AimSurfaceKind;
  objectName: string;
}

const FEET_PER_M = 3.2808399;

/**
 * Solves local pan and tilt angles (canonical HUNG convention: identity + pan=0 + tilt=0
 * points local -Y, front = +Z, positive tilt swings -Y toward +Z) to aim a fixture at
 * a world-space 3D target point. Matches Codex's beamAim() in beam_looks.dart.
 */
export function solveHungAimAngles(
  fixturePos: readonly [number, number, number],
  fixtureQuat: Quaternion,
  target: readonly [number, number, number],
  panRangeDeg = 540,
  tiltRangeDeg = 270
): SolvedAimAngles {
  const dx = target[0] - fixturePos[0];
  const dy = target[1] - fixturePos[1];
  const dz = target[2] - fixturePos[2];
  const dist = Math.hypot(dx, dy, dz);
  if (dist < 1e-5) {
    return { panRad: 0, tiltRad: 0, panDeg: 0, tiltDeg: 0, inRange: true };
  }

  // Transform world delta into fixture local space by inverse (conjugate) quaternion
  const invQ = new THREE.Quaternion(
    -fixtureQuat[0],
    -fixtureQuat[1],
    -fixtureQuat[2],
    fixtureQuat[3]
  ).normalize();
  const local = new THREE.Vector3(dx, dy, dz).applyQuaternion(invQ);

  const radial = Math.hypot(local.x, local.z);
  const directPanDeg =
    radial < 1e-6 ? 0 : (Math.atan2(local.x, local.z) * 180) / Math.PI;
  const directTiltDeg = (Math.atan2(radial, -local.y) * 180) / Math.PI;

  const altPanDeg = directPanDeg > 0 ? directPanDeg - 180 : directPanDeg + 180;
  const altTiltDeg = -directTiltDeg;

  const halfPan = Math.max(1, panRangeDeg * 0.5);
  const halfTilt = Math.max(1, tiltRangeDeg * 0.5);
  const fits = (p: number, t: number) =>
    Math.abs(p) <= halfPan + 1e-3 && Math.abs(t) <= halfTilt + 1e-3;

  let panDeg = directPanDeg;
  let tiltDeg = directTiltDeg;
  let inRange = fits(directPanDeg, directTiltDeg);

  if (
    fits(altPanDeg, altTiltDeg) &&
    (!inRange || Math.abs(altPanDeg) < Math.abs(directPanDeg))
  ) {
    panDeg = altPanDeg;
    tiltDeg = altTiltDeg;
    inRange = true;
  }

  if (!inRange) {
    panDeg = Math.max(-halfPan, Math.min(halfPan, panDeg));
    tiltDeg = Math.max(-halfTilt, Math.min(halfTilt, tiltDeg));
  }

  return {
    panRad: (panDeg * Math.PI) / 180,
    tiltRad: (tiltDeg * Math.PI) / 180,
    panDeg,
    tiltDeg,
    inRange,
  };
}

export function classifyAimSurface(
  objectName: string,
  normal: readonly [number, number, number]
): AimSurfaceKind {
  const lower = objectName.toLowerCase();
  if (lower.includes('floor')) return 'floor';
  if (lower.includes('stage')) return 'stage';
  if (lower.includes('wall') || lower.includes('pilaster')) return 'wall';
  if (lower.includes('ceiling')) return 'ceiling';
  if (lower.includes('truss') || lower.includes('totem') || lower.includes('pipe')) {
    return 'structure';
  }
  if (lower.includes('booth') || lower.includes('table') || lower.includes('speaker')) {
    return 'prop';
  }
  if (normal[1] > 0.72) return 'floor';
  if (normal[1] < -0.72) return 'ceiling';
  return 'wall';
}

export interface AimToolCallbacks {
  getAimableObjects: () => THREE.Object3D[];
  getFixtureObjects: () => THREE.Object3D[];
  getSelectedFixtures: () => FixtureInstance[];
  onAim: (hit: AimHitResult, commit: boolean, nudge?: boolean) => void;
}

/**
 * Interactive 3D click-to-aim and phone tap-to-aim tool:
 * - Raycasts clicks/taps onto floor, walls, stage, trusses, and props
 * - Displays a surface-normal-aligned 3D reticle + height drop line + aiming rays
 * - Ignores multi-touch pinch/orbit gestures so phone navigation stays fluid
 */
export class AimTool {
  public readonly group = new THREE.Group();

  private readonly canvas: HTMLCanvasElement;
  private readonly camera: THREE.Camera;
  private readonly callbacks: AimToolCallbacks;
  private readonly readoutEl: HTMLElement | null;

  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly reticleGroup = new THREE.Group();
  private readonly outerRing: THREE.Mesh;
  private readonly calibOuterRing: THREE.Mesh;
  private readonly ringMat: THREE.MeshBasicMaterial;
  private readonly tickMat: THREE.LineBasicMaterial;
  private readonly guideMat: THREE.LineBasicMaterial;
  private readonly dropLine: THREE.Line;
  private readonly dropPositions = new Float32Array(6);
  private readonly guideLines: THREE.LineSegments;
  private readonly guidePositions = new Float32Array(64 * 2 * 3);

  private readonly tmpNormMat = new THREE.Matrix3();
  private readonly tmpNormal = new THREE.Vector3();
  private readonly tmpUp = new THREE.Vector3(0, 0, 1);
  private readonly tmpQuat = new THREE.Quaternion();

  private enabled = false;
  private interactionMode: AimInteractionMode = 'live';
  private targetLabel = '';
  private nudgeStepM = DEFAULT_AIM_NUDGE_M;
  private calibrationOrigin: Vec3 = [0, 0, 0];
  private activeTarget: Vec3 | null = null;
  private activeNormal: Vec3 = [0, 1, 0];
  private activeSurface: AimSurfaceKind = 'floor';
  private activePointerIds = new Set<number>();
  private downPointerId: number | null = null;
  private downX = 0;
  private downY = 0;
  private hadMultiTouch = false;
  private pulseTime = 0;

  private readonly onDownBound: (ev: PointerEvent) => void;
  private readonly onUpBound: (ev: PointerEvent) => void;
  private readonly onCancelBound: (ev: PointerEvent) => void;

  constructor(
    canvas: HTMLCanvasElement,
    camera: THREE.Camera,
    readoutEl: HTMLElement | null,
    callbacks: AimToolCallbacks
  ) {
    this.canvas = canvas;
    this.camera = camera;
    this.readoutEl = readoutEl;
    this.callbacks = callbacks;
    this.group.name = 'AimToolGroup';

    // Surface-normal-aligned 3D aim reticle (XY plane faces +Z locally)
    this.ringMat = new THREE.MeshBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      depthTest: false,
    });
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xf7fee7,
      transparent: true,
      opacity: 0.95,
      side: THREE.DoubleSide,
      depthTest: false,
    });

    const backdropMat = new THREE.MeshBasicMaterial({
      color: 0x090d14,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
    });
    const innerBackdrop = new THREE.Mesh(
      new THREE.RingGeometry(0.13, 0.25, 32),
      backdropMat
    );
    innerBackdrop.renderOrder = 997;

    this.outerRing = new THREE.Mesh(
      new THREE.RingGeometry(0.16, 0.22, 32),
      this.ringMat
    );
    this.outerRing.renderOrder = 998;
    this.calibOuterRing = new THREE.Mesh(
      new THREE.RingGeometry(0.36, 0.43, 36),
      this.ringMat
    );
    this.calibOuterRing.renderOrder = 998;
    this.calibOuterRing.visible = false;
    const centerPip = new THREE.Mesh(new THREE.CircleGeometry(0.042, 16), innerMat);
    centerPip.renderOrder = 999;

    // 4 crisp crosshair tick bars
    const tickVerts = new Float32Array([
      -0.52, 0, 0, -0.1, 0, 0,
      0.1, 0, 0, 0.52, 0, 0,
      0, -0.52, 0, 0, -0.1, 0,
      0, 0.1, 0, 0, 0.52, 0,
    ]);
    const tickGeo = new THREE.BufferGeometry();
    tickGeo.setAttribute('position', new THREE.BufferAttribute(tickVerts, 3));
    this.tickMat = new THREE.LineBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.96,
      depthTest: false,
      depthWrite: false,
    });
    const ticks = new THREE.LineSegments(tickGeo, this.tickMat);
    ticks.renderOrder = 999;

    this.reticleGroup.add(
      innerBackdrop,
      this.outerRing,
      this.calibOuterRing,
      centerPip,
      ticks
    );
    this.reticleGroup.visible = false;
    this.group.add(this.reticleGroup);

    // Vertical height drop line down to y = 0 when aiming above the floor
    const dropGeo = new THREE.BufferGeometry();
    dropGeo.setAttribute('position', new THREE.BufferAttribute(this.dropPositions, 3));
    const dropMat = new THREE.LineBasicMaterial({
      color: 0xa3e635,
      transparent: true,
      opacity: 0.45,
      depthTest: true,
    });
    this.dropLine = new THREE.Line(dropGeo, dropMat);
    this.dropLine.visible = false;
    this.group.add(this.dropLine);

    // Subtle aiming guide rays from each selected fixture to the aim target
    const guideGeo = new THREE.BufferGeometry();
    guideGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(this.guidePositions, 3)
    );
    this.guideMat = new THREE.LineBasicMaterial({
      color: 0xbef264,
      transparent: true,
      opacity: 0.44,
      depthTest: true,
    });
    this.guideLines = new THREE.LineSegments(guideGeo, this.guideMat);
    this.guideLines.frustumCulled = false;
    this.guideLines.visible = false;
    this.group.add(this.guideLines);

    this.onDownBound = (ev) => this.handlePointerDown(ev);
    this.onUpBound = (ev) => this.handlePointerUp(ev);
    this.onCancelBound = (ev) => this.handlePointerCancel(ev);

    this.canvas.addEventListener('pointerdown', this.onDownBound);
    this.canvas.addEventListener('pointerup', this.onUpBound);
    this.canvas.addEventListener('pointercancel', this.onCancelBound);
  }

  public setInteractionMode(
    mode: AimInteractionMode,
    label?: string,
    nudgeStepM?: number
  ): void {
    this.interactionMode = mode;
    if (label !== undefined) {
      this.targetLabel = label;
    }
    if (nudgeStepM !== undefined && Number.isFinite(nudgeStepM) && nudgeStepM > 0) {
      this.nudgeStepM = Math.max(0.01, Math.min(1.0, nudgeStepM));
    }
    const isCalib = mode === 'calibrate';
    const colorHex = isCalib ? 0xf59e0b : 0xa3e635;
    const guideHex = isCalib ? 0xfbbf24 : 0xbef264;
    this.ringMat.color.setHex(colorHex);
    this.tickMat.color.setHex(colorHex);
    this.guideMat.color.setHex(guideHex);
    this.guideMat.opacity = isCalib || mode === 'point' ? 0.65 : 0.44;
    this.calibOuterRing.visible = isCalib;
    this.updateReadout();
  }

  public getInteractionMode(): AimInteractionMode {
    return this.interactionMode;
  }

  public getTargetLabel(): string {
    return this.targetLabel;
  }

  public setCalibrationOrigin(origin: Vec3): void {
    this.calibrationOrigin = [origin[0], origin[1], origin[2]];
  }

  public getCalibrationOrigin(): Vec3 {
    return [...this.calibrationOrigin] as Vec3;
  }

  public getCalibrationOffset(): Vec3 {
    if (!this.activeTarget) return [0, 0, 0];
    return [
      Number((this.activeTarget[0] - this.calibrationOrigin[0]).toFixed(4)),
      Number((this.activeTarget[1] - this.calibrationOrigin[1]).toFixed(4)),
      Number((this.activeTarget[2] - this.calibrationOrigin[2]).toFixed(4)),
    ];
  }

  public nudgeTarget(
    key: AimNudgeKey,
    fine: boolean,
    bounds?: RoomBounds
  ): AimHitResult | null {
    if (!this.enabled) return null;
    const base: Vec3 = this.activeTarget ?? [0, 0.01, 0];
    const camFwd = new THREE.Vector3();
    this.camera.getWorldDirection(camFwd);
    const delta = computeAimNudgeDelta(key, this.nudgeStepM, fine, [camFwd.x, camFwd.z]);
    const next = applyAimTargetNudge(base, delta, bounds);
    const surface: AimSurfaceKind = next[1] <= 0.08 ? 'floor' : this.activeSurface;
    const normal: Vec3 = surface === 'floor' ? [0, 1, 0] : this.activeNormal;
    this.setTarget(next, normal, surface);
    const hit: AimHitResult = {
      target: next,
      normal,
      surface,
      objectName: this.targetLabel || 'AimPoint',
    };
    this.callbacks.onAim(hit, true, true);
    return hit;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    this.canvas.style.cursor = enabled ? 'crosshair' : '';
    if (!enabled) {
      this.clearTarget();
    } else {
      this.updateReadout();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getTarget(): Vec3 | null {
    return this.activeTarget ? ([...this.activeTarget] as Vec3) : null;
  }

  public setTarget(
    target: Vec3 | null,
    normal: Vec3 = [0, 1, 0],
    surface: AimSurfaceKind = 'floor'
  ): void {
    if (!target) {
      this.clearTarget();
      return;
    }
    this.activeTarget = [target[0], target[1], target[2]];
    this.activeNormal = [normal[0], normal[1], normal[2]];
    this.activeSurface = surface;

    this.tmpNormal.set(normal[0], normal[1], normal[2]).normalize();
    if (this.tmpNormal.lengthSq() < 1e-4) {
      this.tmpNormal.set(0, 1, 0);
    }

    this.reticleGroup.position
      .set(target[0], target[1], target[2])
      .addScaledVector(this.tmpNormal, 0.02);
    this.tmpQuat.setFromUnitVectors(this.tmpUp, this.tmpNormal);
    this.reticleGroup.quaternion.copy(this.tmpQuat);
    this.reticleGroup.visible = true;

    if (target[1] > 0.08) {
      this.dropPositions[0] = target[0];
      this.dropPositions[1] = target[1];
      this.dropPositions[2] = target[2];
      this.dropPositions[3] = target[0];
      this.dropPositions[4] = 0.015;
      this.dropPositions[5] = target[2];
      (this.dropLine.geometry.attributes.position as THREE.BufferAttribute).needsUpdate =
        true;
      this.dropLine.visible = true;
    } else {
      this.dropLine.visible = false;
    }

    this.refreshGuideLines();
    this.updateReadout();
  }

  public clearTarget(): void {
    this.activeTarget = null;
    this.reticleGroup.visible = false;
    this.dropLine.visible = false;
    this.guideLines.visible = false;
    this.updateReadout();
  }

  public update(dt: number): void {
    if (!this.activeTarget) return;
    this.pulseTime += dt;
    const pulse = 1.0 + 0.09 * Math.sin(this.pulseTime * 4.5);
    this.outerRing.scale.set(pulse, pulse, 1);
    this.refreshGuideLines();
  }

  public raycastAtClientPoint(clientX: number, clientY: number): AimHitResult | null {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.ndc, this.camera);
    const targets = this.callbacks.getAimableObjects();
    const hits = this.raycaster.intersectObjects(targets, true);

    for (const hit of hits) {
      if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
      // Ignore invisible/helper overlays or back-side ceiling hits
      const name = this.resolveNamedObject(hit.object);
      const lower = name.toLowerCase();
      if (
        lower.includes('floorscale') ||
        lower.includes('reflection') ||
        lower.includes('setupguides')
      ) {
        continue;
      }

      const worldNormal = new THREE.Vector3(0, 1, 0);
      if (hit.face) {
        this.tmpNormMat.getNormalMatrix(hit.object.matrixWorld);
        worldNormal.copy(hit.face.normal).applyMatrix3(this.tmpNormMat).normalize();
      }

      const target: Vec3 = [
        Number(hit.point.x.toFixed(3)),
        Number(Math.max(0, hit.point.y).toFixed(3)),
        Number(hit.point.z.toFixed(3)),
      ];
      const normal: Vec3 = [
        Number(worldNormal.x.toFixed(4)),
        Number(worldNormal.y.toFixed(4)),
        Number(worldNormal.z.toFixed(4)),
      ];
      const surface = classifyAimSurface(name, normal);
      return { target, normal, surface, objectName: name };
    }

    return null;
  }

  public dispose(): void {
    this.canvas.removeEventListener('pointerdown', this.onDownBound);
    this.canvas.removeEventListener('pointerup', this.onUpBound);
    this.canvas.removeEventListener('pointercancel', this.onCancelBound);
    this.canvas.style.cursor = '';
    this.group.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.LineSegments) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  }

  private resolveNamedObject(obj: THREE.Object3D): string {
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      if (cur.name && cur.name !== 'VenueContent' && cur.name !== 'VenueScene') {
        return cur.name;
      }
      cur = cur.parent;
    }
    return '';
  }

  private refreshGuideLines(): void {
    if (!this.activeTarget) {
      this.guideLines.visible = false;
      return;
    }
    const selected = this.callbacks.getSelectedFixtures();
    const count = Math.min(64, selected.length);
    if (count === 0) {
      this.guideLines.visible = false;
      return;
    }

    const [tx, ty, tz] = this.activeTarget;
    for (let i = 0; i < count; i++) {
      const fx = selected[i];
      const base = i * 6;
      this.guidePositions[base + 0] = fx.worldPos.x;
      this.guidePositions[base + 1] = fx.worldPos.y;
      this.guidePositions[base + 2] = fx.worldPos.z;
      this.guidePositions[base + 3] = tx;
      this.guidePositions[base + 4] = ty;
      this.guidePositions[base + 5] = tz;
    }
    this.guideLines.geometry.setDrawRange(0, count * 2);
    (this.guideLines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate =
      true;
    this.guideLines.visible = true;
  }

  private updateReadout(): void {
    if (!this.readoutEl) return;
    if (!this.enabled && !this.activeTarget) {
      this.readoutEl.style.display = 'none';
      return;
    }
    const selCount = this.callbacks.getSelectedFixtures().length;
    this.readoutEl.style.display = 'block';
    const prefix =
      this.interactionMode === 'calibrate'
        ? this.targetLabel
          ? `Calibrate: ${this.targetLabel}`
          : 'Calibration Mark'
        : this.interactionMode === 'point'
          ? this.targetLabel
            ? `Aim Point: ${this.targetLabel}`
            : 'Aim Point'
          : 'Aim';

    if (!this.activeTarget) {
      this.readoutEl.textContent =
        selCount > 0
          ? `${prefix} (${selCount} selected): click floor, wall, or stage to place mark`
          : `${prefix}: select fixtures, then click a surface to aim`;
      return;
    }
    const [x, y, z] = this.activeTarget;
    const xf = (x * FEET_PER_M).toFixed(2);
    const yf = (y * FEET_PER_M).toFixed(2);
    const zf = (z * FEET_PER_M).toFixed(2);
    const surf =
      this.activeSurface[0].toUpperCase() + this.activeSurface.slice(1);
    const countText =
      selCount > 0
        ? `${selCount} head${selCount === 1 ? '' : 's'}`
        : 'no heads selected';
    const nudgeHint =
      this.interactionMode === 'point' || this.interactionMode === 'calibrate'
        ? ' | Arrows nudge, Shift fine'
        : '';
    this.readoutEl.textContent = `${prefix} (${surf}): L/R ${xf} ft, H ${yf} ft, F/B ${zf} ft | ${countText}${nudgeHint}`;
  }

  private handlePointerDown(ev: PointerEvent): void {
    if (ev.button !== 0 && ev.pointerType === 'mouse') return;
    this.activePointerIds.add(ev.pointerId);
    if (this.activePointerIds.size > 1) {
      this.hadMultiTouch = true;
      this.downPointerId = null;
      return;
    }
    this.hadMultiTouch = false;
    this.downPointerId = ev.pointerId;
    this.downX = ev.clientX;
    this.downY = ev.clientY;
  }

  private handlePointerCancel(ev: PointerEvent): void {
    this.activePointerIds.delete(ev.pointerId);
    if (this.downPointerId === ev.pointerId) {
      this.downPointerId = null;
    }
  }

  private handlePointerUp(ev: PointerEvent): void {
    this.activePointerIds.delete(ev.pointerId);
    const isTracked = this.downPointerId === ev.pointerId;
    this.downPointerId = null;
    if (!isTracked || this.hadMultiTouch) return;
    if (ev.button !== 0 && ev.pointerType === 'mouse') return;

    const moved = Math.hypot(ev.clientX - this.downX, ev.clientY - this.downY);
    // Allow generous 10 px touch slop on phones while ignoring orbit drags
    const maxMove = ev.pointerType === 'touch' ? 12 : 7;
    if (moved > maxMove) return;

    const triggerAim = this.enabled || (ev.altKey && ev.pointerType === 'mouse');
    if (!triggerAim) return;

    // If user directly tapped a fixture in Aim mode, let FixturePicker handle selection instead
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0 && !ev.altKey) {
      this.ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      this.ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.ndc, this.camera);
      const fxHits = this.raycaster
        .intersectObjects(this.callbacks.getFixtureObjects(), true)
        .filter((h) => h.object instanceof THREE.Mesh && h.object.visible);
      if (fxHits.length > 0) {
        return;
      }
    }

    const hit = this.raycastAtClientPoint(ev.clientX, ev.clientY);
    if (!hit) return;

    this.setTarget(hit.target, hit.normal, hit.surface);
    this.callbacks.onAim(hit, true);
  }
}

export function serializeAimRequest(
  target: Vec3,
  fixtures: FixtureKey[],
  commit: boolean,
  venueId?: string | null,
  rigId?: string | null
): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    version: 1,
    target: [target[0], target[1], target[2]],
    commit,
    venueId: venueId ?? null,
    rigId: rigId ?? null,
  };
  // Per PROTOCOL.md & aim.dart: omit fixtures when empty to use shared /api/viz/selection
  if (fixtures.length > 0) {
    payload.fixtures = fixtures.map((f) => ({
      fixtureId: f.fixtureId,
      member: f.member,
    }));
  }
  return payload;
}
