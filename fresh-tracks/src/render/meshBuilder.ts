import { BufferAttribute, BufferGeometry, Color, Vector3 } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/** Collects vertices with their own colours and normals, so one prop is one draw call however many parts it has. */
export class MeshBuilder {
  private readonly positions: number[] = [];
  private readonly normals: number[] = [];
  private readonly colors: number[] = [];
  private readonly indices: number[] = [];
  private readonly scratch = new Vector3();

  vertex(position: Vector3, normal: Vector3, color: Color): number {
    const unit = this.scratch.copy(normal).normalize();
    this.positions.push(position.x, position.y, position.z);
    this.normals.push(unit.x, unit.y, unit.z);
    this.colors.push(color.r, color.g, color.b);
    return this.positions.length / 3 - 1;
  }

  triangle(a: number, b: number, c: number): void {
    this.indices.push(a, b, c);
  }

  quad(a: number, b: number, c: number, d: number): void {
    this.indices.push(a, b, c, a, c, d);
  }

  get indexCount(): number {
    return this.indices.length;
  }

  build(): BufferGeometry {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(new Float32Array(this.positions), 3));
    geometry.setAttribute("normal", new BufferAttribute(new Float32Array(this.normals), 3));
    geometry.setAttribute("color", new BufferAttribute(new Float32Array(this.colors), 3));
    geometry.setIndex(this.indices);
    geometry.computeBoundingSphere();
    return geometry;
  }
}

/** Gives every vertex one colour, so built-in shapes can be merged with hand-built ones. */
export function tint(geometry: BufferGeometry, color: Color): BufferGeometry {
  const count = geometry.getAttribute("position").count;
  const colors = new Float32Array(count * 3);
  for (let vertex = 0; vertex < count; vertex++) color.toArray(colors, vertex * 3);
  geometry.setAttribute("color", new BufferAttribute(colors, 3));
  geometry.deleteAttribute("uv");
  return geometry;
}

export interface Piece {
  geometry: BufferGeometry;
  color: Color;
  /** 0..1 how brightly it shines after dark. */
  glow?: number;
}

/** Joins coloured pieces into one mesh, with a `glow` attribute for lamps and windows. */
export function assemble(pieces: readonly Piece[]): BufferGeometry {
  const parts = pieces.map(({ geometry, color, glow = 0 }) => {
    const part = tint(geometry.index ? geometry.toNonIndexed() : geometry, color);
    part.setAttribute("glow", new BufferAttribute(new Float32Array(part.getAttribute("position").count).fill(glow), 1));
    return part;
  });
  return mergeGeometries(parts);
}
