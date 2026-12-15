// Solar Tide — floating island generator.
// Standalone module: procedurally builds craggy, faceted, moss-capped floating
// rock islands with handcrafted village / windmill / forest / arch dressing.
// No external assets, no animation callbacks, no shadows, no tonemapping assumed.
//
// Usage:
//   import { createIsland } from './islands.ts';
//   const island = createIsland('port', 1234);
//   island.userData.extents / island.userData.collision describe its footprint.

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------------------
// Public types
// ---------------------------------------------------------------------------

export type IslandKind = 'port' | 'mill' | 'wild' | 'arch';

export interface IslandExtents {
  /** Nominal footprint radius in meters (XZ), from the island center. */
  radius: number;
  /** Topmost usable Y (walkable plateau / arch crown region start). */
  topY: number;
  /** Bottom-most Y (tapered rock tip / leg base). */
  bottomY: number;
  /** Furthest X reached by any solid geometry (useful for arch legs). */
  outerX: number;
  /** Furthest Z reached by any solid geometry. */
  outerZ: number;
}

export interface IslandCollisionInfo {
  /** Recommended broad-phase shape for gameplay collision. */
  shape: 'cylinder' | 'dual-cylinder' | 'capsule-pair';
  /** Human readable placement/collision notes for the integrator. */
  notes: string[];
}

export interface IslandResult {
  group: THREE.Group;
  extents: IslandExtents;
  collision: IslandCollisionInfo;
}

// ---------------------------------------------------------------------------
// RNG & deterministic noise
// ---------------------------------------------------------------------------

type Rng = () => number;

function createRng(seed: number): Rng {
  let a = (seed >>> 0) || 1;
  return function rng(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randRange(rng: Rng, min: number, max: number): number {
  return min + rng() * (max - min);
}

function randInt(rng: Rng, min: number, max: number): number {
  return Math.floor(randRange(rng, min, max + 1 - 1e-6));
}

function pick<T>(rng: Rng, arr: readonly T[]): T {
  const item = arr[Math.floor(rng() * arr.length)];
  return item as T;
}

function chance(rng: Rng, p: number): boolean {
  return rng() < p;
}

function clamp(x: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, x));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function keyframeLerp(u: number, keys: ReadonlyArray<readonly [number, number]>): number {
  if (keys.length === 0) return 0;
  if (u <= keys[0]![0]) return keys[0]![1];
  const last = keys[keys.length - 1]!;
  if (u >= last[0]) return last[1];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i]!;
    const b = keys[i + 1]!;
    if (u >= a[0] && u <= b[0]) {
      const t = (u - a[0]) / (b[0] - a[0] || 1);
      return lerp(a[1], b[1], t);
    }
  }
  return last[1];
}

function hash2(ix: number, iz: number, offset: number): number {
  const s = Math.sin(ix * 127.1 + iz * 311.7 + offset * 74.7) * 43758.5453123;
  return s - Math.floor(s);
}

function valueNoise2D(x: number, z: number, offset: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const u = fx * fx * (3 - 2 * fx);
  const v = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz, offset);
  const b = hash2(ix + 1, iz, offset);
  const c = hash2(ix, iz + 1, offset);
  const d = hash2(ix + 1, iz + 1, offset);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm2D(x: number, z: number, offset: number, octaves = 3): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 1;
  let total = 0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2D(x * freq, z * freq, offset + i * 17.3) * amp;
    total += amp;
    amp *= 0.5;
    freq *= 2.15;
  }
  return total > 0 ? sum / total : 0;
}

/** Pushes any (x, y) pair outward along X until it clears a circle of minDist centered at the origin. y is left untouched. */
function clampClearance(x: number, y: number, minDist: number): number {
  if (y * y >= minDist * minDist) return x;
  const minAbsX = Math.sqrt(Math.max(minDist * minDist - y * y, 0));
  if (Math.abs(x) >= minAbsX) return x;
  return x === 0 ? minAbsX : Math.sign(x) * minAbsX;
}

// ---------------------------------------------------------------------------
// Palette
// ---------------------------------------------------------------------------

const PALETTE = {
  rockTop: 0xb98f66,
  rockMid: 0x8a6a52,
  rockLow: 0x4c3c38,
  rockCoolTop: 0x8d7f93,
  rockCoolMid: 0x6a5c74,
  rockCoolLow: 0x3c3243,
  rockPatch: 0x6f6056,
  mossDark: 0x1f6e5c,
  mossLight: 0x3fae8f,
  mossBright: 0x7fd9b0,
  wood: 0x6b4226,
  woodLight: 0xa9743f,
  plank: 0xc08a4f,
  plankAlt: 0xa87442,
  roofRed: 0xc9453f,
  roofRedDark: 0x8f2f2d,
  roofTeal: 0x2fa3a3,
  roofTealDark: 0x1f7373,
  wallCream: 0xf1e3c6,
  wallSand: 0xe8cf9e,
  wallBlue: 0x8fb3c9,
  brass: 0xcaa24a,
  brassDark: 0x8a6a2e,
  windowWarm: 0xffd27a,
  windowAmber: 0xffb347,
  beacon: 0xfff6d8,
  bannerRed: 0xd64550,
  bannerTeal: 0x36c2c2,
  bannerGold: 0xf2c14e,
  bannerBlue: 0x5b7fb5,
  pineDark: 0x1d5c43,
  pineMid: 0x2f8f63,
  pineLight: 0x4fc187,
  trunk: 0x4a3222,
  thatch: 0xc9a24a,
  thatchDark: 0x9c7a30,
  lighthouseRed: 0xc9453f,
  lighthouseCream: 0xf1e3c6,
} as const;

function lerpColorHex(hexA: number, hexB: number, t: number, out: THREE.Color): THREE.Color {
  out.setHex(hexA).lerp(_scratchColorB.setHex(hexB), clamp(t, 0, 1));
  return out;
}
const _scratchColorB = new THREE.Color();

// ---------------------------------------------------------------------------
// Triangle soup builder (custom rock / tube geometry with manual flat normals)
// ---------------------------------------------------------------------------

interface TriSoup {
  positions: number[];
  colors: number[];
}

function createTriSoup(): TriSoup {
  return { positions: [], colors: [] };
}

function pushTri(
  soup: TriSoup,
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3,
  ca: THREE.Color,
  cb: THREE.Color,
  cc: THREE.Color,
): void {
  soup.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  soup.colors.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
}

/** Quad a-b-c-d, winding auto-corrected so the face normal agrees with outwardRef. */
function pushRingQuad(
  soup: TriSoup,
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3,
  d: THREE.Vector3,
  ca: THREE.Color,
  cb: THREE.Color,
  cc: THREE.Color,
  cd: THREE.Color,
  outwardRef: THREE.Vector3,
): void {
  _e1.subVectors(b, a);
  _e2.subVectors(d, a);
  _nTest.crossVectors(_e1, _e2);
  if (_nTest.dot(outwardRef) < 0) {
    pushTri(soup, a, d, c, ca, cd, cc);
    pushTri(soup, a, c, b, ca, cc, cb);
  } else {
    pushTri(soup, a, b, c, ca, cb, cc);
    pushTri(soup, a, c, d, ca, cc, cd);
  }
}
const _e1 = new THREE.Vector3();
const _e2 = new THREE.Vector3();
const _nTest = new THREE.Vector3();

function soupToGeometry(soup: TriSoup): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const posArr = new Float32Array(soup.positions);
  geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(soup.colors), 3));
  const normals = new Float32Array(posArr.length);
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const n = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  for (let i = 0; i < posArr.length; i += 9) {
    a.set(posArr[i]!, posArr[i + 1]!, posArr[i + 2]!);
    b.set(posArr[i + 3]!, posArr[i + 4]!, posArr[i + 5]!);
    c.set(posArr[i + 6]!, posArr[i + 7]!, posArr[i + 8]!);
    e1.subVectors(b, a);
    e2.subVectors(c, a);
    n.crossVectors(e1, e2);
    if (n.lengthSq() > 1e-12) n.normalize();
    else n.set(0, 1, 0);
    for (let k = 0; k < 3; k++) {
      normals[i + k * 3] = n.x;
      normals[i + k * 3 + 1] = n.y;
      normals[i + k * 3 + 2] = n.z;
    }
  }
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return geo;
}

// ---------------------------------------------------------------------------
// Primitive prep (box/cylinder/cone/icosahedron props -> mergeable pieces)
// ---------------------------------------------------------------------------

function preparePrimitive(source: THREE.BufferGeometry, colorHex: number, matrix?: THREE.Matrix4): THREE.BufferGeometry {
  const geo = source.index ? source.toNonIndexed() : source.clone();
  geo.deleteAttribute('uv');
  if (geo.getAttribute('uv2')) geo.deleteAttribute('uv2');
  if (matrix) geo.applyMatrix4(matrix);
  const count = geo.attributes.position!.count;
  const color = new THREE.Color(colorHex);
  const colorArray = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colorArray[i * 3] = color.r;
    colorArray[i * 3 + 1] = color.g;
    colorArray[i * 3 + 2] = color.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
  return geo;
}

/** Colors a local-space (pre-transform) primitive by local Y: below splitFrac of its height -> lowColor, above -> highColor. */
function preparePrimitiveTwoTone(
  source: THREE.BufferGeometry,
  lowHex: number,
  highHex: number,
  splitFrac: number,
  matrix?: THREE.Matrix4,
): THREE.BufferGeometry {
  const geo = source.index ? source.toNonIndexed() : source.clone();
  geo.deleteAttribute('uv');
  if (geo.getAttribute('uv2')) geo.deleteAttribute('uv2');
  geo.computeBoundingBox();
  const bb = geo.boundingBox!;
  const minY = bb.min.y;
  const range = bb.max.y - minY || 1;
  const pos = geo.attributes.position!;
  const count = pos.count;
  const low = new THREE.Color(lowHex);
  const high = new THREE.Color(highHex);
  const colorArray = new Float32Array(count * 3);
  const blend = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const t = (pos.getY(i) - minY) / range;
    const band = smoothstep(splitFrac - 0.08, splitFrac + 0.08, t);
    blend.copy(low).lerp(high, band);
    colorArray[i * 3] = blend.r;
    colorArray[i * 3 + 1] = blend.g;
    colorArray[i * 3 + 2] = blend.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
  if (matrix) geo.applyMatrix4(matrix);
  return geo;
}

// ---------------------------------------------------------------------------
// Collectors (merge-by-material buckets -> minimal draw calls)
// ---------------------------------------------------------------------------

interface Collectors {
  matte: THREE.BufferGeometry[];
  metal: THREE.BufferGeometry[];
  glow: THREE.BufferGeometry[];
}

interface PieceSet {
  matte?: THREE.BufferGeometry[];
  metal?: THREE.BufferGeometry[];
  glow?: THREE.BufferGeometry[];
}

function placePieces(collectors: Collectors, pieces: PieceSet, matrix: THREE.Matrix4): void {
  for (const g of pieces.matte ?? []) {
    g.applyMatrix4(matrix);
    collectors.matte.push(g);
  }
  for (const g of pieces.metal ?? []) {
    g.applyMatrix4(matrix);
    collectors.metal.push(g);
  }
  for (const g of pieces.glow ?? []) {
    g.applyMatrix4(matrix);
    collectors.glow.push(g);
  }
}

function buildMeshFromCollector(geoms: THREE.BufferGeometry[], material: THREE.Material): THREE.Mesh | null {
  if (geoms.length === 0) return null;
  const merged = geoms.length === 1 ? geoms[0]! : mergeGeometries(geoms, false);
  if (!merged) throw new Error('solar-tide/islands: geometry merge failed (mismatched attributes)');
  return new THREE.Mesh(merged, material);
}

// ---------------------------------------------------------------------------
// Craggy tapered rock spire (vertical) — the core island body / legs
// ---------------------------------------------------------------------------

interface SpireOptions {
  centerX: number;
  centerZ: number;
  topY: number;
  bottomY: number;
  topRadius: number;
  bottomRadius: number;
  segments: number;
  rings: number;
  jag: number;
  bend: number;
  seedOffset: number;
  mossHeightFrac: number;
  mossStrength: number;
  cool: boolean;
  flareRings?: Array<{ atFrac: number; amount: number }>;
  clearanceMinDist?: number;
}

interface SpireResult {
  geometry: THREE.BufferGeometry;
  /** per-segment final radius at the top ring, for seamless plateau stitching */
  topEdgeRadii: number[];
  topRingAngles: number[];
}

function spireRadiusAt(t: number, topRadius: number, bottomRadius: number, power = 0.78): number {
  return lerp(topRadius, bottomRadius, Math.pow(clamp(t, 0, 1), power));
}

function buildTaperedSpire(rng: Rng, opts: SpireOptions): SpireResult {
  const { segments, rings } = opts;
  const soup = createTriSoup();
  const rockTopHex = opts.cool ? PALETTE.rockCoolTop : PALETTE.rockTop;
  const rockMidHex = opts.cool ? PALETTE.rockCoolMid : PALETTE.rockMid;
  const rockLowHex = opts.cool ? PALETTE.rockCoolLow : PALETTE.rockLow;
  const mossPick = chance(rng, 0.5) ? PALETTE.mossDark : PALETTE.mossLight;

  const ringPositions: THREE.Vector3[][] = [];
  const ringColors: THREE.Color[][] = [];
  const angles: number[] = [];
  for (let s = 0; s < segments; s++) angles.push((s / segments) * Math.PI * 2);

  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const y = lerp(opts.topY, opts.bottomY, t);
    let baseRadius = spireRadiusAt(t, opts.topRadius, opts.bottomRadius);
    for (const flare of opts.flareRings ?? []) {
      const d = (t - flare.atFrac) / 0.045;
      baseRadius += flare.amount * Math.exp(-d * d);
    }
    const bend = opts.bend * t;
    const cx = opts.centerX + Math.sin(t * Math.PI * 1.3 + opts.seedOffset) * bend;
    const cz = opts.centerZ + Math.cos(t * Math.PI * 1.1 + opts.seedOffset * 1.7) * bend;

    const row: THREE.Vector3[] = [];
    const colRow: THREE.Color[] = [];
    for (let s = 0; s < segments; s++) {
      const angle = angles[s]!;
      const nx = Math.cos(angle) * 2.1;
      const nz = Math.sin(angle) * 2.1;
      const coarse = fbm2D(nx + opts.seedOffset, nz + t * 2.6, opts.seedOffset, 2);
      const fine = valueNoise2D(nx * 3.7, nz * 3.7 + i * 1.3, opts.seedOffset + 91);
      const mul = 1 + (coarse * 2 - 1) * opts.jag * 0.65 + (fine * 2 - 1) * opts.jag * 0.35;
      const radius = Math.max(baseRadius * mul, 0.35);

      let x = cx + Math.cos(angle) * radius;
      const z = cz + Math.sin(angle) * radius;
      if (opts.clearanceMinDist !== undefined) x = clampClearance(x, y, opts.clearanceMinDist);
      row.push(new THREE.Vector3(x, y, z));

      const rockGrad = new THREE.Color();
      if (t < 0.5) lerpColorHex(rockTopHex, rockMidHex, t * 2, rockGrad);
      else lerpColorHex(rockMidHex, rockLowHex, (t - 0.5) * 2, rockGrad);

      if (t < opts.mossHeightFrac + 0.12) {
        const patch = fbm2D(x * 0.07, z * 0.07, opts.seedOffset + 55);
        const band = smoothstep(opts.mossHeightFrac + 0.12, opts.mossHeightFrac - 0.18, t);
        const mossAmt = clamp(band * (0.35 + 0.65 * patch) * opts.mossStrength, 0, 1);
        rockGrad.lerp(_scratchColorB.setHex(mossPick), mossAmt);
      }
      colRow.push(rockGrad);
    }
    ringPositions.push(row);
    ringColors.push(colRow);
  }

  for (let i = 0; i < rings; i++) {
    for (let s = 0; s < segments; s++) {
      const sn = (s + 1) % segments;
      const a = ringPositions[i]![s]!;
      const b = ringPositions[i]![sn]!;
      const c = ringPositions[i + 1]![sn]!;
      const d = ringPositions[i + 1]![s]!;
      const ca = ringColors[i]![s]!;
      const cb = ringColors[i]![sn]!;
      const cc = ringColors[i + 1]![sn]!;
      const cd = ringColors[i + 1]![s]!;
      const midAngle = angles[s]! + Math.PI / segments;
      _outwardRef.set(Math.cos(midAngle), 0.08, Math.sin(midAngle));
      pushRingQuad(soup, a, b, c, d, ca, cb, cc, cd, _outwardRef);
    }
  }

  // Tapered tip cap at the bottom.
  const tipColor = new THREE.Color(rockLowHex);
  const tip = new THREE.Vector3(opts.centerX, opts.bottomY - 0.6, opts.centerZ);
  const lastRing = ringPositions[rings]!;
  const lastColors = ringColors[rings]!;
  for (let s = 0; s < segments; s++) {
    const sn = (s + 1) % segments;
    const a = lastRing[s]!;
    const b = lastRing[sn]!;
    const midAngle = angles[s]! + Math.PI / segments;
    _outwardRef.set(Math.cos(midAngle) * 0.6, -1, Math.sin(midAngle) * 0.6);
    _e1.subVectors(b, a);
    _e2.subVectors(tip, a);
    _nTest.crossVectors(_e1, _e2);
    if (_nTest.dot(_outwardRef) < 0) pushTri(soup, a, tip, b, lastColors[s]!, tipColor, lastColors[sn]!);
    else pushTri(soup, a, b, tip, lastColors[s]!, lastColors[sn]!, tipColor);
  }

  const topEdgeRadii: number[] = [];
  const top = ringPositions[0]!;
  for (let s = 0; s < segments; s++) {
    const p = top[s]!;
    topEdgeRadii.push(Math.hypot(p.x - opts.centerX, p.z - opts.centerZ));
  }

  return { geometry: soupToGeometry(soup), topEdgeRadii, topRingAngles: angles };
}
const _outwardRef = new THREE.Vector3();

// ---------------------------------------------------------------------------
// Ground plateau (the walkable mossy top, stitched to a spire's top ring)
// ---------------------------------------------------------------------------

interface PlateauOptions {
  centerX: number;
  centerZ: number;
  y: number;
  radialRings: number;
  edgeRadii: number[];
  angles: number[];
  bumpAmp: number;
  seedOffset: number;
  rockPatchChance: number;
  cool: boolean;
}

function buildGroundPlateau(opts: PlateauOptions): THREE.BufferGeometry {
  const soup = createTriSoup();
  const segments = opts.edgeRadii.length;
  const J = opts.radialRings;
  const mossDarkHex = PALETTE.mossDark;
  const mossLightHex = PALETTE.mossLight;
  const rockPatchHex = opts.cool ? PALETTE.rockCoolMid : PALETTE.rockPatch;

  const colorAt = (x: number, z: number, edgeT: number): THREE.Color => {
    const mossT = fbm2D(x * 0.045, z * 0.045, opts.seedOffset + 3);
    const c = new THREE.Color();
    lerpColorHex(mossDarkHex, mossLightHex, mossT, c);
    const patchN = fbm2D(x * 0.09, z * 0.09, opts.seedOffset + 71);
    if (patchN > 1 - opts.rockPatchChance) {
      const amt = clamp((patchN - (1 - opts.rockPatchChance)) / Math.max(opts.rockPatchChance, 1e-3), 0, 1);
      c.lerp(_scratchColorB.setHex(rockPatchHex), amt * 0.85);
    }
    const edgeBlend = smoothstep(0.82, 1, edgeT);
    if (edgeBlend > 0) c.lerp(_scratchColorB.setHex(rockPatchHex), edgeBlend * 0.55);
    return c;
  };

  // j = 0 is a single center point; j = J is the outer edge.
  const rows: THREE.Vector3[][] = [];
  const rowColors: THREE.Color[][] = [];
  for (let j = 0; j <= J; j++) {
    const jt = j / J;
    const row: THREE.Vector3[] = [];
    const colRow: THREE.Color[] = [];
    for (let s = 0; s < segments; s++) {
      const angle = opts.angles[s]!;
      const r = opts.edgeRadii[s]! * jt;
      const x = opts.centerX + Math.cos(angle) * r;
      const z = opts.centerZ + Math.sin(angle) * r;
      const bump = (fbm2D(x * 0.06, z * 0.06, opts.seedOffset) * 2 - 1) * opts.bumpAmp * smoothstep(0, 0.2, jt);
      row.push(new THREE.Vector3(x, opts.y + bump, z));
      colRow.push(colorAt(x, z, jt));
    }
    rows.push(row);
    rowColors.push(colRow);
  }

  const center = new THREE.Vector3(opts.centerX, opts.y, opts.centerZ);
  const centerColor = colorAt(opts.centerX, opts.centerZ, 0);
  const ring1 = rows[1]!;
  const ring1Colors = rowColors[1]!;
  for (let s = 0; s < segments; s++) {
    const sn = (s + 1) % segments;
    _outwardRef.set(0, 1, 0);
    _e1.subVectors(ring1[s]!, center);
    _e2.subVectors(ring1[sn]!, center);
    _nTest.crossVectors(_e1, _e2);
    if (_nTest.dot(_outwardRef) < 0) pushTri(soup, center, ring1[sn]!, ring1[s]!, centerColor, ring1Colors[sn]!, ring1Colors[s]!);
    else pushTri(soup, center, ring1[s]!, ring1[sn]!, centerColor, ring1Colors[s]!, ring1Colors[sn]!);
  }

  for (let j = 1; j < J; j++) {
    for (let s = 0; s < segments; s++) {
      const sn = (s + 1) % segments;
      const a = rows[j]![s]!;
      const b = rows[j]![sn]!;
      const c = rows[j + 1]![sn]!;
      const d = rows[j + 1]![s]!;
      _outwardRef.set(0, 1, 0);
      pushRingQuad(soup, a, b, c, d, rowColors[j]![s]!, rowColors[j]![sn]!, rowColors[j + 1]![sn]!, rowColors[j + 1]![s]!, _outwardRef);
    }
  }

  return soupToGeometry(soup);
}

// ---------------------------------------------------------------------------
// Arch span (overhead tube following a hand-authored path, clearance-safe)
// ---------------------------------------------------------------------------

interface SpanOptions {
  keypoints: THREE.Vector3[];
  samples: number;
  segments: number;
  baseRadius: number;
  radiusKeys: ReadonlyArray<readonly [number, number]>;
  jag: number;
  seedOffset: number;
  clearanceMinDist: number;
}

function buildArchSpan(opts: SpanOptions): THREE.BufferGeometry {
  const soup = createTriSoup();
  const curve = new THREE.CatmullRomCurve3(opts.keypoints, false, 'catmullrom', 0.4);
  const pts = curve.getPoints(opts.samples);
  const N = pts.length;
  const rings: THREE.Vector3[][] = [];
  const colors: THREE.Color[][] = [];

  for (let i = 0; i < N; i++) {
    const u = i / (N - 1);
    const prev = pts[Math.max(i - 1, 0)]!;
    const next = pts[Math.min(i + 1, N - 1)]!;
    const tangent = new THREE.Vector3().subVectors(next, prev);
    if (tangent.lengthSq() < 1e-8) tangent.set(1, 0, 0);
    tangent.normalize();
    const perp = new THREE.Vector3(-tangent.y, tangent.x, 0);
    if (perp.lengthSq() < 1e-8) perp.set(0, 1, 0);
    perp.normalize();
    if (perp.x * pts[i]!.x + perp.y * pts[i]!.y < 0) perp.negate();

    const radiusMul = keyframeLerp(u, opts.radiusKeys);
    const row: THREE.Vector3[] = [];
    const colRow: THREE.Color[] = [];
    for (let s = 0; s < opts.segments; s++) {
      const angle = (s / opts.segments) * Math.PI * 2;
      const jagN = valueNoise2D(Math.cos(angle) * 2.3 + opts.seedOffset, Math.sin(angle) * 2.3 + u * 6, opts.seedOffset + 13);
      const rr = Math.max(opts.baseRadius * radiusMul * (1 + (jagN * 2 - 1) * opts.jag), 0.6);
      const pos = pts[i]!.clone();
      pos.addScaledVector(perp, Math.cos(angle) * rr);
      pos.z += Math.sin(angle) * rr;
      pos.x = clampClearance(pos.x, pos.y, opts.clearanceMinDist);

      const localUp = pos.y - pts[i]!.y;
      const upMask = clamp(localUp / 4.5, 0, 1);
      const patch = fbm2D(pos.x * 0.08, pos.z * 0.08, opts.seedOffset + 41);
      const mossAmt = clamp(upMask * (0.35 + 0.65 * patch), 0, 1);
      const rockGrad = new THREE.Color();
      lerpColorHex(PALETTE.rockCoolTop, PALETTE.rockCoolLow, clamp(u < 0.5 ? u * 0.6 : (1 - u) * 0.6, 0, 1) + 0.25, rockGrad);
      rockGrad.lerp(_scratchColorB.setHex(PALETTE.mossLight), mossAmt * 0.8);

      row.push(pos);
      colRow.push(rockGrad);
    }
    rings.push(row);
    colors.push(colRow);
  }

  for (let i = 0; i < N - 1; i++) {
    for (let s = 0; s < opts.segments; s++) {
      const sn = (s + 1) % opts.segments;
      const a = rings[i]![s]!;
      const b = rings[i]![sn]!;
      const c = rings[i + 1]![sn]!;
      const d = rings[i + 1]![s]!;
      const center = pts[i]!;
      _outwardRef.set(a.x - center.x, a.y - center.y, a.z - center.z);
      if (_outwardRef.lengthSq() < 1e-6) _outwardRef.set(0, 1, 0);
      pushRingQuad(soup, a, b, c, d, colors[i]![s]!, colors[i]![sn]!, colors[i + 1]![sn]!, colors[i + 1]![s]!, _outwardRef);
    }
  }

  return soupToGeometry(soup);
}

// ---------------------------------------------------------------------------
// Pine trees
// ---------------------------------------------------------------------------

function buildPine(rng: Rng, height: number): PieceSet {
  const matte: THREE.BufferGeometry[] = [];
  const trunkHeight = height * 0.3;
  const trunkGeo = new THREE.CylinderGeometry(height * 0.028, height * 0.05, trunkHeight, 6);
  trunkGeo.translate(0, trunkHeight / 2, 0);
  matte.push(preparePrimitive(trunkGeo, PALETTE.trunk));

  const tiers = randInt(rng, 3, 4);
  const foliageTop = trunkHeight + height * 0.78;
  const colors = [PALETTE.pineDark, PALETTE.pineMid, PALETTE.pineLight];
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = lerp(trunkHeight + height * 0.1, foliageTop, t);
    const radius = lerp(height * 0.32, height * 0.1, Math.pow(t, 0.8));
    const coneH = height * (0.34 - t * 0.08);
    const cone = new THREE.ConeGeometry(radius, coneH, 7);
    cone.translate(0, y + coneH / 2, 0);
    const hex = colors[Math.min(i, colors.length - 1)]!;
    matte.push(preparePrimitive(cone, hex));
  }
  void rng;
  return { matte };
}

// ---------------------------------------------------------------------------
// Satellite stones
// ---------------------------------------------------------------------------

function buildSatelliteStone(rng: Rng, radius: number): PieceSet {
  const matte: THREE.BufferGeometry[] = [];
  const stone = new THREE.IcosahedronGeometry(radius, 0);
  stone.scale(1, randRange(rng, 0.7, 1.1), 1);
  matte.push(preparePrimitiveTwoTone(stone, PALETTE.rockMid, PALETTE.mossLight, 0.55));
  if (chance(rng, 0.35)) {
    const tuft = new THREE.ConeGeometry(radius * 0.4, radius * 0.9, 6);
    tuft.translate(0, radius * 0.8, 0);
    matte.push(preparePrimitive(tuft, PALETTE.pineMid));
  }
  return { matte };
}

// ---------------------------------------------------------------------------
// Cottage (reused for port village + mill hamlet)
// ---------------------------------------------------------------------------

interface CottageOptions {
  width: number;
  depth: number;
  wallHeight: number;
  roofHeight: number;
  wallHex: number;
  roofHex: number;
  roofDarkHex: number;
  chimney: boolean;
  windowCount: number;
  windowHex: number;
}

function buildCottage(rng: Rng, opts: CottageOptions): PieceSet {
  const matte: THREE.BufferGeometry[] = [];
  const glow: THREE.BufferGeometry[] = [];

  const walls = new THREE.BoxGeometry(opts.width, opts.wallHeight, opts.depth);
  walls.translate(0, opts.wallHeight / 2, 0);
  matte.push(preparePrimitive(walls, opts.wallHex));

  const eave = Math.max(opts.width, opts.depth) * 0.42;
  const roof = new THREE.ConeGeometry(eave, opts.roofHeight, 4);
  roof.rotateY(Math.PI / 4);
  roof.translate(0, opts.wallHeight + opts.roofHeight / 2, 0);
  matte.push(preparePrimitive(roof, opts.roofHex));

  if (opts.chimney) {
    const chimneyW = Math.min(opts.width, opts.depth) * 0.14;
    const chimney = new THREE.BoxGeometry(chimneyW, opts.roofHeight * 1.3, chimneyW);
    chimney.translate(opts.width * 0.22, opts.wallHeight + opts.roofHeight * 0.55, opts.depth * 0.1);
    matte.push(preparePrimitive(chimney, opts.roofDarkHex));
  }

  const door = new THREE.BoxGeometry(opts.width * 0.22, opts.wallHeight * 0.62, 0.08);
  door.translate(0, opts.wallHeight * 0.31, opts.depth / 2 + 0.03);
  matte.push(preparePrimitive(door, PALETTE.wood));

  for (let i = 0; i < opts.windowCount; i++) {
    const side = pick(rng, [0, 1, 2, 3] as const);
    const win = new THREE.BoxGeometry(0.5, 0.5, 0.06);
    const wy = randRange(rng, opts.wallHeight * 0.4, opts.wallHeight * 0.85);
    if (side === 0) win.translate(randRange(rng, -opts.width * 0.3, opts.width * 0.3), wy, opts.depth / 2 + 0.03);
    else if (side === 1) win.translate(randRange(rng, -opts.width * 0.3, opts.width * 0.3), wy, -opts.depth / 2 - 0.03);
    else if (side === 2) win.translate(opts.width / 2 + 0.03, wy, randRange(rng, -opts.depth * 0.3, opts.depth * 0.3));
    else win.translate(-opts.width / 2 - 0.03, wy, randRange(rng, -opts.depth * 0.3, opts.depth * 0.3));
    glow.push(preparePrimitive(win, opts.windowHex));
  }

  return { matte, glow };
}

// ---------------------------------------------------------------------------
// Lighthouse
// ---------------------------------------------------------------------------

function buildLighthouse(rng: Rng, totalHeight: number): PieceSet {
  const matte: THREE.BufferGeometry[] = [];
  const metal: THREE.BufferGeometry[] = [];
  const glow: THREE.BufferGeometry[] = [];

  const baseH = totalHeight * 0.08;
  const base = new THREE.CylinderGeometry(2.0, 2.4, baseH, 10);
  base.translate(0, baseH / 2, 0);
  matte.push(preparePrimitive(base, PALETTE.rockMid));

  const towerH = totalHeight * 0.74;
  const stripeCount = 6;
  const segH = towerH / stripeCount;
  let y = baseH;
  let rBottom = 1.7;
  for (let i = 0; i < stripeCount; i++) {
    const rTop = lerp(1.7, 0.95, (i + 1) / stripeCount);
    const seg = new THREE.CylinderGeometry(rTop, rBottom, segH, 10);
    seg.translate(0, y + segH / 2, 0);
    const hex = i % 2 === 0 ? PALETTE.lighthouseRed : PALETTE.lighthouseCream;
    matte.push(preparePrimitive(seg, hex));
    y += segH;
    rBottom = rTop;
  }

  const galleryY = y;
  const gallery = new THREE.CylinderGeometry(1.35, 1.35, 0.3, 10);
  gallery.translate(0, galleryY + 0.15, 0);
  matte.push(preparePrimitive(gallery, PALETTE.rockLow));

  const railRing = new THREE.TorusGeometry(1.3, 0.055, 6, 16);
  railRing.rotateX(Math.PI / 2);
  railRing.translate(0, galleryY + 0.95, 0);
  metal.push(preparePrimitive(railRing, PALETTE.brass));
  const balusters = 10;
  for (let i = 0; i < balusters; i++) {
    const a = (i / balusters) * Math.PI * 2;
    const post = new THREE.CylinderGeometry(0.035, 0.035, 0.9, 5);
    post.translate(Math.cos(a) * 1.3, galleryY + 0.45, Math.sin(a) * 1.3);
    metal.push(preparePrimitive(post, PALETTE.brassDark));
  }

  const lanternH = totalHeight * 0.14;
  const lantern = new THREE.CylinderGeometry(0.78, 0.78, lanternH, 8);
  lantern.translate(0, galleryY + 0.3 + lanternH / 2, 0);
  glow.push(preparePrimitive(lantern, PALETTE.windowAmber));

  const roofCap = new THREE.ConeGeometry(0.9, totalHeight * 0.1, 8);
  roofCap.translate(0, galleryY + 0.3 + lanternH + (totalHeight * 0.1) / 2, 0);
  matte.push(preparePrimitive(roofCap, PALETTE.rockLow));

  const beaconY = galleryY + 0.3 + lanternH * 0.55;
  const beacon = new THREE.IcosahedronGeometry(0.36, 1);
  beacon.translate(0, beaconY, 0);
  glow.push(preparePrimitive(beacon, PALETTE.beacon));

  const beamLen = 9;
  const beamA = new THREE.BoxGeometry(0.4, 0.32, beamLen);
  beamA.translate(0, beaconY, beamLen / 2);
  glow.push(preparePrimitive(beamA, PALETTE.beacon));
  const beamB = new THREE.BoxGeometry(0.4, 0.32, beamLen);
  beamB.translate(0, beaconY, -beamLen / 2);
  glow.push(preparePrimitive(beamB, PALETTE.beacon));

  void rng;
  return { matte, metal, glow };
}

// ---------------------------------------------------------------------------
// Dock
// ---------------------------------------------------------------------------

function buildDock(rng: Rng, length: number): PieceSet {
  const matte: THREE.BufferGeometry[] = [];
  const metal: THREE.BufferGeometry[] = [];
  const glow: THREE.BufferGeometry[] = [];

  const deckW = 3.0;
  for (let i = 0; i < 3; i++) {
    const plankW = deckW / 3;
    const plank = new THREE.BoxGeometry(plankW * 0.96, 0.22, length);
    plank.translate(-deckW / 2 + plankW * (i + 0.5), randRange(rng, -0.03, 0.03), length / 2);
    matte.push(preparePrimitive(plank, i % 2 === 0 ? PALETTE.plank : PALETTE.plankAlt));
  }
  const head = new THREE.BoxGeometry(deckW * 1.7, 0.24, 2.0);
  head.translate(0, 0, length + 0.9);
  matte.push(preparePrimitive(head, PALETTE.plank));

  const pylonPositions: Array<[number, number]> = [
    [-deckW / 2, length * 0.2],
    [deckW / 2, length * 0.2],
    [-deckW / 2, length * 0.85],
    [deckW / 2, length * 0.85],
  ];
  for (const [px, pz] of pylonPositions) {
    const pylon = new THREE.CylinderGeometry(0.12, 0.14, 4.4, 6);
    pylon.translate(px, -2.3, pz);
    matte.push(preparePrimitive(pylon, PALETTE.woodLight));
  }

  const postPositions: Array<[number, number]> = [
    [-deckW / 2 - 0.1, length * 0.15],
    [deckW / 2 + 0.1, length * 0.15],
  ];
  for (const [px, pz] of postPositions) {
    const post = new THREE.CylinderGeometry(0.1, 0.12, 1.1, 6);
    post.translate(px, 0.65, pz);
    matte.push(preparePrimitive(post, PALETTE.wood));
    const cleat = new THREE.TorusGeometry(0.08, 0.02, 5, 8);
    cleat.translate(px, 1.05, pz);
    metal.push(preparePrimitive(cleat, PALETTE.brass));
  }

  const bannerColors = [PALETTE.bannerRed, PALETTE.bannerTeal, PALETTE.bannerGold, PALETTE.bannerBlue];
  const flagCount = 5;
  for (let i = 0; i < flagCount; i++) {
    const t = i / (flagCount - 1);
    const flag = new THREE.ConeGeometry(0.26, 0.4, 3);
    flag.rotateZ(Math.PI / 2);
    flag.translate(-deckW / 2 - 0.1 + t * (deckW + 0.2), 0.85 - Math.sin(t * Math.PI) * 0.12, length * 0.15);
    matte.push(preparePrimitive(flag, pick(rng, bannerColors)));
  }

  const lampPole = new THREE.CylinderGeometry(0.06, 0.08, 1.8, 6);
  lampPole.translate(0, 0.9, length + 1.6);
  matte.push(preparePrimitive(lampPole, PALETTE.wood));
  const lamp = new THREE.IcosahedronGeometry(0.22, 1);
  lamp.translate(0, 1.85, length + 1.6);
  glow.push(preparePrimitive(lamp, PALETTE.windowWarm));

  return { matte, metal, glow };
}

// ---------------------------------------------------------------------------
// Windmill
// ---------------------------------------------------------------------------

function buildWindmill(rng: Rng, totalHeight: number): PieceSet {
  const matte: THREE.BufferGeometry[] = [];
  const glow: THREE.BufferGeometry[] = [];

  const towerH = totalHeight * 0.78;
  const segCount = 3;
  const segH = towerH / segCount;
  let y = 0;
  let rBottom = 1.5;
  for (let i = 0; i < segCount; i++) {
    const rTop = lerp(1.5, 0.85, (i + 1) / segCount);
    const seg = new THREE.CylinderGeometry(rTop, rBottom, segH, 10);
    seg.translate(0, y + segH / 2, 0);
    matte.push(preparePrimitive(seg, i % 2 === 0 ? PALETTE.wallSand : PALETTE.wallCream));
    y += segH;
    rBottom = rTop;
  }

  const capH = totalHeight * 0.16;
  const cap = new THREE.ConeGeometry(1.0, capH, 10);
  cap.translate(0, y + capH / 2, 0);
  matte.push(preparePrimitive(cap, PALETTE.roofRedDark));

  const hub = new THREE.IcosahedronGeometry(0.4, 0);
  hub.translate(0, y - 0.1, 1.1);
  matte.push(preparePrimitive(hub, PALETTE.brassDark));

  const bladeLen = totalHeight * 0.42;
  const bladeTilt = Math.PI / 4 + randRange(rng, -0.15, 0.15);
  for (let i = 0; i < 4; i++) {
    const a = bladeTilt + (i / 4) * Math.PI * 2;
    const spar = new THREE.BoxGeometry(0.22, bladeLen, 0.1);
    spar.translate(0, bladeLen / 2, 0);
    spar.rotateZ(a);
    spar.translate(0, y - 0.1, 1.15);
    matte.push(preparePrimitive(spar, PALETTE.wood));
    for (let s = 1; s <= 3; s++) {
      const slat = new THREE.BoxGeometry(0.9, 0.1, 0.08);
      const along = (s / 4) * bladeLen;
      slat.translate(0, along, 0);
      slat.rotateZ(a);
      slat.translate(0, y - 0.1, 1.15);
      matte.push(preparePrimitive(slat, PALETTE.wallSand));
    }
  }

  const windowGeo = new THREE.BoxGeometry(0.55, 0.55, 0.06);
  windowGeo.translate(0, towerH * 0.55, rBottom + 0.02);
  glow.push(preparePrimitive(windowGeo, PALETTE.windowWarm));

  return { matte, glow };
}

// ---------------------------------------------------------------------------
// Terraces (stepped ledges cut into the cliffside, linked by stairs)
// ---------------------------------------------------------------------------

function buildTerraceStep(width: number, depth: number, hex: number): THREE.BufferGeometry {
  const slab = new THREE.BoxGeometry(width, 0.5, depth);
  slab.translate(0, 0.25, 0);
  return preparePrimitive(slab, hex);
}

// ---------------------------------------------------------------------------
// Scatter helpers
// ---------------------------------------------------------------------------

function polarPoint(radius: number, angle: number): { x: number; z: number } {
  return { x: Math.cos(angle) * radius, z: Math.sin(angle) * radius };
}

function placeAt(x: number, y: number, z: number, rotY: number, scale = 1): THREE.Matrix4 {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromAxisAngle(_yAxis, rotY);
  m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(scale, scale, scale));
  return m;
}
const _yAxis = new THREE.Vector3(0, 1, 0);

// ---------------------------------------------------------------------------
// Kind composers
// ---------------------------------------------------------------------------

const BASE_RADIUS = 32;
const TOP_Y = 0;
const BOTTOM_Y = -40;

function buildCoreIsland(
  rng: Rng,
  collectors: Collectors,
  cool: boolean,
  seedOffset: number,
): { topEdgeRadii: number[]; angles: number[] } {
  const segments = 14;
  const rings = 8;
  const spire = buildTaperedSpire(rng, {
    centerX: 0,
    centerZ: 0,
    topY: TOP_Y,
    bottomY: BOTTOM_Y,
    topRadius: BASE_RADIUS,
    bottomRadius: 1.2,
    segments,
    rings,
    jag: 0.3,
    bend: 2.4,
    seedOffset,
    mossHeightFrac: 0.22,
    mossStrength: 1,
    cool,
    flareRings: [
      { atFrac: 0.32, amount: 2.6 },
      { atFrac: 0.62, amount: 1.8 },
    ],
  });
  collectors.matte.push(spire.geometry);

  const plateau = buildGroundPlateau({
    centerX: 0,
    centerZ: 0,
    y: TOP_Y,
    radialRings: 5,
    edgeRadii: spire.topEdgeRadii,
    angles: spire.topRingAngles,
    bumpAmp: 0.5,
    seedOffset,
    rockPatchChance: cool ? 0.3 : 0.14,
    cool,
  });
  collectors.matte.push(plateau);

  return { topEdgeRadii: spire.topEdgeRadii, angles: spire.topRingAngles };
}

function scatterSatellites(rng: Rng, collectors: Collectors, count: number): void {
  for (let i = 0; i < count; i++) {
    const angle = randRange(rng, 0, Math.PI * 2);
    const dist = randRange(rng, BASE_RADIUS * 0.55, BASE_RADIUS * 1.25);
    const y = randRange(rng, -34, -2);
    const { x, z } = polarPoint(dist, angle);
    const size = randRange(rng, 0.9, 2.4);
    const stone = buildSatelliteStone(rng, size);
    placePieces(collectors, stone, placeAt(x, y, z, randRange(rng, 0, Math.PI * 2)));
  }
}

function scatterPines(rng: Rng, collectors: Collectors, count: number, radiusFrac = 0.86): void {
  for (let i = 0; i < count; i++) {
    const angle = randRange(rng, 0, Math.PI * 2);
    const dist = Math.sqrt(rng()) * BASE_RADIUS * radiusFrac;
    const { x, z } = polarPoint(dist, angle);
    const bump = (fbm2D(x * 0.06, z * 0.06, 0) * 2 - 1) * 0.5;
    const height = randRange(rng, 3.2, 6.5);
    const pine = buildPine(rng, height);
    placePieces(collectors, pine, placeAt(x, bump, z, randRange(rng, 0, Math.PI * 2), randRange(rng, 0.85, 1.25)));
  }
}

function populatePort(rng: Rng, collectors: Collectors): IslandExtents {
  buildCoreIsland(rng, collectors, false, 11);

  const buildingCount = randInt(rng, 9, 12);
  const usedAngles: number[] = [];
  for (let i = 0; i < buildingCount; i++) {
    let angle = randRange(rng, 0, Math.PI * 2);
    let guard = 0;
    while (usedAngles.some((a) => Math.abs(a - angle) < 0.34) && guard++ < 8) angle = randRange(rng, 0, Math.PI * 2);
    usedAngles.push(angle);
    const dist = randRange(rng, BASE_RADIUS * 0.3, BASE_RADIUS * 0.72);
    const { x, z } = polarPoint(dist, angle);
    const roofWarm = chance(rng, 0.55);
    const cottage = buildCottage(rng, {
      width: randRange(rng, 3.4, 5.6),
      depth: randRange(rng, 3.2, 4.8),
      wallHeight: randRange(rng, 2.6, 3.6),
      roofHeight: randRange(rng, 2.0, 3.2),
      wallHex: pick(rng, [PALETTE.wallCream, PALETTE.wallSand, PALETTE.wallBlue]),
      roofHex: roofWarm ? pick(rng, [PALETTE.roofRed, PALETTE.roofRedDark]) : pick(rng, [PALETTE.roofTeal, PALETTE.roofTealDark]),
      roofDarkHex: PALETTE.rockLow,
      chimney: chance(rng, 0.6),
      windowCount: randInt(rng, 2, 4),
      windowHex: chance(rng, 0.5) ? PALETTE.windowWarm : PALETTE.windowAmber,
    });
    const facing = Math.atan2(-z, -x) + Math.PI / 2 + randRange(rng, -0.4, 0.4);
    placePieces(collectors, cottage, placeAt(x, 0, z, facing));
  }

  // Lighthouse: a tall landmark biased toward +Z so it reads well from the "hero" viewing side.
  const lhAngle = Math.PI / 2 + randRange(rng, -0.35, 0.35);
  const lhDist = BASE_RADIUS * 0.58;
  const lhPos = polarPoint(lhDist, lhAngle);
  const lighthouse = buildLighthouse(rng, randRange(rng, 17, 21));
  placePieces(collectors, lighthouse, placeAt(lhPos.x, 0, lhPos.z, randRange(rng, 0, Math.PI * 2)));

  // Dock, reaching out toward the island's edge away from the lighthouse.
  const dockAngle = lhAngle + Math.PI + randRange(rng, -0.5, 0.5);
  const dockEdge = polarPoint(BASE_RADIUS * 0.92, dockAngle);
  const dock = buildDock(rng, randRange(rng, 7, 10));
  placePieces(collectors, dock, placeAt(dockEdge.x, 0, dockEdge.z, dockAngle - Math.PI / 2));

  // Connected terraces stepping down the cliff on a third side.
  const terraceAngle = dockAngle + Math.PI / 2 + randRange(rng, -0.3, 0.3);
  const terraceLevels = [-3.2, -6.6];
  let prevX = 0;
  let prevZ = 0;
  let prevY = TOP_Y;
  for (let i = 0; i < terraceLevels.length; i++) {
    const y = terraceLevels[i]!;
    const r = spireRadiusAt((TOP_Y - y) / (TOP_Y - BOTTOM_Y), BASE_RADIUS, 1.2) + 2.5;
    const pos = polarPoint(r, terraceAngle);
    const slab = buildTerraceStep(7, 5, PALETTE.rockMid);
    placePieces(collectors, { matte: [slab] }, placeAt(pos.x, y, pos.z, terraceAngle));
    if (chance(rng, 0.7)) {
      const shed = buildCottage(rng, {
        width: 2.6,
        depth: 2.4,
        wallHeight: 2.0,
        roofHeight: 1.4,
        wallHex: PALETTE.wallSand,
        roofHex: pick(rng, [PALETTE.roofRed, PALETTE.roofTeal]),
        roofDarkHex: PALETTE.rockLow,
        chimney: false,
        windowCount: 1,
        windowHex: PALETTE.windowWarm,
      });
      placePieces(collectors, shed, placeAt(pos.x, y, pos.z, terraceAngle + Math.PI));
    }
    const stairSteps = 5;
    for (let s = 0; s < stairSteps; s++) {
      const st = s / (stairSteps - 1);
      const stepPos = {
        x: lerp(prevX, pos.x, st),
        z: lerp(prevZ, pos.z, st),
      };
      const stepY = lerp(prevY, y, st);
      const step = buildTerraceStep(1.6, 1.3, PALETTE.rockPatch);
      placePieces(collectors, { matte: [step] }, placeAt(stepPos.x, stepY, stepPos.z, terraceAngle));
    }
    prevX = pos.x;
    prevZ = pos.z;
    prevY = y;
  }

  scatterPines(rng, collectors, randInt(rng, 7, 10));
  scatterSatellites(rng, collectors, randInt(rng, 4, 6));

  return { radius: BASE_RADIUS, topY: TOP_Y, bottomY: BOTTOM_Y, outerX: BASE_RADIUS * 1.25, outerZ: BASE_RADIUS * 1.25 };
}

function populateMill(rng: Rng, collectors: Collectors): IslandExtents {
  buildCoreIsland(rng, collectors, false, 23);

  const millCount = chance(rng, 0.3) ? 2 : 1;
  const millAngles: number[] = [];
  for (let i = 0; i < millCount; i++) {
    const angle = i === 0 ? randRange(rng, 0, Math.PI * 2) : millAngles[0]! + Math.PI + randRange(rng, -0.6, 0.6);
    millAngles.push(angle);
    const dist = randRange(rng, BASE_RADIUS * 0.3, BASE_RADIUS * 0.55);
    const { x, z } = polarPoint(dist, angle);
    const mill = buildWindmill(rng, randRange(rng, 10, 13));
    placePieces(collectors, mill, placeAt(x, 0, z, randRange(rng, 0, Math.PI * 2)));
  }

  const cottageCount = randInt(rng, 4, 6);
  for (let i = 0; i < cottageCount; i++) {
    const angle = randRange(rng, 0, Math.PI * 2);
    const dist = randRange(rng, BASE_RADIUS * 0.25, BASE_RADIUS * 0.7);
    const { x, z } = polarPoint(dist, angle);
    const cottage = buildCottage(rng, {
      width: randRange(rng, 3.0, 4.6),
      depth: randRange(rng, 2.8, 4.0),
      wallHeight: randRange(rng, 2.2, 3.0),
      roofHeight: randRange(rng, 1.6, 2.4),
      wallHex: pick(rng, [PALETTE.wallCream, PALETTE.wallSand]),
      roofHex: pick(rng, [PALETTE.thatch, PALETTE.thatchDark]),
      roofDarkHex: PALETTE.rockLow,
      chimney: chance(rng, 0.7),
      windowCount: randInt(rng, 1, 3),
      windowHex: PALETTE.windowWarm,
    });
    placePieces(collectors, cottage, placeAt(x, 0, z, randRange(rng, 0, Math.PI * 2)));
  }

  // Fences and hay bales for pastoral flavor.
  const fenceCount = randInt(rng, 2, 3);
  for (let i = 0; i < fenceCount; i++) {
    const angle = randRange(rng, 0, Math.PI * 2);
    const dist = randRange(rng, BASE_RADIUS * 0.35, BASE_RADIUS * 0.75);
    const { x, z } = polarPoint(dist, angle);
    const runLen = randRange(rng, 3, 6);
    const postCount = Math.max(2, Math.round(runLen / 1.2));
    for (let p = 0; p < postCount; p++) {
      const post = new THREE.CylinderGeometry(0.08, 0.08, 0.9, 5);
      post.translate((p / (postCount - 1) - 0.5) * runLen, 0.45, 0);
      const rail = new THREE.BoxGeometry(runLen / (postCount - 1) + 0.1, 0.08, 0.06);
      rail.translate((p / (postCount - 1) - 0.5) * runLen + runLen / (postCount - 1) / 2, 0.65, 0);
      const m = placeAt(x, 0, z, angle);
      const postGeo = preparePrimitive(post, PALETTE.wood);
      postGeo.applyMatrix4(m);
      collectors.matte.push(postGeo);
      if (p < postCount - 1) {
        const railGeo = preparePrimitive(rail, PALETTE.woodLight);
        railGeo.applyMatrix4(m);
        collectors.matte.push(railGeo);
      }
    }
  }
  for (let i = 0; i < randInt(rng, 3, 5); i++) {
    const angle = randRange(rng, 0, Math.PI * 2);
    const dist = randRange(rng, BASE_RADIUS * 0.3, BASE_RADIUS * 0.7);
    const { x, z } = polarPoint(dist, angle);
    const bale = new THREE.CylinderGeometry(0.5, 0.5, 0.8, 8);
    bale.rotateZ(Math.PI / 2);
    bale.translate(0, 0.5, 0);
    const baleGeo = preparePrimitive(bale, PALETTE.thatch);
    baleGeo.applyMatrix4(placeAt(x, 0, z, randRange(rng, 0, Math.PI * 2)));
    collectors.matte.push(baleGeo);
  }

  scatterPines(rng, collectors, randInt(rng, 8, 11));
  scatterSatellites(rng, collectors, randInt(rng, 3, 5));

  return { radius: BASE_RADIUS, topY: TOP_Y, bottomY: BOTTOM_Y, outerX: BASE_RADIUS * 1.2, outerZ: BASE_RADIUS * 1.2 };
}

function populateWild(rng: Rng, collectors: Collectors): IslandExtents {
  buildCoreIsland(rng, collectors, false, 37);

  scatterPines(rng, collectors, randInt(rng, 22, 30), 0.92);

  const outcropCount = randInt(rng, 5, 8);
  for (let i = 0; i < outcropCount; i++) {
    const angle = randRange(rng, 0, Math.PI * 2);
    const dist = randRange(rng, BASE_RADIUS * 0.2, BASE_RADIUS * 0.88);
    const topRadius = randRange(rng, 2.5, 5.5);
    const height = randRange(rng, 5, 13);
    const outcrop = buildTaperedSpire(rng, {
      centerX: 0,
      centerZ: 0,
      topY: height,
      bottomY: 0,
      topRadius,
      bottomRadius: topRadius * 0.2,
      segments: 8,
      rings: 4,
      jag: 0.4,
      bend: 0.6,
      seedOffset: 37 + i * 3.1,
      mossHeightFrac: 0.4,
      mossStrength: 0.8,
      cool: false,
    });
    const { x, z } = polarPoint(dist, angle);
    outcrop.geometry.applyMatrix4(placeAt(x, 0, z, 0));
    collectors.matte.push(outcrop.geometry);
    if (chance(rng, 0.5)) {
      const pine = buildPine(rng, randRange(rng, 2.4, 3.6));
      placePieces(collectors, pine, placeAt(x, height, z, randRange(rng, 0, Math.PI * 2)));
    }
  }

  scatterSatellites(rng, collectors, randInt(rng, 5, 8));

  return { radius: BASE_RADIUS, topY: TOP_Y, bottomY: BOTTOM_Y, outerX: BASE_RADIUS * 1.2, outerZ: BASE_RADIUS * 1.2 };
}

function populateArch(rng: Rng, collectors: Collectors): IslandExtents {
  const clearanceMinDist = 16;
  const legX = 30;
  const legTopY = 10;
  const legTopRadius = 14; // legX + legTopRadius = 44, matching the outer-x spec

  for (const side of [-1, 1] as const) {
    const leg = buildTaperedSpire(rng, {
      centerX: side * legX,
      centerZ: 0,
      topY: legTopY,
      bottomY: BOTTOM_Y,
      topRadius: legTopRadius,
      bottomRadius: 1.0,
      segments: 14,
      rings: 8,
      jag: 0.3,
      bend: 0,
      seedOffset: 61 + side,
      mossHeightFrac: 0.2,
      mossStrength: 0.8,
      cool: true,
      flareRings: [{ atFrac: 0.55, amount: 1.6 }],
      clearanceMinDist,
    });
    collectors.matte.push(leg.geometry);

    const shoulder = buildGroundPlateau({
      centerX: side * legX,
      centerZ: 0,
      y: legTopY,
      radialRings: 4,
      edgeRadii: leg.topEdgeRadii,
      angles: leg.topRingAngles,
      bumpAmp: 0.4,
      seedOffset: 61 + side,
      rockPatchChance: 0.35,
      cool: true,
    });
    collectors.matte.push(shoulder);

    if (chance(rng, 0.8)) {
      const pine = buildPine(rng, randRange(rng, 2.6, 3.8));
      placePieces(collectors, pine, placeAt(side * legX + randRange(rng, -4, 4) * -side, legTopY, randRange(rng, -3, 3), randRange(rng, 0, Math.PI * 2)));
    }
    const stone = buildSatelliteStone(rng, randRange(rng, 1.2, 2.2));
    placePieces(collectors, stone, placeAt(side * legX + side * 10, legTopY - randRange(rng, 2, 6), randRange(rng, -4, 4), randRange(rng, 0, Math.PI * 2)));
  }

  const half: Array<[number, number]> = [
    [-legX, legTopY],
    [-legX * 0.82, legTopY + 7],
    [-legX * 0.55, legTopY + 13],
    [-legX * 0.24, legTopY + 17.5],
    [0, legTopY + 19],
  ];
  const keypoints: THREE.Vector3[] = [
    ...half.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    ...half
      .slice(0, -1)
      .reverse()
      .map(([x, y]) => new THREE.Vector3(-x, y, 0)),
  ];

  const span = buildArchSpan({
    keypoints,
    samples: 48,
    segments: 12,
    baseRadius: 12,
    radiusKeys: [
      [0, 1.0],
      [0.5, 1.15],
      [1, 1.0],
    ],
    jag: 0.22,
    seedOffset: 61,
    clearanceMinDist,
  });
  collectors.matte.push(span);

  scatterSatellitesArch(rng, collectors);

  return {
    radius: legX + legTopRadius,
    topY: TOP_Y,
    bottomY: BOTTOM_Y,
    outerX: legX + legTopRadius,
    outerZ: 12 * 1.15,
  };
}

function scatterSatellitesArch(rng: Rng, collectors: Collectors): void {
  for (let i = 0; i < randInt(rng, 4, 6); i++) {
    const side = chance(rng, 0.5) ? -1 : 1;
    const x = side * randRange(rng, 20, 50);
    const y = randRange(rng, -30, 20);
    const z = randRange(rng, -8, 8);
    if (Math.hypot(x, y) < 16 + 3) continue;
    const stone = buildSatelliteStone(rng, randRange(rng, 0.8, 2.0));
    placePieces(collectors, stone, placeAt(x, y, z, randRange(rng, 0, Math.PI * 2)));
  }
}

// ---------------------------------------------------------------------------
// Collision recommendations
// ---------------------------------------------------------------------------

function collisionRecommendation(kind: IslandKind, extents: IslandExtents): IslandCollisionInfo {
  if (kind === 'arch') {
    return {
      shape: 'capsule-pair',
      notes: [
        'Model as two vertical capsules/cylinders centered at (±30, y, 0), radius ~15m, spanning y=-40..+10 for the legs.',
        'Model the overhead span as a torus-segment or a few capsules along the hand-authored arch path (apex near x=0, y≈+33), radius ~12-14m.',
        'Gameplay flight corridor: keep a clear cylinder of radius 16m centered on the X axis (through x=0,y=0) for the full Z depth (~±14m) so the opening is always traversable.',
        'Satellite stones are decorative only; skip them in broad-phase collision or treat each with its own small sphere if desired.',
      ],
    };
  }
  return {
    shape: 'cylinder',
    notes: [
      `Model as a single vertical cylinder of radius ~${extents.radius}m centered at the island origin, spanning y=${extents.bottomY}..${extents.topY}.`,
      'The taper means true collision volume narrows with depth; a uniform cylinder at the top radius is a safe conservative bound for flight/landing checks.',
      'Satellite stones extend slightly past the core radius (up to ~1.3x) but are decorative clutter; exclude from main collider or add small individual sphere colliders.',
      'Docks/terraces (port) project outward at specific angles near y=0; if precise edge-walking matters, add a thin box collider per dock/terrace rather than inflating the main cylinder.',
    ],
  };
}

// ---------------------------------------------------------------------------
// Main export
// ---------------------------------------------------------------------------

export function createIsland(kind: IslandKind, seed: number): THREE.Group {
  const rng = createRng(seed);
  const group = new THREE.Group();
  group.name = `island-${kind}-${seed}`;
  const collectors: Collectors = { matte: [], metal: [], glow: [] };

  let extents: IslandExtents;
  switch (kind) {
    case 'port':
      extents = populatePort(rng, collectors);
      break;
    case 'mill':
      extents = populateMill(rng, collectors);
      break;
    case 'wild':
      extents = populateWild(rng, collectors);
      break;
    case 'arch':
      extents = populateArch(rng, collectors);
      break;
  }

  const matteMesh = buildMeshFromCollector(
    collectors.matte,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.04, flatShading: true }),
  );
  if (matteMesh) {
    matteMesh.name = 'matte';
    group.add(matteMesh);
  }
  const metalMesh = buildMeshFromCollector(
    collectors.metal,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.82, flatShading: true }),
  );
  if (metalMesh) {
    metalMesh.name = 'metal';
    group.add(metalMesh);
  }
  const glowMesh = buildMeshFromCollector(collectors.glow, new THREE.MeshBasicMaterial({ vertexColors: true }));
  if (glowMesh) {
    glowMesh.name = 'glow';
    group.add(glowMesh);
  }

  group.userData['islandKind'] = kind;
  group.userData['seed'] = seed;
  group.userData['extents'] = extents;
  group.userData['collision'] = collisionRecommendation(kind, extents);

  return group;
}
