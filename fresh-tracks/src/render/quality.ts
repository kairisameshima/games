export interface Quality {
  maxPixelRatio: number;
  /** Multisample count for the scene; tree outlines against bright sky need it. */
  samples: number;
  /** Per cascade; the map is two of these side by side. */
  shadowMapSize: number;
  /** Shadows reach this far from the camera, split into a sharp near half and a soft far half, metres. */
  shadowRange: number;
  trackMapSize: number;
  /** Rows of coarse terrain past the detailed ones. */
  farRows: number;
}

const DESKTOP: Quality = { maxPixelRatio: 1.75, samples: 4, shadowMapSize: 2048, shadowRange: 250, trackMapSize: 2048, farRows: 9 };
const PHONE: Quality = { maxPixelRatio: 1.5, samples: 4, shadowMapSize: 1024, shadowRange: 140, trackMapSize: 1024, farRows: 6 };

export function detectQuality(): Quality {
  return window.matchMedia("(pointer: coarse)").matches ? PHONE : DESKTOP;
}

const SLOW_FRAME = 1 / 50;
const LOWEST_SCALE = 0.55;
const STEP_DOWN = 0.85;
/** Frames averaged before judging: long enough to ignore a hitch while new terrain is built. */
const WINDOW_FRAMES = 90;
/** Longer gaps are a hidden tab or a stall, not the graphics card falling behind. */
const LONGEST_FRAME = 0.12;

/** Lowers the render resolution on machines that cannot keep up, instead of letting the ride stutter. */
export class ResolutionGovernor {
  scale = 1;
  private frames = 0;
  private seconds = 0;

  /** Returns true when `scale` has changed. */
  sample(frameSeconds: number): boolean {
    if (frameSeconds > LONGEST_FRAME) return false;
    this.frames++;
    this.seconds += frameSeconds;
    if (this.frames < WINDOW_FRAMES) return false;
    const average = this.seconds / this.frames;
    this.frames = 0;
    this.seconds = 0;
    if (average <= SLOW_FRAME || this.scale <= LOWEST_SCALE) return false;
    this.scale = Math.max(LOWEST_SCALE, this.scale * STEP_DOWN);
    return true;
  }
}
