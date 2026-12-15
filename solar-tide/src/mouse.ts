const referenceSpeed = 440
const maxSpeed = 700
const maxQueueSeconds = .23
const curve = 1.6
const fineGain = .4
const fastGain = 1.5
const gainScale = (fastGain - fineGain) / Math.expm1(curve)

export class MouseAxis {
  private pending = 0

  move(pixels: number): void {
    const limit = maxSpeed * maxQueueSeconds
    this.pending = Math.max(-limit, Math.min(limit, this.pending + pixels))
  }

  reset(): void {
    this.pending = 0
  }

  sample(dt: number): number {
    if (!this.pending || !dt) return 0
    // Measure motion per second, not per mouse event. Drain large swipes over a few frames.
    const pixels = Math.sign(this.pending) * Math.min(Math.abs(this.pending), maxSpeed * dt)
    this.pending -= pixels
    const speed = pixels / dt
    const gain = fineGain + gainScale * Math.expm1(curve * Math.abs(speed) / maxSpeed)
    return speed * gain / referenceSpeed
  }
}
