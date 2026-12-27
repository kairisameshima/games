const TILE = 4;
const DIVISIONS = 32;
const SPACING = TILE / DIVISIONS;
const STRIDE = DIVISIONS + 1;
const MAX_BANK = .24;
const BANK_WIDTH = .19;
const CUT_FLOOR_SHARE = .58;
const COMPACTION = .84;

/** One mark of the board on the snow, kept so the renderer can draw the track at its own resolution. */
export interface SnowCut {
  readonly x: number;
  readonly z: number;
  readonly heading: number;
  /** Half the width of the groove, metres. */
  readonly width: number;
  readonly depth: number;
  /** -1..1: which side the snow is thrown to, and how hard the board is on edge. */
  readonly outside: number;
}

class SnowTile {
  readonly displacement = new Float32Array(STRIDE * STRIDE);
  readonly packed = new Float32Array(STRIDE * STRIDE);
}

function key(x: number, z: number): number {
  return z * 65536 + x;
}

function interpolate(values: Float32Array, x: number, z: number): number {
  const column = Math.floor(x);
  const row = Math.floor(z);
  const i = row * STRIDE + column;
  const u = x - column;
  const v = z - row;
  return (values[i] * (1 - u) + values[i + 1] * u) * (1 - v) +
    (values[i + STRIDE] * (1 - u) + values[i + STRIDE + 1] * u) * v;
}

/** Only disturbed patches need storage. Border samples belong to both adjoining tiles. */
export class SnowPack {
  private readonly tiles = new Map<number, SnowTile>();
  private lastPruned = -Infinity;
  private marks: SnowCut[] = [];

  private tile(x: number, z: number): SnowTile | undefined {
    return this.tiles.get(key(x, z));
  }

  sample(x: number, z: number, field: 'displacement' | 'packed'): number {
    const tx = Math.floor(x / TILE);
    const tz = Math.floor(z / TILE);
    const tile = this.tile(tx, tz);
    if (!tile) return 0;
    return interpolate(tile[field], (x - tx * TILE) / SPACING, (z - tz * TILE) / SPACING);
  }

  mark(cut: SnowCut): void {
    this.marks.push(cut);
  }

  /** Hands over the marks made since the last call. */
  takeMarks(): SnowCut[] {
    const marks = this.marks;
    this.marks = [];
    return marks;
  }

  cut(x: number, z: number, heading: number, width: number, depth: number, outside: number): void {
    const radius = width + BANK_WIDTH;
    const sin = Math.sin(heading);
    const cos = Math.cos(heading);
    for (let tz = Math.floor((z - radius) / TILE); tz <= Math.floor((z + radius) / TILE); tz++) {
      for (let tx = Math.floor((x - radius) / TILE); tx <= Math.floor((x + radius) / TILE); tx++) {
        const localX = x - tx * TILE;
        const localZ = z - tz * TILE;
        const left = Math.max(0, Math.ceil((localX - radius) / SPACING));
        const right = Math.min(DIVISIONS, Math.floor((localX + radius) / SPACING));
        const top = Math.max(0, Math.ceil((localZ - radius) / SPACING));
        const bottom = Math.min(DIVISIONS, Math.floor((localZ + radius) / SPACING));
        let tile = this.tile(tx, tz);
        for (let row = top; row <= bottom; row++) {
          for (let col = left; col <= right; col++) {
            const dx = col * SPACING - localX;
            const dz = row * SPACING - localZ;
            const along = (dx * sin + dz * cos) / (SPACING * 1.5);
            if (Math.abs(along) >= 1) continue;
            const across = dx * cos - dz * sin;
            const side = Math.abs(across);
            if (side >= radius) continue;
            if (!tile) {
              tile = new SnowTile();
              this.tiles.set(key(tx, tz), tile);
            }
            const index = row * STRIDE + col;
            const weight = 1 - along * along;
            const old = tile.displacement[index];
            if (side < width) {
              // Leave a flat board imprint with a short, steep bevel at each edge.
              const pressure = weight * Math.min(1, (1 - side / width) / (1 - CUT_FLOOR_SHARE));
              tile.displacement[index] = Math.min(old, -depth * pressure);
              tile.packed[index] = Math.max(tile.packed[index], COMPACTION * pressure);
            } else if (old >= 0) {
              // Use a peak envelope rather than accumulating once per physics tick.
              const lip = 1 - Math.abs(2 * (side - width) / BANK_WIDTH - 1);
              const bank = depth * (.54 + Math.sign(across) * outside * .36);
              tile.displacement[index] = Math.max(old, Math.min(MAX_BANK, bank * lip * weight));
            }
          }
        }
      }
    }
  }

  prune(minZ: number): void {
    const row = Math.floor(minZ / TILE);
    if (row <= this.lastPruned) return;
    this.lastPruned = row;
    for (const id of this.tiles.keys()) if (id < key(-32768, row)) this.tiles.delete(id);
  }
}
