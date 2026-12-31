/** How she gets along: on her skates, on a skateboard, or on foot. */
export const RIDES = ['skates', 'board', 'parkour'] as const
export type Ride = (typeof RIDES)[number]
export const RIDE_NAMES: Readonly<Record<Ride, string>> = { skates: 'Skates', board: 'Board', parkour: 'Parkour' }
