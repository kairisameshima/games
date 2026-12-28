import { BufferAttribute, BufferGeometry, Matrix4, Vector3, type Color, type Object3D } from "three";

export interface Ring {
  /** Position along the shape's length. */
  at: number;
  /** Half-width toward the front and to the side. */
  rx: number;
  rz: number;
  /** Offset of the ring's centre. */
  x?: number;
  z?: number;
  color: Color;
}

/** Skins a stack of ellipses into one smooth closed shape: a sleeve, a trouser leg, a jacket. */
export function loft(rings: readonly Ring[], sides = 14): BufferGeometry {
  const vertices = rings.length * sides + 2;
  const positions = new Float32Array(vertices * 3);
  const colors = new Float32Array(vertices * 3);
  const indices: number[] = [];
  rings.forEach((ring, index) => {
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * Math.PI * 2;
      const vertex = index * sides + side;
      positions.set([(ring.x ?? 0) + Math.cos(angle) * ring.rx, ring.at, (ring.z ?? 0) + Math.sin(angle) * ring.rz], vertex * 3);
      ring.color.toArray(colors, vertex * 3);
      if (index === 0) continue;
      const next = index * sides + ((side + 1) % sides);
      indices.push(vertex - sides, vertex, next, vertex - sides, next, next - sides);
    }
  });
  for (const [cap, ring] of [rings[0], rings[rings.length - 1]].entries()) {
    const centre = rings.length * sides + cap;
    const first = cap === 0 ? 0 : (rings.length - 1) * sides;
    positions.set([ring.x ?? 0, ring.at, ring.z ?? 0], centre * 3);
    ring.color.toArray(colors, centre * 3);
    for (let side = 0; side < sides; side++) {
      const here = first + side;
      const next = first + ((side + 1) % sides);
      if (cap === 0) indices.push(centre, here, next);
      else indices.push(centre, next, here);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const along = new Vector3();
const bend = new Vector3();
const front = new Vector3();
const side = new Vector3();
const basis = new Matrix4();

/** Places an elbow or knee between two ends, bending toward `pole`. A limb too short to reach stays straight, and one too long folds flat. */
export function solveJoint(out: Vector3, from: Vector3, to: Vector3, upper: number, lower: number, pole: Vector3): Vector3 {
  along.copy(to).sub(from);
  const distance = Math.min(Math.max(along.length(), Math.abs(upper - lower) * 1.001), (upper + lower) * 0.999);
  along.normalize();
  bend.copy(pole).addScaledVector(along, -pole.dot(along)).normalize();
  const reach = (upper * upper + distance * distance - lower * lower) / (2 * distance);
  return out.copy(from).addScaledVector(along, reach).addScaledVector(bend, Math.sqrt(Math.max(0, upper * upper - reach * reach)));
}

/** Points a limb's length (+y) from one joint to the next, keeping its front (+x) turned toward `pole`. */
export function aimBone(bone: Object3D, from: Vector3, to: Vector3, pole: Vector3): void {
  along.copy(to).sub(from).normalize();
  front.copy(pole).addScaledVector(along, -pole.dot(along)).normalize();
  side.crossVectors(front, along);
  bone.position.copy(from);
  bone.quaternion.setFromRotationMatrix(basis.makeBasis(front, along, side));
}
