import * as THREE from 'three';
import type {
  LedScreenMode,
  LedScreenPattern,
  LedScreenSpec,
  QualityTier,
  Vec3,
  VenueObjectSpec,
} from '../protocol';

export interface ScreenBounceSample {
  color: Vec3;
  luminance: number;
}

export interface ScreenPatch {
  screenId?: string;
  mode?: LedScreenMode;
  pattern?: LedScreenPattern;
  mediaUrl?: string | null;
  pixels?: Vec3[];
  brightness?: number;
  lightRoom?: boolean;
}

/** Uses the screen renderer for the LED wall placed by the venue editor. */
export function resolveVenueScreens(
  objects: VenueObjectSpec[],
  screens: LedScreenSpec[]
): { objects: VenueObjectSpec[]; screens: LedScreenSpec[] } {
  const panels = new Map(screens.map((screen) => [screen.id, screen]));
  const props = objects.filter((object) => {
    if (!['led_wall', 'builtin:led_wall'].includes(object.modelRef)) return true;
    const explicit = panels.get(object.id);
    panels.set(object.id, {
      id: object.id,
      name: object.name,
      position: object.position,
      rotation: object.rotation,
      width: 4 * object.scale[0],
      height: 2.25 * object.scale[1],
      pattern: 'grid',
      ...explicit,
      visible: object.visible && explicit?.visible !== false,
      objectId: object.id,
    });
    return false;
  });
  return { objects: props, screens: [...panels.values()] };
}

const DATA_IMAGE_RE = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i;
const DATA_VIDEO_RE = /^data:video\/(webm|mp4);base64,[A-Za-z0-9+/=]+$/i;

/**
 * Strictly validates screen image/video URLs.
 * Allows same-origin relative paths (/viz/..., /api/viz/..., ./assets/...),
 * blob URLs, data:image/(png|jpeg|webp), data:video/(webm|mp4), and the
 * built-in offline demo://video broadcast feed. Rejects external hosts,
 * protocol-relative URLs, and path traversal.
 */
export function validateScreenMediaUrl(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 4_000_000) return null;
  if (trimmed === 'demo://video') return trimmed;
  if (DATA_IMAGE_RE.test(trimmed) || DATA_VIDEO_RE.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('blob:')) {
    return trimmed;
  }
  if (trimmed.includes('..') || trimmed.includes('\\')) return null;
  if (trimmed.startsWith('//')) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) return null;
  if (trimmed.startsWith('/') || trimmed.startsWith('./')) {
    return trimmed;
  }
  return null;
}

/**
 * Computes average emitted RGB and Rec.709 luminance from a flat pixel RGB array.
 */
export function computeAverageRgb(pixels: readonly Vec3[]): ScreenBounceSample {
  if (!pixels || pixels.length === 0) {
    return { color: [0, 0, 0], luminance: 0 };
  }
  let r = 0;
  let g = 0;
  let b = 0;
  for (let i = 0; i < pixels.length; i++) {
    const p = pixels[i];
    r += Math.max(0, Math.min(1, p[0]));
    g += Math.max(0, Math.min(1, p[1]));
    b += Math.max(0, Math.min(1, p[2]));
  }
  const inv = 1 / pixels.length;
  const cr = r * inv;
  const cg = g * inv;
  const cb = b * inv;
  const luminance = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb;
  return { color: [cr, cg, cb], luminance };
}

/**
 * Computes average emitted RGB and Rec.709 luminance from an RGBA byte buffer.
 */
export function computeAverageRgbaBytes(
  data: Uint8Array | Uint8ClampedArray
): ScreenBounceSample {
  const count = Math.floor(data.length / 4);
  if (count <= 0) return { color: [0, 0, 0], luminance: 0 };
  let r = 0;
  let g = 0;
  let b = 0;
  for (let i = 0; i < count * 4; i += 4) {
    r += data[i];
    g += data[i + 1];
    b += data[i + 2];
  }
  const scale = 1 / (count * 255);
  const cr = r * scale;
  const cg = g * scale;
  const cb = b * scale;
  const luminance = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb;
  return { color: [cr, cg, cb], luminance };
}

function hslToRgb01(h: number, s: number, l: number): [number, number, number] {
  const hh = ((h % 1) + 1) % 1;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hh * 6) % 2) - 1));
  const m = l - c * 0.5;
  let r = 0;
  let g = 0;
  let b = 0;
  const sector = Math.floor(hh * 6);
  if (sector === 0) {
    r = c;
    g = x;
  } else if (sector === 1) {
    r = x;
    g = c;
  } else if (sector === 2) {
    g = c;
    b = x;
  } else if (sector === 3) {
    g = x;
    b = c;
  } else if (sector === 4) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }
  return [r + m, g + m, b + m];
}

/**
 * Renders procedural pixel-mapped LED wall patterns directly into an RGBA buffer
 * (row 0 = bottom, row rows-1 = top) and returns the exact mean room-bounce color.
 */
export function generatePatternPixels(
  pattern: LedScreenPattern,
  cols: number,
  rows: number,
  timeSec: number,
  out: Uint8Array
): ScreenBounceSample {
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  const total = cols * rows;

  for (let y = 0; y < rows; y++) {
    const v = rows > 1 ? y / (rows - 1) : 0.5;
    for (let x = 0; x < cols; x++) {
      const u = cols > 1 ? x / (cols - 1) : 0.5;
      let r = 0;
      let g = 0;
      let b = 0;

      if (pattern === 'spectrum') {
        // Touring audio-reactive multi-band LED equalizer with warm-gold peak caps
        const band = Math.floor(u * 16);
        const symDist = Math.abs(u - 0.5) * 2.0;
        const energy =
          0.32 +
          0.34 * Math.sin(timeSec * 3.1 + band * 0.72) * 0.5 +
          0.34 * Math.cos(timeSec * 2.1 - band * 0.45) * 0.5 +
          0.22 * (1 - symDist);
        const level = Math.max(0.12, Math.min(0.96, energy));
        if (v <= level) {
          const hue = 0.54 - v * 0.48 + Math.sin(timeSec * 0.35) * 0.06;
          const sat = 0.92;
          const lit = 0.42 + v * 0.22;
          [r, g, b] = hslToRgb01(hue, sat, lit);
        } else if (v <= level + 1.2 / Math.max(4, rows)) {
          r = 1.0;
          g = 0.92;
          b = 0.72;
        } else {
          // Subtle deep indigo pixel background glow
          r = 0.03;
          g = 0.05;
          b = 0.12;
        }
      } else if (pattern === 'wave') {
        // Flowing cyan / magenta / amber concert ribbon plasma
        const w1 = Math.sin(u * 7.5 + timeSec * 1.45);
        const w2 = Math.cos(v * 5.2 - timeSec * 1.15);
        const w3 = Math.sin((u * 4.5 + v * 3.5) - timeSec * 1.8);
        const mix = (w1 + w2 + w3) / 3;
        const hue = 0.56 + mix * 0.24 + timeSec * 0.04;
        const lit = 0.38 + 0.26 * Math.pow(Math.max(0, mix * 0.5 + 0.5), 1.4);
        [r, g, b] = hslToRgb01(hue, 0.92, lit);
      } else if (pattern === 'bars') {
        // High-contrast sweeping pixel-bar concert chase
        const stripe = Math.sin((u * 6.0 - timeSec * 1.6) * Math.PI);
        const gate = stripe > 0.18 ? Math.pow((stripe - 0.18) / 0.82, 0.7) : 0.05;
        const bandHue = (Math.floor(u * 6 - timeSec * 1.6) * 0.17 + 0.58) % 1;
        [r, g, b] = hslToRgb01(bandHue, 0.95, 0.52 * gate + 0.03);
      } else if (pattern === 'grid') {
        // Broadcast LED wall calibration & cabinet alignment matrix
        const isBorder = x === 0 || y === 0 || x === cols - 1 || y === rows - 1;
        const isAxis = Math.abs(u - 0.5) < 0.03 || Math.abs(v - 0.5) < 0.05;
        const isCell = x % 4 === 0 || y % 4 === 0;
        if (isBorder) {
          r = 0.98;
          g = 0.38;
          b = 0.18;
        } else if (isAxis) {
          r = 0.25;
          g = 0.95;
          b = 0.88;
        } else if (isCell) {
          r = 0.26;
          g = 0.44;
          b = 0.82;
        } else {
          const pulse = 0.1 + 0.08 * Math.sin(timeSec * 2.0 + u * 6 + v * 4);
          r = pulse * 0.6;
          g = pulse * 0.85;
          b = pulse * 1.4;
        }
      } else {
        // 'logo': clean geometric stage backdrop glow with centered diamond emblem
        const dx = (u - 0.5) * (cols / Math.max(1, rows));
        const dy = v - 0.5;
        const diamond = Math.abs(dx) + Math.abs(dy);
        const ring = Math.abs(diamond - (0.34 + 0.03 * Math.sin(timeSec * 2.2)));
        if (ring < 0.055) {
          r = 0.96;
          g = 0.78;
          b = 0.28;
        } else if (diamond < 0.22) {
          r = 0.15;
          g = 0.76;
          b = 0.98;
        } else {
          const sweep = 0.5 + 0.5 * Math.sin(u * 4.5 + timeSec * 0.9);
          r = 0.08 + sweep * 0.16;
          g = 0.12 + (1 - v) * 0.24;
          b = 0.32 + sweep * 0.26;
        }
      }

      const idx = (y * cols + x) * 4;
      out[idx] = Math.round(Math.max(0, Math.min(1, r)) * 255);
      out[idx + 1] = Math.round(Math.max(0, Math.min(1, g)) * 255);
      out[idx + 2] = Math.round(Math.max(0, Math.min(1, b)) * 255);
      out[idx + 3] = 255;

      sumR += r;
      sumG += g;
      sumB += b;
    }
  }

  const inv = 1 / Math.max(1, total);
  const cr = sumR * inv;
  const cg = sumG * inv;
  const cb = sumB * inv;
  return {
    color: [cr, cg, cb],
    luminance: 0.2126 * cr + 0.7152 * cg + 0.0722 * cb,
  };
}

const LED_PANEL_VERT = /* glsl */ `
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const LED_PANEL_FRAG = /* glsl */ `
uniform sampler2D uMap;
uniform vec2 uPixelGrid;
uniform vec2 uCabinetGrid;
uniform float uBrightness;
uniform float uPixelMaskStrength;

varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vec2 uv = clamp(vUv, 0.001, 0.999);
  vec3 texRgb = texture2D(uMap, uv).rgb;

  // Distance-adaptive SMD LED diode mask (crisp rounded LED cells close up, smooth anti-aliased far away)
  vec2 cellCoord = uv * uPixelGrid;
  vec2 cellFrac = fract(cellCoord) - 0.5;
  vec2 fw = fwidth(cellCoord);
  float pixelFilter = 1.0 - smoothstep(0.32, 0.95, max(fw.x, fw.y));

  // Rounded-square SMD diode emitter shape inside black louver bezel
  vec2 q = abs(cellFrac) - vec2(0.24, 0.24);
  float dist = length(max(q, 0.0)) - 0.11;
  float diodeMask = 1.0 - smoothstep(-0.04, 0.05, dist);
  float mask = mix(0.84, mix(0.14, 1.18, diodeMask), pixelFilter * uPixelMaskStrength);

  // Subtle 500x500 mm modular LED cabinet seam lines
  vec2 cabCoord = uv * uCabinetGrid;
  vec2 cabEdge = min(fract(cabCoord), 1.0 - fract(cabCoord));
  float seam = smoothstep(0.0, 0.014, min(cabEdge.x, cabEdge.y));
  float cabMask = mix(0.55, 1.0, seam);

  // Slight off-axis viewing curve like real touring LED louvers
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float ndotv = clamp(abs(dot(normalize(vWorldNormal), viewDir)), 0.0, 1.0);
  float angleGain = 0.72 + 0.28 * pow(ndotv, 0.5);

  vec3 basePanel = vec3(0.012, 0.015, 0.022);
  vec3 lit = max(basePanel, texRgb * mask * cabMask * angleGain * uBrightness);
  gl_FragColor = vec4(lit, 1.0);
}
`;

interface LiveScreenInstance {
  spec: LedScreenSpec;
  root: THREE.Group;
  panelMesh: THREE.Mesh;
  panelMat: THREE.ShaderMaterial;
  dataTex: THREE.DataTexture;
  pixelBytes: Uint8Array;
  cols: number;
  rows: number;
  mediaTex: THREE.Texture | null;
  videoEl: HTMLVideoElement | null;
  demoCanvas: HTMLCanvasElement | null;
  demoCtx: CanvasRenderingContext2D | null;
  demoTex: THREE.CanvasTexture | null;
  sampleCanvas: HTMLCanvasElement | null;
  sampleCtx: CanvasRenderingContext2D | null;
  pointLight: THREE.PointLight | null;
  smoothColor: THREE.Color;
  smoothLum: number;
  lastSampleTime: number;
  loadedMediaUrl: string | null;
  mediaReady: boolean;
}

export interface LedScreenCallbacks {
  onPatchMaterials: (mats: THREE.MeshStandardMaterial[]) => void;
  onContentChanged: () => void;
}

/**
 * G6 LED walls & video screens:
 * - Pixel-mapped LED panels (direct RGB matrix or live patterns)
 * - Image and Video playback on fine-pitch LED walls with real SMD diode mask & cabinet seams
 * - Soft real-time colored room spill light driven by average screen output
 */
export class LedScreenSystem {
  public readonly group = new THREE.Group();
  public readonly lightsGroup = new THREE.Group();

  private readonly callbacks: LedScreenCallbacks;
  private readonly screens = new Map<string, LiveScreenInstance>();
  private readonly disposables: Array<{ dispose(): void }> = [];
  private tier: QualityTier = 'balanced';
  private activeBounceLum = 0;

  constructor(callbacks: LedScreenCallbacks) {
    this.callbacks = callbacks;
    this.group.name = 'LedScreensRoot';
    this.lightsGroup.name = 'LedScreenLightsRoot';
  }

  public setTier(tier: QualityTier): void {
    this.tier = tier;
    this.syncRoomLightBudget();
  }

  public getAimableObjects(): THREE.Object3D[] {
    return [this.group];
  }

  public getScreenCount(): number {
    return this.screens.size;
  }

  public getStats() {
    let roomLightsActive = 0;
    const modes: Record<string, string> = {};
    for (const [id, inst] of this.screens) {
      modes[id] = inst.spec.mode ?? 'pattern';
      if (inst.pointLight && inst.pointLight.visible && inst.pointLight.intensity > 0.05) {
        roomLightsActive++;
      }
    }
    return {
      screenCount: this.screens.size,
      roomLightsActive,
      averageBounceLuminance: Number(this.activeBounceLum.toFixed(3)),
      modes,
    };
  }

  public loadScreens(specs: LedScreenSpec[], tier: QualityTier): void {
    this.tier = tier;
    this.clear();

    const frameMats: THREE.MeshStandardMaterial[] = [];

    for (const raw of specs) {
      if (raw.visible === false) continue;
      const spec: LedScreenSpec = {
        ...raw,
        position: [...raw.position] as Vec3,
        rotation: [...raw.rotation] as [number, number, number, number],
        width: Math.max(0.4, raw.width || 4.0),
        height: Math.max(0.3, raw.height || 2.25),
        cols: Math.max(2, Math.min(256, Math.round(raw.cols ?? 48))),
        rows: Math.max(2, Math.min(128, Math.round(raw.rows ?? 24))),
        mode: raw.mode ?? (raw.pixels && raw.pixels.length > 0 ? 'pixels' : 'pattern'),
        pattern: raw.pattern ?? 'spectrum',
        brightness: raw.brightness ?? 1.35,
        lightRoom: raw.lightRoom !== false,
        visible: true,
      };
      this.createScreenInstance(spec, frameMats);
    }

    if (frameMats.length > 0) {
      this.callbacks.onPatchMaterials(frameMats);
    }
    this.syncRoomLightBudget();
    this.callbacks.onContentChanged();
  }

  public applyPatch(patch: ScreenPatch): void {
    const targets: LiveScreenInstance[] = [];
    if (patch.screenId) {
      const found = this.screens.get(patch.screenId);
      if (found) targets.push(found);
    } else {
      for (const inst of this.screens.values()) {
        targets.push(inst);
      }
    }

    for (const inst of targets) {
      if (patch.mode !== undefined) inst.spec.mode = patch.mode;
      if (patch.pattern !== undefined) inst.spec.pattern = patch.pattern;
      if (patch.brightness !== undefined) {
        inst.spec.brightness = Math.max(0, Math.min(2.5, patch.brightness));
        inst.panelMat.uniforms.uBrightness.value = inst.spec.brightness;
      }
      if (patch.lightRoom !== undefined) {
        inst.spec.lightRoom = patch.lightRoom;
      }
      if (patch.pixels !== undefined) {
        inst.spec.pixels = patch.pixels;
      }
      if (patch.mediaUrl !== undefined) {
        inst.spec.mediaUrl = patch.mediaUrl;
      }
      this.applyContentMode(inst);
    }
    this.syncRoomLightBudget();
  }

  public update(dt: number, timeSec: number): void {
    if (this.screens.size === 0) {
      this.activeBounceLum = 0;
      return;
    }

    let lumAccum = 0;
    const smoothAlpha = 1 - Math.exp(-Math.max(0.001, dt) * 6.5);

    for (const inst of this.screens.values()) {
      const mode = inst.spec.mode ?? 'pattern';
      let sample: ScreenBounceSample | null = null;

      if (mode === 'pattern') {
        sample = generatePatternPixels(
          inst.spec.pattern ?? 'spectrum',
          inst.cols,
          inst.rows,
          timeSec,
          inst.pixelBytes
        );
        inst.dataTex.needsUpdate = true;
      } else if (mode === 'pixels') {
        if (inst.spec.pixels && inst.spec.pixels.length > 0) {
          sample = this.writePixelArray(inst, inst.spec.pixels);
          inst.dataTex.needsUpdate = true;
        } else {
          sample = generatePatternPixels(
            'bars',
            inst.cols,
            inst.rows,
            timeSec,
            inst.pixelBytes
          );
          inst.dataTex.needsUpdate = true;
        }
      } else if (mode === 'video') {
        if (inst.demoCanvas && inst.demoCtx && inst.demoTex) {
          sample = this.renderBroadcastDemoVideo(inst, timeSec);
          inst.demoTex.needsUpdate = true;
        } else if (inst.videoEl && inst.videoEl.readyState >= 2) {
          if (timeSec - inst.lastSampleTime >= 0.1) {
            inst.lastSampleTime = timeSec;
            sample = this.sampleMediaSource(inst, inst.videoEl);
          }
        }
      } else if (mode === 'image') {
        if (
          inst.mediaReady &&
          inst.mediaTex?.image &&
          timeSec - inst.lastSampleTime >= 0.4
        ) {
          inst.lastSampleTime = timeSec;
          sample = this.sampleMediaSource(
            inst,
            inst.mediaTex.image as CanvasImageSource
          );
        }
      }

      if (sample) {
        inst.smoothColor.r += (sample.color[0] - inst.smoothColor.r) * smoothAlpha;
        inst.smoothColor.g += (sample.color[1] - inst.smoothColor.g) * smoothAlpha;
        inst.smoothColor.b += (sample.color[2] - inst.smoothColor.b) * smoothAlpha;
        inst.smoothLum += (sample.luminance - inst.smoothLum) * smoothAlpha;
      }

      if (inst.pointLight && inst.pointLight.visible) {
        const brightness = inst.spec.brightness ?? 1.35;
        const areaGain = Math.min(2.2, Math.sqrt((inst.spec.width * inst.spec.height) / 6.0));
        // Subtle, tasteful room illumination: lights nearby floor, walls, stage, and props without washing out beams
        const tierGain = this.tier === 'lite' ? 0.85 : this.tier === 'balanced' ? 1.05 : 1.25;
        const boost = Math.max(0.25, inst.smoothLum) * brightness * areaGain * tierGain * 6.8;
        inst.pointLight.color.setRGB(
          Math.min(1, inst.smoothColor.r * 1.15 + 0.04),
          Math.min(1, inst.smoothColor.g * 1.15 + 0.04),
          Math.min(1, inst.smoothColor.b * 1.15 + 0.04)
        );
        inst.pointLight.intensity = boost;
        lumAccum += inst.smoothLum;
      }
    }

    this.activeBounceLum = lumAccum / this.screens.size;
  }

  public dispose(): void {
    this.clear();
  }

  private clear(): void {
    for (const inst of this.screens.values()) {
      this.cleanupMedia(inst);
      inst.dataTex.dispose();
      inst.panelMat.dispose();
    }
    this.screens.clear();
    this.group.clear();
    this.lightsGroup.clear();
    for (const d of this.disposables) {
      d.dispose();
    }
    this.disposables.length = 0;
  }

  private track<T extends { dispose(): void }>(item: T): T {
    this.disposables.push(item);
    return item;
  }

  private createScreenInstance(
    spec: LedScreenSpec,
    frameMats: THREE.MeshStandardMaterial[]
  ): void {
    const w = spec.width;
    const h = spec.height;
    const cols = spec.cols ?? 48;
    const rows = spec.rows ?? 24;
    const cabCols = Math.max(1, spec.cabinetCols ?? Math.round(w / 0.5));
    const cabRows = Math.max(1, spec.cabinetRows ?? Math.round(h / 0.5));

    const root = new THREE.Group();
    root.name = spec.name || spec.id;
    if (spec.objectId) root.userData.venueObjectId = spec.objectId;
    root.position.set(spec.position[0], spec.position[1], spec.position[2]);
    root.quaternion
      .set(spec.rotation[0], spec.rotation[1], spec.rotation[2], spec.rotation[3])
      .normalize();

    // Heavy anodized touring cabinet housing + backing structure
    const frameMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x151923,
        roughness: 0.44,
        metalness: 0.65,
      })
    );
    const trussBarMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x6c768a,
        roughness: 0.34,
        metalness: 0.85,
      })
    );
    frameMats.push(frameMat, trussBarMat);

    const depth = 0.14;
    const frameMesh = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(w + 0.14, h + 0.14, depth)),
      frameMat
    );
    frameMesh.position.set(0, h * 0.5, depth * 0.5);
    root.add(frameMesh);

    // Top bumper bar with rigging eyes + rear vertical support spine bars
    const bumper = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(w + 0.2, 0.08, 0.12)),
      trussBarMat
    );
    bumper.position.set(0, h + 0.09, depth * 0.5);
    root.add(bumper);

    const spineCount = Math.max(2, Math.min(5, Math.round(w / 1.5) + 1));
    const spineGeo = this.track(new THREE.BoxGeometry(0.05, h + 0.08, 0.05));
    for (let i = 0; i < spineCount; i++) {
      const frac = spineCount === 1 ? 0.5 : i / (spineCount - 1);
      const sx = (frac - 0.5) * (w - 0.35);
      const spine = new THREE.Mesh(spineGeo, trussBarMat);
      spine.position.set(sx, h * 0.5, depth + 0.03);
      root.add(spine);
    }

    // Pixel data texture
    const pixelBytes = new Uint8Array(cols * rows * 4);
    generatePatternPixels(spec.pattern ?? 'spectrum', cols, rows, 0, pixelBytes);
    const dataTex = new THREE.DataTexture(
      pixelBytes,
      cols,
      rows,
      THREE.RGBAFormat
    );
    dataTex.colorSpace = THREE.SRGBColorSpace;
    dataTex.magFilter = THREE.NearestFilter;
    dataTex.minFilter = THREE.LinearFilter;
    dataTex.generateMipmaps = false;
    dataTex.needsUpdate = true;

    const panelMat = new THREE.ShaderMaterial({
      vertexShader: LED_PANEL_VERT,
      fragmentShader: LED_PANEL_FRAG,
      uniforms: {
        uMap: { value: dataTex },
        uPixelGrid: { value: new THREE.Vector2(cols, rows) },
        uCabinetGrid: { value: new THREE.Vector2(cabCols, cabRows) },
        uBrightness: { value: spec.brightness ?? 1.35 },
        uPixelMaskStrength: { value: 1.0 },
      },
      toneMapped: true,
    });

    // Front face faces -Z (toward the dance floor from a +Z stage backdrop)
    const panelGeo = this.track(new THREE.PlaneGeometry(w, h));
    const panelMesh = new THREE.Mesh(panelGeo, panelMat);
    panelMesh.name = `LedPanel_${spec.id}`;
    panelMesh.position.set(0, h * 0.5, -0.008);
    panelMesh.rotation.y = Math.PI;
    root.add(panelMesh);

    this.group.add(root);

    // Real-time soft room bounce light positioned ~0.95 m in front of screen center
    const localFront = new THREE.Vector3(0, h * 0.5, -0.95);
    root.updateMatrixWorld(true);
    const worldLightPos = localFront.applyMatrix4(root.matrixWorld);

    const pointLight = new THREE.PointLight(
      0x66aaff,
      0,
      Math.max(10.5, w * 2.7),
      1.55
    );
    pointLight.position.copy(worldLightPos);
    pointLight.castShadow = false;
    this.lightsGroup.add(pointLight);

    const inst: LiveScreenInstance = {
      spec,
      root,
      panelMesh,
      panelMat,
      dataTex,
      pixelBytes,
      cols,
      rows,
      mediaTex: null,
      videoEl: null,
      demoCanvas: null,
      demoCtx: null,
      demoTex: null,
      sampleCanvas: null,
      sampleCtx: null,
      pointLight,
      smoothColor: new THREE.Color(0.2, 0.5, 0.9),
      smoothLum: 0.45,
      lastSampleTime: -10,
      loadedMediaUrl: null,
      mediaReady: false,
    };

    this.screens.set(spec.id, inst);
    this.applyContentMode(inst);
  }

  private applyContentMode(inst: LiveScreenInstance): void {
    const mode = inst.spec.mode ?? 'pattern';
    const cabCols = Math.max(1, inst.spec.cabinetCols ?? Math.round(inst.spec.width / 0.5));
    const cabRows = Math.max(1, inst.spec.cabinetRows ?? Math.round(inst.spec.height / 0.5));

    if (mode === 'pixels' || mode === 'pattern') {
      this.cleanupMedia(inst);
      inst.panelMat.uniforms.uMap.value = inst.dataTex;
      inst.panelMat.uniforms.uPixelGrid.value.set(inst.cols, inst.rows);
      inst.panelMat.uniforms.uPixelMaskStrength.value = 1.0;
      if (mode === 'pixels' && inst.spec.pixels && inst.spec.pixels.length > 0) {
        const s = this.writePixelArray(inst, inst.spec.pixels);
        inst.dataTex.needsUpdate = true;
        inst.smoothColor.setRGB(s.color[0], s.color[1], s.color[2]);
        inst.smoothLum = s.luminance;
      }
      return;
    }

    const safeUrl = validateScreenMediaUrl(inst.spec.mediaUrl);

    if (mode === 'image') {
      if (safeUrl && safeUrl === inst.loadedMediaUrl && inst.mediaTex) {
        inst.panelMat.uniforms.uMap.value = inst.mediaTex;
        inst.panelMat.uniforms.uPixelGrid.value.set(cabCols * 24, cabRows * 24);
        inst.panelMat.uniforms.uPixelMaskStrength.value = 0.72;
        return;
      }
      this.cleanupMedia(inst);
      if (!safeUrl || typeof Image === 'undefined') {
        inst.panelMat.uniforms.uMap.value = inst.dataTex;
        return;
      }
      inst.loadedMediaUrl = safeUrl;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (inst.loadedMediaUrl !== safeUrl) return;
        const tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        inst.mediaTex = tex;
        inst.mediaReady = true;
        inst.lastSampleTime = -10;
        inst.panelMat.uniforms.uMap.value = tex;
        inst.panelMat.uniforms.uPixelGrid.value.set(cabCols * 24, cabRows * 24);
        inst.panelMat.uniforms.uPixelMaskStrength.value = 0.72;
        const sampled = this.sampleMediaSource(inst, img);
        inst.smoothColor.setRGB(sampled.color[0], sampled.color[1], sampled.color[2]);
        inst.smoothLum = sampled.luminance;
      };
      img.src = safeUrl;
      return;
    }

    if (mode === 'video') {
      this.cleanupMedia(inst);
      inst.panelMat.uniforms.uPixelGrid.value.set(cabCols * 24, cabRows * 24);
      inst.panelMat.uniforms.uPixelMaskStrength.value = 0.72;

      if (safeUrl && safeUrl !== 'demo://video' && typeof document !== 'undefined') {
        const video = document.createElement('video');
        video.src = safeUrl;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.crossOrigin = 'anonymous';
        const vtex = new THREE.VideoTexture(video);
        vtex.colorSpace = THREE.SRGBColorSpace;
        vtex.minFilter = THREE.LinearFilter;
        vtex.magFilter = THREE.LinearFilter;
        inst.videoEl = video;
        inst.mediaTex = vtex;
        inst.loadedMediaUrl = safeUrl;
        inst.panelMat.uniforms.uMap.value = vtex;
        void video.play().catch(() => {
          // If autoplay is restricted, fall back gracefully to live broadcast canvas video
          if (inst.videoEl === video) {
            this.attachBroadcastDemoVideo(inst);
          }
        });
      } else {
        this.attachBroadcastDemoVideo(inst);
      }
    }
  }

  private attachBroadcastDemoVideo(inst: LiveScreenInstance): void {
    if (typeof document === 'undefined') return;
    this.cleanupMedia(inst);
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    inst.demoCanvas = canvas;
    inst.demoCtx = ctx;
    inst.demoTex = tex;
    inst.panelMat.uniforms.uMap.value = tex;
    const sample = this.renderBroadcastDemoVideo(inst, 0);
    inst.smoothColor.setRGB(sample.color[0], sample.color[1], sample.color[2]);
    inst.smoothLum = sample.luminance;
    tex.needsUpdate = true;
  }

  private renderBroadcastDemoVideo(
    inst: LiveScreenInstance,
    timeSec: number
  ): ScreenBounceSample {
    const canvas = inst.demoCanvas!;
    const ctx = inst.demoCtx!;
    const w = canvas.width;
    const h = canvas.height;

    // Vivid animated touring motion-graphics video loop (color-cycling waves + geometric rings + scan ribbons)
    const hueA = ((timeSec * 24) % 360 + 360) % 360;
    const hueB = (hueA + 115) % 360;
    const grad = ctx.createLinearGradient(
      0,
      0,
      w * (0.65 + 0.35 * Math.cos(timeSec * 0.9)),
      h
    );
    grad.addColorStop(0, `hsl(${hueA}, 92%, 34%)`);
    grad.addColorStop(0.5, `hsl(${(hueA + 55) % 360}, 95%, 44%)`);
    grad.addColorStop(1, `hsl(${hueB}, 90%, 30%)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Sweeping motion-video light arcs
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 4; i++) {
      const cx = w * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(timeSec * (0.8 + i * 0.25) + i * 1.7)));
      const cy = h * (0.5 + 0.28 * Math.cos(timeSec * (1.1 - i * 0.15) + i * 2.1));
      const rad = 26 + 18 * Math.sin(timeSec * 1.6 + i);
      const rg = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
      rg.addColorStop(0, 'rgba(255,255,255,0.95)');
      rg.addColorStop(0.45, `hsla(${(hueB + i * 45) % 360}, 100%, 62%, 0.65)`);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp animated concert horizon ribbon
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= w; x += 8) {
      const y = h * 0.5 + Math.sin(x * 0.045 + timeSec * 4.2) * 24 * Math.cos(timeSec * 1.3);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Subtle broadcast label so video mode is unmistakable in screenshots
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SX LIVE VIDEO', w * 0.5, h * 0.55);
    ctx.restore();

    const [r, g, b] = hslToRgb01(((hueA + 45) % 360) / 360, 0.88, 0.56);
    return {
      color: [r, g, b],
      luminance: 0.2126 * r + 0.7152 * g + 0.0722 * b,
    };
  }

  private sampleMediaSource(
    inst: LiveScreenInstance,
    src: CanvasImageSource
  ): ScreenBounceSample {
    if (typeof document === 'undefined') {
      return { color: [0.3, 0.5, 0.8], luminance: 0.45 };
    }
    if (!inst.sampleCanvas) {
      inst.sampleCanvas = document.createElement('canvas');
      inst.sampleCanvas.width = 8;
      inst.sampleCanvas.height = 4;
      inst.sampleCtx = inst.sampleCanvas.getContext('2d', {
        willReadFrequently: true,
      });
    }
    const ctx = inst.sampleCtx;
    if (!ctx) return { color: [0.3, 0.5, 0.8], luminance: 0.45 };
    try {
      ctx.drawImage(src, 0, 0, 8, 4);
      const imgData = ctx.getImageData(0, 0, 8, 4);
      return computeAverageRgbaBytes(imgData.data);
    } catch {
      return { color: [0.3, 0.5, 0.8], luminance: 0.45 };
    }
  }

  private writePixelArray(
    inst: LiveScreenInstance,
    pixels: readonly Vec3[]
  ): ScreenBounceSample {
    const total = inst.cols * inst.rows;
    const n = Math.min(total, pixels.length);
    for (let i = 0; i < total; i++) {
      const p = i < n ? pixels[i] : ([0, 0, 0] as Vec3);
      const idx = i * 4;
      inst.pixelBytes[idx] = Math.round(Math.max(0, Math.min(1, p[0])) * 255);
      inst.pixelBytes[idx + 1] = Math.round(Math.max(0, Math.min(1, p[1])) * 255);
      inst.pixelBytes[idx + 2] = Math.round(Math.max(0, Math.min(1, p[2])) * 255);
      inst.pixelBytes[idx + 3] = 255;
    }
    return computeAverageRgb(pixels);
  }

  private cleanupMedia(inst: LiveScreenInstance): void {
    if (inst.videoEl) {
      inst.videoEl.pause();
      inst.videoEl.removeAttribute('src');
      inst.videoEl.load();
      inst.videoEl = null;
    }
    if (inst.mediaTex) {
      inst.mediaTex.dispose();
      inst.mediaTex = null;
    }
    if (inst.demoTex) {
      inst.demoTex.dispose();
      inst.demoTex = null;
    }
    inst.demoCanvas = null;
    inst.demoCtx = null;
    inst.loadedMediaUrl = null;
    inst.mediaReady = false;
  }

  private syncRoomLightBudget(): void {
    // Cap room-bounce point lights cleanly by tier so Phone Lite stays locked at 30 fps
    const maxLights = this.tier === 'lite' ? 1 : this.tier === 'balanced' ? 2 : 4;
    let used = 0;
    for (const inst of this.screens.values()) {
      if (!inst.pointLight) continue;
      const allow = inst.spec.lightRoom !== false && used < maxLights;
      inst.pointLight.visible = allow;
      if (!allow) {
        inst.pointLight.intensity = 0;
      } else {
        used++;
      }
    }
  }
}
