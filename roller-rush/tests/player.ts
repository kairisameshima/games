import { openingAt } from '../src/course.ts'
import type { Run } from '../src/run.ts'

/** Seconds before an obstacle, an edge or a wall at which she acts, and between a jump and the flip that makes it longer. */
const DODGE = 0.38
const EDGE = 0.17
const LINE_UP = 1.3
const FLIP = 0.43

/** Plays a run like somebody who knows every move and is never early or late. */
export class Player {
  private dodged = -1
  private crossed = -1
  private flipAt = Infinity

  /** Call before every step of the run. */
  act(run: Run): void {
    if (run.riding) return
    this.dodge(run)
    this.cross(run)
    if (run.elapsed < this.flipAt) return
    this.flipAt = Infinity
    run.jump()
  }

  private dodge(run: Run): void {
    const hazard = run.course.hazards.find(({ x, half, lane, span }) => x - half > run.x && Math.abs(lane - run.targetLane) < span / 2)
    if (!hazard || hazard.x === this.dodged || hazard.x - hazard.half - run.x > run.speed * DODGE) return
    // Nothing but the ground can be jumped from without wasting the flip.
    if (hazard.kind === 'barrier' && !run.grounded) return
    this.dodged = hazard.x
    if (hazard.kind === 'wall') this.changeTo(run, openingAt(run.course.hazards, hazard.x))
    else if (hazard.kind === 'barrier') run.jump()
    else {
      run.slide(true)
      run.slide(false)
    }
  }

  private cross(run: Run): void {
    const { rails, boards, decks } = run.course
    if (run.grinding) {
      const here = rails.find(({ lane, start, end }) => lane === run.targetLane && run.x >= start && run.x <= end)
      const side = ([-1, 1] as const).find(direction => here && (run.railBeside(direction)?.end ?? 0) > here.end + run.speed * 0.2)
      if (side) run.steer(side)
      return
    }
    const deck = decks.find(({ end }) => end > run.x)!, left = (deck.end - run.x) / run.speed
    const board = deck.exit === 'board' ? boards.find(({ start, end }) => start < deck.end && end > deck.end) : undefined
    const rail = deck.exit === 'rails' || deck.exit === 'loop' ? rails.find(({ start }) => start > deck.end) : undefined
    const goal = board?.side ?? rail?.lane
    if (goal !== undefined && left < LINE_UP && run.targetLane !== goal && !run.course.hazards.some(({ x }) => x > run.x && x < deck.end)) this.changeTo(run, goal)
    if (board) {
      if (run.x > board.start && run.targetLane === board.side) run.steer(board.side)
    } else if (!['ramp', 'pads', 'mega', 'helix', 'corkscrew'].includes(deck.exit) && deck.end !== this.crossed && left < EDGE) {
      this.crossed = deck.end
      run.jump()
      if (deck.exit === 'wide') this.flipAt = run.elapsed + FLIP
    }
  }

  private changeTo(run: Run, lane: number): void {
    while (run.targetLane !== lane) run.steer(lane > run.targetLane ? 1 : -1)
  }
}
