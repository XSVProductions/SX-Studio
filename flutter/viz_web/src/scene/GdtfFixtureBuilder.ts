import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type {
  FixtureKey,
  ProtocolGdtfAxis,
  ProtocolGdtfGeometryNode,
  Vec3,
} from '../protocol';

const SAFE_GDTF_MESH_FILE_RE = /^[A-Za-z0-9._-]{1,128}\.(glb|gltf)$/i;

/**
 * Strictly validates a GDTF geometry node modelRef into a same-origin URL.
 * Accepts `upload/<id>.glb`, `upload/<id>.gltf`, or direct `/viz/models/<id>.<glb|gltf>`.
 * Rejects path traversal, backslashes, protocol-relative URLs, and external hosts.
 */
export function resolveGdtfModelRef(rawRef?: string | null): string | null {
  if (!rawRef || typeof rawRef !== 'string') return null;
  const trimmed = rawRef.trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) {
    return null;
  }
  if (trimmed.startsWith('//') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return null;
  }
  if (trimmed.startsWith('upload/')) {
    const fname = trimmed.slice('upload/'.length);
    if (!SAFE_GDTF_MESH_FILE_RE.test(fname)) return null;
    return `/viz/models/${fname}`;
  }
  if (trimmed.startsWith('/viz/models/')) {
    const fname = trimmed.slice('/viz/models/'.length);
    if (!SAFE_GDTF_MESH_FILE_RE.test(fname)) return null;
    return trimmed;
  }
  return null;
}

function isValidSize(size?: Vec3 | null): size is Vec3 {
  return (
    Array.isArray(size) &&
    size.length === 3 &&
    Number.isFinite(size[0]) &&
    Number.isFinite(size[1]) &&
    Number.isFinite(size[2]) &&
    size[0] > 0.002 &&
    size[1] > 0.002 &&
    size[2] > 0.002
  );
}

function isDrawablePrimitive(primitive?: string | null): boolean {
  if (!primitive || typeof primitive !== 'string') return false;
  const p = primitive.trim().toLowerCase();
  return p.length > 0 && p !== 'undefined' && p !== 'none';
}

/**
 * Checks whether a GDTF geometry tree contains at least one usable visual node
 * (a valid glTF/GLB modelRef OR a drawable GDTF primitive with dimensions).
 * When false, FixtureRig retains its built-in articulated procedural fixture.
 */
export function hasUsableGdtfGeometry(
  root?: ProtocolGdtfGeometryNode | null
): boolean {
  if (!root || typeof root !== 'object') return false;
  const stack: ProtocolGdtfGeometryNode[] = [root];
  let visited = 0;
  while (stack.length > 0 && visited < 256) {
    const node = stack.pop()!;
    visited++;
    if (resolveGdtfModelRef(node.modelRef) !== null) {
      return true;
    }
    if (isDrawablePrimitive(node.primitive) && isValidSize(node.size)) {
      return true;
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        if (child && typeof child === 'object') stack.push(child);
      }
    }
  }
  return false;
}

const TMP_AXIS_DIR = new THREE.Vector3();

/**
 * Computes the local axis rotation quaternion for a GDTF Pan or Tilt node.
 * Applies `angleRad - restRad` around the normalized node-local `axis.direction`.
 * Tilt sign matches SX canonical HUNG convention (positive tilt swings downward
 * -Y beam toward local +Z front around +X).
 */
export function computeAxisRotationQuaternion(
  axis: ProtocolGdtfAxis,
  angleRad: number,
  out: THREE.Quaternion
): THREE.Quaternion {
  const d = axis.direction;
  if (
    Array.isArray(d) &&
    d.length === 3 &&
    Number.isFinite(d[0]) &&
    Number.isFinite(d[1]) &&
    Number.isFinite(d[2]) &&
    d[0] * d[0] + d[1] * d[1] + d[2] * d[2] > 1e-8
  ) {
    TMP_AXIS_DIR.set(d[0], d[1], d[2]).normalize();
  } else if (axis.channel === 'tilt') {
    TMP_AXIS_DIR.set(1, 0, 0);
  } else {
    TMP_AXIS_DIR.set(0, 1, 0);
  }

  const restRad =
    typeof axis.restDeg === 'number' && Number.isFinite(axis.restDeg)
      ? (axis.restDeg * Math.PI) / 180
      : 0;
  const rawDelta = angleRad - restRad;
  const signedDelta = axis.channel === 'tilt' ? -rawDelta : rawDelta;
  return out.setFromAxisAngle(TMP_AXIS_DIR, signedDelta);
}

/**
 * Computes the local orientation quaternion that aligns beamAnchor's local +Z
 * with a GDTF Beam node's local `beamDirection`.
 */
export function computeBeamDirectionQuaternion(
  beamDirection: Vec3,
  out: THREE.Quaternion
): THREE.Quaternion {
  const dir = new THREE.Vector3(
    Number.isFinite(beamDirection[0]) ? beamDirection[0] : 0,
    Number.isFinite(beamDirection[1]) ? beamDirection[1] : -1,
    Number.isFinite(beamDirection[2]) ? beamDirection[2] : 0
  );
  if (dir.lengthSq() < 1e-8) {
    dir.set(0, -1, 0);
  } else {
    dir.normalize();
  }
  const zPos = new THREE.Vector3(0, 0, 1);
  if (dir.dot(zPos) < -0.9999) {
    return out.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI);
  }
  return out.setFromUnitVectors(zPos, dir);
}

export interface GdtfAxisBinding {
  readonly pivot: THREE.Group;
  readonly axis: ProtocolGdtfAxis;
  readonly channel: 'pan' | 'tilt';
}

export interface GdtfBuiltFixture {
  readonly treeRoot: THREE.Group;
  readonly axes: GdtfAxisBinding[];
  readonly beamAnchor: THREE.Object3D;
  readonly lensMesh: THREE.Mesh;
  readonly lensRadiusM: number;
  readonly hasBeamNode: boolean;
  readonly bounds: THREE.Box3;
}

export interface GdtfBuildMaterials {
  readonly chassisMat: THREE.MeshStandardMaterial;
  readonly accentMat: THREE.MeshStandardMaterial;
  readonly lensMat: THREE.MeshBasicMaterial;
}

export interface GdtfLoaderHooks {
  onMeshLoaded: () => void;
  onAllMeshesFailed: () => void;
}

/**
 * Shared GLTF template cache + articulated GDTF fixture tree builder.
 * Preserves authored mesh origins at each node pivot and computes vertex
 * normals for meshes that omit them.
 */
export class GdtfFixtureAssetCache {
  private readonly loader = new GLTFLoader();
  private readonly templates = new Map<string, Promise<THREE.Group | null>>();
  public pendingLoads = 0;
  public loadedMeshCount = 0;

  public loadTemplate(url: string): Promise<THREE.Group | null> {
    const cached = this.templates.get(url);
    if (cached) return cached;

    const p = new Promise<THREE.Group | null>((resolve) => {
      if (typeof fetch === 'undefined') {
        resolve(null);
        return;
      }
      this.loader.load(
        url,
        (gltf) => {
          const root = gltf.scene || new THREE.Group();
          root.traverse((child) => {
            if (child instanceof THREE.Mesh && child.geometry) {
              if (!child.geometry.getAttribute('normal')) {
                child.geometry.computeVertexNormals();
              }
            }
          });
          resolve(root);
        },
        undefined,
        () => resolve(null)
      );
    });

    this.templates.set(url, p);
    return p;
  }

  public buildArticulatedTree(
    rootNode: ProtocolGdtfGeometryNode,
    pickKey: FixtureKey,
    materials: GdtfBuildMaterials,
    trackGeo: <T extends THREE.BufferGeometry>(geo: T) => T,
    hooks: GdtfLoaderHooks
  ): GdtfBuiltFixture {
    const treeRoot = new THREE.Group();
    treeRoot.name = 'GdtfArticulatedRoot';

    const axes: GdtfAxisBinding[] = [];
    const beamAnchor = new THREE.Object3D();
    beamAnchor.name = 'GdtfBeamAnchor';
    let primaryBeamFound = false;
    let primaryLensMesh: THREE.Mesh | null = null;
    let primaryLensRadius = 0.068;

    let meshRequested = 0;
    let meshSucceeded = 0;
    let meshSettled = 0;
    let primitiveCount = 0;

    const buildPrimitiveForNode = (
      node: ProtocolGdtfGeometryNode
    ): THREE.Object3D | null => {
      const sz: Vec3 = isValidSize(node.size)
        ? node.size
        : [0.22, 0.22, 0.22];
      const prim = (node.primitive ?? '').trim().toLowerCase();
      const [sx, sy, szz] = sz;

      if (prim === 'yoke') {
        const g = new THREE.Group();
        const armThick = Math.max(0.025, Math.min(0.055, sx * 0.14));
        const armDepth = Math.max(0.04, Math.min(0.11, szz * 0.45));
        const spread = Math.max(0.06, sx * 0.5 - armThick * 0.5);
        const cross = new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(sx, Math.max(0.03, sy * 0.14), armDepth)),
          materials.chassisMat
        );
        cross.position.y = sy * 0.43;
        g.add(cross);
        for (const side of [-1, 1]) {
          const arm = new THREE.Mesh(
            trackGeo(new THREE.BoxGeometry(armThick, sy * 0.88, armDepth)),
            materials.chassisMat
          );
          arm.position.set(side * spread, 0, 0);
          g.add(arm);
          const hub = new THREE.Mesh(
            trackGeo(
              new THREE.CylinderGeometry(
                armDepth * 0.42,
                armDepth * 0.42,
                armThick + 0.014,
                12
              )
            ),
            materials.accentMat
          );
          hub.rotation.z = Math.PI * 0.5;
          hub.position.set(side * spread, -sy * 0.42, 0);
          g.add(hub);
        }
        return g;
      }

      if (prim === 'head' || prim === 'conventional' || prim === 'cylinder') {
        const r = Math.max(0.02, Math.min(sx, szz) * 0.5);
        const geo = trackGeo(new THREE.CylinderGeometry(r * 0.88, r, sy, 16));
        return new THREE.Mesh(geo, materials.chassisMat);
      }

      if (prim === 'sphere') {
        const r = Math.max(0.02, (sx + sy + szz) / 6);
        return new THREE.Mesh(
          trackGeo(new THREE.SphereGeometry(r, 16, 12)),
          materials.chassisMat
        );
      }

      if (prim === 'pigtail') {
        const r = Math.max(0.012, Math.min(sx, szz) * 0.3);
        return new THREE.Mesh(
          trackGeo(new THREE.CylinderGeometry(r, r, sy, 8)),
          materials.accentMat
        );
      }

      if (
        prim === 'base' ||
        prim === 'base1_1' ||
        prim === 'cube' ||
        prim === 'scanner' ||
        prim.length > 0
      ) {
        return new THREE.Mesh(
          trackGeo(new THREE.BoxGeometry(sx, sy, szz)),
          materials.chassisMat
        );
      }

      return null;
    };

    const visit = (
      node: ProtocolGdtfGeometryNode,
      parent: THREE.Object3D,
      depth: number
    ) => {
      if (depth > 24) return;

      const nodeGroup = new THREE.Group();
      nodeGroup.name = node.name || `GdtfNode_${depth}`;
      const pos = Array.isArray(node.position) ? node.position : [0, 0, 0];
      const rot = Array.isArray(node.rotation) ? node.rotation : [0, 0, 0, 1];
      const scl = Array.isArray(node.scale) ? node.scale : [1, 1, 1];
      nodeGroup.position.set(
        Number.isFinite(pos[0]) ? pos[0] : 0,
        Number.isFinite(pos[1]) ? pos[1] : 0,
        Number.isFinite(pos[2]) ? pos[2] : 0
      );
      nodeGroup.quaternion
        .set(
          Number.isFinite(rot[0]) ? rot[0] : 0,
          Number.isFinite(rot[1]) ? rot[1] : 0,
          Number.isFinite(rot[2]) ? rot[2] : 0,
          Number.isFinite(rot[3]) ? rot[3] : 1
        )
        .normalize();
      nodeGroup.scale.set(
        Number.isFinite(scl[0]) && Math.abs(scl[0]) > 1e-4 ? scl[0] : 1,
        Number.isFinite(scl[1]) && Math.abs(scl[1]) > 1e-4 ? scl[1] : 1,
        Number.isFinite(scl[2]) && Math.abs(scl[2]) > 1e-4 ? scl[2] : 1
      );
      parent.add(nodeGroup);

      // Authored transform applies first; local axis rotation applies in child pivot
      let contentParent: THREE.Object3D = nodeGroup;
      if (
        node.axis &&
        (node.axis.channel === 'pan' || node.axis.channel === 'tilt')
      ) {
        const axisPivot = new THREE.Group();
        axisPivot.name = `${nodeGroup.name}_${node.axis.channel}_pivot`;
        nodeGroup.add(axisPivot);
        axes.push({
          pivot: axisPivot,
          axis: node.axis,
          channel: node.axis.channel,
        });
        contentParent = axisPivot;
      }

      // Beam node handling (origin = node origin, direction = node-local beamDirection)
      if (Array.isArray(node.beamDirection) && node.beamDirection.length === 3) {
        const beamQuat = computeBeamDirectionQuaternion(
          node.beamDirection,
          new THREE.Quaternion()
        );
        const radius = isValidSize(node.size)
          ? THREE.MathUtils.clamp(Math.min(node.size[0], node.size[2]) * 0.45, 0.024, 0.16)
          : 0.068;

        const lensGeo = trackGeo(new THREE.CircleGeometry(radius, 18));
        const lens = new THREE.Mesh(lensGeo, materials.lensMat);
        lens.name = `GdtfLens_${nodeGroup.name}`;
        lens.quaternion.copy(beamQuat);
        // Offset 2mm along beamDirection to avoid z-fighting against head front bezel
        const nudge = new THREE.Vector3(0, 0, 0.002).applyQuaternion(beamQuat);
        lens.position.copy(nudge);
        lens.userData.fixtureKey = pickKey;
        contentParent.add(lens);

        if (!primaryBeamFound) {
          primaryBeamFound = true;
          primaryLensMesh = lens;
          primaryLensRadius = radius;
          beamAnchor.position.set(0, 0, 0);
          beamAnchor.quaternion.copy(beamQuat);
          contentParent.add(beamAnchor);
        }
      }

      // Visual geometry: external glTF/GLB mesh OR GDTF primitive fallback
      const meshUrl = resolveGdtfModelRef(node.modelRef);
      if (meshUrl) {
        const placeholder = isDrawablePrimitive(node.primitive)
          ? buildPrimitiveForNode(node)
          : null;
        if (placeholder) {
          placeholder.traverse((o) => {
            o.userData.fixtureKey = pickKey;
          });
          contentParent.add(placeholder);
        }

        meshRequested++;
        this.pendingLoads++;
        void this.loadTemplate(meshUrl).then((template) => {
          this.pendingLoads = Math.max(0, this.pendingLoads - 1);
          meshSettled++;
          if (template) {
            meshSucceeded++;
            this.loadedMeshCount++;
            if (placeholder) {
              contentParent.remove(placeholder);
            }
            const clone = template.clone(true);
            clone.traverse((child) => {
              child.userData.fixtureKey = pickKey;
              if (child instanceof THREE.Mesh) {
                const mat = child.material;
                if (!mat) {
                  child.material = materials.chassisMat;
                } else if (mat instanceof THREE.MeshStandardMaterial) {
                  // Ensure dark GDTF chassis materials read well under room lighting
                  const cloned = mat.clone();
                  cloned.roughness = THREE.MathUtils.clamp(cloned.roughness, 0.18, 0.88);
                  child.material = cloned;
                }
              }
            });
            contentParent.add(clone);
            hooks.onMeshLoaded();
          } else if (
            meshSettled === meshRequested &&
            meshSucceeded === 0 &&
            primitiveCount === 0 &&
            !placeholder
          ) {
            hooks.onAllMeshesFailed();
          }
        });
      } else if (
        !node.beamDirection &&
        isDrawablePrimitive(node.primitive) &&
        isValidSize(node.size)
      ) {
        const primObj = buildPrimitiveForNode(node);
        if (primObj) {
          primitiveCount++;
          primObj.traverse((o) => {
            o.userData.fixtureKey = pickKey;
          });
          contentParent.add(primObj);
        }
      }

      if (Array.isArray(node.children)) {
        for (const child of node.children) {
          if (child && typeof child === 'object') {
            visit(child, contentParent, depth + 1);
          }
        }
      }
    };

    visit(rootNode, treeRoot, 0);

    // Fallback beamAnchor + lens if a GDTF geometry tree omitted an explicit Beam node
    if (!primaryBeamFound) {
      beamAnchor.position.set(0, -0.35, 0);
      beamAnchor.rotation.set(Math.PI * 0.5, 0, 0);
      const lastAxis = axes.find((a) => a.channel === 'tilt')?.pivot ?? treeRoot;
      lastAxis.add(beamAnchor);
      const fallbackLens = new THREE.Mesh(
        trackGeo(new THREE.CircleGeometry(primaryLensRadius, 16)),
        materials.lensMat
      );
      fallbackLens.position.copy(beamAnchor.position);
      fallbackLens.rotation.x = Math.PI * 0.5;
      lastAxis.add(fallbackLens);
      primaryLensMesh = fallbackLens;
    }

    treeRoot.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(treeRoot);
    if (bounds.isEmpty()) {
      bounds.set(
        new THREE.Vector3(-0.2, -0.46, -0.18),
        new THREE.Vector3(0.2, 0.04, 0.18)
      );
    }

    return {
      treeRoot,
      axes,
      beamAnchor,
      lensMesh: primaryLensMesh!,
      lensRadiusM: primaryLensRadius,
      hasBeamNode: primaryBeamFound,
      bounds,
    };
  }
}
