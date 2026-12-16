export const cakeRadius = 1.01
export const halfHeight = 0.135
export const panRadius = 1.65
export const rimHeight = 0.31
export const step = 1 / 240
export const golden = 0.68
export const burnt = 1.16
const gravity = 14
const bendStiffness = 125
const airDamping = 3.2
const contactDamping = 14
const maxLift = 2.75
const heatReach = 1.65
const maxReach = 1.9
const velocityWindow = 0.055
const sampleGap = 0.04
const minimumTossSpeed = 3.5
const impulseArm = 0.14
const maxOffset = 0.5
const maxTilt = Math.PI / 4.5
const maxClosingSpeed = 7.2
const maxSlideSpeed = 3
const inertiaPerMass = cakeRadius ** 2 / 4 + halfHeight ** 2 / 3
const cookTime = [5.8, 4.6] as const

export type Phase = 'ready' | 'first' | 'air' | 'second' | 'served' | 'failed'
export type Fault = 'pale' | 'burnt' | 'short' | 'over' | 'hard' | 'edge' | 'miss'
export const clamp = (value: number, low = 0, high = 1): number => Math.min(high, Math.max(low, value))

export class Kitchen {
  phase: Phase = 'ready'
  fault: Fault | null = null
  streak = 0
  heat: [number, number] = [0.78, 0]
  elapsed = 0
  pan = { x: 0, y: 0, vx: 0, vy: 0 }
  cake = { x: 0, y: halfHeight, vx: 0, vy: 0, angle: 0, spin: 0 }
  bend = 0
  private bendSpeed = 0
  private liftSpeed = 0
  private liftDrift = 0
  private stillTime = 0
  private inContact = true

  side: 0 | 1 = 0
  get doneness(): number { return this.heat[this.side] }

  start(): void {
    if (this.phase !== 'served') this.streak = 0
    this.phase = 'first'
    this.side = 0
    this.bend = this.bendSpeed = 0
    this.fault = null
    this.elapsed = this.liftSpeed = this.liftDrift = this.stillTime = 0
    this.inContact = true
    this.heat = [0, 0]
    Object.assign(this.pan, { x: 0, y: 0, vx: 0, vy: 0 })
    Object.assign(this.cake, { x: 0, y: halfHeight, vx: 0, vy: 0, angle: 0, spin: 0 })
  }

  serve(): void {
    if (this.phase !== 'second') return
    this.finish()
  }

  private finish(): void {
    if (this.doneness < golden) return this.fail('pale')
    this.phase = 'served'
    this.elapsed = 0
    this.streak++
  }

  // Sweep the actual drag through collision substeps. Only velocity is filtered, never position.
  advance(seconds: number, dx = 0, dy = 0): void {
    if (seconds <= 0) return
    const { pan } = this
    const count = Math.ceil(seconds / step)
    const dt = seconds / count
    const x = clamp(pan.x + dx, -maxReach, maxReach)
    const y = clamp(pan.y + dy, 0, maxLift)
    const vx = (x - pan.x) / seconds
    const vy = (y - pan.y) / seconds
    const blend = 1 - Math.exp(-dt / velocityWindow)
    for (let i = 0; i < count; i++) {
      this.elapsed += dt
      // A damped spring tracks rim displacement relative to the center in cake space.
      if (this.bend || this.bendSpeed) {
        const damping = this.phase === 'air' ? airDamping : contactDamping
        this.bendSpeed -= (bendStiffness * this.bend + damping * this.bendSpeed) * dt
        this.bend += this.bendSpeed * dt
        if (Math.abs(this.bend) < 0.001 && Math.abs(this.bendSpeed) < 0.01) this.bend = this.bendSpeed = 0
      }
      if (this.phase === 'ready' || this.phase === 'served' || this.fault === 'hard') continue
      pan.vx += (vx - pan.vx) * blend
      pan.vy += (vy - pan.vy) * blend
      pan.x += vx * dt
      pan.y += vy * dt
      this.tick(dt, vx, vy)
    }
  }

  private tick(dt: number, vx: number, vy: number): void {
    const { cake, pan } = this
    if ((this.phase === 'first' || this.phase === 'second') && this.inContact && cake.spin === 0) {
      // The pan can push up but cannot pull the cake down when the hand brakes.
      // Compress very fast flicks so small screens still have room for the arc.
      const excess = Math.max(0, pan.vy - 4)
      const speed = Math.min(4, pan.vy) + 4.5 * excess / (excess + 3.8)
      // A display frame with no pointer sample isn't necessarily a stop.
      this.stillTime = vy === 0 ? this.stillTime + dt : 0
      if (speed >= this.liftSpeed) {
        this.liftSpeed = speed
        this.liftDrift = pan.vx
      } else if (vy !== 0) {
        this.liftSpeed = Math.max(0, this.liftSpeed - gravity * dt)
      }
      const braking = this.stillTime >= sampleGap || vy < 0 || (vy > 0 && speed < this.liftSpeed * 0.72)
      if (braking && this.liftSpeed >= minimumTossSpeed) {
        cake.vy = this.liftSpeed
        this.bendSpeed = -Math.cos(cake.angle) * Math.min(3.6, cake.vy * 0.37)
        cake.vx = this.liftDrift * 0.62
        cake.spin = cake.vy * impulseArm / inertiaPerMass
        this.liftSpeed = this.liftDrift = this.stillTime = 0
        this.elapsed = 0
        this.inContact = false
        this.phase = 'air'
        return
      }
      if (braking) this.liftSpeed = 0
      cake.x += vx * dt
      cake.y = pan.y + halfHeight
      cake.vx = vx
      cake.vy = vy
    } else {
      this.moveCake(dt)
    }
    if (this.phase === 'failed' || !this.inContact) return
    const heat = clamp(1 - pan.y / heatReach - Math.abs(pan.x) / maxReach)
    this.heat[this.side] += heat * dt / cookTime[this.side]
    if (this.doneness >= burnt) this.fail('burnt')
  }

  private moveCake(dt: number): void {
    const { cake, pan } = this
    cake.vy -= gravity * dt
    cake.x += cake.vx * dt
    cake.y += cake.vy * dt
    cake.angle += cake.spin * dt
    this.inContact = false
    if (this.fault === 'miss') return

    const offset = Math.abs(cake.x - pan.x)
    const rim = offset + cakeRadius > panRadius - 0.1 ? rimHeight : 0
    const sin = Math.sin(cake.angle)
    const cos = Math.cos(cake.angle)
    const bottom = cake.y - Math.abs(cos) * halfHeight
    const floor = pan.y + rim
    if (bottom - cakeRadius * Math.abs(sin) > floor) return
    if (offset > panRadius) return this.fail('miss')
    if (this.phase === 'air') {
      this.bendSpeed = cos * Math.min(2.8, Math.max(0, pan.vy - cake.vy) * 0.42)
      this.gradeLanding(offset)
      if (this.fault === 'hard') {
        cake.angle = (this.side + 1) * Math.PI
        cake.y = pan.y + halfHeight
        cake.spin = cake.vx = cake.vy = 0
        this.bend = this.bendSpeed = 0
        return
      }
    }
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
    if (offset > maxOffset || Math.abs(cake.vx - pan.vx) > maxSlideSpeed) return this.fail('edge')
    const targetAngle = (this.side + 1) * Math.PI
    if (cake.angle < targetAngle - maxTilt) return this.fail('short')
    if (cake.angle > targetAngle + maxTilt) return this.fail('over')
    if (pan.vy - cake.vy > maxClosingSpeed) return this.fail('hard')
    if (this.side === 1) return this.finish()
    if (this.doneness < golden) return this.fail('pale')
    this.phase = 'second'
    this.side = 1
  }

  private fail(reason: Fault): void {
    this.phase = 'failed'
    this.fault = reason
    this.elapsed = 0
  }
}
