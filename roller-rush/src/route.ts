/** The places a run leads through, in the order they come. */
export const VENUES = ['pier', 'school', 'aquarium', 'brooklyn'] as const
export type Venue = (typeof VENUES)[number]
export const VENUE_NAMES: Readonly<Record<Venue, string>> = { pier: 'Boardwalk', school: 'School Festival', aquarium: 'Aquarium', brooklyn: 'Brooklyn' }

/** Whether a platform with palms stands on the sea side of the boardwalk there. They come in chunks of this many metres. */
export const BOARDWALK_CHUNK = 28
export function jettyAt(chunk: number): boolean {
  return ((chunk % 3) + 3) % 3 === 1
}

/** Metres along the course. Between two venues lies a tunnel, always at the same places. */
const FIRST_TUNNEL = 600
const TUNNEL_SPACING = 810
const TUNNEL_LENGTH = 46

/** Part of the course, in metres. */
export type Stretch = { from: number; to: number }

/** The tunnel at the end of a leg. Legs count from 0. */
export function tunnelAfter(leg: number): Stretch {
  const from = FIRST_TUNNEL + leg * TUNNEL_SPACING
  return { from, to: from + TUNNEL_LENGTH }
}

/** What a leg shows to both sides of the track. It starts well behind the starting line, or where a tunnel ends. */
export function legStretch(leg: number): Stretch {
  return { from: leg ? tunnelAfter(leg - 1).to : -80, to: tunnelAfter(leg).from }
}

/** The leg that a point of the course belongs to. A tunnel still belongs to the leg before it. */
export function legAt(s: number): number {
  return Math.max(0, Math.ceil((s - FIRST_TUNNEL - TUNNEL_LENGTH) / TUNNEL_SPACING))
}

export function venueOf(leg: number, first: Venue): Venue {
  return VENUES[(VENUES.indexOf(first) + leg) % VENUES.length]
}
