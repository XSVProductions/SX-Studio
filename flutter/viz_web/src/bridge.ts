import type {
  CameraPresetName,
  FixtureKey,
  InboundMessage,
  OutboundMessage,
  RequestedTier,
} from './protocol';

declare global {
  interface Window {
    chrome?: {
      webview?: {
        postMessage(message: string): void;
      };
    };
    webkit?: {
      messageHandlers?: {
        sx?: {
          postMessage(message: string): void;
        };
      };
    };
    sxViz?: {
      receive(raw: string | InboundMessage): void;
      getLastPerf?: () => unknown;
      getStats?: () => unknown;
      forceContextLoss?: () => void;
      setMockPhase?: (index: number | null) => void;
    };
  }
}

export type InboundHandler = (msg: InboundMessage) => void;

const VALID_PRESETS = new Set<CameraPresetName>([
  'home',
  'top',
  'front',
  'side',
  'fit',
]);

const VALID_TIERS = new Set<RequestedTier>([
  'auto',
  'lite',
  'balanced',
  'ultra',
]);

/**
 * Bidirectional JSON bridge between the 3D renderer page and Flutter host.
 *
 * Outbound priority (per P0_BRIEF.md):
 *   1. window.chrome.webview.postMessage(s)
 *   2. window.webkit.messageHandlers.sx.postMessage(s)
 *   3. window.parent.postMessage(s, '*')
 *
 * Inbound channels:
 *   - window.sxViz.receive(jsonString)
 *   - window 'message' event (iframe / postMessage)
 */
export class VizBridge {
  private readonly handlers = new Set<InboundHandler>();
  private readonly onMessageBound: (ev: MessageEvent) => void;
  private disposed = false;

  constructor() {
    this.onMessageBound = (ev: MessageEvent) => {
      if (this.disposed) return;
      // Ignore messages originated from this same window in top-level standalone mode
      if (ev.source === window && window.parent === window) {
        return;
      }
      this.handleRawInbound(ev.data);
    };

    window.addEventListener('message', this.onMessageBound);

    window.sxViz = {
      ...(window.sxViz ?? {}),
      receive: (raw: string | InboundMessage) => {
        if (this.disposed) return;
        this.handleRawInbound(raw);
      },
    };
  }

  public onMessage(handler: InboundHandler): () => void {
    this.handlers.add(handler);
    return () => {
      this.handlers.delete(handler);
    };
  }

  public send(msg: OutboundMessage): void {
    if (this.disposed) return;
    const payload = JSON.stringify(msg);
    try {
      const webview = window.chrome?.webview;
      if (webview && typeof webview.postMessage === 'function') {
        webview.postMessage(payload);
        return;
      }
      const webkitHandler = window.webkit?.messageHandlers?.sx;
      if (webkitHandler && typeof webkitHandler.postMessage === 'function') {
        webkitHandler.postMessage(payload);
        return;
      }
      if (
        window.parent &&
        typeof window.parent.postMessage === 'function' &&
        window.parent !== window
      ) {
        window.parent.postMessage(payload, '*');
      }
    } catch (err) {
      console.error('[sxViz] bridge send failed:', err);
    }
  }

  public sendError(message: string): void {
    this.send({ type: 'error', message });
  }

  public dispose(): void {
    this.disposed = true;
    window.removeEventListener('message', this.onMessageBound);
    this.handlers.clear();
  }

  private handleRawInbound(raw: unknown): void {
    let parsed: unknown = raw;
    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (!trimmed.startsWith('{')) return;
      try {
        parsed = JSON.parse(trimmed);
      } catch (err) {
        this.sendError(`Invalid JSON message: ${String(err)}`);
        return;
      }
    }

    const msg = this.validateInbound(parsed);
    if (!msg) return;

    for (const handler of this.handlers) {
      try {
        handler(msg);
      } catch (err) {
        this.sendError(`Bridge handler error: ${String(err)}`);
      }
    }
  }

  private validateInbound(value: unknown): InboundMessage | null {
    if (!value || typeof value !== 'object') return null;
    const obj = value as Record<string, unknown>;
    const type = obj.type;
    if (typeof type !== 'string') return null;

    switch (type) {
      case 'active.set': {
        if (typeof obj.active !== 'boolean') return null;
        return { type: 'active.set', active: obj.active };
      }
      case 'view.options': {
        const out: InboundMessage = { type: 'view.options' };
        if (
          typeof obj.tier === 'string' &&
          VALID_TIERS.has(obj.tier as RequestedTier)
        ) {
          out.tier = obj.tier as RequestedTier;
        }
        if (typeof obj.fpsCap === 'number' && Number.isFinite(obj.fpsCap)) {
          out.fpsCap = obj.fpsCap;
        }
        if (typeof obj.haze === 'number' && Number.isFinite(obj.haze)) {
          out.haze = Math.max(0, Math.min(1, obj.haze));
        }
        if (typeof obj.ambient === 'number' && Number.isFinite(obj.ambient)) {
          out.ambient = Math.max(0, Math.min(1, obj.ambient));
        }
        if (typeof obj.exposure === 'number' && Number.isFinite(obj.exposure)) {
          out.exposure = Math.max(0.2, Math.min(3.0, obj.exposure));
        }
        if (typeof obj.labels === 'boolean') {
          out.labels = obj.labels;
        }
        if (typeof obj.lineMode === 'boolean') {
          out.lineMode = obj.lineMode;
        }
        return out;
      }
      case 'camera.preset': {
        if (
          typeof obj.name === 'string' &&
          VALID_PRESETS.has(obj.name as CameraPresetName)
        ) {
          return { type: 'camera.preset', name: obj.name as CameraPresetName };
        }
        return null;
      }
      case 'select.set': {
        if (!Array.isArray(obj.ids)) return null;
        const ids: FixtureKey[] = [];
        for (const item of obj.ids) {
          if (
            item &&
            typeof item === 'object' &&
            typeof (item as Record<string, unknown>).fixtureId === 'string'
          ) {
            const rec = item as Record<string, unknown>;
            const member =
              typeof rec.member === 'number' && Number.isFinite(rec.member)
                ? Math.max(0, Math.floor(rec.member))
                : 0;
            ids.push({ fixtureId: rec.fixtureId as string, member });
          }
        }
        return { type: 'select.set', ids };
      }
      default:
        return null;
    }
  }
}
