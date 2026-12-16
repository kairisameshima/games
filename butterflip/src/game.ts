export const cakeRadius = 1.01
export const halfHeight = 0.135
export const panRadius = 1.65
export const rimHeight = 0.31
export const step = 1 / 240
export const golden = 0.68
export const burnt = 1.16
const gravity = 14
const raised = 0.94
const maxOffset = 0.31
const maxTilt = Math.PI / 7
const maxClosingSpeed = 5.5
const maxSlideSpeed = 2.3
const inertiaPerMass = cakeRadius ** 2 / 4 + halfHeight ** 2 / 3
export const minimumStroke = 0.1
const cookTime = [5.8, 4.6] as const

export type Phase = 'ready' | 'first' | 'air' | 'second' | 'served' | 'failed'
export type Fault = 'pale' | 'burnt' | 'short' | 'over' | 'hard' | 'edge' | 'miss'
export interface Stroke { x: number, y: number, seconds: number }
export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value))

export class Kitchen {
  phase: Phase = 'ready'
  fault: Fault | null = null
  streak = 0
  heat: [number, number] = [0.78, 0]
  elapsed = 0
  pan = { x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 }
  cake = { x: 0, y: halfHeight, vx: 0, vy: 0, angle: 0, spin: 0 }
  private lowering = 0
  private inContact = true

  get side(): 0 | 1 { return this.phase === 'second' || this.heat[1] > 0 ? 1 : 0 }
  get doneness(): number { return this.heat[this.side] }

  start(): void {
    if (this.phase !== 'served') this.streak = 0
    this.phase = 'first'
    this.fault = null
    this.elapsed = this.lowering = 0
    this.inContact = true
    this.heat = [0, 0]
    Object.assign(this.pan, { x: 0, y: 0, vx: 0, vy: 0, targetX: 0, targetY: 0 })
    Object.assign(this.cake, { x: 0, y: halfHeight, vx: 0, vy: 0, angle: 0, spin: 0 })
  }

  // Distances are fractions of the pan diameter. In flight, x is the latest drag delta.
  drag(stroke: Stroke): void {
    if (this.phase === 'first') {
      this.pan.targetX = clamp(stroke.x * 2, -0.8, 0.8)
      this.pan.targetY = clamp(stroke.y, 0, 0.25)
    } else if (this.phase === 'air') {
      this.pan.targetX = clamp(this.pan.targetX + stroke.x * 4, -1.9, 1.9)
      if (stroke.y < -0.045 && !this.lowering) {
        this.lowering = clamp(-stroke.y / stroke.seconds, 0.6, 2.6)
        this.pan.targetY = 0
      }
    }
  }

  release(stroke: Stroke): void {
    if (this.phase === 'second' && Math.hypot(stroke.x, stroke.y) < 0.05) {
      if (this.doneness < golden) return this.fail('pale')
      this.phase = 'served'
      this.elapsed = 0
      this.streak++
      return
    }
    if (this.phase !== 'first') return
    const pan = this.pan
    if (stroke.y < minimumStroke) {
      pan.targetX = pan.targetY = 0
      return
    }
    const speed = stroke.y / stroke.seconds
    const reach = stroke.y - 0.31
    const power = clamp(reach * (0.24 + Math.abs(reach) * 3.4) + (Math.min(speed, 3) - 1.55) * 0.031, -0.32, 0.42)
    // The rim gives an off-center impulse. Stronger strokes add both lift and torque.
    const cake = this.cake
    cake.vy = 8.18 + power * 3.2
    cake.vx = clamp(stroke.x * 5.2, -3.6, 3.6)
    cake.spin = 2.81 + power * 1.6
    pan.vy = cake.vy
    pan.targetY = raised
    pan.targetX = pan.x
    this.elapsed = 0
    this.inContact = false
    this.phase = 'air'
  }

  tick(dt: number): void {
    this.elapsed += dt
    if (this.phase === 'ready' || this.phase === 'served') return
    const { cake, pan } = this
    // Return to the burner slowly enough that friction can keep the catch in place.
    const response = this.phase === 'second' ? 2.8 : 20
    pan.vx += (response ** 2 * (pan.targetX - pan.x) - 2 * response * pan.vx) * dt
    pan.x += pan.vx * dt
    if (this.lowering && pan.y > 0) {
      const speed = 3.35 + 0.29 * this.lowering
      pan.vy = Math.max(-speed, pan.vy - 14 * dt)
      pan.y = Math.max(0, pan.y + pan.vy * dt)
      if (!pan.y) pan.vy = 0
    } else {
      pan.vy += (175 * (pan.targetY - pan.y) - 25 * pan.vy) * dt
      pan.y += pan.vy * dt
    }
    if (this.phase === 'first') {
      cake.x = pan.x
      cake.y = pan.y + halfHeight
    } else {
      this.moveCake(dt)
    }
    if (this.phase === 'failed' || !this.inContact) return
    this.heat[this.side] += dt / cookTime[this.side]
    if (this.doneness >= burnt) this.fail('burnt')
  }

  private moveCake(dt: number): void {
    const { cake, pan } = this
    cake.vy -= gravity * dt
    cake.x += cake.vx * dt
    cake.y += cake.vy * dt
    cake.angle += cake.spin * dt
    this.inContact = false
    if (this.fault === 'miss' || (this.phase === 'air' && cake.vy >= 0)) return

    const offset = Math.abs(cake.x - pan.x)
    const rim = offset + cakeRadius > panRadius - 0.1 ? rimHeight : 0
    const sin = Math.sin(cake.angle)
    const cos = Math.cos(cake.angle)
    const bottom = cake.y - Math.abs(cos) * halfHeight
    const floor = pan.y + rim
    if (bottom - cakeRadius * Math.abs(sin) > floor) return
    if (offset > panRadius) return this.fail('miss')
    if (this.phase === 'air') this.gradeLanding(offset)
    this.inContact = true

    // Impulses at the two ends of the tilted diameter transfer spin into lift and back.
    const restitution = this.fault ? 0.23 : 0.07
    for (let edge = -1; edge <= 1; edge += 2) {
      if (bottom + edge * cakeRadius * sin > floor) continue
      const lever = edge * cakeRadius * cos + Math.sign(cos) * halfHeight * sin
      const closing = pan.vy - cake.vy - lever * cake.spin
      if (closing <= 0) continue
      const impulse = (1 + restitution) * closing / (1 + lever * lever / inertiaPerMass)
      cake.vy += impulse
      cake.spin += lever * impulse / inertiaPerMass
      const friction = impulse * 0.74
      cake.vx += clamp(pan.vx - cake.vx, -friction, friction)
    }
    cake.y += floor - bottom + cakeRadius * Math.abs(sin)
    if (Math.abs(sin) < 0.002 && Math.abs(cake.spin) < 0.2 && Math.abs(cake.vy - pan.vy) < 0.2) {
      cake.angle = Math.round(cake.angle / Math.PI) * Math.PI
      cake.spin = 0
      cake.vy = pan.vy
      cake.y = floor + halfHeight
    }
  }

  private gradeLanding(offset: number): void {
    const { cake, pan } = this
    this.elapsed = 0
    pan.targetY = 0
    pan.targetX = 0
    if (offset > maxOffset || Math.abs(cake.vx - pan.vx) > maxSlideSpeed) return this.fail('edge')
    if (cake.angle < Math.PI - maxTilt) return this.fail('short')
    if (cake.angle > Math.PI + maxTilt) return this.fail('over')
    if (pan.vy - cake.vy > maxClosingSpeed) return this.fail('hard')
    if (this.heat[0] < golden) return this.fail('pale')
    this.phase = 'second'
  }

  private fail(reason: Fault): void {
    this.phase = 'failed'
    this.fault = reason
    this.elapsed = 0
    this.pan.targetX = this.pan.targetY = 0
  }
}
