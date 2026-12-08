import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

async function loadTsModule(relPath) {
  const result = await esbuild.build({
    entryPoints: [path.join(rootDir, relPath)],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    target: 'node22',
  });
  const code = result.outputFiles[0].text;
  const dataUrl = `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
  return import(dataUrl);
}

const protocol = await loadTsModule('src/protocol.ts');
const bridge = await loadTsModule('src/bridge.ts');
const setup = await loadTsModule('src/tools/SetupTools.ts');
const streamMod = await loadTsModule('src/stream.ts');
const rigMod = await loadTsModule('src/scene/FixtureRig.ts');
const stageLightMod = await loadTsModule('src/lighting/StageLightSystem.ts');
const beamsMod = await loadTsModule('src/lighting/VolumetricBeams.ts');
const qualityMod = await loadTsModule('src/quality.ts');
const configMod = await loadTsModule('src/config.ts');
const aimMod = await loadTsModule('src/tools/AimTool.ts');
const flyMod = await loadTsModule('src/tools/FlythroughRig.ts');
const recMod = await loadTsModule('src/tools/RecorderTools.ts');
const gdtfMod = await loadTsModule('src/scene/GdtfFixtureBuilder.ts');
const venueMatMod = await loadTsModule('src/scene/VenueMaterials.ts');
const venueSceneMod = await loadTsModule('src/scene/VenueScene.ts');
const venueObjectsMod = await loadTsModule('src/scene/VenueObjects.ts');

const ledMod = await loadTsModule('src/scene/LedScreenSystem.ts');

const atmosMod = await loadTsModule('src/lighting/AtmosphereEffects.ts');
const postMod = await loadTsModule('src/lighting/PostPipeline.ts');
const offlineRenderMod = await loadTsModule('src/lighting/OfflinePathTracer.ts');
const quadViewMod = await loadTsModule('src/tools/QuadView.ts');
const cameraRigMod = await loadTsModule('src/tools/CameraRig.ts');
const mockMod = await loadTsModule('src/mock.ts');
const keyRouterMod = await loadTsModule('src/tools/KeyRouter.ts');
const geoMergeMod = await loadTsModule('src/scene/geometryMerge.ts');
import * as THREE from 'three';

let passed = 0;
let failed = 0;

function runTest(name, fn) {
  try {
    fn();
    passed++;
    console.log(`PASS: ${name}`);
  } catch (err) {
    failed++;
    console.error(`FAIL: ${name}`);
    console.error(err);
  }
}

runTest('bridge rejects cross-origin and non-parent iframe messages', () => {
  const selfWin = { id: 'self' };
  const parentWin = { id: 'parent' };
  const otherWin = { id: 'other' };

  assert.equal(
    bridge.isTrustedIframeEvent(
      parentWin,
      'http://127.0.0.1:47341',
      selfWin,
      parentWin,
      'http://127.0.0.1:47341'
    ),
    true
  );
  assert.equal(
    bridge.isTrustedIframeEvent(
      parentWin,
      'https://evil.example',
      selfWin,
      parentWin,
      'http://127.0.0.1:47341'
    ),
    false
  );
  assert.equal(
    bridge.isTrustedIframeEvent(
      otherWin,
      'http://127.0.0.1:47341',
      selfWin,
      parentWin,
      'http://127.0.0.1:47341'
    ),
    false
  );
  assert.equal(
    bridge.isTrustedIframeEvent(
      selfWin,
      'http://127.0.0.1:47341',
      selfWin,
      selfWin,
      'http://127.0.0.1:47341'
    ),
    false
  );
});

runTest('bridge validates PROTOCOL.md v1 stream.open, stream.close, and scene envelopes', () => {
  const openMsg = bridge.validateInboundMessage({
    type: 'stream.open',
    version: 1,
    streamPath: '/api/viz/stream?ticket=abc123',
  });
  assert.deepEqual(openMsg, {
    type: 'stream.open',
    version: 1,
    streamPath: '/api/viz/stream?ticket=abc123',
  });

  const closeMsg = bridge.validateInboundMessage({ type: 'stream.close' });
  assert.deepEqual(closeMsg, { type: 'stream.close' });

  const opts = bridge.validateInboundMessage({
    type: 'view.options',
    tier: 'balanced',
    haze: 2.5,
    ambient: -0.3,
    fpsCap: 30,
    labelMode: 'address',
  });
  assert.deepEqual(opts, {
    type: 'view.options',
    tier: 'balanced',
    haze: 1,
    ambient: 0,
    fpsCap: 30,
    labelMode: 'address',
  });

  assert.equal(bridge.validateInboundMessage({ type: 'unknown' }), null);
  assert.equal(bridge.validateInboundMessage({ type: 'stream.open', streamPath: '' }), null);
  assert.deepEqual(bridge.validateInboundMessage({ type: 'camera.preset', name: 'foh' }), {
    type: 'camera.preset',
    name: 'foh',
  });
  assert.equal(bridge.validateInboundMessage({ type: 'camera.preset', name: '<script>' }), null);
});

runTest('PROTOCOL.md v1 binary snapshot matches exact byte offsets (32B header + 64B records)', () => {
  const buf = protocol.encodeBinarySnapshot(
    {
      flags: 0,
      sequence: 77,
      clockMs: 4250.5,
      generation: 5,
      patchRevision: 12,
    },
    [
      {
        flags: protocol.FLAG_USABLE_DMX | protocol.FLAG_HAS_DIMMER | protocol.FLAG_HAS_SHUTTER,
        panDeg: 90.0,
        tiltDeg: -45.0,
        dimmer: 0.75,
        c0: 0.9,
        c1: 0.4,
        c2: 0.1,
        white: 0.1,
        amber: 0.0,
        uv: 0.0,
        beamAngleDeg: 18.5,
        wheel1Id: 2,
        wheel2Id: protocol.WHEEL_NONE_ID,
        shutterMode: 2,
        strobeRateHz: 10.0,
        openDuty: 0.4,
        shutterAnchorMs: 4000,
      },
      {
        flags: protocol.FLAG_USABLE_DMX | protocol.FLAG_HIDDEN_BY_RIG,
        panDeg: 0,
        tiltDeg: 0,
        dimmer: 1.0,
        c0: 0,
        c1: 0,
        c2: 0,
        white: 0,
        amber: 0,
        uv: 0,
        beamAngleDeg: 24.0,
        wheel1Id: protocol.WHEEL_NONE_ID,
        wheel2Id: protocol.WHEEL_NONE_ID,
        shutterMode: 1,
        strobeRateHz: 0,
        openDuty: 0,
        shutterAnchorMs: 0,
      },
    ]
  );

  // Verify exact raw wire byte offsets per PROTOCOL.md table
  assert.equal(buf.byteLength, 32 + 2 * 64);
  const dv = new DataView(buf);
  assert.equal(dv.getUint32(0, true), 0x5a565853);
  assert.equal(dv.getUint16(4, true), 1);
  assert.equal(dv.getUint16(6, true), 0);
  assert.equal(dv.getUint32(8, true), 77);
  assert.equal(dv.getFloat64(12, true), 4250.5);
  assert.equal(dv.getUint16(20, true), 2);
  assert.equal(dv.getUint32(22, true), 5);
  assert.equal(dv.getUint32(26, true), 12);
  assert.equal(dv.getUint16(30, true), 64);

  // Record 0 byte offsets
  assert.equal(dv.getFloat32(32 + 4, true), 90.0);
  assert.equal(dv.getFloat32(32 + 8, true), -45.0);
  assert.equal(dv.getFloat32(32 + 12, true), 0.75);
  assert.equal(dv.getFloat32(32 + 40, true), 18.5);
  assert.equal(dv.getUint16(32 + 44, true), 2);
  assert.equal(dv.getUint16(32 + 46, true), 65535);
  assert.equal(dv.getUint8(32 + 48), 2);
  assert.equal(dv.getFloat32(32 + 52, true), 10.0);
  assert.equal(dv.getUint32(32 + 60, true), 4000);

  const decoded = protocol.decodeBinarySnapshot(buf);
  assert.ok(decoded);
  assert.equal(decoded.header.sequence, 77);
  assert.equal(decoded.header.generation, 5);
  assert.equal(decoded.header.patchRevision, 12);
  assert.equal(decoded.records.length, 2);

  // Resolve record 0 with wheel1 split color and RGB mixer
  const model = {
    id: 'm1',
    name: 'Test Hybrid',
    category: 'moving_head',
    size: [0.3, 0.45, 0.28],
    panRangeDeg: 540,
    tiltRangeDeg: 270,
    minBeamDeg: 5,
    maxBeamDeg: 28,
    maxFlux: 16,
    rangeM: 16,
    castsShadow: true,
    throwsLight: true,
    pixelCount: 1,
    mixer: 'none',
    source: 'ofl',
    wheel1: [{ id: 2, colorA: [1, 0, 0.5], colorB: [0, 0.8, 1], splitMix: 0.5 }],
    wheel2: [],
  };
  const st0 = protocol.resolveFixtureRecordToState(
    decoded.records[0],
    model,
    decoded.header.clockMs
  );
  assert.ok(Math.abs(st0.panRad - Math.PI * 0.5) < 1e-5);
  assert.ok(Math.abs(st0.tiltRad - -Math.PI * 0.25) < 1e-5);
  assert.deepEqual(st0.colorA, [1, 0, 0.5]);
  assert.deepEqual(st0.colorB, [0, 0.8, 1]);
  assert.equal(st0.splitMix, 0.5);
  assert.equal(st0.strobeHz, 10.0);

  // Hidden-by-rig record 1 yields dimmer=0 and strobeOn=false
  const st1 = protocol.resolveFixtureRecordToState(
    decoded.records[1],
    model,
    decoded.header.clockMs
  );
  assert.equal(st1.dimmer, 0);
  assert.equal(st1.strobeOn, false);

  // Truncated or extra-byte buffers rejected cleanly
  assert.equal(protocol.decodeBinarySnapshot(buf.slice(0, 60)), null);
});

runTest('SceneEnvelope adapter preserves world poses, multi-member keys, and models', () => {
  const envelope = {
    type: 'scene',
    version: 1,
    generation: 2,
    patchRevision: 9,
    sceneRevision: 4,
    scene: {
      venueId: 'v1',
      rigId: 'r1',
      name: 'Grand Hall',
      room: {
        width: 20,
        length: 26,
        height: 5,
        danceFloorWidth: 9,
        danceFloorLength: 9,
      },
      structures: [
        {
          id: 'truss1',
          name: 'Front Truss',
          kind: 'truss',
          position: [0, 3.8, 4.0],
          rotation: [0, 0, 0, 1],
          size: [12, 0.3, 0.3],
        },
        {
          id: 'booth1',
          name: 'DJ Booth',
          kind: 'booth',
          position: [0, 0, 10],
          rotation: [0, 0, 0, 1],
          size: [3, 1.1, 1],
        },
      ],
      fixtures: [
        {
          fixtureId: 'fx_up',
          member: 0,
          name: 'Uplight 1',
          modelId: 'm_up',
          address: 513, // universe 2, channel 1
          groups: ['Uplights'],
          position: [-9.5, 0.01, 0],
          rotation: [0, 0, 0, 1],
          placement: 'placed',
          visible: true,
        },
        {
          fixtureId: 'fx_up',
          member: 1,
          name: 'Uplight 2',
          modelId: 'm_up',
          address: 513,
          groups: ['Uplights'],
          position: [9.5, 0.01, 0],
          rotation: [0, 0, 0, 1],
          placement: 'placed',
          visible: false,
        },
      ],
      models: [
        {
          id: 'm_up',
          name: 'Par RGBW',
          category: 'uplight',
          size: [0.22, 0.18, 0.22],
          panRangeDeg: 0,
          tiltRangeDeg: 0,
          minBeamDeg: 36,
          maxBeamDeg: 36,
          maxFlux: 8,
          rangeM: 6,
          castsShadow: false,
          throwsLight: true,
          pixelCount: 1,
          mixer: 'rgb',
          source: 'ofl',
          wheel1: [],
          wheel2: [],
        },
      ],
      focusPoints: [{ id: 'fp1', name: 'Center', position: [0, 0, 0] }],
      cameras: [],
      diagnostics: [],
    },
  };

  const adapted = protocol.adaptSceneEnvelope(envelope);
  assert.equal(adapted.room.width, 20);
  assert.equal(adapted.trusses.length, 1);
  assert.equal(adapted.trusses[0].orientation, 'x');
  assert.equal(adapted.props?.length, 1);
  assert.equal(adapted.fixtures.length, 2);
  assert.equal(adapted.fixtures[0].mount, 'world');
  assert.equal(adapted.fixtures[0].universe, 2);
  assert.equal(adapted.fixtures[0].dmxAddress, 1);
  assert.equal(adapted.fixtures[0].hiddenByRig, false);
  assert.equal(adapted.fixtures[1].hiddenByRig, true);
});

runTest('setup snapping anchors to trusses, totems, and floor', () => {
  const room = {
    width: 18,
    length: 24,
    height: 4.5,
    danceFloorWidth: 8.5,
    danceFloorLength: 8.5,
  };
  const trusses = [
    {
      id: 'truss_front',
      name: 'Front Truss',
      position: [0, 3.5, 3.6],
      length: 10,
      orientation: 'x',
      size: 0.3,
    },
    {
      id: 'totem_left',
      name: 'Left Totem',
      position: [-4, 1.1, 6.4],
      length: 2.2,
      orientation: 'vertical',
      size: 0.3,
    },
  ];

  const s1 = setup.snapPositionToMounts([-1.5, 3.2, 3.75], trusses, room);
  assert.equal(s1.snapped, true);
  assert.equal(s1.parentId, 'truss_front');
  assert.equal(s1.mount, 'hung');
  assert.ok(Math.abs(s1.position[1] - 3.35) < 1e-5);
  assert.ok(Math.abs(s1.distanceAlongM - 3.5) < 1e-5);

  const s2 = setup.snapPositionToMounts([-3.9, 2.35, 6.5], trusses, room);
  assert.equal(s2.snapped, true);
  assert.equal(s2.parentId, 'totem_left');
  assert.equal(s2.mount, 'upright');
  assert.ok(Math.abs(s2.position[1] - 2.22) < 1e-5);

  const s3 = setup.snapPositionToMounts([-8.2, 0.2, 1.0], trusses, room);
  assert.equal(s3.snapped, true);
  assert.equal(s3.parentId, null);
  assert.equal(s3.mount, 'floor');
  assert.ok(Math.abs(s3.position[1] - 0.01) < 1e-5);
});

runTest('VizStreamClient enforces handshake, acks, generation guard, and pause/resume ticket flow', () => {
  // Minimal browser global stubs for Node unit testing
  const sentFrames = [];
  let wsInstance = null;
  class FakeWebSocket {
    static OPEN = 1;
    constructor(url) {
      this.url = url;
      this.readyState = 1;
      this.binaryType = '';
      this.closed = false;
      wsInstance = this;
    }
    send(data) {
      sentFrames.push(JSON.parse(data));
    }
    close() {
      this.closed = true;
      this.readyState = 3;
      this.onclose?.();
    }
  }

  const prevWindow = globalThis.window;
  const prevWS = globalThis.WebSocket;
  globalThis.WebSocket = FakeWebSocket;
  globalThis.window = {
    location: { origin: 'http://127.0.0.1:47341' },
    setInterval: () => 1,
    clearInterval: () => {},
  };

  try {
    const statuses = [];
    const scenes = [];
    const errors = [];
    let ticketRequests = 0;

    const client = new streamMod.VizStreamClient({
      onStatus: (s, src) => statuses.push({ s, src }),
      onScene: (env) => scenes.push(env),
      onTicketNeeded: () => { ticketRequests++; },
      onError: (m) => errors.push(m),
    });

    // Cross-origin URL must be rejected before opening a socket
    client.open('https://evil.example/api/viz/stream?ticket=bad');
    assert.equal(wsInstance, null);
    assert.equal(errors.length, 1);

    // Same-origin relative path opens ws://
    client.open('/api/viz/stream?ticket=good-1');
    assert.ok(wsInstance);
    assert.equal(wsInstance.url, 'ws://127.0.0.1:47341/api/viz/stream?ticket=good-1');
    assert.equal(wsInstance.binaryType, 'arraybuffer');
    wsInstance.onopen();

    // Receive hello + scene envelope -> must emit scene.ack
    wsInstance.onmessage({
      data: JSON.stringify({ type: 'hello', version: 1, source: 'player', epoch: 'e1', tickHz: 20 }),
    });
    wsInstance.onmessage({
      data: JSON.stringify({
        type: 'scene',
        version: 1,
        generation: 3,
        patchRevision: 11,
        sceneRevision: 1,
        scene: {
          venueId: null,
          rigId: null,
          name: 'Test',
          room: { width: 10, length: 12, height: 4, danceFloorWidth: 5, danceFloorLength: 5 },
          structures: [],
          fixtures: [],
          models: [],
          focusPoints: [],
          cameras: [],
          diagnostics: [],
        },
      }),
    });

    assert.equal(scenes.length, 1);
    assert.deepEqual(sentFrames[0], { type: 'scene.ack', generation: 3, patchRevision: 11 });

    // Stale-generation binary frame must be rejected (no frame.ack)
    const staleBuf = protocol.encodeBinarySnapshot(
      { flags: 0, sequence: 1, clockMs: 100, generation: 2, patchRevision: 11 },
      []
    );
    wsInstance.onmessage({ data: staleBuf });
    assert.equal(sentFrames.length, 1);
    assert.equal(client.takeLatestSnapshot(), null);

    // Matching-generation binary frame must be stored and acknowledged
    const goodBuf = protocol.encodeBinarySnapshot(
      { flags: 0, sequence: 5, clockMs: 250, generation: 3, patchRevision: 11 },
      []
    );
    wsInstance.onmessage({ data: goodBuf });
    assert.deepEqual(sentFrames[1], { type: 'frame.ack', generation: 3, sequence: 5 });
    const taken = client.takeLatestSnapshot();
    assert.ok(taken);
    assert.equal(taken.header.sequence, 5);
    assert.equal(client.takeLatestSnapshot(), null);

    // active=false closes socket without requesting a ticket; active=true asks Flutter for a fresh ticket
    client.setActive(false);
    assert.equal(wsInstance.closed, true);
    assert.equal(ticketRequests, 0);

    client.setActive(true);
    assert.equal(ticketRequests, 1);
  } finally {
    globalThis.window = prevWindow;
    globalThis.WebSocket = prevWS;
  }
});

runTest('CMY mixer, wheel2 filter, and shutter modes 0-4 resolve deterministically', () => {
  const model = {
    id: 'cmy1',
    name: 'CMY Spot',
    category: 'moving_head',
    size: [0.3, 0.45, 0.3],
    panRangeDeg: 540,
    tiltRangeDeg: 270,
    minBeamDeg: 8,
    maxBeamDeg: 30,
    maxFlux: 15000,
    rangeM: 18,
    castsShadow: true,
    throwsLight: true,
    pixelCount: 1,
    mixer: 'cmy',
    source: 'ofl',
    wheel1: [{ id: 1, colorA: [1, 1, 1], colorB: [1, 1, 1], splitMix: 0 }],
    wheel2: [{ id: 3, colorA: [1, 0.5, 0.5], colorB: [1, 0.5, 0.5], splitMix: 0 }],
  };
  const baseRec = {
    slotIndex: 0,
    flags: protocol.FLAG_USABLE_DMX,
    panDeg: 0,
    tiltDeg: 0,
    dimmer: 1.0,
    c0: 0.0, // C=0 -> R=1
    c1: 1.0, // M=1 -> G=0
    c2: 1.0, // Y=1 -> B=0
    white: 0,
    amber: 0,
    uv: 0,
    beamAngleDeg: 12,
    wheel1Id: 1,
    wheel2Id: 3,
    shutterMode: 0,
    strobeRateHz: 0,
    openDuty: 0.5,
    shutterAnchorMs: 0,
  };

  const openSt = protocol.resolveFixtureRecordToState(baseRec, model, 500);
  assert.deepEqual(openSt.colorA, [1, 0, 0]);
  assert.equal(openSt.strobeOn, true);

  const closedSt = protocol.resolveFixtureRecordToState({ ...baseRec, shutterMode: 1 }, model, 500);
  assert.equal(closedSt.strobeOn, false);

  const pulseSt = protocol.resolveFixtureRecordToState(
    { ...baseRec, shutterMode: 3, strobeRateHz: 2, shutterAnchorMs: 0 },
    model,
    250 // half-cycle peak
  );
  assert.equal(pulseSt.strobeOn, true);
  assert.ok(pulseSt.dimmer > 0.9);

  const randSt = protocol.resolveFixtureRecordToState(
    { ...baseRec, shutterMode: 4, strobeRateHz: 8, openDuty: 0.5, shutterAnchorMs: 0 },
    model,
    300
  );
  assert.equal(typeof randSt.strobeOn, 'boolean');
});

runTest('FixtureRig obeys canonical HUNG orientation (rotation-only, never infers from mount)', () => {
  const rig = new rigMod.FixtureRig(null);
  rig.loadFixtures([
    {
      fixtureId: 'hung_head',
      member: 0,
      name: 'Hung Head',
      category: 'moving_head',
      position: [0, 3.5, 0],
      rotation: [0, 0, 0, 1], // identity -> beam straight DOWN (-Y)
      mount: 'world',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 8,
      maxBeamDeg: 28,
      maxFlux: 14,
      rangeM: 16,
      castsShadow: true,
      throwsLight: true,
    },
    {
      fixtureId: 'floor_up',
      member: 0,
      name: 'Floor Uplight',
      category: 'uplight',
      position: [0, 0, 0],
      rotation: [1, 0, 0, 0], // 180 deg turn about local X -> beam straight UP (+Y)
      mount: 'world',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 38,
      maxBeamDeg: 38,
      maxFlux: 8,
      rangeM: 6,
      castsShadow: false,
      throwsLight: true,
    },
  ]);

  const hung = rig.byKey.get('hung_head:0');
  const floor = rig.byKey.get('floor_up:0');
  assert.ok(hung && floor);

  // Neutral pan=0, tilt=0: hung beam points (0, -1, 0); floor rotX(PI) beam points (0, +1, 0)
  assert.ok(Math.abs(hung.worldDir.x) < 1e-4);
  assert.ok(Math.abs(hung.worldDir.y - -1) < 1e-4);
  assert.ok(Math.abs(hung.worldDir.z) < 1e-4);

  assert.ok(Math.abs(floor.worldDir.x) < 1e-4);
  assert.ok(Math.abs(floor.worldDir.y - 1) < 1e-4);
  assert.ok(Math.abs(floor.worldDir.z) < 1e-4);

  // Positive tilt (+90 deg) swings hung beam toward local +Z (front)
  const states = new Map([
    [
      'hung_head:0',
      {
        ...protocol.createDefaultFixtureState(),
        panRad: 0,
        tiltRad: Math.PI * 0.5,
      },
    ],
  ]);
  rig.update(0, states, true);
  assert.ok(Math.abs(hung.worldDir.x) < 1e-4);
  assert.ok(Math.abs(hung.worldDir.y) < 1e-4);
  assert.ok(Math.abs(hung.worldDir.z - 1) < 1e-4);

  rig.dispose();
});

runTest('computeBeamCollimationGain concentrates flux monotonically for tight zoom beams', () => {
  const tight2 = stageLightMod.computeBeamCollimationGain((2 * Math.PI) / 360); // 2 deg full
  const tight4 = stageLightMod.computeBeamCollimationGain((4 * Math.PI) / 360); // 4 deg full
  const spot18 = stageLightMod.computeBeamCollimationGain((18 * Math.PI) / 360); // 18 deg full
  const wash45 = stageLightMod.computeBeamCollimationGain((45 * Math.PI) / 360); // 45 deg full

  assert.ok(tight2 > tight4, '2 deg beam should have higher collimation gain than 4 deg');
  assert.ok(tight4 > spot18, '4 deg beam should have higher collimation gain than 18 deg');
  assert.ok(Math.abs(spot18 - 1.0) < 0.02, '18 deg reference beam should be ~1.0x');
  assert.ok(wash45 < spot18, '45 deg wash should have lower collimation gain than 18 deg');
  assert.ok(tight2 <= 3.2 && wash45 >= 0.42);
});

runTest('computePrismFacetDirections builds exact circular and linear multi-shaft splits', () => {
  const dir = [0, -1, 0];
  const right = [1, 0, 0];
  const spreadRad = (12 * Math.PI) / 180;

  // Off -> single original shaft
  const single = beamsMod.computePrismFacetDirections(dir, right, 1, spreadRad, 0, false);
  assert.equal(single.length, 1);
  assert.deepEqual(single[0].dir, dir);

  // 8-facet circular prism: 8 unit directions, symmetric ring at exact spreadRad from dir
  const circ = beamsMod.computePrismFacetDirections(dir, right, 8, spreadRad, 0, false);
  assert.equal(circ.length, 8);
  let sumX = 0;
  let sumZ = 0;
  for (const fb of circ) {
    const len = Math.hypot(fb.dir[0], fb.dir[1], fb.dir[2]);
    assert.ok(Math.abs(len - 1) < 1e-5);
    // Dot with (0, -1, 0) equals cos(spreadRad)
    const cosAngle = -fb.dir[1];
    assert.ok(Math.abs(cosAngle - Math.cos(spreadRad)) < 1e-4);
    // Right is orthonormal to dir
    const dotDR = fb.dir[0] * fb.right[0] + fb.dir[1] * fb.right[1] + fb.dir[2] * fb.right[2];
    assert.ok(Math.abs(dotDR) < 1e-4);
    sumX += fb.dir[0];
    sumZ += fb.dir[2];
  }
  assert.ok(Math.abs(sumX) < 1e-5 && Math.abs(sumZ) < 1e-5, 'Circular prism facets must sum symmetrically');

  // 6-facet linear prism along X (angleRad = 0): coplanar (z=0), endpoints at +/- spreadRad
  const lin = beamsMod.computePrismFacetDirections(dir, right, 6, spreadRad, 0, true);
  assert.equal(lin.length, 6);
  for (const fb of lin) {
    assert.ok(Math.abs(fb.dir[2]) < 1e-5, 'Linear prism at angle 0 stays in XY plane');
  }
  assert.ok(Math.abs(-lin[0].dir[1] - Math.cos(spreadRad)) < 1e-4);
  assert.ok(Math.abs(-lin[5].dir[1] - Math.cos(spreadRad)) < 1e-4);
  assert.ok(Math.abs(lin[0].dir[0] + lin[5].dir[0]) < 1e-5, 'Linear prism endpoints are symmetric');
});

runTest('binary snapshot encodes/decodes optional prism bytes 49-51 while preserving v1 zero default', () => {
  const buf = protocol.encodeBinarySnapshot(
    { flags: 0, sequence: 9, clockMs: 1500, generation: 1, patchRevision: 1 },
    [
      {
        flags: protocol.FLAG_USABLE_DMX,
        panDeg: 0,
        tiltDeg: 30,
        dimmer: 1.0,
        c0: 1,
        c1: 1,
        c2: 1,
        white: 0,
        amber: 0,
        uv: 0,
        beamAngleDeg: 2.5,
        wheel1Id: protocol.WHEEL_NONE_ID,
        wheel2Id: protocol.WHEEL_NONE_ID,
        shutterMode: 0,
        strobeRateHz: 0,
        openDuty: 1,
        shutterAnchorMs: 0,
        prismFacets: 6,
        prismLinear: true,
        prismSpreadDeg: 14.5,
        prismRpm: -12,
      },
      {
        flags: protocol.FLAG_USABLE_DMX,
        panDeg: 0,
        tiltDeg: 0,
        dimmer: 1.0,
        c0: 1,
        c1: 1,
        c2: 1,
        white: 0,
        amber: 0,
        uv: 0,
        beamAngleDeg: 20,
        wheel1Id: protocol.WHEEL_NONE_ID,
        wheel2Id: protocol.WHEEL_NONE_ID,
        shutterMode: 0,
        strobeRateHz: 0,
        openDuty: 1,
        shutterAnchorMs: 0,
      },
    ]
  );

  const decoded = protocol.decodeBinarySnapshot(buf);
  assert.ok(decoded);
  const st0 = protocol.resolveFixtureRecordToState(decoded.records[0], undefined, 1500);
  assert.equal(st0.prismFacets, 6);
  assert.equal(st0.prismLinear, true);
  assert.ok(Math.abs((st0.prismSpread * 180) / Math.PI - 14.5) < 0.01);
  assert.equal(st0.prismRpm, -12);
  assert.ok(Math.abs((st0.zoomRad * 180) / Math.PI - 2.5) < 0.01, 'Tight 2.5 deg zoom preserved');

  // Legacy record with zeroed bytes 49-51 stays neutral
  const dv = new DataView(buf);
  assert.equal(dv.getUint8(32 + 64 + 49), 0);
  assert.equal(dv.getUint8(32 + 64 + 50), 0);
  assert.equal(dv.getInt8(32 + 64 + 51), 0);
  const st1 = protocol.resolveFixtureRecordToState(decoded.records[1], undefined, 1500);
  assert.equal(st1.prismFacets, 1);
  assert.equal(st1.prismLinear, false);
  assert.equal(st1.prismSpread, 0);
});

// Automatically validate Codex's shared golden files when present in repo or sibling worktree
const goldenCandidates = [
  path.resolve(rootDir, '../packages/sx_engine/test/viz_golden'),
  'C:/Users/m4lse/sx-viz-p1-engine/flutter/packages/sx_engine/test/viz_golden',
];
const goldenDir = goldenCandidates.find((p) => fs.existsSync(p));
if (goldenDir) {
  runTest(`golden files in ${goldenDir} match expected.json byte-for-byte`, () => {
    const sceneRaw = JSON.parse(
      fs.readFileSync(path.join(goldenDir, 'scene.json'), 'utf8')
    );
    const expected = JSON.parse(
      fs.readFileSync(path.join(goldenDir, 'expected.json'), 'utf8')
    );
    const binRaw = fs.readFileSync(path.join(goldenDir, 'frame.bin'));
    const ab = binRaw.buffer.slice(
      binRaw.byteOffset,
      binRaw.byteOffset + binRaw.byteLength
    );

    const adapted = protocol.adaptSceneEnvelope(sceneRaw);
    assert.equal(adapted.fixtures.length, expected.records.length);
    // Physical 30000 lm normalizes cleanly into shader radiance units (~16.8)
    assert.ok(adapted.fixtures[0].maxFlux > 10 && adapted.fixtures[0].maxFlux < 25);

    const snap = protocol.decodeBinarySnapshot(ab);
    assert.ok(snap, 'Failed to decode golden frame.bin');
    assert.equal(snap.header.sequence, expected.sequence);
    assert.equal(snap.header.clockMs, expected.clockMs);
    assert.equal(snap.header.generation, expected.generation);
    assert.equal(snap.header.patchRevision, expected.patchRevision);
    assert.equal(snap.header.fixtureCount, expected.records.length);

    for (let i = 0; i < expected.records.length; i++) {
      const exp = expected.records[i];
      const rec = snap.records[i];
      assert.equal(rec.flags, exp.flags);
      assert.equal(rec.panDeg, exp.panDeg);
      assert.equal(rec.tiltDeg, exp.tiltDeg);
      assert.equal(rec.dimmer, exp.dimmer);
      assert.deepEqual(
        [rec.c0, rec.c1, rec.c2, rec.white, rec.amber, rec.uv],
        exp.mix
      );
      assert.equal(rec.beamAngleDeg, exp.beamDeg);
      assert.equal(rec.wheel1Id, exp.wheel1);
      assert.equal(rec.wheel2Id, exp.wheel2);
      assert.equal(rec.shutterMode, exp.shutter);
      assert.equal(rec.strobeRateHz, exp.rateHz);
      assert.equal(rec.openDuty, exp.duty);
      assert.equal(rec.shutterAnchorMs, exp.anchorMs);

      const fx = adapted.fixtures[i];
      const model = fx.modelId ? adapted.modelsById?.get(fx.modelId) : undefined;
      const st = protocol.resolveFixtureRecordToState(
        rec,
        model,
        snap.header.clockMs
      );
      if ((exp.flags & protocol.FLAG_HIDDEN_BY_RIG) !== 0) {
        assert.equal(st.dimmer, 0);
        assert.equal(st.strobeOn, false);
      } else {
        assert.equal(st.dimmer, exp.dimmer);
        assert.equal(st.splitMix, 0.5);
      }
    }
  });
} else {
  console.log('INFO: viz_golden directory not present yet; golden test skipped');
}

runTest('pickAutoTier picks Balanced/Ultra on desktop GPUs even in shorter embedded panes, and Lite on phones/weak GPUs', () => {
  const desktopUa =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36';
  const iphoneUa =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148';

  const radeonProCaps = {
    webgl2: true,
    renderer: 'ANGLE (AMD, AMD Radeon Pro 5500M Direct3D11 vs_5_0 ps_5_0)',
    maxTextureUnits: 16,
    maxTextureSize: 16384,
    maxAnisotropy: 16,
    halfFloatRenderTarget: true,
  };
  const intelIrisCaps = {
    webgl2: true,
    renderer: 'ANGLE (Intel, Intel(R) Iris(R) Xe Graphics Direct3D11 vs_5_0 ps_5_0)',
    maxTextureUnits: 16,
    maxTextureSize: 16384,
    maxAnisotropy: 16,
    halfFloatRenderTarget: true,
  };
  const softwareCaps = {
    webgl2: true,
    renderer: 'Google SwiftShader',
    maxTextureUnits: 16,
    maxTextureSize: 8192,
    maxAnisotropy: 1,
    halfFloatRenderTarget: true,
  };

  // Embedded desktop 3D tab pane (860x540 -> height < 620 must NOT drop a laptop GPU to Lite!)
  assert.equal(
    qualityMod.pickAutoTier(radeonProCaps, {
      userAgent: desktopUa,
      viewportWidth: 860,
      viewportHeight: 540,
      screenWidth: 1920,
      screenHeight: 1080,
      coarsePointer: false,
    }),
    'ultra'
  );
  assert.equal(
    qualityMod.pickAutoTier(intelIrisCaps, {
      userAgent: desktopUa,
      viewportWidth: 860,
      viewportHeight: 540,
      screenWidth: 1920,
      screenHeight: 1080,
      coarsePointer: false,
    }),
    'balanced'
  );

  // Phone viewport (390x844) or mobile UA -> Lite
  assert.equal(
    qualityMod.pickAutoTier(radeonProCaps, {
      userAgent: desktopUa,
      viewportWidth: 390,
      viewportHeight: 844,
    }),
    'lite'
  );
  assert.equal(
    qualityMod.pickAutoTier(intelIrisCaps, {
      userAgent: iphoneUa,
      viewportWidth: 844,
      viewportHeight: 390,
      coarsePointer: true,
    }),
    'lite'
  );

  // Software GPU or missing half-float render target -> Lite
  assert.equal(
    qualityMod.pickAutoTier(softwareCaps, {
      userAgent: desktopUa,
      viewportWidth: 1400,
      viewportHeight: 900,
    }),
    'lite'
  );
  assert.equal(
    qualityMod.pickAutoTier(
      { ...radeonProCaps, halfFloatRenderTarget: false },
      { userAgent: desktopUa, viewportWidth: 1400, viewportHeight: 900 }
    ),
    'lite'
  );
});

runTest('FixtureRig builds distinct procedural models for all categories with working pan/tilt pivots and glowing lenses', () => {
  const rig = new rigMod.FixtureRig(null);
  const categories = ['moving_head', 'wash', 'uplight', 'strobe', 'pixel_bar'];
  rig.loadFixtures(
    categories.map((category, i) => ({
      fixtureId: `fx_${category}`,
      member: 0,
      name: `Test ${category}`,
      category,
      position: [i * 1.5, 3.2, 0],
      rotation: [0, 0, 0, 1],
      mount: 'world',
      panRangeDeg: category === 'moving_head' || category === 'wash' ? 540 : 0,
      tiltRangeDeg: category === 'moving_head' || category === 'wash' ? 270 : 0,
      minBeamDeg: 5,
      maxBeamDeg: 36,
      maxFlux: 14,
      rangeM: 16,
      castsShadow: true,
      throwsLight: true,
      pixelCount: category === 'pixel_bar' ? 8 : 1,
    }))
  );

  assert.equal(rig.fixtures.length, 5);
  const mh = rig.byKey.get('fx_moving_head:0');
  const wash = rig.byKey.get('fx_wash:0');
  const bar = rig.byKey.get('fx_pixel_bar:0');
  assert.ok(mh && wash && bar);
  assert.equal(bar.pixelMaterials.length, 8);
  assert.equal(mh.selectionOutline.visible, false);

  // Selection toggles CAD corner brackets
  rig.setSelection([{ fixtureId: 'fx_moving_head', member: 0 }]);
  assert.equal(mh.selectionOutline.visible, true);
  assert.equal(wash.selectionOutline.visible, false);

  // Verify pan=90 deg + tilt=90 deg swings beam from -Y toward +X
  const states = new Map([
    [
      'fx_moving_head:0',
      {
        ...protocol.createDefaultFixtureState(),
        panRad: Math.PI * 0.5,
        tiltRad: Math.PI * 0.5,
        dimmer: 1.0,
        colorA: [0.1, 0.9, 1.0],
      },
    ],
    [
      'fx_wash:0',
      {
        ...protocol.createDefaultFixtureState(),
        dimmer: 0.0,
      },
    ],
  ]);
  rig.update(0, states, true);
  assert.ok(Math.abs(mh.worldDir.x - 1) < 1e-4);
  assert.ok(Math.abs(mh.worldDir.y) < 1e-4);
  assert.ok(Math.abs(mh.worldDir.z) < 1e-4);
  // Lit lens glows brightly in HDR (>1), unlit lens holds subtle dark glass tint (<0.15)
  assert.ok(mh.lensMaterial.color.b > 2.0);
  assert.ok(wash.lensMaterial.color.b < 0.15 && wash.lensMaterial.color.b > 0.02);

  rig.dispose();
});

runTest('bridge validates haze density presets (off, light, medium, heavy) and numeric haze', () => {
  const byPreset = bridge.validateInboundMessage({
    type: 'view.options',
    hazePreset: 'heavy',
  });
  assert.deepEqual(byPreset, {
    type: 'view.options',
    hazePreset: 'heavy',
    haze: protocol.HAZE_PRESET_VALUES.heavy,
  });

  const byStr = bridge.validateInboundMessage({
    type: 'view.options',
    haze: 'light',
  });
  assert.deepEqual(byStr, {
    type: 'view.options',
    hazePreset: 'light',
    haze: protocol.HAZE_PRESET_VALUES.light,
  });

  assert.equal(protocol.hazeValueToPreset(0), 'off');
  assert.equal(protocol.hazeValueToPreset(0.22), 'light');
  assert.equal(protocol.hazeValueToPreset(0.56), 'medium');
  assert.equal(protocol.hazeValueToPreset(0.96), 'heavy');
});

runTest('AimTool solveHungAimAngles aims hung and wall-mounted fixtures accurately at 3D targets', () => {
  const rig = new rigMod.FixtureRig(null);
  const s = Math.SQRT1_2;
  rig.loadFixtures([
    {
      fixtureId: 'hung_1',
      member: 0,
      name: 'Hung 1',
      category: 'moving_head',
      position: [0, 3.6, 3.6],
      rotation: [0, 0, 0, 1],
      mount: 'world',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 5,
      maxBeamDeg: 28,
      maxFlux: 16,
      rangeM: 18,
      castsShadow: true,
      throwsLight: true,
    },
    {
      fixtureId: 'wall_left',
      member: 0,
      name: 'Wall Left',
      category: 'moving_head',
      position: [-8.5, 3.6, 0],
      rotation: [0, s, 0, s], // rotated +90 deg around Y (faces +X)
      mount: 'world',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 5,
      maxBeamDeg: 28,
      maxFlux: 16,
      rangeM: 25,
      castsShadow: true,
      throwsLight: true,
    },
  ]);

  const target = [2.4, 1.2, -1.5];
  const hung = rig.byKey.get('hung_1:0');
  const wall = rig.byKey.get('wall_left:0');
  const sHung = aimMod.solveHungAimAngles(hung.spec.position, hung.spec.rotation, target);
  const sWall = aimMod.solveHungAimAngles(wall.spec.position, wall.spec.rotation, target);
  assert.equal(sHung.inRange, true);
  assert.equal(sWall.inRange, true);

  rig.update(
    0,
    new Map([
      ['hung_1:0', { ...protocol.createDefaultFixtureState(), panRad: sHung.panRad, tiltRad: sHung.tiltRad }],
      ['wall_left:0', { ...protocol.createDefaultFixtureState(), panRad: sWall.panRad, tiltRad: sWall.tiltRad }],
    ]),
    true
  );

  // Verify solved worldDir points straight from fixture origin to target
  for (const fx of [hung, wall]) {
    const dx = target[0] - fx.spec.position[0];
    const dy = target[1] - fx.spec.position[1];
    const dz = target[2] - fx.spec.position[2];
    const len = Math.hypot(dx, dy, dz);
    const dot =
      (dx / len) * fx.worldDir.x +
      (dy / len) * fx.worldDir.y +
      (dz / len) * fx.worldDir.z;
    assert.ok(dot > 0.999, `Expected aimed beam dot > 0.999, got ${dot}`);
  }

  // Validate aim.set and tool.set='aim' bridge messages
  assert.deepEqual(bridge.validateInboundMessage({ type: 'tool.set', tool: 'aim' }), {
    type: 'tool.set',
    tool: 'aim',
  });
  assert.deepEqual(
    bridge.validateInboundMessage({
      type: 'aim.set',
      enabled: true,
      target: [1, 0, 2],
      aimPath: '/api/viz/aim',
    }),
    {
      type: 'aim.set',
      enabled: true,
      target: [1, 0, 2],
      aimPath: '/api/viz/aim',
    }
  );
  assert.equal(aimMod.classifyAimSurface('FrontWall', [0, 0, -1]), 'wall');
  assert.equal(aimMod.classifyAimSurface('DanceFloor', [0, 1, 0]), 'floor');
  assert.equal(aimMod.classifyAimSurface('DefaultStage', [0, 1, 0]), 'stage');

  rig.dispose();
});

runTest('V3 photometric optics: iris, frost, hard vs soft edge, and FLAG_HAS_OPTICS binary codec', () => {
  const halfZoom = (16 * Math.PI) / 180 / 2;
  const hardOpen = stageLightMod.computePhotometricBeamOptics(halfZoom, 1.0, 0.0, 0.0, 0.0, 0.08, 16.0);
  const irisClosed = stageLightMod.computePhotometricBeamOptics(halfZoom, 0.25, 0.0, 0.0, 0.0, 0.08, 16.0);
  const frosted = stageLightMod.computePhotometricBeamOptics(halfZoom, 1.0, 0.85, 0.1, 0.0, 0.08, 16.0);
  const softEdge = stageLightMod.computePhotometricBeamOptics(halfZoom, 1.0, 0.0, 0.95, 0.0, 0.08, 16.0);

  // Iris shrinks both outer cone and exit lens radius while reducing flux cleanly
  assert.ok(irisClosed.outerHalfRad < hardOpen.outerHalfRad * 0.55);
  assert.ok(irisClosed.effectiveLensRadiusM < hardOpen.effectiveLensRadiusM * 0.65);
  assert.ok(irisClosed.beamIntensity < hardOpen.beamIntensity);

  // Frost widens scatter cone, boosts edgeSoftness and focusLod, and reduces collimation gain
  assert.ok(frosted.outerHalfRad > hardOpen.outerHalfRad + 0.12);
  assert.ok(frosted.edgeSoftness > 0.75);
  assert.ok(frosted.focusLod > hardOpen.focusLod + 2.5);
  assert.ok(frosted.collimationGain < hardOpen.collimationGain);

  // Hard edge holds crisp inner/outer ratio (>0.9), soft edge feathers deeply (<0.3)
  assert.ok(hardOpen.innerHalfRad / hardOpen.outerHalfRad > 0.9);
  assert.ok(softEdge.innerHalfRad / softEdge.outerHalfRad < 0.3);

  // Binary round-trip with FLAG_HAS_OPTICS vs legacy v1 zero-default
  const buf = protocol.encodeBinarySnapshot(
    { flags: 0, sequence: 11, clockMs: 1200, generation: 2, patchRevision: 3 },
    [
      {
        flags: protocol.FLAG_USABLE_DMX | protocol.FLAG_HAS_DIMMER,
        panDeg: 0,
        tiltDeg: 10,
        dimmer: 1,
        c0: 1,
        c1: 1,
        c2: 1,
        white: 0,
        amber: 0,
        uv: 0,
        beamAngleDeg: 18,
        wheel1Id: 65535,
        wheel2Id: 65535,
        shutterMode: 0,
        strobeRateHz: 0,
        openDuty: 1,
        shutterAnchorMs: 0,
      },
      {
        flags: protocol.FLAG_USABLE_DMX | protocol.FLAG_HAS_DIMMER,
        panDeg: 0,
        tiltDeg: 10,
        dimmer: 1,
        c0: 1,
        c1: 1,
        c2: 1,
        white: 0,
        amber: 0,
        uv: 0,
        beamAngleDeg: 18,
        wheel1Id: 65535,
        wheel2Id: 65535,
        shutterMode: 0,
        strobeRateHz: 0,
        openDuty: 1,
        shutterAnchorMs: 0,
        iris: 0.35,
        frost: 0.7,
        beamEdge: 0.85,
      },
    ]
  );

  const decoded = protocol.decodeBinarySnapshot(buf);
  assert.ok(decoded && decoded.records.length === 2);
  // Legacy record has FLAG_HAS_OPTICS unset
  assert.equal((decoded.records[0].flags & protocol.FLAG_HAS_OPTICS), 0);
  assert.equal(decoded.records[0].iris, undefined);
  // Extended optics record round-trips accurately
  assert.notEqual((decoded.records[1].flags & protocol.FLAG_HAS_OPTICS), 0);
  assert.ok(Math.abs(decoded.records[1].iris - 0.35) < 0.01);
  assert.ok(Math.abs(decoded.records[1].frost - 0.7) < 0.01);
  assert.ok(Math.abs(decoded.records[1].beamEdge - 0.85) < 0.01);

  const resolved = protocol.resolveFixtureRecordToState(decoded.records[1], undefined, 1200);
  assert.ok(Math.abs(resolved.iris - 0.35) < 0.01);
  assert.ok(Math.abs(resolved.frost - 0.7) < 0.01);
  assert.ok(Math.abs(resolved.beamEdge - 0.85) < 0.01);

  const peopleOpt = bridge.validateInboundMessage({
    type: 'view.options',
    showPeople: false,
  });
  assert.deepEqual(peopleOpt, { type: 'view.options', showPeople: false });
});

runTest('V4 FlythroughRig Catmull-Rom paths, presentation orbit, chunked export, and bridge validation', () => {
  const keys = [
    { position: [-6, 3.0, -8], target: [0, 1.4, 2], fovDeg: 50, durationSec: 2.0 },
    { position: [0, 2.2, -5], target: [0, 1.5, 4], fovDeg: 46, durationSec: 2.0 },
    { position: [6, 3.0, -8], target: [0, 1.4, 2], fovDeg: 50, durationSec: 2.0 },
  ];
  const p0 = flyMod.evaluateFlythroughPath(keys, 0, false);
  const pMid = flyMod.evaluateFlythroughPath(keys, 2.0, false);
  const pEnd = flyMod.evaluateFlythroughPath(keys, 4.5, false);
  assert.ok(p0 && pMid && pEnd);
  assert.ok(Math.abs(p0.position[0] - -6) < 1e-4);
  assert.ok(Math.abs(pMid.position[0] - 0) < 1e-4);
  assert.ok(Math.abs(pMid.fovDeg - 46) < 1e-4);
  assert.equal(pEnd.finished, true);
  assert.ok(Math.abs(pEnd.position[0] - 6) < 1e-4);

  // Looping path never finishes and smoothly wraps
  const pLoop = flyMod.evaluateFlythroughPath(keys, 5.0, true);
  assert.ok(pLoop && pLoop.finished === false);

  // Presentation orbit stays bounded inside room
  const bounds = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const orbA = flyMod.evaluatePresentationOrbit(bounds, 0);
  const orbB = flyMod.evaluatePresentationOrbit(bounds, 5.0);
  assert.ok(orbA.position[1] > 1.0 && orbA.position[1] < bounds.maxY);
  assert.ok(Math.hypot(orbA.position[0] - orbB.position[0], orbA.position[2] - orbB.position[2]) > 2.0);

  // Chunked WKWebView export splits base64 losslessly
  const payload = 'A'.repeat(1200) + 'B'.repeat(800);
  const chunks = recMod.splitBase64IntoExportChunks('vid-1', 'video', 'video/webm', 'test.webm', 1500, payload, 500);
  assert.equal(chunks.length, 4);
  assert.equal(chunks.map((c) => c.dataBase64).join(''), payload);
  assert.equal(chunks[3].chunkIndex, 3);
  assert.equal(chunks[3].chunkCount, 4);

  // Bridge validates media + path + presentation messages
  assert.deepEqual(bridge.validateInboundMessage({ type: 'media.snapshot' }), { type: 'media.snapshot' });
  assert.deepEqual(bridge.validateInboundMessage({ type: 'media.record', action: 'start', fps: 30 }), {
    type: 'media.record',
    action: 'start',
    fps: 30,
  });
  assert.deepEqual(bridge.validateInboundMessage({ type: 'view.presentation', enabled: true }), {
    type: 'view.presentation',
    enabled: true,
  });
  const pathMsg = bridge.validateInboundMessage({
    type: 'camera.path',
    action: 'setKeys',
    keys: [
      { position: [1, 2, 3], target: [0, 1, 0], durationSec: 2.5 },
      { position: [-1, 2, 3], target: [0, 1, 0], durationSec: 2.5 },
    ],
    loop: true,
  });
  assert.ok(pathMsg && pathMsg.type === 'camera.path' && pathMsg.keys.length === 2);
});

runTest('I1b integration: V1 sACN/Art-Net/player source names and Codex aim.dart request contract', () => {
  // Verify Codex POST /api/viz/aim request shape (omits fixtures when empty to use /api/viz/selection)
  const withFx = aimMod.serializeAimRequest([1, 0, 2], [{ fixtureId: 'h1', member: 0 }], true, 'v1', 'r1');
  assert.deepEqual(withFx, {
    version: 1,
    target: [1, 0, 2],
    commit: true,
    venueId: 'v1',
    rigId: 'r1',
    fixtures: [{ fixtureId: 'h1', member: 0 }],
  });
  const sharedSel = aimMod.serializeAimRequest([1, 0, 2], [], false, 'v1', null);
  assert.equal('fixtures' in sharedSel, false);
  assert.equal(sharedSel.commit, false);

  // Verify VizStreamClient derives V1 input source names (sacn, artnet, player) from engine status frames
  const prevWindow = globalThis.window;
  const prevWS = globalThis.WebSocket;
  let wsInstance = null;
  const statuses = [];
  class MockWebSocket {
    static OPEN = 1;
    constructor(url) {
      this.url = url;
      this.readyState = 1;
      wsInstance = this;
    }
    send() {}
    close() { this.readyState = 3; }
  }
  globalThis.window = {
    location: { origin: 'http://127.0.0.1:47341' },
    setInterval: () => 1,
    clearInterval: () => {},
  };
  globalThis.WebSocket = MockWebSocket;
  try {
    const client = new streamMod.VizStreamClient({
      onStatus: (state, source, message) => statuses.push({ state, source, message }),
      onScene: () => {},
      onTicketNeeded: () => {},
      onError: () => {},
    });
    client.open('/api/viz/stream?ticket=t1');
    wsInstance.onopen();
    wsInstance.onmessage({ data: JSON.stringify({ type: 'hello', version: 1, source: 'player' }) });
    wsInstance.onmessage({ data: JSON.stringify({ type: 'status', state: 'live', message: 'sACN Console 1' }) });
    wsInstance.onmessage({ data: JSON.stringify({ type: 'status', state: 'live', message: 'Art-Net 192.168.1.50' }) });
    wsInstance.onmessage({ data: JSON.stringify({ type: 'status', state: 'live', message: 'SX Player' }) });
    const liveStatuses = statuses.filter((s) => s.state === 'live');
    assert.deepEqual(liveStatuses.map((s) => s.source), ['sacn', 'artnet', 'player']);
    assert.equal(liveStatuses[0].message, 'sACN Console 1');
    assert.equal(liveStatuses[1].message, 'Art-Net 192.168.1.50');
  } finally {
    globalThis.window = prevWindow;
    globalThis.WebSocket = prevWS;
  }
});

runTest('host=window ticket parsing, mock isolation, URL scrubbing, and host=dock lower auto tier', () => {
  // 1. Pop-out window with one-time ticket runs live stream, never MockShowAnimator
  const winTicket = configMod.parseVizQueryConfig(
    '?host=window&tier=ultra&ticket=0123456789abcdef01234567'
  );
  assert.equal(winTicket.host, 'window');
  assert.equal(winTicket.mock, false);
  assert.equal(winTicket.requestedTier, 'ultra');
  assert.equal(
    winTicket.initialStreamPath,
    '/api/viz/stream?ticket=0123456789abcdef01234567'
  );
  assert.equal(winTicket.standaloneHud, false);
  assert.equal(winTicket.showMediaBar, true);

  // 2. Pop-out window with encoded streamPath works and rejects cross-origin paths
  const winStreamPath = configMod.parseVizQueryConfig(
    '?host=window&streamPath=%2Fapi%2Fviz%2Fstream%3Fticket%3Ddeadbeefcafe'
  );
  assert.equal(winStreamPath.mock, false);
  assert.equal(winStreamPath.initialStreamPath, '/api/viz/stream?ticket=deadbeefcafe');

  const evilPath = configMod.parseVizQueryConfig(
    '?host=window&streamPath=https://evil.example/api/viz/stream?ticket=abc1234567'
  );
  assert.equal(evilPath.initialStreamPath, null);
  assert.equal(evilPath.mock, false);

  const protoRel = configMod.parseVizQueryConfig('?host=window&streamPath=//evil.example/ws');
  assert.equal(protoRel.initialStreamPath, null);

  // 3. Explicit mock=1 and standalone keep mock; host=window without mock never runs demo
  assert.equal(configMod.parseVizQueryConfig('?host=window').mock, false);
  assert.equal(configMod.parseVizQueryConfig('?host=window&mock=1').mock, true);
  assert.equal(configMod.parseVizQueryConfig('').mock, true);
  assert.equal(configMod.parseVizQueryConfig('?ticket=0123456789abcdef').mock, false);

  // 4. Ticket scrubbing preserves non-secret params
  const scrubbed = configMod.stripTicketFromUrl(
    'http://127.0.0.1:47351/viz/index.html?host=window&tier=ultra&ticket=0123456789abcdef'
  );
  assert.equal(scrubbed.includes('ticket'), false);
  assert.equal(scrubbed.includes('host=window'), true);
  assert.equal(scrubbed.includes('tier=ultra'), true);

  // 5. host=dock compact config (no side panels, no media bar, no mock)
  const dockCfg = configMod.parseVizQueryConfig('?host=dock');
  assert.equal(dockCfg.host, 'dock');
  assert.equal(dockCfg.mock, false);
  assert.equal(dockCfg.standaloneHud, false);
  assert.equal(dockCfg.showHazeBar, true);
  assert.equal(dockCfg.showMediaBar, false);

  // 6. host=dock lowers Auto tier (never Ultra; Balanced on medium/wide dock, Lite on small dock)
  const strongCaps = {
    webgl2: true,
    renderer: 'ANGLE (AMD, AMD Radeon Pro 5500M, D3D11)',
    maxTextureUnits: 32,
    maxTextureSize: 16384,
    maxAnisotropy: 16,
    halfFloatRenderTarget: true,
  };
  const desktopUa = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
  assert.equal(
    qualityMod.pickAutoTier(strongCaps, {
      userAgent: desktopUa,
      viewportWidth: 1280,
      viewportHeight: 800,
      host: 'window',
    }),
    'ultra'
  );
  assert.equal(
    qualityMod.pickAutoTier(strongCaps, {
      userAgent: desktopUa,
      viewportWidth: 640,
      viewportHeight: 700,
      host: 'dock',
    }),
    'balanced'
  );
  assert.equal(
    qualityMod.pickAutoTier(strongCaps, {
      userAgent: desktopUa,
      viewportWidth: 520,
      viewportHeight: 380,
      host: 'dock',
    }),
    'lite'
  );
});

runTest('G5 venue objects: ref resolution, scene.objects adaptation, crowd Lite cap, and mirror ball beam hits', () => {
  // 1. Built-in bare IDs, builtin: prefix, upload/ and file: external refs
  const dj = venueObjectsMod.resolveVenueObjectRef('dj_booth');
  assert.deepEqual(dj, {
    kind: 'builtin',
    builtinId: 'dj_booth',
    glbUrl: './assets/models/dj_booth.glb',
  });
  const ball = venueObjectsMod.resolveVenueObjectRef('mirror_ball');
  assert.deepEqual(ball, {
    kind: 'builtin',
    builtinId: 'mirror_ball',
    glbUrl: null,
  });
  const prefixed = venueObjectsMod.resolveVenueObjectRef('builtin:table_long');
  assert.deepEqual(prefixed, {
    kind: 'builtin',
    builtinId: 'table_long',
    glbUrl: null,
  });
  const upGlb = venueObjectsMod.resolveVenueObjectRef('upload/venue-arch-01.glb');
  assert.deepEqual(upGlb, {
    kind: 'external',
    format: 'gltf',
    url: '/viz/models/venue-arch-01.glb',
  });
  const upObj = venueObjectsMod.resolveVenueObjectRef('upload/custom_stage.obj');
  assert.deepEqual(upObj, {
    kind: 'external',
    format: 'obj',
    url: '/viz/models/custom_stage.obj',
  });
  const fileObj = venueObjectsMod.resolveVenueObjectRef('file:prop_02.obj');
  assert.deepEqual(fileObj, {
    kind: 'external',
    format: 'obj',
    url: '/api/viz/models/prop_02.obj',
  });

  // Strict security rejections
  assert.equal(venueObjectsMod.resolveVenueObjectRef('upload/../secret.glb'), null);
  assert.equal(venueObjectsMod.resolveVenueObjectRef('https://evil.example/x.glb'), null);
  assert.equal(venueObjectsMod.resolveVenueObjectRef('//evil.example/x.glb'), null);
  assert.equal(venueObjectsMod.resolveVenueObjectRef('upload/bad.exe'), null);

  // 2. Scene envelope adapts scene.objects with canonical modelRef and defaults
  const adapted = protocol.adaptSceneEnvelope({
    type: 'scene',
    version: 1,
    generation: 2,
    patchRevision: 1,
    scene: {
      room: { width: 18, length: 24, height: 4.5 },
      models: [],
      structures: [],
      crowdDensity: 'medium',
      objects: [
        {
          id: 'obj-ball',
          name: 'Center Mirror Ball',
          modelRef: 'mirror_ball',
          position: [0, 3.6, 0],
        },
        {
          id: 'obj-custom',
          name: 'Custom Arch',
          model: 'upload/arch_01.glb',
          position: [0, 0, 5],
          scale: [1.2, 1.2, 1.2],
          color: '#d4af37',
          visible: true,
        },
      ],
      fixtures: [],
    },
  });
  assert.equal(adapted.crowdDensity, 'medium');
  assert.equal(adapted.objects?.length, 2);
  assert.equal(adapted.objects?.[0].modelRef, 'mirror_ball');
  assert.deepEqual(adapted.objects?.[0].rotation, [0, 0, 0, 1]);
  assert.deepEqual(adapted.objects?.[0].scale, [1, 1, 1]);
  assert.equal(adapted.objects?.[0].visible, true);
  assert.equal(adapted.objects?.[1].modelRef, 'upload/arch_01.glb');
  assert.equal(adapted.objects?.[1].color, '#d4af37');

  // 3. Crowd density obeys Phone Lite <= 12 guardrail
  assert.equal(venueObjectsMod.computeCrowdCount('off', 'ultra'), 0);
  assert.ok(venueObjectsMod.computeCrowdCount('packed', 'lite') <= 12);
  assert.ok(venueObjectsMod.computeCrowdCount('packed', 'lite') >= 8);
  assert.ok(venueObjectsMod.computeCrowdCount('packed', 'ultra') >= 30);

  // 4. Mirror ball beam hit detection
  const ballPos = { x: 0, y: 3.5, z: 0 };
  const hittingSlot = {
    intensity: 14,
    rangeM: 16,
    lensRadiusM: 0.08,
    outerAngleRad: 0.22,
    colorA: [0.2, 0.7, 1.0],
    fixture: {
      worldPos: { x: 0, y: 3.5, z: 4.0 },
      worldDir: { x: 0, y: 0, z: -1 },
    },
  };
  const missingSlot = {
    intensity: 14,
    rangeM: 16,
    lensRadiusM: 0.08,
    outerAngleRad: 0.12,
    colorA: [1.0, 0.2, 0.2],
    fixture: {
      worldPos: { x: 0, y: 3.5, z: 4.0 },
      worldDir: { x: 0, y: 0, z: 1 },
    },
  };
  const hitRes = venueObjectsMod.computeMirrorBallBeamHits(ballPos, 0.28, [hittingSlot]);
  assert.ok(hitRes.totalEnergy > 0.2);
  assert.equal(hitRes.colors.length, 1);
  const missRes = venueObjectsMod.computeMirrorBallBeamHits(ballPos, 0.28, [missingSlot]);
  assert.equal(missRes.totalEnergy, 0);
  assert.equal(missRes.colors.length, 0);

  // 5. Bridge validates view.options.crowdDensity
  const crowdPresetMsg = bridge.validateInboundMessage({
    type: 'view.options',
    crowdDensity: 'packed',
  });
  assert.deepEqual(crowdPresetMsg, { type: 'view.options', crowdDensity: 'packed' });
  const crowdNumMsg = bridge.validateInboundMessage({
    type: 'view.options',
    crowdDensity: 1.5,
  });
  assert.deepEqual(crowdNumMsg, { type: 'view.options', crowdDensity: 1 });
});

runTest('G6 LED walls and screens: media URL validation, pixel-map bounce color, pattern generator, and screen.set bridge', () => {
  // 1. Media URL security validation
  assert.equal(ledMod.validateScreenMediaUrl('/viz/media/backdrop.png'), '/viz/media/backdrop.png');
  assert.equal(ledMod.validateScreenMediaUrl('./assets/backdrop.webp'), './assets/backdrop.webp');
  assert.equal(ledMod.validateScreenMediaUrl('demo://video'), 'demo://video');
  assert.equal(
    ledMod.validateScreenMediaUrl('data:image/png;base64,iVBORw0KGgo='),
    'data:image/png;base64,iVBORw0KGgo='
  );
  assert.equal(ledMod.validateScreenMediaUrl('https://evil.example/video.mp4'), null);
  assert.equal(ledMod.validateScreenMediaUrl('//evil.example/a.png'), null);
  assert.equal(ledMod.validateScreenMediaUrl('/viz/../secret.png'), null);
  assert.equal(ledMod.validateScreenMediaUrl('javascript:alert(1)'), null);

  // 2. Average RGB & luminance for room bounce illumination
  const bounce = ledMod.computeAverageRgb([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
    [1, 1, 1],
  ]);
  assert.ok(Math.abs(bounce.color[0] - 0.5) < 1e-5);
  assert.ok(Math.abs(bounce.color[1] - 0.5) < 1e-5);
  assert.ok(Math.abs(bounce.color[2] - 0.5) < 1e-5);
  assert.ok(Math.abs(bounce.luminance - 0.5) < 1e-4);

  // 3. Procedural pixel-mapped pattern generator outputs non-zero RGBA bytes + bounce sample
  const bytes = new Uint8Array(16 * 8 * 4);
  const patSample = ledMod.generatePatternPixels('spectrum', 16, 8, 1.25, bytes);
  assert.ok(patSample.luminance > 0.05);
  assert.equal(bytes[3], 255);

  // 4. SceneEnvelope adapts scene.screens cleanly
  const adapted = protocol.adaptSceneEnvelope({
    type: 'scene',
    version: 1,
    generation: 1,
    patchRevision: 1,
    scene: {
      room: { width: 18, length: 24, height: 4.5 },
      models: [],
      structures: [],
      fixtures: [],
      screens: [
        {
          id: 'main_led',
          name: 'Main LED Wall',
          position: [0, 0.5, 9.2],
          rotation: [0, 0, 0, 1],
          width: 6.0,
          height: 3.0,
          cols: 48,
          rows: 24,
          mode: 'pattern',
          pattern: 'wave',
          lightRoom: true,
        },
      ],
    },
  });
  assert.equal(adapted.screens?.length, 1);
  assert.equal(adapted.screens?.[0].width, 6.0);
  assert.equal(adapted.screens?.[0].mode, 'pattern');
  assert.equal(adapted.screens?.[0].lightRoom, true);

  // 5. Bridge validates screen.set inbound message and drops unsafe external URLs
  const validMsg = bridge.validateInboundMessage({
    type: 'screen.set',
    screenId: 'main_led',
    mode: 'video',
    mediaUrl: 'demo://video',
    brightness: 1.6,
    lightRoom: true,
  });
  assert.deepEqual(validMsg, {
    type: 'screen.set',
    screenId: 'main_led',
    mode: 'video',
    mediaUrl: 'demo://video',
    brightness: 1.6,
    lightRoom: true,
  });
  const blockedUrlMsg = bridge.validateInboundMessage({
    type: 'screen.set',
    screenId: 'main_led',
    mode: 'image',
    mediaUrl: 'https://evil.example/hack.png',
  });
  assert.equal(blockedUrlMsg.mediaUrl, undefined);
});

runTest('G8 atmosphere: hazer fixture detection, fluid haze integration, and atmosphere.set bridge validation', () => {
  // 1. Hazer fixture detection reads live DMX dimmer from haze machines only
  const fixtures = [
    { fixtureId: 'mh_1', member: 0, name: 'Hybrid Spot 1', modelId: 'spot_1' },
    { fixtureId: 'fx_hazer', member: 0, name: 'MDG ATMe Hazer', modelId: 'hazer_atme' },
    { fixtureId: 'fx_fog2', member: 0, name: 'Stage Fogger', modelId: 'antari_z' },
  ];
  const states = new Map([
    ['mh_1:0', { dimmer: 1.0 }],
    ['fx_hazer:0', { dimmer: 0.78 }],
    ['fx_fog2:0', { dimmer: 0.35 }],
  ]);
  const hazer = atmosMod.detectHazerFixtureOutput(fixtures, states);
  assert.equal(hazer.found, 2);
  assert.ok(Math.abs(hazer.output - 0.78) < 1e-5);

  // Non-hazer rig returns found=0
  const none = atmosMod.detectHazerFixtureOutput([fixtures[0]], states);
  assert.equal(none.found, 0);
  assert.equal(none.output, 0);

  // 2. Smooth haze accumulation rises faster than it dissipates
  let density = 0.1;
  for (let i = 0; i < 10; i++) {
    density = atmosMod.stepHazerDensity(density, 1.0, 0.25);
  }
  assert.ok(density > 0.5, `expected hazer rise > 0.5, got ${density}`);
  const afterPump = density;
  for (let i = 0; i < 10; i++) {
    density = atmosMod.stepHazerDensity(density, 0.0, 0.25);
  }
  assert.ok(density < afterPump && density > 0.3, `expected gentle dissipation, got ${density}`);

  // 3. Bridge validates atmosphere.set inbound message
  const msg = bridge.validateInboundMessage({
    type: 'atmosphere.set',
    hazerAuto: true,
    hazerOutput: 1.4,
    lowFog: true,
    co2: 0.85,
    sparkulars: true,
    lasers: 0.9,
    laserPattern: 'tunnel',
    laserColor: [0.1, 1.2, -0.2],
  });
  assert.deepEqual(msg, {
    type: 'atmosphere.set',
    hazerAuto: true,
    hazerOutput: 1,
    lowFog: 1,
    co2: 0.85,
    sparkulars: 1,
    lasers: 0.9,
    laserPattern: 'tunnel',
    laserColor: [0.1, 1, 0],
  });
  const badPat = bridge.validateInboundMessage({
    type: 'atmosphere.set',
    laserPattern: 'invalid',
  });
  assert.equal(badPat.laserPattern, undefined);

  // 4. Manual haze override sticks even when a live haze machine fixture is active,
  //    and explicitly re-enabling auto hands control back cleanly
  let ctrl = {
    hazerAuto: false,
    hazerManualOverride: false,
    hazerOutput: 0,
    hazerDensity: 0.1,
  };
  const liveHazer = { found: 1, output: 0.85 };
  // Initial auto pickup when live hazer fixture is detected
  ctrl = atmosMod.stepHazerControl(ctrl, liveHazer, 0.25);
  assert.equal(ctrl.hazerAuto, true);
  assert.equal(ctrl.hazerManualOverride, false);
  assert.ok(ctrl.hazerDensity > 0.1);

  // User clicks Haze Off -> explicit manual override disables hazerAuto
  ctrl = {
    ...ctrl,
    hazerAuto: false,
    hazerManualOverride: true,
    hazerDensity: 0.0,
  };
  for (let i = 0; i < 60; i++) {
    ctrl = atmosMod.stepHazerControl(ctrl, liveHazer, 1 / 30);
    assert.equal(ctrl.hazerAuto, false);
    assert.equal(ctrl.hazerManualOverride, true);
    assert.equal(ctrl.hazerDensity, 0.0);
    assert.equal(ctrl.hazeDriven, false);
  }
  assert.equal(ctrl.hazerFixtureCount, 1);
  assert.equal(ctrl.hazerOutput, 0.85);

  // User clicks Auto -> clears manual override and live hazer resumes driving haze
  ctrl = {
    ...ctrl,
    hazerAuto: true,
    hazerManualOverride: false,
  };
  for (let i = 0; i < 12; i++) {
    ctrl = atmosMod.stepHazerControl(ctrl, liveHazer, 0.25);
  }
  assert.equal(ctrl.hazerAuto, true);
  assert.ok(ctrl.hazerDensity > 0.4, `expected auto haze resume > 0.4, got ${ctrl.hazerDensity}`);

  ctrl = { ...ctrl, hazerDensity: 0 };
  let displayedHaze = 0;
  for (let i = 0; i < 30; i++) {
    ctrl = atmosMod.stepHazerControl(ctrl, { found: 1, output: 0.12 }, 1 / 30, displayedHaze);
    if (ctrl.hazeDriven) displayedHaze = ctrl.hazerDensity;
  }
  assert.ok(displayedHaze > 0.025, 'accumulates and displays small changes from a low-output hazer');
});

runTest('Merged venue scene keeps MVR model origins and promotes placed LED walls', () => {
  const scene = protocol.adaptSceneEnvelope({
    type: 'scene', version: 1, generation: 1, patchRevision: 1, sceneRevision: 1,
    scene: {
      room: { width: 18, length: 24, height: 4.5 },
      structures: [], models: [], fixtures: [],
      objects: [
        { id: 'prop', modelRef: 'upload/abc.obj', position: [1, 0, 2], scale: [0.001, 0.1, 0.1], preserveModelOrigin: true },
        { id: 'wall', modelRef: 'led_wall', position: [0, 1, 9], rotation: [0, 0, 0, 1], scale: [1.5, 1.2, 1] },
      ],
    },
  });
  const content = ledMod.resolveVenueScreens(scene.objects, scene.screens);
  assert.deepEqual(content.objects.map((obj) => obj.id), ['prop']);
  assert.equal(content.objects[0].preserveModelOrigin, true);
  assert.equal(content.objects[0].scale[0], 0.001);
  assert.equal(content.screens.length, 1);
  assert.equal(content.screens[0].objectId, 'wall');
  assert.deepEqual(content.screens[0].position, [0, 1, 9]);
  assert.equal(content.screens[0].width, 6);
  assert.equal(content.screens[0].height, 2.25 * 1.2);
  const explicit = { ...content.screens[0], mode: 'image', mediaUrl: '/viz/assets/slide.webp' };
  assert.deepEqual(ledMod.resolveVenueScreens(scene.objects, [explicit]).screens, [explicit]);
  const hidden = scene.objects.map((obj) => obj.id === 'wall' ? { ...obj, visible: false } : obj);
  assert.equal(ledMod.resolveVenueScreens(hidden, [explicit]).screens[0].visible, false);
});

runTest('G9 GDTF fixtures: modelRef validation, articulated pan/tilt pivots, beam origin, restDeg, and procedural fallback', () => {
  // 1. Strict modelRef validation (upload/<id>.glb|.gltf and /viz/models/ only)
  assert.equal(gdtfMod.resolveGdtfModelRef('upload/head_mesh.glb'), '/viz/models/head_mesh.glb');
  assert.equal(gdtfMod.resolveGdtfModelRef('upload/base.gltf'), '/viz/models/base.gltf');
  assert.equal(gdtfMod.resolveGdtfModelRef('/viz/models/yoke.glb'), '/viz/models/yoke.glb');
  assert.equal(gdtfMod.resolveGdtfModelRef('upload/../secret.glb'), null);
  assert.equal(gdtfMod.resolveGdtfModelRef('https://evil.example/head.glb'), null);
  assert.equal(gdtfMod.resolveGdtfModelRef('//evil.example/head.glb'), null);
  assert.equal(gdtfMod.resolveGdtfModelRef('upload/bad.obj'), null);

  // 2. Usable GDTF geometry detection
  assert.equal(gdtfMod.hasUsableGdtfGeometry(null), false);
  assert.equal(
    gdtfMod.hasUsableGdtfGeometry({
      name: 'Empty',
      position: [0, 0, 0],
      rotation: [0, 0, 0, 1],
      scale: [1, 1, 1],
      primitive: 'Undefined',
      children: [],
    }),
    false
  );

  // 3. Full articulated GDTF fixture tree (Base -> Yoke pan -> Head tilt -> Beam origin)
  const gdtfTree = {
    name: 'Base',
    position: [0, 0, 0],
    rotation: [0, 0, 0, 1],
    scale: [1, 1, 1],
    primitive: 'Base1_1',
    size: [0.34, 0.12, 0.28],
    children: [
      {
        name: 'Yoke',
        position: [0, -0.12, 0],
        rotation: [0, 0, 0, 1],
        scale: [1, 1, 1],
        primitive: 'Yoke',
        size: [0.36, 0.26, 0.11],
        axis: { channel: 'pan', direction: [0, 1, 0], restDeg: 0 },
        children: [
          {
            name: 'Head',
            position: [0, -0.24, 0],
            rotation: [0, 0, 0, 1],
            scale: [1, 1, 1],
            primitive: 'Head',
            size: [0.22, 0.36, 0.22],
            axis: { channel: 'tilt', direction: [1, 0, 0], restDeg: 0 },
            children: [
              {
                name: 'Beam',
                position: [0, -0.18, 0],
                rotation: [0, 0, 0, 1],
                scale: [1, 1, 1],
                size: [0.14, 0.01, 0.14],
                beamDirection: [0, -1, 0],
                children: [],
              },
            ],
          },
        ],
      },
    ],
  };

  assert.equal(gdtfMod.hasUsableGdtfGeometry(gdtfTree), true);

  const adapted = protocol.adaptSceneEnvelope({
    type: 'scene',
    version: 1,
    generation: 1,
    patchRevision: 1,
    sceneRevision: 1,
    scene: {
      venueId: 'v1',
      rigId: 'r1',
      name: 'GDTF Test',
      room: { width: 16, length: 20, height: 4.5, danceFloorWidth: 8, danceFloorLength: 8 },
      structures: [],
      models: [
        {
          id: 'm_gdtf',
          name: 'GDTF Beam 350',
          category: 'moving_head',
          size: [0.34, 0.54, 0.28],
          panRangeDeg: 540,
          tiltRangeDeg: 270,
          minBeamDeg: 4,
          maxBeamDeg: 24,
          maxFlux: 16,
          rangeM: 18,
          castsShadow: true,
          throwsLight: true,
          pixelCount: 1,
          mixer: 'cmy',
          source: 'gdtf',
          wheel1: [],
          wheel2: [],
          gdtf: { name: 'GDTF Beam 350', mode: 'Standard', geometry: gdtfTree },
        },
        {
          id: 'm_fallback',
          name: 'Legacy Mover',
          category: 'moving_head',
          size: [0.3, 0.45, 0.26],
          panRangeDeg: 540,
          tiltRangeDeg: 270,
          minBeamDeg: 6,
          maxBeamDeg: 26,
          maxFlux: 14,
          rangeM: 16,
          castsShadow: true,
          throwsLight: true,
          pixelCount: 1,
          mixer: 'rgb',
          source: 'fallback',
          wheel1: [],
          wheel2: [],
        },
      ],
      fixtures: [
        {
          fixtureId: 'fx_gdtf',
          member: 0,
          name: 'GDTF Head 1',
          modelId: 'm_gdtf',
          address: 1,
          groups: [],
          position: [0, 3.5, 2.0],
          rotation: [0, 0, 0, 1],
          placement: 'placed',
          visible: true,
        },
        {
          fixtureId: 'fx_fb',
          member: 0,
          name: 'Fallback Head 2',
          modelId: 'm_fallback',
          address: 20,
          groups: [],
          position: [2, 3.5, 2.0],
          rotation: [0, 0, 0, 1],
          placement: 'placed',
          visible: true,
        },
      ],
      focusPoints: [],
      cameras: [],
      diagnostics: [],
    },
  });

  const rig = new rigMod.FixtureRig(null);
  rig.loadFixtures(adapted.fixtures);
  const fxGdtf = rig.byKey.get('fx_gdtf:0');
  const fxFb = rig.byKey.get('fx_fb:0');
  assert.ok(fxGdtf && fxFb);
  assert.equal(fxGdtf.usingGdtf, true);
  assert.equal(fxGdtf.gdtfAxes.length, 2);
  assert.equal(fxFb.usingGdtf, false);
  assert.equal(rig.getGdtfStats().gdtfFixtureCount, 1);

  // Neutral pan=0, tilt=0 -> beam origin = (0, 3.5 - 0.12 - 0.24 - 0.18, 2.0) = (0, 2.96, 2.0), dir = (0, -1, 0)
  assert.ok(Math.abs(fxGdtf.worldPos.x - 0) < 1e-4);
  assert.ok(Math.abs(fxGdtf.worldPos.y - 2.96) < 1e-4);
  assert.ok(Math.abs(fxGdtf.worldPos.z - 2.0) < 1e-4);
  assert.ok(Math.abs(fxGdtf.worldDir.y - -1) < 1e-4);

  // Tilt +90 deg -> swings beam toward +Z front and pivots beam origin forward by +0.18m in Z
  const stTilt = new Map([
    ['fx_gdtf:0', { ...protocol.createDefaultFixtureState(), panRad: 0, tiltRad: Math.PI * 0.5, dimmer: 1 }],
  ]);
  rig.update(0, stTilt, true);
  assert.ok(Math.abs(fxGdtf.worldDir.z - 1) < 1e-4, `expected dir +Z, got ${fxGdtf.worldDir.toArray()}`);
  assert.ok(Math.abs(fxGdtf.worldPos.y - 3.14) < 1e-4);
  assert.ok(Math.abs(fxGdtf.worldPos.z - 2.18) < 1e-4);

  // Pan +90 deg + Tilt +90 deg -> swings beam toward +X
  const stPanTilt = new Map([
    ['fx_gdtf:0', { ...protocol.createDefaultFixtureState(), panRad: Math.PI * 0.5, tiltRad: Math.PI * 0.5, dimmer: 1 }],
  ]);
  rig.update(0, stPanTilt, true);
  assert.ok(Math.abs(fxGdtf.worldDir.x - 1) < 1e-4, `expected dir +X, got ${fxGdtf.worldDir.toArray()}`);
  assert.ok(Math.abs(fxGdtf.worldPos.x - 0.18) < 1e-4);

  // restDeg offset: angle == restDeg produces identity rotation
  const qRest = gdtfMod.computeAxisRotationQuaternion(
    { channel: 'tilt', direction: [1, 0, 0], restDeg: 35 },
    (35 * Math.PI) / 180,
    { setFromAxisAngle(axis, angle) { return { axis: [axis.x, axis.y, axis.z], angle }; } }
  );
  assert.ok(Math.abs(qRest.angle) < 1e-6);
});

runTest('G10 polish: tier PBR/HDRI policy (Lite skips normal maps & HDRI) and dynamic floor bounce GI', () => {
  // 1. Phone Lite policy protects WebGL2 texture units & FPS by skipping normal maps and HDRI
  const litePol = venueMatMod.getPbrAssetPolicy('lite');
  assert.equal(litePol.loadNormalMaps, false);
  assert.equal(litePol.loadHdri, false);
  const ultraPol = venueMatMod.getPbrAssetPolicy('ultra');
  assert.equal(ultraPol.loadNormalMaps, true);
  assert.equal(ultraPol.loadHdri, true);

  // 2. Dynamic floor bounce GI weights downward beams strongly and stays neutral when dark
  const darkBounce = stageLightMod.computeFloorBounceLight([]);
  assert.equal(darkBounce.energy, 0);

  const liveBounce = stageLightMod.computeFloorBounceLight([
    {
      intensity: 18,
      colorA: [0.1, 0.75, 1.0],
      colorB: [0.1, 0.75, 1.0],
      splitMix: 0,
      fixture: { worldDir: { x: 0, y: -0.95, z: 0.2 } },
    },
    {
      intensity: 14,
      colorA: [0.95, 0.2, 0.65],
      colorB: [0.95, 0.2, 0.65],
      splitMix: 0,
      fixture: { worldDir: { x: 0.2, y: -0.9, z: -0.1 } },
    },
  ]);
  assert.ok(liveBounce.energy > 0.2);
  assert.ok(liveBounce.color[2] > 0.75, `expected vivid cyan/magenta blue bounce, got ${liveBounce.color}`);
});

runTest('switching to Lite drops a normal map that finishes loading after the switch', () => {
  const priorWindow = globalThis.window;
  const priorImage = globalThis.Image;
  globalThis.window = {};
  globalThis.Image = class {};
  try {
    const assets = new venueMatMod.VenuePbrAssetCache();
    const pendingNormals = [];
    assets.texLoader.load = (url, onLoaded) => {
      if (url.endsWith('/normal.webp')) pendingNormals.push(onLoaded);
    };
    const material = { normalMap: null, normalScale: { set() {} } };
    const options = { repeatX: 1, repeatY: 1 };
    assets.applyToMaterial(material, 'wall_acoustic_fabric', 'balanced', options);
    assets.applyToMaterial(material, 'wall_acoustic_fabric', 'lite', options);
    assert.equal(pendingNormals.length, 1);
    const normal = { repeat: { set() {} } };
    pendingNormals[0](normal);
    assert.equal(material.normalMap, null);
    assets.applyToMaterial(material, 'wall_acoustic_fabric', 'balanced', options);
    assert.equal(material.normalMap, normal);
  } finally {
    if (priorWindow === undefined) delete globalThis.window;
    else globalThis.window = priorWindow;
    if (priorImage === undefined) delete globalThis.Image;
    else globalThis.Image = priorImage;
  }
});

runTest('G11 polish: multi-bounce wall radiosity, prism chromatic dispersion, and presentation DoF/motion blur', () => {
  // 1. Multi-bounce diffuse wall/drape radiosity separates left, right, and front wall colors
  const darkWall = stageLightMod.computeWallRadiosity([], 18, 24);
  assert.equal(darkWall.leftEnergy, 0);
  assert.equal(darkWall.rightEnergy, 0);
  assert.equal(darkWall.frontEnergy, 0);

  const wallRad = stageLightMod.computeWallRadiosity(
    [
      {
        intensity: 16,
        colorA: [0.1, 0.45, 1.0],
        colorB: [0.1, 0.45, 1.0],
        splitMix: 0,
        fixture: { worldPos: { x: -8.6, y: 0.2, z: 0 }, worldDir: { x: -0.1, y: 0.95, z: 0 } },
      },
      {
        intensity: 16,
        colorA: [1.0, 0.18, 0.55],
        colorB: [1.0, 0.18, 0.55],
        splitMix: 0,
        fixture: { worldPos: { x: 8.6, y: 0.2, z: 0 }, worldDir: { x: 0.1, y: 0.95, z: 0 } },
      },
      {
        intensity: 14,
        colorA: [1.0, 0.72, 0.2],
        colorB: [1.0, 0.72, 0.2],
        splitMix: 0,
        fixture: { worldPos: { x: 0, y: 0.3, z: 11.4 }, worldDir: { x: 0, y: 0.92, z: 0.25 } },
      },
    ],
    18,
    24
  );
  assert.ok(wallRad.leftEnergy > 0.2 && wallRad.leftColor[2] > 0.9, 'left wall should bounce blue');
  assert.ok(wallRad.rightEnergy > 0.2 && wallRad.rightColor[0] > 0.9, 'right wall should bounce magenta-red');
  assert.ok(wallRad.frontEnergy > 0.15 && wallRad.frontColor[0] > 0.9 && wallRad.frontColor[1] > 0.65, 'front drape should bounce warm gold');

  // 2. Prism chromatic dispersion separates outer (warm) vs inner (cool) spectral edges cleanly
  const outerDisp = beamsMod.computePrismDispersionRgb(1.0, 3, 0.1);
  const innerDisp = beamsMod.computePrismDispersionRgb(-1.0, 3, 0.1);
  const softWashDisp = beamsMod.computePrismDispersionRgb(1.0, 1, 0.95);
  assert.ok(outerDisp[0] > outerDisp[2] + 0.25, 'outer prism rim shifts warm red');
  assert.ok(innerDisp[2] > innerDisp[0] + 0.25, 'inner prism rim shifts cool blue-violet');
  assert.ok(Math.abs(softWashDisp[0] - softWashDisp[2]) < 0.08, 'soft wash suppresses chromatic fringe');

  // 3. Presentation/Flythrough DoF + motion blur tier guardrails (Lite = zero cost, Ultra = full)
  const liteCin = postMod.computeCinematicPostParams(true, 8.0, [0.05, 0.02], 'lite');
  assert.equal(liteCin.dofStrength, 0);
  assert.deepEqual(liteCin.motionVec, [0, 0]);

  const balCin = postMod.computeCinematicPostParams(true, 8.0, [0.08, 0.0], 'balanced');
  assert.equal(balCin.dofStrength, 0);
  assert.ok(Math.hypot(balCin.motionVec[0], balCin.motionVec[1]) <= 0.01101, 'motion blur velocity clamped');

  const ultraCin = postMod.computeCinematicPostParams(true, 9.5, [0.04, -0.02], 'ultra');
  assert.equal(ultraCin.dofStrength, 1.0);
  assert.equal(ultraCin.focusDistance, 9.5);
  assert.ok(Math.hypot(ultraCin.motionVec[0], ultraCin.motionVec[1]) > 0.005);

  const idleCin = postMod.computeCinematicPostParams(false, 9.5, [0.04, -0.02], 'ultra');
  assert.equal(idleCin.dofStrength, 0);
  assert.deepEqual(idleCin.motionVec, [0, 0]);

  // 4. CC0 architectural people GLBs and PBR sets exist offline
  assert.ok(fs.existsSync(path.join(rootDir, 'assets/models/person_standing_man.glb')));
  assert.ok(fs.existsSync(path.join(rootDir, 'assets/models/person_standing_woman.glb')));
  assert.ok(fs.existsSync(path.join(rootDir, 'assets/materials/metal_fixture_black/albedo.webp')));
  assert.ok(fs.existsSync(path.join(rootDir, 'assets/materials/fabric_linen_drape/albedo.webp')));
});

runTest('G12 offline path-traced render: bridge validation, job spec normalization, turntable math, and jobId media chunks', () => {
  // 1. Bridge validates render.start and render.cancel with safe clamping
  const startMsg = bridge.validateInboundMessage({
    type: 'render.start',
    jobId: 'job-42',
    kind: 'turntable',
    width: 9999,
    height: 100,
    samples: 500,
    durationSec: 45,
    fps: 120,
    format: 'mp4',
  });
  assert.deepEqual(startMsg, {
    type: 'render.start',
    jobId: 'job-42',
    kind: 'turntable',
    width: 3840,
    height: 240,
    samples: 256,
    durationSec: 30,
    fps: 60,
    format: 'mp4',
  });

  const cancelMsg = bridge.validateInboundMessage({
    type: 'render.cancel',
    jobId: 'job-42',
  });
  assert.deepEqual(cancelMsg, { type: 'render.cancel', jobId: 'job-42' });

  // 2. Job spec normalization applies sensible still vs clip defaults
  const stillSpec = offlineRenderMod.normalizeRenderJobSpec({ kind: 'still' });
  assert.equal(stillSpec.width, 1920);
  assert.equal(stillSpec.height, 1080);
  assert.equal(stillSpec.samples, 48);
  assert.equal(stillSpec.format, 'png');
  assert.ok(stillSpec.jobId.length > 0);

  const clipSpec = offlineRenderMod.normalizeRenderJobSpec({ kind: 'turntable', jobId: 'c16-1' });
  assert.equal(clipSpec.jobId, 'c16-1');
  assert.equal(clipSpec.width, 1280);
  assert.equal(clipSpec.height, 720);
  assert.equal(clipSpec.samples, 16);
  assert.equal(clipSpec.format, 'mp4');

  // 3. Monotonic progress and bounded 360-degree turntable orbit
  assert.equal(offlineRenderMod.computeRenderProgress(0, 1, 24, 48), 0.5);
  assert.equal(offlineRenderMod.computeRenderProgress(1, 4, 8, 16), 0.375);
  const bounds = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const tt0 = offlineRenderMod.evaluateTurntablePose([0, 1.8, 2], [-5.8, 2.5, -8.4], 0, bounds);
  const ttHalf = offlineRenderMod.evaluateTurntablePose([0, 1.8, 2], [-5.8, 2.5, -8.4], 0.5, bounds);
  assert.ok(Math.hypot(tt0.position[0] - ttHalf.position[0], tt0.position[2] - ttHalf.position[2]) > 8);
  assert.ok(ttHalf.position[1] >= 0.8 && ttHalf.position[1] <= bounds.maxY);

  // 4. Chunked media.export attaches optional jobId for C16 correlation
  const chunks = recMod.splitBase64IntoExportChunks(
    'exp-1',
    'snapshot',
    'image/png',
    'sx-render.png',
    120,
    'ABCD'.repeat(50),
    80,
    'c16-job-99'
  );
  assert.equal(chunks.length, 3);
  assert.equal(chunks[0].jobId, 'c16-job-99');
  assert.equal(chunks[2].jobId, 'c16-job-99');
});

runTest('G14 setup drag, truss/object snapping, arrow-key nudge, tooltips, and Crowd Off peopleGroup fix', () => {
  // 1. Bridge validates select.structure and select.object
  assert.deepEqual(
    bridge.validateInboundMessage({ type: 'select.structure', structureId: 'front_truss' }),
    { type: 'select.structure', structureId: 'front_truss' }
  );
  assert.deepEqual(
    bridge.validateInboundMessage({ type: 'select.structure', structureId: null }),
    { type: 'select.structure', structureId: null }
  );
  assert.deepEqual(
    bridge.validateInboundMessage({ type: 'select.object', objectId: 'obj_dj' }),
    { type: 'select.object', objectId: 'obj_dj' }
  );

  // 2. Nudge step sizes: 1 inch, Shift 1 ft, Alt 0.1 inch; Q/E rotate 1 deg, Shift 15 deg
  assert.ok(Math.abs(setup.computeNudgeStepMeters() - 0.0254) < 1e-6);
  assert.ok(Math.abs(setup.computeNudgeStepMeters({ shift: true }) - 0.3048) < 1e-6);
  assert.ok(Math.abs(setup.computeNudgeStepMeters({ alt: true }) - 0.00254) < 1e-6);
  assert.equal(setup.computeRotateNudgeDeg(), 1);
  assert.equal(setup.computeRotateNudgeDeg({ shift: true }), 15);

  // 3. Truss snapping: upright totem sits on floor, horizontal truss snaps end-to-end and to walls
  const room = { width: 18, length: 24, height: 4.5, danceFloorWidth: 8, danceFloorLength: 8 };
  const totem = { id: 't_totem', name: 'Totem L', kind: 'box_truss', orientation: 'vertical', position: [-4, 1.35, 3], length: 2.4, size: 0.29 };
  const snapTotem = setup.snapStructurePosition([-4, 1.35, 3], totem, [], room);
  assert.equal(snapTotem.snapped, true);
  assert.ok(Math.abs(snapTotem.position[1] - 1.2) < 1e-4, 'upright totem base snaps onto floor');

  const trussA = { id: 't_a', name: 'Truss A', kind: 'box_truss', orientation: 'x', position: [-2, 3.6, 2], length: 4.0, size: 0.29 };
  const trussB = { id: 't_b', name: 'Truss B', kind: 'box_truss', orientation: 'x', position: [2.15, 3.6, 2.08], length: 4.0, size: 0.29 };
  const snapEnd = setup.snapStructurePosition([2.15, 3.6, 2.08], trussB, [trussA], room);
  assert.equal(snapEnd.snapped, true);
  assert.ok(Math.abs(snapEnd.position[0] - 2.0) < 1e-4, 'truss B snaps end-to-end onto truss A');
  assert.ok(Math.abs(snapEnd.position[2] - 2.0) < 1e-4);

  const snapWall = setup.snapStructurePosition([0, 3.6, -11.75], trussA, [], room);
  assert.equal(snapWall.snapLabel, 'Back wall');

  // 4. Object snapping to floor & walls
  const objSnap = setup.snapObjectPosition([-8.65, 0.14, 0], room);
  assert.equal(objSnap.snapped, true);
  assert.equal(objSnap.position[1], 0);
  assert.equal(objSnap.snapLabel, 'Left wall');

  // 5. Gizmo tooltips & transform readout contain plain words, no em dashes
  const tipMove = setup.describeGizmoAxisTooltip('X', 'move');
  const tipRot = setup.describeGizmoAxisTooltip('Y', 'rotate');
  assert.ok(tipMove && tipMove.includes('Left and Right') && !tipMove.includes('\u2014'));
  assert.ok(tipRot && tipRot.includes('turn left and right') && !tipRot.includes('\u2014'));
  const readout = setup.formatTransformReadoutText({
    label: 'Front Truss',
    kind: 'structure',
    position: [0, 3.6, 2.4],
    yawDeg: 15,
    snapLabel: 'Floor',
  });
  assert.ok(readout.includes('Front Truss') && readout.includes('Snap: Floor') && !readout.includes('\u2014'));

  // 6. Crowd Off hides VenueScene.peopleGroup too (v2.0.17 bug fix)
  assert.equal(venueSceneMod.shouldShowVenuePeople('off', true), false);
  assert.equal(venueSceneMod.shouldShowVenuePeople(0, true), false);
  assert.equal(venueSceneMod.shouldShowVenuePeople('light', true), true);
  assert.equal(venueSceneMod.shouldShowVenuePeople('medium', true), true);
  assert.equal(venueSceneMod.shouldShowVenuePeople('packed', true), true);
  assert.equal(venueSceneMod.shouldShowVenuePeople('light', false), false);
});

runTest('G13 aim-point mode and floor calibration: bridge aim.set validation and arrow-key nudge math', () => {
  // 1. Legacy aim.set message stays backwards-compatible
  const legacy = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    target: [1.5, 0.0, 2.0],
  });
  assert.deepEqual(legacy, {
    type: 'aim.set',
    enabled: true,
    target: [1.5, 0.0, 2.0],
  });

  // 2. Extended aim.set accepts mode, label, and clamped nudgeStepM
  const pointMsg = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'point',
    label: 'Cake Table',
    nudgeStepM: 0.2,
    target: [1.2, 0.01, 1.8],
  });
  assert.deepEqual(pointMsg, {
    type: 'aim.set',
    enabled: true,
    mode: 'point',
    label: 'Cake Table',
    nudgeStepM: 0.2,
    target: [1.2, 0.01, 1.8],
  });

  const calibMsg = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'calibrate',
    label: 'Center Mark',
    nudgeStepM: 9.5, // clamps to 1.0
  });
  assert.equal(calibMsg.mode, 'calibrate');
  assert.equal(calibMsg.label, 'Center Mark');
  assert.equal(calibMsg.nudgeStepM, 1.0);

  const clampedSmall = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'live',
    nudgeStepM: 0.001, // clamps to 0.01
  });
  assert.equal(clampedSmall.nudgeStepM, 0.01);

  // Unknown mode is ignored safely without rejecting the message
  const badMode = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'invalid_mode',
  });
  assert.equal(badMode.mode, undefined);

  // 3. Camera-aligned aim-point arrow-key nudge (standard + Shift fine + height)
  // Camera facing +Z => forward=(0,0,1), right=(-1,0,0)
  assert.deepEqual(aimMod.computeAimNudgeDelta('ArrowUp', 0.15, false, [0, 1]), [0, 0, 0.15]);
  assert.deepEqual(aimMod.computeAimNudgeDelta('ArrowDown', 0.15, false, [0, 1]), [0, 0, -0.15]);
  assert.deepEqual(aimMod.computeAimNudgeDelta('ArrowRight', 0.15, false, [0, 1]), [-0.15, 0, 0]);
  assert.deepEqual(aimMod.computeAimNudgeDelta('ArrowLeft', 0.15, false, [0, 1]), [0.15, 0, 0]);
  assert.deepEqual(aimMod.computeAimNudgeDelta('PageUp', 0.15, false, [0, 1]), [0, 0.15, 0]);
  assert.deepEqual(aimMod.computeAimNudgeDelta('PageDown', 0.15, true, [0, 1]), [0, -0.03, 0]);

  // Camera facing -Z => forward=(0,0,-1), right=(+1,0,0)
  assert.deepEqual(aimMod.computeAimNudgeDelta('ArrowRight', 0.15, false, [0, -1]), [0.15, 0, 0]);
  assert.deepEqual(aimMod.computeAimNudgeDelta('ArrowUp', 0.15, true, [0, -1]), [0, 0, -0.03]);

  // 4. applyAimTargetNudge clamps inside room bounds cleanly
  const bounds = { minX: -9, maxX: 9, minY: 0, maxY: 6.5, minZ: -12, maxZ: 12 };
  assert.deepEqual(
    aimMod.applyAimTargetNudge([1.0, 0.01, 2.0], [0.15, 0, -0.03], bounds),
    [1.15, 0.01, 1.97]
  );
  assert.deepEqual(
    aimMod.applyAimTargetNudge([8.9, 0.01, 11.9], [0.5, -0.5, 0.5], bounds),
    [8.92, 0, 11.92]
  );
});

runTest('Zoom never turns the view: scroll in and out keep the exact view direction, from anywhere in the room', () => {
  const b = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const dir = (p, t) => {
    const d = [t[0] - p[0], t[1] - p[1], t[2] - p[2]];
    const l = Math.hypot(...d);
    return d.map((v) => v / l);
  };
  for (let n = 0; n < 200; n++) {
    let pos = [-8 + rnd() * 16, 0.5 + rnd() * 6, -14 + rnd() * 28];
    let target = [-8 + rnd() * 16, 0.2 + rnd() * 4, -11 + rnd() * 22];
    const start = dir(pos, target);
    // a cursor off to the side must not steer the view
    const cursorRay = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5];
    for (let i = 0; i < 40; i++) {
      const scrollIn = i < 25;
      const scale = [0.03, 0.4, 1, 2.5][i % 4];
      const step = cameraRigMod.computeZoomThroughStep(pos, target, cursorRay, scrollIn, scale, b);
      pos = step.position;
      target = step.target;
      const now = dir(pos, target);
      const dot = now[0] * start[0] + now[1] * start[1] + now[2] * start[2];
      assert.ok(dot > 0.99999, `view turned on step ${i} of pose ${n}: dot ${dot}`);
      assert.ok(Math.hypot(target[0] - pos[0], target[1] - pos[1], target[2] - pos[2]) >= 0.34, 'never on top of the target');
    }
  }
  // a trackpad's tiny delta gives a tiny step, not a full notch
  const p0 = [0, 3, -10];
  const t0 = [0, 1.5, 2];
  const tiny = cameraRigMod.computeZoomThroughStep(p0, t0, [0, 0, 1], true, 0.03, b);
  assert.ok(Math.hypot(tiny.position[0] - p0[0], tiny.position[1] - p0[1], tiny.position[2] - p0[2]) < 0.1);
});

runTest('H1 hotfix: camera room-bounds retention, scroll zoom-through reach, minimal rotate ring, and hung fixture delta', () => {
  const b1 = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const bSame = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const bWider = { minX: -11, maxX: 11, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };

  // 1. Camera retention: identical room bounds do NOT trigger home reset
  assert.equal(cameraRigMod.didRoomBoundsChange(b1, bSame), false);
  assert.equal(cameraRigMod.didRoomBoundsChange(b1, bWider), true);

  // 2. Scroll zoom-through: from Home view, scrolling alone reaches within 1 m of far wall (z=12)
  let pos = [0, 3.35, -10.56];
  let target = [0, 1.45, 2.4];
  for (let i = 0; i < 30; i++) {
    const step = cameraRigMod.computeZoomThroughStep(pos, target, [0, 0, 1], true, 1.0, b1);
    pos = step.position;
    target = step.target;
    assert.ok(target[2] >= b1.minZ && target[2] <= b1.maxZ, 'target stays inside room');
  }
  assert.ok(b1.maxZ - pos[2] < 1.0, `Expected camera within 1 m of far wall z=12, got z=${pos[2].toFixed(2)}`);

  // Scrolling out retraces back toward FOH smoothly
  const deepZ = pos[2];
  for (let i = 0; i < 10; i++) {
    const step = cameraRigMod.computeZoomThroughStep(pos, target, [0, 0, 1], false, 1.0, b1);
    pos = step.position;
    target = step.target;
  }
  assert.ok(pos[2] < deepZ - 4.0, `Expected scroll-out to back away, went from ${deepZ.toFixed(2)} to ${pos[2].toFixed(2)}`);

  // 3. Minimal rotate gizmo: tilt ring shown ONLY for upright/tilted trusses
  assert.equal(
    setup.isTiltedOrUprightStructure({
      id: 't1',
      name: 'Front Truss',
      position: [0, 3.8, 0],
      length: 6,
      size: 0.3,
      orientation: 'x',
      rotation: [0, 0, 0, 1],
    }),
    false
  );
  assert.equal(
    setup.isTiltedOrUprightStructure({
      id: 'tot1',
      name: 'Upright Totem',
      position: [-4, 1.2, 4],
      length: 2.4,
      size: 0.3,
      orientation: 'vertical',
      rotation: [0, 0, 0, 1],
    }),
    true
  );
  // 15-deg X tilt quaternion: sin(7.5 deg) ~= 0.1305, cos(7.5 deg) ~= 0.9914
  assert.equal(
    setup.isTiltedOrUprightStructure({
      id: 't2',
      name: 'Tilted Truss',
      position: [0, 3.8, 0],
      length: 6,
      size: 0.3,
      orientation: 'x',
      rotation: [0.1305, 0, 0, 0.9914],
    }),
    true
  );

  // 4. Hung fixtures ride cleanly with moved truss via applyStructureDelta
  const rig = new rigMod.FixtureRig(null);
  rig.loadFixtures([
    {
      fixtureId: 'mh_1',
      member: 0,
      name: 'MH 1',
      category: 'moving_head',
      mount: 'hung',
      parentId: 'truss_a',
      position: [-1, 3.6, 2],
      rotation: [0, 0, 0, 1],
    },
    {
      fixtureId: 'mh_other',
      member: 0,
      name: 'MH Other',
      category: 'moving_head',
      mount: 'hung',
      parentId: 'truss_b',
      position: [2, 3.6, -2],
      rotation: [0, 0, 0, 1],
    },
  ]);
  const moved = rig.applyStructureDelta(
    'truss_a',
    [0, 3.8, 2],
    [0, 0, 0, 1],
    [1.5, 4.1, 3.2],
    [0, 0, 0, 1]
  );
  assert.equal(moved, 1);
  const fx1 = rig.byKey.get('mh_1:0');
  const fx2 = rig.byKey.get('mh_other:0');
  assert.ok(Math.abs(fx1.root.position.x - 0.5) < 1e-4);
  assert.ok(Math.abs(fx1.root.position.y - 3.9) < 1e-4);
  assert.ok(Math.abs(fx1.root.position.z - 3.2) < 1e-4);
  assert.equal(fx2.root.position.x, 2);
});

runTest('A10 phone overlays: Keys panel collapses by default on narrow viewports and mobile CSS guards exist', () => {
  assert.equal(configMod.shouldCollapseKeysByDefault(null, 390), true);
  assert.equal(configMod.shouldCollapseKeysByDefault(null, 620), true);
  // Folded on a laptop too until opened: open, it covers items on the right of the room.
  assert.equal(configMod.shouldCollapseKeysByDefault(null, 1280), true);
  assert.equal(configMod.shouldCollapseKeysByDefault('0', 390), false);
  assert.equal(configMod.shouldCollapseKeysByDefault('1', 1280), true);

  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  assert.ok(html.includes('body.viz-calibrating #viz-haze-bar'), 'Calibration hides haze bar on narrow screens');
  assert.ok(html.includes('#viz-keys-panel {\n        top: 44px;'), 'Keys panel clears top media bar on narrow screens');
  assert.ok(html.includes('#viz-calibration-overlay {\n        top: auto;'), 'Calibration docks cleanly to bottom on narrow screens');
  assert.ok(html.includes('body.host-dock #viz-keys-panel'), 'Dock mode suppresses Keys panel');
});

runTest('A11 unified key handler: single keydown listener and WASD disabled during aim, calibrate, or render', () => {
  const mainSrc = fs.readFileSync(path.join(rootDir, 'src/main.ts'), 'utf8');
  const keydownListeners = mainSrc.match(/addEventListener\(\s*['"]keydown['"]/g) || [];
  assert.equal(keydownListeners.length, 1, 'main.ts must register exactly one keydown listener');

  const noMods = { shift: false, alt: false, ctrl: false, meta: false };
  const baseState = {
    mode: 'setup',
    aimMode: false,
    aimInteractionMode: 'live',
    presentationMode: false,
    renderRunning: false,
    renderModalOpen: false,
    hasSetupSelection: true,
    isTypingTarget: false,
    defaultPrevented: false,
  };

  // WASD allowed in normal live/setup view
  assert.deepEqual(keyRouterMod.routeVizKeyDown('w', noMods, baseState), { type: 'wasdMove', key: 'w' });
  assert.equal(keyRouterMod.canUseWasdCameraSlide(baseState), true);

  // WASD blocked during aim (live/point), calibrate, render, renderModal, presentation
  for (const override of [
    { aimMode: true, aimInteractionMode: 'live' },
    { aimMode: true, aimInteractionMode: 'point' },
    { aimMode: true, aimInteractionMode: 'calibrate' },
    { renderRunning: true },
    { renderModalOpen: true },
    { presentationMode: true },
  ]) {
    const st = { ...baseState, ...override };
    assert.equal(keyRouterMod.canUseWasdCameraSlide(st), false);
    assert.deepEqual(keyRouterMod.routeVizKeyDown('w', noMods, st), { type: 'none' });
    assert.deepEqual(keyRouterMod.routeVizKeyDown('a', noMods, st), { type: 'none' });
  }

  // Arrows route to aimNudge in point/calibrate and setupNudge in setup mode
  assert.deepEqual(
    keyRouterMod.routeVizKeyDown('ArrowRight', noMods, { ...baseState, aimMode: true, aimInteractionMode: 'calibrate' }),
    { type: 'aimNudge', key: 'ArrowRight' }
  );
  assert.deepEqual(
    keyRouterMod.routeVizKeyDown('ArrowRight', noMods, baseState),
    { type: 'setupNudge', key: 'ArrowRight' }
  );
  assert.deepEqual(
    keyRouterMod.routeVizKeyDown('Escape', noMods, { ...baseState, renderRunning: true }),
    { type: 'cancelRender' }
  );
  assert.deepEqual(
    keyRouterMod.routeVizKeyDown('Escape', noMods, { ...baseState, aimMode: true, aimInteractionMode: 'calibrate' }),
    { type: 'cancelCalibration' }
  );
});

runTest('A9/A12 bridge: haze boolean defaults to Medium, hideWebControls validates, and calibrationActions owns Confirm button', () => {
  const hazeTrue = bridge.validateInboundMessage({
    type: 'view.options',
    haze: true,
  });
  assert.equal(hazeTrue.hazePreset, 'medium');
  assert.equal(hazeTrue.haze, protocol.HAZE_PRESET_VALUES.medium);

  const hazeFalse = bridge.validateInboundMessage({
    type: 'view.options',
    haze: false,
  });
  assert.equal(hazeFalse.hazePreset, 'off');
  assert.equal(hazeFalse.haze, 0);

  const hideCtrl = bridge.validateInboundMessage({
    type: 'view.options',
    hazePreset: 'medium',
    hideWebControls: { haze: false, aim: true },
  });
  assert.deepEqual(hideCtrl.hideWebControls, { haze: false, aim: true });
  assert.equal(hideCtrl.hazePreset, 'medium');

  const aimHost = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'calibrate',
    calibrationActions: 'host',
  });
  assert.equal(aimHost.calibrationActions, 'host');

  const aimWeb = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'calibrate',
    calibrationActions: 'web',
  });
  assert.equal(aimWeb.calibrationActions, 'web');

  const aimInvalid = bridge.validateInboundMessage({
    type: 'aim.set',
    enabled: true,
    mode: 'calibrate',
    calibrationActions: 'bogus',
  });
  assert.equal(aimInvalid.calibrationActions, undefined);
});

runTest('Perf draw-call batching: mergeStaticGeometries, FixtureRig instancing, and VenueScene static mesh budget', () => {
  // 1. mergeStaticGeometries preserves UVs, normals, and applies transforms
  const boxA = new THREE.BoxGeometry(1, 2, 3);
  const cylB = new THREE.CylinderGeometry(0.2, 0.2, 1.5, 8);
  const merged = geoMergeMod.mergeStaticGeometries([
    { geometry: boxA, matrix: geoMergeMod.makePartMatrix(2, 0, 0) },
    { geometry: cylB, matrix: geoMergeMod.makePartMatrix(-2, 1, 0) },
  ]);
  assert.ok(merged.getAttribute('position').count > 0);
  assert.ok(merged.getAttribute('normal').count === merged.getAttribute('position').count);
  assert.ok(merged.getAttribute('uv').count === merged.getAttribute('position').count);
  merged.computeBoundingBox();
  assert.ok(merged.boundingBox.min.x <= -2.19 && merged.boundingBox.max.x >= 2.49);
  merged.dispose();

  // 2. FixtureRig batches the 25-fixture mock rig into <= 35 InstancedMesh draw calls
  const mockSpec = mockMod.createMockVenueSpec();
  const rig = new rigMod.FixtureRig(null);
  rig.loadFixtures(mockSpec.fixtures);
  const pickables = rig.getPickableObjects();
  assert.equal(rig.fixtures.length, mockSpec.fixtures.length);
  assert.ok(pickables.length > 0 && pickables.length <= 35, `Expected <=35 instanced fixture batches, got ${pickables.length}`);
  assert.ok(
    pickables.every((obj) => obj.isInstancedMesh && Array.isArray(obj.userData.instanceFixtureKeys)),
    'Every procedural fixture pickable must carry instanceFixtureKeys for FixturePicker'
  );

  // Hiding a fixture zeros its instance matrix without rebuilding batches
  rig.applyPosePatches([{ fixtureId: 'hybrid_1', member: 0, hiddenByRig: true }]);
  const hybridBatch = pickables.find((obj) =>
    obj.userData.instanceFixtureKeys.some((k) => k.fixtureId === 'hybrid_1')
  );
  assert.ok(hybridBatch);
  const hIdx = hybridBatch.userData.instanceFixtureKeys.findIndex((k) => k.fixtureId === 'hybrid_1');
  const m = new THREE.Matrix4();
  hybridBatch.getMatrixAt(hIdx, m);
  assert.equal(m.elements[0], 0);
  assert.equal(m.elements[5], 0);
  assert.equal(m.elements[10], 0);
  rig.dispose();

  // 3. VenueScene merges static architecture & trusses into <= 42 meshes while keeping structure picking/hoists
  const prevDoc = globalThis.document;
  const noopCtx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => ({ addColorStop() {} });
        return () => {};
      },
    }
  );
  globalThis.document = {
    createElement: () => ({ width: 256, height: 256, getContext: () => noopCtx }),
  };
  try {
    const venue = new venueSceneMod.VenueScene(mockSpec, 'lite');
    let meshCount = 0;
    let visibleContentMeshes = 0;
    venue.group.traverse((o) => {
      if (o.isMesh) meshCount++;
    });
    venue.group.children.forEach((child) => {
      if (child.name === 'VenueContent' || child.name === 'VenueCeilingRigging') {
        child.traverse((o) => {
          if (o.isMesh) visibleContentMeshes++;
        });
      }
    });
    assert.ok(meshCount <= 45, `Expected VenueScene <= 45 total meshes after merging, got ${meshCount}`);
    assert.ok(visibleContentMeshes <= 40, `Expected VenueScene <= 40 visible room/truss meshes, got ${visibleContentMeshes}`);
    assert.equal(venue.getPickableStructures().length, mockSpec.trusses.length);
    assert.ok(venue.getNonShadowObjects().length >= 6);
    const front = venue.getStructureTarget('truss_front');
    assert.ok(front && front.group.userData.hoistGroup);

    // 4. Default people batch into <= 2 InstancedMesh draw calls
    let peopleMeshes = 0;
    let instancedPeople = 0;
    venue.getPeopleGroup().traverse((o) => {
      if (o.isMesh) {
        peopleMeshes++;
        if (o.isInstancedMesh) instancedPeople += o.count;
      }
    });
    assert.ok(peopleMeshes <= 2, `Expected <= 2 people meshes, got ${peopleMeshes}`);
    assert.equal(instancedPeople, 4, 'Expected all 4 default scale figures instanced');

    // 5. Static shadow-caster proxy merges all visible shadow casters into 1 depth-only mesh and tracks visibility/pose edits
    const proxyA = venue.syncShadowProxy();
    assert.ok(proxyA && proxyA.isMesh);
    assert.equal(proxyA.visible, false);
    const vertsFull = proxyA.geometry.getAttribute('position').count;
    assert.ok(vertsFull > 1000);
    assert.equal(proxyA.geometry.getAttribute('normal'), undefined, 'shadow proxy omits normals to save RAM');
    assert.equal(venue.syncShadowProxy(), proxyA, 'cached proxy is reused while sceneVersion is unchanged');

    assert.equal(venue.setStructureVisible('truss_front', false), true);
    const proxyHidden = venue.syncShadowProxy();
    assert.ok(proxyHidden && proxyHidden !== proxyA);
    assert.ok(
      proxyHidden.geometry.getAttribute('position').count < vertsFull,
      'hiding a truss removes its triangles from the merged shadow proxy'
    );
    assert.equal(venue.setStructureVisible('truss_front', true), true);
    const proxyRestored = venue.syncShadowProxy();
    assert.equal(proxyRestored.geometry.getAttribute('position').count, vertsFull);

    // Moving a truss with bumpSceneVersion=true rebuilds the shadow proxy
    const prevPose = venue.updateTrussPose('truss_front', [0, 3.8, 3.6], [0, 0, 0, 1], true);
    assert.ok(prevPose);
    const proxyMoved = venue.syncShadowProxy();
    assert.ok(proxyMoved && proxyMoved !== proxyRestored);

    venue.dispose();
  } finally {
    if (prevDoc === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDoc;
    }
  }

  // 6. mergeDepthGeometries outputs position-only world-space triangles
  const depthMerged = geoMergeMod.mergeDepthGeometries([
    { geometry: new THREE.BoxGeometry(1, 1, 1), matrix: geoMergeMod.makePartMatrix(3, 0, 0) },
    { geometry: new THREE.BoxGeometry(1, 1, 1), matrix: geoMergeMod.makePartMatrix(-3, 0, 0) },
  ]);
  assert.ok(depthMerged.getAttribute('position').count === 72);
  assert.equal(depthMerged.getAttribute('normal'), undefined);
  assert.ok(depthMerged.boundingBox.min.x <= -3.49 && depthMerged.boundingBox.max.x >= 3.49);
  depthMerged.dispose();

  // 7. Ultra volumetric raymarcher batches all lights into 1 single instanced draw call in ultraScene
  const prevDocBeams = globalThis.document;
  const noopBeamsCtx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === 'createRadialGradient' || prop === 'createLinearGradient') {
          return () => ({ addColorStop() {} });
        }
        return () => {};
      },
    }
  );
  globalThis.document = {
    createElement: () => ({
      width: 128,
      height: 128,
      getContext: () => noopBeamsCtx,
    }),
  };
  try {
    const ls = new stageLightMod.StageLightSystem();
    const beams = new beamsMod.VolumetricBeams(ls);
    assert.equal(beams.ultraScene.children.length, 1, 'Ultra volumetric pass must use 1 instanced mesh');
    beams.setTier('ultra');
    beams.setHaze(0.6);
    const dummySlots = [0, 1, 2].map((idx) => ({
      slotIndex: idx,
      fixture: {
        spec: { category: 'moving_head' },
        worldPos: new THREE.Vector3(idx * 2, 3.5, 0),
        worldDir: new THREE.Vector3(0, -1, 0),
        worldRight: new THREE.Vector3(1, 0, 0),
      },
      rangeM: 12,
      prismFacets: 1,
      prismSpread: 0,
      prismAngle: 0,
      prismLinear: false,
      lensRadiusM: 0.08,
      intensity: 8,
      outerAngleRad: 0.2,
      collimationGain: 1.2,
      colorA: [1, 0.5, 0.2],
      colorB: [1, 0.5, 0.2],
      splitMix: 0,
      goboSlot: 0,
      goboAngle: 0,
      shadowTile: idx,
      edgeSoftness: 0.2,
      frost: 0,
      iris: 1,
    }));
    beams.update(dummySlots, 1.0);
    assert.equal(beams.getLastUltraInstanceCount(), 3, 'All 3 active moving heads packed into 1 instanced Ultra draw');
    beams.dispose();
    ls.dispose();
  } finally {
    if (prevDocBeams === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDocBeams;
    }
  }
});

runTest('Room polish: ceiling stays cool and excludes uplight/gobo light, banquet tables use pleated linen cloth drape', () => {
  // 1. Round and rect table drape geometries flare outward with pleated folds
  const roundDrape = venueSceneMod.createRoundTableDrapeGeometry(0.84, 0.76);
  const rPos = roundDrape.getAttribute('position');
  assert.ok(rPos.count > 100);
  assert.ok(roundDrape.getAttribute('normal').count === rPos.count);
  assert.ok(roundDrape.getAttribute('uv').count === rPos.count);
  let minHemR = Infinity;
  let maxHemR = 0;
  for (let i = 0; i < rPos.count; i++) {
    if (rPos.getY(i) < 0.05) {
      const r = Math.hypot(rPos.getX(i), rPos.getZ(i));
      minHemR = Math.min(minHemR, r);
      maxHemR = Math.max(maxHemR, r);
    }
  }
  assert.ok(maxHemR > 0.87, `Expected flared hem > 0.87 m, got ${maxHemR}`);
  assert.ok(maxHemR - minHemR > 0.03, `Expected visible pleats (>3 cm radius spread), got ${maxHemR - minHemR}`);
  roundDrape.dispose();

  const rectDrape = venueSceneMod.createRectTableDrapeGeometry(2.0, 0.78, 0.82);
  assert.ok(rectDrape.getAttribute('position').count > 100);
  assert.ok(rectDrape.getAttribute('normal').count === rectDrape.getAttribute('position').count);
  rectDrape.dispose();

  // 2. VenueScene excludes ceiling & ceiling rigging from stageMaterials and keeps ceiling bounce cool/low
  const prevDoc = globalThis.document;
  const noopCtx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => ({ addColorStop() {} });
        return () => {};
      },
    }
  );
  globalThis.document = {
    createElement: () => ({ width: 256, height: 256, getContext: () => noopCtx }),
  };
  try {
    const venue = new venueSceneMod.VenueScene(mockMod.createMockVenueSpec(), 'balanced');
    let ceilingMesh = null;
    let girderMesh = null;
    let drapedTableCount = 0;
    let drapedVertexCount = 0;
    venue.group.traverse((o) => {
      if (o.name === 'Ceiling') ceilingMesh = o;
      if (o.name === 'CeilingGirders') girderMesh = o;
      if (o.name === 'TableClothDrape') {
        drapedTableCount += Number(o.userData?.drapedTableCount ?? 1);
        drapedVertexCount += o.geometry?.getAttribute('position')?.count ?? 0;
      }
    });
    assert.ok(ceilingMesh && girderMesh);
    assert.equal(
      venue.stageMaterials.includes(ceilingMesh.material),
      false,
      'Ceiling material must not be patched with stage uplight/gobo lighting'
    );
    assert.equal(
      venue.stageMaterials.includes(girderMesh.material),
      false,
      'Ceiling girders must not receive direct uplight/gobo projection'
    );
    assert.ok(drapedTableCount >= 4, `Expected >= 4 draped banquet tables, got ${drapedTableCount}`);
    assert.ok(drapedVertexCount > 2000, `Expected merged pleated cloth geometry, got ${drapedVertexCount} verts`);

    // Even under full bright orange/red floor energy, ceiling bounce stays restrained & non-warm
    for (let i = 0; i < 60; i++) {
      venue.applyFloorBounce(1.0, 0.4, 0.1, 1.0, 0.05);
    }
    const bounceLight = venue.group.children.find(
      (c) => c.isDirectionalLight && c.position.y < 0
    );
    assert.ok(bounceLight);
    assert.ok(bounceLight.intensity <= 0.30, `Expected restrained ceiling bounce <= 0.30, got ${bounceLight.intensity}`);
    assert.ok(bounceLight.color.r <= bounceLight.color.b + 0.12, 'Ceiling bounce must not skew strongly warm/red');
    venue.dispose();
  } finally {
    if (prevDoc === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDoc;
    }
  }

  // 3. Stage shader also guards downward-facing ceilings directly
  const patchSrc = fs.readFileSync(
    path.join(rootDir, 'src/lighting/stageMaterialPatch.ts'),
    'utf8'
  );
  assert.ok(patchSrc.includes('worldNormal.y < -0.75'));
});

runTest('Setup placing: left-drag grabs the floor and slides the view without turning; edge drag ramps', () => {
  // Edge ramp: nothing in the middle, full speed at and past the edge.
  assert.equal(setup.edgePanFromPointer(500, 300, 1000, 600), null);
  const r = setup.edgePanFromPointer(999, 300, 1000, 600);
  assert.ok(r.right > 0.95 && Math.abs(r.forward) < 1e-6);
  const tl = setup.edgePanFromPointer(-40, -40, 1000, 600);
  assert.equal(tl.right, -1);
  assert.equal(tl.forward, 1);
  const bottom = setup.edgePanFromPointer(500, 590, 1000, 600);
  assert.ok(bottom.forward < 0 && bottom.right === 0);

  const listeners = new Map();
  const on = (map) => (type, fn) => {
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(fn);
  };
  const off = (map) => (type, fn) => {
    const list = map.get(type) || [];
    const i = list.indexOf(fn);
    if (i >= 0) list.splice(i, 1);
  };
  const winListeners = new Map();
  const prevWindow = globalThis.window;
  globalThis.window = { addEventListener: on(winListeners), removeEventListener: off(winListeners) };
  const doc = { addEventListener() {}, removeEventListener() {} };
  const canvas = {
    style: {},
    ownerDocument: doc,
    addEventListener: on(listeners),
    removeEventListener: off(listeners),
    getRootNode: () => doc,
    setPointerCapture() {},
    releasePointerCapture() {},
    hasPointerCapture: () => false,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1000, height: 600, right: 1000, bottom: 600 }),
    clientWidth: 1000,
    clientHeight: 600,
  };
  try {
    const rig = new cameraRigMod.CameraRig(canvas, 1000 / 600);
    rig.setRoomBounds({ minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 }, true);
    rig.camera.position.set(0, 3.2, -6);
    rig.controls.target.set(0, 1.2, 0);
    rig.controls.update();
    rig.setPlacingControls(true, () => true);
    assert.equal(rig.controls.mouseButtons.LEFT, -1);
    assert.equal(rig.controls.mouseButtons.RIGHT, THREE.MOUSE.ROTATE);

    const fire = (map, type, ev) => {
      for (const fn of [...(map.get(type) || [])]) fn(ev);
    };
    const ev = (x, y) => ({
      button: 0, pointerId: 7, pointerType: 'mouse', clientX: x, clientY: y,
      shiftKey: false, ctrlKey: false, altKey: false, metaKey: false,
      preventDefault() {}, stopPropagation() {},
    });
    const dir0 = rig.controls.target.clone().sub(rig.camera.position).normalize();
    const y0 = rig.camera.position.y;
    const floorAt = (x, y) => {
      const ray = new THREE.Raycaster();
      rig.camera.updateMatrixWorld();
      ray.setFromCamera(new THREE.Vector2((x / 1000) * 2 - 1, -(y / 600) * 2 + 1), rig.camera);
      const hit = new THREE.Vector3();
      ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hit);
      return hit;
    };
    const anchor = floorAt(500, 450);
    fire(listeners, 'pointerdown', ev(500, 450));
    for (let i = 1; i <= 10; i++) fire(winListeners, 'pointermove', ev(500 - i * 12, 450 - i * 6));
    fire(winListeners, 'pointerup', ev(380, 390));

    const moved = rig.camera.position.clone();
    assert.ok(Math.hypot(moved.x, moved.z + 6) > 0.3, 'the view slid');
    assert.ok(Math.abs(moved.y - y0) < 1e-9, 'height kept');
    const dir1 = rig.controls.target.clone().sub(rig.camera.position).normalize();
    assert.ok(dir0.dot(dir1) > 0.99999, 'view never turns');
    const under = floorAt(380, 390);
    assert.ok(under.distanceTo(anchor) < 0.02, `grabbed spot stays under the cursor (${under.distanceTo(anchor)})`);

    // A click without moving does not slide.
    const before = rig.camera.position.clone();
    fire(listeners, 'pointerdown', ev(400, 400));
    fire(winListeners, 'pointermove', ev(402, 401));
    fire(winListeners, 'pointerup', ev(402, 401));
    assert.ok(rig.camera.position.distanceTo(before) < 1e-9);

    // Leaving Setup gives the left button back to orbit and stops grabbing.
    rig.setPlacingControls(false);
    assert.equal(rig.controls.mouseButtons.LEFT, THREE.MOUSE.ROTATE);
    fire(listeners, 'pointerdown', ev(500, 450));
    fire(winListeners, 'pointermove', ev(300, 450));
    assert.equal(rig.isGrabbingFloor(), false);

    // Double-click fly-to comes in close (about 3 m) and keeps the heading.
    rig.camera.position.set(0, 3.2, -10);
    rig.controls.target.set(0, 1.2, 0);
    rig.flyTargetTo([4, 0, 6], false);
    const d = rig.camera.position.distanceTo(rig.controls.target);
    assert.ok(d <= 3.21 && d >= 1.79, `close up (${d})`);
    rig.dispose();
  } finally {
    globalThis.window = prevWindow;
  }
});

runTest('Setup ease 2: instanced head raycast/drag (hybrid_8), truss arrow vs hung head priority, and Plan view toggle', () => {
  // 1. Instanced procedural head (hybrid_8) is hit by FixtureRig.raycastFixture & raycastOtherFixture
  const mockSpec = mockMod.createMockVenueSpec();
  const rig = new rigMod.FixtureRig(null);
  rig.loadFixtures(mockSpec.fixtures);
  const h8 = rig.byKey.get('hybrid_8:0');
  assert.ok(h8, 'hybrid_8 exists in mock rig');
  const aimPoint = h8.root.position.clone().add(new THREE.Vector3(0, -0.44, 0));
  const origin = aimPoint.clone().add(new THREE.Vector3(0, 1.4, -3.2));
  const rc = new THREE.Raycaster(origin, aimPoint.clone().sub(origin).normalize());
  const h8Dist = rig.raycastFixture(rc, { fixtureId: 'hybrid_8', member: 0 });
  assert.ok(h8Dist !== null && h8Dist > 2.5 && h8Dist < 4.2, `Expected hybrid_8 ray hit, got ${h8Dist}`);
  assert.equal(rig.raycastOtherFixture(rc, { fixtureId: 'hybrid_8', member: 0 }), null);
  const anyOther = rig.raycastOtherFixture(rc, { fixtureId: 'hybrid_1', member: 0 });
  assert.ok(anyOther !== null && Math.abs(anyOther - h8Dist) < 1e-4);

  // Moving hybrid_8 far across the room invalidates batch bounds so it remains pickable & draggable
  h8.root.position.set(-8.2, 3.35, 9.5);
  rig.syncTransformImmediate();
  const movedAim = h8.root.position.clone().add(new THREE.Vector3(0, -0.44, 0));
  const movedOrigin = movedAim.clone().add(new THREE.Vector3(0, 1.4, -3.2));
  const movedRc = new THREE.Raycaster(movedOrigin, movedAim.clone().sub(movedOrigin).normalize());
  const movedDist = rig.raycastFixture(movedRc, { fixtureId: 'hybrid_8', member: 0 });
  assert.ok(movedDist !== null && movedDist > 2.5 && movedDist < 4.2, `Expected moved hybrid_8 ray hit, got ${movedDist}`);
  rig.dispose();

  // 2. Truss move arrow & truss body yield to hung head / closer item, while open-air arrow stays easy to grab
  assert.equal(setup.shouldOtherItemBeatGizmo(null, 8.0), false);
  assert.equal(setup.shouldOtherItemBeatGizmo(7.9, 8.0), true);
  assert.equal(setup.shouldOtherItemBeatGizmo(8.15, 8.0), true);
  assert.equal(setup.shouldOtherItemBeatGizmo(14.0, 7.0), false);
  assert.equal(setup.shouldOtherItemBeatGizmo(6.0, null), true);
  assert.equal(setup.shouldOtherItemBeatAttachedBody('structure', 8.61, 8.45), true);
  assert.equal(setup.shouldOtherItemBeatAttachedBody('structure', 14.5, 8.45), false);
  assert.equal(setup.shouldOtherItemBeatAttachedBody('fixture', 8.61, 8.45), false);
  assert.equal(setup.shouldOtherItemBeatAttachedBody('fixture', 8.30, 8.45), true);

  // 3. Plan view: straight down, left-drag slides without turning, scroll glides down/up, Esc restores previous pose
  const bounds = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const planPose = cameraRigMod.computePlanViewPose(bounds, 16 / 10, 50);
  const planDir = new THREE.Vector3(...planPose.target).sub(new THREE.Vector3(...planPose.position)).normalize();
  assert.ok(planDir.y < -0.999, `Plan view must look straight down, got y=${planDir.y}`);

  const listeners = new Map();
  const on = (map) => (type, fn) => {
    if (!map.has(type)) map.set(type, []);
    map.get(type).push(fn);
  };
  const off = (map) => (type, fn) => {
    const list = map.get(type) || [];
    const i = list.indexOf(fn);
    if (i >= 0) list.splice(i, 1);
  };
  const winListeners = new Map();
  const prevWindow = globalThis.window;
  globalThis.window = { addEventListener: on(winListeners), removeEventListener: off(winListeners) };
  const doc = { addEventListener() {}, removeEventListener() {} };
  const canvas = {
    style: {},
    ownerDocument: doc,
    addEventListener: on(listeners),
    removeEventListener: off(listeners),
    getRootNode: () => doc,
    setPointerCapture() {},
    releasePointerCapture() {},
    hasPointerCapture: () => false,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1000, height: 600, right: 1000, bottom: 600 }),
    clientWidth: 1000,
    clientHeight: 600,
  };
  try {
    const camRig = new cameraRigMod.CameraRig(canvas, 1000 / 600);
    camRig.setRoomBounds(bounds, true);
    camRig.setPoseImmediate([-4, 3.0, -8], [1, 1.4, 2]);
    camRig.setPlacingControls(true, () => true);
    const savedPose = camRig.getPose();

    camRig.enterPlanView(false);
    assert.equal(camRig.isPlanView(), true);
    assert.equal(camRig.controls.enableRotate, false);
    assert.equal(camRig.controls.mouseButtons.LEFT, -1);
    assert.equal(camRig.controls.mouseButtons.RIGHT, -1);

    const p0 = camRig.getPose();
    const d0 = new THREE.Vector3(...p0.target).sub(new THREE.Vector3(...p0.position)).normalize();
    assert.ok(d0.y < -0.999);

    // Left-drag slides the map without tilting or changing height
    const fire = (map, type, ev) => {
      for (const fn of [...(map.get(type) || [])]) fn(ev);
    };
    const ev = (x, y) => ({
      button: 0, pointerId: 9, pointerType: 'mouse', clientX: x, clientY: y,
      shiftKey: false, ctrlKey: false, altKey: false, metaKey: false,
      preventDefault() {}, stopPropagation() {},
    });
    fire(listeners, 'pointerdown', ev(500, 300));
    for (let i = 1; i <= 8; i++) fire(winListeners, 'pointermove', ev(500 - i * 15, 300 - i * 10));
    fire(winListeners, 'pointerup', ev(380, 220));
    const p1 = camRig.getPose();
    const d1 = new THREE.Vector3(...p1.target).sub(new THREE.Vector3(...p1.position)).normalize();
    assert.ok(Math.hypot(p1.position[0] - p0.position[0], p1.position[2] - p0.position[2]) > 0.5, 'Plan left-drag slides');
    assert.ok(Math.abs(p1.position[1] - p0.position[1]) < 1e-6, 'Plan left-drag keeps height');
    assert.ok(d0.dot(d1) > 0.99999, 'Plan left-drag never turns or tilts');

    // Scroll glides straight down without turning
    camRig.zoomThrough(-300, 0.2, -0.2);
    for (let i = 0; i < 40; i++) camRig.update(0.03);
    const p2 = camRig.getPose();
    const d2 = new THREE.Vector3(...p2.target).sub(new THREE.Vector3(...p2.position)).normalize();
    assert.ok(p2.position[1] < p1.position[1] - 1.0, 'Plan scroll in glides down');
    assert.ok(d1.dot(d2) > 0.99999, 'Plan scroll never turns or tilts');

    // Esc routes to exitPlanView
    const escAction = keyRouterMod.routeVizKeyDown(
      'Escape',
      { shift: false, alt: false, ctrl: false, meta: false },
      {
        mode: 'setup',
        aimMode: false,
        aimInteractionMode: 'live',
        presentationMode: false,
        planView: true,
        renderRunning: false,
        renderModalOpen: false,
        hasSetupSelection: false,
        isTypingTarget: false,
        defaultPrevented: false,
      }
    );
    assert.deepEqual(escAction, { type: 'exitPlanView' });

    // Exiting Plan view restores exact prior 3D pose and re-enables turning
    camRig.exitPlanView(false);
    assert.equal(camRig.isPlanView(), false);
    assert.equal(camRig.controls.enableRotate, true);
    assert.equal(camRig.controls.mouseButtons.RIGHT, THREE.MOUSE.ROTATE);
    const restored = camRig.getPose();
    assert.ok(Math.hypot(restored.position[0] - savedPose.position[0], restored.position[1] - savedPose.position[1], restored.position[2] - savedPose.position[2]) < 1e-4);
    camRig.dispose();
  } finally {
    globalThis.window = prevWindow;
  }
});

runTest('Sweep regressions: Esc closes popovers, portrait Plan view fits full room, adaptSceneEnvelope guards optional fields, touch multi-pointer cancels drag, deleted items prune selection', () => {
  // 1. Esc closes open Render / Path popovers
  const escPopover = keyRouterMod.routeVizKeyDown(
    'Escape',
    { shift: false, alt: false, ctrl: false, meta: false },
    {
      mode: 'live',
      aimMode: false,
      aimInteractionMode: 'live',
      presentationMode: false,
      planView: false,
      popoverOpen: true,
      renderRunning: false,
      renderModalOpen: false,
      hasSetupSelection: false,
      isTypingTarget: false,
      defaultPrevented: false,
    }
  );
  assert.deepEqual(escPopover, { type: 'closePopovers' });

  // 2. Portrait phone (390x844, aspect ~0.462) Plan view rises high enough to fit full 18m room width without clipping
  const bounds = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const phoneAspect = 390 / 844;
  const phonePlan = cameraRigMod.computePlanViewPose(bounds, phoneAspect, 50);
  const halfTan = Math.tan(THREE.MathUtils.degToRad(25));
  const visibleHalfWidthAtFloor = phonePlan.position[1] * halfTan * phoneAspect;
  assert.ok(
    visibleHalfWidthAtFloor >= 9.0,
    `Portrait Plan view must show >= 9 m half-width (full 18 m hall), got ${visibleHalfWidthAtFloor.toFixed(2)} m at y=${phonePlan.position[1].toFixed(2)}`
  );

  // 3. adaptSceneEnvelope safely handles missing model.size and omitted fixture.visible (defaults to visible)
  const adapted = protocol.adaptSceneEnvelope({
    type: 'scene',
    version: 1,
    generation: 1,
    patchRevision: 1,
    sceneRevision: 1,
    scene: {
      venueId: 'v1',
      rigId: 'r1',
      name: 'Hall',
      room: { width: 18, length: 24, height: 4.5, danceFloorWidth: 8.5, danceFloorLength: 8.5 },
      structures: [
        { id: 't1', name: 'Truss', kind: 'truss', position: [0, 3.5, 0], rotation: [0, 0, 0, 1], size: [8, 0.29, 0.29] },
      ],
      objects: [],
      fixtures: [
        { fixtureId: 'fx_a', member: 0, name: 'Head A', modelId: 'm1', position: [0, 3.35, 0], rotation: [0, 0, 0, 1], address: 1 },
      ],
      models: [{ id: 'm1', name: 'Hybrid', category: 'moving_head', panRangeDeg: 540, tiltRangeDeg: 270, minBeamDeg: 5, maxBeamDeg: 28, maxFlux: 16, rangeM: 16, castsShadow: true }],
      focusPoints: [],
      cameras: [],
      diagnostics: [],
    },
  });
  assert.equal(adapted.fixtures.length, 1);
  assert.equal(adapted.fixtures[0].hiddenByRig, false);

  // 4. Multi-touch cancels Setup single-finger body AND active gizmo drags, reverting pose with zero commits and re-enabling OrbitControls
  assert.equal(typeof setup.shouldCancelTouchDrag, 'function', 'shouldCancelTouchDrag must be exported');
  assert.equal(setup.shouldCancelTouchDrag(1), false);
  assert.equal(setup.shouldCancelTouchDrag(2), true);

  {
    const prevWin = globalThis.window;
    const prevDoc = globalThis.document;
    const canvasListeners = new Map();
    const winListeners = new Map();
    const addL = (map) => (type, fn, opts) => {
      if (!map.has(type)) map.set(type, []);
      map.get(type).push({ fn, capture: Boolean(typeof opts === 'object' ? opts?.capture : opts) });
    };
    const remL = (map) => (type, fn) => {
      const list = map.get(type);
      if (!list) return;
      const idx = list.findIndex((e) => e.fn === fn);
      if (idx >= 0) list.splice(idx, 1);
    };
    const fireCanvas = (type, ev) => {
      const list = (canvasListeners.get(type) || []).slice();
      for (const e of list.filter((x) => x.capture)) e.fn(ev);
      for (const e of list.filter((x) => !x.capture)) e.fn(ev);
    };
    const fireWin = (type, ev) => {
      for (const e of (winListeners.get(type) || []).slice()) e.fn(ev);
    };
    const doc = { addEventListener() {}, removeEventListener() {}, pointerLockElement: null };
    globalThis.document = doc;
    globalThis.window = { addEventListener: addL(winListeners), removeEventListener: remL(winListeners) };
    const canvas = {
      style: {},
      ownerDocument: doc,
      addEventListener: addL(canvasListeners),
      removeEventListener: remL(canvasListeners),
      getRootNode: () => doc,
      setPointerCapture() {},
      releasePointerCapture() {},
      hasPointerCapture: () => false,
      focus() {},
      getBoundingClientRect: () => ({ left: 0, top: 0, width: 390, height: 844, right: 390, bottom: 844 }),
      clientWidth: 390,
      clientHeight: 844,
    };
    try {
      const cam = new THREE.PerspectiveCamera(50, 390 / 844, 0.12, 120);
      cam.position.set(0, 3.35, -10.56);
      cam.lookAt(0, 1.45, 2.4);
      cam.updateMatrixWorld(true);
      let draggingState = false;
      let commits = 0;
      const st = new setup.SetupTools(cam, canvas, {
        onDraggingChanged: (d) => { draggingState = d; },
        onDrag: () => {},
        onCommit: () => { commits++; },
        onStructureTransform: (p) => { if (p.commit) commits++; },
      });
      // Verify simplifyGizmo actually removed -Y arrow/picker cones and slimmed pickers perpendicular to axis
      const tc = st.transformControls;
      for (const grp of [tc._gizmo.gizmo.translate, tc._gizmo.picker.translate]) {
        for (const ch of grp.children) {
          if (ch.name === 'Y' && ch.geometry) {
            ch.geometry.computeBoundingBox();
            assert.ok(
              ch.geometry.boundingBox.max.y >= 0.05,
              `Expected -Y child to be removed, found max.y=${ch.geometry.boundingBox.max.y}`
            );
          }
        }
      }
      const xPicker = tc._gizmo.picker.translate.children.find((c) => c.name === 'X');
      assert.ok(xPicker && Math.abs(xPicker.scale.x - 1) < 1e-6 && xPicker.scale.y < 0.75 && xPicker.scale.z < 0.75);

      const trussGroup = new THREE.Group();
      trussGroup.position.set(0, 3.5, -3.2);
      const testScene = new THREE.Scene();
      testScene.add(st.group, trussGroup);
      const trussSpec = { id: 'truss_back', name: 'Back Truss', position: [0, 3.5, -3.2], length: 11.2, orientation: 'x', size: 0.29 };
      st.setMode('setup');
      st.setTool('move');
      st.attachStructure({ group: trussGroup, spec: trussSpec });
      st.transformHelper.updateMatrixWorld(true);

      // Simulate finger 1 starting a gizmo drag on +Y, then finger 2 touching down for two-finger pinch
      const p1 = { pointerId: 1, pointerType: 'touch', button: 0, clientX: 195, clientY: 315, shiftKey: false, ctrlKey: false, altKey: false, metaKey: false, stopImmediatePropagation() {} };
      const p2 = { pointerId: 2, pointerType: 'touch', button: 0, clientX: 245, clientY: 365, shiftKey: false, ctrlKey: false, altKey: false, metaKey: false, stopImmediatePropagation() {} };
      fireCanvas('pointerdown', p1);
      // Force active gizmo drag state (as happens when finger 1 lands on +Y arrow) and nudge y slightly
      tc.axis = 'Y';
      tc.pointerDown({ x: 0, y: 0.25, button: 0 });
      trussGroup.position.y = 4.1;
      assert.equal(draggingState, true, 'Expected finger 1 on arrow to start dragging');

      // Finger 2 lands -> must cancel active gizmo drag, revert truss y to 3.5, emit 0 commits, and re-enable OrbitControls (draggingState === false)
      fireCanvas('pointerdown', p2);
      assert.equal(draggingState, false, 'Two-finger touch must release dragging lock so OrbitControls can pinch-zoom');
      assert.equal(commits, 0, 'Two-finger touch must not emit accidental transform commit');
      assert.ok(Math.abs(trussGroup.position.y - 3.5) < 1e-4, `Expected truss y reverted to 3.5, got ${trussGroup.position.y}`);

      fireWin('pointerup', p1);
      fireWin('pointerup', p2);
      assert.equal(tc.enabled, true, 'Gizmo re-enables cleanly once all touches lift');
      st.dispose();
    } finally {
      globalThis.window = prevWin;
      if (prevDoc === undefined) delete globalThis.document;
      else globalThis.document = prevDoc;
    }
  }

  // 5. pruneSelectionForScene clears deleted fixtures, structures, and objects while preserving surviving ones
  assert.equal(typeof protocol.pruneSelectionForScene, 'function', 'pruneSelectionForScene must be exported');
  const pruned = protocol.pruneSelectionForScene(
    [{ fixtureId: 'fx_a', member: 0 }, { fixtureId: 'fx_deleted', member: 0 }],
    'truss_deleted',
    'obj_deleted',
    adapted
  );
  assert.deepEqual(pruned.selectedIds, [{ fixtureId: 'fx_a', member: 0 }]);
  assert.equal(pruned.selectedStructureId, null);
  assert.equal(pruned.selectedObjectId, null);
});

runTest('4-view layout: 2x2 desktop panes, 390px phone single-pane switcher, ortho pan/zoom only, and bridge validation', () => {
  // 1. Bridge validates layout and activePane on view.options and ignores invalid values
  const parsed = bridge.validateInboundMessage({
    type: 'view.options',
    layout: 'quad',
    activePane: 'side',
  });
  assert.equal(parsed?.type, 'view.options');
  assert.equal(parsed?.layout, 'quad');
  assert.equal(parsed?.activePane, 'side');

  const bad = bridge.validateInboundMessage({
    type: 'view.options',
    layout: 'bogus',
    activePane: 'diagonal',
  });
  assert.equal(bad?.type, 'view.options');
  assert.equal(bad?.layout, undefined);
  assert.equal(bad?.activePane, undefined);

  // 2. Desktop (1280x800) splits cleanly into 4 non-overlapping quadrants; phone (390px) shows only activePane
  assert.equal(quadViewMod.isPhoneQuadViewport(1280), false);
  assert.equal(quadViewMod.isPhoneQuadViewport(390), true);

  const topR = quadViewMod.getQuadPaneRect('top', 1280, 800, false, 'perspective');
  const frontR = quadViewMod.getQuadPaneRect('front', 1280, 800, false, 'perspective');
  const sideR = quadViewMod.getQuadPaneRect('side', 1280, 800, false, 'perspective');
  const perspR = quadViewMod.getQuadPaneRect('perspective', 1280, 800, false, 'perspective');
  assert.deepEqual(topR, { x: 0, y: 400, width: 640, height: 400 });
  assert.deepEqual(frontR, { x: 640, y: 400, width: 640, height: 400 });
  assert.deepEqual(sideR, { x: 0, y: 0, width: 640, height: 400 });
  assert.deepEqual(perspR, { x: 640, y: 0, width: 640, height: 400 });

  assert.deepEqual(quadViewMod.getQuadPaneRect('front', 390, 500, true, 'front'), {
    x: 0,
    y: 0,
    width: 390,
    height: 500,
  });
  assert.equal(quadViewMod.getQuadPaneRect('top', 390, 500, true, 'front'), null);
  assert.equal(quadViewMod.getQuadPaneRect('perspective', 390, 500, true, 'front'), null);

  // 3. Hit testing and sub-viewport NDC mapping
  const canvasRect = { left: 100, top: 50, width: 1280, height: 800 };
  assert.equal(quadViewMod.hitTestQuadPane(150, 100, canvasRect, false, 'perspective'), 'top');
  assert.equal(quadViewMod.hitTestQuadPane(900, 100, canvasRect, false, 'perspective'), 'front');
  assert.equal(quadViewMod.hitTestQuadPane(150, 600, canvasRect, false, 'perspective'), 'side');
  assert.equal(quadViewMod.hitTestQuadPane(900, 600, canvasRect, false, 'perspective'), 'perspective');
  assert.equal(quadViewMod.hitTestQuadPane(150, 100, { left: 0, top: 0, width: 390, height: 500 }, true, 'side'), 'side');

  const centerNdc = quadViewMod.clientToPaneNdc(100 + 960, 50 + 600, canvasRect, perspR);
  assert.ok(Math.abs(centerNdc.ndcX) < 1e-6 && Math.abs(centerNdc.ndcY) < 1e-6);

  // 4. Orthographic framing, pan, and cursor-anchored zoom keep exact orthogonal directions (never rotate)
  const bounds = { minX: -9, maxX: 9, minY: 0, maxY: 4.5, minZ: -12, maxZ: 12 };
  const topF = quadViewMod.computeOrthoFraming('top', bounds, 1.6, 1, 0, 0);
  assert.ok(topF.position[1] > bounds.maxY, 'Top ortho camera sits above ceiling');
  assert.deepEqual(topF.up, [0, 0, 1]);
  const frontF = quadViewMod.computeOrthoFraming('front', bounds, 1.6, 1, 0, 0);
  assert.ok(frontF.position[2] < bounds.minZ, 'Front ortho camera sits behind back wall');
  const sideF = quadViewMod.computeOrthoFraming('side', bounds, 1.6, 1, 0, 0);
  assert.ok(sideF.position[0] < bounds.minX, 'Side ortho camera sits outside left wall');

  const panned = quadViewMod.panOrthoState({ panU: 0, panV: 0, zoom: 1 }, 'top', 100, -50, 640, 400, bounds);
  assert.ok(panned.panU < 0 && panned.panV < 0 && panned.zoom === 1);

  const zoomed = quadViewMod.zoomOrthoState({ panU: 0, panV: 0, zoom: 1 }, 'front', 2.0, 0.5, 0.25, 1.6, bounds);
  assert.equal(zoomed.zoom, 2.0);
  assert.ok(zoomed.panU > 0 && zoomed.panV > 0, 'Cursor-anchored zoom shifts pan toward cursor quadrant');
  const clamped = quadViewMod.zoomOrthoState({ panU: 0, panV: 0, zoom: 10 }, 'side', 5.0, 0, 0, 1.6, bounds);
  assert.equal(clamped.zoom, quadViewMod.ORTHO_MAX_ZOOM);
});

runTest('Blind preview: bridge validates view.options.blind and VizStreamClient sends viewer.blind across reconnects', () => {
  const onMsg = bridge.validateInboundMessage({ type: 'view.options', blind: true });
  assert.equal(onMsg?.type, 'view.options');
  assert.equal(onMsg?.blind, true);

  const offMsg = bridge.validateInboundMessage({ type: 'view.options', blind: false });
  assert.equal(offMsg?.blind, false);

  const badMsg = bridge.validateInboundMessage({ type: 'view.options', blind: 'yes' });
  assert.equal(badMsg?.blind, undefined);

  const prevWindow = globalThis.window;
  const prevWS = globalThis.WebSocket;
  let wsInstance = null;
  const sent = [];
  const statuses = [];
  class MockWebSocket {
    static OPEN = 1;
    constructor(url) {
      this.url = url;
      this.readyState = 1;
      wsInstance = this;
    }
    send(payload) {
      sent.push(JSON.parse(payload));
    }
    close() {
      this.readyState = 3;
    }
  }
  globalThis.window = {
    location: { origin: 'http://127.0.0.1:47341' },
    setInterval: () => 1,
    clearInterval: () => {},
  };
  globalThis.WebSocket = MockWebSocket;
  try {
    const client = new streamMod.VizStreamClient({
      onStatus: (state, source, message) => statuses.push({ state, source, message }),
      onScene: () => {},
      onTicketNeeded: () => {},
      onError: () => {},
    });
    client.open('/api/viz/stream?ticket=t-blind-1');
    wsInstance.onopen();
    assert.equal(client.isBlind(), false);
    assert.equal(sent.length, 0);

    client.setBlind(true);
    assert.equal(client.isBlind(), true);
    assert.deepEqual(sent[sent.length - 1], { type: 'viewer.blind', enabled: true });

    wsInstance.onmessage({
      data: JSON.stringify({ type: 'status', state: 'blind', message: 'Blind preview: Warm Wash' }),
    });
    const blindStatus = statuses[statuses.length - 1];
    assert.deepEqual(blindStatus, { state: 'blind', source: 'blind', message: 'Blind preview: Warm Wash' });

    // Reopen stream while blind is still true -> automatically re-sends viewer.blind on open.
    sent.length = 0;
    client.open('/api/viz/stream?ticket=t-blind-2');
    wsInstance.onopen();
    assert.deepEqual(sent, [{ type: 'viewer.blind', enabled: true }]);

    client.setBlind(false);
    assert.equal(client.isBlind(), false);
    assert.deepEqual(sent[sent.length - 1], { type: 'viewer.blind', enabled: false });
  } finally {
    globalThis.window = prevWindow;
    globalThis.WebSocket = prevWS;
  }
});

runTest('F3.2 binary pixel tail round-trip, validation, and multi-cell 3D FixtureRig (bar, tube, ring, grid)', () => {
  const baseRec = {
    flags: protocol.FLAG_USABLE_DMX | protocol.FLAG_HAS_DIMMER,
    panDeg: 0,
    tiltDeg: 0,
    dimmer: 1,
    c0: 0.5,
    c1: 0.5,
    c2: 0.5,
    white: 0,
    amber: 0,
    uv: 0,
    beamAngleDeg: 35,
    wheel1Id: 65535,
    wheel2Id: 65535,
    shutterMode: 0,
    strobeRateHz: 0,
    openDuty: 1,
    shutterAnchorMs: 0,
  };

  // Without pixels -> header flags bit 0 stays 0 and exact fixed size
  const legacyBuf = protocol.encodeBinarySnapshot(
    { flags: 0, sequence: 1, clockMs: 100, generation: 1, patchRevision: 1 },
    [baseRec]
  );
  assert.equal(legacyBuf.byteLength, protocol.BINARY_HEADER_BYTES + protocol.BINARY_FIXTURE_BYTES);
  const legacyDec = protocol.decodeBinarySnapshot(legacyBuf);
  assert.ok(legacyDec);
  assert.equal(legacyDec.header.flags & protocol.HEADER_FLAG_PIXELS, 0);
  assert.equal(legacyDec.records[0].pixels, undefined);

  // With per-cell pixels -> compact tail encodes & decodes accurately
  const cells = [
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
    [1, 1, 1],
  ];
  const pxBuf = protocol.encodeBinarySnapshot(
    { flags: 0, sequence: 2, clockMs: 200, generation: 1, patchRevision: 1 },
    [baseRec, { ...baseRec, pixels: cells }]
  );
  assert.equal(
    pxBuf.byteLength,
    protocol.BINARY_HEADER_BYTES + 2 * protocol.BINARY_FIXTURE_BYTES + 2 + 4 + 4 * 3
  );
  const pxDec = protocol.decodeBinarySnapshot(pxBuf);
  assert.ok(pxDec);
  assert.notEqual(pxDec.header.flags & protocol.HEADER_FLAG_PIXELS, 0);
  assert.equal(pxDec.records[0].pixels, undefined);
  assert.equal(pxDec.records[1].pixels.length, 4);
  assert.ok(Math.abs(pxDec.records[1].pixels[0][0] - 1) < 0.01);
  assert.ok(Math.abs(pxDec.records[1].pixels[2][2] - 1) < 0.01);

  // Truncated pixel tail is rejected
  assert.equal(protocol.decodeBinarySnapshot(pxBuf.slice(0, pxBuf.byteLength - 2)), null);

  // resolveFixtureRecordToState forwards pixels
  const dyn = protocol.resolveFixtureRecordToState(pxDec.records[1], undefined, 200);
  assert.equal(dyn.pixels.length, 4);

  // Multi-cell 3D FixtureRig builds per-cell pixel materials for bar, tube, uplight ring, and 2D grid
  const rig = new rigMod.FixtureRig();
  rig.loadFixtures([
    {
      fixtureId: 'bar1',
      member: 0,
      name: 'LED Bar',
      category: 'pixel_bar',
      pixelCount: 4,
      pixelShape: 'bar',
      position: [-2, 3, 0],
      rotation: [0, 0, 0, 1],
      mount: 'world',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 40,
      maxBeamDeg: 40,
      maxFlux: 10,
      rangeM: 12,
      castsShadow: false,
      throwsLight: true,
    },
    {
      fixtureId: 'tube1',
      member: 0,
      name: 'LED Tube',
      category: 'pixel_bar',
      pixelCount: 8,
      pixelShape: 'tube',
      position: [0, 1.5, 0],
      rotation: [0, 0, 0, 1],
      mount: 'world',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 60,
      maxBeamDeg: 60,
      maxFlux: 8,
      rangeM: 10,
      castsShadow: false,
      throwsLight: true,
    },
    {
      fixtureId: 'ring1',
      member: 0,
      name: 'Uplight Ring',
      category: 'uplight',
      pixelCount: 6,
      pixelShape: 'ring',
      position: [2, 0, 0],
      rotation: [1, 0, 0, 0],
      mount: 'world',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 35,
      maxBeamDeg: 35,
      maxFlux: 10,
      rangeM: 12,
      castsShadow: false,
      throwsLight: true,
    },
    {
      fixtureId: 'grid1',
      member: 0,
      name: 'Pixel Matrix',
      category: 'pixel_bar',
      pixelCount: 4,
      pixelShape: 'grid',
      pixelCols: 2,
      pixelRows: 2,
      pixelSerpentine: true,
      position: [4, 2, 0],
      rotation: [0, 0, 0, 1],
      mount: 'world',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 50,
      maxBeamDeg: 50,
      maxFlux: 12,
      rangeM: 12,
      castsShadow: false,
      throwsLight: true,
    },
  ]);

  const list = rig.fixtures;
  assert.equal(list.length, 4);
  assert.equal(list[0].pixelMaterials.length, 4);
  assert.equal(list[1].pixelMaterials.length, 8);
  assert.equal(list[2].pixelMaterials.length, 6);
  assert.equal(list[3].pixelMaterials.length, 4);

  // Update drives distinct per-cell colours and leaves dark cells subtly dark
  rig.update(
    0.016,
    new Map([
      [
        'bar1:0',
        {
          ...protocol.createDefaultFixtureState(),
          dimmer: 1,
          pixels: [
            [1, 0, 0],
            [0, 0, 0],
            [0, 0, 1],
            [1, 1, 1],
          ],
        },
      ],
    ]),
    true
  );
  assert.ok(list[0].pixelMaterials[0].color.r > 1.5);
  assert.ok(list[0].pixelMaterials[1].color.r < 0.1);
  assert.ok(list[0].pixelMaterials[2].color.b > 1.5);
  rig.dispose();
});

runTest('F4.1 protocol and bridge validate floorplan.set, floorplan.calibrate, and safe URLs', () => {
  const sampleUrl = '/viz/floorplans/0123456789abcdef0123456789abcdef.png';
  assert.equal(protocol.isSafeFloorPlanUrl(sampleUrl), true);
  assert.equal(protocol.isSafeFloorPlanUrl('data:image/png;base64,AAAA'), true);
  assert.equal(protocol.isSafeFloorPlanUrl('data:image/jpeg;base64,AAAA'), true);
  assert.equal(protocol.isSafeFloorPlanUrl('data:image/webp;base64,AAAA'), true);
  assert.equal(protocol.isSafeFloorPlanUrl('https://evil.example/plan.png'), false);
  assert.equal(protocol.isSafeFloorPlanUrl('/viz/floorplans/../secret.png'), false);
  assert.equal(protocol.isSafeFloorPlanUrl('data:image/svg+xml;base64,AAAA'), false);

  const scaled = protocol.scaleFloorPlanFromDistance(10, 20, 2, 5);
  assert.ok(scaled);
  assert.ok(Math.abs(scaled.widthM - 25) < 1e-6);
  assert.ok(Math.abs(scaled.lengthM - 50) < 1e-6);

  const validSet = bridge.validateInboundMessage({
    type: 'floorplan.set',
    floorPlan: {
      imageRef: '0123456789abcdef0123456789abcdef.png',
      url: sampleUrl,
      name: 'Ballroom',
      widthM: 18,
      lengthM: 24,
      offsetX: 1.25,
      offsetZ: -0.75,
      rotationDeg: 90,
      opacity: 2.0,
      visible: true,
      showInPresentation: false,
    },
  });
  assert.ok(validSet);
  assert.equal(validSet.type, 'floorplan.set');
  assert.equal(validSet.floorPlan.opacity, 1);
  assert.equal(validSet.floorPlan.rotationDeg, 90);
  assert.equal(validSet.floorPlan.showInPresentation, false);

  assert.deepEqual(bridge.validateInboundMessage({ type: 'floorplan.set', floorPlan: null }), {
    type: 'floorplan.set',
    floorPlan: null,
  });
  assert.equal(
    bridge.validateInboundMessage({
      type: 'floorplan.set',
      floorPlan: { url: 'https://evil.example/a.png', widthM: 10, lengthM: 10 },
    }),
    null
  );

  assert.deepEqual(bridge.validateInboundMessage({ type: 'floorplan.calibrate', active: true }), {
    type: 'floorplan.calibrate',
    active: true,
  });
  assert.equal(bridge.validateInboundMessage({ type: 'floorplan.calibrate', active: 'yes' }), null);

  // Scene envelope preserves floorPlan, tiers, and item tier when present, and omits when absent
  const legacyEnv = {
    type: 'scene',
    version: 1,
    generation: 1,
    patchRevision: 1,
    sceneRevision: 1,
    scene: {
      name: 'Legacy',
      room: { width: 12, length: 16, height: 4, danceFloorWidth: 6, danceFloorLength: 6 },
      structures: [],
      fixtures: [],
      models: [],
    },
  };
  const adaptedLegacy = protocol.adaptSceneEnvelope(legacyEnv);
  assert.equal(adaptedLegacy.floorPlan, undefined);
  assert.equal(adaptedLegacy.tiers, undefined);

  const f4Env = {
    ...legacyEnv,
    scene: {
      ...legacyEnv.scene,
      floorPlan: {
        imageRef: '0123456789abcdef0123456789abcdef.png',
        url: sampleUrl,
        name: 'Ballroom',
        widthM: 12,
        lengthM: 16,
        offsetX: 0,
        offsetZ: 0,
        rotationDeg: 0,
        opacity: 0.65,
        visible: true,
        showInPresentation: false,
      },
      tiers: [
        { id: 'base', name: 'Base' },
        { id: 'gold', name: 'Gold' },
        { id: 'platinum', name: 'Platinum' },
      ],
      structures: [
        {
          id: 't-gold',
          name: 'Gold Truss',
          kind: 'truss',
          position: [0, 3.5, 0],
          rotation: [0, 0, 0, 1],
          size: [4, 0.3, 0.3],
          tier: 'gold',
        },
      ],
      fixtures: [
        {
          fixtureId: 'fx-plat',
          member: 0,
          name: 'Spot',
          modelId: 'm1',
          address: 1,
          groups: [],
          position: [0, 3, 0],
          rotation: [0, 0, 0, 1],
          tier: 'platinum',
        },
      ],
      objects: [
        {
          id: 'obj-gold',
          name: 'LED Wall',
          modelRef: 'led_wall',
          position: [0, 0, 3],
          rotation: [0, 0, 0, 1],
          scale: [1, 1, 1],
          tier: 'gold',
        },
      ],
    },
  };
  const adaptedF4 = protocol.adaptSceneEnvelope(f4Env);
  assert.equal(adaptedF4.floorPlan?.url, sampleUrl);
  assert.equal(adaptedF4.tiers?.length, 3);
  assert.equal(adaptedF4.trusses[0].tier, 'gold');
  assert.equal(adaptedF4.fixtures[0].tier, 'platinum');
  assert.equal(adaptedF4.objects?.[0].tier, 'gold');
});

runTest('F4.1 VenueScene floor-plan underlay works on Lite tier and hides in Presentation mode by default', () => {
  const prevDoc = globalThis.document;
  const noopCtx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => ({ addColorStop() {} });
        return () => {};
      },
    }
  );
  globalThis.document = {
    createElement: () => ({ width: 256, height: 256, getContext: () => noopCtx }),
    createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
  };
  try {
    const baseSpec = mockMod.createMockVenueSpec();
    const venue = new venueSceneMod.VenueScene(
      {
        ...baseSpec,
        floorPlan: {
          imageRef: '0123456789abcdef0123456789abcdef.png',
          url: '/viz/floorplans/0123456789abcdef0123456789abcdef.png',
          name: 'Ballroom',
          widthM: 16,
          lengthM: 22,
          offsetX: 1.5,
          offsetZ: -2.0,
          rotationDeg: 90,
          opacity: 0.55,
          visible: true,
          showInPresentation: false,
        },
      },
      'lite'
    );
    assert.equal(venue.isFloorPlanVisible(), true);
    assert.equal(venue.getFloorPlanSpec()?.rotationDeg, 90);

    // Presentation mode hides floor plan unless toggled on
    venue.setFloorPlanPresentationMode(true);
    assert.equal(venue.isFloorPlanVisible(), false);

    // Toggling showInPresentation on makes it visible in Presentation mode
    venue.setFloorPlan({
      ...venue.getFloorPlanSpec(),
      showInPresentation: true,
    });
    assert.equal(venue.isFloorPlanVisible(), true);

    // Exiting Presentation mode keeps it visible; clearing removes it
    venue.setFloorPlanPresentationMode(false);
    assert.equal(venue.isFloorPlanVisible(), true);
    venue.setFloorPlan(null);
    assert.equal(venue.isFloorPlanVisible(), false);
    venue.dispose();
  } finally {
    if (prevDoc === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDoc;
    }
  }
});

runTest('F4.2 package tiers cumulative visibility across VenueScene, FixtureRig, and VenueObjects', () => {
  const tiers = [
    { id: 'base', name: 'Base' },
    { id: 'gold', name: 'Gold' },
    { id: 'platinum', name: 'Platinum' },
  ];

  // Pure cumulative visibility checks
  assert.equal(protocol.isVisibleInPackageTier(undefined, 'base', tiers), true);
  assert.equal(protocol.isVisibleInPackageTier('base', 'base', tiers), true);
  assert.equal(protocol.isVisibleInPackageTier('gold', 'base', tiers), false);
  assert.equal(protocol.isVisibleInPackageTier('gold', 'gold', tiers), true);
  assert.equal(protocol.isVisibleInPackageTier('gold', 'platinum', tiers), true);
  assert.equal(protocol.isVisibleInPackageTier('platinum', 'gold', tiers), false);
  assert.equal(protocol.isVisibleInPackageTier('platinum', 'platinum', tiers), true);
  assert.equal(protocol.isVisibleInPackageTier('platinum', null, tiers), true);

  // Bridge validation for view.packageTier
  const validTier = bridge.validateInboundMessage({
    type: 'view.packageTier',
    tierId: 'gold',
    tiers,
  });
  assert.deepEqual(validTier, { type: 'view.packageTier', tierId: 'gold', tiers });
  assert.deepEqual(bridge.validateInboundMessage({ type: 'view.packageTier', tierId: null }), {
    type: 'view.packageTier',
    tierId: null,
  });
  assert.equal(bridge.validateInboundMessage({ type: 'view.packageTier', tierId: '<bad>' }), null);

  const prevDoc = globalThis.document;
  const noopCtx = new Proxy(
    {},
    {
      get: (_t, prop) => {
        if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => ({ addColorStop() {} });
        return () => {};
      },
    }
  );
  globalThis.document = {
    createElement: () => ({ width: 256, height: 256, getContext: () => noopCtx }),
    createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
  };
  try {
    const baseSpec = mockMod.createMockVenueSpec();
    const venue = new venueSceneMod.VenueScene(
      {
        ...baseSpec,
        tiers,
        trusses: [
          { id: 't-base', name: 'Base Truss', position: [0, 3.5, 2], length: 4, orientation: 'x', size: 0.3 },
          { id: 't-gold', name: 'Gold Truss', position: [0, 3.5, 0], length: 4, orientation: 'x', size: 0.3, tier: 'gold' },
          { id: 't-plat', name: 'Plat Truss', position: [0, 3.5, -2], length: 4, orientation: 'x', size: 0.3, tier: 'platinum' },
        ],
      },
      'lite'
    );

    const rig = new rigMod.FixtureRig();
    const baseFxSpec = {
      category: 'wash_par',
      position: [0, 3, 0],
      rotation: [0, 0, 0, 1],
      mount: 'world',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 25,
      maxBeamDeg: 25,
      maxFlux: 10,
      rangeM: 12,
      castsShadow: false,
      throwsLight: true,
    };
    rig.loadFixtures([
      { ...baseFxSpec, fixtureId: 'fx-base', member: 0, name: 'Base Par' },
      { ...baseFxSpec, fixtureId: 'fx-gold', member: 0, name: 'Gold Par', tier: 'gold' },
      { ...baseFxSpec, fixtureId: 'fx-plat', member: 0, name: 'Plat Par', tier: 'platinum' },
    ]);

    const objs = new venueObjectsMod.VenueObjectsManager({
      onPatchMaterials: () => {},
      onContentChanged: () => {},
    });
    const bounds = { minX: -8, maxX: 8, minY: 0, maxY: 4.5, minZ: -10, maxZ: 10 };
    objs.loadObjects(
      [
        { id: 'o-base', name: 'DJ Booth', modelRef: 'dj_booth', position: [0, 0, 4], rotation: [0, 0, 0, 1], scale: [1, 1, 1], visible: true },
        { id: 'o-gold', name: 'Table', modelRef: 'banquet_table_round', position: [-2, 0, 0], rotation: [0, 0, 0, 1], scale: [1, 1, 1], visible: true, tier: 'gold' },
        { id: 'o-plat', name: 'LED Wall', modelRef: 'led_wall', position: [0, 0, 5], rotation: [0, 0, 0, 1], scale: [1, 1, 1], visible: true, tier: 'platinum' },
      ],
      'lite',
      bounds
    );

    const findTruss = (id) => venue.getStructureTarget(id);
    const findFx = (id) => rig.fixtures.find((f) => f.spec.fixtureId === id);

    // Base tier: only Base visible
    venue.setPackageTierVisibility('base', tiers);
    rig.setPackageTierVisibility('base', tiers);
    objs.setPackageTierVisibility('base', tiers);
    assert.equal(findTruss('t-base')?.group.visible, true);
    assert.equal(findTruss('t-gold')?.group.visible, false);
    assert.equal(findTruss('t-plat')?.group.visible, false);
    assert.equal(findFx('fx-base')?.root.visible, true);
    assert.equal(findFx('fx-gold')?.root.visible, false);
    assert.equal(findFx('fx-plat')?.root.visible, false);
    assert.equal(objs.getObjectTarget('o-base')?.group.visible, true);
    assert.equal(objs.getObjectTarget('o-gold')?.group.visible, false);
    assert.equal(objs.getObjectTarget('o-plat')?.group.visible, false);

    // Gold tier: Base + Gold visible, Platinum hidden
    venue.setPackageTierVisibility('gold', tiers);
    rig.setPackageTierVisibility('gold', tiers);
    objs.setPackageTierVisibility('gold', tiers);
    assert.equal(findTruss('t-base')?.group.visible, true);
    assert.equal(findTruss('t-gold')?.group.visible, true);
    assert.equal(findTruss('t-plat')?.group.visible, false);
    assert.equal(findFx('fx-base')?.root.visible, true);
    assert.equal(findFx('fx-gold')?.root.visible, true);
    assert.equal(findFx('fx-plat')?.root.visible, false);
    assert.equal(objs.getObjectTarget('o-base')?.group.visible, true);
    assert.equal(objs.getObjectTarget('o-gold')?.group.visible, true);
    assert.equal(objs.getObjectTarget('o-plat')?.group.visible, false);

    // Platinum tier: all visible
    venue.setPackageTierVisibility('platinum', tiers);
    rig.setPackageTierVisibility('platinum', tiers);
    objs.setPackageTierVisibility('platinum', tiers);
    assert.equal(findTruss('t-plat')?.group.visible, true);
    assert.equal(findFx('fx-plat')?.root.visible, true);
    assert.equal(objs.getObjectTarget('o-plat')?.group.visible, true);

    venue.dispose();
    rig.dispose();
    objs.dispose();
  } finally {
    if (prevDoc === undefined) {
      delete globalThis.document;
    } else {
      globalThis.document = prevDoc;
    }
  }
});

console.log(`\nTests finished: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}
