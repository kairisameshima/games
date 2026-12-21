import { auditoriums } from './auditorium.ts'
import { lobbyCrowd, sidewalkCrowd } from './crowd.ts'
import { facade, lobby, marquee, type Posters } from './lobby.ts'
import { Paint, noise, project } from './paint.ts'
import { houseLights, projector, projectFilm } from './projection.ts'
import { films, slots, titles, type Title, type Program } from './program.ts'
import { isPlaying, type Game } from './simulation.ts'
import { sidewalkDetails, street } from './street.ts'

const baseWidth = 1790
const baseHeight = 1140
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const maxScale = 2.3

export function posterUrl(title: Title): string {
  return `${import.meta.env.BASE_URL}posters/${title}.svg`
}

async function loadPoster(title: Title): Promise<[Title, HTMLImageElement]> {
  const image = new Image()
  image.src = posterUrl(title)
  await image.decode()
  return [title, image]
}

const foil = ['#ffcc63', '#ff684a', '#fff3b5', '#81dfd1']

function celebrate(p: Paint, time: number): void {
  for (let i = 0; i < 125; i++) {
    const drift = time * 1.4 + i
    const x = noise(i + 132) * 1550 - 755 + 40 * Math.sin(drift)
    const y = ((noise(i + 405) * 1020 + time * (90 + noise(i) * 60)) % 1020) - 340
    p.c.save()
    p.c.translate(x, y)
    p.c.rotate(Math.sin(drift) * Math.PI)
    p.c.fillStyle = foil[i % foil.length]
    p.c.fillRect(-5, -2, 10, 6 * Math.cos(drift * 2))
    p.c.restore()
  }
}

function attraction(game: Game, day: number, time: number): string {
  if (game.stage === 'owner') return 'THANK YOU RIALTO FANS'
  if (game.stage === 'sold' || game.stage === 'closed') return 'THE END'
  const start = day * slots.length
  const count = slots.length * 2
  const current = Math.floor(time / 5)
  for (let i = 0; i < count; i++) {
    const position = (current + i) % count
    const show = game.program.bill[start + (position % slots.length)][Math.floor(position / slots.length)]
    if (show) return films[show.title].title.toUpperCase()
  }
  return 'BACK SOON'
}

class Layer {
  readonly canvas = document.createElement('canvas')
  readonly painter = new Paint(this.canvas.getContext('2d')!)
  left = 0
  top = 0
  width = 0
  height = 0

  fit(left: number, top: number, width: number, height: number, resolution: number): Paint {
    this.left = left
    this.top = top
    this.width = width
    this.height = height
    this.canvas.width = Math.ceil(width * resolution)
    this.canvas.height = Math.ceil(height * resolution)
    const c = this.painter.c
    c.setTransform(this.canvas.width / width, 0, 0, this.canvas.height / height, 0, 0)
    c.translate(-left, -top)
    c.lineJoin = 'round'
    c.lineCap = 'round'
    return this.painter
  }

  draw(p: Paint): void {
    p.c.drawImage(this.canvas, this.left, this.top, this.width, this.height)
  }
}

export class Scene {
  private readonly canvas: HTMLCanvasElement
  private readonly stage: HTMLElement
  private readonly p: Paint
  private readonly backdrop = new Layer()
  private readonly entrance = new Layer()
  private readonly openEntrance = new Layer()
  private posters?: Posters
  private key = ''
  private scale = 1
  private zoom = 1
  private left = 0
  private top = 0
  private dx = 0
  private dy = 0
  private pointer: { x: number; y: number } | null = null
  private time = 0
  private stationary = false

  constructor(canvas: HTMLCanvasElement, stage: HTMLElement) {
    this.canvas = canvas
    this.stage = stage
    this.p = new Paint(canvas.getContext('2d', { alpha: false })!)
    new ResizeObserver(() => this.resize()).observe(stage)
    canvas.addEventListener('pointerdown', (event) => {
      if (this.zoom === 1) return
      this.pointer = { x: event.clientX, y: event.clientY }
      canvas.setPointerCapture(event.pointerId)
    })
    canvas.addEventListener('pointermove', (event) => {
      if (!this.pointer) return
      this.dx += event.clientX - this.pointer.x
      this.dy += event.clientY - this.pointer.y
      this.pointer.x = event.clientX
      this.pointer.y = event.clientY
      this.clampPan()
    })
    canvas.addEventListener('lostpointercapture', () => {
      this.pointer = null
    })
    canvas.addEventListener('dblclick', () => this.magnify(this.zoom > 1 ? -2 : 1))
    this.resize()
  }

  async prepare(): Promise<void> {
    const [images] = await Promise.all([
      Promise.all(titles.map(loadPoster)),
      document.fonts.load('900 42px "Nunito Sans Variable"'),
      document.fonts.load('italic 800 54px "Fraunces Variable"'),
    ])
    this.posters = Object.fromEntries(images) as Posters
  }

  magnify(steps: number): void {
    this.zoom = Math.max(1, Math.min(maxScale, this.zoom + steps * 0.65))
    this.canvas.classList.toggle('zoomed', this.zoom > 1)
    this.clampPan()
  }

  private clampPan(): void {
    this.stationary = false
    const maxX = ((this.zoom - 1) * baseWidth * this.scale) / 2
    const maxY = ((this.zoom - 1) * baseHeight * this.scale) / 2
    this.dx = Math.max(-maxX, Math.min(maxX, this.dx))
    this.dy = Math.max(-maxY, Math.min(maxY, this.dy))
  }

  private resize(): void {
    const area = this.stage.getBoundingClientRect()
    const canvas = this.canvas
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(canvas.clientWidth * ratio)
    canvas.height = Math.round(canvas.clientHeight * ratio)
    this.scale = Math.max(0.12, Math.min(area.width / baseWidth, area.height / baseHeight))
    this.left = area.left + area.width / 2
    this.top = area.top + area.height / 2
    this.clampPan()
    this.key = ''
  }

  private paintArchitecture(program: Program): void {
    const { register, balcony, studio } = program.improvements
    const w = this.canvas.clientWidth / this.scale
    const h = this.canvas.clientHeight / this.scale
    const resolution = Math.min(1.45, this.scale * 2.2, Math.sqrt(9_000_000 / (w * h)))
    const p = this.backdrop.fit(
      25 - this.left / this.scale - 2,
      178 - this.top / this.scale - 2,
      w + 4,
      h + 4,
      resolution,
    )
    street(p)
    auditoriums(p, studio, balcony)
    lobby(p, this.posters!, register, studio)
    sidewalkDetails(p)
    facade(this.entrance.fit(-855, 65, 895, 704, Math.max(1, resolution)), false)
    facade(this.openEntrance.fit(-855, 220, 895, 525, Math.max(1, resolution)), true)
  }

  draw(game: Game, day: number, elapsed: number, fraction: number): void {
    if (!this.posters || (elapsed === 0 && this.stationary)) return
    this.stationary = elapsed === 0
    const { program, session } = game
    const { studio, balcony, register } = program.improvements
    const key = `${studio}${balcony}${register}`
    if (this.key !== key) {
      this.paintArchitecture(program)
      this.key = key
    }
    const p = this.p
    const c = p.c
    const ratio = this.canvas.width / this.canvas.clientWidth
    const scale = this.scale * this.zoom
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    c.translate(this.left + this.dx, this.top + this.dy)
    c.scale(scale, scale)
    c.translate(-25, -178)
    c.lineJoin = 'round'
    c.lineCap = 'round'
    this.backdrop.draw(p)
    if (!reduced.matches) this.time += elapsed / 1000
    const time = this.time
    for (const room of [0, 1] as const) {
      if (room === 1 && !studio) continue
      const feature = session?.shows.find((show) => show.room === room && isPlaying(show, session.minute))
      projectFilm(p, room, feature?.title ?? null, time)
    }
    lobbyCrowd(p, time, session, fraction, game.onCounter, register)
    projector(p, 0, time)
    if (studio) projector(p, 1, time)
    if (session) {
      for (const show of session.shows) {
        if (isPlaying(show, session.minute)) houseLights(p, show.room, time)
      }
      this.openEntrance.draw(p)
    } else {
      this.entrance.draw(p)
      marquee(p, attraction(game, day, time))
      for (let i = 0; i < 31; i++) {
        if ((i + Math.floor(time * 3)) % 5 === 0) p.glow(...project(3 + i * 0.294, 16.73, 3.6), 12, '#fffcb7b4')
      }
    }
    sidewalkCrowd(p, time, session)
    if (game.stage === 'owner') celebrate(p, time)
    for (let i = 0; i < 25; i++) {
      const x = noise(i) * 1610 - 800
      const y = ((noise(i + 98) * 905 + time * 10) % 905) - 232
      const size = Math.sin(time * 1.6 + i) + 1.15
      p.oval(x + Math.sin(time + i) * 7, y, size, size, '#ffdf9b8f')
    }
  }
}
