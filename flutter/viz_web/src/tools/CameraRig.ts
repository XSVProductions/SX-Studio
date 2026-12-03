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
 * Room-bounded orbit camera with smooth preset transitions (Home, Top, Front, Side, Fit).
 * Keeps target strictly inside the room and clamps camera distance so a drag can never
 * lose the venue in space.
 */
export class CameraRig {
  public readonly camera: THREE.PerspectiveCamera;
  public readonly controls: OrbitControls;

  private bounds: RoomBounds = {
    minX: -9,
    maxX: 9,
    minY: 0,
    maxY: 4.5,
    minZ: -12,
    maxZ: 12,
  };
  private transition: CameraTransition | null = null;
  private namedCameras: ProtocolCameraSpec[] = [];
  private readonly userInteractListeners = new Set<() => void>();
  private readonly tmpBox = new THREE.Box3();
  private readonly tmpCenter = new THREE.Vector3();
  private readonly tmpSize = new THREE.Vector3();
  private readonly tmpDir = new THREE.Vector3();

  constructor(canvas: HTMLCanvasElement, aspect: number) {
    this.camera = new THREE.PerspectiveCamera(50, Math.max(0.1, aspect), 0.12, 85);
    this.camera.position.set(0, 3.2, -10.5);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.1;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    // Zoom directly toward cursor/pinch point so user can reach any corner or far wall cleanly
    this.controls.zoomToCursor = true;
    this.controls.rotateSpeed = 0.72;
    this.controls.panSpeed = 0.85;
    this.controls.zoomSpeed = 1.05;
    this.controls.minDistance = 0.6;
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

    this.controls.update();
  }

  public setRoomBounds(bounds: RoomBounds): void {
    this.bounds = { ...bounds };
    const diag = Math.hypot(
      bounds.maxX - bounds.minX,
      bounds.maxZ - bounds.minZ
    );
    this.controls.maxDistance = Math.max(16, diag * 1.15);
    this.applyPreset('home', false);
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
