import type { AimInteractionMode, VizMode } from '../protocol';
import type { AimNudgeKey } from './AimTool';
import type { NudgeKey } from './SetupTools';

export interface VizKeyState {
  mode: VizMode;
  aimMode: boolean;
  aimInteractionMode: AimInteractionMode;
  presentationMode: boolean;
  planView?: boolean;
  popoverOpen?: boolean;
  renderRunning: boolean;
  renderModalOpen: boolean;
  hasSetupSelection: boolean;
  isTypingTarget: boolean;
  defaultPrevented: boolean;
}

export interface VizKeyModifiers {
  shift: boolean;
  alt: boolean;
  ctrl: boolean;
  meta: boolean;
}

export type VizKeyAction =
  | { type: 'none' }
  | { type: 'cancelRender' }
  | { type: 'closeRenderModal' }
  | { type: 'closePopovers' }
  | { type: 'cancelCalibration' }
  | { type: 'exitPresentation' }
  | { type: 'exitPlanView' }
  | { type: 'aimNudge'; key: AimNudgeKey }
  | { type: 'wasdMove'; key: 'w' | 'a' | 's' | 'd' }
  | { type: 'frameSelected' }
  | { type: 'setupNudge'; key: NudgeKey };

/**
 * WASD floor-slide camera movement is disabled while aiming, calibrating,
 * rendering (or showing the render modal), or in presentation mode.
 */
export function canUseWasdCameraSlide(
  state: Pick<
    VizKeyState,
    'aimMode' | 'presentationMode' | 'renderRunning' | 'renderModalOpen'
  >
): boolean {
  return (
    !state.aimMode &&
    !state.presentationMode &&
    !state.renderRunning &&
    !state.renderModalOpen
  );
}

/**
 * Single deterministic keyboard router for all 3D visualiser shortcuts.
 */
export function routeVizKeyDown(
  key: string,
  mods: VizKeyModifiers,
  state: VizKeyState
): VizKeyAction {
  if (key === 'Escape') {
    if (state.renderRunning) return { type: 'cancelRender' };
    if (state.renderModalOpen) return { type: 'closeRenderModal' };
    if (state.popoverOpen) return { type: 'closePopovers' };
    if (state.aimMode && state.aimInteractionMode === 'calibrate') {
      return { type: 'cancelCalibration' };
    }
    if (state.presentationMode) return { type: 'exitPresentation' };
    if (state.planView) return { type: 'exitPlanView' };
    return { type: 'none' };
  }

  if (
    state.defaultPrevented ||
    state.isTypingTarget ||
    state.renderModalOpen ||
    state.renderRunning
  ) {
    return { type: 'none' };
  }

  if (
    state.aimMode &&
    (state.aimInteractionMode === 'point' ||
      state.aimInteractionMode === 'calibrate')
  ) {
    if (
      key === 'ArrowUp' ||
      key === 'ArrowDown' ||
      key === 'ArrowLeft' ||
      key === 'ArrowRight' ||
      key === 'PageUp' ||
      key === 'PageDown'
    ) {
      return { type: 'aimNudge', key };
    }
    return { type: 'none' };
  }

  const lower = key.toLowerCase();
  if (
    !mods.ctrl &&
    !mods.meta &&
    !mods.alt &&
    (lower === 'w' || lower === 'a' || lower === 's' || lower === 'd')
  ) {
    if (canUseWasdCameraSlide(state)) {
      return { type: 'wasdMove', key: lower };
    }
    return { type: 'none' };
  }

  if (
    lower === 'f' &&
    !mods.ctrl &&
    !mods.meta &&
    !mods.alt &&
    !state.aimMode &&
    !state.presentationMode
  ) {
    return { type: 'frameSelected' };
  }

  if (state.mode === 'setup' && !state.aimMode && state.hasSetupSelection) {
    if (
      key === 'ArrowUp' ||
      key === 'ArrowDown' ||
      key === 'ArrowLeft' ||
      key === 'ArrowRight' ||
      key === 'PageUp' ||
      key === 'PageDown'
    ) {
      return { type: 'setupNudge', key };
    }
    if (lower === 'q' || lower === 'e') {
      return { type: 'setupNudge', key: lower };
    }
  }

  return { type: 'none' };
}
