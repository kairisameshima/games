import { seatPosition } from './auditorium.ts'
import { Paint, noise, project, sans, type Point } from './paint.ts'
import { type Performance, type Session, cutoff, entryMinute, FEATURE, EXIT, DOORS, orders } from './simulation.ts'
import type { Room } from './program.ts'

const coats = ['#eb6c49', '#5eb8b2', '#ffb344', '#6778a5', '#99516e', '#d9e0cf', '#77a372', '#df7666']
const skin = ['#fcb886', '#b16c4d', '#ffdbab', '#e59b65', '#844939', '#fac79a']
const hair = ['#392131', '#643431', '#ffb449', '#2b2030', '#8e4a37', '#453446']
const walkDuration = 3
type Costume = 'usher' | 'lobster' | 'coat'

function head(p: Paint, id: number, costume: Costume, back: boolean): void {
  const tone = skin[id % skin.length]
  const curls = hair[Math.floor(noise(id) * hair.length)]
  p.oval(-12, -2, 3, 4, tone)
  p.oval(12, -2, 3, 4, tone)
  p.oval(0, -4, 13.2, 13.4, tone)
  p.oval(0, -10, 14.3, 10.7, curls)
  if (id % 3 === 0) p.oval(-10, -6, 6, 11, curls, 0.08)
  if (id % 5 === 2) p.oval(-4, -20, 8, 7, curls)
  if (back) {
    p.oval(-2, -5, 13.6, 13, curls)
    p.oval(1, -7, 12.5, 11.5, curls)
    p.oval(3, -14, 8, 3, '#ffcf952e', 0.24)
    p.oval(-7, -15, 6, 2, '#ffedbf27', -0.5)
    if (id % 3 === 2) p.oval(-8, 1, 7, 9, curls)
  } else {
    p.oval(4, -2, 10.2, 10, tone)
    p.oval(-6, -11, 10, 6, curls, -0.56)
    p.oval(10, -11, 6, 4, curls, 0.45)
    for (const x of [1.5, 10]) p.oval(x, -2, 1.55, 2.5, '#281523')
    p.oval(-3, 1, 3, 2, '#db65448f')
    p.stroke('#983d35', 1.15, [4, 3], [6, 4], [8, 3])
  }
  if (costume === 'lobster') {
    p.oval(0, -14, 17, 10, '#e34436')
    for (const sign of [-1, 1]) {
      p.stroke('#e34436', 4, [sign * 7, -16], [sign * 11, -29])
      p.oval(sign * 11, -29, 5, 6, '#fff2cb')
      p.oval(sign * 12, -30, 3, 3, '#332334')
      p.oval(sign * 16, -11, 4, 7, '#f75735')
    }
  } else if (costume === 'usher') {
    p.rect(-14, -24, 28, 13, '#c82c37', 5)
    p.rect(-14, -16, 29, 3, '#ffca59', 2)
    p.oval(4, -11, 15, 4, '#761e2f')
    p.oval(1, -20, 2, 2, '#ffde7c')
  } else if (id % 4 === 0) {
    p.oval(0, -14, 16, 10, coats[(id + 2) % coats.length])
    p.rect(-16, -14, 32, 6, '#fce2a5', 3)
    p.oval(0, -25, 5, 5, '#ffecbb')
  }
}

function person(
  p: Paint,
  u: number,
  v: number,
  id: number,
  phase: number,
  walk: boolean,
  costume: Costume,
  left = false,
  child = false,
): void {
  const c = p.c
  c.save()
  c.translate(u, v)
  const scale = child ? 0.65 : 0.89 + noise(id + 14) * 0.15
  c.scale(left ? -scale : scale, scale)
  const step = walk ? Math.sin(phase * 8 + id) : 0
  const bounce = Math.sin(phase * 2 + id) + Math.abs(step) * 3
  const coat = costume === 'usher' ? '#a92435' : costume === 'lobster' ? '#212437' : coats[id % coats.length]
  p.oval(0, 0, 18, 7, '#22162f60')
  for (const sign of [-1, 1]) {
    const x = sign * (6 + step * 3)
    const y = Math.min(0, sign * step * 4)
    p.stroke('#2d273e', 7, [sign * 5, -14], [x, y - 5])
    p.oval(x + 1, y - 2, 5.5, 3.6, '#201930')
  }
  c.translate(0, -bounce)
  p.rect(-11.4, -33, 22.8, 24, coat, 8)
  p.rect(-11, -17, 22, 7, '#22091e22', 3)
  p.oval(3, -30, 7, 3, '#f6ce88')
  if (costume === 'usher') {
    p.rect(1, -28, 6, 17, '#ffe1ac', 2)
    p.oval(4, -25, 5, 2, '#322239')
  }
  for (const sign of [-1, 1]) {
    const x = sign * 11 - step * 4 * sign
    p.stroke(coat, 8, [sign * 8, -26], [x, -19])
    p.oval(x, -16, 3.9, 4, skin[id % skin.length])
  }
  c.translate(0, -36)
  head(p, id, costume, false)
  c.restore()
}

function crowdCostume(show: Performance, guest: number): Costume {
  return show.title === 'lobster' && guest < show.regulars ? 'lobster' : 'coat'
}

function patronsSeated(p: Paint, show: Performance, minute: number, time: number): void {
  const leaving = (minute - cutoff(show) - FEATURE) / EXIT
  const seated = minute >= cutoff(show) ? orders(show) : show.servedAt.length
  const columns = show.room ? 6 : 10
  const groups = Math.floor(columns / show.party)
  const family = show.party === 4
  for (let party = 0; party < seated; party++) {
    const row = Math.floor(party / groups)
    if (leaving > 0 && noise(party) < leaving) continue
    if (minute < cutoff(show) && minute < show.servedAt[party] + walkDuration) continue
    const base = family ? (party % groups) * 5 : (party % groups) * 2
    for (let j = 0; j < show.party; j++) {
      const guest = party * show.party + j
      const id = Math.floor(noise(guest + 214 * show.room) * 300)
      const child = family && j % 2 === 1
      const [x, y, z] = seatPosition(show.room, row, base + j)
      const [u, v] = project(x, y, z + (child ? 1.09 : 1.21))
      const c = p.c
      c.save()
      c.translate(u, v + Math.sin(time * 1.3 + id) * 1.1)
      const scale = child ? 0.74 : 0.87 + noise(id) * 0.15
      c.scale(scale, scale)
      p.oval(-2, 9, 15, 8, coats[id % coats.length])
      p.oval(-2, 10, 14, 5, '#35132240')
      head(p, id, crowdCostume(show, guest), true)
      c.restore()
    }
  }
}

function wrap(p: Paint, room: Room, i: number): void {
  const [u, v] = project(
    room ? 15.8 + noise(i + 1) : 7.1 + noise(i) * 3.4,
    room ? 7.2 + noise(i) * 1.1 : 9.91 + noise(i + 1) * 0.7,
  )
  p.oval(u, v, 11, 5, '#51223199')
  p.rect(u - 7, v - 8, 14, 8, '#ffdda8', 2)
  p.rect(u - 5, v - 8, 4, 8, '#ed4133')
  p.rect(u + 2, v - 8, 3, 8, '#ed4133')
}

function queuePlace(index: number): Point {
  const row = Math.floor(index / 7)
  const step = row % 2 ? 6 - (index % 7) : index % 7
  return [3.06 + step * 0.77, 11.28 + row * 0.63]
}

function cashier(p: Paint, y: number, id: number, time: number): void {
  const [u, v] = project(1.12, y, 0.99)
  p.c.save()
  p.c.translate(u, v)
  p.c.beginPath()
  p.c.moveTo(-24, -56)
  p.c.lineTo(24, -56)
  p.c.lineTo(24, -3)
  p.c.lineTo(-24, 18)
  p.c.clip()
  person(p, 0, 36, id, time, false, 'usher')
  p.c.restore()
}

function queue(p: Paint, session: Session, time: number, minute: number): void {
  const parties: [number, number] = [0, 0]
  const [first, second] = session.shows
  let moved = 0
  for (const show of session.shows) {
    for (let i = show.servedAt.length - 1; i >= 0 && show.servedAt[i] === session.minute; i--) moved++
  }
  for (let i = 0; i < Math.min(35, session.line.length); i++) {
    const room = session.line[i]
    const show = room === first.room ? first : second
    const party = show.servedAt.length + parties[room]++
    const [x, y] = queuePlace(i)
    const joined = entryMinute(show, party)
    const arrived = joined === session.minute
    const [fromX, fromY] = arrived ? [7.36 + noise(party), 14.8 + noise(party + 1)] : queuePlace(i + moved)
    const step = Math.min(1, (minute - session.minute) * (arrived ? 1.1 : 1.9))
    const point = project(fromX + (x - fromX) * step, fromY + (y - fromY) * step)
    person(p, ...point, party * 3 + room, time, step < 1, crowdCostume(show, party * show.party), true)
  }
}

function floorTraffic(p: Paint, show: Performance, minute: number, time: number): void {
  const left = cutoff(show) - minute
  if (left <= 0) {
    const elapsed = -left - FEATURE
    if (elapsed < 0 || elapsed >= EXIT) return
    for (let i = 0; i < Math.min(11, orders(show)); i++) {
      const t = (elapsed - noise(i) * 1.8) / 2.2
      if (t < 0 || t > 1) continue
      const x = (show.room ? 16 : 10) * (1 - t) + (6.6 + noise(i + 1) * 1.36) * t
      person(p, ...project(x, 9.8 + t * 5.9), i * 3, time, true, crowdCostume(show, i * show.party), true)
    }
    return
  }
  for (let i = show.servedAt.length - 1; i >= 0; i--) {
    const elapsed = minute - show.servedAt[i]
    if (elapsed >= walkDuration) break
    const t = elapsed / walkDuration
    const x = 3 + t * (show.room ? 13.3 : 7.6)
    const y = 10.6 + noise(i) * 0.57 - t * (show.room ? 2.6 : 0.97)
    person(p, ...project(x, y), i * 3 + show.room, time, true, crowdCostume(show, i * show.party))
  }
}

function snackSale(p: Paint, session: Session, fraction: number): void {
  let total = 0
  for (const show of session.shows) {
    for (let i = show.servedAt.length - 1; i >= 0 && show.servedAt[i] === session.minute; i--) total += show.margin
  }
  if (!total) return
  const [u, v] = project(2.14, 11.6, 2.03)
  const y = v - fraction * 36
  p.c.save()
  p.c.globalAlpha = Math.min(1, (1 - fraction) * 3)
  p.rect(u - 36, y - 18, 72, 34, '#15463f', 17)
  p.text(`+$${total}`, u, y + 1, `950 22px ${sans}`, '#ffe697', 60)
  p.c.restore()
}

export function lobbyCrowd(
  p: Paint,
  time: number,
  session: Session | null,
  fraction: number,
  onCounter: boolean,
  second: boolean,
): void {
  const minute = session ? session.minute + fraction : 0
  if (session) {
    for (const show of session.shows) {
      patronsSeated(p, show, minute, time)
      for (let i = 0; i < show.wrappers; i++) wrap(p, show.room, i)
    }
  }
  cashier(p, 10.26, 8, time)
  if (second) cashier(p, 11.94, 7, time)
  if (onCounter) cashier(p, 11.08, 13, time)
  else person(p, ...project(9.92 + Math.sin(time * 0.72) * 0.68, 10.78), 13, time, true, 'usher', true)
  if (session) {
    for (const show of session.shows) floorTraffic(p, show, minute, time)
    queue(p, session, time, minute)
    snackSale(p, session, fraction)
  } else {
    person(p, ...project(3.4, 11.55), 16, time, false, 'coat', true)
    person(p, ...project(4.18, 11.71), 2, time, false, 'coat', true, true)
    person(p, ...project(12.62, 12.88), 3, time, false, 'coat')
    person(p, ...project(13.28, 13), 4, time, false, 'coat', true)
  }
}

export function sidewalkCrowd(p: Paint, time: number, session: Session | null): void {
  const active = session?.shows.find(
    (show) => show.sold && session.minute >= show.offset + DOORS && show.admitted < orders(show),
  )
  const count = session && active ? Math.min(13, orders(active) - active.admitted) : session ? 0 : 5
  const costumes = active?.title === 'lobster' ? active.regulars : 0
  for (let i = 0; i < count; i++) {
    const x = 4.83 + i * 0.665
    const y = Math.min(17 + i * 0.33, 18.85) + noise(i) * 0.14
    person(p, ...project(x, y), i + 11, time, false, i < costumes ? 'lobster' : 'coat', true, i === 3)
  }
  const walk = time % 35
  const x = 18.7 - walk * 0.72
  if (x > -3) {
    person(p, ...project(x, 19.15), 26, time, true, 'coat', true)
    person(p, ...project(x + 0.55, 19.32), 9, time, true, 'coat', true, true)
  }
}
