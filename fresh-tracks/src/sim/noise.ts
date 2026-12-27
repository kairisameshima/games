/** Hash of an integer lattice point, in [0, 1). */
export function latticeValue(ix: number, iz: number, seed: number): number {
  let hash = Math.imul(ix, 0x27d4eb2d) ^ Math.imul(iz, 0x165667b1) ^ Math.imul(seed, 0x9e3779b1);
  hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b);
  hash = Math.imul(hash ^ (hash >>> 13), 0xc2b2ae35);
  hash ^= hash >>> 16;
  return (hash >>> 0) / 4294967296;
}

function fade(t: number): number {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

/** Height at an offset from a lattice point whose slope points in a random direction. */
function lean(ix: number, iz: number, dx: number, dz: number, seed: number): number {
  const angle = latticeValue(ix, iz, seed) * Math.PI * 2;
  return Math.cos(angle) * dx + Math.sin(angle) * dz;
}

/** Smooth value noise in [-1, 1] with one lattice cell per unit. */
export function valueNoise(x: number, z: number, seed: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const blendX = fade(x - ix);
  const blendZ = fade(z - iz);
  const nearRow = latticeValue(ix, iz, seed) + (latticeValue(ix + 1, iz, seed) - latticeValue(ix, iz, seed)) * blendX;
  const farRow = latticeValue(ix, iz + 1, seed) + (latticeValue(ix + 1, iz + 1, seed) - latticeValue(ix, iz + 1, seed)) * blendX;
  return (nearRow + (farRow - nearRow) * blendZ) * 2 - 1;
}

/** Smooth gradient noise, roughly in [-0.7, 0.7]. Unlike value noise it leaves no grid-aligned blobs in ridges. */
export function gradientNoise(x: number, z: number, seed: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const blendX = fade(fx);
  const blendZ = fade(fz);
  const near = lean(ix, iz, fx, fz, seed) * (1 - blendX) + lean(ix + 1, iz, fx - 1, fz, seed) * blendX;
  const far = lean(ix, iz + 1, fx, fz - 1, seed) * (1 - blendX) + lean(ix + 1, iz + 1, fx - 1, fz - 1, seed) * blendX;
  return near * (1 - blendZ) + far * blendZ;
}

/** Octaves of value noise, each half the size and strength of the last; stays in [-1, 1]. */
export function fractalNoise(x: number, z: number, seed: number, octaves: number): number {
  let sum = 0;
  let amplitude = 1;
  let frequency = 1;
  let totalAmplitude = 0;
  for (let octave = 0; octave < octaves; octave++) {
    sum += valueNoise(x * frequency, z * frequency, seed + octave * 101) * amplitude;
    totalAmplitude += amplitude;
    amplitude *= 0.5;
    frequency *= 2;
  }
  return sum / totalAmplitude;
}
