import { BufferGeometry, Color, CylinderGeometry, DodecahedronGeometry, Float32BufferAttribute } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const NEEDLES = new Color("#206466");
const NEEDLES_DARK = new Color("#143a4e");
const SNOW = new Color("#f7f4ff");
const BARK = new Color("#5a4038");
const STONE = new Color("#6e6680");

/** Faceted and vertex-coloured, so the whole prop is one draw with flat low-poly shading. */
function paint(geometry: BufferGeometry, colorAt: (y: number, normalY: number) => Color): BufferGeometry {
  const faceted = geometry.index ? geometry.toNonIndexed() : geometry;
  faceted.computeVertexNormals();
  const positions = faceted.getAttribute("position");
  const normals = faceted.getAttribute("normal");
  const colors = new Float32Array(positions.count * 3);
  for (let vertex = 0; vertex < positions.count; vertex++) {
    colorAt(positions.getY(vertex), normals.getY(vertex)).toArray(colors, vertex * 3);
  }
  faceted.setAttribute("color", new Float32BufferAttribute(colors, 3));
  faceted.deleteAttribute("uv");
  return faceted;
}

const BRANCHES = 7;
const TIERS = [
  { radius: 1.65, height: 2.5, base: 1 },
  { radius: 1.33, height: 2.25, base: 2.15 },
  { radius: 1.02, height: 2.1, base: 3.15 },
  { radius: 0.7, height: 1.95, base: 4.15 },
];

function bough(radius: number, height: number, base: number, angle: number): BufferGeometry {
  const cone = new CylinderGeometry(0, radius, height, BRANCHES * 2, 1, false, angle);
  const positions = cone.getAttribute("position");
  for (let vertex = 0; vertex < positions.count; vertex++) {
    // Pull alternating corners out and down for the tips of the branches, including the underside.
    const direction = Math.atan2(positions.getX(vertex), positions.getZ(vertex));
    if (positions.getY(vertex) > 0 || Math.cos((direction - angle) * BRANCHES) < 0) continue;
    positions.setXYZ(vertex, positions.getX(vertex) * 1.16, -height * .6, positions.getZ(vertex) * 1.16);
  }
  return cone.translate(0, base + height / 2, 0);
}

export function createPineGeometry(): BufferGeometry {
  const parts = [paint(new CylinderGeometry(0.13, 0.23, 1.45, 6).translate(0, 0.72, 0), () => BARK)];
  for (const [index, tier] of TIERS.entries()) {
    const { radius, height, base } = tier;
    const angle = index * Math.PI / BRANCHES;
    const needles = index % 2 === 0 ? NEEDLES : NEEDLES_DARK;
    parts.push(paint(bough(radius, height, base, angle), () => needles));
    parts.push(paint(bough(radius * .91, height * .92, base + .32, angle), (_y, normal) => normal < 0 ? needles : SNOW));
  }
  return mergeGeometries(parts)!;
}

/** A squat boulder with a snow cap on its upward faces. */
export function createRockGeometry(): BufferGeometry {
  const rock = new DodecahedronGeometry(1, 0).scale(1, 0.65, 1.15).translate(0, 0.25, 0);
  return paint(rock, (_y, normalY) => (normalY > 0.55 ? SNOW : STONE));
}
