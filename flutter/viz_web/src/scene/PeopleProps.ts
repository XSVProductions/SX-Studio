import * as THREE from 'three';

function mergeGeometries(parts: THREE.BufferGeometry[]): THREE.BufferGeometry {
  const nonIndexed: THREE.BufferGeometry[] = [];
  let totalVerts = 0;

  for (const raw of parts) {
    const g = raw.index ? raw.toNonIndexed() : raw;
    if (!g.getAttribute('normal')) {
      g.computeVertexNormals();
    }
    const pos = g.getAttribute('position');
    if (pos && pos.count > 0) {
      nonIndexed.push(g);
      totalVerts += pos.count;
    }
    if (g !== raw) {
      raw.dispose();
    }
  }

  const outPos = new Float32Array(totalVerts * 3);
  const outNorm = new Float32Array(totalVerts * 3);
  let offset = 0;

  for (const g of nonIndexed) {
    const pos = g.getAttribute('position');
    const norm = g.getAttribute('normal');
    const count = pos.count;
    for (let i = 0; i < count; i++) {
      const dst = (offset + i) * 3;
      outPos[dst + 0] = pos.getX(i);
      outPos[dst + 1] = pos.getY(i);
      outPos[dst + 2] = pos.getZ(i);
      outNorm[dst + 0] = norm.getX(i);
      outNorm[dst + 1] = norm.getY(i);
      outNorm[dst + 2] = norm.getZ(i);
    }
    offset += count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(outPos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(outNorm, 3));
  merged.computeBoundingSphere();
  return merged;
}

function placed(
  geo: THREE.BufferGeometry,
  tx = 0,
  ty = 0,
  tz = 0,
  rx = 0,
  ry = 0,
  rz = 0
): THREE.BufferGeometry {
  if (rx !== 0) geo.rotateX(rx);
  if (ry !== 0) geo.rotateY(ry);
  if (rz !== 0) geo.rotateZ(rz);
  if (tx !== 0 || ty !== 0 || tz !== 0) geo.translate(tx, ty, tz);
  return geo;
}

export type PersonPose = 'standing' | 'dj' | 'performer';

/**
 * Builds a single-draw-call stylized architectural human figure (~1.75 m tall)
 * in the style of Capture / Depence / MA3D venue figures.
 * Bottom of feet sits at local y = 0; faces local +Z.
 */
export function buildStylizedPersonGeometry(
  pose: PersonPose = 'standing',
  heightM = 1.75
): THREE.BufferGeometry {
  const s = heightM / 1.75;
  const parts: THREE.BufferGeometry[] = [];

  // Shoes & feet
  for (const side of [-1, 1]) {
    const x = side * 0.11 * s;
    const zOff = pose === 'performer' && side === 1 ? 0.08 * s : 0;
    parts.push(
      placed(
        new THREE.BoxGeometry(0.1 * s, 0.075 * s, 0.24 * s),
        x,
        0.0375 * s,
        0.04 * s + zOff
      )
    );
    // Lower leg (shin)
    parts.push(
      placed(
        new THREE.CylinderGeometry(0.056 * s, 0.045 * s, 0.44 * s, 10),
        x,
        0.29 * s,
        zOff * 0.7
      )
    );
    // Upper leg (thigh)
    parts.push(
      placed(
        new THREE.CylinderGeometry(0.072 * s, 0.058 * s, 0.43 * s, 10),
        x * 0.96,
        0.71 * s,
        zOff * 0.3
      )
    );
  }

  // Pelvis / hips
  parts.push(
    placed(
      new THREE.CylinderGeometry(0.145 * s, 0.155 * s, 0.18 * s, 12),
      0,
      0.95 * s,
      0
    )
  );

  // Torso / chest (tapered athletic silhouette)
  parts.push(
    placed(
      new THREE.CylinderGeometry(0.185 * s, 0.135 * s, 0.46 * s, 12),
      0,
      1.25 * s,
      0
    )
  );

  // Rounded shoulder cap bar + sculpted deltoid joints
  parts.push(
    placed(
      new THREE.CylinderGeometry(0.072 * s, 0.072 * s, 0.39 * s, 10),
      0,
      1.42 * s,
      0,
      0,
      0,
      Math.PI * 0.5
    )
  );
  for (const side of [-1, 1]) {
    parts.push(
      placed(
        new THREE.SphereGeometry(0.068 * s, 10, 8),
        side * 0.2 * s,
        1.41 * s,
        0
      )
    );
  }

  // Neck & head
  parts.push(
    placed(
      new THREE.CylinderGeometry(0.052 * s, 0.058 * s, 0.09 * s, 10),
      0,
      1.51 * s,
      0
    )
  );
  const head = new THREE.SphereGeometry(0.108 * s, 12, 10);
  head.scale(0.92, 1.08, 0.98);
  parts.push(placed(head, 0, 1.64 * s, 0.01 * s));

  // Arms by pose
  if (pose === 'dj') {
    // Both arms angled forward toward decks/controller
    for (const side of [-1, 1]) {
      const sx = side * 0.22 * s;
      parts.push(
        placed(
          new THREE.CylinderGeometry(0.048 * s, 0.042 * s, 0.3 * s, 8),
          sx,
          1.29 * s,
          0.06 * s,
          -0.38,
          0,
          side * 0.14
        )
      );
      parts.push(
        placed(
          new THREE.CylinderGeometry(0.04 * s, 0.034 * s, 0.29 * s, 8),
          sx * 0.82,
          1.12 * s,
          0.22 * s,
          -1.15,
          0,
          -side * 0.18
        )
      );
    }
  } else if (pose === 'performer') {
    // Left arm relaxed, right arm raised slightly holding mic/gesturing
    parts.push(
      placed(
        new THREE.CylinderGeometry(0.048 * s, 0.036 * s, 0.56 * s, 8),
        -0.23 * s,
        1.16 * s,
        0,
        0.06,
        0,
        -0.12
      )
    );
    parts.push(
      placed(
        new THREE.CylinderGeometry(0.048 * s, 0.04 * s, 0.3 * s, 8),
        0.23 * s,
        1.32 * s,
        0.07 * s,
        -0.55,
        0,
        0.24
      )
    );
    parts.push(
      placed(
        new THREE.CylinderGeometry(0.038 * s, 0.032 * s, 0.28 * s, 8),
        0.16 * s,
        1.48 * s,
        0.18 * s,
        -1.05,
        0,
        -0.38
      )
    );
  } else {
    // Natural standing silhouette
    for (const side of [-1, 1]) {
      parts.push(
        placed(
          new THREE.CylinderGeometry(0.048 * s, 0.036 * s, 0.58 * s, 8),
          side * 0.23 * s,
          1.15 * s,
          0,
          0.04,
          0,
          side * 0.1
        )
      );
    }
  }

  return mergeGeometries(parts);
}
