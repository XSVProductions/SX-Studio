import assert from 'node:assert/strict';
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
  // Cross-origin rejected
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
  // Non-parent window rejected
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
  // Top-level self window rejected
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

runTest('bridge validates P0 and P1 inbound messages and clamps ranges', () => {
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

  const conn = bridge.validateInboundMessage({
    type: 'stream.connect',
    url: '/api/viz/stream',
    ticket: 'one-use-ticket',
  });
  assert.deepEqual(conn, {
    type: 'stream.connect',
    url: '/api/viz/stream',
    ticket: 'one-use-ticket',
  });

  assert.equal(bridge.validateInboundMessage({ type: 'unknown' }), null);
  assert.equal(bridge.validateInboundMessage({ type: 'active.set', active: 'yes' }), null);
  assert.equal(bridge.validateInboundMessage({ type: 'camera.preset', name: 'mars' }), null);
});

runTest('binary frame codec round-trips 32B header + 64B records', () => {
  const rec0 = {
    slotIndex: 0,
    state: {
      ...protocol.createDefaultFixtureState(),
      panRad: 1.25,
      tiltRad: -0.5,
      dimmer: 0.85,
      colorA: [1.0, 0.25, 0.5],
      colorB: [0.1, 0.9, 0.2],
      splitMix: 0.5,
      goboSlot: 3,
      goboRpm: 12.5,
      prismFacets: 8,
      prismRpm: -10,
      zoomRad: 0.24,
      focus: 0.5,
      frost: 0.25,
      strobeHz: 8.5,
      strobeOn: true,
    },
  };
  const rec1 = {
    slotIndex: 7,
    state: {
      ...protocol.createDefaultFixtureState(),
      dimmer: 0.4,
      strobeOn: false,
    },
  };

  const buf = protocol.encodeBinaryFrame(
    {
      version: 1,
      flags: 0,
      seq: 42,
      clockMs: 123456.75,
      generation: 3,
      patchRevision: 19,
    },
    [rec0, rec1]
  );

  assert.equal(
    buf.byteLength,
    protocol.BINARY_HEADER_BYTES + 2 * protocol.BINARY_FIXTURE_BYTES
  );

  const decoded = protocol.decodeBinaryFrame(buf);
  assert.ok(decoded);
  assert.equal(decoded.header.seq, 42);
  assert.equal(decoded.header.clockMs, 123456.75);
  assert.equal(decoded.header.generation, 3);
  assert.equal(decoded.header.patchRevision, 19);
  assert.equal(decoded.records.length, 2);

  const d0 = decoded.records[0];
  assert.equal(d0.slotIndex, 0);
  assert.ok(Math.abs(d0.state.panRad - 1.25) < 1e-5);
  assert.ok(Math.abs(d0.state.tiltRad - -0.5) < 1e-5);
  assert.ok(Math.abs(d0.state.dimmer - 0.85) < 1e-5);
  assert.equal(d0.state.goboSlot, 3);
  assert.equal(d0.state.prismFacets, 8);
  assert.ok(Math.abs(d0.state.strobeHz - 8.5) < 0.07);
  assert.equal(d0.state.strobeOn, true);

  assert.equal(decoded.records[1].slotIndex, 7);
  assert.equal(decoded.records[1].state.strobeOn, false);

  // Truncated buffer rejected cleanly
  assert.equal(protocol.decodeBinaryFrame(buf.slice(0, 40)), null);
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

  // Near front truss -> snaps hung under truss with exact distanceAlongM
  const s1 = setup.snapPositionToMounts([-1.5, 3.2, 3.75], trusses, room);
  assert.equal(s1.snapped, true);
  assert.equal(s1.parentId, 'truss_front');
  assert.equal(s1.mount, 'hung');
  assert.ok(Math.abs(s1.position[1] - 3.35) < 1e-5);
  assert.ok(Math.abs(s1.distanceAlongM - 3.5) < 1e-5);

  // Near totem top -> snaps upright onto totem
  const s2 = setup.snapPositionToMounts([-3.9, 2.35, 6.5], trusses, room);
  assert.equal(s2.snapped, true);
  assert.equal(s2.parentId, 'totem_left');
  assert.equal(s2.mount, 'upright');
  assert.ok(Math.abs(s2.position[1] - 2.22) < 1e-5);

  // Near floor -> snaps to floor uplight mount
  const s3 = setup.snapPositionToMounts([-8.2, 0.2, 1.0], trusses, room);
  assert.equal(s3.snapped, true);
  assert.equal(s3.parentId, null);
  assert.equal(s3.mount, 'floor');
  assert.ok(Math.abs(s3.position[1] - 0.01) < 1e-5);
});

console.log(`\nTests finished: ${passed} passed, ${failed} failed`);
if (failed > 0) {
  process.exit(1);
}
