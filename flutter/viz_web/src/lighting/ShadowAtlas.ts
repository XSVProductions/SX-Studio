import * as THREE from 'three';
import type { QualityTier } from '../protocol';

export const MAX_SHADOW_TILES = 16;
const ATLAS_GRID = 4; // 4x4 = 16 shadow tiles

export interface ShadowLightEntry {
  slotIndex: number;
  position: THREE.Vector3;
  direction: THREE.Vector3;
  right: THREE.Vector3;
  fovRad: number;
  rangeM: number;
  active: boolean;
  dirty: boolean;
}

interface CachedTileState {
  pos: THREE.Vector3;
  dir: THREE.Vector3;
  fovRad: number;
  rangeM: number;
  sceneVersion: number;
  valid: boolean;
}

/**
 * 16-tile dirty-cached depth Shadow Atlas for moving heads and overhead washes.
 *
 * - Lite tier: disabled, 0 GPU render target memory allocated.
 * - Balanced tier: 2048x2048 (16 tiles at 512x512).
 * - Ultra tier: 4096x4096 (16 tiles at 1024x1024).
 */
export class ShadowAtlas {
  public readonly matrices: THREE.Matrix4[] = [];
  public tilesRedrawnThisFrame = 0;

  private target: THREE.WebGLRenderTarget | null = null;
  private depthTexture: THREE.DepthTexture | null = null;
  private readonly fallbackDepthTex: THREE.DataTexture;
  private readonly shadowCamera = new THREE.PerspectiveCamera(45, 1, 0.25, 25);
  private readonly depthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.BasicDepthPacking,
  });
  private readonly cache: CachedTileState[] = [];
  private readonly tmpTarget = new THREE.Vector3();
  private readonly tmpUp = new THREE.Vector3();
  private readonly tmpMatrix = new THREE.Matrix4();

  private atlasSize = 0;
  private enabled = false;
  private maxTilesPerFrame = 6;

  constructor() {
    // 1x1 dummy depth texture when shadows are disabled (Lite tier)
    const dummyData = new Uint8Array([255, 255, 255, 255]);
    this.fallbackDepthTex = new THREE.DataTexture(
      dummyData,
      1,
      1,
      THREE.RGBAFormat
    );
    this.fallbackDepthTex.needsUpdate = true;

    for (let i = 0; i < MAX_SHADOW_TILES; i++) {
      this.matrices.push(new THREE.Matrix4());
      this.cache.push({
        pos: new THREE.Vector3(),
        dir: new THREE.Vector3(0, -1, 0),
        fovRad: 0.5,
        rangeM: 15,
        sceneVersion: -1,
        valid: false,
      });
    }
  }

  public setTier(tier: QualityTier): void {
    const desiredSize =
      tier === 'ultra' ? 4096 : tier === 'balanced' ? 2048 : 0;
    this.maxTilesPerFrame = tier === 'ultra' ? 10 : 6;

    if (desiredSize === this.atlasSize && this.enabled === (desiredSize > 0)) {
      return;
    }

    this.disposeTarget();
    this.atlasSize = desiredSize;
    this.enabled = desiredSize > 0;

    if (this.enabled) {
      this.depthTexture = new THREE.DepthTexture(desiredSize, desiredSize);
      this.depthTexture.format = THREE.DepthFormat;
      this.depthTexture.type = THREE.UnsignedIntType;
      this.depthTexture.minFilter = THREE.NearestFilter;
      this.depthTexture.magFilter = THREE.NearestFilter;
      this.depthTexture.generateMipmaps = false;

      this.target = new THREE.WebGLRenderTarget(desiredSize, desiredSize, {
        minFilter: THREE.NearestFilter,
        magFilter: THREE.NearestFilter,
        depthBuffer: true,
        stencilBuffer: false,
        depthTexture: this.depthTexture,
      });
    }

    this.invalidateAll();
  }

  public isEnabled(): boolean {
    return this.enabled && this.target !== null;
  }

  public getTexture(): THREE.Texture {
    return this.depthTexture ?? this.fallbackDepthTex;
  }

  public getTexelSize(): number {
    return this.atlasSize > 0 ? 1 / this.atlasSize : 1;
  }

  public invalidateAll(): void {
    for (const c of this.cache) {
      c.valid = false;
    }
  }

  /**
   * Re-renders only dirty shadow tiles up to the per-frame budget.
   * Hidden beams and fixtures can be excluded by passing the venue group directly.
   */
  public update(
    renderer: THREE.WebGLRenderer,
    shadowScene: THREE.Scene,
    entries: ShadowLightEntry[],
    sceneVersion: number,
    hideDuringShadow: THREE.Object3D[]
  ): number {
    this.tilesRedrawnThisFrame = 0;
    if (!this.enabled || !this.target) {
      return 0;
    }

    const dirtyTiles: ShadowLightEntry[] = [];
    for (const entry of entries) {
      if (
        !entry.active ||
        entry.slotIndex < 0 ||
        entry.slotIndex >= MAX_SHADOW_TILES
      ) {
        continue;
      }
      const c = this.cache[entry.slotIndex];
      const moved =
        !c.valid ||
        entry.dirty ||
        c.sceneVersion !== sceneVersion ||
        c.pos.distanceToSquared(entry.position) > 1e-4 ||
        c.dir.distanceToSquared(entry.direction) > 5e-4 ||
        Math.abs(c.fovRad - entry.fovRad) > 2e-3 ||
        Math.abs(c.rangeM - entry.rangeM) > 0.05;

      if (moved) {
        dirtyTiles.push(entry);
      }
    }

    if (dirtyTiles.length === 0) {
      return 0;
    }

    const prevTarget = renderer.getRenderTarget();
    const prevAutoClear = renderer.autoClear;
    const prevOverride = shadowScene.overrideMaterial;
    const prevViewport = new THREE.Vector4();
    renderer.getViewport(prevViewport);
    const prevScissor = new THREE.Vector4();
    renderer.getScissor(prevScissor);
    const prevScissorTest = renderer.getScissorTest();
    const prevVis: boolean[] = [];
    for (const obj of hideDuringShadow) {
      prevVis.push(obj.visible);
      obj.visible = false;
    }

    renderer.setRenderTarget(this.target);
    renderer.autoClear = false;
    shadowScene.overrideMaterial = this.depthMaterial;

    const tilePx = this.atlasSize / ATLAS_GRID;
    const budget = Math.min(dirtyTiles.length, this.maxTilesPerFrame);

    for (let i = 0; i < budget; i++) {
      const entry = dirtyTiles[i];
      const slot = entry.slotIndex;
      const col = slot % ATLAS_GRID;
      const row = Math.floor(slot / ATLAS_GRID);

      const fovDeg = THREE.MathUtils.clamp(
        THREE.MathUtils.radToDeg(entry.fovRad) * 1.15,
        10,
        130
      );
      this.shadowCamera.fov = fovDeg;
      this.shadowCamera.aspect = 1;
      this.shadowCamera.near = 0.18;
      this.shadowCamera.far = Math.max(4, entry.rangeM + 1.0);
      this.shadowCamera.position.copy(entry.position);

      // Compute stable up vector from orthonormal basis
      this.tmpUp.crossVectors(entry.direction, entry.right).normalize();
      if (this.tmpUp.lengthSq() < 0.01) {
        this.tmpUp.set(0, 1, 0);
      }
      this.shadowCamera.up.copy(this.tmpUp);
      this.tmpTarget.copy(entry.position).add(entry.direction);
      this.shadowCamera.lookAt(this.tmpTarget);
      this.shadowCamera.updateProjectionMatrix();
      this.shadowCamera.updateMatrixWorld(true);

      this.tmpMatrix.multiplyMatrices(
        this.shadowCamera.projectionMatrix,
        this.shadowCamera.matrixWorldInverse
      );
      this.matrices[slot].copy(this.tmpMatrix);

      const vx = col * tilePx;
      const vy = row * tilePx;
      renderer.setScissorTest(true);
      renderer.setScissor(vx, vy, tilePx, tilePx);
      renderer.setViewport(vx, vy, tilePx, tilePx);
      renderer.clear(false, true, false);
      renderer.render(shadowScene, this.shadowCamera);

      const c = this.cache[slot];
      c.pos.copy(entry.position);
      c.dir.copy(entry.direction);
      c.fovRad = entry.fovRad;
      c.rangeM = entry.rangeM;
      c.sceneVersion = sceneVersion;
      c.valid = true;
      this.tilesRedrawnThisFrame++;
    }

    renderer.setScissorTest(prevScissorTest);
    renderer.setScissor(prevScissor);
    renderer.setViewport(prevViewport);
    shadowScene.overrideMaterial = prevOverride;
    renderer.autoClear = prevAutoClear;
    renderer.setRenderTarget(prevTarget);

    for (let i = 0; i < hideDuringShadow.length; i++) {
      hideDuringShadow[i].visible = prevVis[i];
    }

    return this.tilesRedrawnThisFrame;
  }

  public dispose(): void {
    this.disposeTarget();
    this.fallbackDepthTex.dispose();
    this.depthMaterial.dispose();
  }

  private disposeTarget(): void {
    if (this.depthTexture) {
      this.depthTexture.dispose();
      this.depthTexture = null;
    }
    if (this.target) {
      this.target.dispose();
      this.target = null;
    }
  }
}
