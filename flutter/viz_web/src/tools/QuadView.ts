import * as THREE from 'three';
import type { Vec3, ViewLayoutMode, ViewPaneId } from '../protocol';
import type { RoomBounds } from '../scene/VenueScene';

export type OrthoPaneId = 'top' | 'front' | 'side';

export interface QuadViewportRect {
  /** Left edge in CSS pixels from canvas left (matches WebGL setViewport x). */
  x: number;
  /** Bottom edge in CSS pixels from canvas bottom (matches WebGL setViewport y). */
  y: number;
  width: number;
  height: number;
}

export interface OrthoPaneState {
  panU: number;
  panV: number;
  zoom: number;
}

export interface OrthoFraming {
  left: number;
  right: number;
  top: number;
  bottom: number;
  near: number;
  far: number;
  position: Vec3;
  target: Vec3;
  up: Vec3;
  worldWidth: number;
  worldHeight: number;
}

export const QUAD_PHONE_MAX_WIDTH = 600;
export const ORTHO_MIN_ZOOM = 0.35;
export const ORTHO_MAX_ZOOM = 12.0;

/**
 * Narrow / phone viewports (<= 600 px, e.g. 390 px) show one view at a time
 * with a switcher rather than four tiny quadrants.
 */
export function isPhoneQuadViewport(cssWidth: number): boolean {
  return cssWidth <= QUAD_PHONE_MAX_WIDTH;
}

/**
 * Returns the WebGL bottom-left-origin viewport rect in CSS pixels for [pane],
 * or null if that pane is not visible in the current layout.
 */
export function getQuadPaneRect(
  pane: ViewPaneId,
  totalW: number,
  totalH: number,
  phoneMode: boolean,
  activePane: ViewPaneId
): QuadViewportRect | null {
  const w = Math.max(2, Math.floor(totalW));
  const h = Math.max(2, Math.floor(totalH));
  if (phoneMode) {
    if (pane !== activePane) return null;
    return { x: 0, y: 0, width: w, height: h };
  }
  const halfW = Math.max(1, Math.floor(w * 0.5));
  const halfH = Math.max(1, Math.floor(h * 0.5));
  const rightW = Math.max(1, w - halfW);
  const topH = Math.max(1, h - halfH);
  switch (pane) {
    case 'top':
      return { x: 0, y: halfH, width: halfW, height: topH };
    case 'front':
      return { x: halfW, y: halfH, width: rightW, height: topH };
    case 'side':
      return { x: 0, y: 0, width: halfW, height: halfH };
    case 'perspective':
      return { x: halfW, y: 0, width: rightW, height: halfH };
  }
}

/**
 * Maps a DOM client point to which 4-view pane owns it.
 */
export function hitTestQuadPane(
  clientX: number,
  clientY: number,
  canvasRect: { left: number; top: number; width: number; height: number },
  phoneMode: boolean,
  activePane: ViewPaneId
): ViewPaneId {
  if (phoneMode || canvasRect.width <= 0 || canvasRect.height <= 0) {
    return activePane;
  }
  const localX = clientX - canvasRect.left;
  const localY = clientY - canvasRect.top;
  const rightHalf = localX >= canvasRect.width * 0.5;
  const bottomHalf = localY >= canvasRect.height * 0.5;
  if (!bottomHalf && !rightHalf) return 'top';
  if (!bottomHalf && rightHalf) return 'front';
  if (bottomHalf && !rightHalf) return 'side';
  return 'perspective';
}

/**
 * Maps DOM client coordinates into normalized device coordinates [-1, 1] inside
 * the specified WebGL bottom-left-origin viewport rect.
 */
export function clientToPaneNdc(
  clientX: number,
  clientY: number,
  canvasRect: { left: number; top: number; width: number; height: number },
  paneRect: QuadViewportRect
): { ndcX: number; ndcY: number } {
  const localX = clientX - canvasRect.left;
  const localY = clientY - canvasRect.top;
  // Convert WebGL bottom-origin rect.y to CSS top-origin top edge
  const cssTop = canvasRect.height - (paneRect.y + paneRect.height);
  const u = paneRect.width > 0 ? (localX - paneRect.x) / paneRect.width : 0.5;
  const v = paneRect.height > 0 ? (localY - cssTop) / paneRect.height : 0.5;
  return {
    ndcX: u * 2 - 1,
    ndcY: -(v * 2 - 1),
  };
}

/**
 * Computes orthographic frustum bounds and world camera pose for Top, Front,
 * or Side drafting elevations with 14% room framing margin.
 *
 * World coordinates: +Y up, +Z toward front/stage, single-sided walls/ceiling
 * face inward so placing each ortho camera outside the near face culls the near
 * wall/ceiling cleanly.
 */
export function computeOrthoFraming(
  pane: OrthoPaneId,
  bounds: RoomBounds,
  aspect: number,
  zoom: number,
  panU: number,
  panV: number
): OrthoFraming {
  const safeAspect = Math.max(0.2, aspect);
  const safeZoom = THREE.MathUtils.clamp(zoom, ORTHO_MIN_ZOOM, ORTHO_MAX_ZOOM);

  const cx = (bounds.minX + bounds.maxX) * 0.5;
  const cy = (bounds.minY + bounds.maxY) * 0.5;
  const cz = (bounds.minZ + bounds.maxZ) * 0.5;
  const roomW = Math.max(2, bounds.maxX - bounds.minX);
  const roomH = Math.max(2, bounds.maxY - bounds.minY);
  const roomL = Math.max(2, bounds.maxZ - bounds.minZ);
  const margin = 1.14;

  let baseSpanU: number;
  let baseSpanV: number;
  let depthSpan: number;

  if (pane === 'top') {
    baseSpanU = roomW * margin;
    baseSpanV = roomL * margin;
    depthSpan = roomH;
  } else if (pane === 'front') {
    baseSpanU = roomW * margin;
    baseSpanV = roomH * margin;
    depthSpan = roomL;
  } else {
    baseSpanU = roomL * margin;
    baseSpanV = roomH * margin;
    depthSpan = roomW;
  }

  let frustumW = baseSpanU;
  let frustumH = baseSpanV;
  if (frustumW / frustumH < safeAspect) {
    frustumW = frustumH * safeAspect;
  } else {
    frustumH = frustumW / safeAspect;
  }

  const worldWidth = frustumW / safeZoom;
  const worldHeight = frustumH / safeZoom;
  const halfW = worldWidth * 0.5;
  const halfH = worldHeight * 0.5;

  const offset = depthSpan * 0.5 + 14;
  const far = depthSpan + 36;

  let position: Vec3;
  let target: Vec3;
  let up: Vec3;

  if (pane === 'top') {
    // Looking straight down -Y with +Z (stage) at top of screen:
    // screen right = cross(forward, up) = (0,-1,0) x (0,0,1) = (-1,0,0),
    // matching the FOH/Home left-right convention.
    const tx = cx - panU;
    const tz = cz + panV;
    position = [tx, bounds.maxY + offset, tz];
    target = [tx, cy, tz];
    up = [0, 0, 1];
  } else if (pane === 'front') {
    // Looking from FOH (-Z) toward stage (+Z):
    // screen right = cross((0,0,1), (0,1,0)) = (-1,0,0), screen up = (0,1,0).
    const tx = cx - panU;
    const ty = cy + panV;
    position = [tx, ty, bounds.minZ - offset];
    target = [tx, ty, cz];
    up = [0, 1, 0];
  } else {
    // Side section from left (-X) looking toward +X:
    // screen right = cross((1,0,0), (0,1,0)) = (0,0,1) (+Z stage on right), screen up = (0,1,0).
    const tz = cz + panU;
    const ty = cy + panV;
    position = [bounds.minX - offset, ty, tz];
    target = [cx, ty, tz];
    up = [0, 1, 0];
  }

  return {
    left: -halfW,
    right: halfW,
    top: halfH,
    bottom: -halfH,
    near: 0.1,
    far,
    position,
    target,
    up,
    worldWidth,
    worldHeight,
  };
}

/**
 * Pure pan update for an orthographic pane given a pointer delta in CSS pixels.
 * Dragging right shifts the scene right (panU decreases so the camera looks left).
 */
export function panOrthoState(
  state: OrthoPaneState,
  pane: OrthoPaneId,
  dxPx: number,
  dyPx: number,
  paneW: number,
  paneH: number,
  bounds: RoomBounds
): OrthoPaneState {
  const safeW = Math.max(1, paneW);
  const safeH = Math.max(1, paneH);
  const framing = computeOrthoFraming(
    pane,
    bounds,
    safeW / safeH,
    state.zoom,
    state.panU,
    state.panV
  );
  const du = -(dxPx / safeW) * framing.worldWidth;
  const dv = (dyPx / safeH) * framing.worldHeight;
  const maxSpan = Math.max(
    bounds.maxX - bounds.minX,
    bounds.maxY - bounds.minY,
    bounds.maxZ - bounds.minZ,
    12
  );
  return {
    panU: THREE.MathUtils.clamp(state.panU + du, -maxSpan, maxSpan),
    panV: THREE.MathUtils.clamp(state.panV + dv, -maxSpan, maxSpan),
    zoom: state.zoom,
  };
}

/**
 * Pure cursor-anchored zoom update for an orthographic pane.
 */
export function zoomOrthoState(
  state: OrthoPaneState,
  pane: OrthoPaneId,
  zoomFactor: number,
  ndcX: number,
  ndcY: number,
  aspect: number,
  bounds: RoomBounds
): OrthoPaneState {
  const nextZoom = THREE.MathUtils.clamp(
    state.zoom * zoomFactor,
    ORTHO_MIN_ZOOM,
    ORTHO_MAX_ZOOM
  );
  if (Math.abs(nextZoom - state.zoom) < 1e-6) {
    return state;
  }
  const before = computeOrthoFraming(pane, bounds, aspect, state.zoom, state.panU, state.panV);
  const after = computeOrthoFraming(pane, bounds, aspect, nextZoom, state.panU, state.panV);
  // Keep world point under (ndcX, ndcY) stationary across zoom change
  const worldU = state.panU + ndcX * (before.worldWidth * 0.5);
  const worldV = state.panV + ndcY * (before.worldHeight * 0.5);
  const maxSpan = Math.max(
    bounds.maxX - bounds.minX,
    bounds.maxY - bounds.minY,
    bounds.maxZ - bounds.minZ,
    12
  );
  return {
    panU: THREE.MathUtils.clamp(worldU - ndcX * (after.worldWidth * 0.5), -maxSpan, maxSpan),
    panV: THREE.MathUtils.clamp(worldV - ndcY * (after.worldHeight * 0.5), -maxSpan, maxSpan),
    zoom: nextZoom,
  };
}

export interface QuadViewCallbacks {
  getBounds: () => RoomBounds;
  getCanvasSize: () => { width: number; height: number };
  setPerspectiveControlsEnabled: (enabled: boolean) => void;
  onActivePaneChanged: (pane: ViewPaneId) => void;
  isDragBlocked?: () => boolean;
}

/**
 * Manages the 3 orthographic cameras (Top, Front, Side) and independent
 * pan/zoom interaction for 4-view mode on desktop (2x2) and phone (single pane
 * with switcher). Never rotates or tilts the orthographic views.
 */
export class QuadViewController {
  public readonly cameras: Record<OrthoPaneId, THREE.OrthographicCamera> = {
    top: new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 80),
    front: new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 80),
    side: new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 80),
  };

  private readonly state: Record<OrthoPaneId, OrthoPaneState> = {
    top: { panU: 0, panV: 0, zoom: 1 },
    front: { panU: 0, panV: 0, zoom: 1 },
    side: { panU: 0, panV: 0, zoom: 1 },
  };

  private readonly canvas: HTMLCanvasElement;
  private readonly callbacks: QuadViewCallbacks;
  private layout: ViewLayoutMode = 'single';
  private activePane: ViewPaneId = 'perspective';

  private drag: {
    pane: OrthoPaneId;
    pointerId: number;
    lastX: number;
    lastY: number;
  } | null = null;

  private readonly touchPoints = new Map<number, { x: number; y: number }>();
  private pinch: {
    pane: OrthoPaneId;
    lastDist: number;
    lastMidX: number;
    lastMidY: number;
  } | null = null;
  private perspectiveControlsPaused = false;

  private readonly onPointerDownBound: (ev: PointerEvent) => void;
  private readonly onPointerMoveBound: (ev: PointerEvent) => void;
  private readonly onPointerUpBound: (ev: PointerEvent) => void;
  private readonly onWheelBound: (ev: WheelEvent) => void;
  private readonly onDblClickBound: (ev: MouseEvent) => void;

  constructor(canvas: HTMLCanvasElement, callbacks: QuadViewCallbacks) {
    this.canvas = canvas;
    this.callbacks = callbacks;

    this.onPointerDownBound = (ev) => this.handlePointerDown(ev);
    this.onPointerMoveBound = (ev) => this.handlePointerMove(ev);
    this.onPointerUpBound = (ev) => this.handlePointerUp(ev);
    this.onWheelBound = (ev) => this.handleWheel(ev);
    this.onDblClickBound = (ev) => this.handleDblClick(ev);

    // Capture phase ensures ortho panes pause OrbitControls before OrbitControls starts a drag
    this.canvas.addEventListener('pointerdown', this.onPointerDownBound, true);
    window.addEventListener('pointermove', this.onPointerMoveBound);
    window.addEventListener('pointerup', this.onPointerUpBound);
    window.addEventListener('pointercancel', this.onPointerUpBound);
    this.canvas.addEventListener('wheel', this.onWheelBound, {
      passive: false,
      capture: true,
    });
    this.canvas.addEventListener('dblclick', this.onDblClickBound);
  }

  public getLayout(): ViewLayoutMode {
    return this.layout;
  }

  public getActivePane(): ViewPaneId {
    return this.activePane;
  }

  public isQuadActive(): boolean {
    return this.layout === 'quad';
  }

  public isPhoneMode(): boolean {
    return isPhoneQuadViewport(this.callbacks.getCanvasSize().width);
  }

  public setLayout(layout: ViewLayoutMode): boolean {
    if (this.layout === layout) return false;
    this.layout = layout;
    if (layout === 'single') {
      this.endDrag();
    }
    this.syncCameras();
    return true;
  }

  public setActivePane(pane: ViewPaneId): boolean {
    if (this.activePane === pane) return false;
    this.activePane = pane;
    this.endDrag();
    this.syncCameras();
    return true;
  }

  public resetPane(pane: OrthoPaneId): void {
    this.state[pane] = { panU: 0, panV: 0, zoom: 1 };
    this.syncCameras();
  }

  public resetAllOrtho(): void {
    this.state.top = { panU: 0, panV: 0, zoom: 1 };
    this.state.front = { panU: 0, panV: 0, zoom: 1 };
    this.state.side = { panU: 0, panV: 0, zoom: 1 };
    this.syncCameras();
  }

  public getPaneState(pane: OrthoPaneId): OrthoPaneState {
    return { ...this.state[pane] };
  }

  public getPaneRect(pane: ViewPaneId): QuadViewportRect | null {
    const { width, height } = this.callbacks.getCanvasSize();
    if (this.layout !== 'quad') {
      return pane === 'perspective'
        ? { x: 0, y: 0, width: Math.max(2, Math.floor(width)), height: Math.max(2, Math.floor(height)) }
        : null;
    }
    return getQuadPaneRect(pane, width, height, isPhoneQuadViewport(width), this.activePane);
  }

  /**
   * Returns true if the given DOM point falls inside the Perspective pane
   * (used by CameraRig to ignore wheel/floor-grab events over ortho panes).
   */
  public isPointInPerspectivePane(clientX: number, clientY: number): boolean {
    if (this.layout !== 'quad') return true;
    const rect = this.canvas.getBoundingClientRect();
    const pane = hitTestQuadPane(
      clientX,
      clientY,
      rect,
      isPhoneQuadViewport(rect.width),
      this.activePane
    );
    return pane === 'perspective';
  }

  /**
   * Resolves the active camera and local NDC coordinates for picking at a DOM point.
   */
  public resolvePickCamera(
    clientX: number,
    clientY: number,
    perspectiveCamera: THREE.PerspectiveCamera
  ): { pane: ViewPaneId; camera: THREE.Camera; ndcX: number; ndcY: number } | null {
    if (this.layout !== 'quad') return null;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const phone = isPhoneQuadViewport(rect.width);
    const pane = hitTestQuadPane(clientX, clientY, rect, phone, this.activePane);
    const paneRect = getQuadPaneRect(pane, rect.width, rect.height, phone, this.activePane);
    if (!paneRect) return null;
    const { ndcX, ndcY } = clientToPaneNdc(clientX, clientY, rect, paneRect);
    const camera = pane === 'perspective' ? perspectiveCamera : this.cameras[pane];
    return { pane, camera, ndcX, ndcY };
  }

  /**
   * Updates all 3 orthographic cameras to match current room bounds and viewport size.
   */
  public syncCameras(): void {
    const bounds = this.callbacks.getBounds();
    const { width, height } = this.callbacks.getCanvasSize();
    const phone = isPhoneQuadViewport(width);

    for (const pane of ['top', 'front', 'side'] as const) {
      const rect = getQuadPaneRect(pane, width, height, phone, this.activePane);
      const aspect = rect ? rect.width / Math.max(1, rect.height) : width / Math.max(1, height);
      const st = this.state[pane];
      const f = computeOrthoFraming(pane, bounds, aspect, st.zoom, st.panU, st.panV);
      const cam = this.cameras[pane];
      cam.left = f.left;
      cam.right = f.right;
      cam.top = f.top;
      cam.bottom = f.bottom;
      cam.near = f.near;
      cam.far = f.far;
      cam.position.set(f.position[0], f.position[1], f.position[2]);
      cam.up.set(f.up[0], f.up[1], f.up[2]);
      cam.lookAt(f.target[0], f.target[1], f.target[2]);
      cam.updateProjectionMatrix();
      cam.updateMatrixWorld(true);
    }
  }

  public dispose(): void {
    this.endDrag();
    this.canvas.removeEventListener('pointerdown', this.onPointerDownBound, true);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    this.canvas.removeEventListener('wheel', this.onWheelBound, true);
    this.canvas.removeEventListener('dblclick', this.onDblClickBound);
  }

  private pausePerspectiveControls(pause: boolean): void {
    if (this.perspectiveControlsPaused === pause) return;
    this.perspectiveControlsPaused = pause;
    this.callbacks.setPerspectiveControlsEnabled(!pause);
  }

  private endDrag(): void {
    this.drag = null;
    this.pinch = null;
    this.touchPoints.clear();
    this.pausePerspectiveControls(false);
  }

  private handlePointerDown(ev: PointerEvent): void {
    if (this.layout !== 'quad') return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const phone = isPhoneQuadViewport(rect.width);
    const pane = hitTestQuadPane(ev.clientX, ev.clientY, rect, phone, this.activePane);
    if (pane !== this.activePane) {
      this.activePane = pane;
      this.callbacks.onActivePaneChanged(pane);
    }

    if (pane === 'perspective') {
      this.pausePerspectiveControls(false);
      return;
    }

    // Ortho pane: pause OrbitControls so dragging never rotates/tilts anything
    this.pausePerspectiveControls(true);
    if (this.callbacks.isDragBlocked?.()) return;

    if (ev.pointerType === 'touch') {
      this.touchPoints.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (this.touchPoints.size === 2) {
        this.drag = null;
        const pts = Array.from(this.touchPoints.values());
        this.pinch = {
          pane,
          lastDist: Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)),
          lastMidX: (pts[0].x + pts[1].x) * 0.5,
          lastMidY: (pts[0].y + pts[1].y) * 0.5,
        };
        return;
      }
    }

    if (ev.button === 0 || ev.button === 1 || ev.button === 2 || ev.pointerType === 'touch') {
      this.drag = {
        pane,
        pointerId: ev.pointerId,
        lastX: ev.clientX,
        lastY: ev.clientY,
      };
    }
  }

  private handlePointerMove(ev: PointerEvent): void {
    if (this.layout !== 'quad') return;

    if (ev.pointerType === 'touch' && this.touchPoints.has(ev.pointerId)) {
      this.touchPoints.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (this.pinch && this.touchPoints.size === 2) {
        const pts = Array.from(this.touchPoints.values());
        const dist = Math.max(10, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y));
        const midX = (pts[0].x + pts[1].x) * 0.5;
        const midY = (pts[0].y + pts[1].y) * 0.5;
        const rect = this.canvas.getBoundingClientRect();
        const phone = isPhoneQuadViewport(rect.width);
        const paneRect = getQuadPaneRect(this.pinch.pane, rect.width, rect.height, phone, this.activePane);
        if (paneRect) {
          const bounds = this.callbacks.getBounds();
          const dx = midX - this.pinch.lastMidX;
          const dy = midY - this.pinch.lastMidY;
          let st = panOrthoState(
            this.state[this.pinch.pane],
            this.pinch.pane,
            dx,
            dy,
            paneRect.width,
            paneRect.height,
            bounds
          );
          const factor = dist / Math.max(10, this.pinch.lastDist);
          const { ndcX, ndcY } = clientToPaneNdc(midX, midY, rect, paneRect);
          st = zoomOrthoState(
            st,
            this.pinch.pane,
            factor,
            ndcX,
            ndcY,
            paneRect.width / Math.max(1, paneRect.height),
            bounds
          );
          this.state[this.pinch.pane] = st;
          this.syncCameras();
        }
        this.pinch.lastDist = dist;
        this.pinch.lastMidX = midX;
        this.pinch.lastMidY = midY;
        return;
      }
    }

    if (!this.drag || ev.pointerId !== this.drag.pointerId) return;
    const dx = ev.clientX - this.drag.lastX;
    const dy = ev.clientY - this.drag.lastY;
    this.drag.lastX = ev.clientX;
    this.drag.lastY = ev.clientY;
    if (dx === 0 && dy === 0) return;

    const rect = this.canvas.getBoundingClientRect();
    const phone = isPhoneQuadViewport(rect.width);
    const paneRect = getQuadPaneRect(this.drag.pane, rect.width, rect.height, phone, this.activePane);
    if (!paneRect) return;

    this.state[this.drag.pane] = panOrthoState(
      this.state[this.drag.pane],
      this.drag.pane,
      dx,
      dy,
      paneRect.width,
      paneRect.height,
      this.callbacks.getBounds()
    );
    this.syncCameras();
  }

  private handlePointerUp(ev: PointerEvent): void {
    this.touchPoints.delete(ev.pointerId);
    if (this.touchPoints.size < 2) {
      this.pinch = null;
    }
    if (this.drag && ev.pointerId === this.drag.pointerId) {
      this.drag = null;
    }
    if (!this.drag && !this.pinch && this.touchPoints.size === 0) {
      this.pausePerspectiveControls(false);
    }
  }

  private handleWheel(ev: WheelEvent): void {
    if (this.layout !== 'quad') return;
    if (Math.abs(ev.deltaY) < 0.01) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const phone = isPhoneQuadViewport(rect.width);
    const pane = hitTestQuadPane(ev.clientX, ev.clientY, rect, phone, this.activePane);
    if (pane === 'perspective') return;

    ev.preventDefault();
    ev.stopImmediatePropagation();

    const paneRect = getQuadPaneRect(pane, rect.width, rect.height, phone, this.activePane);
    if (!paneRect) return;
    const unit = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 100 : 1;
    const delta = ev.deltaY * unit;
    const factor = Math.pow(0.9985, delta);
    const { ndcX, ndcY } = clientToPaneNdc(ev.clientX, ev.clientY, rect, paneRect);
    this.state[pane] = zoomOrthoState(
      this.state[pane],
      pane,
      factor,
      ndcX,
      ndcY,
      paneRect.width / Math.max(1, paneRect.height),
      this.callbacks.getBounds()
    );
    this.syncCameras();
  }

  private handleDblClick(ev: MouseEvent): void {
    if (this.layout !== 'quad') return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const phone = isPhoneQuadViewport(rect.width);
    const pane = hitTestQuadPane(ev.clientX, ev.clientY, rect, phone, this.activePane);
    if (pane !== 'perspective') {
      this.resetPane(pane);
    }
  }
}
