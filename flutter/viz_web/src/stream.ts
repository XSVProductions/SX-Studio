import {
  decodeBinaryFrame,
  type DecodedBinaryFrame,
  type VenueSceneSpec,
} from './protocol';

export interface StreamClientCallbacks {
  onStatus(
    state: 'disconnected' | 'connecting' | 'connected' | 'reconnecting',
    source?: string
  ): void;
  onScene?(scene: VenueSceneSpec, patchRevision: number): void;
  onMismatch?(
    expectedPatchRevision: number,
    receivedPatchRevision: number,
    generation: number
  ): void;
  onError?(message: string): void;
}

/**
 * WebSocket client for /api/viz/stream using short-lived one-use tickets.
 *
 * Implements latest-frame-wins queueing and single-credit ACK flow so the engine
 * never queues frames behind a slow viewer and pauses cleanly when inactive.
 */
export class VizStreamClient {
  private readonly callbacks: StreamClientCallbacks;
  private socket: WebSocket | null = null;
  private baseUrl: string | null = null;
  private active = true;
  private expectedPatchRevision: number | null = null;
  private latestFrame: DecodedBinaryFrame | null = null;
  private lastFrameReceivedMs = 0;
  private lastAckedSeq = -1;
  private currentSource = 'SX Player';
  private closedManually = false;

  constructor(callbacks: StreamClientCallbacks) {
    this.callbacks = callbacks;
  }

  public setExpectedPatchRevision(patchRevision: number | null): void {
    this.expectedPatchRevision = patchRevision;
  }

  public getLastFrameAgeMs(): number {
    if (this.lastFrameReceivedMs === 0) return -1;
    return Math.max(0, Math.round(performance.now() - this.lastFrameReceivedMs));
  }

  public getSourceName(): string {
    return this.currentSource;
  }

  public isConnected(): boolean {
    return this.socket !== null && this.socket.readyState === WebSocket.OPEN;
  }

  public connect(wsUrl: string, ticket: string): void {
    this.disconnect();
    this.closedManually = false;
    this.baseUrl = wsUrl;

    let finalUrl: string;
    try {
      const parsed = new URL(wsUrl, window.location.href);
      if (parsed.protocol === 'http:') parsed.protocol = 'ws:';
      if (parsed.protocol === 'https:') parsed.protocol = 'wss:';
      parsed.searchParams.set('ticket', ticket);
      finalUrl = parsed.toString();
    } catch {
      this.callbacks.onError?.('Invalid visualiser stream URL');
      return;
    }

    this.callbacks.onStatus('connecting', this.currentSource);
    const ws = new WebSocket(finalUrl);
    ws.binaryType = 'arraybuffer';
    this.socket = ws;

    ws.onopen = () => {
      if (this.socket !== ws) return;
      this.callbacks.onStatus('connected', this.currentSource);
      // Issue initial credit if active
      if (this.active) {
        this.sendAck(0);
      }
    };

    ws.onmessage = (ev: MessageEvent) => {
      if (this.socket !== ws) return;
      if (ev.data instanceof ArrayBuffer) {
        this.handleBinaryFrame(ev.data);
      } else if (typeof ev.data === 'string') {
        this.handleJsonControl(ev.data);
      }
    };

    ws.onerror = () => {
      if (this.socket !== ws) return;
      this.callbacks.onError?.('Visualiser stream socket error');
    };

    ws.onclose = () => {
      if (this.socket !== ws) return;
      this.socket = null;
      this.callbacks.onStatus(
        this.closedManually ? 'disconnected' : 'reconnecting',
        this.currentSource
      );
    };
  }

  public disconnect(): void {
    this.closedManually = true;
    this.latestFrame = null;
    this.lastAckedSeq = -1;
    if (this.socket) {
      const ws = this.socket;
      this.socket = null;
      try {
        ws.close();
      } catch {
        // Ignore close errors on torn-down sockets
      }
    }
    this.callbacks.onStatus('disconnected', this.currentSource);
  }

  public setActive(active: boolean): void {
    this.active = active;
    if (active && this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.sendAck(Math.max(0, this.lastAckedSeq));
    }
  }

  /**
   * Consumes the latest decoded binary frame (latest-frame-wins) and sends a
   * single-credit ACK so the engine releases the next frame.
   */
  public takeLatestFrame(): DecodedBinaryFrame | null {
    const frame = this.latestFrame;
    if (!frame) return null;
    this.latestFrame = null;
    if (this.active && frame.header.seq !== this.lastAckedSeq) {
      this.lastAckedSeq = frame.header.seq;
      this.sendAck(frame.header.seq);
    }
    return frame;
  }

  public getBaseUrl(): string | null {
    return this.baseUrl;
  }

  private handleBinaryFrame(buffer: ArrayBuffer): void {
    if (!this.active) {
      return;
    }
    const decoded = decodeBinaryFrame(buffer);
    if (!decoded) {
      this.callbacks.onError?.('Malformed binary visualiser frame');
      return;
    }

    if (
      this.expectedPatchRevision !== null &&
      decoded.header.patchRevision !== this.expectedPatchRevision
    ) {
      this.callbacks.onMismatch?.(
        this.expectedPatchRevision,
        decoded.header.patchRevision,
        decoded.header.generation
      );
      return;
    }

    // Latest-frame-wins: overwrite any unconsumed older frame
    this.latestFrame = decoded;
    this.lastFrameReceivedMs = performance.now();
  }

  private handleJsonControl(raw: string): void {
    try {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      if (parsed.type === 'hello') {
        if (typeof parsed.source === 'string') {
          this.currentSource = parsed.source;
        }
        if (typeof parsed.patchRevision === 'number') {
          this.expectedPatchRevision = parsed.patchRevision;
        }
        this.callbacks.onStatus('connected', this.currentSource);
      } else if (parsed.type === 'scene' && parsed.scene) {
        const patchRev =
          typeof parsed.patchRevision === 'number'
            ? parsed.patchRevision
            : this.expectedPatchRevision ?? 0;
        this.expectedPatchRevision = patchRev;
        this.callbacks.onScene?.(parsed.scene as VenueSceneSpec, patchRev);
      } else if (parsed.type === 'error' && typeof parsed.message === 'string') {
        this.callbacks.onError?.(parsed.message);
      }
    } catch {
      this.callbacks.onError?.('Malformed JSON message on stream');
    }
  }

  private sendAck(seq: number): void {
    if (!this.socket || this.socket.readyState !== WebSocket.OPEN) return;
    try {
      this.socket.send(JSON.stringify({ type: 'ack', seq }));
    } catch {
      // Ignore send errors on closing socket
    }
  }
}
