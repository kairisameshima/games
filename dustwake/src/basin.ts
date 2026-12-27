import type { LandmarkKind } from './landmarks.ts'

export type Point = { x: number; z: number }
export type Threat = 'raider' | 'patrol'
export type Device = 'motor' | 'lens' | 'relay' | 'cell'
export type Site = Point & {
  name: string
  kind: LandmarkKind
  angle: number
  description: string
  loot?: Device
  threat?: Threat
  recording?: string
}

export const sites: Site[] = [
  {
    name: 'The Petrel', kind: 'freighter', x: 80, z: -125, angle: -.65, loot: 'motor',
    description: 'A mail ship on its belly. The aft winch still has power.',
    recording: 'Eight hundred letters, all addressed to the same house. It was the only one with a roof after the storm.',
  },
  {
    name: 'Glass Meridian', kind: 'observatory', x: -85, z: -204, angle: -.35, loot: 'lens', threat: 'raider',
    description: 'A broken star dial. Kite sails circle behind the rim.',
    recording: 'The old astronomers kept a spare sky on glass plates. Turn one against the sun and the stars come out at noon.',
  },
  {
    name: 'Nine Winds', kind: 'turbine', x: 295, z: 49, angle: 1.9, loot: 'cell', threat: 'patrol',
    description: 'A power bank under a fallen blade. Patrol boots in the lee.',
    recording: 'This fan ran the laundry for a thousand people. There is still a red sock in the intake.',
  },
  {
    name: 'Salt Arcade', kind: 'aqueduct', x: -238, z: 6, angle: 1.2, loot: 'relay',
    description: 'A dry canal and an intact keeper’s booth under the arch.',
    recording: 'We found a tide mark at shoulder height. For a moment I could smell rain.',
  },
  {
    name: 'Copper Quay', kind: 'market', x: 27, z: 176, angle: .25,
    description: 'The local exchange. Dock here for a 25% bonus on sales and free hull work.',
  },
  {
    name: 'Lantern Spire', kind: 'beacon', x: -367, z: -410, angle: -.63,
    description: 'The basin’s last lighthouse. Bring three sky charts from the field to relight it.',
  },
  {
    name: 'The Long Mile', kind: 'freighter', x: -453, z: 241, angle: 1.62, loot: 'cell', threat: 'raider',
    description: 'A long-haul ferry buried to the promenade. Kite lines snag the mast.',
    recording: 'Every bunk has a tiny window facing west. On the last crossing, no one wanted to miss the coast.',
  },
  {
    name: 'Twin Measures', kind: 'observatory', x: 206, z: 390, angle: 1.1, loot: 'lens',
    description: 'A lunar survey station. Dust has sealed the optics away from the wind.',
    recording: 'A child drew another moon on the survey chart. The captain logged it as an island.',
  },
  {
    name: 'Blue Sluice', kind: 'aqueduct', x: 436, z: -311, angle: .98, loot: 'relay', threat: 'patrol',
    description: 'Floodgates with a live transmitter. The patrol is listening.',
    recording: 'A brass sign reads: OPEN ONLY WHEN THE FISH RETURN. We left the gates shut.',
  },
  {
    name: 'The Whistler', kind: 'turbine', x: -191, z: 455, angle: -.9, loot: 'motor', threat: 'raider',
    description: 'A generator that whistles in the wind. Sails on the ridge.',
    recording: 'At dusk the tower whistles the same note as the kettle in our galley. All three of us went to put the tea on.',
  },
  {
    name: 'Cold Lantern', kind: 'observatory', x: 31, z: -531, angle: .26, loot: 'lens', threat: 'patrol',
    description: 'An orbital tracking ring. A patrol is taking inventory.',
    recording: 'The log ends the day the lighthouse went dark. The last entry is a bearing, pointed right back at home.',
  },
  {
    name: 'Larkspur', kind: 'freighter', x: 519, z: 211, angle: -1.96, loot: 'relay', threat: 'raider',
    description: 'A grounded seed vault. Lookouts have marked the loading bay.',
    recording: 'One seed was sprouting in the damp foam of its case. Nori has given it the best window on the bridge.',
  },
]

export const market = sites.findIndex(site => site.kind === 'market')
export const spire = sites.findIndex(site => site.kind === 'beacon')
export const basinRadius = 670
export const dockingRange = 38
export const tau = Math.PI * 2
export const radians = Math.PI / 180
export const clamp = (value: number, low: number, high: number): number => Math.min(high, Math.max(low, value))
export const distance = (a: Point, b: Point): number => Math.hypot(a.x - b.x, a.z - b.z)
export const bearing = (a: Point, b: Point): number => Math.atan2(b.x - a.x, a.z - b.z)
export const angleDelta = (a: number, b: number): number => Math.atan2(Math.sin(b - a), Math.cos(b - a))
export const degrees = (angle: number): string => String((Math.round(angle / radians) % 360 + 360) % 360).padStart(3, '0') + '°'
export const stopRadius = (site: Site): number => site.kind === 'market' ? 32 : 29
export const offset = (from: Point, angle: number, length: number): Point => ({ x: from.x + Math.sin(angle) * length, z: from.z - Math.cos(angle) * length })

export function randomStream(seed: number): () => number {
  let state = seed
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

export function dockedAt(position: Point): number {
  return sites.findIndex(s => distance(position, s) <= dockingRange)
}

function clearPassage(from: Point, to: Point, destination: Site): boolean {
  const x = to.x - from.x
  const z = to.z - from.z
  const lengthSquared = x*x + z*z
  if (!lengthSquared) return true
  for (const site of sites) {
    if (site === destination) continue
    const dx = site.x - from.x
    const dz = site.z - from.z
    const t = clamp((dx*x + dz*z) / lengthSquared, 0, 1)
    if (t > 0 && Math.hypot(dx - x*t, dz - z*t) < stopRadius(site) + 1) return false
  }
  return true
}

// A visibility graph keeps the plotted line and pilot on the same side of a ruin.
export function course(from: Point, destination: Site): Point[] {
  if (distance(from, destination) <= dockingRange) return []
  if (clearPassage(from, destination, destination)) return [destination]
  const nodes: Point[] = [from, destination]
  for (const site of sites) {
    if (site === destination) continue
    for (let i = 0; i < 8; i++) nodes.push(offset(site, i*tau/8, stopRadius(site) + 9))
  }
  const cost = nodes.map(() => Infinity)
  const previous = new Int16Array(nodes.length)
  const visited = new Set<number>()
  cost[0] = 0
  while (!visited.has(1)) {
    let best = -1
    let score = Infinity
    for (let i = 0; i < nodes.length; i++) {
      if (visited.has(i)) continue
      const estimate = cost[i] + distance(nodes[i], destination)
      if (estimate < score) {
        best = i
        score = estimate
      }
    }
    if (best < 0) throw new Error('No passage through basin')
    visited.add(best)
    for (let i = 1; i < nodes.length; i++) {
      if (visited.has(i)) continue
      const via = cost[best] + distance(nodes[best], nodes[i])
      if (via < cost[i] && clearPassage(nodes[best], nodes[i], destination)) {
        cost[i] = via
        previous[i] = best
      }
    }
  }
  const path: Point[] = []
  for (let i = 1; i; i = previous[i]) path.unshift(nodes[i])
  return path
}

export function routeLength(from: Point, path: Point[]): number {
  let length = 0
  for (const point of path) {
    length += distance(from, point)
    from = point
  }
  return Math.max(0, length - 34)
}
