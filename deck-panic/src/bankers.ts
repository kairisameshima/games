import director from './director.svg'

const hairstyles = {
  tousled: `<path fill="#28213d" d="M52 115L32 68l13 3-13-35 30 6-3-24 34 13 19-21 50 19 22-5-7 25 16 5-21 58-11-36-32-19-20 23-8-14-39 21z"/>
    <path stroke="none" fill="#554364" d="M51 49l27 7-7-19 30 7 15-21 35 15-37 1-28 25z"/>`,
  silver: `<path fill="#d8deef" d="M52 115L31 57l18 4-6-18 29-6 39-24 64 16 15 27-19 60-10-50-30-11-49 18-19-4z"/>
    <path stroke="none" fill="#8596b8" d="M45 62l50-17 45-4-58 20-24 1-5 24zm126-9 11 9-10 28z"/>`,
  part: `<path fill="#442641" d="M54 116L38 75l12 2-7-20 16 4q27-59 101-27l11-8-2 14q33 10 8 82l-17-17-8-40-41 14-45 1-2 31z"/>
    <path stroke="none" fill="#98534c" d="M53 65l42-33 43 1-48 15 40-5-64 23zm111-17 13 17-7 16z"/>`,
  bob: `<path fill="#301b3b" d="M36 182Q5 40 82 28q81-33 108 49l14 108-50 19-9-50 26-49-28-40-48 39-37 12 29 58-14 26z"/>
    <path stroke="none" fill="#793d62" d="M33 125q0-78 47-89l41-7-45 21zm12-16 13-37 73-36-45 43zm116-60 21 29 12 91-21-76z"/>`,
  curls: `<path fill="#281c39" d="M54 116q-27 0-17-29-22-16 2-34-3-28 24-24 7-27 36-14 22-23 44 3 32-11 38 19 31 3 15 34 21 23-20 48l-12-35-18-12-34 5-39-7z"/>
    <path fill="none" stroke="#674466" d="M45 65q-4-14 16-13-2-18 20-14 3-20 24-10m12 7q10-15 20 2m21 9q21 1 16 19"/>`,
}

const staff = [
  {hair:'part', skin:'#ffbd83', shade:'#df7858', suit:'#344d89', tie:'#fb465e', light:'#6386d0', dark:'#1b285a'},
  {hair:'bob', skin:'#ffd0a1', shade:'#eb8566', suit:'#127c89', tie:'#ffc338', light:'#3ec9ba', dark:'#0d405a'},
  {hair:'curls', skin:'#bb6d4a', shade:'#833f39', suit:'#793e72', tie:'#54e5d0', light:'#c4729d', dark:'#42274f'},
] as const

function bankerHead(hair: keyof typeof hairstyles, shade: string, expression = ''): string {
  return `<path d="M54 112q-29-10-18 17l22 17m109-36q31-13 16 20l-19 15"/>
  <path d="M51 65l55-26 69 27-9 79-40 36H95l-40-36z"/>
  <path stroke="none" fill="${shade}" d="M60 85l6 55 35 31 25 1-25-14 46 2 15-18 6-62-38-18z"/>
  <path stroke="none" d="M68 91l69-18 19 39-13 41-48 2-24-22z"/>
  ${hairstyles[hair]}
  <path fill="#fff" stroke-width="3" d="M58 101l44 10-3 17-28-3zm61 10 45-9-11 22-30 3z"/>
  <path d="M66 98l35 12m19-1 35-12" stroke-width="7"/>
  <path d="M89 110v8m42-8v8" stroke-width="8"/>
  <path d="M110 118l-6 16 11-1" fill="none" stroke-width="3"/>
  ${expression || `<path fill="#602039" stroke-width="4" d="M88 155q19-29 45-7l5 13z"/>
  <path d="M99 149l21-1" stroke="white" stroke-width="4"/>`}`
}

function banker(hair: keyof typeof hairstyles, skin: string, shade: string, suit: string, tie: string, expression = ''): string {
  const drawing = `<svg xmlns="http://www.w3.org/2000/svg" width="660" height="660" viewBox="0 0 220 220" fill="${skin}" stroke="#12132f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path fill="${suit}" d="M13 228l9-38 63-21h53l54 20 15 39"/>
  <path fill="#fff" d="M64 178l43 59 50-61-20-10-48 2z"/>
  <path fill="${tie}" d="M88 196l21-9 21 8-13 13 6 14H92l9-15z"/>
  <path fill="${shade}" d="M83 138l4 42 24 17 25-20-2-49z"/>
  ${bankerHead(hair,shade,expression)}
  <path fill="#f7b243" d="M154 190l9 3-5 8-8-4z" stroke-width="2"/>
  <path fill="none" stroke-width="3" d="M51 189l-7 12 16 2-4 13m118-26 7 12-16 1 5 14"/>
  <g transform="rotate(-15 39 180)"><path fill="#fff" d="M9 225v-64l42-1 13 12v53"/><path fill="none" d="M18 174h18m-18 12h27m-28 9h24" stroke="#287aa9" stroke-width="4"/><path d="M11 187q-15 3-6 22l17 8q12-2 6-13l-11-3q10-7-6-14z"/></g>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(drawing)}`
}

export const portraits = [
  ...staff.map(({hair,skin,shade,suit,tie})=>banker(hair,skin,shade,suit,tie)),
  director,
]

export const cast = {
  brad: portraits[0],
  victoria: portraits[1],
  richard: portraits[3],
  oliver: banker('curls','#bb6d4a','#833f39','#36647d','#fca437',
    `<path fill="none" stroke-width="4" d="M94 156l13-6 18 2M57 104h45v27H62zm60 0h47l-6 27h-40zm-15 9h15"/>
     <path fill="#54e5d0" stroke-width="3" d="M175 126q-17 21-2 23 14-2 2-23z"/>`),
  ceo: banker('silver','#f0ad77','#c76c55','#541d45','#ffce36',
    `<path d="M89 148l43-6q-17 26-43 6z" fill="white" stroke-width="4"/>
     <path fill="#151731" d="M50 97l55 8h11l54-8-11 32-34 4-14-20-14 20-33-4z"/>
     <path stroke="#76e4ef" stroke-width="3" d="M73 106l-6 12m16-10-7 13m68-13-8 13"/>`),
  you: banker('tousled','#faad79','#cb604e','#2a4386','#ffce36',
    `<path fill="none" stroke="#8a414a" stroke-width="3" d="M72 131l20 4m35 0 19-4"/>
     <path fill="none" stroke-width="4" d="M92 153l12-3 22 2"/>`),
}

// The status picture. Each step down is one more escalation survived.
const bags = '<path fill="none" stroke="#8a414a" stroke-width="4" d="M70 131l22 5m33 0 21-5"/>'
const sweat = '<path fill="#54e5d0" stroke-width="3" d="M175 96q-17 21-2 23 14-2 2-23zM44 84q-14 17-2 19 12-2 2-19z"/>'
const wear = [
  '<path fill="none" stroke-width="5" d="M90 156q18 8 44-6"/>',
  '<path fill="none" stroke-width="5" d="M90 155l14-2 26 1"/>',
  `${bags}<path fill="none" stroke-width="5" d="M90 158l14-6 26 3"/>`,
  `${bags}${sweat}<path fill="#fff" stroke-width="4" d="M86 151l25-6 26 6-5 14H90z"/><path stroke-width="3" d="M88 157h46m-34-9v16m12-18v18m12-17v16"/>`,
  `${bags}${sweat}<path fill="#602039" stroke-width="4" d="M84 150l26-10 28 9 4 20-14 10H96l-14-12z"/><path stroke="white" stroke-width="5" d="M95 152l30-2"/><path fill="none" stroke="#ff5360" stroke-width="3" d="M70 108l12 4m-10 8 9-3m68-15-11 5m10 7-10-1"/>`,
]
export const analystWear = wear.map(expression=>banker('tousled','#faad79','#cb604e','#2a4386','#ffce36',expression))
