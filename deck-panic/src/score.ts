export interface Entry {
  id: string
  initials: string
  score: number
}

export const boardSize = 10
// Every hit in the current five stops, with an uninterrupted combo.
const perfectScore = 38050

export function validEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null &&
    'id' in value && typeof value.id === 'string' && /^[a-f0-9-]{36}$/.test(value.id) &&
    'initials' in value && typeof value.initials === 'string' && /^[A-Z]{3}$/.test(value.initials) &&
    'score' in value && typeof value.score === 'number' && value.score >= 100 &&
    value.score <= perfectScore && value.score % 50 === 0
}
