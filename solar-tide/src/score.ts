export interface Entry {
  id: string
  initials: string
  score: number
}

export const boardSize = 10
// Even at continuous boost, the shortest path through all 16 rings takes over 15 seconds.
const minimumTenths = 150

export function formatTime(tenths: number): string {
  return `${Math.floor(tenths/600)}:${String(Math.floor(tenths/10)%60).padStart(2,'0')}.${tenths%10}`
}

export function insertionRank(entries: Entry[], score: number): number {
  const slower = entries.findIndex(entry => entry.score > score)
  return slower < 0 ? entries.length : slower
}

export function validEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'string' && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value.id) &&
    'initials' in value && typeof value.initials === 'string' && /^[A-Z]{3}$/.test(value.initials) &&
    'score' in value && typeof value.score === 'number' && Number.isSafeInteger(value.score) && value.score >= minimumTenths
}
