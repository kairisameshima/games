// Shared helpers for procedural landmark art: seeded randomness, primitive
// builders, vertex-color painting, and low-draw-call merging. No game-logic
// dependencies; pure Three.js geometry/material utilities.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------------------
// Deterministic RNG
// ---------------------------------------------------------------------------

export type Rng = () => number;

/** mulberry32: tiny, fast, decent-quality seeded PRNG. */
export function makeRng(seed: number): Rng {
  let a = (seed >>> 0) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function range(rng: Rng, min: number, max: number): number {
  return min + rng() * (max - min);
}

export function irange(rng: Rng, min: number, max: number): number {
  return Math.floor(range(rng, min, max + 1));
}

export function pick<T>(rng: Rng, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length) % items.length];
}

export function chance(rng: Rng, p: number): boolean {
  return rng() < p;
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

// ---------------------------------------------------------------------------
// Transform helpers
// ---------------------------------------------------------------------------

export interface Placement {
  pos?: readonly [number, number, number];
  rot?: readonly [number, number, number];
  scl?: readonly [number, number, number] | number;
}

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();

/** Builds a transform matrix from a terse placement descriptor. */
export function xf(p: Placement): THREE.Matrix4 {
  const [px, py, pz] = p.pos ?? [0, 0, 0];
  const [rx, ry, rz] = p.rot ?? [0, 0, 0];
  const scl = p.scl ?? 1;
  const [sx, sy, sz] = typeof scl === 'number' ? [scl, scl, scl] : scl;
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  _v.set(px, py, pz);
  _s.set(sx, sy, sz);
  return _m.compose(_v, _q, _s).clone();
}

export function place(geo: THREE.BufferGeometry, p: Placement): THREE.BufferGeometry {
  geo.applyMatrix4(xf(p));
  return geo;
}

// ---------------------------------------------------------------------------
// Vertex-color painting (faceted / painterly)
// ---------------------------------------------------------------------------

const _hsl = { h: 0, s: 0, l: 0 };
const _col = new THREE.Color();

export interface PaintOptions {
  hueJitter?: number;
  satJitter?: number;
  ligJitter?: number;
  /** Chance per-face to darken sharply, faking grime / weathering streaks. */
  grime?: number;
  /** Lerp vertex colors toward a second color by normalized local height. */
  gradient?: { color: THREE.ColorRepresentation; from: number; to: number; axis?: 'x' | 'y' | 'z' };
}

/** Converts to non-indexed (if needed) and bakes a solid, lightly-jittered
 * color per triangle face so flat shading reads as hand-painted low-poly. */
export function paintFlat(geo: THREE.BufferGeometry, rng: Rng, base: THREE.ColorRepresentation, opts: PaintOptions = {}): THREE.BufferGeometry {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.deleteAttribute('uv');
  g.deleteAttribute('uv1');
  g.deleteAttribute('uv2');
  const pos = g.attributes.position as THREE.BufferAttribute;
  const count = pos.count;
  const colors = new Float32Array(count * 3);
  const baseColor = _col.set(base).clone();
  baseColor.getHSL(_hsl);
  const hueJ = opts.hueJitter ?? 0.012;
  const satJ = opts.satJitter ?? 0.08;
  const ligJ = opts.ligJitter ?? 0.07;
  const grime = opts.grime ?? 0;
  const grad = opts.gradient;
  const gradColor = grad ? new THREE.Color(grad.color) : null;
  const axisIdx = grad?.axis === 'x' ? 0 : grad?.axis === 'z' ? 2 : 1;
  const face = new THREE.Color();
  for (let f = 0; f < count; f += 3) {
    const h = _hsl.h + (rng() - 0.5) * hueJ;
    const s = clamp01(_hsl.s + (rng() - 0.5) * satJ);
    let l = clamp01(_hsl.l + (rng() - 0.5) * ligJ);
    if (grime > 0 && rng() < grime) l *= 0.55 + rng() * 0.2;
    face.setHSL(((h % 1) + 1) % 1, s, l);
    if (grad && gradColor) {
      let sum = 0;
      for (let v = 0; v < 3; v++) sum += pos.getComponent(f + v, axisIdx);
      const avg = sum / 3;
      const t = clamp01((avg - grad.from) / (grad.to - grad.from || 1));
      face.lerp(gradColor, t);
    }
    for (let v = 0; v < 3; v++) {
      const i = f + v;
      colors[i * 3] = face.r;
      colors[i * 3 + 1] = face.g;
      colors[i * 3 + 2] = face.b;
    }
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

/** Uniform solid-color paint (smooth shading friendly: glass, crystal). */
export function paintSolid(geo: THREE.BufferGeometry, color: THREE.ColorRepresentation): THREE.BufferGeometry {
  geo.deleteAttribute('uv');
  geo.deleteAttribute('uv1');
  geo.deleteAttribute('uv2');
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const c = new THREE.Color(color);
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  if (!geo.attributes.normal) geo.computeVertexNormals();
  return geo;
}

/** Cheap fake directional shading baked into existing vertex colors, so
 * faceted forms read with depth even under flat ambient-only fill light. */
export function bakeShade(geo: THREE.BufferGeometry, lightDir: THREE.Vector3, strength = 0.22): THREE.BufferGeometry {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const colAttr = geo.attributes.color as THREE.BufferAttribute;
  const dir = lightDir.clone().normalize();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const cc = new THREE.Vector3();
  const nrm = new THREE.Vector3();
  const c = new THREE.Color();
  for (let f = 0; f < pos.count; f += 3) {
    a.fromBufferAttribute(pos, f);
    b.fromBufferAttribute(pos, f + 1);
    cc.fromBufferAttribute(pos, f + 2);
    nrm.subVectors(b, a).cross(cc.clone().sub(a)).normalize();
    const d = clamp01(nrm.dot(dir) * 0.5 + 0.5);
    const k = 1 + (d - 0.5) * 2 * strength;
    for (let v = 0; v < 3; v++) {
      const i = f + v;
      c.setRGB(colAttr.getX(i), colAttr.getY(i), colAttr.getZ(i));
      c.multiplyScalar(k);
      colAttr.setXYZ(i, c.r, c.g, c.b);
    }
  }
  colAttr.needsUpdate = true;
  return geo;
}

// ---------------------------------------------------------------------------
// Primitive builders (all return non-indexed geometry with color baked)
// ---------------------------------------------------------------------------

export function boxGeo(w: number, h: number, d: number, segW = 1, segH = 1, segD = 1): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d, segW, segH, segD);
}

export function cylGeo(rTop: number, rBot: number, h: number, radial = 8, heightSeg = 1, open = false, thetaStart = 0, thetaLength = Math.PI * 2): THREE.BufferGeometry {
  return new THREE.CylinderGeometry(rTop, rBot, h, radial, heightSeg, open, thetaStart, thetaLength);
}

export function coneGeo(r: number, h: number, radial = 8, open = false): THREE.BufferGeometry {
  return new THREE.ConeGeometry(r, h, radial, 1, open);
}

export function ringGeo(radius: number, tube: number, radial = 10, tubular = 48, arc = Math.PI * 2): THREE.BufferGeometry {
  return new THREE.TorusGeometry(radius, tube, radial, tubular, arc);
}

export function latheGeo(points: THREE.Vector2[], segments = 16, phiStart = 0, phiLength = Math.PI * 2): THREE.BufferGeometry {
  return new THREE.LatheGeometry(points, segments, phiStart, phiLength);
}

export function rockGeo(rng: Rng, radius: number, detail = 1, jitter = 0.35): THREE.BufferGeometry {
  const geo = new THREE.IcosahedronGeometry(radius, detail);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const k = 1 + (rng() - 0.5) * jitter;
    v.multiplyScalar(k);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

/** A sagging cable/rope/vine between two points via quadratic droop. */
export function cableGeo(from: THREE.Vector3, to: THREE.Vector3, sag: number, radius: number, radialSeg = 5, tubularSeg = 10): THREE.BufferGeometry {
  const mid = from.clone().lerp(to, 0.5);
  mid.y -= sag;
  const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
  return new THREE.TubeGeometry(curve, tubularSeg, radius, radialSeg, false);
}

export function tubePathGeo(points: THREE.Vector3[], radius: number, radialSeg = 6, tubularSeg = 24, closed = false): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points, closed);
  return new THREE.TubeGeometry(curve, tubularSeg, radius, radialSeg, closed);
}

/** Extrudes a flat 2D profile along +Z depth; handy for fins, ribs, blades. */
export function extrudeGeo(shape: THREE.Shape, depth: number, bevel = 0): THREE.BufferGeometry {
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 6 });
}

/** A straight structural beam/strut/pylon running between two absolute
 * points; used for columns, braces, buttresses, tower legs, gear struts. */
export function beamBetween(a: THREE.Vector3, b: THREE.Vector3, radiusTop: number, radiusBottom = radiusTop, radial = 8): THREE.BufferGeometry {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length() || 1e-4;
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, len, radial);
  geo.translate(0, len / 2, 0);
  const quat = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize());
  geo.applyQuaternion(quat);
  geo.translate(a.x, a.y, a.z);
  return geo;
}

/** Rotates+translates a geometry already built rising from local y=0 (e.g.
 * flutedColumnGeo) so it runs from absolute point `from` to `to`. */
export function alignShaft(geo: THREE.BufferGeometry, from: THREE.Vector3, to: THREE.Vector3): THREE.BufferGeometry {
  const dir = new THREE.Vector3().subVectors(to, from);
  const quat = new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize());
  geo.applyQuaternion(quat);
  geo.translate(from.x, from.y, from.z);
  return geo;
}

/** A surface-of-revolution profile modulated by a per-angle sinusoid, i.e. a
 * fluted/ribbed column or tower: ancient-architecture and industrial detail
 * without extra draw calls. `profile` is `[radius, height]` samples bottom
 * to top. */
export function flutedColumnGeo(profile: ReadonlyArray<readonly [number, number]>, radialSegments = 20, flutes = 12, fluteDepth = 0.06): THREE.BufferGeometry {
  const rings = profile.length;
  const cols = radialSegments + 1;
  const positions: number[] = [];
  for (let ring = 0; ring < rings; ring++) {
    const [baseR, y] = profile[ring]!;
    for (let seg = 0; seg <= radialSegments; seg++) {
      const angle = (seg / radialSegments) * Math.PI * 2;
      const r = flutes > 0 ? baseR + Math.cos(angle * flutes) * fluteDepth : baseR;
      positions.push(Math.cos(angle) * r, y, Math.sin(angle) * r);
    }
  }
  const indices: number[] = [];
  for (let ring = 0; ring < rings - 1; ring++) {
    for (let seg = 0; seg < radialSegments; seg++) {
      const a = ring * cols + seg;
      const b = a + cols;
      const c = a + 1;
      const d = b + 1;
      indices.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// ---------------------------------------------------------------------------
// Part bucket + merge into a handful of draw calls
// ---------------------------------------------------------------------------

export type MatKey = 'hull' | 'fabric' | 'glow' | 'glass';

export type Buckets = Record<MatKey, THREE.BufferGeometry[]>;

export function newBuckets(): Buckets {
  return { hull: [], fabric: [], glow: [], glass: [] };
}

export function add(buckets: Buckets, key: MatKey, ...geos: THREE.BufferGeometry[]): void {
  for (const g of geos) buckets[key].push(g);
}

export interface Materials {
  hull: THREE.MeshStandardMaterial;
  fabric: THREE.MeshStandardMaterial;
  glow: THREE.MeshStandardMaterial;
  glass: THREE.MeshStandardMaterial;
}

export function makeMaterials(): Materials {
  return {
    hull: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.88, metalness: 0.18 }),
    fabric: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1, metalness: 0, side: THREE.DoubleSide }),
    glow: new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.4, metalness: 0, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.6, toneMapped: false }),
    glass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.15, metalness: 0.05, emissive: new THREE.Color(0xffffff), emissiveIntensity: 0.15, transparent: true, opacity: 0.85, toneMapped: false }),
  };
}

/** Merges each non-empty bucket into one Mesh and adds it to the group.
 * Keeps draw calls to at most one per material actually used. */
export function assemble(group: THREE.Group, buckets: Buckets, materials: Materials): Partial<Record<MatKey, THREE.Mesh>> {
  const out: Partial<Record<MatKey, THREE.Mesh>> = {};
  (Object.keys(buckets) as MatKey[]).forEach((key) => {
    const list = buckets[key];
    if (list.length === 0) return;
    const merged = mergeGeometries(list, false);
    if (!merged) return;
    const mesh = new THREE.Mesh(merged, materials[key]);
    mesh.castShadow = key !== 'glow' && key !== 'glass';
    mesh.receiveShadow = key === 'hull';
    group.add(mesh);
    out[key] = mesh;
  });
  return out;
}

// ---------------------------------------------------------------------------
// Open-approach scatter helper
// ---------------------------------------------------------------------------

/** Picks a clear wedge of angles (in radians, around Y) so debris/rubble
 * scatter never forms an unbroken wall around the landmark. */
export function makeGate(rng: Rng, widthMin = Math.PI * 0.45, widthMax = Math.PI * 0.6): { angle: number; halfWidth: number; isOpen: (a: number) => boolean } {
  const angle = range(rng, 0, Math.PI * 2);
  const halfWidth = range(rng, widthMin, widthMax) / 2;
  const isOpen = (a: number) => {
    let d = Math.abs(((a - angle + Math.PI) % (Math.PI * 2 + 1e-9)) - Math.PI);
    if (d > Math.PI) d -= Math.PI * 2;
    return Math.abs(d) < halfWidth;
  };
  return { angle, halfWidth, isOpen };
}

export const UP = new THREE.Vector3(0, 1, 0);
export const SUN = new THREE.Vector3(0.45, 0.8, 0.35);
