import {
  fixtureKeyString,
  type FixtureDynamicState,
  type FixtureKey,
  type FixtureSpec,
  type VenueSceneSpec,
} from '../protocol';

export interface Fallback2DPickCallback {
  (fixtureId: string, member: number, additive: boolean): void;
}

interface ScreenFixtureHit {
  spec: FixtureSpec;
  sx: number;
  sy: number;
  radius: number;
}

/**
 * Lightweight HTML5 Canvas 2D top-down venue plan.
 * Shown automatically if WebGL2 cannot start or if the GPU context is lost.
 *
 * Mapping: +X is right, +Z (front / DJ booth) is top of the canvas.
 */
export class Fallback2D {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly bannerEl: HTMLElement | null;
  private readonly bannerTextEl: HTMLElement | null;
  private spec: VenueSceneSpec | null = null;
  private selectedKeys = new Set<string>();
  private labelsVisible = true;
  private active = false;
  private hits: ScreenFixtureHit[] = [];
  private onPick: Fallback2DPickCallback | null = null;
  private readonly onClickBound: (ev: MouseEvent) => void;

  constructor(
    canvas: HTMLCanvasElement,
    bannerEl: HTMLElement | null,
    bannerTextEl: HTMLElement | null
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D fallback canvas context');
    }
    this.ctx = ctx;
    this.bannerEl = bannerEl;
    this.bannerTextEl = bannerTextEl;

    this.onClickBound = (ev: MouseEvent) => this.handleClick(ev);
    this.canvas.addEventListener('click', this.onClickBound);
  }

  public setOnPick(cb: Fallback2DPickCallback): void {
    this.onPick = cb;
  }

  public setScene(spec: VenueSceneSpec): void {
    this.spec = spec;
  }

  public setSelection(ids: FixtureKey[]): void {
    this.selectedKeys = new Set(ids.map(fixtureKeyString));
  }

  public setLabelsVisible(visible: boolean): void {
    this.labelsVisible = visible;
  }

  public show(reason: string): void {
    this.active = true;
    this.canvas.style.display = 'block';
    if (this.bannerEl) {
      this.bannerEl.style.display = 'flex';
    }
    if (this.bannerTextEl) {
      this.bannerTextEl.textContent = `2D plan view active: ${reason}`;
    }
    this.resize();
  }

  public hide(): void {
    this.active = false;
    this.canvas.style.display = 'none';
    if (this.bannerEl) {
      this.bannerEl.style.display = 'none';
    }
  }

  public isActive(): boolean {
    return this.active;
  }

  public resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  public render(states: Map<string, FixtureDynamicState>): void {
    if (!this.active || !this.spec) return;
    this.resize();

    const ctx = this.ctx;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = this.canvas.width / dpr;
    const height = this.canvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Background
    ctx.fillStyle = '#0f131b';
    ctx.fillRect(0, 0, width, height);

    const room = this.spec.room;
    const pad = 42;
    const scale = Math.min(
      (width - pad * 2) / room.width,
      (height - pad * 2) / room.length
    );
    const cx = width * 0.5;
    const cy = height * 0.5;

    // World (x, z) -> canvas (sx, sy); +Z (front) is up (-sy)
    const toScreen = (x: number, z: number): [number, number] => [
      cx + x * scale,
      cy - z * scale,
    ];

    // Room floor
    const [rx0, ry0] = toScreen(-room.width * 0.5, room.length * 0.5);
    const rw = room.width * scale;
    const rh = room.length * scale;
    ctx.fillStyle = '#171c26';
    ctx.strokeStyle = '#3c4a62';
    ctx.lineWidth = 2;
    ctx.fillRect(rx0, ry0, rw, rh);
    ctx.strokeRect(rx0, ry0, rw, rh);

    // 2 m subtle floor grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (
      let gx = -Math.floor(room.width / 2);
      gx <= Math.floor(room.width / 2);
      gx += 2
    ) {
      const [sx, syTop] = toScreen(gx, room.length * 0.5);
      const [, syBot] = toScreen(gx, -room.length * 0.5);
      ctx.moveTo(sx, syTop);
      ctx.lineTo(sx, syBot);
    }
    for (
      let gz = -Math.floor(room.length / 2);
      gz <= Math.floor(room.length / 2);
      gz += 2
    ) {
      const [sxL, sy] = toScreen(-room.width * 0.5, gz);
      const [sxR] = toScreen(room.width * 0.5, gz);
      ctx.moveTo(sxL, sy);
      ctx.lineTo(sxR, sy);
    }
    ctx.stroke();

    // Dance floor
    const [dfx, dfy] = toScreen(
      -room.danceFloorWidth * 0.5,
      room.danceFloorLength * 0.5
    );
    ctx.fillStyle = '#202736';
    ctx.strokeStyle = '#4c5c78';
    ctx.lineWidth = 1.5;
    ctx.fillRect(
      dfx,
      dfy,
      room.danceFloorWidth * scale,
      room.danceFloorLength * scale
    );
    ctx.strokeRect(
      dfx,
      dfy,
      room.danceFloorWidth * scale,
      room.danceFloorLength * scale
    );

    // Props (DJ booth, tables, stage) or default DJ booth label at front (+Z)
    if (this.spec.props && this.spec.props.length > 0) {
      for (const prop of this.spec.props) {
        const [px, py] = toScreen(prop.position[0], prop.position[2]);
        ctx.fillStyle = prop.kind.startsWith('table') ? '#354054' : '#2b3447';
        ctx.strokeStyle = '#4c5c78';
        ctx.lineWidth = 1;
        if (prop.kind === 'table_round') {
          ctx.beginPath();
          ctx.arc(px, py, (prop.width * 0.5) * scale, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else {
          const pw = prop.width * scale;
          const pd = prop.depth * scale;
          ctx.fillRect(px - pw * 0.5, py - pd * 0.5, pw, pd);
          ctx.strokeRect(px - pw * 0.5, py - pd * 0.5, pw, pd);
        }
      }
    } else {
      const [djx, djy] = toScreen(0, room.length * 0.5 - 2.2);
      ctx.fillStyle = '#2b3447';
      ctx.fillRect(djx - 1.5 * scale, djy - 0.5 * scale, 3 * scale, 1 * scale);
      ctx.fillStyle = '#8fa4c6';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('DJ / FRONT (+Z)', djx, djy);
    }

    // Named focus points
    if (this.spec.focusPoints && this.spec.focusPoints.length > 0) {
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.25;
      for (const fp of this.spec.focusPoints) {
        const [fpx, fpy] = toScreen(fp.position[0], fp.position[2]);
        ctx.beginPath();
        ctx.arc(fpx, fpy, 5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Trusses
    for (const truss of this.spec.trusses) {
      const [tx, ty] = toScreen(truss.position[0], truss.position[2]);
      ctx.strokeStyle = '#7c8ca6';
      ctx.lineWidth = 2;
      if (truss.orientation === 'x') {
        const half = (truss.length * 0.5) * scale;
        const thick = Math.max(5, truss.size * scale);
        ctx.strokeRect(tx - half, ty - thick * 0.5, half * 2, thick);
      } else if (truss.orientation === 'z') {
        const half = (truss.length * 0.5) * scale;
        const thick = Math.max(5, truss.size * scale);
        ctx.strokeRect(tx - thick * 0.5, ty - half, thick, half * 2);
      } else {
        const s = Math.max(8, truss.size * scale * 1.4);
        ctx.strokeRect(tx - s * 0.5, ty - s * 0.5, s, s);
      }
    }

    // Fixtures + projected 2D cones (respecting hiddenByRig)
    this.hits = [];
    for (let fi = 0; fi < this.spec.fixtures.length; fi++) {
      const fixture = this.spec.fixtures[fi];
      if (fixture.hiddenByRig) continue;
      const key = fixtureKeyString(fixture);
      const state = states.get(key);
      const [fx, fy] = toScreen(fixture.position[0], fixture.position[2]);
      const isSelected = this.selectedKeys.has(key);

      const dimmer = state && state.strobeOn ? state.dimmer : 0;
      const col = state ? state.colorA : [1, 1, 1];
      const r = Math.min(255, Math.round(Math.pow(col[0], 1 / 2.2) * 255));
      const g = Math.min(255, Math.round(Math.pow(col[1], 1 / 2.2) * 255));
      const b = Math.min(255, Math.round(Math.pow(col[2], 1 / 2.2) * 255));

      if (dimmer > 0.02 && state) {
        const pan = state.panRad;
        const throwLen = (fixture.category === 'uplight' ? 1.8 : 4.5) * scale;
        const halfAngle = Math.max(0.025, state.zoomRad * 0.5);
        // Aim direction in 2D top-down
        const aimAngle = -Math.PI * 0.5 + pan;
        const facets =
          state.prismFacets > 1.5 && state.prismSpread > 0.005
            ? Math.min(8, Math.round(state.prismFacets))
            : 1;
        const spread = state.prismSpread;
        const subHalf = facets > 1 ? Math.max(0.02, halfAngle * 0.72) : halfAngle;
        const alphaBase = (0.48 * dimmer) / Math.pow(facets, 0.45);
        ctx.save();
        for (let k = 0; k < facets; k++) {
          const offsetAngle =
            facets > 1
              ? ((k / (facets - 1)) * 2 - 1) * spread
              : 0;
          const a = aimAngle + offsetAngle;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.arc(fx, fy, throwLen, a - subHalf, a + subHalf);
          ctx.closePath();
          const grad = ctx.createRadialGradient(fx, fy, 2, fx, fy, throwLen);
          grad.addColorStop(
            0,
            `rgba(${r}, ${g}, ${b}, ${alphaBase.toFixed(3)})`
          );
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.fill();
        }
        ctx.restore();
      }

      const radius = fixture.category === 'pixel_bar' ? 8 : 6.5;
      this.hits.push({ spec: fixture, sx: fx, sy: fy, radius: radius + 6 });

      ctx.beginPath();
      ctx.arc(fx, fy, radius, 0, Math.PI * 2);
      ctx.fillStyle =
        dimmer > 0.05 ? `rgb(${r}, ${g}, ${b})` : '#334055';
      ctx.fill();
      ctx.lineWidth = isSelected ? 2.5 : 1.25;
      ctx.strokeStyle = isSelected ? '#60a5fa' : '#cbd5e1';
      ctx.stroke();

      if (this.labelsVisible || isSelected) {
        const below = fi % 2 === 1 && fixture.category !== 'uplight';
        ctx.fillStyle = isSelected ? '#93c5fd' : '#c7d2e3';
        ctx.font = '600 10px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = below ? 'top' : 'bottom';
        ctx.fillText(
          fixture.name,
          fx,
          below ? fy + radius + 4 : fy - radius - 4
        );
      }
    }

    // Scale bar bottom-left
    const barM = 4;
    const barPx = barM * scale;
    const bx = 20;
    const by = height - 20;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + barPx, by);
    ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(`${barM} m`, bx, by - 4);

    ctx.restore();
  }

  public dispose(): void {
    this.canvas.removeEventListener('click', this.onClickBound);
  }

  private handleClick(ev: MouseEvent): void {
    if (!this.active || !this.onPick) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = ev.clientX - rect.left;
    const y = ev.clientY - rect.top;

    let best: ScreenFixtureHit | null = null;
    let bestDistSq = Infinity;
    for (const hit of this.hits) {
      const dx = x - hit.sx;
      const dy = y - hit.sy;
      const d2 = dx * dx + dy * dy;
      if (d2 <= hit.radius * hit.radius && d2 < bestDistSq) {
        best = hit;
        bestDistSq = d2;
      }
    }

    if (best) {
      const additive = ev.shiftKey || ev.ctrlKey || ev.metaKey;
      this.onPick(best.spec.fixtureId, best.spec.member, additive);
    }
  }
}
