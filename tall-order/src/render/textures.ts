import * as THREE from "three";

/**
 * Procedural pixel-art surfaces. Each pattern is drawn in shades of one base color, so a pattern can
 * dress several materials (stone walls and red bricks share "bricks"). Textures tile seamlessly and are
 * sampled with nearest filtering up close, so their pixels stay crisp squares in the world.
 */
export type PixelPattern = "grass" | "speckle" | "furrows" | "bricks" | "shingles" | "planks";

// World units per texture pixel is 1 / PIXELS_PER_UNIT, the same on every surface.
const PIXELS_PER_UNIT = 8;
const PATTERN_SIZES: Record<PixelPattern, number> = {
  grass: 64,
  speckle: 32,
  furrows: 32,
  bricks: 16,
  shingles: 16,
  planks: 16,
};
const FLOWER_WHITE = 0xf6f2d8;
const FLOWER_YELLOW = 0xf2d14c;
const ANISOTROPY = 8;

type Shader = (x: number, y: number) => number | { readonly color: number };

/** A seamless per-pixel hash in [0, 1), so patterns are identical on every load. */
function hash(x: number, y: number, salt: number): number {
  let mixed = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(salt, 362437);
  mixed = Math.imul(mixed ^ (mixed >>> 13), 1274126177);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 4294967296;
}

/** Brightness factor for clumpy ground: two-pixel clumps plus fine per-pixel grain. */
function groundShade(x: number, y: number): number {
  return 0.93 + hash(x >> 1, y >> 1, 1) * 0.1 + (hash(x, y, 2) - 0.5) * 0.06;
}

const SHADERS: Record<PixelPattern, (size: number) => Shader> = {
  grass: (size) => (x, y) => {
    const below = (y + 1) % size;
    // Large soft clumps, sparse two-pixel-tall blades, a few bright tips, and rare flowers.
    if (hash(x, y, 3) < 0.04 || hash(x, below, 3) < 0.04) return 0.87;
    if (hash(x, y, 4) < 0.03) return 1.06;
    const flower = hash(x, y, 5);
    if (flower < 0.003) return { color: FLOWER_WHITE };
    if (flower < 0.005) return { color: FLOWER_YELLOW };
    return 0.96 + hash(x >> 2, y >> 2, 1) * 0.06 + (hash(x, y, 2) - 0.5) * 0.03;
  },
  speckle: () => (x, y) => {
    const speck = hash(x, y, 3);
    if (speck < 0.05) return 0.84;
    if (speck > 0.95) return 1.07;
    return groundShade(x, y);
  },
  furrows: () => (x, y) => {
    if (y % 4 === 0) return 0.78;
    if (y % 4 === 1) return 0.88;
    return hash(x, y, 3) < 0.06 ? 1.1 : groundShade(x, y);
  },
  bricks: () => (x, y) => {
    const row = y >> 2;
    const shifted = x + (row % 2) * 4;
    if (y % 4 === 3 || shifted % 8 === 7) return 1.14;
    return 0.9 + hash(shifted >> 3, row, 6) * 0.14 + (hash(x, y, 2) - 0.5) * 0.05;
  },
  shingles: () => (x, y) => {
    const row = y >> 2;
    const shifted = x + (row % 2) * 2;
    if (y % 4 === 3) return 0.72;
    if (shifted % 4 === 3) return 0.82;
    return 0.9 + hash(shifted >> 2, row, 6) * 0.16;
  },
  planks: () => (x, y) => {
    const plank = y >> 2;
    if (y % 4 === 3) return 0.7;
    const grain = hash(x, y, 3);
    if (grain < 0.12) return 0.86;
    return 0.92 + hash(plank, 0, 6) * 0.12 + (grain - 0.5) * 0.04;
  },
};

function shade(base: number, factor: number): [number, number, number] {
  return [
    Math.min(255, Math.round(((base >> 16) & 0xff) * factor)),
    Math.min(255, Math.round(((base >> 8) & 0xff) * factor)),
    Math.min(255, Math.round((base & 0xff) * factor)),
  ];
}

const textures = new Map<string, THREE.CanvasTexture>();

function pixelTexture(pattern: PixelPattern, base: number): THREE.CanvasTexture {
  const key = `${pattern}:${base}`;
  const cached = textures.get(key);
  if (cached) return cached;
  const size = PATTERN_SIZES[pattern];
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas is unavailable");
  const image = context.createImageData(size, size);
  const shader = SHADERS[pattern](size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const result = shader(x, y);
      const [red, green, blue] = typeof result === "number" ? shade(base, result) : shade(result.color, 1);
      const offset = (y * size + x) * 4;
      image.data[offset] = red;
      image.data[offset + 1] = green;
      image.data[offset + 2] = blue;
      image.data[offset + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.NearestFilter;
  texture.anisotropy = ANISOTROPY;
  textures.set(key, texture);
  return texture;
}

const materials = new Map<string, THREE.MeshStandardMaterial>();

/**
 * A material whose texture spans `width` by `height` world units across the geometry's 0..1 UV range,
 * which keeps texture pixels the same size whatever the surface.
 */
export function pixelMaterial(pattern: PixelPattern, base: number, width: number, height: number): THREE.MeshStandardMaterial {
  const key = `${pattern}:${base}:${width}:${height}`;
  const cached = materials.get(key);
  if (cached) return cached;
  const size = PATTERN_SIZES[pattern];
  const map = pixelTexture(pattern, base).clone();
  map.repeat.set((width * PIXELS_PER_UNIT) / size, (height * PIXELS_PER_UNIT) / size);
  const material = new THREE.MeshStandardMaterial({ map, roughness: 0.9 });
  materials.set(key, material);
  return material;
}
