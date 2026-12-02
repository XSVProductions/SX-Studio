import * as THREE from 'three';
import type {
  FocusPointSpec,
  RoomSpec,
  StructurePropSpec,
  TrussSpec,
  VenueSceneSpec,
} from '../protocol';

export interface RoomBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
}

/**
 * Data-driven venue builder: room, glossy dance floor, box trusses, totems,
 * props (DJ booth, tables, stage), focus points, and Setup mode guides.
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
  private trusses: TrussSpec[] = [];
  private setupMode = false;
  private readonly contentGroup = new THREE.Group();
  private readonly setupGuidesGroup = new THREE.Group();
  private readonly ambientLight: THREE.HemisphereLight;
  private readonly fillLight: THREE.AmbientLight;
  private readonly disposables: Array<{ dispose(): void }> = [];

  constructor(spec: VenueSceneSpec) {
    this.room = { ...spec.room };
    this.group.name = 'VenueScene';
    this.contentGroup.name = 'VenueContent';
    this.setupGuidesGroup.name = 'VenueSetupGuides';
    this.setupGuidesGroup.visible = false;

    this.ambientLight = new THREE.HemisphereLight(0x8aa4cc, 0x2a241e, 0.35);
    this.fillLight = new THREE.AmbientLight(0x283040, 0.25);
    this.group.add(
      this.ambientLight,
      this.fillLight,
      this.contentGroup,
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
    }));

    this.buildRoom(this.room);
    this.buildTrusses(this.trusses, this.room.height);
    if (spec.props && spec.props.length > 0) {
      this.buildCustomProps(spec.props);
    } else {
      this.buildDefaultBanquetProps(this.room);
    }
    this.buildSetupGuides(this.room, this.trusses, spec.focusPoints ?? []);
    this.setupGuidesGroup.visible = this.setupMode;
    this.sceneVersion++;
  }

  public setSetupMode(enabled: boolean): void {
    this.setupMode = enabled;
    this.setupGuidesGroup.visible = enabled;
  }

  public getRoom(): RoomSpec {
    return this.room;
  }

  public getTrusses(): TrussSpec[] {
    return this.trusses;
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
    this.clearContent();
    this.ambientLight.dispose();
    this.fillLight.dispose();
  }

  private clearContent(): void {
    this.contentGroup.clear();
    this.setupGuidesGroup.clear();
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
    const dfOffX = room.danceFloorOffsetX ?? 0;
    const dfOffZ = room.danceFloorOffsetZ ?? 0;

    // Main venue floor
    const floorTex = this.createFloorTexture('#22242a', '#16181e', 4);
    floorTex.repeat.set(Math.max(1, width / 2), Math.max(1, length / 2));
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
    this.contentGroup.add(floorMesh);

    // Glossy dance floor
    if (danceFloorWidth > 0.2 && danceFloorLength > 0.2) {
      const danceTex = this.createFloorTexture('#2b2d34', '#1d1f26', 4);
      danceTex.repeat.set(
        Math.max(1, danceFloorWidth / 2),
        Math.max(1, danceFloorLength / 2)
      );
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
      danceMesh.position.set(dfOffX, 0.005, dfOffZ);
      danceMesh.name = 'DanceFloor';
      this.contentGroup.add(danceMesh);

      const borderMat = this.createStageMaterial({
        color: 0x5c5346,
        roughness: 0.35,
        metalness: 0.65,
      });
      const borderThick = 0.08;
      const borderH = 0.012;
      const bxGeo = this.track(
        new THREE.BoxGeometry(
          danceFloorWidth + borderThick * 2,
          borderH,
          borderThick
        )
      );
      const bzGeo = this.track(
        new THREE.BoxGeometry(borderThick, borderH, danceFloorLength)
      );
      const bFront = new THREE.Mesh(bxGeo, borderMat);
      bFront.position.set(
        dfOffX,
        borderH * 0.5,
        dfOffZ + danceFloorLength * 0.5 + borderThick * 0.5
      );
      const bBack = new THREE.Mesh(bxGeo, borderMat);
      bBack.position.set(
        dfOffX,
        borderH * 0.5,
        dfOffZ - (danceFloorLength * 0.5 + borderThick * 0.5)
      );
      const bLeft = new THREE.Mesh(bzGeo, borderMat);
      bLeft.position.set(
        dfOffX - (danceFloorWidth * 0.5 + borderThick * 0.5),
        borderH * 0.5,
        dfOffZ
      );
      const bRight = new THREE.Mesh(bzGeo, borderMat);
      bRight.position.set(
        dfOffX + danceFloorWidth * 0.5 + borderThick * 0.5,
        borderH * 0.5,
        dfOffZ
      );
      this.contentGroup.add(bFront, bBack, bLeft, bRight);
    }

    // Walls (facing inward so single-sided walls cull cleanly from outside views)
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

    this.contentGroup.add(frontWall, backWall, leftWall, rightWall);

    // Architectural pilasters along side walls
    const pilasterMat = this.createStageMaterial({
      color: 0x464952,
      roughness: 0.72,
      metalness: 0.04,
    });
    const pilasterGeo = this.track(new THREE.BoxGeometry(0.18, height, 0.34));
    const pilasterCount = Math.max(2, Math.min(8, Math.round(length / 4.8)));
    for (let i = 0; i < pilasterCount; i++) {
      const t = pilasterCount === 1 ? 0.5 : i / (pilasterCount - 1);
      const z = -length * 0.4 + t * (length * 0.8);
      const pL = new THREE.Mesh(pilasterGeo, pilasterMat);
      pL.position.set(-width * 0.5 + 0.09, height * 0.5, z);
      const pR = new THREE.Mesh(pilasterGeo, pilasterMat);
      pR.position.set(width * 0.5 - 0.09, height * 0.5, z);
      this.contentGroup.add(pL, pR);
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
    this.contentGroup.add(ceilMesh);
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
      const trussGroup = this.createBoxTrussMesh(
        spec,
        trussMat,
        steelMat,
        roomHeight
      );
      trussGroup.name = spec.name;
      this.contentGroup.add(trussGroup);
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
    if (spec.rotation) {
      g.quaternion.set(
        spec.rotation[0],
        spec.rotation[1],
        spec.rotation[2],
        spec.rotation[3]
      );
    }

    const half = spec.size * 0.5;
    const chordR = 0.022;
    const braceR = 0.011;
    const len = Math.max(0.5, spec.length);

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
        diagInst.setMatrixAt(idx++, dummy.matrix);
      }
    }
    diagInst.instanceMatrix.needsUpdate = true;
    localGroup.add(diagInst);

    if (spec.orientation === 'z') {
      localGroup.rotation.y = Math.PI * 0.5;
    } else if (spec.orientation === 'vertical') {
      localGroup.rotation.z = Math.PI * 0.5;
      const baseGeo = this.track(new THREE.BoxGeometry(0.68, 0.03, 0.68));
      const basePlate = new THREE.Mesh(baseGeo, steelMat);
      basePlate.position.set(0, -len * 0.5 + 0.015, 0);
      const topGeo = this.track(new THREE.BoxGeometry(0.36, 0.02, 0.36));
      const topPlate = new THREE.Mesh(topGeo, steelMat);
      topPlate.position.set(0, len * 0.5 + 0.01, 0);
      g.add(basePlate, topPlate);
    } else {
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

  private buildCustomProps(props: StructurePropSpec[]): void {
    const darkMat = this.createStageMaterial({
      color: 0x1d2028,
      roughness: 0.48,
      metalness: 0.15,
    });
    const linenMat = this.createStageMaterial({
      color: 0xb8bcc4,
      roughness: 0.86,
      metalness: 0.02,
    });
    const stageMat = this.createStageMaterial({
      color: 0x262932,
      roughness: 0.62,
      metalness: 0.08,
    });

    for (const prop of props) {
      let mesh: THREE.Mesh;
      if (prop.kind === 'table_round') {
        const radius = prop.width * 0.5;
        const geo = this.track(
          new THREE.CylinderGeometry(radius, radius * 1.04, prop.height, 18, 1)
        );
        mesh = new THREE.Mesh(geo, linenMat);
      } else {
        const geo = this.track(
          new THREE.BoxGeometry(prop.width, prop.height, prop.depth)
        );
        const mat =
          prop.kind === 'table_rect'
            ? linenMat
            : prop.kind === 'stage'
              ? stageMat
              : darkMat;
        mesh = new THREE.Mesh(geo, mat);
      }
      mesh.position.set(
        prop.position[0],
        prop.position[1] + prop.height * 0.5,
        prop.position[2]
      );
      if (prop.rotationY) {
        mesh.rotation.y = prop.rotationY;
      }
      mesh.name = prop.name;
      this.contentGroup.add(mesh);
      this.shadowCasters.push(mesh);
    }
  }

  private buildDefaultBanquetProps(room: RoomSpec): void {
    const frontZ = room.length * 0.5;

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

    const trimGeo = this.track(new THREE.BoxGeometry(2.8, 0.04, 0.03));
    const trim = new THREE.Mesh(trimGeo, trimMat);
    trim.position.set(0, 0.95, -0.48);
    boothGroup.add(trim);

    const spkGeo = this.track(new THREE.BoxGeometry(0.46, 1.35, 0.48));
    const spkL = new THREE.Mesh(spkGeo, facadeMat);
    spkL.position.set(-2.25, 0.675, 0.05);
    const spkR = new THREE.Mesh(spkGeo, facadeMat);
    spkR.position.set(2.25, 0.675, 0.05);
    boothGroup.add(spkL, spkR);

    this.contentGroup.add(boothGroup);
    this.shadowCasters.push(boothGroup);

    const linenMat = this.createStageMaterial({
      color: 0xb8bcc4,
      roughness: 0.86,
      metalness: 0.02,
    });
    const tableGeo = this.track(
      new THREE.CylinderGeometry(0.88, 0.92, 0.76, 18, 1)
    );
    const sideX = Math.max(3.5, room.width * 0.35);
    const tablePositions: Array<[number, number]> = [
      [-sideX, -4.5],
      [-sideX, 1.5],
      [sideX, -4.5],
      [sideX, 1.5],
    ];
    for (const [tx, tz] of tablePositions) {
      if (Math.abs(tx) > room.width * 0.5 - 1.1 || Math.abs(tz) > room.length * 0.5 - 1.5) {
        continue;
      }
      const table = new THREE.Mesh(tableGeo, linenMat);
      table.position.set(tx, 0.38, tz);
      this.contentGroup.add(table);
      this.shadowCasters.push(table);
    }

    if (room.length >= 16) {
      const shGeo = this.track(new THREE.BoxGeometry(2.0, 0.78, 0.82));
      const shTable = new THREE.Mesh(shGeo, linenMat);
      shTable.position.set(0, 0.39, -Math.min(7.8, room.length * 0.35));
      this.contentGroup.add(shTable);
      this.shadowCasters.push(shTable);
    }
  }

  private buildSetupGuides(
    room: RoomSpec,
    trusses: TrussSpec[],
    focusPoints: FocusPointSpec[]
  ): void {
    // Subtle 1 m floor coordinate grid
    const gridSpan = Math.ceil(Math.max(room.width, room.length));
    const grid = new THREE.GridHelper(gridSpan, gridSpan, 0x3b82f6, 0x263248);
    grid.position.y = 0.014;
    this.setupGuidesGroup.add(grid);

    // Origin + Front (+Z) arrow on dance floor centre
    const arrowMat = this.track(
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
    );
    const shaftGeo = this.track(new THREE.PlaneGeometry(0.14, 1.6));
    const shaft = new THREE.Mesh(shaftGeo, arrowMat);
    shaft.rotation.x = -Math.PI * 0.5;
    shaft.position.set(0, 0.02, 0.8);
    const headGeo = this.track(new THREE.ConeGeometry(0.28, 0.55, 3));
    headGeo.rotateX(Math.PI * 0.5);
    const head = new THREE.Mesh(headGeo, arrowMat);
    head.position.set(0, 0.025, 1.85);
    this.setupGuidesGroup.add(shaft, head);

    // Highlighted truss snap rails
    const railMat = this.track(
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 })
    );
    for (const t of trusses) {
      if (t.orientation === 'vertical') continue;
      const pts: THREE.Vector3[] = [];
      const y = t.position[1] - t.size * 0.5;
      if (t.orientation === 'x') {
        pts.push(
          new THREE.Vector3(t.position[0] - t.length * 0.5, y, t.position[2]),
          new THREE.Vector3(t.position[0] + t.length * 0.5, y, t.position[2])
        );
      } else {
        pts.push(
          new THREE.Vector3(t.position[0], y, t.position[2] - t.length * 0.5),
          new THREE.Vector3(t.position[0], y, t.position[2] + t.length * 0.5)
        );
      }
      const railGeo = this.track(new THREE.BufferGeometry().setFromPoints(pts));
      this.setupGuidesGroup.add(new THREE.Line(railGeo, railMat));
    }

    // Named focus point crosshairs
    if (focusPoints.length > 0) {
      const fpGeo = this.track(new THREE.RingGeometry(0.18, 0.24, 18));
      const fpMat = this.track(
        new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide })
      );
      for (const fp of focusPoints) {
        const ring = new THREE.Mesh(fpGeo, fpMat);
        ring.rotation.x = -Math.PI * 0.5;
        ring.position.set(fp.position[0], fp.position[1] + 0.02, fp.position[2]);
        this.setupGuidesGroup.add(ring);
      }
    }
  }
}
