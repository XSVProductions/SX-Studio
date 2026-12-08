import * as THREE from 'three';
import {
  isVisibleInPackageTier,
  type CrowdDensityPreset,
  type FloorPlanSpec,
  type FocusPointSpec,
  type PackageTierSpec,
  type QualityTier,
  type RoomSpec,
  type StructurePropSpec,
  type TrussSpec,
  type Vec3,
  type VenueSceneSpec,
} from '../protocol';
import { buildStylizedPersonGeometry } from './PeopleProps';
import {
  makePartMatrix,
  mergeDepthGeometries,
  mergeStaticGeometries,
  type StaticGeometryPart,
} from './geometryMerge';
import {
  VenuePbrAssetCache,
  type PbrApplyOptions,
  type VenuePbrMaterialId,
} from './VenueMaterials';
import type { WallRadiosityEstimate } from '../lighting/StageLightSystem';

export interface RoomBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

/**
 * Pure visibility rule for VenueScene's architectural scale figures (peopleGroup):
 * setting Crowd to Off hides the fixed dance-floor figures too; Light/Medium/Packed
 * (or positive numeric crowd density) keep them visible when showPeopleOption is on.
 */
export function shouldShowVenuePeople(
  crowdDensity: CrowdDensityPreset | number,
  showPeopleOption: boolean
): boolean {
  if (!showPeopleOption) return false;
  if (typeof crowdDensity === 'number') {
    return Number.isFinite(crowdDensity) && crowdDensity > 0;
  }
  return crowdDensity !== 'off';
}

const FEET_TO_M = 0.3048;

/**
 * Builds a draped banquet tablecloth skirt around a round table with organic
 * vertical gravity folds and a subtle floor-grazing hem flare.
 */
export function createRoundTableDrapeGeometry(
  radius: number,
  height: number
): THREE.BufferGeometry {
  const skirtH = Math.max(0.12, height - 0.032);
  const geo = new THREE.CylinderGeometry(radius * 0.99, radius * 0.99, skirtH, 56, 10, true);
  geo.translate(0, skirtH * 0.5, 0);

  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r < 1e-4) continue;

    const hNorm = Math.max(0, Math.min(1, y / skirtH));
    const drop = Math.max(0, Math.min(1, 1 - hNorm));
    const theta = Math.atan2(z, x);

    // Gentle outward flare toward the floor hem + multi-harmonic cloth pleats
    const flare = 1.0 + 0.055 * Math.pow(drop, 1.35);
    const pleat =
      (Math.sin(theta * 16) * 0.024 +
        Math.sin(theta * 27 + 0.85) * 0.011 +
        Math.cos(theta * 9 - 0.4) * 0.008) *
      Math.pow(drop, 1.42);
    const hemRuffle = hNorm < 0.08 ? 0.012 * (1 - hNorm / 0.08) : 0;
    const newR = radius * flare + pleat + hemRuffle;
    const scale = newR / r;
    pos.setXYZ(i, x * scale, y, z * scale);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a draped linen skirt for a rectangular banquet/sweetheart table with
 * tailored box pleats and subtle gravity flare toward the floor.
 */
export function createRectTableDrapeGeometry(
  width: number,
  height: number,
  depth: number
): THREE.BufferGeometry {
  const skirtH = Math.max(0.12, height - 0.032);
  const geo = new THREE.BoxGeometry(width - 0.01, skirtH, depth - 0.01, 20, 8, 10);
  geo.translate(0, skirtH * 0.5, 0);

  const halfW = width * 0.5;
  const halfD = depth * 0.5;
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    const y = pos.getY(i);
    let z = pos.getZ(i);
    const hNorm = Math.max(0, Math.min(1, y / skirtH));
    const drop = Math.max(0, Math.min(1, 1 - hNorm));
    const amp = Math.pow(drop, 1.4);

    if (Math.abs(Math.abs(z) - halfD) < 0.02) {
      const signZ = z >= 0 ? 1 : -1;
      const wave =
        Math.sin((x / Math.max(0.2, width)) * Math.PI * 10) * 0.016 +
        Math.cos((x / Math.max(0.2, width)) * Math.PI * 18) * 0.006;
      z += signZ * (0.024 * amp + wave * amp);
    }
    if (Math.abs(Math.abs(x) - halfW) < 0.02) {
      const signX = x >= 0 ? 1 : -1;
      const wave = Math.sin((z / Math.max(0.2, depth)) * Math.PI * 5) * 0.014;
      x += signX * (0.022 * amp + wave * amp);
    }
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a lightweight offline procedural studio/venue IBL environment map
 * via PMREMGenerator so metallic aluminum trusses, steel clamps, anodized
 * fixture housings, and glossy floor trim catch realistic highlights even when
 * every stage fixture is at 0% dimmer.
 */
export function createVenueEnvironmentMap(
  renderer: THREE.WebGLRenderer
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x161b26);

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const addPanel = (
    w: number,
    h: number,
    pos: [number, number, number],
    rot: [number, number, number],
    colorHex: number
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rot[0], rot[1], rot[2]);
    envScene.add(mesh);
    geos.push(geo);
    mats.push(mat);
  };

  // Overhead architectural softbox strips (gives trusses and fixture tops clean specular lines)
  addPanel(14, 2.2, [0, 7.5, 3.2], [Math.PI * 0.5, 0, 0], 0xdce6f7);
  addPanel(14, 2.2, [0, 7.5, -3.2], [Math.PI * 0.5, 0, 0], 0xc8d8f0);
  // Warm front-left key bounce card
  addPanel(9, 5, [-8, 3.8, 5], [0, Math.PI * 0.35, 0], 0xf0dec4);
  // Cool rear-right rim bounce card
  addPanel(9, 5, [8, 4.2, -5], [0, -Math.PI * 0.65, 0], 0x8eb4e6);
  // Subtle lower floor bounce so undersides of heads and truss chords stay readable
  addPanel(18, 18, [0, -5.5, 0], [-Math.PI * 0.5, 0, 0], 0x2c3342);

  const rt = pmrem.fromScene(envScene, 0.04);
  const envTex = rt.texture;

  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  pmrem.dispose();

  return envTex;
}

/**
 * Data-driven venue builder: lit architectural room (readable even with all
 * fixtures dark), subtle feet-scale floor grid, polished dance floor, modular
 * stage deck, box trusses with chords/lacing/couplers/hoists, rigging pipes,
 * totems, detailed DJ booth, tables, focus points, and Setup mode guides.
 *
 * Coordinates: metres, +Y up, +Z towards the front (DJ/stage),
 * origin (0, 0, 0) at dance floor centre on the floor.
 */
export class VenueScene {
  public readonly group = new THREE.Group();
  public readonly stageMaterials: THREE.MeshStandardMaterial[] = [];
  public readonly shadowCasters: THREE.Object3D[] = [];
  private readonly nonShadowObjects: THREE.Object3D[] = [];
  public sceneVersion = 1;

  private room: RoomSpec;
  private trusses: TrussSpec[] = [];
  private readonly structureGroups = new Map<string, THREE.Group>();
  private readonly structureSpecs = new Map<string, TrussSpec>();
  private tier: QualityTier;
  private ambientLevel = 0.5;
  private setupMode = false;
  private showPeople = true;
  private readonly pbrAssets = new VenuePbrAssetCache();
  private readonly pbrBindings: Array<{
    mat: THREE.MeshStandardMaterial;
    id: VenuePbrMaterialId;
    opts: PbrApplyOptions;
  }> = [];
  private readonly baseBounceColor = new THREE.Color(0x263142);
  private readonly baseGroundColor = new THREE.Color(0x1f2532);
  private readonly smoothBounceColor = new THREE.Color(0x263142);
  private smoothBounceEnergy = 0;
  private readonly smoothLeftWallColor = new THREE.Color(0x283448);
  private readonly smoothRightWallColor = new THREE.Color(0x283448);
  private readonly smoothFrontWallColor = new THREE.Color(0x283448);
  private smoothLeftWallEnergy = 0;
  private smoothRightWallEnergy = 0;
  private smoothFrontWallEnergy = 0;
  private readonly contentGroup = new THREE.Group();
  private readonly peopleGroup = new THREE.Group();
  private readonly ceilingRiggingGroup = new THREE.Group();
  private readonly setupGuidesGroup = new THREE.Group();
  private readonly floorPlanPivot = new THREE.Group();
  private readonly floorPlanCalibGroup = new THREE.Group();
  private readonly floorPlanLoader = new THREE.TextureLoader();
  private floorPlanMesh: THREE.Mesh | null = null;
  private floorPlanGeo: THREE.PlaneGeometry | null = null;
  private floorPlanMat: THREE.MeshBasicMaterial | null = null;
  private floorPlanTex: THREE.Texture | null = null;
  private floorPlanSpec: FloorPlanSpec | null = null;
  private floorPlanLoadedUrl = '';
  private floorPlanPresentationMode = false;
  private floorPlanLoadSeq = 0;
  private activePackageTierId: string | null = null;
  private packageTiers: PackageTierSpec[] = [];
  private readonly shadowProxyMat = new THREE.MeshBasicMaterial();
  private shadowProxyMesh: THREE.Mesh | null = null;
  private shadowProxyVersion = -1;
  private readonly orthoHideFloorDecals: THREE.Object3D[] = [];
  private readonly orthoHideTrim: THREE.Object3D[] = [];
  private readonly ambientLight: THREE.HemisphereLight;
  private readonly fillLight: THREE.AmbientLight;
  private readonly keyLight: THREE.DirectionalLight;
  private readonly rimLight: THREE.DirectionalLight;
  private readonly ceilingBounceLight: THREE.DirectionalLight;
  private readonly leftWallBounceLight: THREE.DirectionalLight;
  private readonly rightWallBounceLight: THREE.DirectionalLight;
  private readonly frontWallBounceLight: THREE.DirectionalLight;
  private readonly disposables: Array<{ dispose(): void }> = [];

  constructor(spec: VenueSceneSpec, tier: QualityTier = 'balanced') {
    this.room = { ...spec.room };
    this.tier = tier;
    this.group.name = 'VenueScene';
    this.contentGroup.name = 'VenueContent';
    this.peopleGroup.name = 'VenuePeople';
    this.ceilingRiggingGroup.name = 'VenueCeilingRigging';
    this.floorPlanPivot.name = 'VenueFloorPlan';
    this.floorPlanPivot.visible = false;
    this.floorPlanCalibGroup.name = 'VenueFloorPlanCalibration';
    this.floorPlanCalibGroup.visible = false;
    this.group.add(this.floorPlanPivot, this.floorPlanCalibGroup);
    this.setupGuidesGroup.name = 'VenueSetupGuides';
    this.setupGuidesGroup.visible = false;

    // Three-point architectural work-light rig + dynamic floor-bounce GI light.
    // Tuned for Capture/Depence architectural contrast: deep readable shadows
    // without washing out volumetric beams or floor light pools.
    this.ambientLight = new THREE.HemisphereLight(0x7c96c2, 0x1f2532, 0.36);
    this.fillLight = new THREE.AmbientLight(0x1a2232, 0.11);
    this.keyLight = new THREE.DirectionalLight(0xffeed8, 0.48);
    this.keyLight.position.set(-10, 14, -8);
    this.rimLight = new THREE.DirectionalLight(0x6b94cc, 0.30);
    this.rimLight.position.set(11, 10, 11);
    // Subtle cool upward floor-bounce fill (keeps ceiling neutral dark without warm cast)
    this.ceilingBounceLight = new THREE.DirectionalLight(0x263142, 0.11);
    this.ceilingBounceLight.position.set(2, -10, -2);
    // Multi-bounce diffuse wall & front stage drape radiosity lights (zero shadows, zero texture units)
    this.leftWallBounceLight = new THREE.DirectionalLight(0x283448, 0.0);
    this.leftWallBounceLight.position.set(-14, 3.2, 0);
    this.rightWallBounceLight = new THREE.DirectionalLight(0x283448, 0.0);
    this.rightWallBounceLight.position.set(14, 3.2, 0);
    this.frontWallBounceLight = new THREE.DirectionalLight(0x283448, 0.0);
    this.frontWallBounceLight.position.set(0, 3.0, 14);

    this.group.add(
      this.ambientLight,
      this.fillLight,
      this.keyLight,
      this.rimLight,
      this.ceilingBounceLight,
      this.leftWallBounceLight,
      this.rightWallBounceLight,
      this.frontWallBounceLight,
      this.contentGroup,
      this.peopleGroup,
      this.ceilingRiggingGroup,
      this.setupGuidesGroup
    );

    this.rebuild(spec);
  }

  public rebuild(spec: VenueSceneSpec): void {
    this.clearContent();
    this.room = { ...spec.room };
    this.trusses = spec.trusses.map((t) => ({
      ...t,
      position: [...t.position] as [number, number, number],
      rotation: t.rotation
        ? ([...t.rotation] as [number, number, number, number])
        : undefined,
    }));

    // Scale key/rim positions cleanly to the hall footprint
    const span = Math.max(this.room.width, this.room.length, 14);
    this.keyLight.position.set(-span * 0.55, Math.max(8, this.room.height * 2.4), -span * 0.45);
    this.rimLight.position.set(span * 0.6, Math.max(7, this.room.height * 1.9), span * 0.55);

    this.buildRoom(this.room);
    this.buildTrusses(this.trusses, this.room.height);
    if (spec.props && spec.props.length > 0) {
      this.buildCustomProps(spec.props);
    } else {
      this.buildDefaultBanquetProps(this.room);
    }
    this.buildDefaultPeople(spec);
    this.peopleGroup.visible = this.showPeople;
    this.buildSetupGuides(this.room, this.trusses, spec.focusPoints ?? []);
    this.setupGuidesGroup.visible = this.setupMode;
    this.setFloorPlan(spec.floorPlan ?? null, this.floorPlanPresentationMode);
    if (spec.tiers && spec.tiers.length > 0) {
      this.packageTiers = [...spec.tiers];
    }
    if (this.activePackageTierId && this.packageTiers.length > 0) {
      this.setPackageTierVisibility(this.activePackageTierId, this.packageTiers);
    }
    this.sceneVersion++;
  }

  public setShowPeople(visible: boolean): void {
    if (this.showPeople === visible) return;
    this.showPeople = visible;
    this.peopleGroup.visible = visible;
    this.sceneVersion++;
  }

  public setSetupMode(enabled: boolean): void {
    this.setupMode = enabled;
    this.setupGuidesGroup.visible = enabled;
  }

  /**
   * Hides the 3D ceiling rigging grid automatically when the camera rises above
   * the room ceiling (e.g. Top plan view) while keeping it visible inside the hall.
   */
  public setCeilingRiggingVisible(visible: boolean): void {
    this.ceilingRiggingGroup.visible = visible;
  }

  public getRoom(): RoomSpec {
    return this.room;
  }

  public getTrusses(): TrussSpec[] {
    return this.trusses;
  }

  public getPickableStructures(): THREE.Object3D[] {
    return Array.from(this.structureGroups.values());
  }

  public getStructureTarget(
    structureId: string
  ): { group: THREE.Group; spec: TrussSpec } | null {
    const group = this.structureGroups.get(structureId);
    const spec = this.structureSpecs.get(structureId);
    if (!group || !spec) return null;
    return { group, spec };
  }

  public setStructureVisible(structureId: string, visible: boolean): boolean {
    const group = this.structureGroups.get(structureId);
    if (!group) return false;
    if (group.visible === visible) return true;
    group.visible = visible;
    this.sceneVersion++;
    return true;
  }

  public setPackageTierVisibility(
    activeTierId: string | null,
    tiers: ReadonlyArray<PackageTierSpec>
  ): void {
    this.activePackageTierId = activeTierId;
    this.packageTiers = [...tiers];
    let changed = false;
    for (const [id, group] of this.structureGroups.entries()) {
      const spec = this.structureSpecs.get(id);
      const next = isVisibleInPackageTier(
        spec?.tier,
        this.activePackageTierId,
        this.packageTiers
      );
      if (group.visible !== next) {
        group.visible = next;
        changed = true;
      }
    }
    if (changed) this.sceneVersion++;
  }

  public getFloorPlanSpec(): FloorPlanSpec | null {
    return this.floorPlanSpec ? { ...this.floorPlanSpec } : null;
  }

  public isFloorPlanVisible(): boolean {
    return this.floorPlanPivot.visible;
  }

  public setFloorPlan(
    spec: FloorPlanSpec | null,
    presentationMode = this.floorPlanPresentationMode
  ): void {
    this.floorPlanPresentationMode = presentationMode;
    this.floorPlanSpec = spec ? { ...spec } : null;
    if (!spec) {
      this.floorPlanPivot.visible = false;
      this.floorPlanLoadedUrl = '';
      if (this.floorPlanTex) {
        this.floorPlanTex.dispose();
        this.floorPlanTex = null;
      }
      if (this.floorPlanMat) {
        this.floorPlanMat.map = null;
        this.floorPlanMat.needsUpdate = true;
      }
      return;
    }

    if (!this.floorPlanMesh || !this.floorPlanMat || !this.floorPlanGeo) {
      this.floorPlanGeo = new THREE.PlaneGeometry(1, 1);
      this.floorPlanMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      this.floorPlanMesh = new THREE.Mesh(this.floorPlanGeo, this.floorPlanMat);
      this.floorPlanMesh.name = 'FloorPlanPlane';
      this.floorPlanMesh.rotation.x = -Math.PI * 0.5;
      this.floorPlanMesh.renderOrder = 3;
      this.floorPlanPivot.add(this.floorPlanMesh);
    }

    this.floorPlanPivot.position.set(spec.offsetX, 0.008, spec.offsetZ);
    this.floorPlanPivot.rotation.set(0, (spec.rotationDeg * Math.PI) / 180, 0);
    this.floorPlanMesh.scale.set(spec.widthM, spec.lengthM, 1);
    this.floorPlanMat.opacity = Math.max(0.05, Math.min(1, spec.opacity));
    this.floorPlanMat.needsUpdate = true;
    this.floorPlanPivot.visible =
      spec.visible && (!presentationMode || spec.showInPresentation);

    if (spec.url && spec.url !== this.floorPlanLoadedUrl) {
      this.floorPlanLoadedUrl = spec.url;
      const seq = ++this.floorPlanLoadSeq;
      if (typeof document !== 'undefined') {
        this.floorPlanLoader.load(
          spec.url,
          (tex) => {
            if (seq !== this.floorPlanLoadSeq || !this.floorPlanMat) {
              tex.dispose();
              return;
            }
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = this.tier === 'lite' ? 1 : 4;
            tex.needsUpdate = true;
            if (this.floorPlanTex) this.floorPlanTex.dispose();
            this.floorPlanTex = tex;
            this.floorPlanMat.map = tex;
            this.floorPlanMat.needsUpdate = true;
          },
          undefined,
          () => {
            // Keep plane gracefully unmapped if image fails to load offline.
          }
        );
      }
    }
  }

  public setFloorPlanPresentationMode(presentationMode: boolean): void {
    this.floorPlanPresentationMode = presentationMode;
    if (!this.floorPlanSpec) {
      this.floorPlanPivot.visible = false;
      return;
    }
    this.floorPlanPivot.visible =
      this.floorPlanSpec.visible &&
      (!presentationMode || this.floorPlanSpec.showInPresentation);
  }

  public setFloorPlanCalibrationMarkers(
    pointA: [number, number] | null,
    pointB: [number, number] | null
  ): void {
    while (this.floorPlanCalibGroup.children.length > 0) {
      const child = this.floorPlanCalibGroup.children.pop()!;
      if (child instanceof THREE.Mesh || child instanceof THREE.Line) {
        child.geometry.dispose();
        if (child.material instanceof THREE.Material) child.material.dispose();
      }
    }
    if (!pointA) {
      this.floorPlanCalibGroup.visible = false;
      return;
    }
    const markerGeo = new THREE.SphereGeometry(0.11, 12, 12);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0xbef264 });
    const aMesh = new THREE.Mesh(markerGeo, markerMat);
    aMesh.position.set(pointA[0], 0.06, pointA[1]);
    aMesh.renderOrder = 20;
    this.floorPlanCalibGroup.add(aMesh);

    if (pointB) {
      const bMesh = new THREE.Mesh(markerGeo.clone(), markerMat.clone());
      bMesh.position.set(pointB[0], 0.06, pointB[1]);
      bMesh.renderOrder = 20;
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(pointA[0], 0.06, pointA[1]),
        new THREE.Vector3(pointB[0], 0.06, pointB[1]),
      ]);
      const lineMat = new THREE.LineBasicMaterial({ color: 0xbef264 });
      const line = new THREE.Line(lineGeo, lineMat);
      line.renderOrder = 20;
      this.floorPlanCalibGroup.add(bMesh, line);
    }
    this.floorPlanCalibGroup.visible = true;
  }

  public getContentGroup(): THREE.Group {
    return this.contentGroup;
  }

  public getPeopleGroup(): THREE.Group {
    return this.peopleGroup;
  }

  public getShadowProxy(): THREE.Mesh | null {
    return this.shadowProxyMesh;
  }

  /**
   * Returns decorative meshes that are invisible edge-on or redundant in
   * orthographic drafting panes (Top/Front/Side) to keep 4-view draw calls low.
   */
  public getOrthoHiddenObjects(pane: 'top' | 'front' | 'side'): THREE.Object3D[] {
    if (pane === 'top') {
      return [this.ceilingRiggingGroup, ...this.orthoHideTrim];
    }
    return [
      this.ceilingRiggingGroup,
      ...this.orthoHideTrim,
      ...this.orthoHideFloorDecals,
    ];
  }

  /**
   * Lazily builds a single merged depth-only mesh combining every visible static
   * shadow caster (pilasters, stage, DJ booth, tables, trusses, and people) so
   * each dirty ShadowAtlas tile renders all venue geometry in 1 draw call.
   * Rebuilds automatically whenever sceneVersion bumps (venue edit, truss move,
   * structure hide/show, or person GLB upgrade).
   */
  public syncShadowProxy(): THREE.Mesh | null {
    if (this.shadowProxyMesh && this.shadowProxyVersion === this.sceneVersion) {
      return this.shadowProxyMesh;
    }

    if (this.shadowProxyMesh) {
      this.group.remove(this.shadowProxyMesh);
      this.shadowProxyMesh.geometry.dispose();
      this.shadowProxyMesh = null;
    }

    this.group.updateMatrixWorld(true);
    const invRoot = this.group.matrixWorld.clone().invert();
    const parts: StaticGeometryPart[] = [];
    const seen = new Set<THREE.Object3D>();
    const instMat = new THREE.Matrix4();

    const isTreeVisible = (obj: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (!cur.visible) return false;
        if (cur === this.group) break;
        cur = cur.parent;
      }
      return true;
    };

    const collectFrom = (root: THREE.Object3D): void => {
      if (!isTreeVisible(root)) return;
      root.traverse((node) => {
        if (seen.has(node)) return;
        if (!isTreeVisible(node)) return;
        if (node instanceof THREE.InstancedMesh) {
          seen.add(node);
          const baseWorld = new THREE.Matrix4().multiplyMatrices(invRoot, node.matrixWorld);
          for (let i = 0; i < node.count; i++) {
            node.getMatrixAt(i, instMat);
            const combined = new THREE.Matrix4().multiplyMatrices(baseWorld, instMat);
            parts.push({
              geometry: node.geometry,
              matrix: combined,
              keepSource: true,
            });
          }
        } else if (node instanceof THREE.Mesh) {
          seen.add(node);
          parts.push({
            geometry: node.geometry,
            matrix: new THREE.Matrix4().multiplyMatrices(invRoot, node.matrixWorld),
            keepSource: true,
          });
        }
      });
    };

    for (const caster of this.shadowCasters) {
      collectFrom(caster);
    }

    this.shadowProxyVersion = this.sceneVersion;
    if (parts.length === 0) {
      return null;
    }

    const merged = mergeDepthGeometries(parts);
    const mesh = new THREE.Mesh(merged, this.shadowProxyMat);
    mesh.name = 'VenueShadowProxy';
    mesh.visible = false;
    mesh.frustumCulled = false;
    this.group.add(mesh);
    this.shadowProxyMesh = mesh;
    return mesh;
  }

  public updateTrussPose(
    structureId: string,
    position: Vec3,
    rotation: [number, number, number, number],
    bumpSceneVersion = false
  ): { prevPosition: Vec3; prevRotation: [number, number, number, number] } | null {
    const spec = this.structureSpecs.get(structureId);
    const group = this.structureGroups.get(structureId);
    if (!spec && !group) return null;

    const prevPosition: Vec3 = spec
      ? ([spec.position[0], spec.position[1], spec.position[2]] as Vec3)
      : ([group!.position.x, group!.position.y, group!.position.z] as Vec3);
    const prevRotation: [number, number, number, number] = spec?.rotation
      ? [spec.rotation[0], spec.rotation[1], spec.rotation[2], spec.rotation[3]]
      : group
        ? [group.quaternion.x, group.quaternion.y, group.quaternion.z, group.quaternion.w]
        : [0, 0, 0, 1];

    if (spec) {
      spec.position = [...position] as Vec3;
      spec.rotation = [...rotation] as [number, number, number, number];
    }
    if (group) {
      group.position.set(position[0], position[1], position[2]);
      group.quaternion.set(rotation[0], rotation[1], rotation[2], rotation[3]).normalize();
      const hoistGroup = group.userData?.hoistGroup as THREE.Object3D | undefined;
      if (hoistGroup) {
        hoistGroup.quaternion.copy(group.quaternion).invert();
      }
    }
    if (bumpSceneVersion) {
      this.sceneVersion++;
    }
    return { prevPosition, prevRotation };
  }

  public getSetupGuidesGroup(): THREE.Group {
    return this.setupGuidesGroup;
  }

  public getNonShadowObjects(): THREE.Object3D[] {
    return this.nonShadowObjects;
  }

  public getAimableObjects(): THREE.Object3D[] {
    return this.showPeople
      ? [this.contentGroup, this.peopleGroup]
      : [this.contentGroup];
  }

  public getRoomBounds(): RoomBounds {
    return {
      minX: -this.room.width * 0.5,
      maxX: this.room.width * 0.5,
      minY: 0,
      maxY: this.room.height,
      minZ: -this.room.length * 0.5,
      maxZ: this.room.length * 0.5,
    };
  }

  public setTier(tier: QualityTier): void {
    if (this.tier === tier) return;
    this.tier = tier;
    for (const b of this.pbrBindings) {
      this.pbrAssets.applyToMaterial(b.mat, b.id, this.tier, b.opts);
    }
  }

  public getPbrAssets(): VenuePbrAssetCache {
    return this.pbrAssets;
  }

  /**
   * Smoothly modulates upward ceiling/truss bounce and hemisphere ground fill
   * with the live color and energy landing on the dance floor.
   */
  public applyFloorBounce(
    r: number,
    g: number,
    b: number,
    energy: number,
    dt: number
  ): void {
    const safeDt = Math.max(0.001, Math.min(0.1, dt));
    const alpha = 1 - Math.exp(-safeDt * 4.5);
    const targetE = Math.max(0, Math.min(1, energy));
    this.smoothBounceEnergy += (targetE - this.smoothBounceEnergy) * alpha;

    // Keep ceiling bounce subtle and cool-balanced so warm show beams never tint the ceiling orange/brown
    const mixT = this.smoothBounceEnergy * 0.20;
    const coolR = r * 0.72;
    const coolG = g * 0.88;
    const coolB = b * 1.0;
    const tr = this.baseBounceColor.r + (coolR - this.baseBounceColor.r) * mixT;
    const tg = this.baseBounceColor.g + (coolG - this.baseBounceColor.g) * mixT;
    const tb = this.baseBounceColor.b + (coolB - this.baseBounceColor.b) * mixT;
    this.smoothBounceColor.r += (tr - this.smoothBounceColor.r) * alpha;
    this.smoothBounceColor.g += (tg - this.smoothBounceColor.g) * alpha;
    this.smoothBounceColor.b += (tb - this.smoothBounceColor.b) * alpha;

    this.ceilingBounceLight.color.copy(this.smoothBounceColor);
    const baseCeil = 0.05 + this.ambientLevel * 0.09;
    this.ceilingBounceLight.intensity = baseCeil + this.smoothBounceEnergy * 0.14;

    this.ambientLight.groundColor
      .copy(this.baseGroundColor)
      .lerp(this.smoothBounceColor, this.smoothBounceEnergy * 0.35);
  }

  /**
   * Smoothly applies multi-bounce diffuse radiosity from left wall (-X),
   * right wall (+X), and front stage cyclorama/drape (+Z) onto people, tables,
   * and interior architecture.
   */
  public applyWallRadiosity(radiosity: WallRadiosityEstimate, dt: number): void {
    const safeDt = Math.max(0.001, Math.min(0.1, dt));
    const alpha = 1 - Math.exp(-safeDt * 4.2);
    const tierGain = this.tier === 'lite' ? 0.55 : 1.0;

    this.smoothLeftWallEnergy += (radiosity.leftEnergy - this.smoothLeftWallEnergy) * alpha;
    this.smoothRightWallEnergy += (radiosity.rightEnergy - this.smoothRightWallEnergy) * alpha;
    this.smoothFrontWallEnergy += (radiosity.frontEnergy - this.smoothFrontWallEnergy) * alpha;

    this.smoothLeftWallColor.r += (radiosity.leftColor[0] - this.smoothLeftWallColor.r) * alpha;
    this.smoothLeftWallColor.g += (radiosity.leftColor[1] - this.smoothLeftWallColor.g) * alpha;
    this.smoothLeftWallColor.b += (radiosity.leftColor[2] - this.smoothLeftWallColor.b) * alpha;

    this.smoothRightWallColor.r += (radiosity.rightColor[0] - this.smoothRightWallColor.r) * alpha;
    this.smoothRightWallColor.g += (radiosity.rightColor[1] - this.smoothRightWallColor.g) * alpha;
    this.smoothRightWallColor.b += (radiosity.rightColor[2] - this.smoothRightWallColor.b) * alpha;

    this.smoothFrontWallColor.r += (radiosity.frontColor[0] - this.smoothFrontWallColor.r) * alpha;
    this.smoothFrontWallColor.g += (radiosity.frontColor[1] - this.smoothFrontWallColor.g) * alpha;
    this.smoothFrontWallColor.b += (radiosity.frontColor[2] - this.smoothFrontWallColor.b) * alpha;

    this.leftWallBounceLight.color.copy(this.smoothLeftWallColor);
    this.leftWallBounceLight.intensity = this.smoothLeftWallEnergy * 0.42 * tierGain;

    this.rightWallBounceLight.color.copy(this.smoothRightWallColor);
    this.rightWallBounceLight.intensity = this.smoothRightWallEnergy * 0.42 * tierGain;

    this.frontWallBounceLight.color.copy(this.smoothFrontWallColor);
    this.frontWallBounceLight.intensity = this.smoothFrontWallEnergy * 0.34 * tierGain;
  }

  public setAmbient(level: number): void {
    const c = Math.max(0, Math.min(1, level));
    this.ambientLevel = c;
    // Calibrated for deep architectural contrast (Capture / Depence look):
    // readable room, floor, walls, ceiling grid, and truss even at 0% DMX without blue wash
    this.ambientLight.intensity = 0.18 + c * 0.44;
    this.fillLight.intensity = 0.07 + c * 0.18;
    this.keyLight.intensity = 0.20 + c * 0.44;
    this.rimLight.intensity = 0.07 + c * 0.14;
    this.ceilingBounceLight.intensity =
      0.05 + c * 0.09 + this.smoothBounceEnergy * 0.14;
  }

  public dispose(): void {
    this.clearContent();
    this.setFloorPlan(null);
    this.setFloorPlanCalibrationMarkers(null, null);
    this.floorPlanGeo?.dispose();
    this.floorPlanMat?.dispose();
    this.shadowProxyMat.dispose();
    this.pbrAssets.dispose();
    this.ambientLight.dispose();
    this.fillLight.dispose();
    this.keyLight.dispose();
    this.rimLight.dispose();
    this.ceilingBounceLight.dispose();
    this.leftWallBounceLight.dispose();
    this.rightWallBounceLight.dispose();
    this.frontWallBounceLight.dispose();
  }

  private clearContent(): void {
    this.contentGroup.clear();
    this.peopleGroup.clear();
    this.ceilingRiggingGroup.clear();
    this.setupGuidesGroup.clear();
    if (this.shadowProxyMesh) {
      this.group.remove(this.shadowProxyMesh);
      this.shadowProxyMesh.geometry.dispose();
      this.shadowProxyMesh = null;
    }
    this.shadowProxyVersion = -1;
    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;
    this.pbrBindings.length = 0;
    this.stageMaterials.length = 0;
    this.shadowCasters.length = 0;
    this.nonShadowObjects.length = 0;
    this.orthoHideFloorDecals.length = 0;
    this.orthoHideTrim.length = 0;
  }

  private bindPbrMaterial(
    mat: THREE.MeshStandardMaterial,
    id: VenuePbrMaterialId,
    opts: PbrApplyOptions
  ): void {
    this.pbrBindings.push({ mat, id, opts });
    this.pbrAssets.applyToMaterial(mat, id, this.tier, opts);
  }

  private track<T extends { dispose(): void }>(obj: T): T {
    this.disposables.push(obj);
    return obj;
  }

  private createStageMaterial(
    params: THREE.MeshStandardMaterialParameters
  ): THREE.MeshStandardMaterial {
    const mat = this.track(new THREE.MeshStandardMaterial(params));
    this.stageMaterials.push(mat);
    return mat;
  }

  /**
   * 10 ft x 10 ft architectural floor grid texture (1 ft minor, 5 ft mid, 10 ft major).
   */
  private createFeetGridFloorTexture(): THREE.CanvasTexture {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    // Rich dark architectural slate surface
    ctx.fillStyle = '#252a34';
    ctx.fillRect(0, 0, size, size);

    // Subtle concrete/slate micro-panel variation
    const sub = size / 2;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.014)';
    ctx.fillRect(0, 0, sub, sub);
    ctx.fillRect(sub, sub, sub, sub);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.018)';
    ctx.fillRect(sub, 0, sub, sub);
    ctx.fillRect(0, sub, sub, sub);

    // 1 ft minor lines (10 divisions per 10 ft tile)
    const step = size / 10;
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const p = Math.round(i * step) + 0.5;
      const isFive = i === 5;
      ctx.strokeStyle = isFive
        ? 'rgba(164, 186, 218, 0.14)'
        : 'rgba(150, 172, 204, 0.055)';
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    // 10 ft major grid lines at tile boundary
    ctx.strokeStyle = 'rgba(182, 206, 238, 0.24)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);

    // Crisp CAD tick cross at 10 ft intersections
    ctx.strokeStyle = 'rgba(205, 224, 248, 0.36)';
    ctx.lineWidth = 2;
    const tick = 10;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(tick, 0);
    ctx.moveTo(0, 0);
    ctx.lineTo(0, tick);
    ctx.moveTo(size - tick, 0);
    ctx.lineTo(size, 0);
    ctx.moveTo(0, size - tick);
    ctx.lineTo(0, size);
    ctx.stroke();

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  /**
   * Pure transparent 10 ft x 10 ft architectural grid lines overlay for textured PBR floors.
   */
  private createFeetGridLinesOnlyTexture(): THREE.CanvasTexture {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, size, size);

    const step = size / 10;
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const p = Math.round(i * step) + 0.5;
      const isFive = i === 5;
      ctx.strokeStyle = isFive
        ? 'rgba(170, 194, 226, 0.22)'
        : 'rgba(150, 174, 206, 0.09)';
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(190, 214, 244, 0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  /**
   * Sleek dark polished marley/ballroom dance floor texture (4 ft panels, no loud checkerboard).
   */
  private createDanceFloorTexture(): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    ctx.fillStyle = '#1d222c';
    ctx.fillRect(0, 0, size, size);

    // Very subtle satin panel sheen variation
    const half = size / 2;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.016)';
    ctx.fillRect(0, 0, half, half);
    ctx.fillRect(half, half, half, half);

    // Fine panel joints
    ctx.strokeStyle = 'rgba(140, 162, 194, 0.11)';
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, size - 1, size - 1);
    ctx.beginPath();
    ctx.moveTo(half + 0.5, 0);
    ctx.lineTo(half + 0.5, size);
    ctx.moveTo(0, half + 0.5);
    ctx.lineTo(size, half + 0.5);
    ctx.stroke();

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }

  /**
   * Subtle acoustic wall finish with dado rail and gentle vertical paneling.
   */
  private createWallTexture(): THREE.CanvasTexture {
    const w = 256;
    const h = 256;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;

    // Upper acoustic wall tone (rich mid-dark slate so walls read cleanly and uplights pop)
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#2a303d');
    grad.addColorStop(0.68, '#323947');
    grad.addColorStop(0.72, '#272d39');
    grad.addColorStop(1, '#202530');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle vertical acoustic panel seams
    const panels = 4;
    const pw = w / panels;
    ctx.strokeStyle = 'rgba(18, 22, 30, 0.28)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < panels; i++) {
      const x = Math.round(i * pw) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      // Subtle highlight beside seam
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.beginPath();
      ctx.moveTo(x + 2, 0);
      ctx.lineTo(x + 2, h);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(18, 22, 30, 0.28)';
    }

    // Horizontal dado/wainscot accent rail at ~30% up from floor
    const railY = Math.round(h * 0.7);
    ctx.fillStyle = 'rgba(20, 24, 32, 0.35)';
    ctx.fillRect(0, railY - 3, w, 6);
    ctx.fillStyle = 'rgba(210, 224, 245, 0.08)';
    ctx.fillRect(0, railY - 4, w, 1.5);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  /**
   * Subtle acoustic coffered ceiling texture (single-sided plane stays invisible from Top view).
   */
  private createCeilingTexture(): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    // Dark architectural corrugated acoustic decking that catches beam & bounce spill
    ctx.fillStyle = '#2d3546';
    ctx.fillRect(0, 0, size, size);

    // Subtle acoustic decking ribs
    const ribs = 8;
    const ribW = size / ribs;
    for (let i = 0; i < ribs; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(i * ribW, 0, ribW, size);
    }

    // Recessed structural bay framing
    ctx.strokeStyle = 'rgba(14, 18, 26, 0.68)';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, size - 8, size - 8);

    ctx.strokeStyle = 'rgba(168, 194, 232, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, size - 20, size - 20);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  /**
   * Builds crisp architectural feet-scale ruler strips on the floor perimeter
   * so users can read venue width, length, and 10 ft increments directly on the floor.
   */
  private buildFeetScaleRulers(room: RoomSpec): void {
    const widthFt = Math.round(room.width / FEET_TO_M);
    const lengthFt = Math.round(room.length / FEET_TO_M);
    const stepFt = Math.max(widthFt, lengthFt) > 90 ? 20 : 10;

    const createRulerStrip = (
      spanM: number,
      spanFt: number,
      labelSuffix: string
    ): THREE.Mesh => {
      const texW = 1024;
      const texH = 96;
      const canvas = document.createElement('canvas');
      canvas.width = texW;
      canvas.height = texH;
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, texW, texH);

      // Subtle architectural baseline
      ctx.strokeStyle = 'rgba(176, 200, 232, 0.32)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(8, 22);
      ctx.lineTo(texW - 8, 22);
      ctx.stroke();

      const halfFt = spanFt * 0.5;
      const firstTick = Math.ceil(-halfFt / stepFt) * stepFt;
      ctx.font = '600 22px system-ui, -apple-system, "Segoe UI", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      for (let ft = firstTick; ft <= halfFt; ft += stepFt) {
        const u = (ft + halfFt) / Math.max(1, spanFt);
        const px = u * texW;
        if (px < 36 || px > texW - 36) continue;
        const isZero = ft === 0;
        ctx.strokeStyle = isZero
          ? 'rgba(163, 230, 53, 0.72)'
          : 'rgba(186, 210, 240, 0.48)';
        ctx.lineWidth = isZero ? 3 : 2;
        ctx.beginPath();
        ctx.moveTo(px, 10);
        ctx.lineTo(px, 34);
        ctx.stroke();

        ctx.fillStyle = isZero
          ? 'rgba(190, 242, 100, 0.85)'
          : 'rgba(196, 214, 238, 0.65)';
        const text = isZero ? `0 ft (${spanFt} ft ${labelSuffix})` : `${ft} ft`;
        ctx.fillText(text, px, 42);
      }

      const tex = this.track(new THREE.CanvasTexture(canvas));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;

      const stripH = Math.min(0.85, Math.max(0.42, spanM * 0.036));
      const geo = this.track(new THREE.PlaneGeometry(spanM, stripH));
      const mat = this.track(
        new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          opacity: 0.68,
          depthWrite: false,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI * 0.5;
      mesh.renderOrder = 3;
      return mesh;
    };

    // Front-edge X ruler (readable from Home / FOH view)
    const xRuler = createRulerStrip(room.width, widthFt, 'wide');
    xRuler.position.set(0, 0.009, -room.length * 0.5 + 0.55);
    xRuler.name = 'FloorScaleX';
    this.contentGroup.add(xRuler);
    this.nonShadowObjects.push(xRuler);
    this.orthoHideFloorDecals.push(xRuler);

    // Left-edge Z ruler along room length
    const zRuler = createRulerStrip(room.length, lengthFt, 'long');
    zRuler.rotation.z = -Math.PI * 0.5;
    zRuler.position.set(-room.width * 0.5 + 0.55, 0.009, 0);
    zRuler.name = 'FloorScaleZ';
    this.contentGroup.add(zRuler);
    this.nonShadowObjects.push(zRuler);
    this.orthoHideFloorDecals.push(zRuler);
  }

  private buildRoom(room: RoomSpec): void {
    const { width, length, height, danceFloorWidth, danceFloorLength } = room;
    const dfOffX = room.danceFloorOffsetX ?? 0;
    const dfOffZ = room.danceFloorOffsetZ ?? 0;

    // Main venue floor: CC0 dark hall carpet PBR + crisp transparent feet grid lines
    const tileM = 10 * FEET_TO_M; // 3.048 m
    const floorTex = this.createFeetGridFloorTexture();
    const repX = width / tileM;
    const repZ = length / tileM;
    floorTex.repeat.set(repX, repZ);
    // Offset so world (0,0) lands directly on a major 10 ft grid intersection
    floorTex.offset.set(0.5 - (repX * 0.5) % 1, 0.5 - (repZ * 0.5) % 1);

    const floorMat = this.createStageMaterial({
      color: 0x6c7585,
      map: floorTex,
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.22,
    });
    this.bindPbrMaterial(floorMat, 'hall_carpet_dark', {
      repeatX: Math.max(2, width / 2.6),
      repeatY: Math.max(2, length / 2.6),
      normalScale: 0.42,
    });
    const floorGeo = this.track(new THREE.PlaneGeometry(width, length));
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI * 0.5;
    floorMesh.name = 'BanquetFloor';
    this.contentGroup.add(floorMesh);
    this.nonShadowObjects.push(floorMesh);

    // Subtle feet-scale architectural grid lines ONLY (pure transparent background) over carpet
    const gridLineTex = this.createFeetGridLinesOnlyTexture();
    gridLineTex.repeat.set(repX, repZ);
    gridLineTex.offset.set(0.5 - (repX * 0.5) % 1, 0.5 - (repZ * 0.5) % 1);
    const gridOverlayMat = this.track(
      new THREE.MeshBasicMaterial({
        map: gridLineTex,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      })
    );
    const gridOverlay = new THREE.Mesh(floorGeo, gridOverlayMat);
    gridOverlay.rotation.x = -Math.PI * 0.5;
    gridOverlay.position.y = 0.002;
    gridOverlay.renderOrder = 1;
    gridOverlay.name = 'FloorGridOverlay';
    this.contentGroup.add(gridOverlay);
    this.nonShadowObjects.push(gridOverlay);
    this.orthoHideFloorDecals.push(gridOverlay);

    // Subtle feet scale rulers along the floor perimeter
    this.buildFeetScaleRulers(room);

    // Glossy luxury black veined marble dance floor with bevelled brushed metallic border trim
    if (danceFloorWidth > 0.2 && danceFloorLength > 0.2) {
      const danceTileM = 4 * FEET_TO_M;
      const danceTex = this.createDanceFloorTexture();
      danceTex.repeat.set(
        Math.max(1, danceFloorWidth / danceTileM),
        Math.max(1, danceFloorLength / danceTileM)
      );
      const danceMat = this.createStageMaterial({
        color: 0x8690a0,
        map: danceTex,
        roughness: 0.56,
        metalness: 0.02,
        envMapIntensity: 0.05,
      });
      this.bindPbrMaterial(danceMat, 'dancefloor_black_marble', {
        repeatX: Math.max(1, danceFloorWidth / 2.4),
        repeatY: Math.max(1, danceFloorLength / 2.4),
        normalScale: 0.22,
        skipArm: true,
      });
      const danceGeo = this.track(
        new THREE.PlaneGeometry(danceFloorWidth, danceFloorLength)
      );
      const danceMesh = new THREE.Mesh(danceGeo, danceMat);
      danceMesh.rotation.x = -Math.PI * 0.5;
      danceMesh.position.set(dfOffX, 0.005, dfOffZ);
      danceMesh.name = 'DanceFloor';
      this.contentGroup.add(danceMesh);
      this.nonShadowObjects.push(danceMesh);

      const borderMat = this.createStageMaterial({
        color: 0x625a4e,
        roughness: 0.44,
        metalness: 0.58,
        envMapIntensity: 0.28,
      });
      const borderThick = 0.09;
      const borderH = 0.014;
      const bxGeo = new THREE.BoxGeometry(
        danceFloorWidth + borderThick * 2,
        borderH,
        borderThick
      );
      const bzGeo = new THREE.BoxGeometry(borderThick, borderH, danceFloorLength);
      const borderGeo = this.track(
        mergeStaticGeometries([
          {
            geometry: bxGeo,
            matrix: makePartMatrix(
              dfOffX,
              borderH * 0.5,
              dfOffZ + danceFloorLength * 0.5 + borderThick * 0.5
            ),
            keepSource: true,
          },
          {
            geometry: bxGeo,
            matrix: makePartMatrix(
              dfOffX,
              borderH * 0.5,
              dfOffZ - (danceFloorLength * 0.5 + borderThick * 0.5)
            ),
          },
          {
            geometry: bzGeo,
            matrix: makePartMatrix(
              dfOffX - (danceFloorWidth * 0.5 + borderThick * 0.5),
              borderH * 0.5,
              dfOffZ
            ),
            keepSource: true,
          },
          {
            geometry: bzGeo,
            matrix: makePartMatrix(
              dfOffX + danceFloorWidth * 0.5 + borderThick * 0.5,
              borderH * 0.5,
              dfOffZ
            ),
          },
        ])
      );
      const borderMesh = new THREE.Mesh(borderGeo, borderMat);
      borderMesh.name = 'DanceFloorBorder';
      this.contentGroup.add(borderMesh);
      this.nonShadowObjects.push(borderMesh);
      this.orthoHideTrim.push(borderMesh);
    }

    // Optional explicit stage defined in room fields
    if (
      room.stageWidth &&
      room.stageLength &&
      room.stageWidth > 0.3 &&
      room.stageLength > 0.3
    ) {
      const stH = room.stageHeight && room.stageHeight > 0.05 ? room.stageHeight : 0.45;
      const stZ =
        room.stageOffsetZ ?? length * 0.5 - room.stageLength * 0.5 - 0.15;
      const stageGroup = this.buildStageDeck(
        room.stageWidth,
        stH,
        room.stageLength
      );
      stageGroup.position.set(0, 0, stZ);
      stageGroup.name = 'RoomStage';
      this.contentGroup.add(stageGroup);
      this.shadowCasters.push(stageGroup);
    }

    // Architectural walls with CC0 acoustic fabric PBR finish (uplights pop richly)
    const frontWallTex = this.createWallTexture();
    frontWallTex.repeat.set(Math.max(2, Math.round(width / 3.2)), 1);
    const frontWallMat = this.createStageMaterial({
      color: 0x7e8898,
      map: frontWallTex,
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.22,
    });
    this.bindPbrMaterial(frontWallMat, 'wall_acoustic_fabric', {
      repeatX: Math.max(2, width / 2.8),
      repeatY: Math.max(1, height / 2.2),
      normalScale: 0.45,
    });

    const sideWallTex = this.createWallTexture();
    sideWallTex.repeat.set(Math.max(2, Math.round(length / 3.2)), 1);
    const sideWallMat = this.createStageMaterial({
      color: 0x7e8898,
      map: sideWallTex,
      roughness: 0.96,
      metalness: 0.02,
      envMapIntensity: 0.22,
    });
    this.bindPbrMaterial(sideWallMat, 'wall_acoustic_fabric', {
      repeatX: Math.max(2, length / 2.8),
      repeatY: Math.max(1, height / 2.2),
      normalScale: 0.45,
    });

    const frontWallBaseGeo = new THREE.PlaneGeometry(width, height);
    const frontBackWallsGeo = this.track(
      mergeStaticGeometries([
        {
          geometry: frontWallBaseGeo,
          matrix: makePartMatrix(0, height * 0.5, length * 0.5, 0, Math.PI, 0),
          keepSource: true,
        },
        {
          geometry: frontWallBaseGeo,
          matrix: makePartMatrix(0, height * 0.5, -length * 0.5),
        },
      ])
    );
    const frontBackWalls = new THREE.Mesh(frontBackWallsGeo, frontWallMat);
    frontBackWalls.name = 'FrontBackWalls';

    const sideWallBaseGeo = new THREE.PlaneGeometry(length, height);
    const sideWallsGeo = this.track(
      mergeStaticGeometries([
        {
          geometry: sideWallBaseGeo,
          matrix: makePartMatrix(-width * 0.5, height * 0.5, 0, 0, Math.PI * 0.5, 0),
          keepSource: true,
        },
        {
          geometry: sideWallBaseGeo,
          matrix: makePartMatrix(width * 0.5, height * 0.5, 0, 0, -Math.PI * 0.5, 0),
        },
      ])
    );
    const sideWalls = new THREE.Mesh(sideWallsGeo, sideWallMat);
    sideWalls.name = 'SideWalls';

    this.contentGroup.add(frontBackWalls, sideWalls);
    this.nonShadowObjects.push(frontBackWalls, sideWalls);

    // Floor baseboard skirting, ceiling cornice trim, and pilaster plinths merged into 1 draw call
    const trimMat = this.createStageMaterial({
      color: 0x1d222c,
      roughness: 0.52,
      metalness: 0.22,
    });
    const trimH = 0.14;
    const trimD = 0.045;
    const trimXGeo = new THREE.BoxGeometry(width, trimH, trimD);
    const trimZGeo = new THREE.BoxGeometry(trimD, trimH, length);
    const trimParts: StaticGeometryPart[] = [];

    const addPerimeterBand = (y: number) => {
      trimParts.push(
        {
          geometry: trimXGeo,
          matrix: makePartMatrix(0, y, length * 0.5 - trimD * 0.5),
          keepSource: true,
        },
        {
          geometry: trimXGeo,
          matrix: makePartMatrix(0, y, -length * 0.5 + trimD * 0.5),
          keepSource: true,
        },
        {
          geometry: trimZGeo,
          matrix: makePartMatrix(-width * 0.5 + trimD * 0.5, y, 0),
          keepSource: true,
        },
        {
          geometry: trimZGeo,
          matrix: makePartMatrix(width * 0.5 - trimD * 0.5, y, 0),
          keepSource: true,
        }
      );
    };
    addPerimeterBand(trimH * 0.5);
    addPerimeterBand(height - trimH * 0.5);

    // Architectural pilasters along side walls with base plinths (merged per material)
    const pilasterMat = this.createStageMaterial({
      color: 0x485060,
      roughness: 0.66,
      metalness: 0.06,
    });
    const pilasterGeo = new THREE.BoxGeometry(0.18, height, 0.34);
    const plinthGeo = new THREE.BoxGeometry(0.24, 0.26, 0.42);
    const pilasterParts: StaticGeometryPart[] = [];
    const pilasterCount = Math.max(2, Math.min(8, Math.round(length / 4.8)));
    for (let i = 0; i < pilasterCount; i++) {
      const t = pilasterCount === 1 ? 0.5 : i / (pilasterCount - 1);
      const z = -length * 0.4 + t * (length * 0.8);
      pilasterParts.push(
        {
          geometry: pilasterGeo,
          matrix: makePartMatrix(-width * 0.5 + 0.09, height * 0.5, z),
          keepSource: true,
        },
        {
          geometry: pilasterGeo,
          matrix: makePartMatrix(width * 0.5 - 0.09, height * 0.5, z),
          keepSource: true,
        }
      );
      trimParts.push(
        {
          geometry: plinthGeo,
          matrix: makePartMatrix(-width * 0.5 + 0.12, 0.13, z),
          keepSource: true,
        },
        {
          geometry: plinthGeo,
          matrix: makePartMatrix(width * 0.5 - 0.12, 0.13, z),
          keepSource: true,
        }
      );
    }

    const mergedTrimGeo = this.track(mergeStaticGeometries(trimParts));
    const trimMesh = new THREE.Mesh(mergedTrimGeo, trimMat);
    trimMesh.name = 'RoomPerimeterTrim';
    this.contentGroup.add(trimMesh);
    this.nonShadowObjects.push(trimMesh);
    this.orthoHideTrim.push(trimMesh);

    const mergedPilastersGeo = this.track(mergeStaticGeometries(pilasterParts));
    const pilastersMesh = new THREE.Mesh(mergedPilastersGeo, pilasterMat);
    pilastersMesh.name = 'RoomPilasters';
    this.contentGroup.add(pilastersMesh);
    this.shadowCasters.push(pilastersMesh);

    trimXGeo.dispose();
    trimZGeo.dispose();
    pilasterGeo.dispose();
    plinthGeo.dispose();

    // Architectural dark corrugated ceiling decking (unpatched so uplights and gobos stay off the ceiling)
    const ceilTex = this.createCeilingTexture();
    ceilTex.repeat.set(Math.max(2, Math.round(width / 3.0)), Math.max(2, Math.round(length / 3.0)));
    const ceilMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1b222e,
        map: ceilTex,
        roughness: 0.94,
        metalness: 0.04,
        envMapIntensity: 0.04,
      })
    );
    this.bindPbrMaterial(ceilMat, 'ceiling_corrugated', {
      repeatX: Math.max(3, width / 2.4),
      repeatY: Math.max(3, length / 2.4),
      normalScale: 0.42,
      skipArm: true,
    });
    const ceilGeo = this.track(new THREE.PlaneGeometry(width, length));
    const ceilMesh = new THREE.Mesh(ceilGeo, ceilMat);
    ceilMesh.position.y = height;
    ceilMesh.rotation.x = Math.PI * 0.5;
    ceilMesh.name = 'Ceiling';
    this.contentGroup.add(ceilMesh);
    this.nonShadowObjects.push(ceilMesh);
    this.nonShadowObjects.push(this.ceilingRiggingGroup);

    // 3D dark steel ceiling joists + rigging mother-grid pipes (2 instanced draw calls)
    this.buildCeilingRigging(room);
  }

  private buildCeilingRigging(room: RoomSpec): void {
    const { width, length, height } = room;
    if (height < 2.2) return;

    const beamMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x2a3342,
        roughness: 0.48,
        metalness: 0.52,
        envMapIntensity: 0.18,
      })
    );
    const gridPipeMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x3f4b5e,
        roughness: 0.36,
        metalness: 0.68,
        envMapIntensity: 0.24,
      })
    );

    const dummy = new THREE.Object3D();

    // Primary steel roof girders spanning room width (along X)
    const girderCount = Math.max(3, Math.min(10, Math.round(length / 4.2)));
    const girderH = 0.16;
    const girderW = 0.11;
    const girderGeo = this.track(
      new THREE.BoxGeometry(width - 0.12, girderH, girderW)
    );
    const girderInst = new THREE.InstancedMesh(girderGeo, beamMat, girderCount);
    for (let i = 0; i < girderCount; i++) {
      const t = (i + 0.5) / girderCount;
      const z = -length * 0.5 + t * length;
      dummy.position.set(0, height - girderH * 0.5 - 0.01, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      girderInst.setMatrixAt(i, dummy.matrix);
    }
    girderInst.instanceMatrix.needsUpdate = true;
    girderInst.name = 'CeilingGirders';
    this.ceilingRiggingGroup.add(girderInst);

    // Secondary rigging mother-grid steel pipes running along Z underneath girders
    const pipeCount = Math.max(4, Math.min(12, Math.round(width / 3.0)));
    const pipeR = 0.026;
    const pipeGeo = this.track(
      new THREE.CylinderGeometry(pipeR, pipeR, length - 0.16, 8, 1)
    );
    pipeGeo.rotateX(Math.PI * 0.5);
    const pipeInst = new THREE.InstancedMesh(pipeGeo, gridPipeMat, pipeCount);
    for (let i = 0; i < pipeCount; i++) {
      const t = (i + 0.5) / pipeCount;
      const x = -width * 0.5 + t * width;
      dummy.position.set(x, height - girderH - pipeR - 0.01, 0);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      pipeInst.setMatrixAt(i, dummy.matrix);
    }
    pipeInst.instanceMatrix.needsUpdate = true;
    pipeInst.name = 'CeilingRiggingGrid';
    this.ceilingRiggingGroup.add(pipeInst);
  }

  private buildTrusses(trusses: TrussSpec[], roomHeight: number): void {
    const trussMat = this.createStageMaterial({
      color: 0xd4dce8,
      roughness: 0.34,
      metalness: 0.86,
    });
    this.bindPbrMaterial(trussMat, 'metal_truss_aluminum', {
      repeatX: 4,
      repeatY: 1,
      normalScale: 0.35,
      isMetal: true,
    });
    const couplerMat = this.createStageMaterial({
      color: 0x9aa6b8,
      roughness: 0.32,
      metalness: 0.86,
    });
    const steelMat = this.createStageMaterial({
      color: 0x262c36,
      roughness: 0.48,
      metalness: 0.65,
    });
    const cableMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x12151b,
        roughness: 0.78,
        metalness: 0.08,
      })
    );

    this.structureGroups.clear();
    this.structureSpecs.clear();
    for (const spec of trusses) {
      const trussGroup =
        spec.kind === 'pipe'
          ? this.createRiggingPipeMesh(spec, trussMat, steelMat, roomHeight)
          : this.createBoxTrussMesh(
              spec,
              trussMat,
              couplerMat,
              steelMat,
              cableMat,
              roomHeight
            );
      trussGroup.name = spec.name;
      trussGroup.userData.structureId = spec.id;
      this.structureGroups.set(spec.id, trussGroup);
      this.structureSpecs.set(spec.id, spec);
      this.contentGroup.add(trussGroup);
      this.shadowCasters.push(trussGroup);
    }
  }

  private createRiggingPipeMesh(
    spec: TrussSpec,
    pipeMat: THREE.MeshStandardMaterial,
    steelMat: THREE.MeshStandardMaterial,
    roomHeight: number
  ): THREE.Group {
    const g = new THREE.Group();
    g.position.set(spec.position[0], spec.position[1], spec.position[2]);
    if (spec.rotation) {
      g.quaternion
        .set(spec.rotation[0], spec.rotation[1], spec.rotation[2], spec.rotation[3])
        .normalize();
    }

    const rotGroup = new THREE.Group();

    const len = Math.max(0.5, spec.length);
    const pipeR = 0.025; // 50 mm OD schedule-40 lighting pipe
    const pipeGeo = this.track(new THREE.CylinderGeometry(pipeR, pipeR, len, 10, 1));
    if (spec.orientation === 'x') {
      pipeGeo.rotateZ(Math.PI * 0.5);
    } else if (spec.orientation === 'z') {
      pipeGeo.rotateX(Math.PI * 0.5);
    }
    const pipeMesh = new THREE.Mesh(pipeGeo, pipeMat);
    rotGroup.add(pipeMesh);

    // End caps merged into 1 draw call
    const capBaseGeo = new THREE.CylinderGeometry(pipeR * 1.15, pipeR * 1.15, 0.03, 10, 1);
    if (spec.orientation === 'x') {
      capBaseGeo.rotateZ(Math.PI * 0.5);
    } else if (spec.orientation === 'z') {
      capBaseGeo.rotateX(Math.PI * 0.5);
    }
    const capParts: StaticGeometryPart[] = [-1, 1].map((sign) => ({
      geometry: capBaseGeo,
      matrix: makePartMatrix(
        spec.orientation === 'x' ? sign * len * 0.5 : 0,
        spec.orientation === 'vertical' ? sign * len * 0.5 : 0,
        spec.orientation === 'z' ? sign * len * 0.5 : 0
      ),
      keepSource: true,
    }));
    const capsGeo = this.track(mergeStaticGeometries(capParts));
    capBaseGeo.dispose();
    rotGroup.add(new THREE.Mesh(capsGeo, steelMat));

    g.add(rotGroup);

    // World-vertical suspension cables for horizontal pipes (counter-rotated against truss rotation)
    if (spec.orientation !== 'vertical') {
      const hoistGroup = new THREE.Group();
      hoistGroup.quaternion.copy(g.quaternion).invert();
      this.addWorldHoistDrops(hoistGroup, spec, 0.03, steelMat, roomHeight, false);
      g.add(hoistGroup);
      g.userData.hoistGroup = hoistGroup;
    }

    return g;
  }

  private createBoxTrussMesh(
    spec: TrussSpec,
    trussMat: THREE.MeshStandardMaterial,
    couplerMat: THREE.MeshStandardMaterial,
    steelMat: THREE.MeshStandardMaterial,
    cableMat: THREE.MeshStandardMaterial,
    roomHeight: number
  ): THREE.Group {
    const g = new THREE.Group();
    g.position.set(spec.position[0], spec.position[1], spec.position[2]);
    if (spec.rotation) {
      g.quaternion
        .set(spec.rotation[0], spec.rotation[1], spec.rotation[2], spec.rotation[3])
        .normalize();
    }

    const orientedGroup = new THREE.Group();

    const boxSize = Math.max(0.18, spec.size);
    const half = boxSize * 0.5;
    const chordR = Math.max(0.018, Math.min(0.028, boxSize * 0.082));
    const braceR = chordR * 0.48;
    const len = Math.max(0.5, spec.length);

    // Local-to-oriented transform so chords, lacing, rungs, and vertical plates merge cleanly
    const localRotMat = new THREE.Matrix4();
    if (spec.orientation === 'z') {
      localRotMat.makeRotationY(Math.PI * 0.5);
    } else if (spec.orientation === 'vertical') {
      localRotMat.makeRotationZ(Math.PI * 0.5);
    }
    const toOriented = (localMat: THREE.Matrix4): THREE.Matrix4 =>
      new THREE.Matrix4().multiplyMatrices(localRotMat, localMat);

    // 4 main tubular aluminum chords + diagonal lacing + cross rungs merged into 1 draw call
    const aluminumParts: StaticGeometryPart[] = [];
    const chordGeo = new THREE.CylinderGeometry(chordR, chordR, len, 8, 1);
    chordGeo.rotateZ(Math.PI * 0.5);

    const offsets: Array<[number, number]> = [
      [-half, -half],
      [-half, half],
      [half, -half],
      [half, half],
    ];
    for (const [oy, oz] of offsets) {
      aluminumParts.push({
        geometry: chordGeo,
        matrix: toOriented(makePartMatrix(0, oy, oz)),
        keepSource: true,
      });
    }

    const bays = Math.max(4, Math.round(len / (boxSize * 1.12)));
    const bayLen = len / bays;
    const diagLen = Math.hypot(bayLen, boxSize);
    const diagGeo = new THREE.CylinderGeometry(braceR, braceR, diagLen, 6, 1);

    const sectionCount = Math.max(1, Math.round(len / 2.0));
    const frameXs: number[] = [];
    for (let s = 0; s <= sectionCount; s++) {
      frameXs.push(-len * 0.5 + (s / sectionCount) * len);
    }
    const rungGeo = new THREE.CylinderGeometry(
      braceR * 1.12,
      braceR * 1.12,
      boxSize,
      6,
      1
    );

    const dummy = new THREE.Object3D();
    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const upY = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion();

    for (let i = 0; i < bays; i++) {
      const x0 = -len * 0.5 + i * bayLen;
      const x1 = x0 + bayLen;
      const flip = i % 2 === 0;

      const pairs: Array<[THREE.Vector3, THREE.Vector3]> = [
        [
          pA.set(x0, half, flip ? -half : half).clone(),
          pB.set(x1, half, flip ? half : -half).clone(),
        ],
        [
          pA.set(x0, -half, flip ? half : -half).clone(),
          pB.set(x1, -half, flip ? -half : half).clone(),
        ],
        [
          pA.set(x0, flip ? -half : half, half).clone(),
          pB.set(x1, flip ? half : -half, half).clone(),
        ],
        [
          pA.set(x0, flip ? half : -half, -half).clone(),
          pB.set(x1, flip ? -half : half, -half).clone(),
        ],
      ];

      for (const [a, b] of pairs) {
        mid.addVectors(a, b).multiplyScalar(0.5);
        dir.subVectors(b, a).normalize();
        quat.setFromUnitVectors(upY, dir);
        dummy.position.copy(mid);
        dummy.quaternion.copy(quat);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        aluminumParts.push({
          geometry: diagGeo,
          matrix: toOriented(dummy.matrix),
          keepSource: true,
        });
      }
    }

    const rungPairs: Array<[THREE.Vector3, THREE.Vector3]> = [
      [new THREE.Vector3(0, half, -half), new THREE.Vector3(0, half, half)],
      [new THREE.Vector3(0, -half, -half), new THREE.Vector3(0, -half, half)],
      [new THREE.Vector3(0, -half, half), new THREE.Vector3(0, half, half)],
      [new THREE.Vector3(0, -half, -half), new THREE.Vector3(0, half, -half)],
    ];
    for (const fx of frameXs) {
      for (const [a, b] of rungPairs) {
        mid.addVectors(a, b).multiplyScalar(0.5);
        mid.x = fx;
        dir.subVectors(b, a).normalize();
        quat.setFromUnitVectors(upY, dir);
        dummy.position.copy(mid);
        dummy.quaternion.copy(quat);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        aluminumParts.push({
          geometry: rungGeo,
          matrix: toOriented(dummy.matrix),
          keepSource: true,
        });
      }
    }

    const mergedAluminumGeo = this.track(mergeStaticGeometries(aluminumParts));
    chordGeo.dispose();
    diagGeo.dispose();
    rungGeo.dispose();
    orientedGroup.add(new THREE.Mesh(mergedAluminumGeo, trussMat));

    // Machined spigot coupler collars (+ vertical totem base rim) merged into 1 draw call
    const couplerParts: StaticGeometryPart[] = [];
    if (frameXs.length > 0) {
      const couplerGeo = new THREE.CylinderGeometry(
        chordR * 1.28,
        chordR * 1.28,
        0.075,
        8,
        1
      );
      couplerGeo.rotateZ(Math.PI * 0.5);
      for (const fx of frameXs) {
        for (const [oy, oz] of offsets) {
          couplerParts.push({
            geometry: couplerGeo,
            matrix: toOriented(makePartMatrix(fx, oy, oz)),
            keepSource: true,
          });
        }
      }
      if (spec.orientation === 'vertical') {
        couplerParts.push({
          geometry: new THREE.BoxGeometry(0.76, 0.01, 0.76),
          matrix: makePartMatrix(0, -len * 0.5 + 0.005, 0),
        });
      }
      const mergedCouplerGeo = this.track(mergeStaticGeometries(couplerParts));
      couplerGeo.dispose();
      orientedGroup.add(new THREE.Mesh(mergedCouplerGeo, couplerMat));
    }

    // Rigged power/DMX cable trunk loom + velcro cable ties merged into 1 draw call
    if (spec.orientation !== 'vertical' && len >= 1.2) {
      const tieCount = Math.max(3, Math.min(20, Math.round(len / 0.85)));
      const loomPts: THREE.Vector3[] = [];
      for (let i = 0; i <= tieCount * 2; i++) {
        const u = i / (tieCount * 2);
        const x = -len * 0.48 + u * (len * 0.96);
        const sag = i % 2 === 1 ? -0.022 : 0;
        loomPts.push(new THREE.Vector3(x, half + chordR * 0.85 + sag, -half - chordR * 0.55));
      }
      const loomCurve = new THREE.CatmullRomCurve3(loomPts);
      const cableParts: StaticGeometryPart[] = [
        {
          geometry: new THREE.TubeGeometry(
            loomCurve,
            Math.min(48, tieCount * 4),
            0.011,
            5,
            false
          ),
          matrix: localRotMat.clone(),
        },
      ];

      const tieGeo = new THREE.TorusGeometry(chordR * 1.15, 0.0045, 5, 10);
      tieGeo.rotateY(Math.PI * 0.5);
      for (let i = 0; i <= tieCount; i++) {
        const u = i / tieCount;
        const x = -len * 0.48 + u * (len * 0.96);
        cableParts.push({
          geometry: tieGeo,
          matrix: toOriented(makePartMatrix(x, half + chordR * 0.3, -half - chordR * 0.15)),
          keepSource: true,
        });
      }
      const mergedCableGeo = this.track(mergeStaticGeometries(cableParts));
      tieGeo.dispose();
      orientedGroup.add(new THREE.Mesh(mergedCableGeo, cableMat));
    }

    if (spec.orientation === 'vertical') {
      // Heavy bevelled steel baseplate + top plate merged into 1 draw call
      const plateGeo = this.track(
        mergeStaticGeometries([
          {
            geometry: new THREE.BoxGeometry(0.74, 0.028, 0.74),
            matrix: makePartMatrix(0, -len * 0.5 + 0.014, 0),
          },
          {
            geometry: new THREE.BoxGeometry(0.38, 0.022, 0.38),
            matrix: makePartMatrix(0, len * 0.5 + 0.011, 0),
          },
        ])
      );
      orientedGroup.add(new THREE.Mesh(plateGeo, steelMat));
    }

    g.add(orientedGroup);

    // World-vertical chain hoist drops + motor bodies for horizontal trusses
    if (spec.orientation !== 'vertical') {
      const hoistGroup = new THREE.Group();
      hoistGroup.quaternion.copy(g.quaternion).invert();
      this.addWorldHoistDrops(hoistGroup, spec, half, steelMat, roomHeight, true);
      g.add(hoistGroup);
      g.userData.hoistGroup = hoistGroup;
    }

    return g;
  }

  private addWorldHoistDrops(
    parent: THREE.Group,
    spec: TrussSpec,
    topOffsetY: number,
    steelMat: THREE.MeshStandardMaterial,
    roomHeight: number,
    withMotor: boolean
  ): void {
    const dropH = Math.max(0.08, roomHeight - (spec.position[1] + topOffsetY));
    if (dropH <= 0.09) return;

    const len = Math.max(0.5, spec.length);
    const localAxis =
      spec.orientation === 'z'
        ? new THREE.Vector3(0, 0, 1)
        : new THREE.Vector3(1, 0, 0);
    if (spec.rotation) {
      const q = new THREE.Quaternion(
        spec.rotation[0],
        spec.rotation[1],
        spec.rotation[2],
        spec.rotation[3]
      );
      localAxis.applyQuaternion(q);
    }

    const cableGeo = new THREE.CylinderGeometry(0.008, 0.008, dropH, 6, 1);
    const motorGeo = withMotor
      ? new THREE.CylinderGeometry(0.065, 0.065, 0.22, 8, 1)
      : null;

    const hoistParts: StaticGeometryPart[] = [];
    const dropFracs = len >= 7 ? [-0.42, 0, 0.42] : [-0.36, 0.36];
    for (const f of dropFracs) {
      const offset = localAxis.clone().multiplyScalar(f * len);
      hoistParts.push({
        geometry: cableGeo,
        matrix: makePartMatrix(
          offset.x,
          topOffsetY + dropH * 0.5 + offset.y,
          offset.z
        ),
        keepSource: true,
      });

      if (motorGeo && dropH > 0.35) {
        hoistParts.push({
          geometry: motorGeo,
          matrix: makePartMatrix(
            offset.x,
            topOffsetY + 0.14 + offset.y,
            offset.z
          ),
          keepSource: true,
        });
      }
    }

    if (hoistParts.length > 0) {
      const mergedHoistGeo = this.track(mergeStaticGeometries(hoistParts));
      parent.add(new THREE.Mesh(mergedHoistGeo, steelMat));
    }
    cableGeo.dispose();
    motorGeo?.dispose();
  }

  private buildStageDeck(width: number, height: number, depth: number): THREE.Group {
    const g = new THREE.Group();
    const deckMat = this.createStageMaterial({
      color: 0x242832,
      roughness: 0.58,
      metalness: 0.08,
    });
    const fasciaMat = this.createStageMaterial({
      color: 0x262b36,
      roughness: 0.92,
      metalness: 0.02,
    });
    this.bindPbrMaterial(fasciaMat, 'fabric_stage_velvet', {
      repeatX: Math.max(2, width / 1.4),
      repeatY: 1,
      normalScale: 0.55,
    });
    const edgeMat = this.createStageMaterial({
      color: 0x9aa6ba,
      roughness: 0.28,
      metalness: 0.82,
    });

    const deckThick = Math.min(0.11, height * 0.35);
    const skirtH = Math.max(0.02, height - deckThick);

    // Stage skirting / fascia body
    const skirtGeo = this.track(
      new THREE.BoxGeometry(width - 0.06, skirtH, depth - 0.06)
    );
    const skirt = new THREE.Mesh(skirtGeo, fasciaMat);
    skirt.position.y = skirtH * 0.5;
    g.add(skirt);

    // Top non-slip deck slab + access steps merged into 1 draw call;
    // brushed aluminum perimeter rail + step noses merged into 1 draw call
    const deckParts: StaticGeometryPart[] = [
      {
        geometry: new THREE.BoxGeometry(width, deckThick, depth),
        matrix: makePartMatrix(0, height - deckThick * 0.5, 0),
      },
    ];

    const railH = Math.min(0.055, deckThick * 0.65);
    const railT = 0.024;
    const rxGeo = new THREE.BoxGeometry(width + railT * 2, railH, railT);
    const rzGeo = new THREE.BoxGeometry(railT, railH, depth);
    const edgeParts: StaticGeometryPart[] = [
      {
        geometry: rxGeo,
        matrix: makePartMatrix(0, height - railH * 0.5, -depth * 0.5 - railT * 0.5),
        keepSource: true,
      },
      {
        geometry: rxGeo,
        matrix: makePartMatrix(0, height - railH * 0.5, depth * 0.5 + railT * 0.5),
      },
      {
        geometry: rzGeo,
        matrix: makePartMatrix(-width * 0.5 - railT * 0.5, height - railH * 0.5, 0),
        keepSource: true,
      },
      {
        geometry: rzGeo,
        matrix: makePartMatrix(width * 0.5 + railT * 0.5, height - railH * 0.5, 0),
      },
    ];

    // Front access steps when stage is tall enough
    if (height >= 0.32 && width >= 2.2) {
      const stepCount = height >= 0.65 ? 3 : 2;
      const stepW = Math.min(1.6, width * 0.28);
      const stepD = 0.3;
      const noseGeo = new THREE.BoxGeometry(stepW + 0.01, 0.022, 0.022);
      for (let s = 0; s < stepCount; s++) {
        const sh = height * ((stepCount - s) / (stepCount + 1));
        deckParts.push({
          geometry: new THREE.BoxGeometry(stepW, sh, stepD),
          matrix: makePartMatrix(0, sh * 0.5, -depth * 0.5 - stepD * (s + 0.5)),
        });
        edgeParts.push({
          geometry: noseGeo,
          matrix: makePartMatrix(0, sh - 0.011, -depth * 0.5 - stepD * (s + 1)),
          keepSource: true,
        });
      }
      noseGeo.dispose();
    }

    g.add(
      new THREE.Mesh(this.track(mergeStaticGeometries(deckParts)), deckMat),
      new THREE.Mesh(this.track(mergeStaticGeometries(edgeParts)), edgeMat)
    );

    return g;
  }

  private buildDjBooth(
    width: number,
    height: number,
    depth: number,
    includeSpeakers: boolean
  ): THREE.Group {
    const boothGroup = new THREE.Group();
    const facadeMat = this.createStageMaterial({
      color: 0x1e232e,
      roughness: 0.46,
      metalness: 0.18,
    });
    const topMat = this.createStageMaterial({
      color: 0x2c3342,
      roughness: 0.32,
      metalness: 0.32,
    });
    const trimMat = this.createStageMaterial({
      color: 0x8a97ad,
      roughness: 0.26,
      metalness: 0.78,
    });
    const accentGlowMat = this.track(
      new THREE.MeshBasicMaterial({ color: 0x5c7394 })
    );

    const bodyH = Math.max(0.4, height - 0.06);
    const facadeParts: StaticGeometryPart[] = [
      {
        geometry: new THREE.BoxGeometry(width, bodyH, depth),
        matrix: makePartMatrix(0, bodyH * 0.5, 0),
      },
      // Controller / mixer deck on top
      {
        geometry: new THREE.BoxGeometry(
          Math.min(1.1, width * 0.42),
          0.055,
          Math.min(0.45, depth * 0.5)
        ),
        matrix: makePartMatrix(0, bodyH + 0.085, 0.02),
      },
    ];

    // Countertop + vertical front slat ribs merged into 1 draw call
    const topParts: StaticGeometryPart[] = [
      {
        geometry: new THREE.BoxGeometry(width + 0.12, 0.06, depth + 0.1),
        matrix: makePartMatrix(0, bodyH + 0.03, 0),
      },
    ];
    const slatCount = Math.max(4, Math.min(10, Math.round(width * 2.5)));
    const slatGeo = new THREE.BoxGeometry(0.04, bodyH * 0.76, 0.025);
    for (let i = 0; i < slatCount; i++) {
      const t = slatCount === 1 ? 0.5 : i / (slatCount - 1);
      const sx = -(width * 0.42) + t * (width * 0.84);
      topParts.push({
        geometry: slatGeo,
        matrix: makePartMatrix(sx, bodyH * 0.48, -depth * 0.5 - 0.01),
        keepSource: true,
      });
    }

    // Brushed aluminum accent bar (+ speaker poles) merged into 1 draw call
    const trimParts: StaticGeometryPart[] = [
      {
        geometry: new THREE.BoxGeometry(width * 0.92, 0.036, 0.03),
        matrix: makePartMatrix(0, bodyH - 0.08, -depth * 0.5 - 0.015),
      },
    ];

    const glowGeo = this.track(
      new THREE.BoxGeometry(width * 0.88, 0.014, 0.015)
    );
    const glow = new THREE.Mesh(glowGeo, accentGlowMat);
    glow.position.set(0, bodyH - 0.01, -depth * 0.5 - 0.01);
    boothGroup.add(glow);

    if (includeSpeakers) {
      const spkOffset = width * 0.5 + 0.72;
      const subGeo = new THREE.BoxGeometry(0.52, 0.62, 0.56);
      const poleGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.75, 8, 1);
      const topCabGeo = new THREE.BoxGeometry(0.38, 0.62, 0.36);
      const grilleGeo = new THREE.BoxGeometry(0.34, 0.54, 0.02);
      const grilleMat = this.createStageMaterial({
        color: 0x323947,
        roughness: 0.42,
        metalness: 0.62,
      });
      const grilleParts: StaticGeometryPart[] = [];

      for (const side of [-1, 1]) {
        const x = side * spkOffset;
        facadeParts.push(
          {
            geometry: subGeo,
            matrix: makePartMatrix(x, 0.31, 0.04),
            keepSource: true,
          },
          {
            geometry: topCabGeo,
            matrix: makePartMatrix(x, 0.62 + 0.75 + 0.31, 0.04),
            keepSource: true,
          }
        );
        trimParts.push({
          geometry: poleGeo,
          matrix: makePartMatrix(x, 0.62 + 0.375, 0.04),
          keepSource: true,
        });
        grilleParts.push({
          geometry: grilleGeo,
          matrix: makePartMatrix(x, 0.62 + 0.75 + 0.31, 0.04 - 0.185),
          keepSource: true,
        });
      }

      boothGroup.add(
        new THREE.Mesh(this.track(mergeStaticGeometries(grilleParts)), grilleMat)
      );
      subGeo.dispose();
      poleGeo.dispose();
      topCabGeo.dispose();
      grilleGeo.dispose();
    }

    boothGroup.add(
      new THREE.Mesh(this.track(mergeStaticGeometries(facadeParts)), facadeMat),
      new THREE.Mesh(this.track(mergeStaticGeometries(topParts)), topMat),
      new THREE.Mesh(this.track(mergeStaticGeometries(trimParts)), trimMat)
    );
    slatGeo.dispose();

    return boothGroup;
  }

  private buildCustomProps(props: StructurePropSpec[]): void {
    const darkMat = this.createStageMaterial({
      color: 0x222732,
      roughness: 0.48,
      metalness: 0.18,
    });
    const linenMat = this.createStageMaterial({
      color: 0x7a8290,
      roughness: 0.90,
      metalness: 0.01,
      envMapIntensity: 0.18,
    });
    this.bindPbrMaterial(linenMat, 'fabric_linen_drape', {
      repeatX: 4.5,
      repeatY: 1.5,
      normalScale: 0.62,
    });
    const linenTopMat = this.createStageMaterial({
      color: 0x8a92a0,
      roughness: 0.84,
      metalness: 0.01,
      envMapIntensity: 0.20,
    });
    this.bindPbrMaterial(linenTopMat, 'fabric_linen_drape', {
      repeatX: 2.2,
      repeatY: 2.2,
      normalScale: 0.48,
    });

    const customTableDrapeParts: StaticGeometryPart[] = [];
    const customTableTopParts: StaticGeometryPart[] = [];
    const customBoxParts: StaticGeometryPart[] = [];
    const customPersonParts: StaticGeometryPart[] = [];

    for (const prop of props) {
      if (prop.kind === 'stage') {
        const obj = this.buildStageDeck(prop.width, prop.height, prop.depth);
        obj.position.set(prop.position[0], prop.position[1], prop.position[2]);
        if (prop.rotationY) obj.rotation.y = prop.rotationY;
        obj.name = prop.name;
        this.contentGroup.add(obj);
        this.shadowCasters.push(obj);
      } else if (prop.kind === 'dj_booth') {
        const obj = this.buildDjBooth(prop.width, prop.height, prop.depth, false);
        obj.position.set(prop.position[0], prop.position[1], prop.position[2]);
        if (prop.rotationY) obj.rotation.y = prop.rotationY;
        obj.name = prop.name;
        this.contentGroup.add(obj);
        this.shadowCasters.push(obj);
      } else if (prop.kind === 'table_round' || prop.kind === 'table_rect') {
        const rotY = prop.rotationY ?? 0;
        const baseMat = makePartMatrix(prop.position[0], prop.position[1], prop.position[2], 0, rotY, 0);
        const topMat = makePartMatrix(
          prop.position[0],
          prop.position[1] + prop.height - 0.021,
          prop.position[2],
          0,
          rotY,
          0
        );
        if (prop.kind === 'table_round') {
          const r = prop.width * 0.5;
          customTableDrapeParts.push({
            geometry: createRoundTableDrapeGeometry(r, prop.height),
            matrix: baseMat,
          });
          customTableTopParts.push({
            geometry: new THREE.CylinderGeometry(r * 0.985, r * 1.005, 0.042, 40, 1),
            matrix: topMat,
          });
        } else {
          customTableDrapeParts.push({
            geometry: createRectTableDrapeGeometry(prop.width, prop.height, prop.depth),
            matrix: baseMat,
          });
          customTableTopParts.push({
            geometry: new THREE.BoxGeometry(prop.width + 0.01, 0.042, prop.depth + 0.01),
            matrix: topMat,
          });
        }
      } else if (prop.kind === 'person') {
        customPersonParts.push({
          geometry: buildStylizedPersonGeometry('standing', prop.height > 0.6 ? prop.height : 1.75),
          matrix: makePartMatrix(
            prop.position[0],
            prop.position[1],
            prop.position[2],
            0,
            prop.rotationY ?? 0,
            0
          ),
        });
      } else {
        customBoxParts.push({
          geometry: new THREE.BoxGeometry(prop.width, prop.height, prop.depth),
          matrix: makePartMatrix(
            prop.position[0],
            prop.position[1] + prop.height * 0.5,
            prop.position[2],
            0,
            prop.rotationY ?? 0,
            0
          ),
        });
      }
    }

    if (customTableDrapeParts.length > 0) {
      const mergedDrape = new THREE.Mesh(
        this.track(mergeStaticGeometries(customTableDrapeParts)),
        linenMat
      );
      mergedDrape.name = 'TableClothDrape';
      mergedDrape.userData.drapedTableCount = customTableDrapeParts.length;
      const mergedTop = new THREE.Mesh(
        this.track(mergeStaticGeometries(customTableTopParts)),
        linenTopMat
      );
      mergedTop.name = 'TableClothTop';
      this.contentGroup.add(mergedDrape, mergedTop);
      this.shadowCasters.push(mergedDrape, mergedTop);
    }

    if (customPersonParts.length > 0) {
      const personMat = this.createStageMaterial({
        color: 0x363e4f,
        roughness: 0.72,
        metalness: 0.08,
      });
      const mergedPeople = new THREE.Mesh(
        this.track(mergeStaticGeometries(customPersonParts)),
        personMat
      );
      mergedPeople.name = 'CustomPeople';
      this.peopleGroup.add(mergedPeople);
      this.shadowCasters.push(mergedPeople);
    }

    if (customBoxParts.length > 0) {
      const mergedBoxes = new THREE.Mesh(
        this.track(mergeStaticGeometries(customBoxParts)),
        darkMat
      );
      mergedBoxes.name = 'CustomProps';
      this.contentGroup.add(mergedBoxes);
      this.shadowCasters.push(mergedBoxes);
    }
  }

  private buildDefaultPeople(spec: VenueSceneSpec): void {
    const hasCustomPeople = (spec.props ?? []).some((p) => p.kind === 'person');
    if (hasCustomPeople) return;
    const room = spec.room;
    if (room.width < 5 || room.length < 6) return;

    const figureMat = this.createStageMaterial({
      color: 0x353d4e,
      roughness: 0.68,
      metalness: 0.08,
    });
    const djGeo = this.track(buildStylizedPersonGeometry('dj', 1.78));
    const perfGeo = this.track(buildStylizedPersonGeometry('performer', 1.74));

    // Locate DJ booth height & Z from custom props or default banquet stage
    const customBooth = (spec.props ?? []).find((p) => p.kind === 'dj_booth');
    const stageH = room.stageHeight ?? 0.36;
    const stageD = room.stageLength ?? Math.min(3.4, Math.max(2.0, room.length * 0.14));
    const stageZ =
      room.stageOffsetZ ?? room.length * 0.5 - stageD * 0.5 - 0.18;

    const djX = customBooth ? customBooth.position[0] : 0;
    const djY = customBooth
      ? customBooth.position[1]
      : room.length >= 10 && room.width >= 6
        ? stageH
        : 0;
    const djZ = customBooth
      ? customBooth.position[2] + Math.max(0.55, customBooth.depth * 0.55)
      : stageZ + 0.52;

    const manPlacements: Array<{ x: number; y: number; z: number; rotY: number }> = [];
    const womanPlacements: Array<{ x: number; y: number; z: number; rotY: number }> = [];

    if (djZ < room.length * 0.5 - 0.35) {
      manPlacements.push({ x: djX, y: djY, z: djZ, rotY: Math.PI }); // Faces -Z toward dance floor
    }

    // Tasteful dance floor & stage-edge scale figures for realistic human shadows & beam occlusion
    const dfOffX = room.danceFloorOffsetX ?? 0;
    const dfOffZ = room.danceFloorOffsetZ ?? 0;
    const placements: Array<{
      model: 'man' | 'woman';
      x: number;
      y: number;
      z: number;
      rotY: number;
    }> = [
      {
        model: 'woman',
        x: dfOffX - 1.35,
        y: 0,
        z: dfOffZ + 1.45,
        rotY: -0.35,
      },
      {
        model: 'man',
        x: dfOffX + 1.55,
        y: 0,
        z: dfOffZ + 0.75,
        rotY: 0.45,
      },
      {
        model: 'woman',
        x: dfOffX - 0.25,
        y: 0,
        z: dfOffZ - 1.15,
        rotY: 0.15,
      },
    ];

    for (const p of placements) {
      if (
        Math.abs(p.x) > room.width * 0.5 - 0.8 ||
        Math.abs(p.z) > room.length * 0.5 - 0.8
      ) {
        continue;
      }
      if (p.model === 'man') manPlacements.push(p);
      else womanPlacements.push(p);
    }

    const dummy = new THREE.Object3D();
    const buildInstancedGroup = (
      name: string,
      geo: THREE.BufferGeometry,
      items: Array<{ x: number; y: number; z: number; rotY: number }>
    ): THREE.InstancedMesh | null => {
      if (items.length === 0) return null;
      const inst = new THREE.InstancedMesh(geo, figureMat, items.length);
      inst.name = name;
      for (let i = 0; i < items.length; i++) {
        dummy.position.set(items[i].x, items[i].y, items[i].z);
        dummy.rotation.set(0, items[i].rotY, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
      inst.computeBoundingSphere();
      inst.computeBoundingBox();
      this.peopleGroup.add(inst);
      this.shadowCasters.push(inst);
      return inst;
    };

    const manInst = buildInstancedGroup('PeopleMen', djGeo, manPlacements);
    const womanInst = buildInstancedGroup('PeopleWomen', perfGeo, womanPlacements);

    // Lazily upgrade procedural placeholders to CC0 real-proportion architectural human GLBs
    // (person_standing_man.glb & person_standing_woman.glb, 1 instanced draw call each)
    if (manInst) {
      this.pbrAssets.loadPersonGeometry('person_standing_man', (geo) => {
        if (manInst.parent === this.peopleGroup) {
          manInst.geometry = geo;
          manInst.computeBoundingSphere();
          manInst.computeBoundingBox();
          this.sceneVersion++;
        }
      });
    }
    if (womanInst) {
      this.pbrAssets.loadPersonGeometry('person_standing_woman', (geo) => {
        if (womanInst.parent === this.peopleGroup) {
          womanInst.geometry = geo;
          womanInst.computeBoundingSphere();
          womanInst.computeBoundingBox();
          this.sceneVersion++;
        }
      });
    }
  }

  private buildDefaultBanquetProps(room: RoomSpec): void {
    const frontZ = room.length * 0.5;
    const hasExplicitRoomStage = Boolean(room.stageWidth && room.stageLength);

    // Modular stage deck at DJ/front end (+Z) unless room already specifies its own stage
    const stageH = 0.36;
    const stageD = Math.min(3.4, Math.max(2.0, room.length * 0.14));
    const stageW = Math.min(9.6, Math.max(4.4, room.width * 0.48));
    const stageZ = frontZ - stageD * 0.5 - 0.18;

    let boothBaseY = 0;
    if (!hasExplicitRoomStage && room.length >= 10 && room.width >= 6) {
      const stageGroup = this.buildStageDeck(stageW, stageH, stageD);
      stageGroup.position.set(0, 0, stageZ);
      stageGroup.name = 'DefaultStage';
      this.contentGroup.add(stageGroup);
      this.shadowCasters.push(stageGroup);
      boothBaseY = stageH;
    }

    const boothGroup = this.buildDjBooth(2.9, 1.12, 0.92, true);
    boothGroup.name = 'DjBooth';
    boothGroup.position.set(0, boothBaseY, stageZ - 0.12);
    this.contentGroup.add(boothGroup);
    this.shadowCasters.push(boothGroup);

    // Draped banquet tables using the existing CC0 woven linen PBR set
    const linenMat = this.createStageMaterial({
      color: 0x7a8290,
      roughness: 0.90,
      metalness: 0.01,
      envMapIntensity: 0.18,
    });
    this.bindPbrMaterial(linenMat, 'fabric_linen_drape', {
      repeatX: 4.5,
      repeatY: 1.5,
      normalScale: 0.62,
    });
    const linenTopMat = this.createStageMaterial({
      color: 0x8a92a0,
      roughness: 0.84,
      metalness: 0.01,
      envMapIntensity: 0.20,
    });
    this.bindPbrMaterial(linenTopMat, 'fabric_linen_drape', {
      repeatX: 2.2,
      repeatY: 2.2,
      normalScale: 0.48,
    });
    const sideX = Math.max(
      room.danceFloorWidth * 0.5 + 1.8,
      room.width * 0.36
    );
    const tablePositions: Array<[number, number]> = [
      [-sideX, -4.5],
      [-sideX, 1.5],
      [sideX, -4.5],
      [sideX, 1.5],
    ];
    const tableDrapeParts: StaticGeometryPart[] = [];
    const tableTopParts: StaticGeometryPart[] = [];
    const roundR = 1.68 * 0.5;
    const roundH = 0.76;
    const roundDrapeGeo = createRoundTableDrapeGeometry(roundR, roundH);
    const roundTopGeo = new THREE.CylinderGeometry(
      roundR * 0.985,
      roundR * 1.005,
      0.042,
      40,
      1
    );
    for (const [tx, tz] of tablePositions) {
      if (
        Math.abs(tx) > room.width * 0.5 - 1.2 ||
        Math.abs(tz) > room.length * 0.5 - 2.2
      ) {
        continue;
      }
      tableDrapeParts.push({
        geometry: roundDrapeGeo,
        matrix: makePartMatrix(tx, 0, tz),
        keepSource: true,
      });
      tableTopParts.push({
        geometry: roundTopGeo,
        matrix: makePartMatrix(tx, roundH - 0.021, tz),
        keepSource: true,
      });
    }

    if (room.length >= 16) {
      const shW = 2.0;
      const shH = 0.78;
      const shD = 0.82;
      const shZ = -Math.min(7.8, room.length * 0.35);
      tableDrapeParts.push({
        geometry: createRectTableDrapeGeometry(shW, shH, shD),
        matrix: makePartMatrix(0, 0, shZ),
      });
      tableTopParts.push({
        geometry: new THREE.BoxGeometry(shW + 0.01, 0.042, shD + 0.01),
        matrix: makePartMatrix(0, shH - 0.021, shZ),
      });
    }

    if (tableDrapeParts.length > 0) {
      const mergedDrape = new THREE.Mesh(
        this.track(mergeStaticGeometries(tableDrapeParts)),
        linenMat
      );
      mergedDrape.name = 'TableClothDrape';
      mergedDrape.userData.drapedTableCount = tableDrapeParts.length;
      const mergedTop = new THREE.Mesh(
        this.track(mergeStaticGeometries(tableTopParts)),
        linenTopMat
      );
      mergedTop.name = 'TableClothTop';
      this.contentGroup.add(mergedDrape, mergedTop);
      this.shadowCasters.push(mergedDrape, mergedTop);
    }
    roundDrapeGeo.dispose();
    roundTopGeo.dispose();
  }

  private buildSetupGuides(
    room: RoomSpec,
    _trusses: TrussSpec[],
    focusPoints: FocusPointSpec[]
  ): void {
    // Crisp 1 ft / 5 ft Setup coordinate grid overlay
    const gridSpan = Math.ceil(Math.max(room.width, room.length));
    const grid = new THREE.GridHelper(gridSpan, gridSpan, 0x84cc16, 0x30405a);
    grid.position.y = 0.016;
    this.setupGuidesGroup.add(grid);

    // Origin + Front (+Z) arrow on dance floor centre
    const arrowMat = this.track(
      new THREE.MeshBasicMaterial({ color: 0xa3e635, side: THREE.DoubleSide })
    );
    const shaftGeo = this.track(new THREE.PlaneGeometry(0.14, 1.6));
    const shaft = new THREE.Mesh(shaftGeo, arrowMat);
    shaft.rotation.x = -Math.PI * 0.5;
    shaft.position.set(0, 0.022, 0.8);
    const headGeo = this.track(new THREE.ConeGeometry(0.28, 0.55, 3));
    headGeo.rotateX(Math.PI * 0.5);
    const head = new THREE.Mesh(headGeo, arrowMat);
    head.position.set(0, 0.026, 1.85);
    this.setupGuidesGroup.add(shaft, head);

    // Named focus point crosshairs
    if (focusPoints.length > 0) {
      const fpGeo = this.track(new THREE.RingGeometry(0.18, 0.24, 18));
      const fpMat = this.track(
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
      );
      for (const fp of focusPoints) {
        const ring = new THREE.Mesh(fpGeo, fpMat);
        ring.rotation.x = -Math.PI * 0.5;
        ring.position.set(fp.position[0], fp.position[1] + 0.022, fp.position[2]);
        this.setupGuidesGroup.add(ring);
      }
    }
  }
}
