import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* ============================================================================
 * Solar Tide — fleet.ts
 * Standalone factory for the player galleon ("ship") and the cosmic manta
 * mount ("manta"). Every mesh is built from primitive/parametric geometry,
 * vertex-colored, and merged into at most two draw calls per model:
 *   - a lit MeshStandardMaterial mesh (hull, wood, sails, trim, fins)
 *   - an unlit MeshBasicMaterial mesh (windows, lanterns, engine glow, markings)
 * No textures, no external assets.
 * ========================================================================== */

/* ---------------------------------------------------------------------------
 * Low level math / geometry helpers (shared by both models)
 * ------------------------------------------------------------------------- */

type ColorFn = (p: THREE.Vector3, n: THREE.Vector3) => THREE.Color;
type ColorInput = THREE.ColorRepresentation | ColorFn;

const IDENTITY = new THREE.Matrix4();
const UP = new THREE.Vector3(0, 1, 0);

/** Builds a world transform from TRS components (Euler order XYZ). */
function mat(
  x = 0, y = 0, z = 0,
  rx = 0, ry = 0, rz = 0,
  sx = 1, sy = sx, sz = sx,
): THREE.Matrix4 {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'XYZ'));
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
}

/** Transform placing a unit cylinder (axis +Y, height 1, radius 1) as a strut between two points. */
function segMat(from: THREE.Vector3, to: THREE.Vector3, radius: number): THREE.Matrix4 {
  const dir = new THREE.Vector3().subVectors(to, from);
  const len = Math.max(dir.length(), 1e-4);
  dir.normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
  const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
  return new THREE.Matrix4().compose(mid, q, new THREE.Vector3(radius, len, radius));
}

function cleanup(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  let g = geo.clone();
  if (g.index) g = g.toNonIndexed();
  if (g.getAttribute('uv')) g.deleteAttribute('uv');
  if (g.getAttribute('uv2')) g.deleteAttribute('uv2');
  if (!g.getAttribute('normal')) g.computeVertexNormals();
  return g;
}

function colorizeUniform(geo: THREE.BufferGeometry, color: THREE.ColorRepresentation): THREE.BufferGeometry {
  const g = cleanup(geo);
  const c = color instanceof THREE.Color ? color : new THREE.Color(color);
  const count = g.getAttribute('position').count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return g;
}

function colorizeFn(geo: THREE.BufferGeometry, fn: ColorFn): THREE.BufferGeometry {
  const g = cleanup(geo);
  const pos = g.getAttribute('position');
  const nrm = g.getAttribute('normal');
  const colors = new Float32Array(pos.count * 3);
  const p = new THREE.Vector3();
  const n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    n.fromBufferAttribute(nrm, i);
    const c = fn(p, n);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  return g;
}

/** Collects finalized (uv-free, colored) geometries ready for a single merge/draw call. */
class Bucket {
  private parts: THREE.BufferGeometry[] = [];

  add(geo: THREE.BufferGeometry, color: ColorInput, matrix: THREE.Matrix4 = IDENTITY): void {
    const colored = typeof color === 'function' ? colorizeFn(geo, color) : colorizeUniform(geo, color);
    colored.applyMatrix4(matrix);
    this.parts.push(colored);
  }

  merge(): THREE.BufferGeometry | null {
    if (this.parts.length === 0) return null;
    return mergeGeometries(this.parts, false);
  }
}

/** Generic closed-ring loft: connects a sequence of equal-point-count rings along z, with optional end caps. */
function buildLoft(rings: Array<Array<[number, number]>>, zs: number[], capStart = true, capEnd = true): THREE.BufferGeometry {
  const n = rings[0].length;
  const segs = rings.length;
  const positions: number[] = [];
  const indices: number[] = [];
  const ringOffsets: number[] = [];
  for (let s = 0; s < segs; s++) {
    ringOffsets.push(positions.length / 3);
    for (let i = 0; i < n; i++) positions.push(rings[s][i][0], rings[s][i][1], zs[s]);
  }
  for (let s = 0; s < segs - 1; s++) {
    const offA = ringOffsets[s];
    const offB = ringOffsets[s + 1];
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      indices.push(offA + i, offA + j, offB + j, offA + i, offB + j, offB + i);
    }
  }
  if (capStart) {
    const off = ringOffsets[0];
    for (let i = 1; i < n - 1; i++) indices.push(off, off + i, off + i + 1);
  }
  if (capEnd) {
    const off = ringOffsets[segs - 1];
    for (let i = 1; i < n - 1; i++) indices.push(off, off + i, off + i + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Open quad strip between two equal-length point columns (e.g. a rail wall). flip picks the outward winding. */
function buildRibbon(bottom: THREE.Vector3[], top: THREE.Vector3[], flip: boolean): THREE.BufferGeometry {
  const n = bottom.length;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i < n; i++) positions.push(bottom[i].x, bottom[i].y, bottom[i].z);
  for (let i = 0; i < n; i++) positions.push(top[i].x, top[i].y, top[i].z);
  for (let i = 0; i < n - 1; i++) {
    const b0 = i, b1 = i + 1, t0 = n + i, t1 = n + i + 1;
    if (flip) indices.push(b0, t1, b1, b0, t0, t1);
    else indices.push(b0, b1, t1, b0, t1, t0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Flattened super-ellipse ring, used for the manta's lofted wing-disc body. */
function superRing(halfWidth: number, halfHeight: number, n: number, segments: number): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const x = Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * halfWidth;
    const y = Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * halfHeight;
    pts.push([x, y]);
  }
  return pts;
}

/** An n-pointed star/sunburst outline, used for the celestial insignia medallions. */
function starShape(points: number, outerR: number, innerR: number): THREE.Shape {
  const shape = new THREE.Shape();
  const step = Math.PI / points;
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = i * step - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function buildMedallion(outerR: number, innerR: number, points: number, depth: number): THREE.BufferGeometry {
  return new THREE.ExtrudeGeometry(starShape(points, outerR, innerR), {
    depth, bevelEnabled: true, bevelThickness: depth * 0.3, bevelSize: outerR * 0.06, bevelSegments: 2, curveSegments: 10,
  });
}

/** A swallow-tailed pennant flag, lying flat with a gentle flutter wave baked in. */
function buildPennant(length: number, hoistHeight: number, waveAmp: number, tails = 2): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const h = hoistHeight / 2;
  const notch = length * 0.22;
  shape.moveTo(0, h);
  shape.lineTo(length, h * 0.35);
  for (let t = 0; t < tails; t++) {
    const seg = (h * 0.7) / tails;
    shape.lineTo(length - notch * 0.5, h * 0.35 - seg * (2 * t + 1));
    shape.lineTo(length, h * 0.35 - seg * (2 * t + 2));
  }
  shape.lineTo(0, -h);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: false, curveSegments: 6 });
  geo.rotateX(Math.PI / 2); // lay flat: shape XY -> world XZ, hoist edge stays at local x=0
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp(x / length, 0, 1);
    pos.setY(i, pos.getY(i) + Math.sin(t * Math.PI * 1.6) * waveAmp * t - t * t * waveAmp * 0.6);
    void z;
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

/** Curved billowing cloth sail: wide trapezoid, scalloped foot, bellying toward -Z (forward, downwind). */
function buildSail(halfWidthBottom: number, halfWidthTop: number, height: number, billow: number, scallops = 3): THREE.BufferGeometry {
  const segsX = 16;
  const segsY = 10;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let yi = 0; yi <= segsY; yi++) {
    const v = yi / segsY;
    const hw = THREE.MathUtils.lerp(halfWidthBottom, halfWidthTop, v);
    for (let xi = 0; xi <= segsX; xi++) {
      const u = xi / segsX;
      const x = (u - 0.5) * 2 * hw;
      const dip = 0.5 * Math.pow(1 - v, 2.2) * (0.5 + 0.5 * Math.cos(u * Math.PI * 2 * scallops));
      const y = v * height - dip;
      const zFactor = Math.sin(Math.PI * u) * (0.22 + 0.78 * (1 - v));
      const z = -billow * zFactor;
      positions.push(x, y, z);
    }
  }
  const stride = segsX + 1;
  for (let yi = 0; yi < segsY; yi++) {
    for (let xi = 0; xi < segsX; xi++) {
      const a = yi * stride + xi;
      const b = a + 1;
      const c = a + stride + 1;
      const d = a + stride;
      indices.push(a, b, c, a, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function sailColorFn(halfWidthBottom: number, halfWidthTop: number, height: number, cream: THREE.Color, trim: THREE.Color): ColorFn {
  return (p: THREE.Vector3): THREE.Color => {
    const v = THREE.MathUtils.clamp(p.y / height, 0, 1);
    const hw = Math.max(THREE.MathUtils.lerp(halfWidthBottom, halfWidthTop, v), 0.001);
    const edge = THREE.MathUtils.clamp(Math.abs(p.x) / hw, 0, 1);
    const hem = THREE.MathUtils.clamp(1 - v * 2.4, 0, 1);
    const t = Math.min(1, Math.pow(edge, 3) * 1.3 + hem * 0.35);
    return cream.clone().lerp(trim, t);
  };
}

/* Shared unit templates (cloned + transformed per use, never mutated directly). */
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_PLANE = new THREE.PlaneGeometry(1, 1);
const UNIT_CYLINDER = new THREE.CylinderGeometry(1, 1, 1, 8);

/* ============================================================================
 * SHIP
 * ========================================================================== */

export function createShip(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'ship';
  const lit = new Bucket();
  const glow = new Bucket();

  // ---- palette --------------------------------------------------------
  const hullDarkC = new THREE.Color('#3a2415');
  const hullMidC = new THREE.Color('#6e4120');
  const hullLightC = new THREE.Color('#caa05a');
  const deckWoodC = new THREE.Color('#c08a46');
  const trimGold = '#e8bb52';
  const trimGoldDark = '#8f5e22';
  const mastWood = '#5a3821';
  const ropeDark = '#2a1c10';
  const sailCream = new THREE.Color('#fdf4de');
  const sailTrim = new THREE.Color('#dba23f');
  const flagRed = '#c43b3b';
  const flagGold = '#f2c14e';
  const glowWindow = '#ffd27a';
  const glowLantern = '#ffb14a';
  const glowTurquoise = '#52f3d8';
  const glowTurquoiseDeep = '#1fc9b8';
  const insigniaGold = '#ffe08f';

  // ---- hull stations (bow at -Z, stern at +Z; keel y=-5, deck y=0) -----
  interface Station { z: number; halfBeam: number; keelY: number }
  const stations: Station[] = [
    { z: -21.0, halfBeam: 0.05, keelY: -2.0 },
    { z: -18.5, halfBeam: 1.6, keelY: -3.6 },
    { z: -15.0, halfBeam: 3.4, keelY: -4.4 },
    { z: -10.0, halfBeam: 4.7, keelY: -4.85 },
    { z: -4.0, halfBeam: 5.5, keelY: -5.0 },
    { z: 3.0, halfBeam: 5.35, keelY: -4.95 },
    { z: 9.0, halfBeam: 5.1, keelY: -4.7 },
    { z: 14.0, halfBeam: 4.8, keelY: -4.2 },
    { z: 18.0, halfBeam: 4.3, keelY: -3.4 },
    { z: 20.5, halfBeam: 3.9, keelY: -2.8 },
  ];
  function hullAt(z: number): { halfBeam: number; keelY: number } {
    if (z <= stations[0].z) return stations[0];
    for (let i = 0; i < stations.length - 1; i++) {
      const a = stations[i], b = stations[i + 1];
      if (z >= a.z && z <= b.z) {
        const t = (z - a.z) / (b.z - a.z);
        return { halfBeam: THREE.MathUtils.lerp(a.halfBeam, b.halfBeam, t), keelY: THREE.MathUtils.lerp(a.keelY, b.keelY, t) };
      }
    }
    return stations[stations.length - 1];
  }
  const deckEdgeX = (z: number): number => hullAt(z).halfBeam * 0.70;

  function hullRing(halfBeam: number, keelY: number): Array<[number, number]> {
    const rise = -keelY;
    return [
      [0, keelY],
      [0.55 * halfBeam, keelY + 0.42 * rise],
      [1.00 * halfBeam, keelY + 0.74 * rise],
      [0.84 * halfBeam, keelY + 0.93 * rise],
      [0.70 * halfBeam, 0],
      [-0.70 * halfBeam, 0],
      [-0.84 * halfBeam, keelY + 0.93 * rise],
      [-1.00 * halfBeam, keelY + 0.74 * rise],
      [-0.55 * halfBeam, keelY + 0.42 * rise],
    ];
  }

  // ---- hull mesh --------------------------------------------------------
  const hullRings = stations.map((s) => hullRing(s.halfBeam, s.keelY));
  const hullZs = stations.map((s) => s.z);
  const hullGeo = buildLoft(hullRings, hullZs, true, true);
  lit.add(hullGeo, (p: THREE.Vector3, n: THREE.Vector3): THREE.Color => {
    if (n.y > 0.8) return deckWoodC.clone();
    const t = THREE.MathUtils.clamp((p.y + 5) / 5, 0, 1);
    const c = new THREE.Color();
    if (t < 0.55) c.copy(hullDarkC).lerp(hullMidC, t / 0.55);
    else c.copy(hullMidC).lerp(hullLightC, (t - 0.55) / 0.45);
    return c;
  });

  // keel fin (small ventral stabilizer, reads nicely in profile)
  {
    const keelFin = new THREE.BoxGeometry(0.18, 1.4, 9);
    lit.add(keelFin, hullDarkC, mat(0, -5.6, -2, 0, 0, 0, 1, 1, 1));
  }

  // ---- gunwale rail (port/starboard bulwark wall + cap rail + balusters) --
  const railZStart = -15.5, railZEnd = 19.2;
  const railSteps = 16;
  const starboardBottom: THREE.Vector3[] = [];
  const starboardTop: THREE.Vector3[] = [];
  const portBottom: THREE.Vector3[] = [];
  const portTop: THREE.Vector3[] = [];
  const railCurvePts: THREE.Vector3[] = [];
  for (let i = 0; i <= railSteps; i++) {
    const t = i / railSteps;
    const z = THREE.MathUtils.lerp(railZStart, railZEnd, t);
    const edge = deckEdgeX(z);
    const h = 0.95 * Math.sin(Math.PI * THREE.MathUtils.clamp(t * 1.08, 0, 1)) + 0.35;
    starboardBottom.push(new THREE.Vector3(edge * 0.97, 0, z));
    starboardTop.push(new THREE.Vector3(edge * 1.02, h, z));
    portBottom.push(new THREE.Vector3(-edge * 0.97, 0, z));
    portTop.push(new THREE.Vector3(-edge * 1.02, h, z));
    railCurvePts.push(new THREE.Vector3(edge * 1.03, h + 0.07, z));
  }
  lit.add(buildRibbon(starboardBottom, starboardTop, true), trimGoldDark);
  lit.add(buildRibbon(portBottom, portTop, false), trimGoldDark);
  // handrail cap (rounded gold tube) both sides
  const railCurveR = new THREE.CatmullRomCurve3(railCurvePts);
  const railCurveL = new THREE.CatmullRomCurve3(railCurvePts.map((v) => new THREE.Vector3(-v.x, v.y, v.z)));
  lit.add(new THREE.TubeGeometry(railCurveR, 48, 0.09, 6, false), trimGold);
  lit.add(new THREE.TubeGeometry(railCurveL, 48, 0.09, 6, false), trimGold);
  // balusters
  for (let i = 0; i <= 13; i++) {
    const t = i / 13;
    const z = THREE.MathUtils.lerp(railZStart + 0.6, railZEnd - 0.6, t);
    const edge = deckEdgeX(z);
    const h = 0.95 * Math.sin(Math.PI * THREE.MathUtils.clamp(((z - railZStart) / (railZEnd - railZStart)) * 1.08, 0, 1)) + 0.35;
    lit.add(UNIT_CYLINDER, trimGold, mat(edge * 0.99, h * 0.5, z, 0, 0, 0, 0.05, h, 0.05));
    lit.add(UNIT_CYLINDER, trimGold, mat(-edge * 0.99, h * 0.5, z, 0, 0, 0, 0.05, h, 0.05));
  }

  // window grid helper (used on sterncastle + transom + forecastle)
  function addWindowGrid(
    x: number, y: number, z: number, ry: number,
    cols: number, rows: number, spacingX: number, spacingY: number,
    winW: number, winH: number, color: THREE.ColorRepresentation,
  ): void {
    const nx = Math.sin(ry), nz = Math.cos(ry);
    const tx = Math.cos(ry), tz = -Math.sin(ry);
    const totalW = (cols - 1) * spacingX;
    const totalH = (rows - 1) * spacingY;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const lx = -totalW / 2 + c * spacingX;
        const ly = -totalH / 2 + r * spacingY;
        const px = x + tx * lx;
        const pz = z + tz * lx;
        const py = y + ly;
        lit.add(UNIT_BOX, trimGold, mat(px - nx * 0.05, py, pz - nz * 0.05, 0, ry, 0, winW + 0.2, winH + 0.2, 0.1));
        glow.add(UNIT_PLANE, color, mat(px + nx * 0.07, py, pz + nz * 0.07, 0, ry, 0, winW, winH, 1));
      }
    }
  }

  // ---- sterncastle (tiered aft decks) ----------------------------------
  const t1 = { z0: 4.5, z1: 15.5, y0: 0, y1: 3.6 };
  const t2 = { z0: 10.5, z1: 18.3, y0: 3.6, y1: 6.8 };
  const t3 = { z0: 13.0, z1: 17.4, y0: 6.8, y1: 9.1 };
  for (const [tier, widthScale] of [[t1, 0.95], [t2, 0.80], [t3, 0.58]] as Array<[typeof t1, number]>) {
    const cz = (tier.z0 + tier.z1) / 2;
    const len = tier.z1 - tier.z0;
    const h = tier.y1 - tier.y0;
    const w = 2 * deckEdgeX(cz) * widthScale;
    lit.add(UNIT_BOX, (p, n): THREE.Color => (n.y > 0.7 ? deckWoodC.clone() : hullMidC.clone().lerp(hullLightC, 0.5 + 0.5 * (p.y > 0 ? 1 : 0))), mat(0, tier.y0 + h / 2, cz, 0, 0, 0, w, h, len));
    // gold trim band at the base of each tier
    lit.add(UNIT_BOX, trimGold, mat(0, tier.y0 + 0.08, cz, 0, 0, 0, w + 0.1, 0.16, len + 0.1));
  }
  addWindowGrid(0, 1.9, t1.z1 + 0.02, 0, 4, 1, 1.5, 1, 0.55, 0.85, glowWindow);
  addWindowGrid(0, 5.0, t2.z1 + 0.02, 0, 3, 1, 1.4, 1, 0.5, 0.75, glowWindow);
  addWindowGrid(2 * deckEdgeX((t1.z0 + t1.z1) / 2) * 0.95 * 0.5 + 0.02, 1.9, (t1.z0 + t1.z1) / 2, Math.PI / 2, 3, 1, 2.6, 1, 0.55, 0.8, glowWindow);
  addWindowGrid(-(2 * deckEdgeX((t1.z0 + t1.z1) / 2) * 0.95 * 0.5 + 0.02), 1.9, (t1.z0 + t1.z1) / 2, -Math.PI / 2, 3, 1, 2.6, 1, 0.55, 0.8, glowWindow);

  // poop lantern cupola on top of tier 3
  {
    const cz = (t3.z0 + t3.z1) / 2;
    lit.add(new THREE.CylinderGeometry(1.1, 1.3, 1.4, 10), trimGoldDark, mat(0, t3.y1 + 0.7, cz));
    lit.add(new THREE.ConeGeometry(1.25, 1.1, 10), trimGold, mat(0, t3.y1 + 1.95, cz));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      glow.add(UNIT_PLANE, glowLantern, mat(Math.sin(a) * 1.08, t3.y1 + 0.7, cz + Math.cos(a) * 1.08, 0, a, 0, 0.45, 0.6, 1));
    }
    // stern flagpole + pennant
    const poleBase = new THREE.Vector3(0, t3.y1 + 2.5, cz);
    const poleTop = new THREE.Vector3(0, t3.y1 + 6.4, cz);
    lit.add(UNIT_CYLINDER, mastWood, segMat(poleBase, poleTop, 0.07));
    lit.add(buildPennant(2.6, 1.0, 0.22, 2), flagRed, mat(poleTop.x, poleTop.y - 0.3, poleTop.z, 0, Math.PI / 2, 0));
    lit.add(UNIT_BOX, flagGold, mat(poleTop.x, poleTop.y - 0.3, poleTop.z, 0, Math.PI / 2, 0, 0.06, 1.02, 0.03));
  }

  // ---- forecastle (raised bow deck) -------------------------------------
  {
    const fz0 = -18.6, fz1 = -11.5;
    const cz = (fz0 + fz1) / 2;
    const w = 2 * deckEdgeX(cz) * 0.85;
    const h = 2.4;
    lit.add(UNIT_BOX, (_p, n): THREE.Color => (n.y > 0.7 ? deckWoodC.clone() : hullMidC.clone()), mat(0, h / 2, cz, 0, 0, 0, w, h, fz1 - fz0));
    lit.add(UNIT_BOX, trimGold, mat(0, 0.08, cz, 0, 0, 0, w + 0.1, 0.16, fz1 - fz0 + 0.1));
    addWindowGrid(0, 1.2, fz0 - 0.02, Math.PI, 3, 1, 1.3, 1, 0.45, 0.65, glowWindow);
  }

  // ---- bowsprit + bow medallion -----------------------------------------
  {
    const base = new THREE.Vector3(0, 1.1, -19.6);
    const tip = new THREE.Vector3(0, 3.6, -25.8);
    lit.add(UNIT_CYLINDER, mastWood, segMat(base, tip, 0.26));
    lit.add(UNIT_CYLINDER, mastWood, segMat(base, tip, 0.14 + 0.0)); // reinforcing core, slightly slimmer visual read
    lit.add(buildPennant(1.6, 0.6, 0.16, 1), flagGold, mat(tip.x, tip.y, tip.z, 0, Math.PI / 2, 0));
    lit.add(buildMedallion(0.85, 0.42, 8, 0.16), insigniaGold, mat(0, 0.55, -20.55, 0, 0, 0));
    glow.add(new THREE.CircleGeometry(0.34, 16), insigniaGold, mat(0, 0.55, -20.72, 0, 0, 0));
  }

  // ---- transom (stern face) + second insignia ----------------------------
  {
    const z = 20.55;
    lit.add(UNIT_BOX, trimGoldDark, mat(0, 3.2, z, 0, 0, 0, 2 * deckEdgeX(19.5) * 0.9, 6.4, 0.5));
    addWindowGrid(0, 2.3, z + 0.28, 0, 4, 2, 1.2, 1.3, 0.5, 0.75, glowWindow);
    lit.add(buildMedallion(0.95, 0.46, 10, 0.16), insigniaGold, mat(0, 5.4, z + 0.3));
    glow.add(new THREE.CircleGeometry(0.4, 18), glowLantern, mat(0, 5.4, z + 0.12));
  }

  // ---- masts, yards, sails -----------------------------------------------
  interface MastDef { z: number; topY: number; rBase: number; rTop: number; lowY: number; lowLen: number; highY: number; highLen: number }
  const masts: MastDef[] = [
    { z: -11, topY: 21, rBase: 0.48, rTop: 0.15, lowY: 8, lowLen: 11, highY: 16.5, highLen: 7 },
    { z: -1, topY: 27, rBase: 0.58, rTop: 0.17, lowY: 9.5, lowLen: 15, highY: 19.5, highLen: 10 },
    { z: 10, topY: 15.5, rBase: 0.4, rTop: 0.13, lowY: 6.5, lowLen: 8, highY: 12.5, highLen: 5 },
  ];
  const mastTopAnchors: THREE.Vector3[] = [];
  for (const m of masts) {
    lit.add(new THREE.CylinderGeometry(m.rTop, m.rBase, m.topY, 10), mastWood, mat(0, m.topY / 2, m.z));
    lit.add(new THREE.TorusGeometry(m.rBase * 1.6, 0.09, 6, 14), trimGold, mat(0, m.topY * 0.52, m.z, Math.PI / 2, 0, 0));
    // yards
    for (const [yY, yLen] of [[m.lowY, m.lowLen], [m.highY, m.highLen]] as Array<[number, number]>) {
      lit.add(UNIT_CYLINDER, mastWood, segMat(new THREE.Vector3(-yLen / 2, yY, m.z), new THREE.Vector3(yLen / 2, yY, m.z), 0.09));
    }
    // sails
    const courseTop = m.lowY, courseBase = 2.6;
    const sailCourse = buildSail(m.lowLen * 0.46, m.lowLen * 0.5, courseTop - courseBase, 2.1, 3);
    lit.add(sailCourse, sailColorFn(m.lowLen * 0.46, m.lowLen * 0.5, courseTop - courseBase, sailCream, sailTrim), mat(0, courseBase, m.z - 0.08));
    const sailTop = buildSail(m.highLen * 0.47, m.highLen * 0.40, m.highY - m.lowY, 1.4, 2);
    lit.add(sailTop, sailColorFn(m.highLen * 0.47, m.highLen * 0.40, m.highY - m.lowY, sailCream, sailTrim), mat(0, m.lowY, m.z - 0.06));
    // masthead pennant
    const top = new THREE.Vector3(0, m.topY, m.z);
    mastTopAnchors.push(top);
    lit.add(buildPennant(1.6, 0.55, 0.16, 1), flagRed, mat(top.x, top.y - 0.05, top.z, 0, Math.PI / 2, 0));
  }

  // ---- rigging: shrouds (mast -> rail) and stays (mast -> mast/bowsprit) --
  for (let mi = 0; mi < masts.length; mi++) {
    const m = masts[mi];
    const anchorY = m.topY * 0.6;
    for (const side of [1, -1]) {
      for (const dz of [-4.2, 0, 4.2]) {
        const z = THREE.MathUtils.clamp(m.z + dz, -14.5, 18.5);
        const edge = deckEdgeX(z) * 0.98 * side;
        lit.add(UNIT_CYLINDER, ropeDark, segMat(new THREE.Vector3(0, anchorY, m.z), new THREE.Vector3(edge, 0.3, z), 0.045));
      }
    }
  }
  lit.add(UNIT_CYLINDER, ropeDark, segMat(new THREE.Vector3(0, masts[1].topY * 0.92, masts[1].z), new THREE.Vector3(0, masts[0].topY * 0.9, masts[0].z), 0.05));
  lit.add(UNIT_CYLINDER, ropeDark, segMat(new THREE.Vector3(0, masts[1].topY * 0.92, masts[1].z), new THREE.Vector3(0, masts[2].topY * 0.85, masts[2].z), 0.05));
  lit.add(UNIT_CYLINDER, ropeDark, segMat(new THREE.Vector3(0, masts[0].topY * 0.5, masts[0].z), new THREE.Vector3(0, 3.0, -25.0), 0.045));

  // ---- sky engine nacelles (turquoise glow fins near the stern quarters) --
  for (const side of [1, -1]) {
    const x = side * (deckEdgeX(15.5) + 0.75);
    const base = new THREE.Vector3(x * 0.55, -1.0, 13.5);
    const tip = new THREE.Vector3(x, -2.0, 17.6);
    const finGeo = new THREE.BoxGeometry(1, 0.36, 1);
    const dir = new THREE.Vector3().subVectors(tip, base);
    const len = dir.length();
    const ry = Math.atan2(dir.x, dir.z);
    const rx = -Math.atan2(dir.y, Math.hypot(dir.x, dir.z));
    const mid = new THREE.Vector3().addVectors(base, tip).multiplyScalar(0.5);
    lit.add(finGeo, hullDarkC, mat(mid.x, mid.y, mid.z, rx, ry, 0, 1.1, 1, len));
    lit.add(new THREE.TorusGeometry(0.42, 0.1, 8, 16), trimGold, mat(tip.x, tip.y, tip.z, Math.atan2(dir.y, Math.hypot(dir.x, dir.z)), ry, 0));
    glow.add(new THREE.CircleGeometry(0.34, 16), glowTurquoise, mat(tip.x + Math.sin(ry) * 0.05, tip.y, tip.z + Math.cos(ry) * 0.05, rx, ry, 0));
    glow.add(new THREE.TorusGeometry(0.42, 0.045, 6, 16), glowTurquoiseDeep, mat(tip.x, tip.y, tip.z, Math.atan2(dir.y, Math.hypot(dir.x, dir.z)), ry, 0));
  }
  // thin turquoise energy seam along the waterline (sky-engine conduit)
  {
    const pts: THREE.Vector3[] = [];
    for (const s of stations) pts.push(new THREE.Vector3(0, s.keelY + 1.0, s.z));
    const curve = new THREE.CatmullRomCurve3(pts);
    glow.add(new THREE.TubeGeometry(curve, 60, 0.045, 5, false), glowTurquoise);
  }

  void mastTopAnchors;

  // ---- assemble meshes ----------------------------------------------------
  const litGeo = lit.merge();
  const glowGeo = glow.merge();
  if (litGeo) {
    const litMesh = new THREE.Mesh(litGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.12, side: THREE.DoubleSide }));
    litMesh.name = 'ship_hull';
    group.add(litMesh);
  }
  if (glowGeo) {
    const glowMesh = new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    glowMesh.name = 'ship_glow';
    group.add(glowMesh);
  }

  group.userData.extents = { length: 42, beam: 11, keelY: -5.6, deckY: 0, mastTopY: 27 };
  return group;
}

/* ============================================================================
 * MANTA — cosmic flying manta ray mount
 * ========================================================================== */

export function createManta(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'manta';
  const lit = new Bucket();
  const glow = new Bucket();

  const topC = new THREE.Color('#241a46');
  const topLightC = new THREE.Color('#3c2d72');
  const bellyC = new THREE.Color('#e9e6ff');
  const finDark = '#201538';
  const markGlow = '#57f2e2';
  const eyeGlow = '#bff7ff';

  // ---- lofted wing-disc body (super-ellipse cross-sections along z) -----
  interface Sec { z: number; hw: number; hh: number; n: number }
  const secs: Sec[] = [
    { z: -7.3, hw: 0.04, hh: 0.05, n: 2.0 },
    { z: -6.2, hw: 0.9, hh: 0.55, n: 2.3 },
    { z: -4.6, hw: 3.2, hh: 0.95, n: 2.8 },
    { z: -3.0, hw: 5.8, hh: 1.15, n: 3.2 },
    { z: -1.4, hw: 6.9, hh: 1.2, n: 3.6 },
    { z: 0.3, hw: 6.4, hh: 1.1, n: 3.4 },
    { z: 1.8, hw: 3.6, hh: 0.85, n: 2.8 },
    { z: 3.0, hw: 1.0, hh: 0.5, n: 2.2 },
    { z: 3.6, hw: 0.32, hh: 0.28, n: 2.0 },
  ];
  const SEGMENTS = 28;
  const rings = secs.map((s) => superRing(s.hw, s.hh, s.n, SEGMENTS));
  const zs = secs.map((s) => s.z);
  const bodyGeo = buildLoft(rings, zs, true, true);
  lit.add(bodyGeo, (_p: THREE.Vector3, n: THREE.Vector3): THREE.Color => {
    const t = THREE.MathUtils.clamp((n.y + 1) / 2, 0, 1);
    const top = topC.clone().lerp(topLightC, Math.max(0, n.x) * 0.5);
    return bellyC.clone().lerp(top, t);
  });

  // ---- cephalic fins ("horns") near the head ----------------------------
  function hornShape(): THREE.Shape {
    const s = new THREE.Shape();
    s.moveTo(0, -0.22);
    s.quadraticCurveTo(0.55, -0.3, 0.95, 0.15);
    s.quadraticCurveTo(1.15, 0.5, 0.85, 0.72);
    s.quadraticCurveTo(0.6, 0.35, 0.3, 0.18);
    s.quadraticCurveTo(0.12, 0.05, 0, -0.22);
    s.closePath();
    return s;
  }
  for (const side of [1, -1]) {
    const geo = new THREE.ExtrudeGeometry(hornShape(), { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 10 });
    lit.add(geo, finDark, mat(side * 0.5, 0.15, -6.35, 0.2, side > 0 ? -0.25 : Math.PI + 0.25, 0, side, 1, 1));
  }

  // ---- eyes ----------------------------------------------------------------
  for (const side of [1, -1]) {
    lit.add(new THREE.SphereGeometry(0.14, 10, 8), finDark, mat(side * 0.58, 0.1, -6.05, 0, 0, 0, 1, 0.8, 0.9));
    glow.add(new THREE.SphereGeometry(0.06, 8, 6), eyeGlow, mat(side * 0.6, 0.12, -6.18));
  }

  // ---- mouth / gill shading (subtle dark underside band near head) ------
  lit.add(UNIT_BOX, finDark, mat(0, -0.55, -5.4, 0, 0, 0, 1.6, 0.06, 1.0));

  // ---- flowing tail streamers (tapered tube segments along curves) -------
  function buildTail(sign: number): void {
    const p0 = new THREE.Vector3(sign * 0.22, 0, 3.3);
    const p1 = new THREE.Vector3(sign * 0.9, 0.3, 5.0);
    const p2 = new THREE.Vector3(sign * 1.3, -0.25, 7.0);
    const p3 = new THREE.Vector3(sign * 0.9, 0.35, 9.2);
    const p4 = new THREE.Vector3(sign * 0.35, -0.1, 11.2);
    const segs: Array<[THREE.Vector3, THREE.Vector3, THREE.Vector3, number]> = [
      [p0, p1, p2, 0.16],
      [p1, p2, p3, 0.11],
      [p2, p3, p4, 0.065],
    ];
    for (const [a, b, c, r] of segs) {
      const curve = new THREE.CatmullRomCurve3([a, b, c]);
      lit.add(new THREE.TubeGeometry(curve, 16, r, 6, false), (_p, n): THREE.Color => bellyC.clone().lerp(topC, THREE.MathUtils.clamp((n.y + 1) / 2, 0, 1)));
    }
    // luminous tail tip wisp
    glow.add(new THREE.SphereGeometry(0.1, 8, 6), markGlow, mat(p4.x, p4.y, p4.z));
  }
  buildTail(1);
  buildTail(-1);

  // ---- luminous dorsal markings (flowing turquoise linework) -------------
  function hwAt(z: number): number {
    for (let i = 0; i < secs.length - 1; i++) {
      const a = secs[i], b = secs[i + 1];
      if (z >= a.z && z <= b.z) return THREE.MathUtils.lerp(a.hw, b.hw, (z - a.z) / (b.z - a.z));
    }
    return secs[secs.length - 1].hw;
  }
  function hhAt(z: number): number {
    for (let i = 0; i < secs.length - 1; i++) {
      const a = secs[i], b = secs[i + 1];
      if (z >= a.z && z <= b.z) return THREE.MathUtils.lerp(a.hh, b.hh, (z - a.z) / (b.z - a.z));
    }
    return secs[secs.length - 1].hh;
  }
  for (const side of [1, -1]) {
    const pts: THREE.Vector3[] = [];
    for (const t of [0, 0.25, 0.5, 0.75, 1]) {
      const z = THREE.MathUtils.lerp(-5.6, 1.6, t);
      const w = hwAt(z) * THREE.MathUtils.lerp(0.25, 0.92, Math.sin(t * Math.PI));
      const h = hhAt(z);
      pts.push(new THREE.Vector3(side * w, h * 0.55, z));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    glow.add(new THREE.TubeGeometry(curve, 32, 0.055, 6, false), markGlow);
  }
  // head chevron marking
  {
    const pts = [
      new THREE.Vector3(0.75, 0.45, -6.6),
      new THREE.Vector3(0, 0.75, -6.9),
      new THREE.Vector3(-0.75, 0.45, -6.6),
    ];
    const curve = new THREE.CatmullRomCurve3(pts);
    glow.add(new THREE.TubeGeometry(curve, 16, 0.05, 6, false), markGlow);
  }
  // scattered small glow flecks along the back
  for (let i = 0; i < 7; i++) {
    const z = THREE.MathUtils.lerp(-3.5, 2.0, i / 6);
    const side = i % 2 === 0 ? 1 : -1;
    const w = hwAt(z) * 0.5;
    glow.add(new THREE.SphereGeometry(0.045, 6, 5), markGlow, mat(side * w, hhAt(z) * 0.5, z));
  }

  // ---- assemble meshes ----------------------------------------------------
  const litGeo = lit.merge();
  const glowGeo = glow.merge();
  if (litGeo) {
    const litMesh = new THREE.Mesh(litGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.45, metalness: 0.05, side: THREE.DoubleSide }));
    litMesh.name = 'manta_body';
    group.add(litMesh);
  }
  if (glowGeo) {
    const glowMesh = new THREE.Mesh(glowGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    glowMesh.name = 'manta_glow';
    group.add(glowMesh);
  }

  group.userData.extents = { wingspan: 13.8, length: 18.5, bodyHeight: 2.4 };
  return group;
}
