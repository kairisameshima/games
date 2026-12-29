/** Distance covered by a vehicle, one smooth change of speed at a time. */
export class Drive {
  distance = 0
  speed: number
  private from = 0
  private length = 0
  private start = 0
  private end: number
  private seconds = 0
  private age = 0

  constructor(speed = 0) {
    this.speed = this.end = speed
  }

  /** Covers `length` metres in exactly `seconds`, finishing at a speed it then holds. */
  aim(length: number,seconds: number,speed: number): void {
    this.from = this.distance
    this.start = this.speed
    this.length = length
    this.seconds = seconds
    this.end = speed
    this.age = 0
  }

  /** Already under way, for cuts into the middle of a ride. */
  cruise(speed: number,distance = 0): void {
    this.distance = distance
    this.speed = speed
    this.aim(0,0,speed)
  }

  /** Changes speed evenly, however far that takes. */
  reach(speed: number,seconds: number): void { this.aim((this.speed+speed)/2*seconds,seconds,speed) }

  advance(dt: number): void {
    this.age += dt
    const {from,length,start,end,seconds} = this
    const over = this.age-seconds
    if (over>=0) {
      this.distance = from+length+end*over
      this.speed = end
      return
    }
    const u = this.age/seconds
    this.distance = from+length*u*u*(3-2*u)+seconds*u*(1-u)*(start*(1-u)-end*u)
    this.speed = 6*length/seconds*u*(1-u)+start*(1-u)*(1-3*u)+end*u*(3*u-2)
  }
}
