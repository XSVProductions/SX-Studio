export interface MediaExportChunk {
  type: 'media.export';
  exportId: string;
  jobId?: string;
  kind: 'snapshot' | 'video';
  mimeType: string;
  filename: string;
  byteLength: number;
  chunkIndex: number;
  chunkCount: number;
  dataBase64: string;
}

export interface RecordedMediaSummary {
  exportId: string;
  jobId?: string;
  kind: 'snapshot' | 'video';
  mimeType: string;
  filename: string;
  byteLength: number;
  chunkCount: number;
  dataBase64: string;
}

export interface RecorderCallbacks {
  onExportChunk: (chunk: MediaExportChunk) => void;
  onStatusChanged: (recording: boolean, elapsedSec: number, mimeType?: string) => void;
  onError: (message: string) => void;
}

const EXPORT_CHUNK_CHARS = 512 * 1024; // 512 KB base64 chunks for safe WKWebView Swift IPC

function formatTimestamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

function makeExportId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e5).toString(36)}`;
}

export function isMacWkWebViewHost(): boolean {
  const w = window as unknown as {
    webkit?: { messageHandlers?: { sx?: { postMessage?: unknown } } };
  };
  return Boolean(w.webkit?.messageHandlers?.sx?.postMessage);
}

export function isWindowsWebViewHost(): boolean {
  const w = window as unknown as { chrome?: { webview?: { postMessage?: unknown } } };
  return Boolean(w.chrome?.webview?.postMessage);
}

export function pickSupportedVideoMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
  ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore probe errors
    }
  }
  return '';
}

export function pickPreferredRenderVideoMimeType(preferredFormat?: 'mp4' | 'webm'): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const mp4First = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
  ];
  const webmFirst = [
    'video/webm;codecs=vp9',
    'video/webm;codecs=vp8',
    'video/webm',
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
  ];
  const candidates = preferredFormat === 'webm' ? webmFirst : mp4First;
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    } catch {
      // Ignore probe errors
    }
  }
  return '';
}

export function extensionForMime(mimeType: string): string {
  if (mimeType.includes('mp4')) return 'mp4';
  if (mimeType.includes('png')) return 'png';
  return 'webm';
}

export function triggerBrowserDownload(blob: Blob, filename: string): void {
  // Inside the SX Studio app (Mac WKWebView or Windows WebView2) the app saves the
  // media.export chunks itself with a save dialog, so the page does not download too.
  if (isMacWkWebViewHost() || isWindowsWebViewHost()) return;
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1000);
  } catch {
    // Non-fatal in headless/restricted environments
  }
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const comma = res.indexOf(',');
      resolve(comma >= 0 ? res.slice(comma + 1) : res);
    };
    reader.onerror = () => reject(new Error('Failed to encode recording blob'));
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const bin = atob(base64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function splitBase64IntoExportChunks(
  exportId: string,
  kind: 'snapshot' | 'video',
  mimeType: string,
  filename: string,
  byteLength: number,
  dataBase64: string,
  maxChunkChars = EXPORT_CHUNK_CHARS,
  jobId?: string
): MediaExportChunk[] {
  const chunkCount = Math.max(1, Math.ceil(dataBase64.length / maxChunkChars));
  const out: MediaExportChunk[] = [];
  for (let i = 0; i < chunkCount; i++) {
    const chunk: MediaExportChunk = {
      type: 'media.export',
      exportId,
      kind,
      mimeType,
      filename,
      byteLength,
      chunkIndex: i,
      chunkCount,
      dataBase64: dataBase64.slice(i * maxChunkChars, (i + 1) * maxChunkChars),
    };
    if (jobId) {
      chunk.jobId = jobId;
    }
    out.push(chunk);
  }
  return out;
}

export { blobToBase64, base64ToBlob, formatTimestamp, makeExportId };

/**
 * Snapshot PNG + MediaRecorder video capture with dual delivery:
 * - Standard web / Windows browser: triggers local file download AND emits bridge media.export.
 * - Mac WKWebView: suppresses <a download> and streams chunked media.export messages over the
 *   bridge so Swift can reassemble and open NSSavePanel / share sheet.
 */
export class RecorderTools {
  private readonly callbacks: RecorderCallbacks;
  private recorder: MediaRecorder | null = null;
  private activeStream: MediaStream | null = null;
  private chunks: Blob[] = [];
  private activeMime = 'video/webm';
  private startMs = 0;
  private statusTimer: number | null = null;
  private stopResolver: ((res: RecordedMediaSummary | null) => void) | null = null;
  private lastExport: RecordedMediaSummary | null = null;

  constructor(callbacks: RecorderCallbacks) {
    this.callbacks = callbacks;
  }

  public isRecording(): boolean {
    return this.recorder !== null && this.recorder.state === 'recording';
  }

  public getElapsedSec(): number {
    if (!this.isRecording()) return 0;
    return Math.max(0, (performance.now() - this.startMs) * 0.001);
  }

  public getLastExport(): RecordedMediaSummary | null {
    return this.lastExport;
  }

  /**
   * Captures the current 3D view as a crisp PNG.
   * Caller passes renderFrameNow so WebGL2 with preserveDrawingBuffer:false
   * always captures a freshly rendered frame rather than a cleared black buffer.
   */
  public captureSnapshot(
    canvas: HTMLCanvasElement,
    renderFrameNow: () => void,
    triggerDownload = true
  ): RecordedMediaSummary | null {
    try {
      renderFrameNow();
      const dataUrl = canvas.toDataURL('image/png');
      const comma = dataUrl.indexOf(',');
      if (comma < 0) {
        this.callbacks.onError('Snapshot capture returned empty PNG data');
        return null;
      }
      const dataBase64 = dataUrl.slice(comma + 1);
      const byteLength = Math.floor((dataBase64.length * 3) / 4);
      const filename = `sx-viz-${formatTimestamp()}.png`;
      const exportId = makeExportId('snap');
      const chunks = splitBase64IntoExportChunks(
        exportId,
        'snapshot',
        'image/png',
        filename,
        byteLength,
        dataBase64
      );
      for (const ch of chunks) {
        this.callbacks.onExportChunk(ch);
      }
      if (triggerDownload) {
        triggerBrowserDownload(base64ToBlob(dataBase64, 'image/png'), filename);
      }
      const summary: RecordedMediaSummary = {
        exportId,
        kind: 'snapshot',
        mimeType: 'image/png',
        filename,
        byteLength,
        chunkCount: chunks.length,
        dataBase64,
      };
      this.lastExport = summary;
      return summary;
    } catch (err) {
      this.callbacks.onError(
        `Snapshot failed: ${err instanceof Error ? err.message : String(err)}`
      );
      return null;
    }
  }

  public startRecording(canvas: HTMLCanvasElement, fps = 30): boolean {
    if (this.isRecording()) return true;
    if (typeof MediaRecorder === 'undefined') {
      this.callbacks.onError('MediaRecorder is unavailable in this browser');
      return false;
    }
    const captureFn = (
      canvas as HTMLCanvasElement & { captureStream?: (fps?: number) => MediaStream }
    ).captureStream;
    if (typeof captureFn !== 'function') {
      this.callbacks.onError('Canvas captureStream is unavailable in this browser');
      return false;
    }

    try {
      const safeFps = Math.max(15, Math.min(30, Math.round(fps)));
      const stream = captureFn.call(canvas, safeFps);
      const mimeType = pickSupportedVideoMimeType();
      const options: MediaRecorderOptions = {
        videoBitsPerSecond: 6_000_000,
      };
      if (mimeType) {
        options.mimeType = mimeType;
      }
      const recorder = new MediaRecorder(stream, options);
      this.activeStream = stream;
      this.recorder = recorder;
      this.chunks = [];
      this.activeMime = recorder.mimeType || mimeType || 'video/webm';
      this.startMs = performance.now();

      recorder.ondataavailable = (ev: BlobEvent) => {
        if (ev.data && ev.data.size > 0) {
          this.chunks.push(ev.data);
        }
      };

      recorder.onerror = () => {
        this.callbacks.onError('Video recorder encountered an encoding error');
        this.cleanupStream();
      };

      recorder.onstop = () => {
        void this.finalizeRecording();
      };

      recorder.start(500);
      this.callbacks.onStatusChanged(true, 0, this.activeMime);
      this.stopStatusTimer();
      this.statusTimer = window.setInterval(() => {
        if (this.isRecording()) {
          this.callbacks.onStatusChanged(
            true,
            this.getElapsedSec(),
            this.activeMime
          );
        }
      }, 250);
      return true;
    } catch (err) {
      this.cleanupStream();
      this.callbacks.onError(
        `Failed to start recording: ${err instanceof Error ? err.message : String(err)}`
      );
      return false;
    }
  }

  public stopRecording(): Promise<RecordedMediaSummary | null> {
    if (!this.recorder || this.recorder.state === 'inactive') {
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      this.stopResolver = resolve;
      try {
        this.recorder?.stop();
      } catch {
        this.cleanupStream();
        resolve(null);
      }
    });
  }

  public dispose(): void {
    this.stopStatusTimer();
    if (this.recorder && this.recorder.state !== 'inactive') {
      try {
        this.recorder.stop();
      } catch {
        // Ignore dispose stop errors
      }
    }
    this.cleanupStream();
  }

  private async finalizeRecording(): Promise<void> {
    this.stopStatusTimer();
    const mimeType = this.activeMime || 'video/webm';
    const blob = new Blob(this.chunks, { type: mimeType });
    this.chunks = [];
    this.cleanupStream();
    this.callbacks.onStatusChanged(false, 0, mimeType);

    const resolve = this.stopResolver;
    this.stopResolver = null;

    if (blob.size <= 0) {
      resolve?.(null);
      return;
    }

    try {
      const dataBase64 = await blobToBase64(blob);
      const ext = extensionForMime(mimeType);
      const filename = `sx-viz-${formatTimestamp()}.${ext}`;
      const exportId = makeExportId('vid');
      const exportChunks = splitBase64IntoExportChunks(
        exportId,
        'video',
        mimeType,
        filename,
        blob.size,
        dataBase64
      );
      for (const ch of exportChunks) {
        this.callbacks.onExportChunk(ch);
      }
      triggerBrowserDownload(blob, filename);

      const summary: RecordedMediaSummary = {
        exportId,
        kind: 'video',
        mimeType,
        filename,
        byteLength: blob.size,
        chunkCount: exportChunks.length,
        dataBase64,
      };
      this.lastExport = summary;
      resolve?.(summary);
    } catch (err) {
      this.callbacks.onError(
        `Recording export failed: ${err instanceof Error ? err.message : String(err)}`
      );
      resolve?.(null);
    }
  }

  private stopStatusTimer(): void {
    if (this.statusTimer !== null) {
      window.clearInterval(this.statusTimer);
      this.statusTimer = null;
    }
  }

  private cleanupStream(): void {
    if (this.activeStream) {
      for (const track of this.activeStream.getTracks()) {
        track.stop();
      }
      this.activeStream = null;
    }
    this.recorder = null;
  }
}
