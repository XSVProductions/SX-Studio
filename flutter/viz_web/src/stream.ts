import {
  decodeBinarySnapshot,
  type DecodedBinarySnapshot,
  type SceneEnvelope,
} from './protocol';

export interface StreamClientCallbacks {
  onStatus(
    state:
      | 'disconnected'
      | 'connecting'
      | 'connected'
      | 'idle'
      | 'live'
      | 'blind'
      | 'patchMismatch'
      | 'outputLost',
    source?: string,
    message?: string
  ): void;
  onScene(envelope: SceneEnvelope): void;
  onTicketNeeded(): void;
  onError(message: string): void;
}

const HEARTBEAT_MS = 10000;

/**
 * WebSocket client for PROTOCOL.md v1 (/api/viz/stream?ticket=...).
 *
 * Lifecycle:
 * - Resolves relative streamPath against window.location.origin using ws/wss.
 * - On `scene` envelope, applies scene and replies `{type:'scene.ack', generation, patchRevision}`.
 * - Sets socket.binaryType = 'arraybuffer', keeps one replaceable latest snapshot,
 *   and acknowledges with `{type:'frame.ack', generation, sequence}` after decoding.
 * - Rejects frames whose generation or patchRevision does not match the active scene.
 * - Sends `{type:'ping'}` every 10 s while visible and connected.
 * - Closes socket on `active.set(false)` and asks Flutter for a fresh ticket
 *   (`stream.ticketNeeded`) when reactivated or disconnected while visible.
 */
export class VizStreamClient {
  private readonly callbacks: StreamClientCallbacks;
  private socket: WebSocket | null = null;
  private heartbeatTimer: number | null = null;
  private active = true;
  private wantsStream = false;
  private closedManually = false;
  private blindEnabled = false;

  private activeGeneration: number | null = null;
  private activePatchRevision: number | null = null;
  private latestSnapshot: DecodedBinarySnapshot | null = null;
  private lastFrameReceivedMs = 0;
  private currentSource = 'player';
  private lastClockMs = 0;

  constructor(callbacks: StreamClientCallbacks) {
    this.callbacks = callbacks;
  }

  public getLastFrameAgeMs(): number {
    if (this.lastFrameReceivedMs === 0) return -1;
    return Math.max(0, Math.round(performance.now() - this.lastFrameReceivedMs));
  }

  public getSourceName(): string {
    return this.currentSource;
  }

  public getActiveGeneration(): number | null {
    return this.activeGeneration;
  }

  public getLastClockMs(): number {
    return this.lastClockMs;
  }

  public isConnected(): boolean {
    return this.socket !== null && this.socket.readyState === WebSocket.OPEN;
  }

  public isBlind(): boolean {
    return this.blindEnabled;
  }

  public setBlind(enabled: boolean): void {
    const next = Boolean(enabled);
    if (this.blindEnabled === next) return;
    this.blindEnabled = next;
    this.latestSnapshot = null;
    if (this.isConnected()) {
      this.sendJson({ type: 'viewer.blind', enabled: this.blindEnabled });
    }
  }

  public open(streamPath: string): void {
    this.closeSocketOnly(true);
    this.wantsStream = true;
    this.closedManually = false;

    if (!this.active) {
      return;
    }

    let wsUrl: string;
    try {
      const resolved = new URL(streamPath, window.location.origin);
      // Enforce same-origin WebSocket URL per PROTOCOL.md
      if (
        window.location.origin &&
        window.location.origin !== 'null' &&
        resolved.origin !== window.location.origin
      ) {
        this.callbacks.onError('Rejected cross-origin visualiser stream path');
        return;
      }
      resolved.protocol = resolved.protocol === 'https:' ? 'wss:' : 'ws:';
      wsUrl = resolved.toString();
    } catch {
      this.callbacks.onError('Invalid visualiser stream path');
      return;
    }

    this.callbacks.onStatus('connecting', this.currentSource);
    const ws = new WebSocket(wsUrl);
    ws.binaryType = 'arraybuffer';
    this.socket = ws;

    ws.onopen = () => {
      if (this.socket !== ws) return;
      this.callbacks.onStatus('connected', this.currentSource);
      if (this.blindEnabled) {
        this.sendJson({ type: 'viewer.blind', enabled: true });
      }
      this.startHeartbeat();
    };

    ws.onmessage = (ev: MessageEvent) => {
      if (this.socket !== ws) return;
      if (ev.data instanceof ArrayBuffer) {
        this.handleBinarySnapshot(ev.data);
      } else if (typeof ev.data === 'string') {
        this.handleTextMessage(ev.data);
      }
    };

    ws.onerror = () => {
      if (this.socket !== ws) return;
      this.callbacks.onError('Visualiser stream connection error');
    };

    ws.onclose = () => {
      if (this.socket !== ws) return;
      this.stopHeartbeat();
      this.socket = null;
      this.callbacks.onStatus('disconnected', this.currentSource);
      if (!this.closedManually && this.active && this.wantsStream) {
        this.callbacks.onTicketNeeded();
      }
    };
  }

  public close(): void {
    this.wantsStream = false;
    this.closeSocketOnly(true);
    this.callbacks.onStatus('disconnected', this.currentSource);
  }

  public setActive(active: boolean): void {
    if (this.active === active) return;
    this.active = active;
    if (!active) {
      // PROTOCOL.md: active.set(false) closes the socket; reactivation requests a fresh ticket
      this.closeSocketOnly(true);
    } else if (this.wantsStream && !this.socket) {
      this.callbacks.onTicketNeeded();
    }
  }

  /**
   * Returns and clears the replaceable latest snapshot for the render loop.
   */
  public takeLatestSnapshot(): DecodedBinarySnapshot | null {
    const snap = this.latestSnapshot;
    if (!snap) return null;
    this.latestSnapshot = null;
    return snap;
  }

  private closeSocketOnly(manual: boolean): void {
    this.closedManually = manual;
    this.stopHeartbeat();
    this.latestSnapshot = null;
    if (this.socket) {
      const ws = this.socket;
      this.socket = null;
      try {
        ws.close();
      } catch {
        // Ignore close errors
      }
    }
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    this.heartbeatTimer = window.setInterval(() => {
      if (this.active && this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.sendJson({ type: 'ping' });
      }
    }, HEARTBEAT_MS);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private handleTextMessage(raw: string): void {
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      this.callbacks.onError('Malformed JSON control frame on stream');
      return;
    }

    const type = parsed.type;
    if (type === 'hello') {
      if (typeof parsed.source === 'string') {
        this.currentSource = parsed.source;
      }
      this.callbacks.onStatus('connected', this.currentSource);
      return;
    }

    if (type === 'scene' && parsed.version === 1 && parsed.scene) {
      const envelope = parsed as unknown as SceneEnvelope;
      this.activeGeneration = envelope.generation;
      this.activePatchRevision = envelope.patchRevision;
      this.latestSnapshot = null;
      this.callbacks.onScene(envelope);
      this.sendJson({
        type: 'scene.ack',
        generation: envelope.generation,
        patchRevision: envelope.patchRevision,
      });
      return;
    }

    if (type === 'status') {
      const state = parsed.state;
      const message =
        typeof parsed.message === 'string' ? parsed.message : undefined;
      if (typeof parsed.source === 'string' && parsed.source.length > 0) {
        this.currentSource = parsed.source;
      } else if (message) {
        const lower = message.toLowerCase();
        if (lower.startsWith('sacn') || lower.includes('waiting for sacn')) {
          this.currentSource = 'sacn';
        } else if (
          lower.startsWith('art-net') ||
          lower.startsWith('artnet') ||
          lower.includes('waiting for art-net')
        ) {
          this.currentSource = 'artnet';
        } else if (lower.startsWith('sx player')) {
          this.currentSource = 'player';
        }
      }
      if (state === 'blind') {
        this.currentSource = 'blind';
        this.callbacks.onStatus('blind', 'blind', message);
      } else if (
        state === 'idle' ||
        state === 'live' ||
        state === 'patchMismatch' ||
        state === 'outputLost'
      ) {
        this.callbacks.onStatus(state, this.currentSource, message);
      }
      return;
    }

    if (type === 'error' && typeof parsed.message === 'string') {
      this.callbacks.onError(parsed.message);
    }
  }

  private handleBinarySnapshot(buffer: ArrayBuffer): void {
    if (!this.active) return;
    const decoded = decodeBinarySnapshot(buffer);
    if (!decoded) {
      this.callbacks.onError('Malformed binary visualiser snapshot');
      return;
    }

    // Reject frames for unknown metadata or generation per PROTOCOL.md
    if (
      this.activeGeneration === null ||
      decoded.header.generation !== this.activeGeneration ||
      (this.activePatchRevision !== null &&
        decoded.header.patchRevision !== this.activePatchRevision)
    ) {
      return;
    }

    this.latestSnapshot = decoded;
    this.lastClockMs = decoded.header.clockMs;
    this.lastFrameReceivedMs = performance.now();

    // Acknowledge immediately after decoding/enqueuing per PROTOCOL.md step 4
    this.sendJson({
      type: 'frame.ack',
      generation: decoded.header.generation,
      sequence: decoded.header.sequence,
    });
  }

  private sendJson(payload: Record<string, unknown>): void {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;
    try {
      this.socket.send(JSON.stringify(payload));
    } catch {
      // Ignore send errors on closing socket
    }
  }
}
