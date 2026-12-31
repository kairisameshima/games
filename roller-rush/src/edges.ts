import * as T from 'three'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR, type Gap } from './scenery.ts'

/** Metres of railing in one panel. */
const PANEL = 2
/** Metres that stay empty where a tunnel ends or begins. */
const MARGIN = 3
const LEFT = Math.PI / 2
const TOWARD_TRACK = -Math.PI / 2

type Side = -1 | 1
/** Puts a model beside or below the track. Its front faces the way that a `yaw` of 0 would show to whoever comes along. */
export type Put = (name: string, s: number, across: number, height: number, yaw: number) => void

/** What stands around the gaps in the track. Every string is the name of a model. */
export type Fittings = {
  /** Two metres of a railing, which is stretched to fit, and how many metres from the middle of the track it stands. */
  rail: string
  across: number
  /** At both ends of a railing. */
  post: string
  /** Hangs below the edge where the track goes on, this many metres below its surface, if there is room. */
  sign: string
  drop: number
  /** The sides on which there is ground to stand on. */
  sides: (gap: Gap) => readonly Side[]
  /** Whatever else belongs to a gap, and the most copies of it. */
  others?: Readonly<Record<string, number>>
  furnish?: (gap: Gap, put: Put) => void
}

/** Railings, posts and signs around every gap in the track. They are laid out with the course and not with the ground beside it. */
export class Edges {
  private readonly stamps = new Map<string, Stamp>()
  private readonly fittings: Fittings
  private laid = ''

  constructor(kit: Kit, root: T.Object3D, fittings: Fittings) {
    this.fittings = fittings
    const { rail, post, sign, others } = fittings
    for (const [name, limit] of Object.entries({ [rail]: 420, [post]: 100, [sign]: 26, ...others })) this.stamps.set(name, new Stamp(kit.asset(name), limit, root))
  }

  /** `start` is where the ground that is laid out begins, and `nearEnd` how far it has full detail. */
  update(gaps: readonly Gap[], start: number, nearEnd: number, { from, to }: Stretch): void {
    const laid = `${from} ${start} ${gaps.map(gap => gap.from.toFixed(1)).join()}`
    if (laid === this.laid) return
    this.laid = laid
    for (const stamp of this.stamps.values()) stamp.clear()
    const { rail, across, post, sign, drop, sides, furnish } = this.fittings
    const turn = new T.Quaternion(), up = new T.Vector3(0, 1, 0), size = new T.Vector3(1, 1, 1)
    const put: Put = (name, s, aside, height, yaw) => {
      // A gap can be longer than what is kept behind her.
      if (s < start) return
      turn.setFromAxisAngle(up, heading(s) + yaw)
      this.stamps.get(name)!.add(new T.Matrix4().compose(new T.Vector3(center(s) + aside, height, -s), turn, size), s > nearEnd)
    }
    for (const gap of gaps) {
      if (gap.to < start || gap.from < from + MARGIN || gap.to > to - MARGIN) continue
      const length = gap.to - gap.from, panels = Math.max(1, Math.round(length / PANEL))
      for (const side of sides(gap)) {
        // The wall that she rides stands where the railing would be.
        if (gap.wall === side) continue
        const yaw = side > 0 ? TOWARD_TRACK : LEFT
        size.x = length / panels / PANEL
        for (let i = 0; i < panels; i++) put(rail, gap.from + (i + 0.5) * length / panels, side * across, FLOOR, yaw)
        size.x = 1
        for (const s of [gap.from - 0.1, gap.to + 0.1]) put(post, s, side * across, FLOOR, yaw)
      }
      if (!gap.tight) put(sign, gap.to - 0.1, 0, gap.height - drop, 0)
      furnish?.(gap, put)
    }
    for (const stamp of this.stamps.values()) stamp.commit()
  }
}
