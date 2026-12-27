// The track weaves as a sum of two slow waves. `s` is distance along the course in metres.
const WIDE = { size: 5.6, length: 31 }
const TIGHT = { size: 2.8, length: 19 }

/** Sideways position of the track's middle. */
export function center(s: number): number {
  return WIDE.size * Math.sin(s / WIDE.length) + TIGHT.size * Math.cos(s / TIGHT.length)
}

function slope(s: number): number {
  return WIDE.size / WIDE.length * Math.cos(s / WIDE.length) - TIGHT.size / TIGHT.length * Math.sin(s / TIGHT.length)
}

/** Yaw of the track. Positive turns left. */
export function heading(s: number): number {
  return -Math.atan(slope(s))
}

/** Signed curvature per metre. Positive bends left. */
export function curvature(s: number): number {
  const bend = -WIDE.size / WIDE.length ** 2 * Math.sin(s / WIDE.length) - TIGHT.size / TIGHT.length ** 2 * Math.cos(s / TIGHT.length)
  return -bend / (1 + slope(s) ** 2) ** 1.5
}

/** The same curve for shaders. Works for any world position, because -z is distance along the course. */
export const courseShader = /* glsl */`
float courseCenter(float s) {
  return ${WIDE.size.toFixed(2)} * sin(s / ${WIDE.length.toFixed(1)}) + ${TIGHT.size.toFixed(2)} * cos(s / ${TIGHT.length.toFixed(1)});
}
`
