import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { QualityTier } from '../protocol';

export type VenuePbrMaterialId =
  | 'dancefloor_black_marble'
  | 'hall_carpet_dark'
  | 'wall_acoustic_fabric'
  | 'fabric_stage_velvet'
  | 'fabric_linen_drape'
  | 'metal_truss_aluminum'
  | 'metal_fixture_black'
  | 'ceiling_corrugated';

export type VenuePersonModelId = 'person_standing_man' | 'person_standing_woman';

export interface PbrApplyOptions {
  repeatX: number;
  repeatY: number;
  normalScale?: number;
  anisotropy?: number;
  isMetal?: boolean;
  skipArm?: boolean;
}

/**
 * Pure tier-aware rule for CC0 PBR & HDRI asset loading (per assets/README.md):
 * - Lite (phone): skips normal maps and HDRI .hdr (keeps <= 2 texture units + fast procedural PMREM)
 * - Balanced / Ultra: loads albedo + packed ARM + normal map + studio_dark HDRI PMREM
 */
export function getPbrAssetPolicy(tier: QualityTier): {
  loadNormalMaps: boolean;
  loadHdri: boolean;
  maxAnisotropy: number;
} {
  if (tier === 'lite') {
    return { loadNormalMaps: false, loadHdri: false, maxAnisotropy: 2 };
  }
  if (tier === 'balanced') {
    return { loadNormalMaps: true, loadHdri: true, maxAnisotropy: 4 };
  }
  return { loadNormalMaps: true, loadHdri: true, maxAnisotropy: 8 };
}

interface CachedMaterialSet {
  albedo?: THREE.Texture;
  arm?: THREE.Texture;
  normal?: THREE.Texture;
}

/**
 * Lazy offline loader & cache for curated 100% CC0-1.0 WebP PBR texture sets
 * (Poly Haven / ambientCG via assets/MANIFEST.json) and studio HDRI IBL.
 * Uses packed ARM (AO=R, Roughness=G, Metalness=B) so every surface stays <= 3
 * WebGL2 texture units even alongside StageLightSystem + ShadowAtlas + GoboAtlas.
 */
export class VenuePbrAssetCache {
  private readonly texLoader = new THREE.TextureLoader();
  private readonly rgbeLoader = new RGBELoader();
  private readonly gltfLoader = new GLTFLoader();
  private readonly cache = new Map<string, CachedMaterialSet>();
  private readonly normalMapMaterials = new WeakSet<THREE.MeshStandardMaterial>();
  private readonly personGeoCache = new Map<VenuePersonModelId, THREE.BufferGeometry>();
  private readonly personCallbacks = new Map<
    VenuePersonModelId,
    Array<(geo: THREE.BufferGeometry) => void>
  >();
  private hdriEnvMap: THREE.Texture | null = null;
  private hdriRequested = false;

  public applyToMaterial(
    mat: THREE.MeshStandardMaterial,
    id: VenuePbrMaterialId,
    tier: QualityTier,
    opts: PbrApplyOptions
  ): void {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return;
    const policy = getPbrAssetPolicy(tier);
    const aniso = Math.min(opts.anisotropy ?? policy.maxAnisotropy, policy.maxAnisotropy);
    const base = `./assets/materials/${id}`;

    const configureTex = (tex: THREE.Texture, isSrgb: boolean) => {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(opts.repeatX, opts.repeatY);
      tex.anisotropy = aniso;
      tex.colorSpace = isSrgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.needsUpdate = true;
    };

    const loadOrGet = (
      slot: 'albedo' | 'arm' | 'normal',
      file: string,
      isSrgb: boolean,
      onReady: (tex: THREE.Texture) => void
    ) => {
      const key = `${id}:${opts.repeatX.toFixed(2)}:${opts.repeatY.toFixed(2)}`;
      let entry = this.cache.get(key);
      if (!entry) {
        entry = {};
        this.cache.set(key, entry);
      }
      if (entry[slot]) {
        onReady(entry[slot]!);
        return;
      }
      this.texLoader.load(
        `${base}/${file}`,
        (tex) => {
          configureTex(tex, isSrgb);
          entry![slot] = tex;
          onReady(tex);
        },
        undefined,
        () => {
          // Keep procedural fallback textures cleanly if offline asset is unavailable
        }
      );
    };

    loadOrGet('albedo', 'albedo.webp', true, (tex) => {
      mat.map = tex;
      mat.needsUpdate = true;
    });

    if (!opts.skipArm) {
      loadOrGet('arm', 'arm.webp', false, (tex) => {
        // Single packed ARM texture (G=Roughness, B=Metalness) = 1 texture unit total
        mat.roughnessMap = tex;
        if (opts.isMetal) {
          mat.metalnessMap = tex;
        }
        mat.needsUpdate = true;
      });
    }

    if (policy.loadNormalMaps) {
      this.normalMapMaterials.add(mat);
      loadOrGet('normal', 'normal.webp', false, (tex) => {
        if (!this.normalMapMaterials.has(mat)) return;
        mat.normalMap = tex;
        const ns = opts.normalScale ?? 0.55;
        mat.normalScale.set(ns, ns);
        mat.needsUpdate = true;
      });
    } else {
      this.normalMapMaterials.delete(mat);
      if (mat.normalMap) {
        mat.normalMap = null;
        mat.needsUpdate = true;
      }
    }
  }

  public loadStudioHdri(
    renderer: THREE.WebGLRenderer,
    tier: QualityTier,
    onLoaded: (envTex: THREE.Texture) => void
  ): void {
    const policy = getPbrAssetPolicy(tier);
    if (!policy.loadHdri || typeof window === 'undefined') return;
    if (this.hdriEnvMap) {
      onLoaded(this.hdriEnvMap);
      return;
    }
    if (this.hdriRequested) return;
    this.hdriRequested = true;

    this.rgbeLoader.setDataType(THREE.FloatType);
    this.rgbeLoader.load(
      './assets/hdri/env_studio_dark.hdr',
      (hdrDataTex) => {
        try {
          // Soft-compress extreme studio softbox HDR spikes (> 2.5) before PMREM
          // so trusses and fixture housings keep crisp metallic speculars without
          // casting blinding white studio-box sheets across polished dance floors.
          const imgData = hdrDataTex.image?.data;
          if (imgData instanceof Float32Array) {
            for (let i = 0; i < imgData.length; i += 4) {
              const r = imgData[i];
              const g = imgData[i + 1];
              const b = imgData[i + 2];
              const lum = Math.max(r, g, b);
              if (lum > 1.2) {
                const scale = (1.2 + (lum - 1.2) / (1.0 + (lum - 1.2) * 0.55)) / lum;
                imgData[i] = r * scale;
                imgData[i + 1] = g * scale;
                imgData[i + 2] = b * scale;
              }
            }
            hdrDataTex.needsUpdate = true;
          }
          const pmrem = new THREE.PMREMGenerator(renderer);
          pmrem.compileEquirectangularShader();
          const rt = pmrem.fromEquirectangular(hdrDataTex);
          // Immediately dispose raw HDRI DataTexture + generator per assets/README.md
          hdrDataTex.dispose();
          pmrem.dispose();
          this.hdriEnvMap = rt.texture;
          onLoaded(this.hdriEnvMap);
        } catch {
          hdrDataTex.dispose();
        }
      },
      undefined,
      () => {
        this.hdriRequested = false;
      }
    );
  }

  /**
   * Lazily loads a single-primitive CC0 architectural standing human silhouette GLB
   * (person_standing_man.glb / person_standing_woman.glb from assets/MANIFEST.json),
   * normalizes its feet cleanly to local Y = 0, caches the BufferGeometry, and
   * disposes intermediate GLTF materials/textures.
   */
  public loadPersonGeometry(
    id: VenuePersonModelId,
    onLoaded: (geo: THREE.BufferGeometry) => void
  ): void {
    if (typeof window === 'undefined') return;
    const cached = this.personGeoCache.get(id);
    if (cached) {
      onLoaded(cached);
      return;
    }
    const pending = this.personCallbacks.get(id);
    if (pending) {
      pending.push(onLoaded);
      return;
    }
    this.personCallbacks.set(id, [onLoaded]);

    this.gltfLoader.load(
      `./assets/models/${id}.glb`,
      (gltf) => {
        gltf.scene.updateMatrixWorld(true);
        let found: THREE.BufferGeometry | null = null;
        gltf.scene.traverse((obj) => {
          if (found) return;
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && mesh.geometry) {
            const g = mesh.geometry.clone();
            g.applyMatrix4(mesh.matrixWorld);
            g.computeBoundingBox();
            if (g.boundingBox) {
              const cx = (g.boundingBox.min.x + g.boundingBox.max.x) * 0.5;
              const cz = (g.boundingBox.min.z + g.boundingBox.max.z) * 0.5;
              g.translate(-cx, -g.boundingBox.min.y, -cz);
            }
            if (!g.getAttribute('normal')) {
              g.computeVertexNormals();
            }
            g.computeBoundingSphere();
            found = g;
          }
        });

        // Dispose raw GLTF scene resources cleanly
        gltf.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (!mesh.isMesh) return;
          mesh.geometry?.dispose();
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          for (const m of mats) {
            m?.dispose();
          }
        });

        const cbs = this.personCallbacks.get(id) ?? [];
        this.personCallbacks.delete(id);
        if (found) {
          this.personGeoCache.set(id, found);
          for (const cb of cbs) cb(found);
        }
      },
      undefined,
      () => {
        this.personCallbacks.delete(id);
      }
    );
  }

  public dispose(): void {
    for (const set of this.cache.values()) {
      set.albedo?.dispose();
      set.arm?.dispose();
      set.normal?.dispose();
    }
    this.cache.clear();
    for (const geo of this.personGeoCache.values()) {
      geo.dispose();
    }
    this.personGeoCache.clear();
    this.personCallbacks.clear();
    this.hdriEnvMap?.dispose();
    this.hdriEnvMap = null;
    this.hdriRequested = false;
  }
}
