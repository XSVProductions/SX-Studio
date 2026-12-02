import type { HostMode, QualityTier } from './protocol';

export interface GpuCapabilities {
  webgl2: boolean;
  renderer: string;
  maxTextureUnits: number;
  maxTextureSize: number;
  maxAnisotropy: number;
  halfFloatRenderTarget: boolean;
}

export interface AutoTierEnvironment {
  userAgent: string;
  viewportWidth: number;
  viewportHeight: number;
  screenWidth?: number;
  screenHeight?: number;
  coarsePointer?: boolean;
  host?: HostMode;
}

const MOBILE_UA_RE = /iPhone|iPad|iPod|Android|Mobile/i;
const SOFTWARE_GPU_RE =
  /SwiftShader|llvmpipe|Software|Basic Render|Microsoft Basic|WARP/i;
const WEAK_GPU_RE =
  /Intel\(R\) HD Graphics [234]000|Intel GMA|Mali-4|Mali-T[67]|Adreno \(TM\) [234]\d\d|PowerVR SGX/i;
const STRONG_DESKTOP_GPU_RE =
  /NVIDIA|GeForce|RTX|GTX|Quadro|Radeon Pro|Radeon RX|RX \d{3,4}|AMD Radeon\(TM\) RX|Apple M[1-9]|Intel\(R\) Arc/i;

/**
 * Selects the automatic quality tier:
 * - Lite: phones, tablets, narrow phone-width viewports (<500 px wide),
 *   software renderers, missing WebGL2/half-float FBOs, or legacy weak GPUs.
 * - Ultra: desktop browsers with a strong discrete or Apple Silicon GPU and
 *   >=8192 max texture size + half-float render target support.
 * - Balanced: all other capable desktop GPUs (integrated Iris/UHD/Vega or
 *   masked desktop ANGLE renderer strings), even inside shorter embedded panes.
 */
export function pickAutoTier(
  caps: GpuCapabilities,
  env: AutoTierEnvironment
): QualityTier {
  const isMobileUa = MOBILE_UA_RE.test(env.userAgent || '');
  const isSoftwareGpu = SOFTWARE_GPU_RE.test(caps.renderer || '');
  const isWeakGpu = WEAK_GPU_RE.test(caps.renderer || '');

  const screenMin = Math.min(
    env.screenWidth ?? env.viewportWidth,
    env.screenHeight ?? env.viewportHeight
  );
  const isCoarseSmallScreen = Boolean(env.coarsePointer) && screenMin < 900;
  // Use viewport WIDTH (not height) so a desktop iframe embedded under toolbars
  // (e.g. 860x540 in a 1400x900 desktop window) never falsely drops to Lite.
  const isPhoneWidth = env.viewportWidth > 0 && env.viewportWidth < 500;

  if (
    !caps.webgl2 ||
    isMobileUa ||
    isCoarseSmallScreen ||
    isPhoneWidth ||
    isSoftwareGpu ||
    isWeakGpu ||
    caps.maxTextureUnits < 16 ||
    !caps.halfFloatRenderTarget
  ) {
    return 'lite';
  }

  // Docked 3D panel beside the Live board uses a lighter default tier so it never
  // competes with the Flutter Live board: Lite on small docked panels (<260k px2)
  // and capped at Balanced even on strong desktop GPUs (explicit tier=ultra still allowed).
  if (env.host === 'dock') {
    const dockArea =
      env.viewportWidth > 0 && env.viewportHeight > 0
        ? env.viewportWidth * env.viewportHeight
        : 0;
    if (dockArea > 0 && dockArea < 260000) {
      return 'lite';
    }
    return 'balanced';
  }

  const isStrongDesktopGpu = STRONG_DESKTOP_GPU_RE.test(caps.renderer || '');
  if (isStrongDesktopGpu && caps.maxTextureSize >= 8192) {
    return 'ultra';
  }

  return 'balanced';
}
