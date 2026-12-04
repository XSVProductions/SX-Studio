import type { HostMode, RequestedTier } from './protocol';

export const NARROW_VIEWPORT_MAX_PX = 620;

/**
 * Determines whether the Setup Keys help panel should start collapsed.
 * Honors an explicit saved user preference ('1' or '0'). Otherwise it starts
 * folded to its small Keys button on every screen, because open it covers the
 * right side of the room and swallows clicks meant for items there.
 */
export function shouldCollapseKeysByDefault(
  storedPreference: string | null | undefined,
  _viewportWidth: number
): boolean {
  if (storedPreference === '1') return true;
  if (storedPreference === '0') return false;
  return true;
}

export interface VizQueryConfig {
  mock: boolean;
  requestedTier: RequestedTier;
  host: HostMode;
  standaloneHud: boolean;
  showHazeBar: boolean;
  showMediaBar: boolean;
  initialFpsCap: number | null;
  initialStreamPath: string | null;
  aimRoute: string | null;
}

const SAFE_TICKET_RE = /^[A-Za-z0-9._~-]{8,256}$/;

/**
 * Validates that a candidate path is strictly same-origin relative
 * (starts with single '/', never protocol-relative '//' or an absolute scheme).
 */
export function sanitizeSameOriginPath(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//')) {
    return null;
  }
  if (/[\r\n]/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

/**
 * Resolves an optional initial live WebSocket stream path from URL query parameters:
 * - `streamPath=/api/viz/stream?ticket=...` (same-origin relative path)
 * - `ticket=<hex>` -> `/api/viz/stream?ticket=<hex>` (canonical pop-out param)
 * - `streamTicket=<hex>` (alias supported for compatibility)
 */
export function resolveInitialStreamPath(
  params: URLSearchParams
): string | null {
  const directPath = sanitizeSameOriginPath(params.get('streamPath'));
  if (directPath && directPath.startsWith('/api/viz/stream')) {
    return directPath;
  }
  const ticket = (params.get('ticket') ?? params.get('streamTicket') ?? '').trim();
  if (ticket && SAFE_TICKET_RE.test(ticket)) {
    return `/api/viz/stream?ticket=${encodeURIComponent(ticket)}`;
  }
  return null;
}

/**
 * Removes sensitive one-time stream ticket parameters from the visible URL
 * after startup so they do not linger in browser history or screenshots.
 */
export function stripTicketFromUrl(href: string): string {
  try {
    const url = new URL(href);
    let changed = false;
    for (const key of ['ticket', 'streamTicket', 'streamPath']) {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    }
    return changed ? url.toString() : href;
  } catch {
    return href;
  }
}

/**
 * Parses URL query parameters into renderer startup configuration.
 *
 * Mock vs live rule:
 * - `mock=1` explicitly runs MockShowAnimator (dev/demo only).
 * - `host=standalone` (no host param) defaults to mock ONLY when no stream ticket is given.
 * - `host=window`, `host=webview`, `host=iframe`, and `host=dock` NEVER run mock unless
 *   `mock=1` is explicitly requested.
 * - When `ticket` / `streamPath` is present (e.g. `host=window&ticket=...`), the renderer
 *   connects directly to the live engine WebSocket stream without waiting for a parent bridge.
 */
export function parseVizQueryConfig(search: string): VizQueryConfig {
  const params = new URLSearchParams(search);
  const hostParam = params.get('host');
  let host: HostMode = 'standalone';
  if (
    hostParam === 'webview' ||
    hostParam === 'iframe' ||
    hostParam === 'window' ||
    hostParam === 'dock'
  ) {
    host = hostParam;
  }

  const tierParam = params.get('tier');
  const requestedTier: RequestedTier =
    tierParam === 'lite' ||
    tierParam === 'balanced' ||
    tierParam === 'ultra' ||
    tierParam === 'auto'
      ? tierParam
      : 'auto';

  const initialStreamPath = resolveInitialStreamPath(params);
  const explicitMock = params.get('mock') === '1';
  const mock =
    explicitMock || (host === 'standalone' && initialStreamPath === null);

  const isDock = host === 'dock';
  const standaloneHud =
    params.get('standalone') === '1' ||
    (host === 'standalone' && params.get('standalone') !== '0');
  const showHazeBar = params.get('hazeBar') !== '0';
  // Docked panel keeps chrome minimal (no side panels, no recording/flythrough bar by default)
  const showMediaBar =
    params.get('mediaBar') === '1' ||
    (!isDock && params.get('mediaBar') !== '0' && showHazeBar);

  const fpsCapStr = params.get('fpsCap');
  const parsedFps = fpsCapStr !== null ? Number(fpsCapStr) : NaN;
  const initialFpsCap =
    Number.isFinite(parsedFps) && parsedFps >= 0 ? parsedFps : null;

  const aimRoute = sanitizeSameOriginPath(params.get('aimRoute'));

  return {
    mock,
    requestedTier,
    host,
    standaloneHud,
    showHazeBar,
    showMediaBar,
    initialFpsCap,
    initialStreamPath,
    aimRoute,
  };
}
