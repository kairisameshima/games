import * as T from 'three'
import { type Kit, Stamp } from './kit.ts'
import type { Run } from './run.ts'

/** Stars that stay with her, metres from her to them, their size, and radians by which they move on every second. They are smaller than those to collect, so that nobody mixes them up. */
const COUNT = 3
const REACH = 0.8
const SIZE = 0.38
const PACE = 1.9
/** How far their way around her is tipped, in radians. It is low on the side of the camera, where they would hide her, and high behind her. */
const TIPPED = 0.85
/** Metres that they come in from when the shield is full. */
const GATHER = 2.2
/** As many burst out when they take a blow, metres per second at which they fly outward and up, and seconds until they are gone. */
const LOST = 12
const THROWN = 3.6
const TOSSED = 2.4
const GONE = 0.85
const GRAVITY = 9.8

type Thrown = { at: T.Vector3; speed: T.Vector3 }

/** The shield: some of the stars that she collected for it circle her, until they take a blow for her and fly apart. */
export class Guard {
  readonly root = new T.Group()
  private readonly stars: Stamp
  /** 1 when the shield is full, fading as its stars find their way around her. */
  private gathering = 0
  /** Those that fly off, and for how long they have. */
  private thrown: Thrown[] = []
  private age = 0
  private readonly matrix = new T.Matrix4()
  private readonly at = new T.Vector3()
  private readonly right = new T.Vector3()
  private readonly back = new T.Vector3()
  private readonly size = new T.Vector3()
  private readonly turn = new T.Quaternion()
  private readonly level = new T.Quaternion()
  private readonly euler = new T.Euler()

  constructor(kit: Kit) {
    this.stars = new Stamp(kit.asset('star'), COUNT + LOST, this.root)
  }

  reset(): void {
    this.gathering = 0
    this.thrown = []
  }

  gather(): void {
    this.gathering = 1
  }

  /** Bursts apart around `middle`, across her way. The stars keep the speed that they had with her. */
  scatter(middle: T.Vector3, travel: T.Vector3): void {
    this.age = 0
    const across = new T.Vector3(-travel.z, 0, travel.x).normalize()
    this.thrown = Array.from({ length: LOST }, (_, i) => {
      const angle = (i + Math.random() * 0.6) / LOST * Math.PI * 2, out = across.clone().multiplyScalar(Math.cos(angle)).setY(Math.sin(angle) * 0.8)
      const speed = out.clone().multiplyScalar(THROWN * (0.6 + Math.random() * 0.7)).addScaledVector(travel, 1 + Math.random() * 0.15)
      speed.y += TOSSED
      return { at: out.multiplyScalar(0.35).add(middle), speed }
    })
  }

  update(run: Run, time: number, dt: number, middle: T.Vector3, upright: T.Vector3, lens: T.Vector3): void {
    const { stars, matrix, at, right, back, size, turn, level, euler } = this
    stars.clear()
    this.gathering = T.MathUtils.damp(this.gathering, 0, 4, dt)
    if (run.shield) {
      const reach = REACH + GATHER * this.gathering
      size.setScalar(SIZE)
      back.subVectors(lens, middle)
      back.addScaledVector(upright, -back.dot(upright)).normalize()
      level.setFromRotationMatrix(matrix.makeBasis(right.crossVectors(upright, back), upright, back))
      for (let i = 0; i < COUNT; i++) {
        const angle = time * PACE + this.gathering * 5 + i / COUNT * Math.PI * 2, near = Math.sin(angle) * reach
        at.set(Math.cos(angle) * reach, -near * Math.sin(TIPPED), near * Math.cos(TIPPED)).applyQuaternion(level).add(middle)
        turn.setFromEuler(euler.set(0, time * 2.1 + i, 0.16 * Math.sin(time * 2 + i))).premultiply(level)
        stars.add(matrix.compose(at, turn, size))
      }
    }
    this.age += dt
    if (this.age > GONE) this.thrown = []
    size.setScalar(SIZE * (1 - (this.age / GONE) ** 4))
    for (const [i, star] of this.thrown.entries()) {
      star.at.addScaledVector(star.speed, dt)
      star.speed.y -= GRAVITY * dt
      stars.add(matrix.compose(star.at, turn.setFromEuler(euler.set(0.5 * Math.sin(i * 2), this.age * (5 + i % 4) + i, this.age * (i % 2 ? 5 : -5))), size))
    }
    stars.commit()
  }
}
