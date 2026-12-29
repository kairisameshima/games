import { arrivals, route, type Arrival, type Beat, type Encounter, type Kind, type Stance } from './route.ts'

export const magazine = 6
export const reputation = 5
export const vacationDays = 3
export const documents = ['Slide','Memo','Deck'] as const
const secondsPerSlide = .3
const fireDelay = .13
const caffeineDelay = .075
const caffeineSeconds = 6
const introSeconds = 1.5
const warningSeconds = 1.7
/** Rail seconds covered per second at full walking pace, and how fast the camera gets there. */
export const fullPace = 1.15
const paceGain = 2.4
/** The camera never quite stands still on the rail, or it would take forever to reach a stop. */
const creep = .06
const coveredAt = .5
const perfectWindow = .3
const comboStep = 5
const topMultiplier = 5
/** A raised page hit this late in the wind-up pays extra. */
const deadlineAt = .74
const deadlineBonus = 100
/** Rejections stop paying after this many per banker, so nobody can be farmed. */
export const paidRejections = 3
const specialStrike = .55
const specialSeconds = 1.25
const specialDamage = 3

export type Zone = 'head' | 'body' | 'paper' | 'guard'
export type State = 'enter' | 'ready' | 'aim' | 'throw' | 'hide' | 'dash' | 'stagger' | 'leave' | 'out'
export type Mode = 'title' | 'play' | 'pause' | 'won' | 'lost'
export type Struck = { enemy: Enemy; zone: Zone } | { flight: Flight } | 'prop' | 'pickup' | undefined

interface Temper { health: number; aim: number; enter: number; volley: number; rest: number }
const tempers: Record<Kind,Temper> = {
  associate:{health:1,aim:1,enter:.5,volley:1,rest:1},
  consultant:{health:1,aim:.62,enter:.7,volley:1,rest:.5},
  vp:{health:3,aim:1.05,enter:.65,volley:1,rest:1.1},
  md:{health:4,aim:.95,enter:.8,volley:3,rest:1.3},
  intern:{health:1,aim:1,enter:.6,volley:0,rest:1},
  boss:{health:12,aim:.85,enter:1.1,volley:1,rest:.8},
}

/** Seconds, indexed by chapter. */
const aimSeconds = [1.9,1.6,1.42,1.28,1.16]
const flightSeconds = [.95,.86,.79,.73,.68]
const gapSeconds = [.95,.72,.58,.48,.4]
const aimersAllowed = [1,2,3,3,4]
/** The next wave walks in while this many are still standing, so later fights never go quiet. */
const overlap = [0,1,1,1,1]
const bossVolleys = [[1,1,3],[1,3,1,-1],[3,-1,1,3]]
const heavyHealth = 3

export class Enemy {
  readonly kind: Kind
  readonly serial: number
  readonly fullHealth: number
  post: number
  /** Where a dash started, for the view to interpolate from. */
  from: number
  stance: Stance
  state: State = 'enter'
  /** Seconds in the current state. */
  clock = 0
  health: number
  guarding: boolean
  line = ''
  /** 0 to 1 while winding up. */
  aim = 0
  aimLength = 1
  heavy = false
  throwsLeft = 0
  thrown = 0
  rejected = 0
  attack = 0
  phase = 0
  /** Between boss phases nothing gets through. */
  roaring = false

  constructor(serial: number,kind: Kind,post: number,stance: Stance,health: number) {
    this.serial = serial
    this.kind = kind
    this.post = this.from = post
    this.stance = stance
    this.health = this.fullHealth = health
    this.guarding = kind==='vp'
  }

  get hostile(): boolean { return this.kind!=='intern' && this.state!=='out' && this.state!=='leave' }
  get exposed(): boolean {
    if (this.state==='out' || this.state==='hide') return false
    return this.state!=='enter' || this.clock>tempers[this.kind].enter*.35
  }
  get enterSeconds(): number { return tempers[this.kind].enter }

  become(state: State): void {
    this.state = state
    this.clock = 0
    this.roaring = false
    if (state!=='aim') this.aim = 0
  }
}

export interface Flight {
  readonly serial: number
  readonly enemy: Enemy
  readonly heavy: boolean
  readonly duration: number
  health: number
  /** 0 leaving the hand, 1 reaching the player. */
  progress: number
}

export interface Review {
  shots: number; hits: number; headlines: number; rejected: number; hurt: number; best: number; seconds: number
}

function blankReview(): Review {
  return {shots:0,hits:0,headlines:0,rejected:0,hurt:0,best:0,seconds:0}
}

export const grades = ['Needs improvement','Meets expectations','Exceeds expectations','Partner track'] as const

export function grade(review: Review): number {
  const accuracy = review.shots ? review.hits/review.shots : 1
  return Number(accuracy>=.6)+Number(accuracy>=.8 && review.hurt<=2)+Number(accuracy>=.8 && review.hurt===0)
}

/** Seconds from the end of a fight to a way out this much rail further on, which the camera passes at full pace. */
export function secondsToLeave(rail: number): number {
  const gaining = (fullPace-creep)/paceGain
  return gaining+(rail-(fullPace+creep)/2*gaining)/fullPace
}

export type ShiftEvent =
  | { type: 'stop' | 'clear' | 'empty' | 'slide' | 'loaded' | 'miss' | 'charged' | 'special' | 'won' | 'lost' }
  /** A new area. `onward` means the camera walked there from the last one without stopping. */
  | { type: 'travel'; onward: boolean }
  | { type: 'enter' | 'aim' | 'blocked' | 'unguarded' | 'complaint' | 'phase' | 'hide' | 'dash'; enemy: Enemy }
  | { type: 'shot'; document: number; struck: Struck }
  | { type: 'hit'; enemy: Enemy; zone: Zone; document: number; points: number }
  | { type: 'out'; enemy: Enemy; zone: Zone; document: number; points: number; deadline: boolean }
  | { type: 'throw'; flight: Flight }
  | { type: 'rejected'; flight: Flight; points: number }
  | { type: 'hurt'; flight?: Flight }
  | { type: 'dodged'; flight?: Flight; perfect: boolean }
  | { type: 'slam'; victims: Enemy[] }
  | { type: 'pickup'; kind: 'coffee' | 'espresso'; points: number }
  | { type: 'review'; review: Review; bonus: number }

export class Shift {
  mode: Mode = 'title'
  /** Seconds played, including slow motion. */
  time = 0
  stop = 0
  /** Rail seconds travelled within the beat. */
  rail = 0
  /** 0 to 1 while the camera settles into a new beat. */
  intro = 0
  pace = 0
  encounter = -1
  fighting = false
  warning = ''
  propReady = false
  pickup: 'coffee' | 'espresso' | undefined
  score = 0
  combo = 0
  cleared = 0
  life = reputation
  vacation = vacationDays
  ammo = magazine
  cover = 0
  hiding = false
  kick = 0
  synergy = 0
  special = 0
  caffeine = 0
  enemies: Enemy[] = []
  flights: Flight[] = []
  review = blankReview()
  private readonly tell: (event: ShiftEvent) => void
  private waves: Arrival[][] = []
  private queue: Arrival[] = []
  private wave = 0
  private spawnDelay = 0
  private aimDelay = 0
  private hazard = 0
  private reload = 0
  private cooldown = 0
  private coveredFor = 0
  private mercy = 0
  private departing = 0
  private serial = 0
  private shots = 0
  private spoken = 0
  /** Lengthens wind-ups after a hit and shortens them again while the player is untouched. */
  private leniency = 1

  constructor(tell: (event: ShiftEvent) => void) {
    this.tell = tell
  }

  get beat(): Beat { return route[this.stop] }
  get place(): Encounter | undefined { return this.beat.encounters[this.encounter] }
  get document(): number { return this.shots%documents.length }
  get multiplier(): number { return Math.min(topMultiplier,1+Math.floor(this.combo/comboStep)) }
  get covered(): boolean { return this.cover>coveredAt }
  get boss(): Enemy | undefined { return this.enemies.find(enemy=>enemy.kind==='boss' && enemy.state!=='out') }
  get hostiles(): number { return this.enemies.reduce((count,enemy)=>count+Number(enemy.hostile),0) }
  get canFire(): boolean {
    return this.mode==='play' && !this.hiding && this.cover<.25 && this.cooldown<=0 && !this.special && this.intro===1 && !this.departing
  }

  start(stop = 0): void {
    this.mode = 'play'
    this.stop = stop
    this.tell({type:'travel',onward:false})
  }

  /** The view works out what the pointer covered; the rules decide what that means. */
  fire(struck: Struck): void {
    if (!this.canFire) return
    if (!this.ammo) {
      this.cooldown = fireDelay
      this.tell({type:'empty'})
      return
    }
    const {document} = this
    this.cooldown = this.caffeine ? caffeineDelay : fireDelay
    if (!this.caffeine) this.ammo--
    this.kick = 1
    this.shots++
    this.review.shots++
    this.tell({type:'shot',document,struck})
    if (!struck) {
      this.combo = 0
      this.tell({type:'miss'})
      return
    }
    this.review.hits++
    if (struck==='prop') this.slam()
    else if (struck==='pickup') this.collect()
    else if ('flight' in struck) this.reject(struck.flight,document)
    else this.strike(struck.enemy,struck.zone,document)
  }

  /** Clears the screen once the meter is full. */
  replyAll(): void {
    if (this.mode!=='play' || this.synergy<1 || this.special || !this.fighting) return
    this.synergy = 0
    this.special = specialSeconds
    this.tell({type:'special'})
  }

  /** Spends a vacation day to carry on from the same spot. */
  resume(): void {
    this.vacation--
    this.score = Math.floor(this.score*.8/50)*50
    this.life = reputation
    this.ammo = magazine
    this.mercy = 2
    this.flights.length = 0
    this.leniency = 1.25
    for (const enemy of this.enemies) if (enemy.hostile) enemy.become('stagger')
    this.mode = 'play'
  }

  update(dt: number): void {
    if (this.mode!=='play') return
    this.time += dt
    this.review.seconds += dt
    this.cooldown = Math.max(0,this.cooldown-dt)
    this.mercy = Math.max(0,this.mercy-dt)
    this.caffeine = Math.max(0,this.caffeine-dt)
    this.kick = Math.max(0,this.kick-dt*5)
    this.duck(dt)
    if (this.intro<1) {
      this.intro = Math.min(1,this.intro+dt/introSeconds)
      return
    }
    if (this.special) {
      const before = this.special
      this.special = Math.max(0,this.special-dt)
      const strikeAt = specialSeconds-specialStrike
      if (before>strikeAt && this.special<=strikeAt) this.broadcast()
      return
    }
    if (this.departing) {
      this.departing -= dt
      for (const enemy of this.enemies) enemy.clock += dt
      if (this.departing<=0) this.advance()
      return
    }
    this.travel(dt)
    this.fly(dt)
    for (const enemy of this.enemies) this.act(enemy,dt)
    if (this.enemies.some(enemy=>this.finished(enemy))) this.enemies = this.enemies.filter(enemy=>!this.finished(enemy))
    if (this.fighting) this.direct(dt)
  }

  private duck(dt: number): void {
    const free = this.intro===1 && !this.departing && !this.special
    this.cover = Math.max(0,Math.min(1,this.cover+(this.hiding && free ? 1 : -1)*dt*7.5))
    this.coveredFor = this.covered ? this.coveredFor+dt : 0
    if (!this.hiding || !free || this.ammo===magazine) {
      this.reload = 0
      return
    }
    this.reload += dt
    if (this.reload<secondsPerSlide) return
    this.reload -= secondsPerSlide
    this.ammo++
    this.tell({type:'slide'})
    if (this.ammo===magazine) this.tell({type:'loaded'})
  }

  private travel(dt: number): void {
    const {beat} = this
    const next = beat.encounters[this.encounter+1]
    const goal = this.fighting ? this.place!.at : next?.at ?? beat.duration
    const onward = !this.fighting && !next && route[this.stop+1]?.chapter===beat.chapter
    // Ease into and out of every stop so the camera has weight, but never on the way into the next area.
    const brake = onward ? Infinity : Math.sqrt(Math.max(0,goal-this.rail)*2.6)+creep
    this.pace = Math.min(this.pace+dt*paceGain,brake,fullPace)
    const reached = this.rail+this.pace*dt
    this.rail = Math.min(goal,reached)
    this.watchHazard(beat)
    if (this.mode!=='play') return
    if (onward) {
      if (reached>=goal) this.cross(reached-goal)
      return
    }
    if (this.fighting || this.rail<goal-.004) return
    this.rail = goal
    this.pace = 0
    if (next) this.arrive()
    else this.depart()
  }

  /** Walks into the next area of the chapter without breaking step. */
  private cross(overshoot: number): void {
    this.stop++
    this.rail = overshoot
    this.hazard = 0
    this.encounter = -1
    this.tell({type:'travel',onward:true})
  }

  private watchHazard(beat: Beat): void {
    const at = beat.hazards?.[this.hazard]
    if (at===undefined) return
    this.warning = this.rail>=at-warningSeconds ? beat.hazard! : ''
    if (this.rail<at) return
    this.warning = ''
    this.hazard++
    if (this.covered) this.dodge()
    else this.hurt()
  }

  private arrive(): void {
    this.encounter++
    const place = this.place!
    this.fighting = true
    this.waves = arrivals(place.waves)
    this.queue = [...this.waves[0]]
    this.wave = 0
    this.spawnDelay = .1
    this.aimDelay = .5
    this.propReady = place.prop!==undefined
    this.pickup = place.pickup
    this.tell({type:'stop'})
  }

  /** Ends the chapter with a performance review. */
  private depart(): void {
    const {review} = this
    const bonus = grade(review)*500
    this.score += bonus
    this.departing = 1.2
    this.tell({type:'review',review,bonus})
  }

  private advance(): void {
    this.departing = 0
    if (this.stop===route.length-1) {
      this.mode = 'won'
      this.tell({type:'won'})
      return
    }
    this.stop++
    this.rail = this.intro = this.pace = this.hazard = this.reload = 0
    this.encounter = -1
    this.enemies = []
    this.flights = []
    this.ammo = magazine
    this.warning = ''
    this.life = reputation
    this.review = blankReview()
    this.tell({type:'travel',onward:false})
  }

  /** Feeds in waves and hands out turns to attack. */
  private direct(dt: number): void {
    this.spawnDelay -= dt
    this.aimDelay -= dt
    if (this.queue.length && this.spawnDelay<=0) this.spawn()
    const {boss} = this
    const more = this.queue.length>0 || this.wave+1<this.waves.length
    const due = boss ? boss.health<=this.phaseFloor(boss) : this.hostiles<=overlap[this.beat.chapter-1]
    if (due && this.wave+1<this.waves.length && (boss || !this.queue.length)) {
      this.queue.push(...this.waves[++this.wave])
      this.spawnDelay = boss ? 1.1 : .3
      if (boss) this.enrage(boss)
      return
    }
    if (!more && !this.hostiles) {
      this.conclude()
      return
    }
    if (this.aimDelay>0) return
    const aiming = this.enemies.reduce((count,enemy)=>count+Number(enemy.state==='aim'),0)
    if (aiming>=aimersAllowed[this.beat.chapter-1]) return
    let ready: Enemy | undefined
    for (const enemy of this.enemies) {
      if (enemy.kind==='intern' || enemy.state!=='ready' || enemy.clock<.25) continue
      if (!ready || enemy.clock>ready.clock) ready = enemy
    }
    if (!ready) return
    this.windUp(ready)
    // Waiting out a fight behind the desk only speeds it up.
    this.aimDelay = gapSeconds[this.beat.chapter-1]*(this.coveredFor>2.5 ? .5 : 1)
  }

  private spawn(): void {
    const {kind} = this.queue[0]
    const post = this.vacancy(this.queue[0].post)
    if (post===undefined) return
    this.queue.shift()
    const health = kind==='boss' ? this.beat.boss!.health : tempers[kind].health
    const enemy = new Enemy(++this.serial,kind,post,this.place!.posts[post][2],health)
    enemy.line = this.say(enemy)
    this.enemies.push(enemy)
    this.spawnDelay = .32
    this.tell({type:'enter',enemy})
  }

  /** The wanted post if it is free, otherwise any other; civilians always give way. */
  private vacancy(wanted: number): number | undefined {
    const holder = this.holder(wanted)
    if (!holder) return wanted
    if (holder.kind==='intern') {
      if (holder.state!=='leave') holder.become('leave')
      return undefined
    }
    const free = this.place!.posts.findIndex((_,post)=>!this.holder(post))
    return free<0 ? undefined : free
  }

  private holder(post: number): Enemy | undefined {
    return this.enemies.find(enemy=>enemy.post===post && enemy.state!=='out')
  }

  private say(enemy: Enemy): string {
    const lines = enemy.kind==='boss' ? this.beat.boss!.lines : this.beat.lines
    return lines[this.spoken++%lines.length]
  }

  private windUp(enemy: Enemy): void {
    const chapter = this.beat.chapter-1
    const temper = tempers[enemy.kind]
    const pattern = enemy.kind==='boss' ? bossVolleys[Math.min(enemy.phase,bossVolleys.length-1)] : undefined
    const volley = pattern ? pattern[enemy.attack++%pattern.length] : temper.volley
    enemy.heavy = volley<0
    enemy.throwsLeft = Math.abs(volley)
    enemy.line = this.say(enemy)
    enemy.become('aim')
    enemy.aimLength = aimSeconds[chapter]*temper.aim*this.leniency*(enemy.heavy ? 1.15 : 1)
    this.tell({type:'aim',enemy})
  }

  private act(enemy: Enemy,dt: number): void {
    enemy.clock += dt
    const {clock} = enemy
    const temper = tempers[enemy.kind]
    switch (enemy.state) {
      case 'enter':
        if (clock>=temper.enter) enemy.become('ready')
        break
      case 'ready':
        if (enemy.kind==='intern' && clock>3.2) enemy.become('leave')
        break
      case 'aim':
        enemy.aim = Math.min(1,clock/enemy.aimLength)
        if (enemy.aim===1) this.launch(enemy)
        break
      case 'throw':
        if (enemy.throwsLeft && clock>.24) this.launch(enemy)
        else if (!enemy.throwsLeft && clock>.42+temper.rest*.4) this.recover(enemy)
        break
      case 'hide':
        if (clock>.7+temper.rest*.35) enemy.become('enter')
        break
      case 'dash':
        if (clock>.85) enemy.become('ready')
        break
      case 'stagger':
        if (clock>(enemy.kind==='boss' ? 1 : .8)) enemy.become('ready')
        break
    }
  }

  private finished(enemy: Enemy): boolean {
    return (enemy.state==='out' && enemy.clock>1.5) || (enemy.state==='leave' && enemy.clock>1.3)
  }

  private launch(enemy: Enemy): void {
    enemy.throwsLeft--
    enemy.thrown++
    enemy.become('throw')
    const flight: Flight = {
      serial:++this.serial,enemy,heavy:enemy.heavy,progress:0,
      health:enemy.heavy ? heavyHealth : 1,
      duration:flightSeconds[this.beat.chapter-1]*(enemy.heavy ? 1.5 : 1),
    }
    this.flights.push(flight)
    this.tell({type:'throw',flight})
  }

  /** After a throw, bankers duck, consultants and bosses change position. */
  private recover(enemy: Enemy): void {
    const roams = enemy.kind==='consultant' || enemy.kind==='boss'
    if (roams) {
      const {posts} = this.place!
      const free = posts.findIndex((_,post)=>post!==enemy.from && !this.holder(post))
      if (free>=0) {
        enemy.from = enemy.post
        enemy.post = free
        enemy.stance = posts[free][2]
        enemy.become('dash')
        this.tell({type:'dash',enemy})
        return
      }
    }
    if (enemy.stance==='open' || enemy.stance==='ride' || enemy.thrown%2===0) {
      enemy.become('ready')
      return
    }
    enemy.become('hide')
    this.tell({type:'hide',enemy})
  }

  private fly(dt: number): void {
    if (!this.flights.length) return
    for (const flight of this.flights) flight.progress += dt/flight.duration
    const landed = this.flights.filter(flight=>flight.progress>=1)
    if (!landed.length) return
    this.flights = this.flights.filter(flight=>flight.progress<1)
    for (const flight of landed) {
      if (this.covered) this.dodge(flight)
      else this.hurt(flight)
      if (this.mode!=='play') return
    }
  }

  private dodge(flight?: Flight): void {
    const perfect = this.coveredFor<perfectWindow
    if (perfect) this.charge(.12)
    this.tell({type:'dodged',flight,perfect})
  }

  private hurt(flight?: Flight): void {
    if (this.mercy) return
    this.life -= 1
    this.combo = 0
    this.mercy = .7
    this.review.hurt++
    this.leniency = Math.min(1.3,this.leniency+.12)
    this.tell({type:'hurt',flight})
    if (this.life>0) return
    this.mode = 'lost'
    this.tell({type:'lost'})
  }

  private charge(amount: number): void {
    const before = this.synergy
    this.synergy = Math.min(1,before+amount)
    if (before<1 && this.synergy===1) this.tell({type:'charged'})
  }

  private extend(): void {
    this.combo++
    this.review.best = Math.max(this.review.best,this.combo)
  }

  private strike(enemy: Enemy,aimed: Zone,document: number): void {
    if (enemy.kind==='intern') {
      this.combo = 0
      this.review.hits--
      enemy.become('out')
      this.tell({type:'complaint',enemy})
      this.hurt()
      return
    }
    const deck = document===2
    let zone = aimed
    if (enemy.roaring) {
      this.tell({type:'blocked',enemy})
      return
    }
    if (enemy.guarding && enemy.state!=='aim' && enemy.state!=='throw') {
      if (!deck) {
        this.tell({type:'blocked',enemy})
        return
      }
      enemy.guarding = false
      zone = 'guard'
      this.tell({type:'unguarded',enemy})
    }
    this.extend()
    if (zone==='head') this.review.headlines++
    const damage = (deck ? 2 : 1)+Number(zone==='head')+(zone==='paper' ? 2 : 0)
    this.damage(enemy,damage,zone,document)
  }

  private damage(enemy: Enemy,amount: number,zone: Zone,document: number): void {
    enemy.health = Math.max(enemy.kind==='boss' ? this.phaseFloor(enemy) : 0,enemy.health-amount)
    this.charge(zone==='body' ? .04 : .075)
    if (enemy.health<=0) {
      const early = enemy.thrown===0 ? 50 : 0
      const deadline = zone==='paper' && enemy.aim>=deadlineAt
      const zoneBonus = zone==='head' ? 100 : zone==='paper' ? 150+(deadline ? deadlineBonus : 0) : 0
      const points = (enemy.kind==='boss' ? 2500 : 100+zoneBonus+early+50*(enemy.fullHealth-1))*this.multiplier
      this.score += points
      this.cleared++
      enemy.become('out')
      this.tell({type:'out',enemy,zone,document,points,deadline})
      if (enemy.kind==='boss') this.dismiss()
      return
    }
    const points = 50*this.multiplier
    this.score += points
    const armoured = enemy.kind==='boss' && enemy.state==='stagger'
    if (!armoured && (zone==='paper' || zone==='guard' || document===1 || (document===2 && enemy.kind!=='boss'))) enemy.become('stagger')
    this.tell({type:'hit',enemy,zone,document,points})
  }

  /** Everyone still in the room leaves with their boss. */
  private dismiss(): void {
    this.queue.length = 0
    this.wave = this.waves.length-1
    this.flights.length = 0
    for (const enemy of this.enemies) if (enemy.state!=='out') enemy.become('leave')
  }

  /** A boss never skips a phase, however hard he is hit. */
  private phaseFloor(boss: Enemy): number {
    return Math.floor(boss.fullHealth*Math.max(0,1-(this.wave+1)/this.waves.length))
  }

  private enrage(boss: Enemy): void {
    boss.phase++
    boss.attack = 0
    boss.become('stagger')
    boss.roaring = true
    boss.line = this.say(boss)
    this.flights.length = 0
    this.tell({type:'phase',enemy:boss})
  }

  private reject(flight: Flight,document: number): void {
    flight.health -= document===2 ? heavyHealth : 1
    this.extend()
    this.charge(.06)
    let points = 0
    if (flight.health<=0) {
      this.flights = this.flights.filter(other=>other!==flight)
      this.review.rejected++
      if (flight.enemy.rejected++<paidRejections) points = 100*this.multiplier
      this.score += points
    }
    this.tell({type:'rejected',flight,points})
  }

  private slam(): void {
    if (!this.propReady) return
    this.propReady = false
    const victims = this.enemies.filter(enemy=>enemy.hostile && enemy.state!=='hide')
    this.tell({type:'slam',victims})
    this.extend()
    for (const enemy of victims) {
      if (enemy.roaring) continue
      enemy.guarding = false
      this.damage(enemy,3,'body',1)
    }
  }

  private collect(): void {
    const kind = this.pickup
    if (!kind) return
    this.pickup = undefined
    this.extend()
    let points = 0
    if (kind==='espresso') {
      this.caffeine = caffeineSeconds
      this.ammo = magazine
    } else if (this.life<reputation) this.life++
    else points = 500
    this.score += points
    this.tell({type:'pickup',kind,points})
  }

  private broadcast(): void {
    this.flights.length = 0
    for (const enemy of [...this.enemies]) {
      if (!enemy.hostile || enemy.roaring) continue
      enemy.guarding = false
      this.damage(enemy,specialDamage,'body',2)
    }
  }

  private conclude(): void {
    this.fighting = false
    this.propReady = false
    this.pickup = undefined
    this.flights.length = 0
    this.leniency = Math.max(.85,this.leniency-.05)
    for (const enemy of this.enemies) if (enemy.kind==='intern' && enemy.state!=='out' && enemy.state!=='leave') enemy.become('leave')
    this.tell({type:'clear'})
  }
}

/** The most a perfect run can pay, so the leaderboard can refuse anything above it. */
export function highestScore(): number {
  let total = 0
  for (const beat of route) {
    for (const place of beat.encounters) {
      total += (place.pickup ? 500 : 0)
      for (const {kind} of arrivals(place.waves).flat()) {
        if (kind==='intern') continue
        const health = kind==='boss' ? beat.boss!.health : tempers[kind].health
        total += ((kind==='boss' ? 2500 : 300+deadlineBonus+50*(health-1))+50*health+100*paidRejections)*topMultiplier
      }
    }
  }
  return total+chapterCount*500*(grades.length-1)
}

const chapterCount = new Set(route.map(beat=>beat.chapter)).size
