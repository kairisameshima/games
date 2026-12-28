import * as T from 'three'
import { seeded } from './course.ts'

/** What the shader has to know about a point of a coral: metres it moves with the water, 0 at the foot and 1 where it grows, its pattern, and how open it lies to the light. */
type Traits = { sway: number; tip: number; pattern: number; open: number }
type Ring = { at: T.Vector3; radius: number } & Partial<Traits>

/** Drawn on by the shader. */
export const PATTERN = { plain: 0, polyps: 1, maze: 2, ribs: 3, leaf: 4, rings: 5 } as const

const TURN = Math.PI * 2
/** The angle at which leaves grow around a stem, which never lines up. */
const GOLDEN = 2.39996
const UP = new T.Vector3(0, 1, 0)

/** Collects the surface of one coral. */
class Sculpture {
  private readonly positions: number[] = []
  private readonly traits: number[] = []
  private readonly faces: number[] = []

  private point({ x, y, z }: T.Vector3, { sway = 0, tip = 0, pattern = 0, open = 1 }: Partial<Traits>): number {
    this.positions.push(x, y, z)
    this.traits.push(sway, tip, pattern, open)
    return this.positions.length / 3 - 1
  }

  /** A skin around rings of points. `waves` makes every other point of a ring stand out by that share. */
  tube(rings: readonly Ring[], sides: number, waves = 0): void {
    const across = new T.Vector3(), over = new T.Vector3(), direction = new T.Vector3(), at = new T.Vector3()
    let before = -1
    for (const [i, ring] of rings.entries()) {
      direction.subVectors(rings[Math.min(i + 1, rings.length - 1)].at, rings[Math.max(i - 1, 0)].at).normalize()
      // Where the skin turns back into the coral, a ring keeps facing up.
      if (Math.abs(direction.y) < 0.2 || direction.y < 0) direction.copy(UP)
      across.set(direction.y, -direction.x, 0).normalize()
      over.crossVectors(direction, across)
      const first = this.positions.length / 3
      for (let j = 0; j < sides; j++) {
        const angle = TURN * j / sides, radius = ring.radius * (1 + (j % 2 ? waves : -waves))
        this.point(at.copy(ring.at).addScaledVector(across, Math.cos(angle) * radius).addScaledVector(over, Math.sin(angle) * radius), ring)
      }
      if (before >= 0) {
        for (let j = 0; j < sides; j++) {
          const a = before + j, b = before + (j + 1) % sides, c = first + j, d = first + (j + 1) % sides
          this.faces.push(a, c, b, b, c, d)
        }
      }
      before = first
    }
  }

  /** A bent sheet. `place` gets how far across and up a point is, both from 0 to 1. */
  sheet(columns: number, rows: number, place: (across: number, up: number) => { at: T.Vector3 } & Partial<Traits>): void {
    const first = this.positions.length / 3
    for (let i = 0; i <= rows; i++) {
      for (let j = 0; j <= columns; j++) {
        const { at, ...traits } = place(j / columns, i / rows)
        this.point(at, traits)
      }
    }
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        const a = first + i * (columns + 1) + j, b = a + columns + 1
        this.faces.push(a, b, a + 1, a + 1, b, b + 1)
      }
    }
  }

  /** Half a ball, wider or flatter if asked. */
  dome(at: T.Vector3, radius: number, height: number, sides: number, rows: number, traits: Partial<Traits>, rough = 0, random: () => number = () => 0.5): void {
    const rings: Ring[] = []
    for (let i = 0; i <= rows; i++) {
      const angle = Math.PI / 2 * i / rows
      rings.push({
        at: new T.Vector3(at.x, at.y + Math.sin(angle) * height, at.z), radius: Math.max(0.004, Math.cos(angle) * radius * (1 + (random() - 0.5) * rough)),
        ...traits, tip: (traits.tip ?? 0.8) * (0.25 + 0.75 * i / rows), open: 0.35 + 0.65 * i / rows,
      })
    }
    this.tube(rings, sides)
  }

  finish(): T.BufferGeometry {
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('traits', new T.Float32BufferAttribute(this.traits, 4))
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(this.faces), 1))
    geometry.computeVertexNormals()
    return geometry
  }
}

/** A bush of branches that fork once and end in pale tips. */
function staghorn(random: () => number): T.BufferGeometry {
  const coral = new Sculpture(), polyps = PATTERN.polyps
  for (let i = 0; i < 11; i++) {
    const angle = i * GOLDEN, lean = 0.2 + 0.85 * (i / 11), long = 0.62 + 0.3 * random()
    const direction = new T.Vector3(Math.cos(angle) * lean, 1, Math.sin(angle) * lean).normalize()
    const foot = new T.Vector3(Math.cos(angle) * 0.12 * lean, -0.05, Math.sin(angle) * 0.12 * lean)
    const middle = foot.clone().addScaledVector(direction, long * 0.52), end = foot.clone().addScaledVector(direction, long).add(new T.Vector3(0, 0.1, 0))
    coral.tube([
      { at: foot, radius: 0.085, tip: 0, pattern: polyps, open: 0.25 }, { at: middle, radius: 0.062, tip: 0.55, pattern: polyps, open: 0.7 }, { at: end, radius: 0.014, tip: 1, pattern: polyps },
    ], 5)
    for (const side of [-1, 1]) {
      const out = new T.Vector3(Math.cos(angle + side * 1.1), 0.9, Math.sin(angle + side * 1.1)).normalize()
      const from = middle.clone().lerp(end, side < 0 ? 0 : 0.35)
      coral.tube([{ at: from, radius: 0.046, tip: 0.6, pattern: polyps, open: 0.75 }, { at: from.clone().addScaledVector(out, 0.2 + 0.14 * random()), radius: 0.012, tip: 1, pattern: polyps }], 4)
    }
  }
  return coral.finish()
}

/** Wide plates on one stem, one above the other. */
function table(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (const [i, { height, wide }] of [{ height: 0.36, wide: 0.72 }, { height: 0.62, wide: 0.52 }, { height: 0.84, wide: 0.34 }].entries()) {
    const x = (random() - 0.5) * 0.3 * i, z = (random() - 0.5) * 0.3 * i, below = i ? height - 0.24 : -0.05
    coral.tube([
      { at: new T.Vector3(x * 0.6, below, z * 0.6), radius: 0.13, tip: 0, open: 0.25 }, { at: new T.Vector3(x, height - 0.09, z), radius: 0.16, tip: 0.15, open: 0.3 },
      { at: new T.Vector3(x, height, z), radius: wide, tip: 1, pattern: PATTERN.polyps }, { at: new T.Vector3(x, height + 0.035, z), radius: wide * 0.94, tip: 0.86, pattern: PATTERN.polyps },
      { at: new T.Vector3(x, height + 0.01, z), radius: 0.01, tip: 0.5, pattern: PATTERN.polyps, open: 0.85 },
    ], 13, 0.045)
  }
  return coral.finish()
}

/** One big ball covered in winding furrows, with a small one leaning on it. */
function brain(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  coral.dome(new T.Vector3(0, -0.08, 0), 0.6, 0.62, 13, 5, { tip: 0.8, pattern: PATTERN.maze }, 0.08, random)
  coral.dome(new T.Vector3(0.55, -0.06, 0.2), 0.3, 0.32, 9, 3, { tip: 0.8, pattern: PATTERN.maze }, 0.08, random)
  return coral.finish()
}

/** Two flat fans that stand in the current. */
function fan(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (const { x, z, tall, lean } of [{ x: -0.12, z: 0, tall: 1.15, lean: -0.16 }, { x: 0.34, z: 0.16, tall: 0.8, lean: 0.34 }]) {
    const bend = 0.1 + 0.08 * random()
    coral.sheet(11, 4, (across, up) => {
      const angle = (across - 0.5) * 2.5 + lean, long = tall * up * (0.78 + 0.22 * Math.cos((across - 0.5) * 3) + 0.055 * Math.sin(across * 34) * up)
      return {
        at: new T.Vector3(x + Math.sin(angle) * long, Math.cos(angle) * long * 0.92 + 0.02, z + bend * Math.sin(across * 9) * up),
        sway: 0.05 * up * up, tip: 0.15 + 0.85 * up, pattern: PATTERN.ribs, open: 0.45 + 0.55 * up,
      }
    })
  }
  return coral.finish()
}

/** A group of open pipes. */
function pipes(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (let i = 0; i < 6; i++) {
    const angle = i * GOLDEN, out = i ? 0.17 + 0.09 * random() : 0, height = (i ? 0.45 + 0.4 * random() : 1), wide = 0.085 + 0.03 * random()
    const foot = new T.Vector3(Math.cos(angle) * out, -0.05, Math.sin(angle) * out), top = new T.Vector3(foot.x * 1.7, height, foot.z * 1.7)
    const inside = top.clone().add(new T.Vector3(0, -0.2, 0))
    coral.tube([
      { at: foot, radius: wide * 0.8, tip: 0, open: 0.25 }, { at: foot.clone().lerp(top, 0.55), radius: wide * 1.05, tip: 0.5, open: 0.8 }, { at: top, radius: wide * 1.25, tip: 1 },
      { at: top, radius: wide * 0.85, tip: 0.9, open: 0.7 }, { at: inside, radius: wide * 0.6, tip: 0, open: 0.05 },
    ], 7)
  }
  return coral.finish()
}

/** A ribbed barrel that a diver could sit in. */
function barrel(): T.BufferGeometry {
  const coral = new Sculpture(), polyps = PATTERN.polyps
  coral.tube([
    { at: new T.Vector3(0, -0.08, 0), radius: 0.34, tip: 0, pattern: polyps, open: 0.25 }, { at: new T.Vector3(0, 0.42, 0), radius: 0.52, tip: 0.45, pattern: polyps, open: 0.75 },
    { at: new T.Vector3(0, 0.92, 0), radius: 0.45, tip: 0.95, pattern: polyps }, { at: new T.Vector3(0, 0.95, 0), radius: 0.33, tip: 1, pattern: polyps, open: 0.8 },
    { at: new T.Vector3(0, 0.5, 0), radius: 0.24, tip: 0, open: 0.04 },
  ], 18, 0.07)
  return coral.finish()
}

/** Soft mushrooms with folded hats. */
function mushrooms(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (const { x, z, height, wide } of [{ x: 0, z: 0, height: 0.62, wide: 0.42 }, { x: 0.44, z: 0.16, height: 0.4, wide: 0.3 }, { x: -0.36, z: 0.26, height: 0.32, wide: 0.27 }]) {
    const top = new T.Vector3(x + 0.05 * random(), height, z), sway = 0.035 * height
    coral.tube([
      { at: new T.Vector3(x, -0.05, z), radius: 0.12, tip: 0, open: 0.25 }, { at: new T.Vector3(x, height * 0.72, z), radius: 0.1, tip: 0.3, open: 0.3, sway },
      { at: top, radius: wide, tip: 0.95, pattern: PATTERN.polyps, sway }, { at: top.clone().add(new T.Vector3(0, 0.07, 0)), radius: wide * 0.8, tip: 0.75, pattern: PATTERN.polyps, sway },
      { at: top.clone().add(new T.Vector3(0, 0.02, 0)), radius: 0.02, tip: 0.5, pattern: PATTERN.polyps, open: 0.8, sway },
    ], 11, 0.09)
  }
  return coral.finish()
}

/** A cushion of arms that never stand still. */
function anemone(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  coral.dome(new T.Vector3(0, -0.05, 0), 0.36, 0.3, 9, 2, { tip: 0.2 })
  for (let i = 0; i < 24; i++) {
    const angle = i * GOLDEN, out = Math.sqrt((i + 0.5) / 24), long = 0.4 + 0.16 * random()
    const direction = new T.Vector3(Math.cos(angle) * out, 1.15 - 0.6 * out, Math.sin(angle) * out).normalize()
    const foot = new T.Vector3(Math.cos(angle) * out * 0.3, 0.24 - 0.14 * out, Math.sin(angle) * out * 0.3)
    coral.tube([
      { at: foot, radius: 0.042, tip: 0.35, open: 0.4 }, { at: foot.clone().addScaledVector(direction, long * 0.6).add(new T.Vector3(0, 0.05, 0)), radius: 0.036, tip: 0.7, sway: 0.05, open: 0.85 },
      { at: foot.clone().addScaledVector(direction, long).add(new T.Vector3(0, 0.12, 0)), radius: 0.03, tip: 1, sway: 0.12 },
    ], 4)
  }
  return coral.finish()
}

/** Thin rods, taller than a person. */
function whips(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (let i = 0; i < 8; i++) {
    const angle = i * GOLDEN, out = 0.2 + 0.16 * random(), height = 1.5 + 0.9 * random(), lean = 0.18 + 0.22 * random()
    coral.tube([0, 0.33, 0.66, 1].map(up => ({
      at: new T.Vector3(Math.cos(angle) * (out + lean * up * up), height * up - 0.05, Math.sin(angle) * (out + lean * up * up)),
      radius: 0.03 - 0.014 * up, tip: 0.1 + 0.9 * up, sway: 0.16 * up * up, open: 0.4 + 0.6 * up,
    })), 4)
  }
  return coral.finish()
}

/** Leaves of stone, layered like a rose. */
function plates(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (let i = 0; i < 6; i++) {
    const turn = i * GOLDEN, wide = 0.75 - 0.07 * i, low = 0.05 + 0.11 * i, rise = 0.16 + 0.05 * i, phase = random() * TURN
    coral.sheet(8, 2, (across, up) => {
      const angle = turn + (across - 0.5) * 2.9, out = 0.08 + wide * up * (1 + 0.07 * Math.sin(across * 17 + phase))
      return {
        at: new T.Vector3(Math.cos(angle) * out, low + rise * up ** 1.6 + 0.05 * up * Math.sin(across * 13 + phase), Math.sin(angle) * out),
        tip: 0.2 + 0.8 * up, pattern: PATTERN.rings, open: 0.35 + 0.65 * up,
      }
    })
  }
  return coral.finish()
}

/** Round lumps grown together. */
function pillows(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (let i = 0; i < 6; i++) {
    const angle = i * GOLDEN, out = i ? 0.28 + 0.16 * random() : 0, wide = i ? 0.2 + 0.12 * random() : 0.38
    coral.dome(new T.Vector3(Math.cos(angle) * out, -0.06, Math.sin(angle) * out), wide, wide * 1.25, 8, 3, { tip: 0.85, pattern: PATTERN.polyps }, 0.1, random)
  }
  return coral.finish()
}

/** Long ribbons that reach for the light. */
function kelp(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (let i = 0; i < 9; i++) {
    const angle = i * GOLDEN, out = 0.12 + 0.45 * random(), height = 3.6 + 3.6 * random(), turn = random() * TURN
    const foot = new T.Vector3(Math.cos(angle) * out, -0.1, Math.sin(angle) * out)
    coral.sheet(1, 13, (across, up) => {
      // Its edges ripple against each other.
      const twist = turn + up * 4.4, wide = (across - 0.5) * (0.23 + 0.07 * Math.sin(up * 38 + across * 4)) * Math.sin(Math.PI * Math.min(0.97, 0.12 + up * 0.88)) ** 0.5
      return {
        at: new T.Vector3(foot.x + Math.cos(twist) * wide + 0.3 * Math.sin(up * 5 + turn), foot.y + height * up, foot.z + Math.sin(twist) * wide + 0.3 * Math.cos(up * 4 + turn)),
        sway: 0.75 * up * up, tip: 0.2 + 0.75 * up, pattern: PATTERN.leaf, open: 0.4 + 0.6 * up,
      }
    })
  }
  return coral.finish()
}

/** A tuft of sea grass. */
function grass(random: () => number): T.BufferGeometry {
  const coral = new Sculpture()
  for (let i = 0; i < 16; i++) {
    const angle = i * GOLDEN, out = 0.34 * Math.sqrt((i + 0.5) / 16), height = 0.55 + 0.5 * random(), turn = random() * TURN, lean = 0.12 + 0.2 * random()
    coral.sheet(1, 3, (across, up) => ({
      at: new T.Vector3(Math.cos(angle) * (out + lean * up * up) + Math.cos(turn) * (across - 0.5) * 0.075 * (1 - up * 0.85), height * up - 0.04, Math.sin(angle) * (out + lean * up * up) + Math.sin(turn) * (across - 0.5) * 0.075 * (1 - up * 0.85)),
      sway: 0.1 * up * up, tip: 0.15 + 0.75 * up, pattern: PATTERN.leaf, open: 0.35 + 0.65 * up,
    }))
  }
  return coral.finish()
}

const SHAPES = { staghorn, table, brain, fan, pipes, barrel, mushrooms, anemone, whips, plates, pillows, kelp, grass } as const
export type Coral = keyof typeof SHAPES
export const CORALS = Object.keys(SHAPES) as readonly Coral[]

/** The shape of a coral, about a metre across. Kelp is as tall as a house. */
export function grow(coral: Coral): T.BufferGeometry {
  return SHAPES[coral](seeded(CORALS.indexOf(coral) * 977 + 5))
}
