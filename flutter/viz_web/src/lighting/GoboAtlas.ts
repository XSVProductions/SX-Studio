import * as THREE from 'three';

export interface GoboSlotRect {
  u0: number;
  v0: number;
  uSize: number;
  vSize: number;
}

export const STOCK_GOBO_NAMES = [
  'open',
  'dots',
  'star',
  'tunnel',
  'bars',
  'breakup',
  'triangle',
  'spiral',
  'rings',
  'grid',
] as const;

const ATLAS_SIZE = 2048;
const GRID_DIM = 8; // 8x8 = 64 slots at 256x256 each
const TILE_SIZE = ATLAS_SIZE / GRID_DIM;

/**
 * 2048x2048 mipmapped Gobo Atlas (8x8 = 64 tiles at 256px each).
 * Generates clean anti-aliased stock gobos offline; mipmaps provide free
 * hardware focus and frost blur via textureLod().
 */
export class GoboAtlas {
  public readonly texture: THREE.CanvasTexture;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;

  constructor(maxAnisotropy = 4) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = ATLAS_SIZE;
    this.canvas.height = ATLAS_SIZE;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not create 2D canvas context for GoboAtlas');
    }
    this.ctx = ctx;

    this.drawStockGobos();

    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.flipY = false;
    this.texture.generateMipmaps = true;
    this.texture.minFilter = THREE.LinearMipmapLinearFilter;
    this.texture.magFilter = THREE.LinearFilter;
    this.texture.wrapS = THREE.ClampToEdgeWrapping;
    this.texture.wrapT = THREE.ClampToEdgeWrapping;
    this.texture.anisotropy = Math.min(4, maxAnisotropy);
    this.texture.needsUpdate = true;
  }

  /**
   * Returns atlas UV rect for a gobo slot.
   * Slot 0 (open beam) returns uSize = 0 so shaders skip atlas sampling.
   */
  public getSlotRect(slotIndex: number): GoboSlotRect {
    if (slotIndex <= 0 || slotIndex >= GRID_DIM * GRID_DIM) {
      return { u0: 0, v0: 0, uSize: 0, vSize: 0 };
    }
    const col = slotIndex % GRID_DIM;
    const row = Math.floor(slotIndex / GRID_DIM);
    // Small inner margin prevents cross-tile bleed at high mipmap LODs
    const margin = 10 / ATLAS_SIZE;
    const step = 1 / GRID_DIM;
    return {
      u0: col * step + margin,
      v0: row * step + margin,
      uSize: step - margin * 2,
      vSize: step - margin * 2,
    };
  }

  public matchSlotByName(name: string): number {
    const lower = name.toLowerCase();
    for (let i = 1; i < STOCK_GOBO_NAMES.length; i++) {
      if (lower.includes(STOCK_GOBO_NAMES[i])) {
        return i;
      }
    }
    return 0;
  }

  public dispose(): void {
    this.texture.dispose();
  }

  private drawStockGobos(): void {
    const ctx = this.ctx;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, ATLAS_SIZE, ATLAS_SIZE);

    for (let slot = 0; slot < STOCK_GOBO_NAMES.length; slot++) {
      const col = slot % GRID_DIM;
      const row = Math.floor(slot / GRID_DIM);
      const x0 = col * TILE_SIZE;
      const y0 = row * TILE_SIZE;
      const cx = x0 + TILE_SIZE * 0.5;
      const cy = y0 + TILE_SIZE * 0.5;
      const r = TILE_SIZE * 0.41;

      ctx.save();
      // Clip to circular aperture inside tile
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#ffffff';

      switch (STOCK_GOBO_NAMES[slot]) {
        case 'open': {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case 'dots': {
          // Outer ring of 8 dots + inner ring of 4 + center dot
          this.fillCircle(ctx, cx, cy, r * 0.14);
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            this.fillCircle(
              ctx,
              cx + Math.cos(a) * r * 0.68,
              cy + Math.sin(a) * r * 0.68,
              r * 0.13
            );
          }
          for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            this.fillCircle(
              ctx,
              cx + Math.cos(a) * r * 0.36,
              cy + Math.sin(a) * r * 0.36,
              r * 0.1
            );
          }
          break;
        }
        case 'star': {
          const spikes = 8;
          ctx.beginPath();
          for (let i = 0; i < spikes * 2; i++) {
            const rad = i % 2 === 0 ? r * 0.94 : r * 0.34;
            const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          break;
        }
        case 'tunnel': {
          // Dashed concentric rings (classic beam tunnel gobo)
          const ringRadii = [0.24, 0.48, 0.72, 0.9];
          for (let ri = 0; ri < ringRadii.length; ri++) {
            const rad = r * ringRadii[ri];
            const segs = 6 + ri * 2;
            ctx.lineWidth = r * 0.095;
            for (let s = 0; s < segs; s++) {
              const a0 = (s / segs) * Math.PI * 2 + ri * 0.25;
              const a1 = a0 + (Math.PI * 2) / (segs * 1.85);
              ctx.beginPath();
              ctx.arc(cx, cy, rad, a0, a1);
              ctx.stroke();
            }
          }
          break;
        }
        case 'bars': {
          const count = 5;
          const barW = (r * 2) / (count * 2 - 1);
          for (let i = 0; i < count; i++) {
            const bx = cx - r + i * barW * 2;
            ctx.fillRect(bx, cy - r, barW * 0.92, r * 2);
          }
          break;
        }
        case 'breakup': {
          // Deterministic organic breakup pattern
          let seed = 1337;
          const rand = () => {
            seed = (seed * 16807) % 2147483647;
            return (seed - 1) / 2147483646;
          };
          for (let i = 0; i < 34; i++) {
            const ang = rand() * Math.PI * 2;
            const dist = Math.sqrt(rand()) * r * 0.82;
            const rad = r * (0.07 + rand() * 0.13);
            ctx.save();
            ctx.translate(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist);
            ctx.rotate(rand() * Math.PI);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 1.4, rad * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          break;
        }
        case 'triangle': {
          for (let k = 0; k < 3; k++) {
            const a = (k / 3) * Math.PI * 2 - Math.PI * 0.5;
            const tx = cx + Math.cos(a) * r * 0.44;
            const ty = cy + Math.sin(a) * r * 0.44;
            ctx.beginPath();
            for (let v = 0; v < 3; v++) {
              const va = a + (v / 3) * Math.PI * 2;
              const vx = tx + Math.cos(va) * r * 0.34;
              const vy = ty + Math.sin(va) * r * 0.34;
              if (v === 0) ctx.moveTo(vx, vy);
              else ctx.lineTo(vx, vy);
            }
            ctx.closePath();
            ctx.fill();
          }
          break;
        }
        case 'spiral': {
          const blades = 6;
          for (let i = 0; i < blades; i++) {
            const a0 = (i / blades) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.quadraticCurveTo(
              cx + Math.cos(a0 + 0.45) * r * 0.55,
              cy + Math.sin(a0 + 0.45) * r * 0.55,
              cx + Math.cos(a0 + 0.12) * r * 0.94,
              cy + Math.sin(a0 + 0.12) * r * 0.94
            );
            ctx.lineTo(
              cx + Math.cos(a0 + 0.44) * r * 0.94,
              cy + Math.sin(a0 + 0.44) * r * 0.94
            );
            ctx.quadraticCurveTo(
              cx + Math.cos(a0 + 0.72) * r * 0.55,
              cy + Math.sin(a0 + 0.72) * r * 0.55,
              cx,
              cy
            );
            ctx.closePath();
            ctx.fill();
          }
          break;
        }
        case 'rings': {
          ctx.lineWidth = r * 0.1;
          for (const f of [0.22, 0.5, 0.78]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r * f, 0, Math.PI * 2);
            ctx.stroke();
          }
          break;
        }
        case 'grid': {
          const cells = 4;
          const span = r * 1.6;
          const step = span / cells;
          const gap = step * 0.24;
          for (let gy = 0; gy < cells; gy++) {
            for (let gx = 0; gx < cells; gx++) {
              ctx.fillRect(
                cx - span * 0.5 + gx * step + gap * 0.5,
                cy - span * 0.5 + gy * step + gap * 0.5,
                step - gap,
                step - gap
              );
            }
          }
          break;
        }
      }

      ctx.restore();
    }
  }

  private fillCircle(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    r: number
  ): void {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
}
