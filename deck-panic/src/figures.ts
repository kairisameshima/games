import * as THREE from 'three'
import { bankerHead, staff } from './bankers'
import director from './director.svg?raw'

type Costume = (typeof staff)[number]
type Pose = 'passenger' | 'waiter'

function trousers(waiter: boolean): string {
  const dark = waiter ? '#161932' : '#1b285a'
  const suit = waiter ? '#343a57' : '#344d89'
  if (waiter) {
    return `<path fill="${dark}" d="M144 239l60 3 13 48 26 14-23 40-53-23-36-54z"/>
      <path fill="#1b203b" d="M217 339l16-42 25 4q8 19-7 38l-13 12z"/>
      <path d="M245 312l-3 12" stroke="#93a2c9"/>
      <path fill="${suit}" d="M103 233l62 19-7 35-37 22-9 49-48-6 3-67z"/>
      <path fill="${dark}" stroke="none" d="M72 293l80-33-4 17-44 24-3 44-31-1 10-11 15-30z"/>
      <path fill="#fcfbef" d="M67 337l45 5 8 18-55-5z"/>
      <path fill="#242749" d="M64 344l45 4 8 17-13 19-61-7-1-17z"/>
      <path fill="#4d6285" d="M47 357l50 5 7 21-61-7z"/><path d="M56 351l12-1m-12 16 31 3" stroke="#b6d5ec" stroke-width="4"/>`
  }
  return `<path fill="${dark}" d="M98 236h106l15 67-6 48-41 4-19-77-24 76-43-3 5-45-6-4z"/>
    <path fill="${suit}" stroke="none" d="M100 255l43 9-36 23 19 1-13 43-20 13 10-53-9 4zm64 11 35-9 12 46-22-8 18 18 1 27-20 4 4-29z"/>
    <path fill="#1b203b" d="M93 343l-3 9-26 7q-12 4-10 16h72l1-28zm82 5 2 27h70q3-14-12-18l-24-6-2-10z"/>
    <path stroke="#6479a5" d="M68 366l16-4m133-1 15 4"/>`
}

function jacket(c: Costume, waiter: boolean): string {
  const suit = waiter ? '#323855' : c.suit
  const dark = waiter ? '#171935' : c.dark
  const light = waiter ? '#697794' : c.light
  const neckwear = waiter ? '<path fill="#eb3851" d="M128 154l22 8 23-9-2 23-21-6-20 6z"/>' :
    `<path fill="${c.tie}" d="M136 163l15-12 14 12-9 13 11 41-13 12-13-12 6-41z"/><path d="M146 177l10-2" stroke-width="3"/>`
  return `<path fill="${suit}" d="M78 157l48-23h50l49 23-11 59 8 48-60 7-12-16-10 16-64-8 11-51z"/>
    <path fill="${dark}" stroke="none" d="M91 198l33 34-16-3 14 30-39-2 10-44zm114-13-15 51-19 25 45-3-10-41z"/>
    <path fill="#fffdf2" d="M108 145l43 93 43-94-40-18z"/>${neckwear}
    <path fill="${light}" stroke-width="4" d="M119 138l-29 15 12 19-10 4 59 63zm61-1 28 19-13 15 13 6-57 62z"/>
    <path d="M152 234v19m-54-17 24 1m58 1 21-2" stroke-width="4"/>
    <path fill="white" d="M181 193l12-11 4 5 5-2 1 7z" stroke-width="3"/><circle cx="149" cy="248" r="4" fill="#ffd45a" stroke-width="2"/>`
}

function waiterArms(c: Costume): string {
  const suit = '#323855'
  const dark = '#171935'
  const hand = `<path fill="${c.skin}" d="M33 192l-11-10 1-23 10-9 23-1 16 14-3 18-14 12z"/>
    <path fill="${c.shade}" stroke="none" d="M26 173l14 9 25-7-2 7-24 7z"/>
    <path fill="none" d="M35 152v11m13-13v13m11-9 1 7m4 7-17-2-4 7 8 4" stroke-width="3"/>`
  const bent = `<path fill="${suit}" d="M87 154l-20 8-5 35-25-11-8 18 10 30 18 6 32-17 10-31"/>
    <path fill="${dark}" stroke="none" d="M34 204l24 18 26-14-13 19-17 8-11-7z"/>
    <path fill="#fffef8" d="M24 188l41-13 6 19-41 13z"/><circle fill="#ffcd4e" cx="38" cy="193" r="4" stroke-width="2"/>`
  const tray = `<path fill="#deedff" d="M6 149q4-46 48-46t49 46z"/><path fill="#88a5d3" stroke="none" d="M62 107q30 8 36 39H64l12-9z"/><path fill="none" d="M26 130q5-11 17-14" stroke="white"/><path fill="#ffc742" d="M3 147h105l-7 11H9z"/><circle cx="53" cy="99" r="6" fill="#ffce36"/>`
  return `${bent}${hand}${tray}<g transform="translate(300 0) scale(-1 1)">${bent}${hand}</g>`
}

function passenger(c: Costume): string {
  const shades = `<path fill="#1d2847" d="M52 99l52 7h13l49-7-9 30-32 3-14-20-14 20-33-3z"/>
    <path stroke="#85d9e9" d="M78 106l-9 16m17-13-7 12m66-14-8 13"/>
    <path fill="none" d="M102 149h19"/>`
  return `<path fill="#586585" d="M87 151l63-21 62 22 37 94-31 7-9-27 3 40H86l5-38-16 25-27-10z"/>
    <path fill="#29354f" stroke="none" d="M92 191l11 44 38 20h62l-17-27 22-44-6 78H90z"/>
    <path fill="#91a9cd" d="M87 156l-9-27 69 10 71-10-10 39-57 21z"/>
    <path fill="none" stroke="white" d="M132 185v24m35-24v19"/>
    <g transform="translate(59 1) scale(.83)" fill="${c.skin}">${bankerHead(c.hair,c.shade,shades)}
      <path fill="none" stroke="#232844" stroke-width="10" d="M35 106Q35 19 111 19t72 87"/>
      <path fill="#f3b140" d="M24 93h25v44H24zm149 0h25v44h-25z"/></g>
    <path fill="${c.skin}" d="M52 244l-4 15 6 11 17 3 7-9-3-12z"/>
    <path fill="none" stroke-width="3" d="M56 259l3 11m5-9 2 10"/>
    <path fill="none" d="M191 291v-45h47v45"/>
    <path fill="${c.skin}" d="M215 232l29-7 6 20-12 10-23-2z"/>
    <rect x="172" y="273" width="91" height="96" rx="12" fill="${c.suit}"/>
    <path stroke="${c.light}" d="M193 291v60m21-60v60m22-60v60"/>
    <path d="M186 368v8m61-8v8" stroke-width="12"/>`
}

function texture(content: string, viewBox: string, fill: string, stroke = 6): THREE.Texture {
  const art = `<svg xmlns="http://www.w3.org/2000/svg" width="384" height="384" viewBox="${viewBox}" preserveAspectRatio="none" fill="${fill}" stroke="#10132e" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`
  const map = new THREE.TextureLoader().load(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(art)}`)
  map.colorSpace = THREE.SRGBColorSpace
  return map
}

export function headTexture(face: number): THREE.Texture {
  const c = staff[face]
  if (!c) return texture(`<defs>${director}</defs><use href="#director-head"/>`,'94 -8 350 350','#ffc18e',7)
  return texture(bankerHead(c.hair,c.shade),'4 0 212 212',c.skin)
}

export function jacketTexture(face: number): THREE.Texture {
  return texture(jacket(staff[face] ?? staff[0],false),'72 131 156 145','#131632')
}

export function extra(face: number, pose: Pose): THREE.Sprite {
  const c = staff[face]
  const smile = '<path d="M95 148q13 11 32 0" fill="none"/>'
  const body = pose==='passenger' ? passenger(c) : `${jacket(c,true)}${waiterArms(c)}
    <g transform="translate(59 1) scale(.83)" fill="${c.skin}">${bankerHead(c.hair,c.shade,smile)}</g>`
  const map = texture(trousers(pose==='waiter')+body,'0 0 300 400','#131632')
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map,alphaTest:.35,color:0xc4d3e9}))
  sprite.center.set(.5,.06)
  sprite.scale.set(1.26,1.68,1)
  return sprite
}
