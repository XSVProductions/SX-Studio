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
 * Pure Blender/Unreal-style walk-dolly ("zoom through") step.
 * When scrolling IN, moves the camera forward along the view/cursor ray and,
 * once close to the orbit target, pushes BOTH camera and target forward along the ray
 * (clamped inside room walls) so scrolling alone reaches within < 1 m of the far wall
 * and far trusses. Scrolling OUT retraces back along the view ray.
 */
export function computeZoomThroughStep(
  cameraPos: Vec3,
  target: Vec3,
  rayDir: Vec3,
  scrollIn: boolean,
  stepScale: number,
  bounds: RoomBounds
): { position: Vec3; target: Vec3 } {
  const dirLen = Math.hypot(rayDir[0], rayDir[1], rayDir[2]);
  const dx = dirLen > 1e-5 ? rayDir[0] / dirLen : 0;
  const dy = dirLen > 1e-5 ? rayDir[1] / dirLen : 0;
  const dz = dirLen > 1e-5 ? rayDir[2] / dirLen : 1;

  const toTx = target[0] - cameraPos[0];
  const toTy = target[1] - cameraPos[1];
  const toTz = target[2] - cameraPos[2];
  const dist = Math.hypot(toTx, toTy, toTz);

  const clampedScale = Math.max(0.2, Math.min(3.0, stepScale));
  const stepM = Math.max(0.6, Math.min(2.4, dist * 0.22)) * clampedScale;

  const wallMargin = 0.28;
  const targetMargin = 0.2;
  const minAhead = 1.6;

  let px = cameraPos[0];
  let py = cameraPos[1];
  let pz = cameraPos[2];
  let tx = target[0];
  let ty = target[1];
  let tz = target[2];

  if (scrollIn) {
    // Move camera forward along the cursor/view ray
    px += dx * stepM;
    py += dy * stepM;
    pz += dz * stepM;

    // Clamp camera strictly inside room envelope when zooming in so it reaches < 0.3 m of far wall/truss
    px = THREE.MathUtils.clamp(px, bounds.minX + wallMargin, bounds.maxX - wallMargin);
    py = THREE.MathUtils.clamp(py, bounds.minY + 0.4, bounds.maxY - 0.25);
    pz = THREE.MathUtils.clamp(pz, bounds.minZ + wallMargin, bounds.maxZ - wallMargin);

    // Project target ahead along the cursor ray: if we approached or passed target, push target through!
    const remX = tx - px;
    const remY = ty - py;
    const remZ = tz - pz;
    const forwardAhead = remX * dx + remY * dy + remZ * dz;

    if (forwardAhead < minAhead) {
      // Zoom-through: carry target ahead of camera along the ray
      const pushDist = Math.max(minAhead, 2.2);
      tx = px + dx * pushDist;
      ty = py + dy * pushDist;
      tz = pz + dz * pushDist;
    } else {
      // Gently align target toward cursor ray (zoom-to-cursor feel) while dollying closer
      const rayPtX = px + dx * forwardAhead;
      const rayPtY = py + dy * forwardAhead;
      const rayPtZ = pz + dz * forwardAhead;
      const blend = 0.32;
      tx += (rayPtX - tx) * blend;
      ty += (rayPtY - ty) * blend;
      tz += (rayPtZ - tz) * blend;
    }
  } else {
    // Scroll OUT: back camera away along the view ray; if deep in the room, pull target back too
    const fwdLen = dist > 1e-4 ? dist : 1;
    const fx = dist > 1e-4 ? toTx / fwdLen : dx;
    const fy = dist > 1e-4 ? toTy / fwdLen : dy;
    const fz = dist > 1e-4 ? toTz / fwdLen : dz;

    px -= fx * stepM;
    py -= fy * stepM;
    pz -= fz * stepM;

    if (dist < 4.5) {
      // Pull target slightly back as well so scrolling out reverses walk-dolly cleanly
      tx -= fx * (stepM * 0.45);
      ty -= fy * (stepM * 0.2);
      tz -= fz * (stepM * 0.45);
    }

    const padX = (bounds.maxX - bounds.minX) * 0.35;
    const padZ = (bounds.maxZ - bounds.minZ) * 0.35;
    px = THREE.MathUtils.clamp(px, bounds.minX - padX, bounds.maxX + padX);
    py = THREE.MathUtils.clamp(py, bounds.minY + 0.35, Math.max(24, bounds.maxY * 5));
    pz = THREE.MathUtils.clamp(pz, bounds.minZ - padZ, bounds.maxZ + padZ);
  }

  tx = THREE.MathUtils.clamp(tx, bounds.minX + targetMargin, bounds.maxX - targetMargin);
  ty = THREE.MathUtils.clamp(ty, bounds.minY + 0.08, bounds.maxY - 0.2);
  tz = THREE.MathUtils.clamp(tz, bounds.minZ + targetMargin, bounds.maxZ - targetMargin);

  // Guard against degenerate camera == target (e.g. right against far wall)
  const finalDist = Math.hypot(tx - px, ty - py, tz - pz);
  if (finalDist < 0.35) {
    px = THREE.MathUtils.clamp(
      tx - dx * 0.45,
      bounds.minX + wallMargin,
      bounds.maxX - wallMargin
    );
    py = THREE.MathUtils.clamp(
      ty - dy * 0.45,
      bounds.minY + 0.4,
      bounds.maxY - 0.25
    );
    pz = THREE.MathUtils.clamp(
      tz - dz * 0.45,
      bounds.minZ + wallMargin,
      bounds.maxZ - wallMargin
    );
  }

  return {
    position: [px, py, pz],
    target: [tx, ty, tz],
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
  private namedCameras: ProtocolCameraSpec[] = [];
  private readonly userInteractListeners = new Set<() => void>();
  private readonly tmpBox = new THREE.Box3();
  private readonly tmpCenter = new THREE.Vector3();
  private readonly tmpSize = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();
  private readonly onWheelBound: (ev: WheelEvent) => void;

  constructor(canvas: HTMLCanvasElement, aspect: number) {
    this.canvas = canvas;
    this.camera = new THREE.PerspectiveCamera(50, Math.max(0.1, aspect), 0.12, 85);
    this.camera.position.set(0, 3.2, -10.5);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.1;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.zoomToCursor = true;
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
      for (const cb of this.userInteractListeners) {
        cb();
      }
    });

    // Capture wheel before OrbitControls so scroll glides seamlessly through the room ("zoom through")
    this.onWheelBound = (ev: WheelEvent) => {
      if (!this.controls.enabled) return;
      if (Math.abs(ev.deltaY) < 0.01) return;
      ev.preventDefault();
      ev.stopImmediatePropagation();

      const rect = this.canvas.getBoundingClientRect();
      const ndcX =
        rect.width > 0 ? ((ev.clientX - rect.left) / rect.width) * 2 - 1 : 0;
      const ndcY =
        rect.height > 0 ? -((ev.clientY - rect.top) / rect.height) * 2 + 1 : 0;
      this.zoomThrough(ev.deltaY, ndcX, ndcY);
    };
    this.canvas.addEventListener('wheel', this.onWheelBound, {
      passive: false,
      capture: true,
    });

    this.controls.update();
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
    const stepScale = Math.max(0.35, Math.min(2.5, Math.abs(deltaY) / 100));

    this.ndc.set(
      THREE.MathUtils.clamp(ndcX, -1, 1),
      THREE.MathUtils.clamp(ndcY, -1, 1)
    );
    this.camera.updateMatrixWorld();
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const ray = this.raycaster.ray.direction;

    const next = computeZoomThroughStep(
      [this.camera.position.x, this.camera.position.y, this.camera.position.z],
      [this.controls.target.x, this.controls.target.y, this.controls.target.z],
      [ray.x, ray.y, ray.z],
      scrollIn,
      stepScale,
      this.bounds
    );

    this.camera.position.set(next.position[0], next.position[1], next.position[2]);
    this.controls.target.set(next.target[0], next.target[1], next.target[2]);
    this.controls.update();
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
    this.controls.maxDistance = Math.max(16, diag * 1.15);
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

    const endPos = new THREE.Vector3(...found.position);
    const endTarget = new THREE.Vector3(...found.target);
    if (found.fovDeg >= 15 && found.fovDeg <= 100) {
      this.camera.fov = found.fovDeg;
      this.camera.updateProjectionMatrix();
    }
    if (!animate) {
      this.transition = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.clampBounds();
      this.controls.update();
      return true;
    }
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

  public applyPreset(
    name: CameraPresetName,
    animate = true,
    fitObjects?: THREE.Object3D[]
  ): void {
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
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.clampBounds();
      this.controls.update();
      return;
    }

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
    const offset = this.camera.position.clone().sub(this.controls.target);
    const maxFlyDist = Math.min(offset.length(), 6.5);
    if (offset.lengthSq() < 0.01) {
      offset.set(0, 1.4, -3.5);
    } else {
      offset.setLength(Math.max(1.8, maxFlyDist));
    }
    const endPos = endTarget.clone().add(offset);
    endPos.y = Math.max(b.minY + 0.45, Math.min(b.maxY - 0.2, endPos.y));

    if (!animate) {
      this.transition = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.clampBounds();
      this.controls.update();
      return;
    }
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
    this.controls.dispose();
  }

  private clampBounds(): void {
    const b = this.bounds;
    const margin = 0.25;
    // Keep orbit target strictly inside the room while allowing reach right up to far walls
    this.controls.target.x = THREE.MathUtils.clamp(
      this.controls.target.x,
      b.minX + margin,
      b.maxX - margin
    );
    this.controls.target.y = THREE.MathUtils.clamp(
      this.controls.target.y,
      b.minY + 0.08,
      b.maxY - 0.2
    );
    this.controls.target.z = THREE.MathUtils.clamp(
      this.controls.target.z,
      b.minZ + margin,
      b.maxZ - margin
    );

    // Keep camera within a sane envelope around the hall (never below floor or flung away)
    const padX = (b.maxX - b.minX) * 0.35;
    const padZ = (b.maxZ - b.minZ) * 0.35;
    this.camera.position.x = THREE.MathUtils.clamp(
      this.camera.position.x,
      b.minX - padX,
      b.maxX + padX
    );
    this.camera.position.y = THREE.MathUtils.clamp(
      this.camera.position.y,
      b.minY + 0.3,
      Math.max(24, b.maxY * 5)
    );
    this.camera.position.z = THREE.MathUtils.clamp(
      this.camera.position.z,
      b.minZ - padZ,
      b.maxZ + padZ
    );
  }
}
