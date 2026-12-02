import * as THREE from 'three';
import type { Vec3 } from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';

export interface CameraKeyframe {
  position: Vec3;
  target: Vec3;
  fovDeg?: number;
  durationSec?: number;
}

export interface EvaluatedCameraPose {
  position: Vec3;
  target: Vec3;
  fovDeg: number;
  finished: boolean;
}

const DEFAULT_SEG_SEC = 3.2;
const DEFAULT_FOV_DEG = 50;

function catmullRomScalar(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number
): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

function catmullRomVec3(
  p0: Vec3,
  p1: Vec3,
  p2: Vec3,
  p3: Vec3,
  t: number
): Vec3 {
  return [
    catmullRomScalar(p0[0], p1[0], p2[0], p3[0], t),
    catmullRomScalar(p0[1], p1[1], p2[1], p3[1], t),
    catmullRomScalar(p0[2], p1[2], p2[2], p3[2], t),
  ];
}

/**
 * Evaluates a smooth Catmull-Rom spline camera flythrough path across keyframes.
 * Supports both open paths (stopping smoothly at the final key) and closed loops.
 */
export function evaluateFlythroughPath(
  keys: readonly CameraKeyframe[],
  elapsedSec: number,
  loop: boolean
): EvaluatedCameraPose | null {
  const n = keys.length;
  if (n === 0) return null;
  if (n === 1) {
    return {
      position: [...keys[0].position] as Vec3,
      target: [...keys[0].target] as Vec3,
      fovDeg: keys[0].fovDeg ?? DEFAULT_FOV_DEG,
      finished: !loop,
    };
  }

  const segCount = loop ? n : n - 1;
  const durations: number[] = [];
  let totalSec = 0;
  for (let i = 0; i < segCount; i++) {
    const raw = keys[i].durationSec;
    const d =
      typeof raw === 'number' && Number.isFinite(raw) && raw > 0.15
        ? raw
        : DEFAULT_SEG_SEC;
    durations.push(d);
    totalSec += d;
  }

  let tTime = Math.max(0, elapsedSec);
  let finished = false;
  if (loop) {
    tTime = totalSec > 0 ? tTime % totalSec : 0;
  } else if (tTime >= totalSec) {
    const last = keys[n - 1];
    return {
      position: [...last.position] as Vec3,
      target: [...last.target] as Vec3,
      fovDeg: last.fovDeg ?? DEFAULT_FOV_DEG,
      finished: true,
    };
  }

  let segIdx = 0;
  let accum = 0;
  for (let i = 0; i < segCount; i++) {
    if (tTime <= accum + durations[i] || i === segCount - 1) {
      segIdx = i;
      break;
    }
    accum += durations[i];
  }

  const segT = THREE.MathUtils.clamp(
    (tTime - accum) / Math.max(0.001, durations[segIdx]),
    0,
    1
  );
  // Subtle S-curve smoothing on open paths; linear timing across knots on loops
  const u = loop
    ? segT
    : segT * segT * (3 - 2 * segT);

  const idx = (i: number): number => {
    if (loop) {
      return ((i % n) + n) % n;
    }
    return Math.max(0, Math.min(n - 1, i));
  };

  const k0 = keys[idx(segIdx - 1)];
  const k1 = keys[idx(segIdx)];
  const k2 = keys[idx(segIdx + 1)];
  const k3 = keys[idx(segIdx + 2)];

  const position = catmullRomVec3(k0.position, k1.position, k2.position, k3.position, u);
  const target = catmullRomVec3(k0.target, k1.target, k2.target, k3.target, u);
  const fov1 = k1.fovDeg ?? DEFAULT_FOV_DEG;
  const fov2 = k2.fovDeg ?? DEFAULT_FOV_DEG;
  const fovDeg = fov1 + (fov2 - fov1) * u;

  return { position, target, fovDeg, finished };
}

/**
 * Evaluates a smooth auto-orbit client presentation path inside the venue.
 */
export function evaluatePresentationOrbit(
  bounds: RoomBounds,
  elapsedSec: number
): EvaluatedCameraPose {
  const roomW = Math.max(6, bounds.maxX - bounds.minX);
  const roomL = Math.max(6, bounds.maxZ - bounds.minZ);
  const roomH = Math.max(3, bounds.maxY - bounds.minY);
  const cx = (bounds.minX + bounds.maxX) * 0.5;
  const cz = (bounds.minZ + bounds.maxZ) * 0.5 + roomL * 0.05;

  const rx = Math.min(roomW * 0.41, 7.8);
  const rz = Math.min(roomL * 0.42, 10.2);
  // Start from the classic FOH view (-Z) and glide smoothly around the room
  const angle = -Math.PI * 0.5 + elapsedSec * 0.16;
  const x = cx + Math.cos(angle) * rx;
  const z = cz + Math.sin(angle) * rz;
  const baseY = Math.min(roomH - 0.9, Math.max(1.8, roomH * 0.58));
  const y = THREE.MathUtils.clamp(
    baseY + Math.sin(elapsedSec * 0.34) * Math.min(0.55, roomH * 0.12),
    1.2,
    roomH - 0.65
  );

  return {
    position: [x, y, z],
    target: [cx, Math.min(roomH * 0.36, 1.55), cz + roomL * 0.06],
    fovDeg: 50,
    finished: false,
  };
}

export class FlythroughRig {
  private keys: CameraKeyframe[] = [];
  private playing = false;
  private loop = true;
  private elapsedSec = 0;

  public getKeys(): CameraKeyframe[] {
    return this.keys.map((k) => ({
      position: [...k.position] as Vec3,
      target: [...k.target] as Vec3,
      fovDeg: k.fovDeg,
      durationSec: k.durationSec,
    }));
  }

  public getKeyCount(): number {
    return this.keys.length;
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public addKey(
    position: Vec3,
    target: Vec3,
    fovDeg = DEFAULT_FOV_DEG,
    durationSec = DEFAULT_SEG_SEC
  ): number {
    this.keys.push({
      position: [
        Number(position[0].toFixed(3)),
        Number(position[1].toFixed(3)),
        Number(position[2].toFixed(3)),
      ],
      target: [
        Number(target[0].toFixed(3)),
        Number(target[1].toFixed(3)),
        Number(target[2].toFixed(3)),
      ],
      fovDeg,
      durationSec,
    });
    return this.keys.length;
  }

  public setKeys(keys: CameraKeyframe[]): void {
    this.keys = keys.map((k) => ({
      position: [...k.position] as Vec3,
      target: [...k.target] as Vec3,
      fovDeg: k.fovDeg ?? DEFAULT_FOV_DEG,
      durationSec: k.durationSec ?? DEFAULT_SEG_SEC,
    }));
    this.elapsedSec = 0;
  }

  public clearKeys(): void {
    this.keys = [];
    this.playing = false;
    this.elapsedSec = 0;
  }

  public play(loop = true): boolean {
    if (this.keys.length < 2) {
      this.playing = false;
      return false;
    }
    this.loop = loop;
    this.elapsedSec = 0;
    this.playing = true;
    return true;
  }

  public stop(): void {
    this.playing = false;
  }

  public step(dt: number): EvaluatedCameraPose | null {
    if (!this.playing || this.keys.length < 2) return null;
    this.elapsedSec += Math.max(0, dt);
    const pose = evaluateFlythroughPath(this.keys, this.elapsedSec, this.loop);
    if (!pose || pose.finished) {
      this.playing = false;
    }
    return pose;
  }
}
