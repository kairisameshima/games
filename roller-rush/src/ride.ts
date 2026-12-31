/** How she gets along: on her skates, on a skateboard, or on foot. */
export const RIDES = ['skates', 'board', 'parkour'] as const
export type Ride = (typeof RIDES)[number]
export const RIDE_NAMES: Readonly<Record<Ride, string>> = { skates: 'Skates', board: 'Board', parkour: 'Parkour' }

/** What the game calls things that she rolls along on wheels and runs along on foot. */
const ROLLING = { grind: 'Rail grind!', ride: 'Wall ride!', ontoRail: 'Jump to grind', ontoWall: 'Ride the wall', missedWall: 'Steer into the wall to ride across' }
const RUNNING: typeof ROLLING = { grind: 'Rail run!', ride: 'Wall run!', ontoRail: 'Jump to the rail', ontoWall: 'Run up the wall', missedWall: 'Steer into the wall to run across' }
export const WORDS: Readonly<Record<Ride, typeof ROLLING>> = { skates: ROLLING, board: ROLLING, parkour: RUNNING }
