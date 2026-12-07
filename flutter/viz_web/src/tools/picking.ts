import * as THREE from 'three';
import type { FixtureKey } from '../protocol';

export type FixturePickHandler = (
  fixtureId: string,
  member: number,
  additive: boolean
) => void;

export type VenueObjectPickHandler = (objectId: string) => void;
export type StructurePickHandler = (structureId: string) => void;

const CLICK_MOVE_THRESHOLD_PX = 5;

/**
 * DPI-safe 3D fixture, truss/structure, and venue object raycast picker.
 * Always maps pointer events through canvas.getBoundingClientRect() in CSS pixels,
 * so clicks land on the exact target at 100%, 125%, and 150% display scaling.
 */
export class FixturePicker {
  private readonly canvas: HTMLCanvasElement;
  private readonly camera: THREE.Camera;
  private readonly getPickables: () => THREE.Object3D[];
  private readonly onPick: FixturePickHandler;
  private readonly getVenueObjects?: () => THREE.Object3D[];
  private readonly onPickObject?: VenueObjectPickHandler;
  private readonly getStructures?: () => THREE.Object3D[];
  private readonly onPickStructure?: StructurePickHandler;
  private readonly raycaster = new THREE.Raycaster();
  private readonly ndc = new THREE.Vector2();

  private downX = 0;
  private downY = 0;
  private pointerDown = false;
  private enabled = true;
  private viewportResolver:
    | ((clientX: number, clientY: number, rect: DOMRect) => { camera: THREE.Camera; ndcX: number; ndcY: number } | null)
    | null = null;

  private readonly onPointerDownBound: (ev: PointerEvent) => void;
  private readonly onPointerUpBound: (ev: PointerEvent) => void;

  constructor(
    canvas: HTMLCanvasElement,
    camera: THREE.Camera,
    getPickables: () => THREE.Object3D[],
    onPick: FixturePickHandler,
    getVenueObjects?: () => THREE.Object3D[],
    onPickObject?: VenueObjectPickHandler,
    getStructures?: () => THREE.Object3D[],
    onPickStructure?: StructurePickHandler
  ) {
    this.canvas = canvas;
    this.camera = camera;
    this.getPickables = getPickables;
    this.onPick = onPick;
    this.getVenueObjects = getVenueObjects;
    this.onPickObject = onPickObject;
    this.getStructures = getStructures;
    this.onPickStructure = onPickStructure;

    this.onPointerDownBound = (ev: PointerEvent) => {
      if (!this.enabled || ev.button !== 0) return;
      this.pointerDown = true;
      this.downX = ev.clientX;
      this.downY = ev.clientY;
    };

    this.onPointerUpBound = (ev: PointerEvent) => {
      if (!this.enabled || !this.pointerDown || ev.button !== 0) return;
      this.pointerDown = false;
      if (ev.altKey) return;
      const dist = Math.hypot(ev.clientX - this.downX, ev.clientY - this.downY);
      if (dist > CLICK_MOVE_THRESHOLD_PX) {
        return;
      }
      this.pickAtClientCoords(
        ev.clientX,
        ev.clientY,
        ev.shiftKey || ev.ctrlKey || ev.metaKey
      );
    };

    this.canvas.addEventListener('pointerdown', this.onPointerDownBound);
    this.canvas.addEventListener('pointerup', this.onPointerUpBound);
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public setViewportResolver(
    resolver:
      | ((clientX: number, clientY: number, rect: DOMRect) => { camera: THREE.Camera; ndcX: number; ndcY: number } | null)
      | null
  ): void {
    this.viewportResolver = resolver;
  }

  public pickAtClientCoords(
    clientX: number,
    clientY: number,
    additive: boolean
  ): FixtureKey | null {
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;

    const resolved = this.viewportResolver
      ? this.viewportResolver(clientX, clientY, rect)
      : null;
    const cam = resolved?.camera ?? this.camera;
    this.ndc.x = resolved?.ndcX ?? ((clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = resolved?.ndcY ?? -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.ndc, cam);
    const hits = this.raycaster.intersectObjects(this.getPickables(), true);

    for (const hit of hits) {
      if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
      const key = this.findFixtureKey(hit.object, hit.instanceId);
      if (key) {
        this.onPick(key.fixtureId, key.member, additive);
        return key;
      }
    }

    if (this.getVenueObjects && this.onPickObject) {
      const objHits = this.raycaster.intersectObjects(this.getVenueObjects(), true);
      for (const hit of objHits) {
        if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
        const objectId = this.findVenueObjectId(hit.object);
        if (objectId) {
          this.onPickObject(objectId);
          return null;
        }
      }
    }

    if (this.getStructures && this.onPickStructure) {
      const structHits = this.raycaster.intersectObjects(this.getStructures(), true);
      for (const hit of structHits) {
        if (!(hit.object instanceof THREE.Mesh) || !hit.object.visible) continue;
        const structureId = this.findStructureId(hit.object);
        if (structureId) {
          this.onPickStructure(structureId);
          return null;
        }
      }
    }
    return null;
  }

  public dispose(): void {
    this.canvas.removeEventListener('pointerdown', this.onPointerDownBound);
    this.canvas.removeEventListener('pointerup', this.onPointerUpBound);
  }

  private findStructureId(obj: THREE.Object3D | null): string | null {
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      const id = cur.userData?.structureId;
      if (typeof id === 'string' && id.length > 0) {
        return id;
      }
      cur = cur.parent;
    }
    return null;
  }

  private findFixtureKey(
    obj: THREE.Object3D | null,
    instanceId?: number
  ): FixtureKey | null {
    if (
      obj &&
      typeof instanceId === 'number' &&
      Array.isArray(obj.userData?.instanceFixtureKeys)
    ) {
      const k = obj.userData.instanceFixtureKeys[instanceId] as
        | FixtureKey
        | undefined;
      if (k && typeof k.fixtureId === 'string') {
        return k;
      }
    }
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      const k = cur.userData?.fixtureKey as FixtureKey | undefined;
      if (k && typeof k.fixtureId === 'string') {
        return k;
      }
      cur = cur.parent;
    }
    return null;
  }

  private findVenueObjectId(obj: THREE.Object3D | null): string | null {
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      const id = cur.userData?.venueObjectId;
      if (typeof id === 'string' && id.length > 0) {
        return id;
      }
      cur = cur.parent;
    }
    return null;
  }
}
