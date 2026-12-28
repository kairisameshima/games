export type Hairstyle = 'part' | 'bob' | 'curls' | 'silver' | 'tousled' | 'bun' | 'crop'
export type Eyewear = 'none' | 'glasses' | 'shades'
export type Build = 'lean' | 'square' | 'broad'
export type Outfit = 'suit' | 'waiter' | 'chef' | 'vest' | 'parka' | 'shirt'

export interface Look {
  hair: Hairstyle
  hairColor: string
  hairLight: string
  skin: string
  shade: string
  suit: string
  dark: string
  light: string
  tie: string
  build: Build
  eyewear: Eyewear
  outfit: Outfit
  /** Painted age lines for the people who cause them. */
  lined?: boolean
}

const brad: Look = {
  hair:'part',hairColor:'#442641',hairLight:'#98534c',skin:'#ffbd83',shade:'#df7858',
  suit:'#3d5aa3',dark:'#1b285a',light:'#6c8fdc',tie:'#fb465e',build:'square',eyewear:'none',outfit:'suit',
}
const victoria: Look = {
  hair:'bob',hairColor:'#3a2046',hairLight:'#8a4870',skin:'#ffd0a1',shade:'#eb8566',
  suit:'#16909c',dark:'#0d405a',light:'#48d6c6',tie:'#ffc338',build:'lean',eyewear:'none',outfit:'suit',
}
const consultant: Look = {
  hair:'curls',hairColor:'#33234a',hairLight:'#74507c',skin:'#bb6d4a',shade:'#833f39',
  suit:'#8d4585',dark:'#42274f',light:'#d383bb',tie:'#54e5d0',build:'lean',eyewear:'none',outfit:'suit',
}
const richard: Look = {
  hair:'silver',hairColor:'#c9d1e6',hairLight:'#f2f5ff',skin:'#ffb988',shade:'#e07a58',
  suit:'#39509a',dark:'#1a2350',light:'#6684d3',tie:'#ff3d50',build:'broad',eyewear:'glasses',outfit:'suit',lined:true,
}
const oliver: Look = {
  hair:'curls',hairColor:'#33234a',hairLight:'#74507c',skin:'#bb6d4a',shade:'#833f39',
  suit:'#eef4ff',dark:'#5a7ba6',light:'#ffffff',tie:'#fca437',build:'lean',eyewear:'glasses',outfit:'shirt',
}
const ceo: Look = {
  hair:'silver',hairColor:'#d8deef',hairLight:'#ffffff',skin:'#f0ad77',shade:'#c76c55',
  suit:'#6b2458',dark:'#3a0f33',light:'#a34a89',tie:'#ffce36',build:'square',eyewear:'shades',outfit:'suit',lined:true,
}
const waiter: Look = {
  hair:'crop',hairColor:'#2a2038',hairLight:'#5b4a6c',skin:'#e79a68',shade:'#a95a44',
  suit:'#fdfbf2',dark:'#23264a',light:'#ffffff',tie:'#eb3851',build:'lean',eyewear:'none',outfit:'waiter',
}
const chef: Look = {
  hair:'crop',hairColor:'#7a3a22',hairLight:'#b86a3c',skin:'#ffc79a',shade:'#e08866',
  suit:'#fffdf5',dark:'#9fb0cb',light:'#ffffff',tie:'#e2483f',build:'broad',eyewear:'none',outfit:'chef',
}
const traveller: Look = {
  hair:'bun',hairColor:'#8a3f2a',hairLight:'#d07a45',skin:'#f5b98d',shade:'#c97658',
  suit:'#e2843f',dark:'#8a4220',light:'#ffb36b',tie:'#fff3d0',build:'lean',eyewear:'none',outfit:'parka',
}

const analyst: Look = {
  hair:'tousled',hairColor:'#28213d',hairLight:'#554364',skin:'#faad79',shade:'#cb604e',
  suit:'#2f4c9c',dark:'#1a2a5e',light:'#4d70cb',tie:'#ffce36',build:'lean',eyewear:'none',outfit:'suit',
}

const vp: Look = {
  hair:'bun',hairColor:'#2b1f3f',hairLight:'#6b4b78',skin:'#c98058',shade:'#8f4d40',
  suit:'#1f8f86',dark:'#0f4a52',light:'#56d3bd',tie:'#ffc338',build:'lean',eyewear:'glasses',outfit:'suit',
}
const director: Look = {
  hair:'silver',hairColor:'#8f99b5',hairLight:'#c9d1e6',skin:'#f2ab80',shade:'#c9704f',
  suit:'#4b4f68',dark:'#25283d',light:'#7f86a8',tie:'#c8a13a',build:'broad',eyewear:'none',outfit:'suit',lined:true,
}
const associates: readonly Look[] = [
  {...brad,suit:'#3d5aa3'},
  {...brad,hair:'crop',hairColor:'#241c34',hairLight:'#57446b',skin:'#8f5438',shade:'#5f3230',suit:'#5b6480',dark:'#2c3147',light:'#8f99ba',tie:'#54e5d0'},
  {...brad,hair:'bob',hairColor:'#a4502c',hairLight:'#e08a4c',skin:'#ffd9b5',shade:'#e59a7a',suit:'#3b4c86',dark:'#1d274f',light:'#6f86cf',tie:'#ff9a3d',build:'lean'},
  {...brad,hair:'crop',hairColor:'#e0a63e',hairLight:'#ffd77a',skin:'#ffc79a',shade:'#e08866',suit:'#4a5f9e',dark:'#222e58',light:'#7e97da',tie:'#9c6bd6'},
]

// Suit colour marks the rank, so only faces and hair change within one.
const consultants: readonly Look[] = [
  consultant,
  {...consultant,hair:'bob',hairColor:'#e8b04a',hairLight:'#ffe08a',skin:'#ffd9b5',shade:'#e59a7a',eyewear:'glasses'},
  {...consultant,hair:'crop',hairColor:'#2a2038',hairLight:'#5b4a6c',skin:'#e0a070',shade:'#a9634a',build:'square'},
]
const vps: readonly Look[] = [
  vp,
  {...vp,hair:'part',hairColor:'#8a3f2a',hairLight:'#d07a45',skin:'#ffd0a8',shade:'#e08a6c',build:'square'},
  {...vp,hair:'curls',hairColor:'#33234a',hairLight:'#74507c',skin:'#8f5438',shade:'#5f3230',eyewear:'none'},
]
const directors: readonly Look[] = [
  director,
  {...director,hair:'bob',hairColor:'#c9d1e6',hairLight:'#f2f5ff',skin:'#ffd0a1',shade:'#eb8566',build:'square',eyewear:'glasses'},
]

export const looks = {analyst,vp,director,brad,victoria,consultant,richard,oliver,ceo,waiter,chef,traveller}

type Cast = 'associate' | 'consultant' | 'vp' | 'md' | 'intern' | 'boss'

const bosses: Record<string,Look> = {
  corner:{...brad,outfit:'vest',suit:'#24408a',light:'#3d62bd'},cabin:richard,kitchen:victoria,helipad:richard,
}

function civilian(chapter: number,serial: number): Look {
  if (chapter===3) return serial%2 ? waiter : chef
  return chapter===4 || (chapter===2 && serial%2) ? traveller : oliver
}

/** Who turns up for a given job. Off-site, juniors wear the finance vest and seniors a parka. */
export function casting(kind: Cast,chapter: number,beat: string,serial: number): Look {
  if (kind==='boss') return bosses[beat]
  if (kind==='intern') return civilian(chapter,serial)
  const ranks = kind==='associate' ? associates : kind==='vp' ? vps : kind==='md' ? directors : consultants
  const look = ranks[serial%ranks.length]
  return chapter===4 ? {...look,outfit:kind==='associate' || kind==='consultant' ? 'vest' : 'parka'} : look
}
