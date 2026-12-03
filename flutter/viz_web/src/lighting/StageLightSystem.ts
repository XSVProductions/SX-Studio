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

export interface PhotometricBeamOptics {
  outerHalfRad: number;
  innerHalfRad: number;
  edgeSoftness: number;
  effectiveLensRadiusM: number;
  collimationGain: number;
  surfaceIntensity: number;
  beamIntensity: number;
  focusLod: number;
}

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

/**
 * Calibrated photometric beam optics combining zoom solid-angle concentration,
 * mechanical iris aperture stopping, frost scatter widening, and hard/soft edge.
 */
export function computePhotometricBeamOptics(
  halfZoomRad: number,
  iris: number,
  frost: number,
  beamEdge: number,
  focus: number,
  lensRadiusM: number,
  rawFlux: number
): PhotometricBeamOptics {
  const clampedZoom = THREE.MathUtils.clamp(halfZoomRad, 0.013, 1.25);
  const clampedIris = THREE.MathUtils.clamp(iris, 0.12, 1.0);
  const clampedFrost = THREE.MathUtils.clamp(frost, 0.0, 1.0);
  const clampedEdge = THREE.MathUtils.clamp(beamEdge, 0.0, 1.0);
  const clampedFocus = THREE.MathUtils.clamp(focus, 0.0, 1.0);

  // Mechanical iris narrows beam cone and exit aperture while cutting total lumen flux
  const irisHalf = Math.max(0.012, clampedZoom * (0.18 + 0.82 * clampedIris));
  const effectiveLensRadiusM = Math.max(
    0.016,
    lensRadiusM * (0.36 + 0.64 * clampedIris)
  );
  const irisFluxFactor = 0.35 + 0.65 * clampedIris;

  // Frost widens scatter envelope and softens both shaft wall and gobo projection
  const outerHalfRad = Math.min(1.36, irisHalf + clampedFrost * 0.22);
  const edgeSoftness = THREE.MathUtils.clamp(
    Math.max(clampedEdge, clampedFrost * 0.94),
    0.0,
    1.0
  );
  const innerRatio = THREE.MathUtils.lerp(0.94, 0.18, edgeSoftness);
  const innerHalfRad = outerHalfRad * innerRatio;

  // True solid-angle photometric concentration from optical zoom (reference = 18 deg beam)
  const omegaRef = 2 * Math.PI * (1 - Math.cos(0.15707963));
  const omegaZoom = Math.max(1e-4, 2 * Math.PI * (1 - Math.cos(clampedZoom)));
  const frostSpreadLoss = 1.0 / (1.0 + clampedFrost * 0.52);

  const collimationGain = THREE.MathUtils.clamp(
    Math.pow(omegaRef / omegaZoom, 0.38) * frostSpreadLoss,
    0.38,
    3.3
  );
  const beamIntensity = rawFlux * irisFluxFactor;
  const surfaceIntensity =
    rawFlux *
    irisFluxFactor *
    THREE.MathUtils.clamp(
      Math.pow(omegaRef / omegaZoom, 0.42) * frostSpreadLoss,
      0.52,
      4.2
    );
  const focusLod = THREE.MathUtils.clamp(
    clampedFocus * 3.8 + clampedFrost * 4.2 + edgeSoftness * 0.85,
    0.0,
    5.5
  );

  return {
    outerHalfRad,
    innerHalfRad,
    edgeSoftness,
    effectiveLensRadiusM,
    collimationGain,
    surfaceIntensity,
    beamIntensity,
    focusLod,
  };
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
  iris: number;
  beamEdge: number;
  edgeSoftness: number;
  focusLod: number;
}

/**
 * Custom multi-fixture lighting system.
 * Packs up to 64 fixtures into one 8x64 RGBA32F DataTexture (NearestFilter),
 * owns GoboAtlas and ShadowAtlas, and drives both surface lighting and beams.
 */
export interface FloorBounceEstimate {
  color: [number, number, number];
  energy: number;
}

export interface WallRadiosityEstimate {
  leftColor: [number, number, number];
  leftEnergy: number;
  rightColor: [number, number, number];
  rightEnergy: number;
  frontColor: [number, number, number];
  frontEnergy: number;
}

/**
 * Computes real-time indirect colored floor-bounce light from active stage beams
 * so ceiling trusses, fixture undersides, walls, and people pick up the show's
 * live color palette (matching Capture/Depence indirect room bounce).
 */
export function computeFloorBounceLight(
  slots: readonly ActiveBeamSlot[]
): FloorBounceEstimate {
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let totalW = 0;

  for (let i = 0; i < slots.length; i++) {
    const s = slots[i];
    if (s.intensity <= 0.05) continue;
    // Beams pointing downward toward floor contribute strongest upward floor bounce;
    // side/uplights still add a gentle room-spill share.
    const downDot = Math.max(0, -s.fixture.worldDir.y);
    const bounceWeight = (0.28 + 0.72 * downDot) * Math.min(24, s.intensity);
    const cR = s.colorA[0] * (1 - s.splitMix) + s.colorB[0] * s.splitMix;
    const cG = s.colorA[1] * (1 - s.splitMix) + s.colorB[1] * s.splitMix;
    const cB = s.colorA[2] * (1 - s.splitMix) + s.colorB[2] * s.splitMix;
    sumR += cR * bounceWeight;
    sumG += cG * bounceWeight;
    sumB += cB * bounceWeight;
    totalW += bounceWeight;
  }

  if (totalW <= 1e-4) {
    return { color: [0.35, 0.42, 0.54], energy: 0 };
  }

  const r = sumR / totalW;
  const g = sumG / totalW;
  const b = sumB / totalW;
  const peak = Math.max(r, g, b, 0.001);
  // Preserve vivid chromatic bounce tint without washing to grey
  const nr = Math.min(1, r / peak);
  const ng = Math.min(1, g / peak);
  const nb = Math.min(1, b / peak);
  const energy = Math.min(1, 1 - Math.exp(-totalW / 95));
  return { color: [nr, ng, nb], energy };
}

/**
 * Estimates multi-bounce diffuse radiosity off the left wall (-X), right wall (+X),
 * and front stage cyclorama/drape (+Z) so standing people, banquet tables, and
 * venue props receive realistic lateral colored fill from wall uplights and washes.
 */
export function computeWallRadiosity(
  slots: readonly ActiveBeamSlot[],
  roomWidthM = 18,
  roomLengthM = 24
): WallRadiosityEstimate {
  const halfW = Math.max(2, roomWidthM * 0.5);
  const halfL = Math.max(2, roomLengthM * 0.5);

  let lR = 0, lG = 0, lB = 0, lW = 0;
  let rR = 0, rG = 0, rB = 0, rW = 0;
  let fR = 0, fG = 0, fB = 0, fW = 0;

  for (let i = 0; i < slots.length; i++) {
    const s = slots[i];
    if (s.intensity <= 0.05) continue;
    const pos = s.fixture.worldPos;
    const dir = s.fixture.worldDir;
    const cR = s.colorA[0] * (1 - s.splitMix) + s.colorB[0] * s.splitMix;
    const cG = s.colorA[1] * (1 - s.splitMix) + s.colorB[1] * s.splitMix;
    const cB = s.colorA[2] * (1 - s.splitMix) + s.colorB[2] * s.splitMix;
    const power = Math.min(22, s.intensity);

    // Proximity to left/right/front walls (e.g. perimeter uplights) + beam aim toward each wall
    const nearLeft = Math.max(0, 1 - Math.abs(pos.x + halfW) / (halfW * 0.65));
    const nearRight = Math.max(0, 1 - Math.abs(pos.x - halfW) / (halfW * 0.65));
    const nearFront = Math.max(0, 1 - Math.abs(pos.z - halfL) / (halfL * 0.55));
    const upBias = 0.35 + 0.65 * Math.max(0, dir.y);

    const wLeft = power * (Math.max(0, -dir.x) * 0.85 + nearLeft * upBias * 1.15);
    const wRight = power * (Math.max(0, dir.x) * 0.85 + nearRight * upBias * 1.15);
    const wFront = power * (Math.max(0, dir.z) * 0.85 + nearFront * upBias * 1.10);

    if (wLeft > 0.01) {
      lR += cR * wLeft;
      lG += cG * wLeft;
      lB += cB * wLeft;
      lW += wLeft;
    }
    if (wRight > 0.01) {
      rR += cR * wRight;
      rG += cG * wRight;
      rB += cB * wRight;
      rW += wRight;
    }
    if (wFront > 0.01) {
      fR += cR * wFront;
      fG += cG * wFront;
      fB += cB * wFront;
      fW += wFront;
    }
  }

  const normalizeWall = (
    sr: number,
    sg: number,
    sb: number,
    sw: number
  ): { color: [number, number, number]; energy: number } => {
    if (sw <= 1e-4) {
      return { color: [0.3, 0.36, 0.48], energy: 0 };
    }
    const r = sr / sw;
    const g = sg / sw;
    const b = sb / sw;
    const peak = Math.max(r, g, b, 0.001);
    return {
      color: [Math.min(1, r / peak), Math.min(1, g / peak), Math.min(1, b / peak)],
      energy: Math.min(1, 1 - Math.exp(-sw / 45)),
    };
  };

  const left = normalizeWall(lR, lG, lB, lW);
  const right = normalizeWall(rR, rG, rB, rW);
  const front = normalizeWall(fR, fG, fB, fW);
  return {
    leftColor: left.color,
    leftEnergy: left.energy,
    rightColor: right.color,
    rightEnergy: right.energy,
    frontColor: front.color,
    frontEnergy: front.energy,
  };
}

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

    // Prioritize lit fixtures and active shadow casters so active beams always get shadow tiles
    const ordered = fixtures.slice().sort((a, b) => {
      const da = a.currentState.strobeOn ? a.currentState.dimmer : 0;
      const db = b.currentState.strobeOn ? b.currentState.dimmer : 0;
      const sa = da > 0.005 && a.spec.castsShadow && a.spec.throwsLight ? 1 : 0;
      const sb = db > 0.005 && b.spec.castsShadow && b.spec.throwsLight ? 1 : 0;
      if (sa !== sb) return sb - sa;
      return db - da;
    });

    // Sort shadow casters into tiles 0..15, unshadowed fixtures after
    let nextShadowTile = 0;
    let slot = 0;

    for (const fx of ordered) {
      if (slot >= MAX_STAGE_LIGHTS) break;
      const st = fx.currentState;
      const effDim = st.strobeOn ? st.dimmer : 0;

      const iris = st.iris !== undefined ? st.iris : 1.0;
      const beamEdge =
        st.beamEdge !== undefined
          ? st.beamEdge
          : fx.spec.category === 'wash' || fx.spec.category === 'uplight'
            ? 0.72
            : 0.14;
      const optics = computePhotometricBeamOptics(
        st.zoomRad * 0.5,
        iris,
        st.frost,
        beamEdge,
        st.focus,
        fx.lensRadiusM,
        effDim * fx.spec.maxFlux
      );
      const outerHalf = optics.outerHalfRad;
      const innerHalf = optics.innerHalfRad;
      const cosOuter = Math.cos(outerHalf);
      const cosInner = Math.cos(innerHalf);
      const collimationGain = optics.collimationGain;
      const intensity = optics.beamIntensity;
      const surfaceIntensity = optics.surfaceIntensity;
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
      const focusLod = optics.focusLod;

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

      // Texel 7: shadowTile, rangeM, edgeSoftness (combines frost & beamEdge), flags
      d[base + 28] = shadowTile;
      d[base + 29] = fx.spec.rangeM;
      d[base + 30] = optics.edgeSoftness;
      d[base + 31] = flags;

      if (effDim > 0.005) {
        this.activeSlots.push({
          slotIndex: slot,
          fixture: fx,
          intensity,
          collimationGain,
          lensRadiusM: optics.effectiveLensRadiusM,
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
          iris,
          beamEdge,
          edgeSoftness: optics.edgeSoftness,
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
