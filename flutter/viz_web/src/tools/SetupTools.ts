import * as THREE from 'three';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import type {
  GizmoTransformPayload,
  MountKind,
  PreviewGhostItem,
  RoomSpec,
  SetupToolKind,
  TrussSpec,
  VizMode,
} from '../protocol';
import type { FixtureInstance } from '../scene/FixtureRig';

export interface SnapResult {
  position: [number, number, number];
  mount: MountKind;
  parentId: string | null;
  distanceAlongM: number | null;
  snapped: boolean;
}

/**
 * Pure context-scoped snapping helper for Setup mode.
 * Snaps ONLY to real mounting lines/points (horizontal trusses, vertical totem tops,
 * and room floor), never random geometry.
 */
export function snapPositionToMounts(
  pos: [number, number, number],
  trusses: TrussSpec[],
  room: RoomSpec,
  snapRadiusM = 0.65
): SnapResult {
  let bestDist = snapRadiusM;
  let best: SnapResult | null = null;

  for (const truss of trusses) {
    if (truss.orientation === 'vertical') {
      // Snap upright onto totem top plate
      const topY = truss.position[1] + truss.length * 0.5 + 0.02;
      const d = Math.hypot(
        pos[0] - truss.position[0],
        pos[1] - topY,
        pos[2] - truss.position[2]
      );
      if (d < bestDist) {
        bestDist = d;
        best = {
          position: [truss.position[0], topY, truss.position[2]],
          mount: 'upright',
          parentId: truss.id,
          distanceAlongM: 0,
          snapped: true,
        };
      }
      continue;
    }

    const underY = truss.position[1] - truss.size * 0.5;
    const halfLen = truss.length * 0.5;
    if (truss.orientation === 'x') {
      const clampedX = Math.max(
        truss.position[0] - halfLen,
        Math.min(truss.position[0] + halfLen, pos[0])
      );
      const d = Math.hypot(
        pos[0] - clampedX,
        pos[1] - underY,
        pos[2] - truss.position[2]
      );
      if (d < bestDist) {
        bestDist = d;
        best = {
          position: [clampedX, underY, truss.position[2]],
          mount: 'hung',
          parentId: truss.id,
          distanceAlongM: clampedX - (truss.position[0] - halfLen),
          snapped: true,
        };
      }
    } else {
      const clampedZ = Math.max(
        truss.position[2] - halfLen,
        Math.min(truss.position[2] + halfLen, pos[2])
      );
      const d = Math.hypot(
        pos[0] - truss.position[0],
        pos[1] - underY,
        pos[2] - clampedZ
      );
      if (d < bestDist) {
        bestDist = d;
        best = {
          position: [truss.position[0], underY, clampedZ],
          mount: 'hung',
          parentId: truss.id,
          distanceAlongM: clampedZ - (truss.position[2] - halfLen),
          snapped: true,
        };
      }
    }
  }

  if (best) {
    return best;
  }

  // Clamp inside room envelope and optionally snap to floor
  const halfW = room.width * 0.5 - 0.15;
  const halfL = room.length * 0.5 - 0.15;
  const cx = Math.max(-halfW, Math.min(halfW, pos[0]));
  const cz = Math.max(-halfL, Math.min(halfL, pos[2]));
  const cy = Math.max(0.01, Math.min(room.height - 0.1, pos[1]));

  if (cy <= 0.35) {
    return {
      position: [cx, 0.01, cz],
      mount: 'floor',
      parentId: null,
      distanceAlongM: null,
      snapped: true,
    };
  }

  return {
    position: [cx, cy, cz],
    mount: 'hung',
    parentId: null,
    distanceAlongM: null,
    snapped: false,
  };
}

export interface SetupToolsCallbacks {
  onDraggingChanged(dragging: boolean): void;
  onDrag(payload: GizmoTransformPayload): void;
  onCommit(payload: GizmoTransformPayload): void;
}

/**
 * Setup mode gizmos (TransformControls), context-scoped truss/totem snapping,
 * and translucent array ghost preview.
 */
export class SetupTools {
  public readonly group = new THREE.Group();

  private readonly transformControls: TransformControls;
  private readonly transformHelper: THREE.Object3D;
  private readonly ghostGroup = new THREE.Group();
  private readonly ghostMat: THREE.MeshBasicMaterial;
  private readonly ghostBodyGeo: THREE.CylinderGeometry;
  private readonly ghostArrowGeo: THREE.ConeGeometry;
  private readonly callbacks: SetupToolsCallbacks;

  private mode: VizMode = 'live';
  private tool: SetupToolKind = 'select';
  private attachedFixture: FixtureInstance | null = null;
  private trusses: TrussSpec[] = [];
  private room: RoomSpec = {
    width: 18,
    length: 24,
    height: 4.5,
    danceFloorWidth: 8.5,
    danceFloorLength: 8.5,
  };
  private lastDragEmitMs = 0;

  constructor(
    camera: THREE.Camera,
    domElement: HTMLElement,
    callbacks: SetupToolsCallbacks
  ) {
    this.callbacks = callbacks;
    this.group.name = 'SetupTools';

    this.transformControls = new TransformControls(camera, domElement);
    this.transformControls.setSize(0.75);
    this.transformControls.enabled = false;
    this.transformHelper = this.transformControls.getHelper();
    this.transformHelper.visible = false;
    this.group.add(this.transformHelper);

    this.ghostMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      wireframe: false,
      depthWrite: false,
    });
    this.ghostBodyGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.34, 10, 1);
    this.ghostArrowGeo = new THREE.ConeGeometry(0.07, 0.22, 3);
    this.ghostArrowGeo.rotateX(Math.PI * 0.5);
    this.group.add(this.ghostGroup);

    this.transformControls.addEventListener('dragging-changed', (ev) => {
      const dragging = Boolean(ev.value);
      this.callbacks.onDraggingChanged(dragging);
      if (!dragging && this.attachedFixture) {
        const payload = this.buildPayload(this.attachedFixture, true);
        this.callbacks.onCommit(payload);
      }
    });

    this.transformControls.addEventListener('objectChange', () => {
      if (!this.attachedFixture) return;
      const now = performance.now();
      if (now - this.lastDragEmitMs < 66) return; // ~15 Hz throttled preview
      this.lastDragEmitMs = now;
      const payload = this.buildPayload(this.attachedFixture, true);
      this.callbacks.onDrag(payload);
    });
  }

  public setVenueContext(room: RoomSpec, trusses: TrussSpec[]): void {
    this.room = { ...room };
    this.trusses = trusses;
  }

  public setMode(mode: VizMode): void {
    this.mode = mode;
    this.syncGizmoState();
  }

  public setTool(tool: SetupToolKind): void {
    this.tool = tool;
    if (tool === 'move') {
      this.transformControls.setMode('translate');
    } else if (tool === 'rotate') {
      this.transformControls.setMode('rotate');
    }
    this.syncGizmoState();
  }

  public attachFixture(fixture: FixtureInstance | null): void {
    this.attachedFixture = fixture && !fixture.spec.locked ? fixture : null;
    this.syncGizmoState();
  }

  public setPreviewGhosts(items: PreviewGhostItem[]): void {
    this.ghostGroup.clear();
    for (const item of items) {
      const g = new THREE.Group();
      g.position.set(item.position[0], item.position[1], item.position[2]);
      g.quaternion.set(
        item.rotation[0],
        item.rotation[1],
        item.rotation[2],
        item.rotation[3]
      );
      const body = new THREE.Mesh(this.ghostBodyGeo, this.ghostMat);
      body.position.y = item.mount === 'hung' ? -0.18 : 0.18;
      const arrow = new THREE.Mesh(this.ghostArrowGeo, this.ghostMat);
      arrow.position.set(0, item.mount === 'hung' ? -0.12 : 0.12, 0.28);
      g.add(body, arrow);
      this.ghostGroup.add(g);
    }
  }

  public dispose(): void {
    this.transformControls.detach();
    this.transformControls.dispose();
    this.ghostGroup.clear();
    this.ghostMat.dispose();
    this.ghostBodyGeo.dispose();
    this.ghostArrowGeo.dispose();
  }

  private syncGizmoState(): void {
    const active =
      this.mode === 'setup' &&
      (this.tool === 'move' || this.tool === 'rotate') &&
      this.attachedFixture !== null;

    if (active && this.attachedFixture) {
      this.transformControls.attach(this.attachedFixture.root);
      this.transformHelper.visible = true;
      this.transformControls.enabled = true;
    } else {
      this.transformControls.detach();
      this.transformHelper.visible = false;
      this.transformControls.enabled = false;
    }
  }

  private buildPayload(
    fx: FixtureInstance,
    applySnap: boolean
  ): GizmoTransformPayload {
    const p = fx.root.position;
    let position: [number, number, number] = [p.x, p.y, p.z];
    let mount: MountKind = fx.spec.mount;
    let parentId: string | null = fx.spec.parentId ?? null;
    let distanceAlongM: number | null = fx.spec.distanceAlongM ?? null;

    if (applySnap && this.tool === 'move') {
      const snap = snapPositionToMounts(position, this.trusses, this.room);
      position = snap.position;
      mount = snap.mount;
      parentId = snap.parentId;
      distanceAlongM = snap.distanceAlongM;
      fx.root.position.set(position[0], position[1], position[2]);
    }

    const q = fx.root.quaternion;
    fx.poseDirty = true;
    return {
      fixtureId: fx.spec.fixtureId,
      member: fx.spec.member,
      position,
      rotation: [q.x, q.y, q.z, q.w],
      mount,
      parentId,
      distanceAlongM,
    };
  }
}
