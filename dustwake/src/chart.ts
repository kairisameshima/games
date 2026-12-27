import { basinRadius, course, degrees, distance, dockedAt, market, routeLength, sites, spire, tau } from './basin.ts'
import type { Expedition } from './expedition.ts'
import { icon } from './icons.ts'
import { height } from './sand.ts'
import { catalog, expeditionGoal, topSpeed } from './workshop.ts'

const size = 720
const scale = .5
const center = size/2
let contour: HTMLCanvasElement | undefined

function contours(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const pixels = ctx.createImageData(size,size)
  const north = new Int16Array(size)
  for (let row = 0; row < size; row++) {
    let west = 0
    for (let col = 0; col < size; col++) {
      const h = height((col-center)/scale,(row-center)/scale)
      const level = Math.floor(h/2.4)
      const line = level !== north[col] || level !== west
      const index = (row*size+col)*4
      const tone = 14 + h*1.04 + (line ? 16 : 0)
      pixels.data[index] = 11 + tone*.65
      pixels.data[index+1] = 34 + tone
      pixels.data[index+2] = 39 + tone*.88
      pixels.data[index+3] = 255
      north[col] = west = level
    }
  }
  ctx.putImageData(pixels,0,0)
  ctx.strokeStyle = '#cbf7cb2a'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  for (let i = -6; i <= 6; i++) {
    ctx.moveTo(center+i*50,0)
    ctx.lineTo(center+i*50,size)
    ctx.moveTo(0,center+i*50)
    ctx.lineTo(size,center+i*50)
  }
  ctx.stroke()
  ctx.strokeStyle = '#e4fbd971'
  ctx.beginPath()
  ctx.arc(center,center,basinRadius*scale,0,tau)
  ctx.stroke()
  ctx.fillStyle = '#e4fbd9bc'
  ctx.font = 'bold 16px monospace'
  ctx.textAlign = 'center'
  ctx.fillText('N',center,19)
  ctx.fillText('100 m',61,size-25)
  ctx.strokeStyle = ctx.fillStyle
  ctx.beginPath()
  ctx.moveTo(36,size-19)
  ctx.lineTo(36,size-14)
  ctx.lineTo(86,size-14)
  ctx.lineTo(86,size-19)
  ctx.stroke()
  return canvas
}

export const siteName = { market:'Trading post', beacon:'Lighthouse', freighter:'Freighter wreck', aqueduct:'Canal ruins', observatory:'Observatory ruins', turbine:'Turbine wreck' }
export const factions = { raider:'Kite raiders', patrol:'Cobalt patrol' }

export function chartPanel(game: Expedition, index: number): string {
  const {book} = game
  const site = sites[index]
  const points = course(book,site)
  const length = routeLength(book,points)
  const arrived = dockedAt(book) === index
  const cleared = book.cleared.includes(index)
  const pins = book.found.map(i => {
    const point = sites[i]
    const left = (center+point.x*scale)*100/size
    const top = (center+point.z*scale)*100/size
    return `<button class="pin ${index === i ? 'selected' : book.cleared.includes(i) ? 'spent' : ''}" style="left:${left}%;top:${top}%" data-act="pin" data-index="${i}" aria-label="${point.name}" title="${point.name}">${icon(point.kind)}</button>`
  }).join('')
  const complete = index === spire && book.beacon
  const ready = index === spire && book.cleared.length >= expeditionGoal
  const arrivalAction = index === market ? 'trade' : index === spire ? 'ignite' : 'site'
  const arrivalLabel = index === market ? 'Trade in port' : index === spire ? 'Light the spire' : 'Salvage site'
  const locked = cleared || complete || (index === spire && !ready)
  const next = !arrived ? 'depart' : locked ? 'scan' : arrivalAction
  const label = !arrived ? 'Set out' : locked ? 'Scan horizon' : arrivalLabel
  const waypoint = sites[game.destination]
  const arrow = `left:${(center+book.x*scale)*100/size}%;top:${(center+book.z*scale)*100/size}%;transform:translate(-50%,-50%) rotate(${book.heading}rad)`
  return `<div class="chart-wrap"><div id="map"><canvas aria-label="Saltwind contour map" width="720" height="720"></canvas>${pins}<div class="here" style="${arrow}">${icon('drive')}</div></div>
    <div class="chart-meta"><span>${icon('drive')} Morrow · ${degrees(book.heading)}</span><span>${book.found.length} / ${sites.length} charted</span></div></div>
    <aside><div class="eyebrow">${icon(site.kind)} ${siteName[site.kind]}</div><h2>${site.name}</h2>
    <p>${cleared ? 'The team stripped this site. The recovered chart is in your log.' : complete ? 'The beacon is burning. The convoy has a route home.' : site.description}</p>
    <div class="manifest">${site.loot && !cleared ? `<div>Signal <b>${catalog[site.loot].name}</b></div><div>Deep salvage <b class="${site.threat ? 'danger' : 'good'}">${site.threat ? factions[site.threat] : 'Quiet'}</b></div>` : ''}
    ${index === spire ? `<div>Charts <b>${ready ? 'Complete' : `${book.cleared.length} / ${expeditionGoal}`}</b></div>` : ''}
    <div>Range <b>${Math.round(distance(book,site))} m</b></div><div>Pilot <b>${arrived ? 'On site' : `${Math.round(length)} m · ~${Math.ceil(length/topSpeed(book))+3} s`}</b></div></div>
    <button class="primary" data-act="${next}">${icon(arrived ? locked ? 'scan' : index === market ? 'trade' : index === spire ? 'beacon' : 'crew' : 'drive')}${label}</button>
    ${waypoint ? '<button class="secondary" data-act="stop">Cancel course</button>' : '<button class="secondary" data-act="scan">Find more signals</button>'}</aside>`
}

export function drawChart(game: Expedition, index: number): void {
  const ctx = document.querySelector<HTMLCanvasElement>('#map canvas')!.getContext('2d')!
  contour ??= contours()
  ctx.drawImage(contour,0,0)
  const points = course(game.book,sites[index])
  ctx.strokeStyle = '#ffc872'
  ctx.setLineDash([8,6])
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.moveTo(center+game.book.x*scale,center+game.book.z*scale)
  for (const point of points) ctx.lineTo(center+point.x*scale,center+point.z*scale)
  ctx.stroke()
  ctx.setLineDash([])
  ctx.strokeStyle = '#ffc87299'
  ctx.beginPath()
  ctx.arc(center+sites[index].x*scale,center+sites[index].z*scale,36,0,tau)
  ctx.stroke()
}
