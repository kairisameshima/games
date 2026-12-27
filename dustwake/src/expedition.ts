import { angleDelta, basinRadius, bearing, clamp, course, distance, dockedAt, offset, radians, sites, spire, stopRadius } from './basin.ts'
import type { Point, Threat } from './basin.ts'
import type { Cue } from './audio.ts'
import { collect, expeditionGoal, topSpeed } from './workshop.ts'
import type { Logbook } from './workshop.ts'

export type Controls = { steer: number; throttle: number; brake: boolean }
export type Phase = 'drive' | 'scope' | 'outbound' | 'excavate' | 'defend' | 'return' | 'ignite'
export type Opponent = Point & {
  kind: Threat
  index: number
  health: number
  maxHealth: number
  angle: number
  range: number
  reload: number
  sinceShot: number
  struck: number
  escaped: number
}
export type Signal = { cue: Cue; point?: Point; shooter?: Opponent }
export const fieldSeconds = 5
export const scanSeconds = 1.15
export const shieldSeconds = 2.6
export const shieldInterval = 6
export const pulseInterval = .38
export const beaconSeconds = 7
const parkingDistance = 34
const approach = (value: number, goal: number, change: number): number => value + clamp(goal-value, -change, change)

export class Expedition {
  book: Logbook
  phase: Phase = 'drive'
  elapsed = 0
  time = 0
  speed = 0
  turnRate = 0
  destination = -1
  waypoints: Point[] = []
  scope = 0
  scopeGoal: number | null = null
  contact = -1
  focus = 0
  field = -1
  deep = false
  defeated = false
  opponents: Opponent[] = []
  shield = 0
  cooldown = 0
  hit = 0
  receipt = false
  celebration = false
  dirty = false
  signals: Signal[] = []
  message = ''
  messageUntil = 0

  constructor(book: Logbook) {
    this.book = book
  }

  notify(message: string, seconds = 3): void {
    this.message = message
    this.messageUntil = this.time + seconds
  }

  private change(phase: Phase): void {
    this.phase = phase
    this.elapsed = 0
  }

  private markFound(index: number): void {
    if (this.book.found.includes(index)) return
    this.book.found.push(index)
    this.dirty = true
    this.signals.push({ cue: 'contact' })
  }

  stop(): void {
    if (this.destination !== -1 || Math.abs(this.speed) > .5) this.signals.push({ cue: 'brake' })
    this.speed = this.turnRate = 0
    this.destination = -1
    this.waypoints = []
    this.dirty = true
  }

  sail(index: number): void {
    if (this.phase !== 'drive' || !this.book.found.includes(index)) return
    this.waypoints = course(this.book, sites[index])
    if (!this.waypoints.length) return
    this.destination = index
    this.signals.push({ cue: 'depart' })
    this.messageUntil = 0
  }

  scan(): void {
    if (this.phase !== 'drive') return
    this.stop()
    this.change('scope')
    this.contact = -1
    this.focus = 0
    const nearest = this.scopeOptions().sort((a,b) => distance(this.book,sites[a]) - distance(this.book,sites[b]))[0]
    this.scope = nearest === undefined ? this.book.heading : bearing(this.book, sites[nearest])
    this.scopeGoal = null
    this.signals.push({ cue: 'scan' })
  }

  leaveScope(): void {
    if (this.phase === 'scope') this.change('drive')
  }

  private scopeOptions(): number[] {
    const options = sites.map((_, i) => i).filter(i => !this.book.cleared.includes(i) && i !== dockedAt(this.book))
    const unknown = options.filter(i => !this.book.found.includes(i))
    return unknown.length ? unknown : options
  }

  seek(direction: number): void {
    const start = this.scopeGoal ?? this.scope
    let best = Infinity
    let next = start
    for (const i of this.scopeOptions()) {
      const angle = bearing(this.book, sites[i])
      let diff = direction*angleDelta(start, angle)
      if (diff < .002) diff += Math.PI*2
      if (diff < best) {
        best = diff
        next = angle
      }
    }
    this.scopeGoal = next
    this.signals.push({ cue: 'scan' })
  }

  private survey(dt: number, steer: number): void {
    if (steer) {
      this.scopeGoal = null
      this.scope += steer * dt * .72
    }
    if (this.scopeGoal !== null) {
      const diff = angleDelta(this.scope, this.scopeGoal)
      this.scope += clamp(diff, -dt*2.25, dt*2.25)
      if (Math.abs(diff) < .003) this.scopeGoal = null
    }
    let target = -1
    let closest = 4*radians
    for (let i = 0; i < sites.length; i++) {
      if (this.book.cleared.includes(i) || dockedAt(this.book) === i) continue
      const delta = Math.abs(angleDelta(this.scope, bearing(this.book, sites[i])))
      if (delta >= closest) continue
      target = i
      closest = delta
    }
    if (target !== this.contact) this.focus = 0
    this.contact = target
    if (target < 0 || this.scopeGoal !== null) return
    this.focus = this.book.found.includes(target) ? 1 : Math.min(1, this.focus + dt/scanSeconds)
    if (this.focus >= 1) this.markFound(target)
  }

  private drive(dt: number, controls: Controls): void {
    let throttle = controls.throttle
    let steer = controls.steer
    if ((throttle || steer || controls.brake) && this.destination !== -1) {
      this.destination = -1
      this.waypoints.length = 0
      this.notify('Manual control', 1.6)
    }
    const book = this.book
    const maxSpeed = topSpeed(book)
    let maxTurn = .64
    if (this.destination !== -1) {
      const target = sites[this.destination]
      const remaining = distance(book, target) - parkingDistance
      if (remaining <= .4) {
        this.stop()
        this.notify(`Parked at ${target.name}`)
        return
      }
      if (this.waypoints.length > 1 && distance(book, this.waypoints[0]) < 1.5) this.waypoints.shift()
      const next = this.waypoints[0]
      const diff = angleDelta(book.heading, bearing(book,next))
      maxTurn = .96
      steer = clamp(diff*2.7, -1, 1)
      const space = this.waypoints.length === 1 ? remaining : distance(book,next)
      throttle = Math.min(1, Math.sqrt(space*10)/maxSpeed) * clamp(1.15 - Math.abs(diff)*1.3, 0, 1)
    }
    const goal = throttle*maxSpeed*(throttle < 0 ? .46 : 1)
    this.speed = approach(this.speed, goal, dt*(controls.brake ? 15 : Math.abs(goal) < Math.abs(this.speed) ? 6 : 3.9))
    this.turnRate = approach(this.turnRate, steer*maxTurn, 2.2*dt)
    if (!this.speed && !this.turnRate) return
    book.heading += this.turnRate*dt
    const x = book.x
    const z = book.z
    book.x += Math.sin(book.heading)*dt*this.speed
    book.z -= Math.cos(book.heading)*dt*this.speed
    const radius = Math.hypot(book.x, book.z)
    if (radius > basinRadius) {
      book.x *= basinRadius/radius
      book.z *= basinRadius/radius
      this.notify('Basin edge · turn inland', 1.5)
    }
    for (let i = 0; i < sites.length; i++) {
      const site = sites[i]
      const range = distance(book,site)
      if (range <= 46) this.markFound(i)
      if (range >= stopRadius(site)) continue
      const safe = offset(site, bearing(site,book), stopRadius(site))
      book.x = safe.x
      book.z = safe.z
    }
    const travelled = Math.hypot(book.x-x, book.z-z)
    book.odometer += travelled
    if (travelled < Math.abs(this.speed)*dt*.01) this.speed = 0
    this.dirty = true
  }

  deploy(deep: boolean): void {
    const index = dockedAt(this.book)
    if (this.phase !== 'drive' || !sites[index]?.loot || this.book.cleared.includes(index)) return
    this.stop()
    this.field = index
    this.deep = deep
    this.defeated = false
    this.change('outbound')
    this.signals.push({ cue: 'deploy' })
  }

  private ambush(kind: Threat): void {
    const count = kind === 'raider' ? 3 : 4
    const direction = bearing(sites[this.field],this.book)
    this.opponents = Array.from({length: count}, (_, index) => {
      const angle = direction + (index/(count-1)-.5)*.88
      const range = 35 + index%2*4
      const health = kind === 'raider' ? 2 : 3
      return { ...offset(this.book,angle,range), index, kind, angle, range, health, maxHealth: health,
        reload: 3 + index*1.35, sinceShot: 3, struck: 0, escaped: 0 }
    })
    this.shield = this.cooldown = this.hit = 0
    this.change('defend')
    this.signals.push({ cue: 'warning' })
  }

  shoot(index: number): void {
    const target = this.opponents[index]
    if (this.phase !== 'defend' || !target || target.health <= 0 || this.cooldown > 0) return
    target.health = Math.max(0, target.health - 1 - this.book.mods.lens)
    target.struck = .28
    this.cooldown = pulseInterval
    this.signals.push({ cue: 'pulse', point: {x:target.x,z:target.z} })
    if (!target.health) this.signals.push({ cue: 'disable', point: target })
  }

  protect(): void {
    if (this.phase !== 'defend' || this.shield > 0) return
    this.shield = shieldInterval
    this.signals.push({ cue: 'shield' })
  }

  get protected(): boolean {
    return this.shield > shieldInterval - shieldSeconds
  }

  withdraw(): void {
    if (this.phase !== 'defend') return
    this.deep = false
    this.defeated = true
    this.recall()
  }

  private recall(): void {
    this.change('return')
    this.signals.push({ cue: 'haul' })
    this.opponents.length = 0
  }

  private defend(dt: number): void {
    this.cooldown = Math.max(0, this.cooldown-dt)
    this.shield = Math.max(0, this.shield-dt)
    this.hit = Math.max(0, this.hit-dt)
    let fighting = false
    for (const enemy of this.opponents) {
      const skiff = enemy.kind === 'raider'
      enemy.struck = Math.max(0,enemy.struck-dt)
      enemy.sinceShot += dt
      if (enemy.health > 0) {
        fighting = true
        enemy.range = Math.max(skiff ? 22 : 30,enemy.range - dt*(skiff ? 4.5 : 2.2))
        enemy.reload -= dt
        if (enemy.reload <= 0) {
          enemy.sinceShot = 0
          enemy.reload = skiff ? 5 : 5.8
          this.signals.push({cue:'enemy', point: {x:enemy.x,z:enemy.z}, shooter:enemy})
          if (!this.protected) {
            this.hit = .45
            this.signals.push({cue:'impact'})
            this.book.hull -= Math.round((skiff ? 9 : 12)*(1-this.book.mods.cell*.25))
            if (this.book.hull <= 0) {
              this.book.hull = 20
              this.withdraw()
              return
            }
          }
        }
      } else {
        enemy.escaped += dt
        enemy.range += dt*(skiff ? 12 : 6)
        if (enemy.escaped < .8) fighting = true
      }
      const angle = enemy.angle + (skiff ? Math.sin(this.elapsed*1.2 + enemy.index)*.06 : 0)
      enemy.x = this.book.x + Math.sin(angle)*enemy.range
      enemy.z = this.book.z - Math.cos(angle)*enemy.range
    }
    if (!fighting) {
      this.signals.push({cue:'clear'})
      this.recall()
    }
  }

  ignite(): void {
    if (this.phase !== 'drive' || dockedAt(this.book) !== spire || this.book.beacon || this.book.cleared.length < expeditionGoal) return
    this.stop()
    this.change('ignite')
    this.book.beacon = true
    this.signals.push({cue:'beacon'})
  }

  step(dt: number, controls: Controls): void {
    this.time += dt
    this.elapsed += dt
    switch (this.phase) {
      case 'drive': this.drive(dt,controls); break
      case 'scope': this.survey(dt,controls.steer); break
      case 'outbound':
        if (this.elapsed >= fieldSeconds) {
          this.change('excavate')
          this.signals.push({cue:'cut'})
        }
        break
      case 'excavate':
        if (this.elapsed >= 3.5) {
          const threat = sites[this.field].threat
          if (threat && this.deep) this.ambush(threat)
          else this.recall()
        }
        break
      case 'defend': this.defend(dt); break
      case 'return':
        if (this.elapsed >= fieldSeconds) {
          collect(this.book,this.field,this.deep)
          this.receipt = this.dirty = true
          this.change('drive')
          this.signals.push({cue:'haul'})
        }
        break
      case 'ignite':
        if (this.elapsed >= beaconSeconds) {
          this.change('drive')
          this.celebration = this.dirty = true
        }
    }
  }
}
