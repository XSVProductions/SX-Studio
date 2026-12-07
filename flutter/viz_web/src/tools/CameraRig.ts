import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { CameraPresetName, ProtocolCameraSpec, Vec3 } from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';

interface CameraTransition {
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startTarget: THREE.Vector3;
  endTarget: THREE.Vector3;
  elapsed: number;
  duration: number;
}

/**
 * Returns true only when room dimensions actually changed beyond tolerance.
 * Prevents scene.load refreshes (truss/object/fixture edits) from snapping the camera home.
 */
export function didRoomBoundsChange(
  prev: RoomBounds,
  next: RoomBounds,
  eps = 0.01
): boolean {
  return (
    Math.abs(prev.minX - next.minX) > eps ||
    Math.abs(prev.maxX - next.maxX) > eps ||
    Math.abs(prev.minY - next.minY) > eps ||
    Math.abs(prev.maxY - next.maxY) > eps ||
    Math.abs(prev.minZ - next.minZ) > eps ||
    Math.abs(prev.maxZ - next.maxZ) > eps
  );
}

/**
 * One scroll step of the "zoom through" camera, as a pure function.
 *
 * The camera never turns while zooming: camera and orbit target only ever
 * move along the line the camera already looks down, so the view direction
 * is exactly the same before and after every step. (The old step pulled the
 * target toward the mouse pointer, which turned the view left or right.)
 *
 * Scrolling in dollies the camera toward the target. Once it is [minAhead]
 * from the target it walks forward instead: camera and target slide together
 * over the floor at the same height, through the dance floor to the far
 * trusses and wall. When the target meets a wall, the camera keeps closing
 * in on it. Scrolling out backs the camera away from the target.
 *
 * [rayDir] is only used when camera and target coincide.
 */
export function computeZoomThroughStep(
  cameraPos: Vec3,
  target: Vec3,
  rayDir: Vec3,
  scrollIn: boolean,
  stepScale: number,
  bounds: RoomBounds,
  maxYOverride?: number
): { position: Vec3; target: Vec3 } {
  const minAhead = 1.6;
  const closest = 0.35;
  const targetMargin = 0.25;

  let ox = target[0] - cameraPos[0];
  let oy = target[1] - cameraPos[1];
  let oz = target[2] - cameraPos[2];
  let dist = Math.hypot(ox, oy, oz);
  if (dist < 1e-4) {
    const rl = Math.hypot(rayDir[0], rayDir[1], rayDir[2]) || 1;
    ox = rayDir[0] / rl;
    oy = rayDir[1] / rl;
    oz = rayDir[2] / rl;
    dist = 1;
  }
  const fx = ox / dist;
  const fy = oy / dist;
  const fz = oz / dist;

  const scale = Math.max(0.02, Math.min(3, stepScale));
  const dolly = Math.max(0.12, Math.min(1.8, dist * 0.14)) * scale;

  let px = cameraPos[0];
  let py = cameraPos[1];
  let pz = cameraPos[2];
  let tx = target[0];
  let ty = target[1];
  let tz = target[2];

  if (scrollIn) {
    // 1. Dolly toward the target, down to minAhead.
    const toward = Math.max(0, Math.min(dolly, dist - minAhead));
    px += fx * toward;
    py += fy * toward;
    pz += fz * toward;
    let rest = dolly - toward;
    if (rest > 1e-6) {
      // 2. Walk: camera and target slide together, level over the floor,
      // until the target meets a wall.
      const hl = Math.hypot(fx, fz);
      if (hl > 0.05) {
        const wx = fx / hl;
        const wz = fz / hl;
        const walk = Math.max(rest, 0.9 * scale);
        const room = rayRoomInside(tx, tz, wx, wz, bounds, targetMargin);
        const go = Math.max(0, Math.min(walk, room));
        px += wx * go;
        pz += wz * go;
        tx += wx * go;
        tz += wz * go;
        rest = walk - go;
      }
      // 3. Target at a wall (or looking straight down): close in on it.
      if (rest > 1e-6) {
        const now = Math.hypot(tx - px, ty - py, tz - pz);
        const closer = Math.max(0, Math.min(rest, now - closest));
        px += fx * closer;
        py += fy * closer;
        pz += fz * closer;
      }
    }
  } else {
    // The mirror of scrolling in, so scrolling out retraces the same path.
    const padX = (bounds.maxX - bounds.minX) * 0.35;
    const padZ = (bounds.maxZ - bounds.minZ) * 0.35;
    const maxY = Math.max(
      24,
      bounds.maxY * 5,
      (bounds.maxZ - bounds.minZ) * 1.4,
      (bounds.maxX - bounds.minX) * 1.4,
      maxYOverride ?? 0
    );
    const backRoom = (x: number, y: number, z: number, dx: number, dy: number, dz: number) =>
      Math.max(
        0,
        Math.min(
          axisRoom(x, dx, bounds.minX - padX, bounds.maxX + padX),
          axisRoom(y, dy, bounds.minY + 0.35, maxY),
          axisRoom(z, dz, bounds.minZ - padZ, bounds.maxZ + padZ)
        )
      );
    const close = dist < minAhead - 1e-6;
    let rest = close ? Math.max(dolly, 0.9 * scale) : dolly;
    // 1. Close in on a wall: back off to the walking distance first.
    if (close) {
      const off = Math.min(rest, minAhead - dist, backRoom(px, py, pz, -fx, -fy, -fz));
      px -= fx * off;
      py -= fy * off;
      pz -= fz * off;
      rest -= off;
      // 2. Then walk back: camera and target slide together, level.
      const hl = Math.hypot(fx, fz);
      if (rest > 1e-6 && hl > 0.05) {
        const wx = -fx / hl;
        const wz = -fz / hl;
        const go = Math.min(rest, rayRoomInside(tx, tz, wx, wz, bounds, targetMargin), backRoom(px, py, pz, wx, 0, wz));
        if (go > 0) {
          px += wx * go;
          pz += wz * go;
          tx += wx * go;
          tz += wz * go;
          rest -= go;
        }
      }
      rest = 0;
    }
    // 3. Otherwise back the camera away from the target along the view line.
    const back = Math.min(rest, backRoom(px, py, pz, -fx, -fy, -fz));
    px -= fx * back;
    py -= fy * back;
    pz -= fz * back;
  }

  return {
    position: [px, py, pz],
    target: [tx, ty, tz],
  };
}

/** How far a point at [p] can go in direction [d] (one axis) and stay in [lo, hi]. */
function axisRoom(p: number, d: number, lo: number, hi: number): number {
  if (d > 1e-9) return (hi - p) / d;
  if (d < -1e-9) return (lo - p) / d;
  return Infinity;
}

/** How far the target can walk level in (wx, wz) and stay inside the walls. */
function rayRoomInside(
  x: number,
  z: number,
  wx: number,
  wz: number,
  b: RoomBounds,
  margin: number
): number {
  return Math.min(
    axisRoom(x, wx, b.minX + margin, b.maxX - margin),
    axisRoom(z, wz, b.minZ + margin, b.maxZ - margin)
  );
}

/**
 * Computes a straight-down top-plan camera pose framing the entire room with
 * stage/front (+Z) at the top of the screen and a tiny Z offset to keep a
 * stable heading without spherical gimbal lock.
 */
export function computePlanViewPose(
  bounds: RoomBounds,
  aspect: number,
  fovDeg: number
): { position: Vec3; target: Vec3 } {
  const cx = (bounds.minX + bounds.maxX) * 0.5;
  const cz = (bounds.minZ + bounds.maxZ) * 0.5;
  const roomW = Math.max(2, bounds.maxX - bounds.minX);
  const roomL = Math.max(2, bounds.maxZ - bounds.minZ);
  const halfTan = Math.tan(
    THREE.MathUtils.degToRad(Math.max(20, Math.min(90, fovDeg)) * 0.5)
  );
  const hForZ = (roomL * 0.58) / Math.max(0.1, halfTan);
  const hForX =
    (roomW * 0.58) / Math.max(0.1, halfTan * Math.max(0.35, aspect));
  const neededY = Math.max(10, hForZ, hForX);
  const maxPlanY = Math.min(
    75,
    Math.max(24, bounds.maxY * 5, roomL * 1.4, roomW * 1.4, neededY * 1.05)
  );
  const y = THREE.MathUtils.clamp(neededY, 10, maxPlanY);
  return {
    position: [cx, y, cz - 0.05],
    target: [cx, bounds.minY + 0.2, cz],
  };
}

/**
 * Room-bounded orbit camera with smooth preset transitions (Home, Top, Front, Side, Fit),
 * walk-dolly scroll zoom-through, double-click focus, F framing, and WASD floor slide.
 */
export class CameraRig {
  public readonly camera: THREE.PerspectiveCamera;
  public readonly controls: OrbitControls;

  private readonly canvas: HTMLCanvasElement;
  private bounds: RoomBounds = {
    minX: -9,
    maxX: 9,
    minY: 0,
    maxY: 4.5,
    minZ: -12,
    maxZ: 12,
  };
  private hasInitializedBounds = false;
  private transition: CameraTransition | null = null;
  /** Where scroll zoom is gliding to; null when it has arrived. */
  private zoomGoal: { position: THREE.Vector3; target: THREE.Vector3 } | null = null;
  private namedCameras: ProtocolCameraSpec[] = [];
  private readonly userInteractListeners = new Set<() => void>();
  private readonly tmpBox = new THREE.Box3();
  private readonly tmpCenter = new THREE.Vector3();
  private readonly tmpSize = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly onWheelBound: (ev: WheelEvent) => void;
  /** Optional point filter so wheel/floor-grab ignore events outside the Perspective pane in 4-view. */
  private interactionFilter: ((clientX: number, clientY: number) => boolean) | null = null;
  /** Optional NDC mapper for Perspective sub-viewport in 4-view. */
  private ndcMapper:
    | ((clientX: number, clientY: number, rect: DOMRect) => { ndcX: number; ndcY: number } | null)
    | null = null;
  /** Setup: whether a left press on empty space may grab the floor right now. */
  private floorGrabAllowed: () => boolean = () => false;
  private placingControls = false;
  private planMode = false;
  private planMaxY = 36;
  private baseMaxDistance = 30.0;
  private prePlanPose: { position: Vec3; target: Vec3; fovDeg: number } | null = null;
  /** A left-drag in Setup holding a floor (or ceiling) point under the cursor. */
  private floorGrab: {
    pointerId: number;
    startX: number;
    startY: number;
    plane: THREE.Plane;
    anchor: THREE.Vector3;
    active: boolean;
  } | null = null;
  private readonly grabHit = new THREE.Vector3();
  private readonly onGrabDownBound: (ev: PointerEvent) => void;
  private readonly onGrabMoveBound: (ev: PointerEvent) => void;
  private readonly onGrabUpBound: (ev: PointerEvent) => void;

  constructor(canvas: HTMLCanvasElement, aspect: number) {
    this.canvas = canvas;
    this.camera = new THREE.PerspectiveCamera(50, Math.max(0.1, aspect), 0.12, 120);
    this.camera.position.set(0, 3.2, -10.5);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.1;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    // Pinch zooms straight ahead like the wheel; zooming toward the fingers turned the view.
    this.controls.zoomToCursor = false;
    this.controls.rotateSpeed = 0.72;
    this.controls.panSpeed = 0.85;
    this.controls.zoomSpeed = 1.05;
    this.controls.minDistance = 0.35;
    this.controls.maxDistance = 30.0;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.minPolarAngle = 0.04;
    this.controls.target.set(0, 1.55, 2.2);

    // Cancel animated preset transition as soon as user interacts
    this.controls.addEventListener('start', () => {
      this.transition = null;
      this.zoomGoal = null;
      for (const cb of this.userInteractListeners) {
        cb();
      }
    });

    // Capture wheel before OrbitControls so scroll glides seamlessly through the room ("zoom through")
    this.onWheelBound = (ev: WheelEvent) => {
      if (!this.controls.enabled) return;
      if (this.interactionFilter && !this.interactionFilter(ev.clientX, ev.clientY)) return;
      if (Math.abs(ev.deltaY) < 0.01) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();

      const rect = this.canvas.getBoundingClientRect();
      const mapped = this.ndcMapper ? this.ndcMapper(ev.clientX, ev.clientY, rect) : null;
      const ndcX =
        mapped?.ndcX ??
        (rect.width > 0 ? ((ev.clientX - rect.left) / rect.width) * 2 - 1 : 0);
      const ndcY =
        mapped?.ndcY ??
        (rect.height > 0 ? -((ev.clientY - rect.top) / rect.height) * 2 + 1 : 0);
      // Lines (Firefox) and pages count as more than pixels.
      const unit = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 100 : 1;
      this.zoomThrough(ev.deltaY * unit, ndcX, ndcY);
    };
    this.canvas.addEventListener('wheel', this.onWheelBound, {
      passive: false,
      capture: true,
    });

    this.onGrabDownBound = (ev) => this.handleGrabDown(ev);
    this.onGrabMoveBound = (ev) => this.handleGrabMove(ev);
    this.onGrabUpBound = (ev) => this.handleGrabUp(ev);
    this.canvas.addEventListener('pointerdown', this.onGrabDownBound);
    window.addEventListener('pointermove', this.onGrabMoveBound);
    window.addEventListener('pointerup', this.onGrabUpBound);
    window.addEventListener('pointercancel', this.onGrabUpBound);

    this.controls.update();
  }

  /**
   * Setup's placing controls. Left-drag on empty space grabs the floor and
   * slides the room under the cursor like a map, so missing an item never
   * turns the view. Right-drag turns (disabled in Plan view). Off: the usual orbit on the left button.
   */
  public setPlacingControls(on: boolean, allowed: (() => boolean) | null = null): void {
    this.placingControls = on;
    this.floorGrabAllowed = on && allowed ? allowed : () => on;
    this.applyControlLocks();
    if (!on && !this.planMode) this.floorGrab = null;
  }

  public isPlacingControls(): boolean {
    return this.placingControls;
  }

  public isPlanView(): boolean {
    return this.planMode;
  }

  /**
   * Enters straight-down Plan view for placing items: left-drag slides the map,
   * scroll glides straight down/up, and rotation/tilting are completely locked.
   */
  public enterPlanView(animate = true): boolean {
    if (this.planMode) return true;
    this.prePlanPose = this.getPose();
    this.planMode = true;
    this.controls.minPolarAngle = 0.001;
    this.applyControlLocks();

    const plan = computePlanViewPose(this.bounds, this.camera.aspect, this.camera.fov);
    this.planMaxY = Math.max(36, plan.position[1] + 6);
    this.controls.maxDistance = Math.max(this.baseMaxDistance, plan.position[1] + 8);
    const endPos = new THREE.Vector3(...plan.position);
    const endTarget = new THREE.Vector3(...plan.target);

    if (!animate) {
      this.transition = null;
      this.zoomGoal = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.controls.maxPolarAngle = 0.08;
      this.clampBounds();
      this.controls.update();
      return true;
    }

    this.zoomGoal = null;
    this.transition = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      elapsed: 0,
      duration: 0.32,
    };
    return true;
  }

  /**
   * Exits Plan view, restoring the previous 3D camera pose and turning controls.
   */
  public exitPlanView(animate = true): boolean {
    if (!this.planMode) return false;
    this.planMode = false;
    this.controls.minPolarAngle = 0.04;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.maxDistance = this.baseMaxDistance;
    this.applyControlLocks();

    const prev = this.prePlanPose;
    this.prePlanPose = null;
    if (prev) {
      const endPos = new THREE.Vector3(...prev.position);
      const endTarget = new THREE.Vector3(...prev.target);
      if (!animate) {
        this.transition = null;
        this.zoomGoal = null;
        this.camera.position.copy(endPos);
        this.controls.target.copy(endTarget);
        this.clampBounds();
        this.controls.update();
      } else {
        this.zoomGoal = null;
        this.transition = {
          startPos: this.camera.position.clone(),
          endPos,
          startTarget: this.controls.target.clone(),
          endTarget,
          elapsed: 0,
          duration: 0.32,
        };
      }
    }
    return true;
  }

  public togglePlanView(animate = true): boolean {
    if (this.planMode) {
      this.exitPlanView(animate);
      return false;
    }
    this.enterPlanView(animate);
    return true;
  }

  private applyControlLocks(): void {
    if (this.planMode) {
      this.controls.enableRotate = false;
      this.controls.mouseButtons.LEFT = -1 as unknown as THREE.MOUSE;
      this.controls.mouseButtons.RIGHT = -1 as unknown as THREE.MOUSE;
      this.controls.touches.ONE = THREE.TOUCH.PAN;
      this.controls.touches.TWO = THREE.TOUCH.DOLLY_PAN;
    } else {
      this.controls.enableRotate = true;
      this.controls.mouseButtons.LEFT = this.placingControls
        ? (-1 as unknown as THREE.MOUSE)
        : THREE.MOUSE.ROTATE;
      this.controls.mouseButtons.RIGHT = this.placingControls
        ? THREE.MOUSE.ROTATE
        : THREE.MOUSE.PAN;
      this.controls.touches.ONE = THREE.TOUCH.ROTATE;
      this.controls.touches.TWO = THREE.TOUCH.DOLLY_PAN;
    }
  }

  public setInteractionFilter(
    filter: ((clientX: number, clientY: number) => boolean) | null,
    ndcMapper?: ((clientX: number, clientY: number, rect: DOMRect) => { ndcX: number; ndcY: number } | null) | null
  ): void {
    this.interactionFilter = filter;
    this.ndcMapper = ndcMapper ?? null;
  }

  /** True while a left-drag is sliding the view over the floor. */
  public isGrabbingFloor(): boolean {
    return Boolean(this.floorGrab?.active);
  }

  private rayAt(clientX: number, clientY: number): THREE.Ray {
    const rect = this.canvas.getBoundingClientRect();
    const mapped = this.ndcMapper ? this.ndcMapper(clientX, clientY, rect) : null;
    this.ndc.set(
      mapped?.ndcX ?? (rect.width > 0 ? ((clientX - rect.left) / rect.width) * 2 - 1 : 0),
      mapped?.ndcY ?? (rect.height > 0 ? -((clientY - rect.top) / rect.height) * 2 + 1 : 0)
    );
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    return this.raycaster.ray;
  }

  private handleGrabDown(ev: PointerEvent): void {
    if ((!this.placingControls && !this.planMode) || ev.button !== 0 || ev.pointerType === 'touch') return;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (!this.controls.enabled || !this.floorGrabAllowed()) return;
    if (this.interactionFilter && !this.interactionFilter(ev.clientX, ev.clientY)) return;
    const ray = this.rayAt(ev.clientX, ev.clientY);
    // Below the horizon the floor is grabbed; above it, the ceiling.
    const dy = ray.direction.y;
    const y = dy < -0.02 ? this.bounds.minY : dy > 0.02 ? this.bounds.maxY : null;
    if (y === null) return;
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -y);
    if (!ray.intersectPlane(plane, this.grabHit)) return;
    if (this.grabHit.distanceTo(this.camera.position) > 60) return;
    this.floorGrab = {
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      plane,
      anchor: this.grabHit.clone(),
      active: false,
    };
  }

  private handleGrabMove(ev: PointerEvent): void {
    const g = this.floorGrab;
    if (!g || ev.pointerId !== g.pointerId) return;
    if (!this.controls.enabled) {
      this.floorGrab = null;
      return;
    }
    if (!g.active) {
      if (Math.hypot(ev.clientX - g.startX, ev.clientY - g.startY) < 4) return;
      g.active = true;
      this.transition = null;
      this.zoomGoal = null;
      for (const cb of this.userInteractListeners) cb();
    }
    const ray = this.rayAt(ev.clientX, ev.clientY);
    if (!ray.intersectPlane(g.plane, this.grabHit)) return;
    let dx = g.anchor.x - this.grabHit.x;
    let dz = g.anchor.z - this.grabHit.z;
    // Near the horizon one pixel spans metres; cap a single move so it never jumps.
    const len = Math.hypot(dx, dz);
    if (len > 2.5) {
      dx *= 2.5 / len;
      dz *= 2.5 / len;
    }
    this.moveFlat(dx, dz);
  }

  private handleGrabUp(ev: PointerEvent): void {
    if (this.floorGrab && ev.pointerId === this.floorGrab.pointerId) {
      this.floorGrab = null;
    }
  }

  /** Moves camera and target together over the floor, so the view never turns. */
  public moveFlat(dx: number, dz: number): void {
    this.camera.position.x += dx;
    this.camera.position.z += dz;
    this.controls.target.x += dx;
    this.controls.target.z += dz;
    this.clampBounds();
  }

  /**
   * Moves the camera smoothly along the cursor/view ray, pushing the orbit target forward
   * when approaching it so scrolling alone reaches the far wall and far trusses.
   */
  public zoomThrough(deltaY: number, ndcX = 0, ndcY = 0): void {
    if (Math.abs(deltaY) < 0.01) return;
    this.transition = null;
    for (const cb of this.userInteractListeners) {
      cb();
    }

    const scrollIn = deltaY < 0;
    // A mouse notch is about 100; a trackpad sends many small deltas, which
    // now give small steps instead of each being rounded up to a big one.
    const stepScale = Math.abs(deltaY) / 100;

    this.ndc.set(
      THREE.MathUtils.clamp(ndcX, -1, 1),
      THREE.MathUtils.clamp(ndcY, -1, 1)
    );
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const ray = this.raycaster.ray.direction;

    // Steps add up on the goal, so fast scrolling travels further without
    // the camera ever jumping: update() glides there.
    const fromPos = this.zoomGoal?.position ?? this.camera.position;
    const fromTarget = this.zoomGoal?.target ?? this.controls.target;
    const next = computeZoomThroughStep(
      [fromPos.x, fromPos.y, fromPos.z],
      [fromTarget.x, fromTarget.y, fromTarget.z],
      [ray.x, ray.y, ray.z],
      scrollIn,
      stepScale,
      this.bounds,
      this.planMode ? this.planMaxY : undefined
    );
    this.zoomGoal = {
      position: new THREE.Vector3(next.position[0], next.position[1], next.position[2]),
      target: new THREE.Vector3(next.target[0], next.target[1], next.target[2]),
    };
  }

  public setRoomBounds(bounds: RoomBounds, forceHome = false): void {
    const roomChanged =
      !this.hasInitializedBounds ||
      forceHome ||
      didRoomBoundsChange(this.bounds, bounds);
    this.bounds = { ...bounds };
    const diag = Math.hypot(
      bounds.maxX - bounds.minX,
      bounds.maxZ - bounds.minZ
    );
    this.baseMaxDistance = Math.max(16, diag * 1.15);
    this.controls.maxDistance = this.planMode
      ? Math.max(this.baseMaxDistance, this.planMaxY + 2)
      : this.baseMaxDistance;
    if (roomChanged) {
      this.hasInitializedBounds = true;
      this.applyPreset('home', false);
    } else {
      this.clampBounds();
      this.controls.update();
    }
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = Math.max(0.1, width / Math.max(1, height));
    this.camera.updateProjectionMatrix();
  }

  public setNamedCameras(cameras: ProtocolCameraSpec[]): void {
    this.namedCameras = cameras;
  }

  public onUserInteract(cb: () => void): void {
    this.userInteractListeners.add(cb);
  }

  public getPose(): { position: Vec3; target: Vec3; fovDeg: number } {
    return {
      position: [
        this.camera.position.x,
        this.camera.position.y,
        this.camera.position.z,
      ],
      target: [
        this.controls.target.x,
        this.controls.target.y,
        this.controls.target.z,
      ],
      fovDeg: this.camera.fov,
    };
  }

  public setPoseImmediate(
    position: Vec3,
    target: Vec3,
    fovDeg?: number
  ): void {
    this.transition = null;
    this.zoomGoal = null;
    this.camera.position.set(position[0], position[1], position[2]);
    this.controls.target.set(target[0], target[1], target[2]);
    if (
      typeof fovDeg === 'number' &&
      Number.isFinite(fovDeg) &&
      fovDeg >= 15 &&
      fovDeg <= 100 &&
      Math.abs(this.camera.fov - fovDeg) > 0.05
    ) {
      this.camera.fov = fovDeg;
      this.camera.updateProjectionMatrix();
    }
    this.clampBounds();
    this.controls.update();
  }

  public applyNamedCamera(idOrName: string, animate = true): boolean {
    const lower = idOrName.toLowerCase();
    const found = this.namedCameras.find(
      (c) => c.id.toLowerCase() === lower || c.name.toLowerCase() === lower
    );
    if (!found) return false;
    this.clearPlanLock();

    const endPos = new THREE.Vector3(...found.position);
    const endTarget = new THREE.Vector3(...found.target);
    if (found.fovDeg >= 15 && found.fovDeg <= 100) {
      this.camera.fov = found.fovDeg;
      this.camera.updateProjectionMatrix();
    }
    if (!animate) {
      this.transition = null;
      this.zoomGoal = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.clampBounds();
      this.controls.update();
      return true;
    }
    this.zoomGoal = null;
    this.transition = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      elapsed: 0,
      duration: 0.36,
    };
    return true;
  }

  private clearPlanLock(): void {
    if (!this.planMode) return;
    this.planMode = false;
    this.prePlanPose = null;
    this.controls.minPolarAngle = 0.04;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.applyControlLocks();
  }

  public applyPreset(
    name: CameraPresetName,
    animate = true,
    fitObjects?: THREE.Object3D[]
  ): void {
    this.clearPlanLock();
    const b = this.bounds;
    const roomW = b.maxX - b.minX;
    const roomL = b.maxZ - b.minZ;
    const roomH = b.maxY - b.minY;

    const endPos = new THREE.Vector3();
    const endTarget = new THREE.Vector3();

    switch (name) {
      case 'home': {
        // FOH elevated view looking toward DJ booth (+Z) across dance floor
        endPos.set(0, Math.min(roomH - 0.85, 3.35), -roomL * 0.44);
        endTarget.set(0, 1.45, roomL * 0.1);
        break;
      }
      case 'top': {
        // High overhead plan view (single-sided ceiling culls cleanly from above)
        const span = Math.max(roomW, roomL);
        endPos.set(0, Math.max(14, span * 0.95), -0.05);
        endTarget.set(0, 0.2, 0);
        break;
      }
      case 'front': {
        // Straight-on view from back of hall toward DJ/stage (+Z)
        endPos.set(0, roomH * 0.48, -roomL * 0.47);
        endTarget.set(0, roomH * 0.44, roomL * 0.2);
        break;
      }
      case 'side': {
        // Side elevation from left (-X) looking across dance floor and trusses
        endPos.set(-roomW * 0.62, roomH * 0.56, 0);
        endTarget.set(0, roomH * 0.42, 0.5);
        break;
      }
      case 'fit': {
        if (fitObjects && fitObjects.length > 0) {
          this.tmpBox.makeEmpty();
          for (const obj of fitObjects) {
            this.tmpBox.expandByObject(obj);
          }
          this.tmpBox.getCenter(this.tmpCenter);
          this.tmpBox.getSize(this.tmpSize);
          const radius = Math.max(
            2.0,
            Math.hypot(this.tmpSize.x, this.tmpSize.y, this.tmpSize.z) * 0.55
          );
          const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
          const dist = Math.min(
            this.controls.maxDistance * 0.85,
            (radius / Math.sin(fovRad * 0.5)) * 1.15
          );
          this.tmpDir
            .subVectors(this.camera.position, this.controls.target)
            .normalize();
          if (this.tmpDir.lengthSq() < 0.01) {
            this.tmpDir.set(0, 0.35, -0.93).normalize();
          }
          endTarget.copy(this.tmpCenter);
          endPos.copy(this.tmpCenter).addScaledVector(this.tmpDir, dist);
          endPos.y = Math.max(0.8, endPos.y);
        } else {
          endPos.set(-roomW * 0.36, roomH * 0.78, -roomL * 0.42);
          endTarget.set(0, 1.5, 1.0);
        }
        break;
      }
    }

    if (!animate) {
      this.transition = null;
      this.zoomGoal = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.clampBounds();
      this.controls.update();
      return;
    }

    this.zoomGoal = null;
    this.transition = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      elapsed: 0,
      duration: 0.36,
    };
  }

  public update(dt: number): void {
    if (this.zoomGoal && !this.transition) {
      // Ease toward the scroll goal (about 0.12 s to settle). Camera and target
      // move by the same fraction and their offsets are parallel, so the view
      // direction holds still while gliding.
      const a = 1 - Math.exp(-Math.max(0, Math.min(0.1, dt)) * 18);
      this.camera.position.lerp(this.zoomGoal.position, a);
      this.controls.target.lerp(this.zoomGoal.target, a);
      if (
        this.camera.position.distanceToSquared(this.zoomGoal.position) < 1e-6 &&
        this.controls.target.distanceToSquared(this.zoomGoal.target) < 1e-6
      ) {
        this.camera.position.copy(this.zoomGoal.position);
        this.controls.target.copy(this.zoomGoal.target);
        this.zoomGoal = null;
      }
    }
    if (this.transition) {
      this.transition.elapsed += dt;
      const t = Math.min(1, this.transition.elapsed / this.transition.duration);
      // Cubic ease-out
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(
        this.transition.startPos,
        this.transition.endPos,
        ease
      );
      this.controls.target.lerpVectors(
        this.transition.startTarget,
        this.transition.endTarget,
        ease
      );
      if (t >= 1) {
        this.transition = null;
        if (this.planMode) {
          this.controls.maxPolarAngle = 0.08;
        }
      }
    }

    this.controls.update();
    this.clampBounds();
  }

  public getBounds(): RoomBounds {
    return { ...this.bounds };
  }

  /**
   * Smoothly flies the orbit target to a clicked world point (double-click in Setup Mode),
   * pulling the camera closer if far away while keeping the target strictly inside the room.
   */
  public flyTargetTo(point: Vec3, animate = true): void {
    const b = this.bounds;
    const margin = 0.25;
    const endTarget = new THREE.Vector3(
      THREE.MathUtils.clamp(point[0], b.minX + margin, b.maxX - margin),
      THREE.MathUtils.clamp(point[1], b.minY + 0.08, b.maxY - 0.2),
      THREE.MathUtils.clamp(point[2], b.minZ + margin, b.maxZ - margin)
    );
    const endPos = new THREE.Vector3();
    if (this.planMode) {
      // Stay strictly straight down in Plan view while gliding closer over the double-clicked spot
      const nextY = THREE.MathUtils.clamp(
        Math.min(this.camera.position.y, Math.max(4.5, this.camera.position.y * 0.65)),
        4.5,
        Math.max(24, b.maxY * 5, (b.maxZ - b.minZ) * 1.4, (b.maxX - b.minX) * 1.4)
      );
      endTarget.y = b.minY + 0.2;
      endPos.set(endTarget.x, nextY, endTarget.z - 0.05);
    } else {
      const offset = this.camera.position.clone().sub(this.controls.target);
      // Come in close enough to place things by eye, keeping the same heading.
      if (offset.lengthSq() < 0.01) {
        offset.set(0, 1.2, -2.6);
      } else {
        offset.setLength(THREE.MathUtils.clamp(offset.length(), 1.8, 3.2));
      }
      endPos.copy(endTarget).add(offset);
      endPos.y = Math.max(b.minY + 0.45, Math.min(b.maxY - 0.2, endPos.y));
    }

    if (!animate) {
      this.transition = null;
      this.zoomGoal = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.clampBounds();
      this.controls.update();
      return;
    }
    this.zoomGoal = null;
    this.transition = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      elapsed: 0,
      duration: 0.34,
    };
  }

  /**
   * Slides camera and orbit target horizontally over the floor plane (WASD keys, Shift faster),
   * keeping the orbit target strictly inside the room.
   */
  public slideOnFloor(forwardInput: number, rightInput: number, dt: number, fast: boolean): void {
    if (Math.abs(forwardInput) < 1e-4 && Math.abs(rightInput) < 1e-4) return;
    this.transition = null;
    this.zoomGoal = null;
    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    if (forward.lengthSq() < 1e-4) {
      forward.set(0, 0, 1);
    } else {
      forward.normalize();
    }
    const right = new THREE.Vector3().crossVectors(forward, THREE.Object3D.DEFAULT_UP).normalize();
    const speedMps = fast ? 11.5 : 4.6;
    const move = new THREE.Vector3()
      .addScaledVector(forward, forwardInput)
      .addScaledVector(right, rightInput);
    if (move.lengthSq() > 1) move.normalize();
    move.multiplyScalar(speedMps * Math.max(0.001, Math.min(0.1, dt)));

    this.controls.target.add(move);
    this.camera.position.add(move);
    this.clampBounds();
  }

  public dispose(): void {
    this.canvas.removeEventListener('wheel', this.onWheelBound, {
      capture: true,
    });
    this.canvas.removeEventListener('pointerdown', this.onGrabDownBound);
    window.removeEventListener('pointermove', this.onGrabMoveBound);
    window.removeEventListener('pointerup', this.onGrabUpBound);
    window.removeEventListener('pointercancel', this.onGrabUpBound);
    this.controls.dispose();
  }

  /**
   * Keeps the orbit target inside the room and the camera inside a sane
   * envelope around it. Camera and target move together, so a clamp slides
   * the view instead of turning it.
   */
  private clampBounds(): void {
    const b = this.bounds;
    const margin = 0.25;
    const t = this.controls.target;
    const c = this.camera.position;
    const tx = THREE.MathUtils.clamp(t.x, b.minX + margin, b.maxX - margin) - t.x;
    const ty = THREE.MathUtils.clamp(t.y, b.minY + 0.08, b.maxY - 0.2) - t.y;
    const tz = THREE.MathUtils.clamp(t.z, b.minZ + margin, b.maxZ - margin) - t.z;
    if (tx !== 0 || ty !== 0 || tz !== 0) {
      t.x += tx;
      t.y += ty;
      t.z += tz;
      c.x += tx;
      c.y += ty;
      c.z += tz;
    }

    // Never below the floor or flung far away.
    const padX = (b.maxX - b.minX) * 0.35;
    const padZ = (b.maxZ - b.minZ) * 0.35;
    const maxY = Math.max(
      24,
      b.maxY * 5,
      (b.maxZ - b.minZ) * 1.4,
      (b.maxX - b.minX) * 1.4,
      this.planMode ? this.planMaxY : 0
    );
    const cx = THREE.MathUtils.clamp(c.x, b.minX - padX, b.maxX + padX) - c.x;
    const cy = THREE.MathUtils.clamp(c.y, b.minY + 0.3, maxY) - c.y;
    const cz = THREE.MathUtils.clamp(c.z, b.minZ - padZ, b.maxZ + padZ) - c.z;
    if (cx !== 0 || cy !== 0 || cz !== 0) {
      c.x += cx;
      c.y += cy;
      c.z += cz;
      // The target follows unless that would take it out of the room; then
      // only the camera moves (a rare corner case, far outside the hall).
      const nx = t.x + cx;
      const ny = t.y + cy;
      const nz = t.z + cz;
      if (
        nx >= b.minX + margin && nx <= b.maxX - margin &&
        ny >= b.minY + 0.08 && ny <= b.maxY - 0.2 &&
        nz >= b.minZ + margin && nz <= b.maxZ - margin
      ) {
        t.set(nx, ny, nz);
      }
    }
  }
}
