import * as THREE from 'three';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import type {
  FixtureKey,
  GizmoTransformPayload,
  MountKind,
  PreviewGhostItem,
  Quaternion,
  RoomSpec,
  SetupToolKind,
  TrussSpec,
  Vec3,
  VenueObjectSpec,
  VizMode,
} from '../protocol';
import type { FixtureInstance } from '../scene/FixtureRig';

export const NUDGE_INCH_M = 0.0254;
export const NUDGE_FOOT_M = 0.3048;
export const NUDGE_FINE_M = 0.00254;
const FEET_PER_M = 3.2808399;

export interface SnapResult {
  position: [number, number, number];
  mount: MountKind;
  parentId: string | null;
  distanceAlongM: number | null;
  snapped: boolean;
  snapLabel?: string;
}

export interface StructureSnapResult {
  position: Vec3;
  snapped: boolean;
  snapLabel?: string;
}

export interface ObjectSnapResult {
  position: Vec3;
  snapped: boolean;
  snapLabel?: string;
}

export interface StructureTransformPayload {
  structureId: string;
  position: Vec3;
  rotation: Quaternion;
  prevPosition: Vec3;
  prevRotation: Quaternion;
  commit: boolean;
}

export interface ObjectTransformPayload {
  objectId: string;
  position: Vec3;
  rotation: Quaternion;
  scale: Vec3;
  commit: boolean;
}

/**
 * Returns true when a truss is upright or noticeably tilted (needs tilt ring in Rotate mode).
 * Straight horizontal trusses show only the single yaw ring in Rotate mode.
 */
export function isTiltedOrUprightStructure(spec: TrussSpec): boolean {
  if (spec.orientation === 'vertical') return true;
  if (!spec.rotation) return false;
  const q = new THREE.Quaternion(
    spec.rotation[0],
    spec.rotation[1],
    spec.rotation[2],
    spec.rotation[3]
  ).normalize();
  const up = new THREE.Vector3(0, 1, 0).applyQuaternion(q);
  return up.y < 0.9994; // > ~2 degrees tilt from vertical
}

export interface LiveTransformReadout {
  label: string;
  kind: 'fixture' | 'structure' | 'object';
  position: Vec3;
  yawDeg: number;
  snapLabel?: string;
}

export type NudgeKey =
  | 'ArrowUp'
  | 'ArrowDown'
  | 'ArrowLeft'
  | 'ArrowRight'
  | 'PageUp'
  | 'PageDown'
  | 'q'
  | 'e';

/**
 * Computes exact linear nudge step in metres for Setup Mode keyboard nudging:
 * - Default: 1 inch (0.0254 m)
 * - Shift: 1 foot (0.3048 m)
 * - Alt: 0.1 inch (0.00254 m)
 */
export function computeNudgeStepMeters(mods?: {
  shift?: boolean;
  alt?: boolean;
}): number {
  if (mods?.alt) return NUDGE_FINE_M;
  if (mods?.shift) return NUDGE_FOOT_M;
  return NUDGE_INCH_M;
}

/**
 * Computes exact yaw rotation nudge step in degrees for Q / E keys:
 * - Default: 1 degree
 * - Shift: 15 degrees
 */
export function computeRotateNudgeDeg(mods?: { shift?: boolean }): number {
  return mods?.shift ? 15 : 1;
}

/**
 * Returns plain-word tooltip text for a TransformControls gizmo handle axis.
 */
export function describeGizmoAxisTooltip(
  axis: string | null,
  tool: SetupToolKind
): string | null {
  if (!axis) return null;
  if (tool === 'rotate') {
    if (axis === 'X') return 'Drag red ring to tilt truss';
    if (axis === 'Y') return 'Drag green ring to turn left and right';
    return 'Drag ring to rotate item';
  }
  if (axis === 'X') return 'Drag red arrow to move Left and Right';
  if (axis === 'Y') return 'Drag green arrow to raise or lower height';
  if (axis === 'Z') return 'Drag blue arrow to move Front and Back';
  return 'Drag handle to move item';
}

export function formatTransformReadoutText(info: LiveTransformReadout): string {
  const xFt = (info.position[0] * FEET_PER_M).toFixed(2);
  const yFt = (info.position[1] * FEET_PER_M).toFixed(2);
  const zFt = (info.position[2] * FEET_PER_M).toFixed(2);
  const yaw = Math.round(info.yawDeg);
  const snap = info.snapLabel ? ` | Snap: ${info.snapLabel}` : '';
  return `${info.label} | L/R ${xFt} ft, Height ${yFt} ft, F/B ${zFt} ft | Yaw ${yaw} deg${snap}`;
}

/**
 * Pure context-scoped snapping helper for Setup mode fixtures.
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
          snapLabel: truss.name || 'Totem top',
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
          snapLabel: truss.name || 'Truss',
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
          snapLabel: truss.name || 'Truss',
        };
      }
    }
  }

  if (best) {
    return best;
  }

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
      snapLabel: 'Floor',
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

function getTrussEndpoints(
  truss: TrussSpec,
  posOverride?: Vec3
): [Vec3, Vec3] {
  const p = posOverride ?? truss.position;
  const halfLen = Math.max(0.25, truss.length * 0.5);
  const localAxis =
    truss.orientation === 'vertical'
      ? new THREE.Vector3(0, halfLen, 0)
      : truss.orientation === 'z'
        ? new THREE.Vector3(0, 0, halfLen)
        : new THREE.Vector3(halfLen, 0, 0);
  if (truss.rotation) {
    localAxis.applyQuaternion(
      new THREE.Quaternion(
        truss.rotation[0],
        truss.rotation[1],
        truss.rotation[2],
        truss.rotation[3]
      ).normalize()
    );
  }
  return [
    [p[0] - localAxis.x, p[1] - localAxis.y, p[2] - localAxis.z],
    [p[0] + localAxis.x, p[1] + localAxis.y, p[2] + localAxis.z],
  ];
}

/**
 * Pure Setup Mode snapping for straight and upright trusses:
 * - Upright totems snap cleanly onto the floor (centre y = length * 0.5)
 * - Snaps truss ends magnetically to nearby endpoints of other trusses
 * - Snaps cleanly to room walls and clamps inside room envelope
 */
export function snapStructurePosition(
  pos: Vec3,
  truss: TrussSpec,
  otherTrusses: readonly TrussSpec[],
  room: RoomSpec,
  endSnapRadiusM = 0.38,
  wallSnapMarginM = 0.25
): StructureSnapResult {
  const halfSize = Math.max(0.1, truss.size * 0.5);
  const halfLen = Math.max(0.25, truss.length * 0.5);
  const isVertical = truss.orientation === 'vertical';
  const minY = isVertical ? halfLen : halfSize;
  const maxY = Math.max(minY, room.height - (isVertical ? halfLen : halfSize));

  let x = pos[0];
  let y = Math.max(minY, Math.min(maxY, pos[1]));
  let z = pos[2];
  let snapped = false;
  let snapLabel: string | undefined;

  // 1. Magnetic truss end-to-end snapping
  const myEnds = getTrussEndpoints(truss, [x, y, z]);
  let bestEndDist = endSnapRadiusM;
  let bestShift: Vec3 | null = null;
  for (const other of otherTrusses) {
    if (other.id === truss.id) continue;
    const otherEnds = getTrussEndpoints(other);
    for (const a of myEnds) {
      for (const b of otherEnds) {
        const d = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        if (d < bestEndDist) {
          bestEndDist = d;
          bestShift = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
        }
      }
    }
  }
  if (bestShift) {
    x += bestShift[0];
    y = Math.max(minY, Math.min(maxY, y + bestShift[1]));
    z += bestShift[2];
    snapped = true;
    snapLabel = 'Truss end';
  }

  // 2. Floor snap (upright totems sit cleanly on floor; horizontal near floor snaps to resting height)
  if (isVertical && Math.abs(y - halfLen) <= 0.35) {
    y = halfLen;
    snapped = true;
    snapLabel = snapLabel ? `${snapLabel}, Floor` : 'Floor';
  } else if (!isVertical && y <= halfSize + 0.22) {
    y = halfSize;
    snapped = true;
    snapLabel = snapLabel ? `${snapLabel}, Floor` : 'Floor';
  }

  // 3. Room walls snap & clamp
  const halfExtX = truss.orientation === 'x' ? halfLen : halfSize;
  const halfExtZ = truss.orientation === 'z' ? halfLen : halfSize;
  const limX = Math.max(0.2, room.width * 0.5 - halfExtX - 0.04);
  const limZ = Math.max(0.2, room.length * 0.5 - halfExtZ - 0.04);

  if (Math.abs(x - -limX) <= wallSnapMarginM) {
    x = -limX;
    snapped = true;
    snapLabel = 'Left wall';
  } else if (Math.abs(x - limX) <= wallSnapMarginM) {
    x = limX;
    snapped = true;
    snapLabel = 'Right wall';
  } else {
    x = Math.max(-limX, Math.min(limX, x));
  }

  if (Math.abs(z - -limZ) <= wallSnapMarginM) {
    z = -limZ;
    snapped = true;
    snapLabel = 'Back wall';
  } else if (Math.abs(z - limZ) <= wallSnapMarginM) {
    z = limZ;
    snapped = true;
    snapLabel = 'Front wall';
  } else {
    z = Math.max(-limZ, Math.min(limZ, z));
  }

  return { position: [x, y, z], snapped, snapLabel };
}

/**
 * Pure Setup Mode snapping for venue objects (floor + room walls).
 */
export function snapObjectPosition(
  pos: Vec3,
  room: RoomSpec,
  wallSnapMarginM = 0.25
): ObjectSnapResult {
  const limX = Math.max(0.25, room.width * 0.5 - 0.25);
  const limZ = Math.max(0.25, room.length * 0.5 - 0.25);
  let x = Math.max(-limX, Math.min(limX, pos[0]));
  let y = Math.max(0, Math.min(room.height - 0.15, pos[1]));
  let z = Math.max(-limZ, Math.min(limZ, pos[2]));
  let snapped = false;
  let snapLabel: string | undefined;

  if (y <= 0.28) {
    y = 0;
    snapped = true;
    snapLabel = 'Floor';
  }
  if (Math.abs(x - -limX) <= wallSnapMarginM) {
    x = -limX;
    snapped = true;
    snapLabel = 'Left wall';
  } else if (Math.abs(x - limX) <= wallSnapMarginM) {
    x = limX;
    snapped = true;
    snapLabel = 'Right wall';
  }
  if (Math.abs(z - -limZ) <= wallSnapMarginM) {
    z = -limZ;
    snapped = true;
    snapLabel = 'Back wall';
  } else if (Math.abs(z - limZ) <= wallSnapMarginM) {
    z = limZ;
    snapped = true;
    snapLabel = 'Front wall';
  }

  return { position: [x, y, z], snapped, snapLabel };
}

export interface AttachedTargetRef {
  kind: 'fixture' | 'structure' | 'object';
  fixtureKey?: FixtureKey;
  structureId?: string;
  objectId?: string;
}

/**
 * Decides whether pressing on another pickable item's 3D body should win over
 * the currently selected item's Move/Rotate gizmo handle.
 *
 * - When nothing else is under the pointer (`otherDist === null`), the gizmo
 *   always wins so arrows and rings stay easy to grab.
 * - When another item is under the pointer, it wins if it is closer than (or
 *   within `overlapBiasM` of) the gizmo handle hit, preventing a truss's move
 *   arrow along the truss from hijacking presses on heads hung on that truss.
 */
export function shouldOtherItemBeatGizmo(
  otherDist: number | null,
  gizmoDist: number | null,
  overlapBiasM = 0.25
): boolean {
  if (otherDist === null || !Number.isFinite(otherDist)) return false;
  if (gizmoDist === null || !Number.isFinite(gizmoDist)) return true;
  return otherDist <= gizmoDist + overlapBiasM;
}

/**
 * Decides whether another pickable item under the press should win over the
 * currently selected item's body.
 *
 * When a truss/structure is selected, heads hung along its centerline often sit
 * slightly behind the truss's front chord (by ~half the truss width, ~0.15 m).
 * Allowing a small overlap margin for structures matches FixturePicker's
 * fixture-first priority so pressing a hung head picks and drags the head.
 */
export function shouldOtherItemBeatAttachedBody(
  attachedKind: AttachedTargetRef['kind'],
  otherDist: number | null,
  bodyDist: number | null,
  trussOverlapBiasM = 0.3
): boolean {
  if (otherDist === null || !Number.isFinite(otherDist)) return false;
  if (bodyDist === null || !Number.isFinite(bodyDist)) return true;
  const bias = attachedKind === 'structure' ? trussOverlapBiasM : -0.01;
  return otherDist <= bodyDist + bias;
}

/**
 * Multi-touch gestures (two-finger pinch/pan on phones and tablets) must always
 * cancel single-finger Setup item dragging so the camera zooms/pans cleanly
 * without accidentally moving a truss or fixture.
 */
export function shouldCancelTouchDrag(activeTouchCount: number): boolean {
  return activeTouchCount >= 2;
}

export interface SetupToolsCallbacks {
  onDraggingChanged(dragging: boolean): void;
  onDrag(payload: GizmoTransformPayload): void;
  onCommit(payload: GizmoTransformPayload): void;
  onStructureTransform?(payload: StructureTransformPayload): void;
  onObjectTransform?(payload: ObjectTransformPayload): void;
  onTransformReadout?(info: LiveTransformReadout | null): void;
  onAxisTooltip?(text: string | null): void;
  /**
   * A plain press in Setup that missed the selected item: select whatever is
   * under it now, so one press-and-drag picks an item up and moves it.
   */
  onPressUnselected?(clientX: number, clientY: number): void;
  /**
   * Hit-tests the currently attached fixture (needed when procedural fixtures
   * are rendered in shared InstancedMesh batches rather than child meshes of fx.root).
   */
  hitTestAttachedFixture?(
    raycaster: THREE.Raycaster,
    fixtureKey: FixtureKey
  ): number | null;
  /**
   * Returns the nearest ray hit distance to any pickable item OTHER than the
   * currently attached target (fixtures, structures, venue objects), or null.
   */
  hitTestOtherPickable?(
    raycaster: THREE.Raycaster,
    attached: AttachedTargetRef
  ): number | null;
}

type AttachedTarget =
  | { kind: 'fixture'; fixture: FixtureInstance }
  | { kind: 'structure'; structureId: string; group: THREE.Group; spec: TrussSpec }
  | { kind: 'object'; objectId: string; group: THREE.Object3D; spec: VenueObjectSpec };

/**
 * Setup mode gizmos (TransformControls) for fixtures, straight/upright trusses,
 * and venue objects, with floor/wall/truss-end snapping, arrow/Q/E keyboard nudging,
 * live transform readout, gizmo handle tooltips, and array ghost previews.
 */
export class SetupTools {
  public readonly group = new THREE.Group();

  private readonly camera: THREE.Camera;
  private readonly domElement: HTMLElement;
  private readonly transformControls: TransformControls;
  private readonly transformHelper: THREE.Object3D;
  private readonly ghostGroup = new THREE.Group();
  private readonly ghostMat: THREE.MeshBasicMaterial;
  private readonly ghostBodyGeo: THREE.CylinderGeometry;
  private readonly ghostArrowGeo: THREE.ConeGeometry;
  private readonly callbacks: SetupToolsCallbacks;

  private mode: VizMode = 'live';
  private tool: SetupToolKind = 'select';
  private attached: AttachedTarget | null = null;
  private trusses: TrussSpec[] = [];
  private room: RoomSpec = {
    width: 18,
    length: 24,
    height: 4.5,
    danceFloorWidth: 8.5,
    danceFloorLength: 8.5,
  };
  private isDragging = false;
  private readonly tmpEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  private readonly bodyRaycaster = new THREE.Raycaster();
  private readonly bodyNdc = new THREE.Vector2();
  private readonly dragHit = new THREE.Vector3();
  private readonly activeTouchIds = new Set<number>();
  private readonly gizmoDragStartPos = new THREE.Vector3();
  private readonly gizmoDragStartQuat = new THREE.Quaternion();
  private suppressNextGizmoCommit = false;
  private bodyDrag: {
    pointerId: number;
    startX: number;
    startY: number;
    plane: THREE.Plane;
    startPos: THREE.Vector3;
    isTouch: boolean;
    offsetX: number;
    offsetZ: number;
    active: boolean;
    lastX: number;
    lastY: number;
  } | null = null;
  private readonly onBodyDownBound: (ev: PointerEvent) => void;
  private readonly onBodyMoveBound: (ev: PointerEvent) => void;
  private readonly onBodyUpBound: (ev: PointerEvent) => void;

  constructor(
    camera: THREE.Camera,
    domElement: HTMLElement,
    callbacks: SetupToolsCallbacks
  ) {
    this.camera = camera;
    this.domElement = domElement;
    this.callbacks = callbacks;
    this.group.name = 'SetupTools';

    this.transformControls = new TransformControls(camera, domElement);
    this.transformControls.setSize(0.48);
    this.transformControls.enabled = false;
    this.simplifyGizmo();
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
      this.isDragging = dragging;
      if (dragging) {
        const obj = this.getAttachedObject3D();
        if (obj) {
          this.gizmoDragStartPos.copy(obj.position);
          this.gizmoDragStartQuat.copy(obj.quaternion);
        }
      }
      this.callbacks.onDraggingChanged(dragging);
      if (!dragging && this.attached) {
        if (this.suppressNextGizmoCommit) {
          this.suppressNextGizmoCommit = false;
        } else {
          this.emitCurrentTransform(true, true);
        }
      }
      if (!dragging) {
        this.callbacks.onTransformReadout?.(null);
      }
    });

    this.transformControls.addEventListener('axis-changed', (ev) => {
      const axis = typeof ev.value === 'string' ? ev.value : null;
      this.callbacks.onAxisTooltip?.(
        describeGizmoAxisTooltip(axis, this.tool)
      );
    });

    this.transformControls.addEventListener('objectChange', () => {
      if (!this.attached) return;
      // Local-only update every change (no bridge spam during drag; commit fires on release)
      this.emitCurrentTransform(false, true);
    });

    this.onBodyDownBound = (ev) => this.handleBodyPointerDown(ev);
    this.onBodyMoveBound = (ev) => this.handleBodyPointerMove(ev);
    this.onBodyUpBound = (ev) => this.handleBodyPointerUp(ev);
    this.domElement.addEventListener('pointerdown', this.onBodyDownBound, {
      capture: true,
    });
    window.addEventListener('pointermove', this.onBodyMoveBound);
    window.addEventListener('pointerup', this.onBodyUpBound);
    window.addEventListener('pointercancel', this.onBodyUpBound);
  }

  /**
   * Strips clutter from Three.js TransformControls:
   * - Move: keeps only X/Z floor arrows and a single +Y height arrow (no plane squares, no center octahedron).
   * - Rotate: keeps only Y yaw ring (and X tilt ring when enabled for tilted/upright trusses; no Z/E/XYZE rings).
   * - Helpers: removes all infinite axis/start/end/delta guide lines.
   */
  private simplifyGizmo(): void {
    const tc = this.transformControls as unknown as {
      _gizmo?: {
        gizmo?: Record<string, THREE.Object3D>;
        picker?: Record<string, THREE.Object3D>;
        helper?: Record<string, THREE.Object3D>;
      };
    };
    const g = tc._gizmo;
    if (!g) return;

    const filterGroup = (
      group: THREE.Object3D | undefined,
      keepNames: Set<string>,
      dropDownY = false
    ) => {
      if (!group) return;
      for (let i = group.children.length - 1; i >= 0; i--) {
        const child = group.children[i];
        if (!keepNames.has(child.name)) {
          group.remove(child);
          continue;
        }
        if (dropDownY && child.name === 'Y') {
          if (child.position.y < -0.1) {
            group.remove(child);
            continue;
          }
          const mesh = child as THREE.Mesh;
          if (mesh.geometry) {
            mesh.geometry.computeBoundingBox();
            const bb = mesh.geometry.boundingBox;
            if (bb && bb.max.y < 0.05 && bb.min.y < -0.1) {
              group.remove(child);
              continue;
            }
          }
        }
      }
    };

    const moveKeep = new Set(['X', 'Y', 'Z']);
    filterGroup(g.gizmo?.translate, moveKeep, true);
    filterGroup(g.picker?.translate, moveKeep, true);
    // Slim the invisible move-arrow hit cones perpendicular to each axis so they
    // hug the visible arrows without engulfing heads hung nearby on a selected truss.
    if (g.picker?.translate) {
      for (const child of g.picker.translate.children) {
        if (child.name === 'X') {
          child.scale.y *= 0.68;
          child.scale.z *= 0.68;
        } else if (child.name === 'Y') {
          child.scale.x *= 0.68;
          child.scale.z *= 0.68;
        } else if (child.name === 'Z') {
          child.scale.x *= 0.68;
          child.scale.y *= 0.68;
        }
      }
    }
    g.helper?.translate?.clear();

    const rotKeep = new Set(['X', 'Y']);
    filterGroup(g.gizmo?.rotate, rotKeep, false);
    filterGroup(g.picker?.rotate, rotKeep, false);
    g.helper?.rotate?.clear();
  }

  private getPointerRay(ev: { clientX: number; clientY: number }): THREE.Ray {
    const rect = this.domElement.getBoundingClientRect();
    this.bodyNdc.x =
      rect.width > 0 ? ((ev.clientX - rect.left) / rect.width) * 2 - 1 : 0;
    this.bodyNdc.y =
      rect.height > 0 ? -((ev.clientY - rect.top) / rect.height) * 2 + 1 : 0;
    this.camera.updateMatrixWorld();
    this.bodyRaycaster.setFromCamera(this.bodyNdc, this.camera);
    return this.bodyRaycaster.ray;
  }

  private refreshGizmoHover(ev: { clientX: number; clientY: number }): void {
    if (!this.transformControls.enabled || this.isDragging) return;
    this.transformHelper.updateMatrixWorld(true);
    this.getPointerRay(ev);
    const tc = this.transformControls as unknown as {
      pointerHover?: (pointer: { x: number; y: number; button: number }) => void;
    };
    tc.pointerHover?.call(this.transformControls, { x: this.bodyNdc.x, y: this.bodyNdc.y, button: -1 });
  }

  /** True when a press should belong to the selected item (gizmo hovered or a drag running). */
  public isPointerBusy(): boolean {
    return this.isDragging || this.bodyDrag !== null || (this.attached !== null && this.transformControls.axis !== null);
  }

  /**
   * While an item is dragged by its body near the edge of the view, how hard
   * to slide the view that way (forward, right, each -1 to 1), so the item can
   * be carried across the room. Null when not dragging or away from the edges.
   */
  public edgePanInput(): { forward: number; right: number } | null {
    const drag = this.bodyDrag;
    if (!drag || !drag.active) return null;
    const rect = this.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return edgePanFromPointer(drag.lastX - rect.left, drag.lastY - rect.top, rect.width, rect.height);
  }

  /** Keeps the dragged item under the cursor after the view slid. */
  public refreshBodyDrag(): void {
    const drag = this.bodyDrag;
    if (!drag || !drag.active) return;
    this.placeBodyAt(drag.lastX, drag.lastY);
  }

  private placeBodyAt(clientX: number, clientY: number): void {
    const drag = this.bodyDrag;
    if (!drag) return;
    const obj = this.getAttachedObject3D();
    if (!obj) return;
    const ray = this.getPointerRay({ clientX, clientY });
    if (!ray.intersectPlane(drag.plane, this.dragHit)) return;
    obj.position.x = this.dragHit.x + drag.offsetX;
    obj.position.z = this.dragHit.z + drag.offsetZ;
    this.emitCurrentTransform(false, true);
  }

  private getAttachedTargetRef(): AttachedTargetRef | null {
    if (!this.attached) return null;
    if (this.attached.kind === 'fixture') {
      return {
        kind: 'fixture',
        fixtureKey: {
          fixtureId: this.attached.fixture.spec.fixtureId,
          member: this.attached.fixture.spec.member,
        },
      };
    }
    if (this.attached.kind === 'structure') {
      return { kind: 'structure', structureId: this.attached.structureId };
    }
    return { kind: 'object', objectId: this.attached.objectId };
  }

  private hitTestAttachedBody(): number | null {
    if (!this.attached) return null;
    if (this.attached.kind === 'fixture') {
      const fxKey: FixtureKey = {
        fixtureId: this.attached.fixture.spec.fixtureId,
        member: this.attached.fixture.spec.member,
      };
      if (this.callbacks.hitTestAttachedFixture) {
        return this.callbacks.hitTestAttachedFixture(this.bodyRaycaster, fxKey);
      }
      const hits = this.bodyRaycaster.intersectObject(
        this.attached.fixture.root,
        true
      );
      for (const hit of hits) {
        if (hit.object instanceof THREE.Mesh && hit.object.visible) {
          return hit.distance;
        }
      }
      return null;
    }
    const hits = this.bodyRaycaster.intersectObject(this.attached.group, true);
    for (const hit of hits) {
      if (hit.object instanceof THREE.Mesh && hit.object.visible) {
        return hit.distance;
      }
    }
    return null;
  }

  private getGizmoHandleHitDistance(axis: string): number | null {
    const tc = this.transformControls as unknown as {
      _gizmo?: {
        gizmo?: Record<string, THREE.Object3D>;
        picker?: Record<string, THREE.Object3D>;
      };
    };
    const modeKey = this.tool === 'rotate' ? 'rotate' : 'translate';
    const visualGroup = tc._gizmo?.gizmo?.[modeKey];
    const pickerGroup = tc._gizmo?.picker?.[modeKey];

    const nearestIn = (group: THREE.Object3D | undefined): number | null => {
      if (!group) return null;
      const targets = group.children.filter(
        (c) => c.name === axis && c.visible
      );
      if (targets.length === 0) return null;
      const hits = this.bodyRaycaster.intersectObjects(targets, true);
      return hits.length > 0 ? hits[0].distance : null;
    };

    return nearestIn(visualGroup) ?? nearestIn(pickerGroup);
  }

  private cancelBodyDrag(): void {
    const drag = this.bodyDrag;
    if (!drag) return;
    this.bodyDrag = null;
    if (drag.active) {
      const obj = this.getAttachedObject3D();
      if (obj) {
        obj.position.copy(drag.startPos);
        this.emitCurrentTransform(false, false);
      }
      this.isDragging = false;
      this.domElement.style.cursor = '';
      this.callbacks.onTransformReadout?.(null);
      this.callbacks.onDraggingChanged(false);
    }
  }

  private cancelActiveGizmoDrag(): void {
    const tc = this.transformControls as unknown as {
      dragging?: boolean;
      pointerUp?: (pointer: { x: number; y: number; button: number }) => void;
    };
    if (!tc.dragging) return;
    this.suppressNextGizmoCommit = true;
    const obj = this.getAttachedObject3D();
    if (obj) {
      obj.position.copy(this.gizmoDragStartPos);
      obj.quaternion.copy(this.gizmoDragStartQuat);
      this.emitCurrentTransform(false, false);
    }
    tc.pointerUp?.call(this.transformControls, { x: 0, y: 0, button: 0 });
    this.callbacks.onAxisTooltip?.(null);
  }

  private handleBodyPointerDown(ev: PointerEvent): void {
    if (ev.pointerType === 'touch') {
      this.activeTouchIds.add(ev.pointerId);
      if (shouldCancelTouchDrag(this.activeTouchIds.size)) {
        this.cancelBodyDrag();
        this.cancelActiveGizmoDrag();
        this.transformControls.enabled = false;
        return;
      }
    }
    if (
      this.mode !== 'setup' ||
      ev.button !== 0 ||
      ev.shiftKey ||
      ev.ctrlKey ||
      ev.altKey ||
      ev.metaKey ||
      this.isDragging
    ) {
      return;
    }
    // Check gizmo hover afresh; hover state is only as new as the last frame/move.
    if (this.attached) this.refreshGizmoHover(ev);
    let ray = this.getPointerRay(ev);
    let gizmoYieldedToOther = false;
    if (this.attached && this.transformControls.axis !== null) {
      const ref = this.getAttachedTargetRef();
      const otherDist =
        ref && this.callbacks.hitTestOtherPickable
          ? this.callbacks.hitTestOtherPickable(this.bodyRaycaster, ref)
          : null;
      const gizmoDist = this.getGizmoHandleHitDistance(
        this.transformControls.axis
      );
      if (!shouldOtherItemBeatGizmo(otherDist, gizmoDist)) {
        return;
      }
      // Another item's body (e.g., a head hung on the selected truss) wins over the arrow.
      gizmoYieldedToOther = true;
      this.transformControls.axis = null;
    }

    let obj = this.getAttachedObject3D();
    let hitDist =
      !gizmoYieldedToOther && obj ? this.hitTestAttachedBody() : null;
    if (hitDist !== null && !gizmoYieldedToOther) {
      const ref = this.getAttachedTargetRef();
      const otherDist =
        ref && this.callbacks.hitTestOtherPickable
          ? this.callbacks.hitTestOtherPickable(this.bodyRaycaster, ref)
          : null;
      if (ref && shouldOtherItemBeatAttachedBody(ref.kind, otherDist, hitDist)) {
        hitDist = null;
      }
    }
    if (hitDist === null) {
      // Missed the selected item (or another item beat its gizmo): pick up what is under the press.
      if (!this.callbacks.onPressUnselected) return;
      this.callbacks.onPressUnselected(ev.clientX, ev.clientY);
      obj = this.getAttachedObject3D();
      if (!obj) return;
      ray = this.getPointerRay(ev);
      hitDist = this.hitTestAttachedBody();
      if (hitDist === null) return;
    }
    if (!obj) return;

    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -obj.position.y);
    const useHorizontalPlane =
      Math.abs(obj.position.y - ray.origin.y) >= 0.25 &&
      ray.intersectPlane(plane, this.dragHit) !== null &&
      this.dragHit.distanceTo(ray.origin) < 80;
    if (!useHorizontalPlane) {
      // When the camera sits at nearly the same height as the dragged truss or
      // hung head, the horizontal plane y = obj.y is edge-on. Slide across a
      // camera-facing vertical plane through the item so dragging stays smooth.
      const camFwd = new THREE.Vector3();
      this.camera.getWorldDirection(camFwd);
      camFwd.y = 0;
      if (camFwd.lengthSq() < 1e-4) camFwd.set(0, 0, 1);
      else camFwd.normalize();
      plane.setFromNormalAndCoplanarPoint(camFwd, obj.position);
      if (!ray.intersectPlane(plane, this.dragHit)) {
        ray.at(hitDist, this.dragHit);
      }
    }

    // Prevent OrbitControls from hijacking a mouse floor-slide drag; for touch,
    // allow pointerdown through so a second finger can start pinch/pan cleanly.
    if (ev.pointerType !== 'touch') {
      ev.stopImmediatePropagation();
    }
    try {
      this.domElement.focus({ preventScroll: true });
    } catch {
      // Ignore focus errors in restricted frames
    }

    this.bodyDrag = {
      pointerId: ev.pointerId,
      startX: ev.clientX,
      startY: ev.clientY,
      plane,
      startPos: obj.position.clone(),
      isTouch: ev.pointerType === 'touch',
      offsetX: obj.position.x - this.dragHit.x,
      offsetZ: obj.position.z - this.dragHit.z,
      active: false,
      lastX: ev.clientX,
      lastY: ev.clientY,
    };
  }

  private handleBodyPointerMove(ev: PointerEvent): void {
    const drag = this.bodyDrag;
    if (!drag || ev.pointerId !== drag.pointerId || !this.attached) return;
    if (drag.isTouch && shouldCancelTouchDrag(this.activeTouchIds.size)) {
      this.cancelBodyDrag();
      return;
    }

    if (!drag.active) {
      if (Math.hypot(ev.clientX - drag.startX, ev.clientY - drag.startY) < 4) {
        return;
      }
      drag.active = true;
      this.isDragging = true;
      this.transformControls.enabled = false;
      this.domElement.style.cursor = 'grabbing';
      this.callbacks.onDraggingChanged(true);
    }

    drag.lastX = ev.clientX;
    drag.lastY = ev.clientY;
    this.placeBodyAt(ev.clientX, ev.clientY);
  }

  private handleBodyPointerUp(ev: PointerEvent): void {
    if (ev.pointerType === 'touch') {
      this.activeTouchIds.delete(ev.pointerId);
    }
    const drag = this.bodyDrag;
    if (!drag || ev.pointerId !== drag.pointerId) {
      if (ev.pointerType === 'touch' && this.activeTouchIds.size === 0 && !this.isDragging && !this.bodyDrag) {
        this.syncGizmoState();
      }
      return;
    }
    this.bodyDrag = null;
    if (!drag.active) {
      if (ev.pointerType === 'touch' && this.activeTouchIds.size === 0) {
        this.syncGizmoState();
      }
      return;
    }

    this.isDragging = false;
    this.domElement.style.cursor = '';
    this.syncGizmoState();
    this.emitCurrentTransform(true, true);
    this.callbacks.onTransformReadout?.(null);
    this.callbacks.onDraggingChanged(false);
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
    if (fixture && !fixture.spec.locked) {
      this.attached = { kind: 'fixture', fixture };
    } else {
      this.attached = null;
    }
    this.syncGizmoState();
  }

  public attachStructure(
    target: { group: THREE.Group; spec: TrussSpec } | null
  ): void {
    if (target) {
      this.attached = {
        kind: 'structure',
        structureId: target.spec.id,
        group: target.group,
        spec: target.spec,
      };
    } else {
      this.attached = null;
    }
    this.syncGizmoState();
  }

  public attachObject(
    target: { group: THREE.Object3D; spec: VenueObjectSpec } | null
  ): void {
    if (target) {
      this.attached = {
        kind: 'object',
        objectId: target.spec.id,
        group: target.group,
        spec: target.spec,
      };
    } else {
      this.attached = null;
    }
    this.syncGizmoState();
  }

  public getAttachedObject3D(): THREE.Object3D | null {
    if (!this.attached) return null;
    if (this.attached.kind === 'fixture') return this.attached.fixture.root;
    return this.attached.group;
  }

  public hasSelection(): boolean {
    return this.attached !== null;
  }

  public isDraggingGizmo(): boolean {
    return this.isDragging;
  }

  /**
   * Nudges the currently selected fixture, truss, or object using Setup Mode keyboard shortcuts:
   * - Arrow keys: 1 inch (Shift = 1 ft, Alt = 0.1 in) along camera-aligned room axes
   * - PageUp / PageDown: height up / down (same step modifiers)
   * - Q / E: rotate yaw left / right by 1 deg (Shift = 15 deg)
   */
  public nudgeSelected(
    key: NudgeKey,
    mods?: { shift?: boolean; alt?: boolean }
  ): LiveTransformReadout | null {
    if (this.mode !== 'setup' || !this.attached) return null;
    const obj = this.getAttachedObject3D();
    if (!obj) return null;

    if (key === 'q' || key === 'e') {
      const deg = computeRotateNudgeDeg(mods) * (key === 'q' ? 1 : -1);
      const qDelta = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        THREE.MathUtils.degToRad(deg)
      );
      obj.quaternion.premultiply(qDelta).normalize();
      return this.emitCurrentTransform(true, false);
    }

    const step = computeNudgeStepMeters(mods);
    if (key === 'PageUp' || key === 'PageDown') {
      obj.position.y += key === 'PageUp' ? step : -step;
      return this.emitCurrentTransform(true, false);
    }

    // Align arrow keys cleanly with the nearest room cardinal axis from the camera's viewpoint
    const camFwd = new THREE.Vector3();
    this.camera.getWorldDirection(camFwd);
    camFwd.y = 0;
    if (camFwd.lengthSq() < 1e-4) camFwd.set(0, 0, 1);
    else camFwd.normalize();

    let fx = 0;
    let fz = 0;
    if (Math.abs(camFwd.z) >= Math.abs(camFwd.x)) {
      fz = camFwd.z >= 0 ? 1 : -1;
    } else {
      fx = camFwd.x >= 0 ? 1 : -1;
    }
    // Right vector in Y-up right-handed coords: cross(fwd, up) = (-fz, 0, fx)
    const rx = -fz;
    const rz = fx;

    if (key === 'ArrowUp') {
      obj.position.x += fx * step;
      obj.position.z += fz * step;
    } else if (key === 'ArrowDown') {
      obj.position.x -= fx * step;
      obj.position.z -= fz * step;
    } else if (key === 'ArrowRight') {
      obj.position.x += rx * step;
      obj.position.z += rz * step;
    } else if (key === 'ArrowLeft') {
      obj.position.x -= rx * step;
      obj.position.z -= rz * step;
    }

    return this.emitCurrentTransform(true, false);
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
    this.domElement.removeEventListener('pointerdown', this.onBodyDownBound, {
      capture: true,
    });
    window.removeEventListener('pointermove', this.onBodyMoveBound);
    window.removeEventListener('pointerup', this.onBodyUpBound);
    window.removeEventListener('pointercancel', this.onBodyUpBound);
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
      this.attached !== null;

    if (active && this.attached) {
      const obj = this.getAttachedObject3D()!;
      this.transformControls.attach(obj);
      if (this.tool === 'rotate') {
        const allowTilt =
          this.attached.kind === 'structure' &&
          isTiltedOrUprightStructure(this.attached.spec);
        this.transformControls.showX = allowTilt;
        this.transformControls.showY = true;
        this.transformControls.showZ = false;
      } else {
        this.transformControls.showX = true;
        this.transformControls.showY = true;
        this.transformControls.showZ = true;
      }
      this.transformHelper.visible = true;
      this.transformControls.enabled = true;
    } else {
      this.transformControls.detach();
      this.transformHelper.visible = false;
      this.transformControls.enabled = false;
      this.callbacks.onAxisTooltip?.(null);
    }
  }

  private emitCurrentTransform(
    commit: boolean,
    applySnap: boolean
  ): LiveTransformReadout | null {
    if (!this.attached) return null;

    if (this.attached.kind === 'fixture') {
      const fx = this.attached.fixture;
      const p = fx.root.position;
      let position: Vec3 = [p.x, p.y, p.z];
      let mount: MountKind = fx.spec.mount;
      let parentId: string | null = fx.spec.parentId ?? null;
      let distanceAlongM: number | null = fx.spec.distanceAlongM ?? null;
      let snapLabel: string | undefined;

      if (applySnap && this.tool === 'move') {
        const snap = snapPositionToMounts(position, this.trusses, this.room);
        position = snap.position;
        mount = snap.mount;
        parentId = snap.parentId;
        distanceAlongM = snap.distanceAlongM;
        snapLabel = snap.snapLabel;
        fx.root.position.set(position[0], position[1], position[2]);
      } else {
        const halfW = this.room.width * 0.5 - 0.12;
        const halfL = this.room.length * 0.5 - 0.12;
        position = [
          Math.max(-halfW, Math.min(halfW, position[0])),
          Math.max(0.01, Math.min(this.room.height - 0.08, position[1])),
          Math.max(-halfL, Math.min(halfL, position[2])),
        ];
        fx.root.position.set(position[0], position[1], position[2]);
      }

      const q = fx.root.quaternion;
      fx.poseDirty = true;
      const payload: GizmoTransformPayload = {
        fixtureId: fx.spec.fixtureId,
        member: fx.spec.member,
        position,
        rotation: [q.x, q.y, q.z, q.w],
        mount,
        parentId,
        distanceAlongM,
      };
      if (commit) this.callbacks.onCommit(payload);
      else this.callbacks.onDrag(payload);

      this.tmpEuler.setFromQuaternion(q, 'YXZ');
      const readout: LiveTransformReadout = {
        label: fx.spec.name || fx.spec.fixtureId,
        kind: 'fixture',
        position,
        yawDeg: THREE.MathUtils.radToDeg(this.tmpEuler.y),
        snapLabel,
      };
      this.callbacks.onTransformReadout?.(readout);
      return readout;
    }

    if (this.attached.kind === 'structure') {
      const { group, spec, structureId } = this.attached;
      const prevPosition: Vec3 = [
        spec.position[0],
        spec.position[1],
        spec.position[2],
      ];
      const prevRotation: Quaternion = spec.rotation
        ? [spec.rotation[0], spec.rotation[1], spec.rotation[2], spec.rotation[3]]
        : [0, 0, 0, 1];
      const p = group.position;
      let position: Vec3 = [p.x, p.y, p.z];
      let snapLabel: string | undefined;

      if (applySnap && this.tool === 'move') {
        const snap = snapStructurePosition(position, spec, this.trusses, this.room);
        position = snap.position;
        snapLabel = snap.snapLabel;
        group.position.set(position[0], position[1], position[2]);
      } else {
        const halfSize = Math.max(0.1, spec.size * 0.5);
        const halfLen = Math.max(0.25, spec.length * 0.5);
        const isVert = spec.orientation === 'vertical';
        const minY = isVert ? halfLen : halfSize;
        const maxY = Math.max(minY, this.room.height - (isVert ? halfLen : halfSize));
        const limX = Math.max(0.2, this.room.width * 0.5 - (spec.orientation === 'x' ? halfLen : halfSize));
        const limZ = Math.max(0.2, this.room.length * 0.5 - (spec.orientation === 'z' ? halfLen : halfSize));
        position = [
          Math.max(-limX, Math.min(limX, position[0])),
          Math.max(minY, Math.min(maxY, position[1])),
          Math.max(-limZ, Math.min(limZ, position[2])),
        ];
        group.position.set(position[0], position[1], position[2]);
      }

      const q = group.quaternion;
      const hoistGroup = group.userData?.hoistGroup as THREE.Object3D | undefined;
      if (hoistGroup) {
        hoistGroup.quaternion.copy(q).invert();
      }
      const rot: Quaternion = [q.x, q.y, q.z, q.w];
      spec.position = [...position] as Vec3;
      spec.rotation = [...rot] as Quaternion;

      this.callbacks.onStructureTransform?.({
        structureId,
        position,
        rotation: rot,
        prevPosition,
        prevRotation,
        commit,
      });

      this.tmpEuler.setFromQuaternion(q, 'YXZ');
      const readout: LiveTransformReadout = {
        label: spec.name || structureId,
        kind: 'structure',
        position,
        yawDeg: THREE.MathUtils.radToDeg(this.tmpEuler.y),
        snapLabel,
      };
      this.callbacks.onTransformReadout?.(readout);
      return readout;
    }

    // Venue object
    const { group, spec, objectId } = this.attached;
    const p = group.position;
    let position: Vec3 = [p.x, p.y, p.z];
    let snapLabel: string | undefined;

    if (applySnap && this.tool === 'move') {
      const snap = snapObjectPosition(position, this.room);
      position = snap.position;
      snapLabel = snap.snapLabel;
      group.position.set(position[0], position[1], position[2]);
    } else {
      const limX = Math.max(0.25, this.room.width * 0.5 - 0.25);
      const limZ = Math.max(0.25, this.room.length * 0.5 - 0.25);
      position = [
        Math.max(-limX, Math.min(limX, position[0])),
        Math.max(0, Math.min(this.room.height - 0.15, position[1])),
        Math.max(-limZ, Math.min(limZ, position[2])),
      ];
      group.position.set(position[0], position[1], position[2]);
    }

    const q = group.quaternion;
    const rot: Quaternion = [q.x, q.y, q.z, q.w];
    const scale: Vec3 = [group.scale.x, group.scale.y, group.scale.z];
    spec.position = [...position] as Vec3;
    spec.rotation = [...rot] as Quaternion;
    spec.scale = [...scale] as Vec3;

    this.callbacks.onObjectTransform?.({
      objectId,
      position,
      rotation: rot,
      scale,
      commit,
    });

    this.tmpEuler.setFromQuaternion(q, 'YXZ');
    const readout: LiveTransformReadout = {
      label: spec.name || objectId,
      kind: 'object',
      position,
      yawDeg: THREE.MathUtils.radToDeg(this.tmpEuler.y),
      snapLabel,
    };
    this.callbacks.onTransformReadout?.(readout);
    return readout;
  }
}

/**
 * How hard to slide the view while a dragged item is near an edge of the
 * view: zero more than 56 px in, full speed at the edge and beyond it.
 * Forward is toward the top of the view, right toward its right side.
 */
export function edgePanFromPointer(
  x: number,
  y: number,
  width: number,
  height: number,
  margin = 56
): { forward: number; right: number } | null {
  const m = Math.max(1, Math.min(margin, width / 4, height / 4));
  const ramp = (inside: number) => Math.max(0, Math.min(1, (m - inside) / m));
  const right = ramp(width - x) - ramp(x);
  const forward = ramp(y) - ramp(height - y);
  if (Math.abs(right) < 1e-3 && Math.abs(forward) < 1e-3) return null;
  return { forward, right };
}
