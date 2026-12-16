export interface Entry {
  id: string
  initials: string
  score: number
}

export const boardSize = 10
const runId = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/

export function validEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'string' && runId.test(value.id) &&
    'initials' in value && typeof value.initials === 'string' && /^[A-Z]{3}$/.test(value.initials) &&
    'score' in value && typeof value.score === 'number' && Number.isSafeInteger(value.score) && value.score > 0
}

export function insertionRank(entries: readonly Entry[], score: number): number {
  const lower = entries.findIndex(entry => entry.score < score)
  return lower < 0 ? entries.length : lower
}
