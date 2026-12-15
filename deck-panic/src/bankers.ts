import director from './director.svg'

const hairstyles = {
  part: `<path fill="#442641" d="M54 116L38 75l12 2-7-20 16 4q27-59 101-27l11-8-2 14q33 10 8 82l-17-17-8-40-41 14-45 1-2 31z"/>
    <path stroke="none" fill="#98534c" d="M53 65l42-33 43 1-48 15 40-5-64 23zm111-17 13 17-7 16z"/>`,
  bob: `<path fill="#301b3b" d="M36 182Q5 40 82 28q81-33 108 49l14 108-50 19-9-50 26-49-28-40-48 39-37 12 29 58-14 26z"/>
    <path stroke="none" fill="#793d62" d="M33 125q0-78 47-89l41-7-45 21zm12-16 13-37 73-36-45 43zm116-60 21 29 12 91-21-76z"/>`,
  curls: `<path fill="#281c39" d="M54 116q-27 0-17-29-22-16 2-34-3-28 24-24 7-27 36-14 22-23 44 3 32-11 38 19 31 3 15 34 21 23-20 48l-12-35-18-12-34 5-39-7z"/>
    <path fill="none" stroke="#674466" d="M45 65q-4-14 16-13-2-18 20-14 3-20 24-10m12 7q10-15 20 2m21 9q21 1 16 19"/>`,
}

function banker(hair: keyof typeof hairstyles, skin: string, shade: string, suit: string, tie: string): string {
  const drawing = `<svg xmlns="http://www.w3.org/2000/svg" width="660" height="660" viewBox="0 0 220 220" fill="${skin}" stroke="#12132f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
  <path fill="${suit}" d="M13 228l9-38 63-21h53l54 20 15 39"/>
  <path fill="#fff" d="M64 178l43 59 50-61-20-10-48 2z"/>
  <path fill="${tie}" d="M88 196l21-9 21 8-13 13 6 14H92l9-15z"/>
  <path fill="${shade}" d="M83 138l4 42 24 17 25-20-2-49z"/>
  <path d="M54 112q-29-10-18 17l22 17m109-36q31-13 16 20l-19 15"/>
  <path d="M51 65l55-26 69 27-9 79-40 36H95l-40-36z"/>
  <path stroke="none" fill="${shade}" d="M60 85l6 55 35 31 25 1-25-14 46 2 15-18 6-62-38-18z"/>
  <path stroke="none" d="M68 91l69-18 19 39-13 41-48 2-24-22z"/>
  ${hairstyles[hair]}
  <path fill="#fff" stroke-width="3" d="M58 101l44 10-3 17-28-3zm61 10 45-9-11 22-30 3z"/>
  <path d="M66 98l35 12m19-1 35-12" stroke-width="7"/>
  <path d="M89 110v8m42-8v8" stroke-width="8"/>
  <path d="M110 118l-6 16 11-1" fill="none" stroke-width="3"/>
  <path fill="#602039" stroke-width="4" d="M88 155q19-29 45-7l5 13z"/>
  <path d="M99 149l21-1" stroke="white" stroke-width="4"/>
  <path fill="#f7b243" d="M154 190l9 3-5 8-8-4z" stroke-width="2"/>
  <path fill="none" stroke-width="3" d="M51 189l-7 12 16 2-4 13m118-26 7 12-16 1 5 14"/>
  <g transform="rotate(-15 39 180)"><path fill="#fff" d="M9 225v-64l42-1 13 12v53"/><path fill="none" d="M18 174h18m-18 12h27m-28 9h24" stroke="#287aa9" stroke-width="4"/><path d="M11 187q-15 3-6 22l17 8q12-2 6-13l-11-3q10-7-6-14z"/></g>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(drawing)}`
}

export const portraits = [
  banker('part', '#ffbd83', '#df7858', '#344d89', '#fb465e'),
  banker('bob', '#ffd0a1', '#eb8566', '#127c89', '#ffc338'),
  banker('curls', '#bb6d4a', '#833f39', '#793e72', '#54e5d0'),
  director,
]
