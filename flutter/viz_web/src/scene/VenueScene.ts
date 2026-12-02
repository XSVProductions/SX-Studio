import * as THREE from 'three';
import type { RoomSpec, TrussSpec } from '../protocol';

export interface RoomBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

/**
 * Procedural banquet hall venue, dance floor, box trusses, totems, DJ booth,
 * and scale props.
 *
 * Coordinates: metres, +Y up, +Z towards the front (DJ/stage),
 * origin (0, 0, 0) at dance floor centre on the floor.
 */
export class VenueScene {
  public readonly group = new THREE.Group();
  public readonly stageMaterials: THREE.MeshStandardMaterial[] = [];
  public readonly shadowCasters: THREE.Object3D[] = [];
  public sceneVersion = 1;

  private room: RoomSpec;
  private readonly ambientLight: THREE.HemisphereLight;
  private readonly fillLight: THREE.AmbientLight;
  private readonly disposables: Array<{ dispose(): void }> = [];

  constructor(room: RoomSpec, trusses: TrussSpec[]) {
    this.room = { ...room };
    this.group.name = 'VenueScene';

    this.ambientLight = new THREE.HemisphereLight(0x8aa4cc, 0x2a241e, 0.35);
    this.group.add(this.ambientLight);

    this.fillLight = new THREE.AmbientLight(0x283040, 0.25);
    this.group.add(this.fillLight);

    this.buildRoom(room);
    this.buildTrusses(trusses, room.height);
    this.buildDjBoothAndProps(room);
  }

  public getRoom(): RoomSpec {
    return this.room;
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

  public setAmbient(level: number): void {
    const clamped = Math.max(0, Math.min(1, level));
    this.ambientLight.intensity = 0.05 + clamped * 1.15;
    this.fillLight.intensity = 0.03 + clamped * 0.75;
  }

  public dispose(): void {
    for (const item of this.disposables) {
      item.dispose();
    }
    this.disposables.length = 0;
    this.stageMaterials.length = 0;
    this.shadowCasters.length = 0;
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

  private createFloorTexture(
    baseColor: string,
    lineColor: string,
    tiles: number
  ): THREE.CanvasTexture {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, size, size);

    const step = size / tiles;
    for (let y = 0; y < tiles; y++) {
      for (let x = 0; x < tiles; x++) {
        const alt = (x + y) % 2 === 0;
        ctx.fillStyle = alt
          ? 'rgba(255,255,255,0.035)'
          : 'rgba(0,0,0,0.045)';
        ctx.fillRect(x * step, y * step, step, step);
      }
    }

    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.5;
    for (let i = 0; i <= tiles; i++) {
      const p = i * step;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }

  private buildRoom(room: RoomSpec): void {
    const { width, length, height, danceFloorWidth, danceFloorLength } = room;

    // Main banquet hall floor
    const floorTex = this.createFloorTexture('#22242a', '#16181e', 4);
    floorTex.repeat.set(width / 2, length / 2);
    const floorMat = this.createStageMaterial({
      color: 0xffffff,
      map: floorTex,
      roughness: 0.52,
      metalness: 0.06,
    });
    const floorGeo = this.track(new THREE.PlaneGeometry(width, length));
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI * 0.5;
    floorMesh.name = 'BanquetFloor';
    this.group.add(floorMesh);

    // Glossy dance floor centred at origin (0, 0, 0)
    const danceTex = this.createFloorTexture('#2b2d34', '#1d1f26', 4);
    danceTex.repeat.set(danceFloorWidth / 2, danceFloorLength / 2);
    const danceMat = this.createStageMaterial({
      color: 0xffffff,
      map: danceTex,
      roughness: 0.18,
      metalness: 0.14,
    });
    const danceGeo = this.track(
      new THREE.PlaneGeometry(danceFloorWidth, danceFloorLength)
    );
    const danceMesh = new THREE.Mesh(danceGeo, danceMat);
    danceMesh.rotation.x = -Math.PI * 0.5;
    danceMesh.position.y = 0.005;
    danceMesh.name = 'DanceFloor';
    this.group.add(danceMesh);

    // Subtle brass trim around dance floor
    const borderMat = this.createStageMaterial({
      color: 0x5c5346,
      roughness: 0.35,
      metalness: 0.65,
    });
    const borderThick = 0.08;
    const borderH = 0.012;
    const bxGeo = this.track(
      new THREE.BoxGeometry(danceFloorWidth + borderThick * 2, borderH, borderThick)
    );
    const bzGeo = this.track(
      new THREE.BoxGeometry(borderThick, borderH, danceFloorLength)
    );
    const bFront = new THREE.Mesh(bxGeo, borderMat);
    bFront.position.set(0, borderH * 0.5, danceFloorLength * 0.5 + borderThick * 0.5);
    const bBack = new THREE.Mesh(bxGeo, borderMat);
    bBack.position.set(0, borderH * 0.5, -(danceFloorLength * 0.5 + borderThick * 0.5));
    const bLeft = new THREE.Mesh(bzGeo, borderMat);
    bLeft.position.set(-(danceFloorWidth * 0.5 + borderThick * 0.5), borderH * 0.5, 0);
    const bRight = new THREE.Mesh(bzGeo, borderMat);
    bRight.position.set(danceFloorWidth * 0.5 + borderThick * 0.5, borderH * 0.5, 0);
    this.group.add(bFront, bBack, bLeft, bRight);

    // Walls (facing inward so camera sees room interior cleanly)
    const wallMat = this.createStageMaterial({
      color: 0x3b3d44,
      roughness: 0.78,
      metalness: 0.03,
    });

    const frontWallGeo = this.track(new THREE.PlaneGeometry(width, height));
    const frontWall = new THREE.Mesh(frontWallGeo, wallMat);
    frontWall.position.set(0, height * 0.5, length * 0.5);
    frontWall.rotation.y = Math.PI;
    frontWall.name = 'FrontWall';

    const backWall = new THREE.Mesh(frontWallGeo, wallMat);
    backWall.position.set(0, height * 0.5, -length * 0.5);
    backWall.name = 'BackWall';

    const sideWallGeo = this.track(new THREE.PlaneGeometry(length, height));
    const leftWall = new THREE.Mesh(sideWallGeo, wallMat);
    leftWall.position.set(-width * 0.5, height * 0.5, 0);
    leftWall.rotation.y = Math.PI * 0.5;
    leftWall.name = 'LeftWall';

    const rightWall = new THREE.Mesh(sideWallGeo, wallMat);
    rightWall.position.set(width * 0.5, height * 0.5, 0);
    rightWall.rotation.y = -Math.PI * 0.5;
    rightWall.name = 'RightWall';

    this.group.add(frontWall, backWall, leftWall, rightWall);

    // Architectural wall pilasters along left and right walls (catches uplights nicely)
    const pilasterMat = this.createStageMaterial({
      color: 0x464952,
      roughness: 0.72,
      metalness: 0.04,
    });
    const pilasterGeo = this.track(new THREE.BoxGeometry(0.18, height, 0.34));
    const pilasterCount = 5;
    for (let i = 0; i < pilasterCount; i++) {
      const z = -length * 0.4 + (i / (pilasterCount - 1)) * (length * 0.8);
      const pL = new THREE.Mesh(pilasterGeo, pilasterMat);
      pL.position.set(-width * 0.5 + 0.09, height * 0.5, z);
      const pR = new THREE.Mesh(pilasterGeo, pilasterMat);
      pR.position.set(width * 0.5 - 0.09, height * 0.5, z);
      this.group.add(pL, pR);
      this.shadowCasters.push(pL, pR);
    }

    // Ceiling
    const ceilMat = this.createStageMaterial({
      color: 0x1a1c22,
      roughness: 0.9,
      metalness: 0.02,
    });
    const ceilGeo = this.track(new THREE.PlaneGeometry(width, length));
    const ceilMesh = new THREE.Mesh(ceilGeo, ceilMat);
    ceilMesh.position.y = height;
    ceilMesh.rotation.x = Math.PI * 0.5;
    ceilMesh.name = 'Ceiling';
    this.group.add(ceilMesh);
  }

  private buildTrusses(trusses: TrussSpec[], roomHeight: number): void {
    const trussMat = this.createStageMaterial({
      color: 0xb8c0cc,
      roughness: 0.32,
      metalness: 0.78,
    });
    const steelMat = this.createStageMaterial({
      color: 0x262932,
      roughness: 0.55,
      metalness: 0.6,
    });

    for (const spec of trusses) {
      const trussGroup = this.createBoxTrussMesh(spec, trussMat, steelMat, roomHeight);
      trussGroup.name = spec.name;
      this.group.add(trussGroup);
      this.shadowCasters.push(trussGroup);
    }
  }

  private createBoxTrussMesh(
    spec: TrussSpec,
    trussMat: THREE.MeshStandardMaterial,
    steelMat: THREE.MeshStandardMaterial,
    roomHeight: number
  ): THREE.Group {
    const g = new THREE.Group();
    g.position.set(spec.position[0], spec.position[1], spec.position[2]);

    const half = spec.size * 0.5;
    const chordR = 0.022;
    const braceR = 0.011;
    const len = spec.length;

    // Build truss along local X, then rotate if Z or vertical
    const localGroup = new THREE.Group();
    const chordGeo = this.track(
      new THREE.CylinderGeometry(chordR, chordR, len, 6, 1)
    );
    chordGeo.rotateZ(Math.PI * 0.5);

    const offsets: Array<[number, number]> = [
      [-half, -half],
      [-half, half],
      [half, -half],
      [half, half],
    ];
    for (const [oy, oz] of offsets) {
      const chord = new THREE.Mesh(chordGeo, trussMat);
      chord.position.set(0, oy, oz);
      localGroup.add(chord);
    }

    // Diagonal lacing + end squares via InstancedMesh for minimal draw calls
    const bays = Math.max(4, Math.round(len / (spec.size * 1.15)));
    const bayLen = len / bays;
    const diagLen = Math.hypot(bayLen, spec.size);
    const diagGeo = this.track(
      new THREE.CylinderGeometry(braceR, braceR, diagLen, 5, 1)
    );
    const totalDiags = bays * 4;
    const diagInst = new THREE.InstancedMesh(diagGeo, trussMat, totalDiags);

    const dummy = new THREE.Object3D();
    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();
    const mid = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const upY = new THREE.Vector3(0, 1, 0);
    const quat = new THREE.Quaternion();
    let idx = 0;

    for (let i = 0; i < bays; i++) {
      const x0 = -len * 0.5 + i * bayLen;
      const x1 = x0 + bayLen;
      const flip = i % 2 === 0;

      const pairs: Array<[THREE.Vector3, THREE.Vector3]> = [
        // Top face
        [
          pA.set(x0, half, flip ? -half : half).clone(),
          pB.set(x1, half, flip ? half : -half).clone(),
        ],
        // Bottom face
        [
          pA.set(x0, -half, flip ? half : -half).clone(),
          pB.set(x1, -half, flip ? -half : half).clone(),
        ],
        // Front face
        [
          pA.set(x0, flip ? -half : half, half).clone(),
          pB.set(x1, flip ? half : -half, half).clone(),
        ],
        // Back face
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
        diagInst.setMatrixAt(idx++, dummy.matrix);
      }
    }
    diagInst.instanceMatrix.needsUpdate = true;
    localGroup.add(diagInst);

    if (spec.orientation === 'z') {
      localGroup.rotation.y = Math.PI * 0.5;
    } else if (spec.orientation === 'vertical') {
      localGroup.rotation.z = Math.PI * 0.5;
      // Heavy steel baseplate + top plate for totems
      const baseGeo = this.track(new THREE.BoxGeometry(0.68, 0.03, 0.68));
      const basePlate = new THREE.Mesh(baseGeo, steelMat);
      basePlate.position.set(0, -len * 0.5 + 0.015, 0);
      const topGeo = this.track(new THREE.BoxGeometry(0.36, 0.02, 0.36));
      const topPlate = new THREE.Mesh(topGeo, steelMat);
      topPlate.position.set(0, len * 0.5 + 0.01, 0);
      g.add(basePlate, topPlate);
    } else {
      // Rigging cables from horizontal truss up to ceiling
      const dropH = Math.max(0.1, roomHeight - (spec.position[1] + half));
      const cableGeo = this.track(
        new THREE.CylinderGeometry(0.01, 0.01, dropH, 5, 1)
      );
      const dropXs = [-len * 0.42, 0, len * 0.42];
      for (const dx of dropXs) {
        const cable = new THREE.Mesh(cableGeo, steelMat);
        cable.position.set(dx, half + dropH * 0.5, 0);
        g.add(cable);
      }
    }

    g.add(localGroup);
    return g;
  }

  private buildDjBoothAndProps(room: RoomSpec): void {
    const frontZ = room.length * 0.5;

    // DJ Booth at front (+Z) facing the dance floor (-Z)
    const boothGroup = new THREE.Group();
    boothGroup.name = 'DjBooth';
    const boothZ = frontZ - 2.3;
    boothGroup.position.set(0, 0, boothZ);

    const facadeMat = this.createStageMaterial({
      color: 0x1d2028,
      roughness: 0.48,
      metalness: 0.15,
    });
    const topMat = this.createStageMaterial({
      color: 0x2b303c,
      roughness: 0.35,
      metalness: 0.25,
    });
    const trimMat = this.createStageMaterial({
      color: 0x768298,
      roughness: 0.28,
      metalness: 0.72,
    });

    const bodyGeo = this.track(new THREE.BoxGeometry(3.0, 1.12, 0.95));
    const body = new THREE.Mesh(bodyGeo, facadeMat);
    body.position.y = 0.56;
    boothGroup.add(body);

    const counterGeo = this.track(new THREE.BoxGeometry(3.12, 0.06, 1.06));
    const counter = new THREE.Mesh(counterGeo, topMat);
    counter.position.y = 1.15;
    boothGroup.add(counter);

    // Subtle metallic trim bar along DJ facade
    const trimGeo = this.track(new THREE.BoxGeometry(2.8, 0.04, 0.03));
    const trim = new THREE.Mesh(trimGeo, trimMat);
    trim.position.set(0, 0.95, -0.48);
    boothGroup.add(trim);

    // Two PA speaker cabinets flanking DJ booth
    const spkGeo = this.track(new THREE.BoxGeometry(0.46, 1.35, 0.48));
    const spkL = new THREE.Mesh(spkGeo, facadeMat);
    spkL.position.set(-2.25, 0.675, 0.05);
    const spkR = new THREE.Mesh(spkGeo, facadeMat);
    spkR.position.set(2.25, 0.675, 0.05);
    boothGroup.add(spkL, spkR);

    this.group.add(boothGroup);
    this.shadowCasters.push(boothGroup);

    // Round banquet tables on left & right wings for realistic shadows & scale
    const linenMat = this.createStageMaterial({
      color: 0xb8bcc4,
      roughness: 0.86,
      metalness: 0.02,
    });
    const tableGeo = this.track(
      new THREE.CylinderGeometry(0.88, 0.92, 0.76, 18, 1)
    );
    const tablePositions: Array<[number, number]> = [
      [-6.3, -4.5],
      [-6.3, 1.5],
      [6.3, -4.5],
      [6.3, 1.5],
    ];
    for (const [tx, tz] of tablePositions) {
      const table = new THREE.Mesh(tableGeo, linenMat);
      table.position.set(tx, 0.38, tz);
      this.group.add(table);
      this.shadowCasters.push(table);
    }

    // Sweetheart table at the back edge of the dance floor (-Z)
    const shGeo = this.track(new THREE.BoxGeometry(2.0, 0.78, 0.82));
    const shTable = new THREE.Mesh(shGeo, linenMat);
    shTable.position.set(0, 0.39, -7.8);
    this.group.add(shTable);
    this.shadowCasters.push(shTable);
  }
}
