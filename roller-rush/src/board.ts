import { element } from './page.ts'
import { OUTFITS } from './outfits.ts'
import { VENUE_NAMES } from './route.ts'
import type { Score, Scores } from './scores.ts'

const PICTURES = import.meta.glob<string>('./assets/closet/*.webp', { eager: true, query: '?url', import: 'default' })

function row(entry: Score, rank: number): string {
  const outfit = OUTFITS.find(outfit => outfit.id === entry.outfit)!
  const picture = PICTURES[`./assets/closet/${outfit.id}.webp`]
  return `<b class="pos">${rank}</b><img alt="" src="${picture}"><span class="who"><b>${entry.initials}</b>${VENUE_NAMES[entry.venue]}, ${entry.distance.toLocaleString('en-US')} m</span>` +
    `<b class="score">${entry.score.toLocaleString('en-US')}</b>`
}

/** The ten best runs on this device. */
export class Board {
  private readonly panel = element('#board')
  private readonly list = element('#ranks')
  private readonly scores: Scores

  constructor(scores: Scores) {
    this.scores = scores
  }

  /** Redraws the list from what is on the board right now. */
  refresh(): void {
    const { entries } = this.scores
    this.panel.classList.toggle('empty', entries.length === 0)
    this.list.innerHTML = entries.map((entry, i) => `<li>${row(entry, i + 1)}</li>`).join('')
  }
}
