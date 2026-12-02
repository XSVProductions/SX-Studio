import * as THREE from 'three';
import type { QualityTier } from '../protocol';
import type { FixtureInstance } from '../scene/FixtureRig';
import { GoboAtlas } from './GoboAtlas';
import {
  MAX_SHADOW_TILES,
  ShadowAtlas,
  type ShadowLightEntry,
} from './ShadowAtlas';
import {
  patchStageMaterial,
  type StageLightingUniforms,
} from './stageMaterialPatch';

export const MAX_STAGE_LIGHTS = 64;
const TEXELS_PER_LIGHT = 8;

/**
 * Optical flux concentration factor from zoom half-angle.
 * Narrower zoom concentrates the same lamp flux into a denser, brighter shaft
 * (reference full beam = 18 deg, half = 0.157 rad).
 */
export function computeBeamCollimationGain(outerHalfRad: number): number {
  const refHalf = 0.15707963; // 9 deg half-angle (18 deg full beam)
  const clampedHalf = Math.max(0.013, Math.min(1.25, outerHalfRad));
  const ratio = refHalf / clampedHalf;
  return THREE.MathUtils.clamp(Math.pow(ratio, 0.72), 0.42, 3.2);
}

export interface ActiveBeamSlot {
  slotIndex: number;
  fixture: FixtureInstance;
  intensity: number;
  collimationGain: number;
  lensRadiusM: number;
  outerAngleRad: number;
  innerAngleRad: number;
  colorA: [number, number, number];
  colorB: [number, number, number];
  splitMix: number;
  rangeM: number;
  goboSlot: number;
  goboAngle: number;
  prismFacets: number;
  prismSpread: number;
  prismAngle: number;
  prismLinear: boolean;
  shadowTile: number;
  frost: number;
  focusLod: number;
}

/**
 * Custom multi-fixture lighting system.
 * Packs up to 64 fixtures into one 8x64 RGBA32F DataTexture (NearestFilter),
 * owns GoboAtlas and ShadowAtlas, and drives both surface lighting and beams.
 */
export class StageLightSystem {
  public readonly stateTexture: THREE.DataTexture;
  public readonly goboAtlas: GoboAtlas;
  public readonly shadowAtlas: ShadowAtlas;
  public readonly uniforms: StageLightingUniforms;
  public readonly activeSlots: ActiveBeamSlot[] = [];

  private readonly stateData: Float32Array;
  private readonly shadowEntries: ShadowLightEntry[] = [];
  private activeLightCount = 0;

  constructor(maxAnisotropy = 4) {
    this.stateData = new Float32Array(
      TEXELS_PER_LIGHT * MAX_STAGE_LIGHTS * 4
    );
    // WebGL2 guarantees RGBA32F with NearestFilter on desktop and mobile GPUs
    this.stateTexture = new THREE.DataTexture(
      this.stateData,
      TEXELS_PER_LIGHT,
      MAX_STAGE_LIGHTS,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    this.stateTexture.minFilter = THREE.NearestFilter;
    this.stateTexture.magFilter = THREE.NearestFilter;
    this.stateTexture.wrapS = THREE.ClampToEdgeWrapping;
    this.stateTexture.wrapT = THREE.ClampToEdgeWrapping;
    this.stateTexture.generateMipmaps = false;
    this.stateTexture.needsUpdate = true;

    this.goboAtlas = new GoboAtlas(maxAnisotropy);
    this.shadowAtlas = new ShadowAtlas();

    this.uniforms = {
      uStageLightState: { value: this.stateTexture },
      uStageLightCount: { value: 0 },
      uGoboAtlas: { value: this.goboAtlas.texture },
      uShadowAtlas: { value: this.shadowAtlas.getTexture() },
      uShadowMatrices: { value: this.shadowAtlas.matrices },
      uShadowsEnabled: { value: 0 },
      uShadowTexelSize: { value: 1 },
    };
  }

  public setTier(tier: QualityTier): void {
    this.shadowAtlas.setTier(tier);
    this.uniforms.uShadowAtlas.value = this.shadowAtlas.getTexture();
    this.uniforms.uShadowsEnabled.value = this.shadowAtlas.isEnabled() ? 1 : 0;
    this.uniforms.uShadowTexelSize.value = this.shadowAtlas.getTexelSize();
  }

  public patchMaterials(materials: THREE.MeshStandardMaterial[]): void {
    for (const mat of materials) {
      patchStageMaterial(mat, this.uniforms);
    }
  }

  public getActiveLightCount(): number {
    return this.activeLightCount;
  }

  /**
   * Packs fixture kinematic/optical state into the 8x64 RGBA32F DataTexture
   * and updates dirty ShadowAtlas tiles.
   */
  public update(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    fixtures: FixtureInstance[],
    sceneVersion: number,
    hideDuringShadow: THREE.Object3D[],
    lineMode: boolean
  ): number {
    this.activeSlots.length = 0;
    this.shadowEntries.length = 0;

    // Prioritize lit fixtures so venues with >64 fixtures still light all active emitters
    const ordered =
      fixtures.length > MAX_STAGE_LIGHTS
        ? fixtures.slice().sort((a, b) => {
            const da = a.currentState.strobeOn ? a.currentState.dimmer : 0;
            const db = b.currentState.strobeOn ? b.currentState.dimmer : 0;
            return db - da;
          })
        : fixtures;

    // Sort shadow casters into tiles 0..15, unshadowed fixtures after
    let nextShadowTile = 0;
    let slot = 0;

    for (const fx of ordered) {
      if (slot >= MAX_STAGE_LIGHTS) break;
      const st = fx.currentState;
      const effDim = st.strobeOn ? st.dimmer : 0;

      const halfZoom = THREE.MathUtils.clamp(st.zoomRad * 0.5, 0.013, 1.25);
      // Frost widens outer cone slightly and softens inner edge
      const outerHalf = Math.min(1.32, halfZoom + st.frost * 0.18);
      // Tight beam zooms hold a crisper edge than wide washes
      const tightFactor = THREE.MathUtils.clamp((0.14 - halfZoom) / 0.12, 0, 1);
      const baseInnerRatio = THREE.MathUtils.lerp(0.76, 0.86, tightFactor);
      const innerHalf = outerHalf * THREE.MathUtils.lerp(baseInnerRatio, 0.28, st.frost);
      const cosOuter = Math.cos(outerHalf);
      const cosInner = Math.cos(innerHalf);
      const collimationGain = computeBeamCollimationGain(outerHalf);

      const intensity = effDim * fx.spec.maxFlux;
      // Physical lux concentration: narrow beams concentrate lamp flux into a much brighter surface spot
      const surfaceIntensity =
        intensity *
        THREE.MathUtils.clamp(
          Math.pow(0.15707963 / Math.max(outerHalf, 0.016), 0.72),
          0.65,
          3.8
        );
      let shadowTile = -1;
      if (fx.spec.castsShadow && nextShadowTile < MAX_SHADOW_TILES) {
        shadowTile = nextShadowTile++;
        this.shadowEntries.push({
          slotIndex: shadowTile,
          position: fx.worldPos,
          direction: fx.worldDir,
          right: fx.worldRight,
          fovRad: outerHalf * 2 + (st.prismFacets > 1.5 ? st.prismSpread * 2 : 0),
          rangeM: fx.spec.rangeM,
          active: effDim > 0.005 && fx.spec.throwsLight,
          dirty: fx.poseDirty,
        });
      }

      const goboRect = this.goboAtlas.getSlotRect(st.goboSlot);
      // Focus + frost drive hardware mipmap LOD (0..5) for free optical blur
      const focusLod = THREE.MathUtils.clamp(
        st.focus * 3.8 + st.frost * 3.2,
        0,
        5.5
      );

      let flags = 0;
      if (fx.spec.throwsLight) flags |= 1;
      if (st.strobeOn) flags |= 2;
      if (lineMode) flags |= 4;
      if (st.prismLinear) flags |= 8;

      // Average pixel bar color if multi-cell pixels are present
      let rA = st.colorA[0];
      let gA = st.colorA[1];
      let bA = st.colorA[2];
      if (st.pixels && st.pixels.length > 0) {
        rA = 0;
        gA = 0;
        bA = 0;
        for (const p of st.pixels) {
          rA += p[0];
          gA += p[1];
          bA += p[2];
        }
        const inv = 1 / st.pixels.length;
        rA *= inv;
        gA *= inv;
        bA *= inv;
      }

      const base = slot * TEXELS_PER_LIGHT * 4;
      const d = this.stateData;

      // Texel 0: pos.xyz, surfaceIntensity
      d[base + 0] = fx.worldPos.x;
      d[base + 1] = fx.worldPos.y;
      d[base + 2] = fx.worldPos.z;
      d[base + 3] = surfaceIntensity;

      // Texel 1: dir.xyz, cosOuter
      d[base + 4] = fx.worldDir.x;
      d[base + 5] = fx.worldDir.y;
      d[base + 6] = fx.worldDir.z;
      d[base + 7] = cosOuter;

      // Texel 2: right.xyz, cosInner
      d[base + 8] = fx.worldRight.x;
      d[base + 9] = fx.worldRight.y;
      d[base + 10] = fx.worldRight.z;
      d[base + 11] = cosInner;

      // Texel 3: colorA.rgb, splitMix
      d[base + 12] = rA;
      d[base + 13] = gA;
      d[base + 14] = bA;
      d[base + 15] = st.splitMix;

      // Texel 4: colorB.rgb, focusLod
      d[base + 16] = st.colorB[0];
      d[base + 17] = st.colorB[1];
      d[base + 18] = st.colorB[2];
      d[base + 19] = focusLod;

      // Texel 5: goboU0, goboV0, goboUSize, goboVSize
      d[base + 20] = goboRect.u0;
      d[base + 21] = goboRect.v0;
      d[base + 22] = goboRect.uSize;
      d[base + 23] = goboRect.vSize;

      // Texel 6: goboRot, prismFacets, prismSpread, prismRot
      d[base + 24] = st.goboAngle;
      d[base + 25] = st.prismFacets;
      d[base + 26] = st.prismSpread;
      d[base + 27] = st.prismAngle;

      // Texel 7: shadowTile, rangeM, frost, flags
      d[base + 28] = shadowTile;
      d[base + 29] = fx.spec.rangeM;
      d[base + 30] = st.frost;
      d[base + 31] = flags;

      if (effDim > 0.005) {
        this.activeSlots.push({
          slotIndex: slot,
          fixture: fx,
          intensity,
          collimationGain,
          lensRadiusM: fx.lensRadiusM,
          outerAngleRad: outerHalf,
          innerAngleRad: innerHalf,
          colorA: [rA, gA, bA],
          colorB: [st.colorB[0], st.colorB[1], st.colorB[2]],
          splitMix: st.splitMix,
          rangeM: fx.spec.rangeM,
          goboSlot: st.goboSlot,
          goboAngle: st.goboAngle,
          prismFacets: st.prismFacets,
          prismSpread: st.prismSpread,
          prismAngle: st.prismAngle,
          prismLinear: Boolean(st.prismLinear),
          shadowTile,
          frost: st.frost,
          focusLod,
        });
      }

      fx.poseDirty = false;
      slot++;
    }

    this.activeLightCount = slot;
    this.uniforms.uStageLightCount.value = slot;
    this.stateTexture.needsUpdate = true;

    const redrawn = this.shadowAtlas.update(
      renderer,
      scene,
      this.shadowEntries,
      sceneVersion,
      hideDuringShadow
    );
    this.uniforms.uShadowAtlas.value = this.shadowAtlas.getTexture();
    this.uniforms.uShadowsEnabled.value = this.shadowAtlas.isEnabled() ? 1 : 0;
    this.uniforms.uShadowTexelSize.value = this.shadowAtlas.getTexelSize();

    return redrawn;
  }

  public dispose(): void {
    this.stateTexture.dispose();
    this.goboAtlas.dispose();
    this.shadowAtlas.dispose();
  }
}
