import * as THREE from 'three';
import {
  createDefaultFixtureState,
  fixtureKeyString,
  type FixtureDynamicState,
  type FixtureSpec,
  type VenueSceneSpec,
} from './protocol';

/**
 * P0 mock banquet hall show and procedural animator.
 * Single file to be deleted in P1 once live /api/viz/scene and /api/viz/stream arrive.
 *
 * Venue: 18 x 24 m banquet hall, 4.5 m ceiling, dance floor at origin,
 * DJ booth at front (+Z), two 12 m box trusses at 3.5 m trim, two 2.2 m totems.
 * Rig (25 fixtures):
 *   - 8 hybrid moving heads (4 front truss, 4 back truss)
 *   - 4 washes (2 front truss, 2 back truss)
 *   - 8 RGBW wall uplights (shared id 'uplight_wall', members 0..7)
 *   - 2 strobes (front truss)
 *   - 1 RGBW 8-cell pixel bar (on DJ booth)
 *   - 2 totem moving heads (upright on left/right totems)
 */

export const MOCK_PHASE_NAMES = [
  'Slow Look',
  'Fast Sweep',
  'Gobo & Prism',
  'Strobe Burst',
  'Pixel Bar Chase',
  'Full White Stress',
] as const;

const PHASE_DURATION_SEC = 6.0;

function quatFromEuler(x: number, y: number, z: number): [number, number, number, number] {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, 'YXZ'));
  return [q.x, q.y, q.z, q.w];
}

export function createMockVenueSpec(): VenueSceneSpec {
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
      position: [0, 3.5, 3.6] as [number, number, number],
      length: 11.2,
      orientation: 'x' as const,
      size: 0.29,
    },
    {
      id: 'truss_back',
      name: 'Back Truss',
      position: [0, 3.5, -3.2] as [number, number, number],
      length: 11.2,
      orientation: 'x' as const,
      size: 0.29,
    },
    {
      id: 'totem_left',
      name: 'Left Totem',
      position: [-4.1, 1.1, 6.4] as [number, number, number],
      length: 2.2,
      orientation: 'vertical' as const,
      size: 0.29,
    },
    {
      id: 'totem_right',
      name: 'Right Totem',
      position: [4.1, 1.1, 6.4] as [number, number, number],
      length: 2.2,
      orientation: 'vertical' as const,
      size: 0.29,
    },
  ];

  const fixtures: FixtureSpec[] = [];
  const identityQ: [number, number, number, number] = [0, 0, 0, 1];
  const trimUnder = 3.5 - 0.15;

  // 8 hybrid moving heads (4 front truss, 4 back truss)
  const moverXs = [-4.6, -1.65, 1.65, 4.6];
  for (let i = 0; i < 4; i++) {
    fixtures.push({
      fixtureId: `hybrid_${i + 1}`,
      member: 0,
      name: `Hybrid F${i + 1}`,
      category: 'moving_head',
      position: [moverXs[i], trimUnder, 3.6],
      rotation: identityQ,
      mount: 'hung',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 5,
      maxBeamDeg: 28,
      maxFlux: 16.0,
      rangeM: 16.0,
      castsShadow: true,
      throwsLight: true,
    });
  }
  for (let i = 0; i < 4; i++) {
    fixtures.push({
      fixtureId: `hybrid_${i + 5}`,
      member: 0,
      name: `Hybrid B${i + 1}`,
      category: 'moving_head',
      position: [moverXs[i], trimUnder, -3.2],
      rotation: identityQ,
      mount: 'hung',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 5,
      maxBeamDeg: 28,
      maxFlux: 16.0,
      rangeM: 16.0,
      castsShadow: true,
      throwsLight: true,
    });
  }

  // 4 washes (2 front truss, 2 back truss)
  const washCoords: Array<[string, string, number, number]> = [
    ['wash_1', 'Wash FL', -3.15, 3.6],
    ['wash_2', 'Wash FR', 3.15, 3.6],
    ['wash_3', 'Wash BL', -3.15, -3.2],
    ['wash_4', 'Wash BR', 3.15, -3.2],
  ];
  for (const [id, name, wx, wz] of washCoords) {
    fixtures.push({
      fixtureId: id,
      member: 0,
      name,
      category: 'wash',
      position: [wx, trimUnder, wz],
      rotation: identityQ,
      mount: 'hung',
      panRangeDeg: 540,
      tiltRangeDeg: 240,
      minBeamDeg: 18,
      maxBeamDeg: 52,
      maxFlux: 12.0,
      rangeM: 13.0,
      castsShadow: true,
      throwsLight: true,
    });
  }

  // 2 moving heads on totems (upright at y = 2.22 m -> 180 deg turn about local X)
  const uprightQ: [number, number, number, number] = quatFromEuler(Math.PI, 0, 0);
  fixtures.push(
    {
      fixtureId: 'totem_mh_1',
      member: 0,
      name: 'Totem Head L',
      category: 'moving_head',
      position: [-4.1, 2.22, 6.4],
      rotation: uprightQ,
      mount: 'upright',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 5,
      maxBeamDeg: 26,
      maxFlux: 15.0,
      rangeM: 16.0,
      castsShadow: true,
      throwsLight: true,
    },
    {
      fixtureId: 'totem_mh_2',
      member: 0,
      name: 'Totem Head R',
      category: 'moving_head',
      position: [4.1, 2.22, 6.4],
      rotation: uprightQ,
      mount: 'upright',
      panRangeDeg: 540,
      tiltRangeDeg: 270,
      minBeamDeg: 5,
      maxBeamDeg: 26,
      maxFlux: 15.0,
      rangeM: 16.0,
      castsShadow: true,
      throwsLight: true,
    }
  );

  // 2 strobes on Front truss angled down-and-back towards dance floor (-Z, -Y)
  // Canonical HUNG beam is local -Y; +X rotation tilts -Y toward -Z
  const strobeQuat = quatFromEuler(0.75, 0, 0);
  fixtures.push(
    {
      fixtureId: 'strobe_1',
      member: 0,
      name: 'Strobe L',
      category: 'strobe',
      position: [-0.65, trimUnder - 0.08, 3.6],
      rotation: strobeQuat,
      mount: 'hung',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 75,
      maxBeamDeg: 75,
      maxFlux: 22.0,
      rangeM: 15.0,
      castsShadow: false,
      throwsLight: true,
    },
    {
      fixtureId: 'strobe_2',
      member: 0,
      name: 'Strobe R',
      category: 'strobe',
      position: [0.65, trimUnder - 0.08, 3.6],
      rotation: strobeQuat,
      mount: 'hung',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 75,
      maxBeamDeg: 75,
      maxFlux: 22.0,
      rangeM: 15.0,
      castsShadow: false,
      throwsLight: true,
    }
  );

  // 1 RGBW pixel bar (8 cells) mounted on top edge of DJ booth facing dance floor (-Z)
  // Rotate local -Y by +PI/2 around X to point along -Z (with slight upward angle)
  const barQuat = quatFromEuler(Math.PI * 0.5 + 0.14, 0, 0);
  fixtures.push({
    fixtureId: 'pixel_bar_1',
    member: 0,
    name: 'Pixel Bar 8',
    category: 'pixel_bar',
    position: [0, 1.54, 9.54],
    rotation: barQuat,
    mount: 'upright',
    panRangeDeg: 0,
    tiltRangeDeg: 0,
    minBeamDeg: 65,
    maxBeamDeg: 65,
    maxFlux: 9.0,
    rangeM: 10.0,
    castsShadow: false,
    throwsLight: true,
    pixelCount: 8,
  });

  // 8 RGBW wall uplights sharing permanent fixtureId 'uplight_wall' with member 0..7
  // Standing floor uplights: 180 deg about local X (beam points +Y) with slight tilt toward walls
  const uplightZs = [-7.2, -2.4, 2.4, 7.2];
  for (let i = 0; i < 4; i++) {
    fixtures.push({
      fixtureId: 'uplight_wall',
      member: i,
      name: `Uplight L${i + 1}`,
      category: 'uplight',
      position: [-8.65, 0.01, uplightZs[i]],
      rotation: quatFromEuler(Math.PI, 0, 0.14),
      mount: 'floor',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 38,
      maxBeamDeg: 38,
      maxFlux: 7.5,
      rangeM: 5.5,
      castsShadow: false,
      throwsLight: true,
    });
  }
  for (let i = 0; i < 4; i++) {
    fixtures.push({
      fixtureId: 'uplight_wall',
      member: i + 4,
      name: `Uplight R${i + 1}`,
      category: 'uplight',
      position: [8.65, 0.01, uplightZs[i]],
      rotation: quatFromEuler(Math.PI, 0, -0.14),
      mount: 'floor',
      panRangeDeg: 0,
      tiltRangeDeg: 0,
      minBeamDeg: 38,
      maxBeamDeg: 38,
      maxFlux: 7.5,
      rangeM: 5.5,
      castsShadow: false,
      throwsLight: true,
    });
  }

  return { room, trusses, fixtures };
}

function hslToLinearRgb(h: number, s: number, l: number): [number, number, number] {
  const c = new THREE.Color().setHSL(((h % 1) + 1) % 1, s, l);
  return [c.r, c.g, c.b];
}

export class MockShowAnimator {
  public readonly states = new Map<string, FixtureDynamicState>();
  private readonly specs: FixtureSpec[];
  private pinnedPhase: number | null = null;
  private currentPhase = 0;

  constructor(specs: FixtureSpec[]) {
    this.specs = specs;
    for (const s of specs) {
      const st = createDefaultFixtureState();
      if (s.category === 'pixel_bar') {
        st.pixels = Array.from({ length: s.pixelCount ?? 8 }, () => [0, 0, 0]);
      }
      this.states.set(fixtureKeyString(s), st);
    }
  }

  public setPinnedPhase(phase: number | null): void {
    this.pinnedPhase = phase;
  }

  public getCurrentPhase(): number {
    return this.currentPhase;
  }

  public getCurrentPhaseName(): string {
    return MOCK_PHASE_NAMES[this.currentPhase] ?? 'Slow Look';
  }

  public update(elapsedSec: number): Map<string, FixtureDynamicState> {
    const phaseCount = MOCK_PHASE_NAMES.length;
    const autoPhase = Math.floor(elapsedSec / PHASE_DURATION_SEC) % phaseCount;
    const phase =
      this.pinnedPhase !== null
        ? ((this.pinnedPhase % phaseCount) + phaseCount) % phaseCount
        : autoPhase;
    this.currentPhase = phase;

    let hybridIdx = 0;
    let washIdx = 0;
    let totemIdx = 0;

    for (const spec of this.specs) {
      const st = this.states.get(fixtureKeyString(spec))!;
      st.strobeHz = 0;
      st.strobeOn = true;
      st.splitMix = 0;
      st.goboSlot = 0;
      st.goboRpm = 0;
      st.prismFacets = 1;
      st.prismSpread = 0;
      st.prismRpm = 0;
      st.prismLinear = false;
      st.focus = 0;
      st.frost = 0;

      if (spec.category === 'moving_head') {
        const isTotem = spec.mount === 'upright';
        const idx = isTotem ? totemIdx++ : hybridIdx++;
        const sideSign = spec.position[0] >= 0 ? 1 : -1;
        const frontSign = spec.position[2] >= 0 ? 1 : -1;

        if (phase === 0) {
          // 0: Slow banquet look (warm amber + deep magenta)
          st.dimmer = 0.82;
          st.zoomRad = THREE.MathUtils.degToRad(13);
          st.panRad = Math.sin(elapsedSec * 0.42 + idx * 0.65) * 0.55;
          st.tiltRad = isTotem
            ? 1.18 + Math.sin(elapsedSec * 0.35 + idx) * 0.18
            : frontSign * 0.36 + Math.cos(elapsedSec * 0.38 + idx * 0.5) * 0.22;
          st.colorA =
            idx % 2 === 0 ? [1.0, 0.56, 0.14] : [0.88, 0.14, 0.58];
          st.colorB = [1.0, 0.85, 0.45];
          st.splitMix = idx % 3 === 0 ? 0.4 : 0;
          st.goboSlot = idx % 2 === 0 ? 1 : 0;
          st.goboRpm = 5;
        } else if (phase === 1) {
          // 1: Fast figure-8 sweep (tight 4.5-deg beam shafts in cyan / electric blue)
          st.dimmer = 0.96;
          st.zoomRad = THREE.MathUtils.degToRad(4.5);
          st.panRad = Math.sin(elapsedSec * 2.4 + idx * 0.7) * 1.05;
          st.tiltRad = isTotem
            ? 1.25 + Math.sin(elapsedSec * 4.8 + idx * 0.7) * 0.38
            : Math.sin(elapsedSec * 4.8 + idx * 0.7) * 0.68;
          st.colorA =
            idx % 2 === 0 ? [0.08, 0.88, 1.0] : [0.16, 0.32, 1.0];
        } else if (phase === 2) {
          // 2: Gobo + prism showcase (8-facet round & 6-facet linear prisms with crisp floor gobo pools)
          st.dimmer = 1.0;
          st.zoomRad = THREE.MathUtils.degToRad(7.5);
          st.panRad = sideSign * 0.38 + Math.sin(elapsedSec * 0.5 + idx) * 0.28;
          st.tiltRad = isTotem
            ? 1.32 + Math.sin(elapsedSec * 0.6 + idx) * 0.15
            : frontSign * 0.42 + Math.cos(elapsedSec * 0.45 + idx) * 0.18;
          st.colorA =
            idx % 2 === 0 ? [0.95, 0.2, 0.85] : [0.15, 0.95, 0.72];
          st.colorB = [1.0, 0.72, 0.12];
          st.splitMix = 0.3;
          st.goboSlot = [2, 3, 7, 1][idx % 4]; // star, tunnel, spiral, dots
          st.goboRpm = (idx % 2 === 0 ? 1 : -1) * 14;
          const useLinear = idx % 2 === 1;
          st.prismLinear = useLinear;
          st.prismFacets = useLinear ? 6 : 8;
          st.prismSpread = THREE.MathUtils.degToRad(useLinear ? 14 : 11);
          st.prismRpm = (idx % 2 === 0 ? -1 : 1) * 10;
        } else if (phase === 3) {
          // 3: Strobe look
          st.dimmer = 1.0;
          st.zoomRad = THREE.MathUtils.degToRad(10);
          st.panRad = sideSign * 0.25 * Math.sin(elapsedSec * 1.4 + idx);
          st.tiltRad = isTotem ? 1.25 : frontSign * 0.35;
          st.colorA = [0.78, 0.92, 1.0];
          st.strobeHz = idx % 2 === 0 ? 7.5 : 5.0;
        } else if (phase === 4) {
          // 4: Colour chase (soft beams backing the pixel bar)
          st.dimmer = 0.72;
          st.zoomRad = THREE.MathUtils.degToRad(16);
          st.panRad = Math.sin(elapsedSec * 0.7 + idx * 0.5) * 0.42;
          st.tiltRad = isTotem ? 1.35 : frontSign * 0.3;
          st.colorA = hslToLinearRgb(elapsedSec * 0.18 + idx * 0.12, 0.9, 0.52);
          st.goboSlot = 8;
          st.goboRpm = 8;
        } else {
          // 5: Full white stress pass (all 25 fixtures at 100%, gobos + prisms on)
          st.dimmer = 1.0;
          st.zoomRad = THREE.MathUtils.degToRad(18);
          st.panRad = Math.sin(elapsedSec * 0.9 + idx * 0.6) * 0.5;
          st.tiltRad = isTotem
            ? 1.26
            : frontSign * 0.32 + Math.cos(elapsedSec * 0.9 + idx) * 0.2;
          st.colorA = [1.0, 1.0, 1.0];
          st.goboSlot = idx % 2 === 0 ? 2 : 3;
          st.goboRpm = 12;
          st.prismFacets = 8;
          st.prismSpread = THREE.MathUtils.degToRad(10);
          st.prismRpm = -10;
        }
      } else if (spec.category === 'wash') {
        const wi = washIdx++;
        const frontSign = spec.position[2] >= 0 ? 1 : -1;
        st.zoomRad = THREE.MathUtils.degToRad(44);
        st.frost = 0.55;
        st.panRad = 0;
        st.tiltRad = frontSign * 0.22;

        if (phase === 0) {
          st.dimmer = 0.75;
          st.colorA = wi < 2 ? [0.95, 0.38, 0.18] : [0.55, 0.16, 0.85];
        } else if (phase === 1) {
          st.dimmer = 0.65;
          st.colorA = [0.08, 0.32, 0.95];
        } else if (phase === 2) {
          st.dimmer = 0.55;
          st.colorA = [0.24, 0.12, 0.65];
        } else if (phase === 3) {
          st.dimmer = 0.8;
          st.colorA = [0.65, 0.8, 1.0];
          st.strobeHz = 6.0;
        } else if (phase === 4) {
          st.dimmer = 0.75;
          st.colorA = hslToLinearRgb(elapsedSec * 0.22 + wi * 0.25, 0.85, 0.5);
        } else {
          st.dimmer = 1.0;
          st.colorA = [1.0, 1.0, 1.0];
        }
      } else if (spec.category === 'uplight') {
        st.zoomRad = THREE.MathUtils.degToRad(40);
        st.frost = 0.45;
        const m = spec.member;
        if (phase === 0) {
          st.dimmer = 0.85;
          st.colorA = [1.0, 0.42, 0.12];
        } else if (phase === 1) {
          st.dimmer = 0.85;
          st.colorA = [0.06, 0.45, 1.0];
        } else if (phase === 2) {
          st.dimmer = 0.78;
          st.colorA = [0.58, 0.08, 0.82];
        } else if (phase === 3) {
          st.dimmer = 0.9;
          st.colorA = [0.85, 0.92, 1.0];
          st.strobeHz = 8.0;
        } else if (phase === 4) {
          const wave = 0.5 + 0.5 * Math.sin(elapsedSec * 4.5 - m * 0.75);
          st.dimmer = 0.35 + 0.65 * wave;
          st.colorA = hslToLinearRgb(elapsedSec * 0.28 + m * 0.125, 0.95, 0.5);
        } else {
          st.dimmer = 1.0;
          st.colorA = [1.0, 1.0, 1.0];
        }
      } else if (spec.category === 'strobe') {
        st.zoomRad = THREE.MathUtils.degToRad(74);
        st.frost = 0.6;
        if (phase === 3) {
          st.dimmer = 1.0;
          st.colorA = [1.0, 0.97, 0.95];
          st.strobeHz = spec.fixtureId === 'strobe_1' ? 11.0 : 9.0;
        } else if (phase === 5) {
          st.dimmer = 1.0;
          st.colorA = [1.0, 1.0, 1.0];
        } else {
          st.dimmer = 0.0;
          st.colorA = [1.0, 1.0, 1.0];
        }
      } else if (spec.category === 'pixel_bar') {
        st.zoomRad = THREE.MathUtils.degToRad(62);
        st.frost = 0.5;
        const count = spec.pixelCount ?? 8;
        if (!st.pixels || st.pixels.length !== count) {
          st.pixels = Array.from({ length: count }, () => [0, 0, 0]);
        }

        if (phase === 4) {
          // Vivid 8-cell comet + rainbow chase
          st.dimmer = 1.0;
          const headPos = (elapsedSec * 7.5) % count;
          for (let c = 0; c < count; c++) {
            const dist = Math.min(
              Math.abs(c - headPos),
              count - Math.abs(c - headPos)
            );
            const pulse = Math.max(0.18, Math.exp(-dist * 0.85));
            const rgb = hslToLinearRgb(elapsedSec * 0.35 + c / count, 0.96, 0.52);
            st.pixels[c][0] = rgb[0] * pulse;
            st.pixels[c][1] = rgb[1] * pulse;
            st.pixels[c][2] = rgb[2] * pulse;
          }
        } else if (phase === 5) {
          st.dimmer = 1.0;
          for (let c = 0; c < count; c++) {
            st.pixels[c][0] = 1.0;
            st.pixels[c][1] = 1.0;
            st.pixels[c][2] = 1.0;
          }
        } else if (phase === 3) {
          st.dimmer = 1.0;
          st.strobeHz = 10.0;
          for (let c = 0; c < count; c++) {
            st.pixels[c][0] = 0.9;
            st.pixels[c][1] = 0.95;
            st.pixels[c][2] = 1.0;
          }
        } else {
          st.dimmer = 0.85;
          for (let c = 0; c < count; c++) {
            const rgb = hslToLinearRgb(
              elapsedSec * 0.1 + c * 0.08 + phase * 0.2,
              0.85,
              0.46
            );
            st.pixels[c][0] = rgb[0];
            st.pixels[c][1] = rgb[1];
            st.pixels[c][2] = rgb[2];
          }
        }
      }
    }

    return this.states;
  }
}
