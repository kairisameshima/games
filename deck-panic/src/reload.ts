import artwork from './reload.svg?raw'
import { magazine, reloadTime, type Shift } from './shift'

const laptop = document.getElementById('laptop')!
laptop.innerHTML = artwork
const keyboard = laptop.querySelector('#think-keys')!
const keys = ['1234567890-+=', 'QWERTYUIOP[]\\', 'ASDFGHJKL;\'↵ ', ' ZXCVBNM,./  ', '   ALT   CTRL']
for (const [row, letters] of keys.entries()) {
  const spacing = 43 + row*1.75
  const line = document.createElementNS('http://www.w3.org/2000/svg','g')
  line.setAttribute('transform',`translate(${600-spacing*6.5} ${434+row*24}) scale(${spacing/42} 1)`)
  line.innerHTML = Array.from(letters, (letter,index) => `<use href="#key" x="${index*42}"/><text x="${index*42+19}" y="14">${letter}</text>`).join('')
  keyboard.append(line)
}

const headings = ['Projected synergies','Adjusted EBITDA','Weekend availability','Strategic alternatives','Coffee consumption','The upside case']
const heading = laptop.querySelector('#deck-heading')!
const selection = laptop.querySelector('#selection')!
const previews = laptop.querySelectorAll<SVGUseElement>('#drafts use')
const bars = laptop.querySelectorAll<SVGPathElement>('#chart-bars path')
const pie = laptop.querySelector<SVGGElement>('#chart-pie')!
const cursor = laptop.querySelector('#editing-cursor')!
const still = matchMedia('(prefers-reduced-motion: reduce)')
let started = 0
let editingSince = 0
let lastPage = -1
let lastStroke = -1

export function animateReload(shift: Shift): void {
  if (!shift.cover) {
    laptop.hidden = true
    return
  }
  if (laptop.hidden) {
    started = shift.time
    editingSince = started + (shift.ammo<magazine ? reloadTime-shift.reload : 0)
    laptop.hidden = false
    lastPage = -1
    lastStroke = -1
  }
  laptop.style.transform = `translateY(${(1-shift.cover)*110}%)`
  const elapsed = shift.time-started
  const building = shift.ammo<magazine
  const page = building ? Math.floor(shift.reload/reloadTime*magazine) : (magazine-1+Math.floor(Math.max(0,shift.time-editingSince)/.38))%magazine
  if (page!==lastPage) {
    lastPage = page
    heading.textContent = headings[page]
    selection.setAttribute('transform',`translate(0 ${page*40})`)
  }
  for (const [index,preview] of previews.entries()) preview.style.opacity = building && index>page ? '.16' : '1'
  const stroke = still.matches ? 0 : Math.floor(elapsed*16)
  if (stroke===lastStroke) return
  lastStroke = stroke
  for (const [index,bar] of bars.entries()) {
    bar.style.transform = `scaleY(${.46+.54*Math.abs(Math.cos(index*4+stroke*.62))})`
  }
  pie.setAttribute('transform',`translate(761 237) rotate(${stroke*19})`)
  cursor.setAttribute('transform',`translate(${480+(stroke*73)%310} ${188+(stroke*33)%108})`)
}
