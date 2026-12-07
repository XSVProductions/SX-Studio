import * as THREE from 'three';

export interface StaticGeometryPart {
  geometry: THREE.BufferGeometry;
  matrix?: THREE.Matrix4;
  /** If true, the caller owns the geometry and it will NOT be disposed. */
  keepSource?: boolean;
}

/**
 * Merges an array of static BufferGeometries (preserving position, normal, and uv)
 * into a single non-indexed BufferGeometry so static architecture and truss parts
 * render in one draw call with identical PBR shading and UV mapping.
 */
export function mergeStaticGeometries(
  parts: StaticGeometryPart[]
): THREE.BufferGeometry {
  const prepared: THREE.BufferGeometry[] = [];
  let totalVerts = 0;
  let anyHasUv = false;

  for (const part of parts) {
    const src = part.geometry;
    const owned = part.keepSource ? src.clone() : src;
    const g = owned.index ? owned.toNonIndexed() : owned;
    if (g !== owned) {
      owned.dispose();
    }
    if (part.matrix) {
      g.applyMatrix4(part.matrix);
    }
    if (!g.getAttribute('normal')) {
      g.computeVertexNormals();
    }
    const pos = g.getAttribute('position');
    if (pos && pos.count > 0) {
      if (g.getAttribute('uv')) {
        anyHasUv = true;
      }
      prepared.push(g);
      totalVerts += pos.count;
    } else {
      g.dispose();
    }
  }

  const outPos = new Float32Array(totalVerts * 3);
  const outNorm = new Float32Array(totalVerts * 3);
  const outUv = anyHasUv ? new Float32Array(totalVerts * 2) : null;
  let offset = 0;

  for (const g of prepared) {
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    const uv = g.getAttribute('uv');
    const count = pos.count;

    for (let i = 0; i < count; i++) {
      const dst3 = (offset + i) * 3;
      outPos[dst3] = pos.getX(i);
      outPos[dst3 + 1] = pos.getY(i);
      outPos[dst3 + 2] = pos.getZ(i);
      outNorm[dst3] = norm.getX(i);
      outNorm[dst3 + 1] = norm.getY(i);
      outNorm[dst3 + 2] = norm.getZ(i);
      if (outUv) {
        const dst2 = (offset + i) * 2;
        if (uv) {
          outUv[dst2] = uv.getX(i);
          outUv[dst2 + 1] = uv.getY(i);
        } else {
          outUv[dst2] = 0;
          outUv[dst2 + 1] = 0;
        }
      }
    }

    offset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(outNorm, 3));
  if (outUv) {
    merged.setAttribute('uv', new THREE.BufferAttribute(outUv, 2));
  }
  merged.computeBoundingSphere();
  merged.computeBoundingBox();
  return merged;
}

/**
 * Merges static BufferGeometries into a position-only non-indexed BufferGeometry
 * for depth-only shadow atlas passes (1 draw call per shadow tile instead of one
 * per material/structure, with identical depth triangles and 1/3 the vertex memory).
 */
export function mergeDepthGeometries(
  parts: StaticGeometryPart[]
): THREE.BufferGeometry {
  let totalVerts = 0;
  const prepared: THREE.BufferGeometry[] = [];

  for (const part of parts) {
    const src = part.geometry;
    const owned = part.keepSource ? src.clone() : src;
    const g = owned.index ? owned.toNonIndexed() : owned;
    if (g !== owned) {
      owned.dispose();
    }
    if (part.matrix) {
      g.applyMatrix4(part.matrix);
    }
    const pos = g.getAttribute('position');
    if (pos && pos.count > 0) {
      prepared.push(g);
      totalVerts += pos.count;
    } else {
      g.dispose();
    }
  }

  const outPos = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of prepared) {
    const pos = g.getAttribute('position');
    const count = pos.count;
    for (let i = 0; i < count; i++) {
      const dst3 = (offset + i) * 3;
      outPos[dst3] = pos.getX(i);
      outPos[dst3 + 1] = pos.getY(i);
      outPos[dst3 + 2] = pos.getZ(i);
    }
    offset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  merged.computeBoundingSphere();
  merged.computeBoundingBox();
  return merged;
}

/**
 * Helper to create a translation/rotation matrix for static part placement.
 */
export function makePartMatrix(
  tx: number,
  ty: number,
  tz: number,
  rx = 0,
  ry = 0,
  rz = 0
): THREE.Matrix4 {
  const m = new THREE.Matrix4();
  if (rx !== 0 || ry !== 0 || rz !== 0) {
    m.makeRotationFromEuler(new THREE.Euler(rx, ry, rz, 'XYZ'));
  }
  m.setPosition(tx, ty, tz);
  return m;
}
