export type Kind = 'associate' | 'consultant' | 'vp' | 'md' | 'intern' | 'boss'

/**
 * Where someone fights from. Desk hides them when they crouch, left and right are
 * walls they lean out from, open has no cover, and ride carries them on a vehicle.
 */
export type Stance = 'desk' | 'left' | 'right' | 'open' | 'ride'

/** Metres right of and ahead of the camera once it has stopped. */
export type Post = readonly [x: number,z: number,stance: Stance]

export interface Encounter {
  /** Rail second at which the camera stops. */
  at: number
  posts: readonly Post[]
  /**
   * Waves separated by '|'. Each entry is a kind and a post number:
   * a associate, c consultant, v VP, m MD, i intern, b boss.
   */
  waves: string
  /** A prop in the set that floors everyone when hit. */
  prop?: string
  pickup?: 'coffee' | 'espresso'
}

export interface Beat {
  id: string
  chapter: 1 | 2 | 3 | 4 | 5
  name: string
  /** Cutscene that opens a chapter. Later areas follow on without one. */
  scene?: string
  /** Said over the camera on the way in, in place of the chapter's name. */
  note?: string
  /** Rail seconds from start to finish. */
  duration: number
  encounters: readonly Encounter[]
  /** Rail seconds at which something passes at head height. */
  hazards?: readonly number[]
  hazard?: string
  boss?: { name: string; title: string; health: number; lines: readonly string[] }
  lines: readonly string[]
}

const letters: Record<string,Kind> = {a:'associate',c:'consultant',v:'vp',m:'md',i:'intern',b:'boss'}

export interface Arrival { kind: Kind; post: number }

export function arrivals(waves: string): Arrival[][] {
  return waves.split('|').map(wave=>wave.trim().split(' ').map(entry=>({kind:letters[entry[0]],post:Number(entry.slice(1))})))
}

export const chapters = ['The Bullpen','The Roadshow','The Client Dinner','The Offsite','The Closing'] as const

export const route: readonly Beat[] = [
  {
    id:'bullpen',chapter:1,name:'The Bullpen',duration:32.8,
    lines:['Fix the margins!','Blue, but bluer!','Make it pop!','One more slide!','Lose the logo!','Add a footnote!','Align the decimals!','Cut ten pages!','Check page 92!','Undo my edits!'],
    encounters:[
      {at:1.6,posts:[[-1.9,4.6,'desk'],[.35,5.6,'desk'],[2.3,4.9,'desk']],waves:'a1 | a0 a2'},
      {at:6.4,posts:[[-2.3,5,'desk'],[2.1,5.2,'desk'],[0,7.6,'open']],waves:'a0 a1 | a2 a0',prop:'Mail cart'},
      {at:11.6,posts:[[-2.1,5,'left'],[.2,5.4,'desk'],[2.4,5.2,'right']],waves:'a1 i0 | c2 a0',pickup:'coffee'},
      {at:17,posts:[[0,5,'desk'],[-2.5,5.8,'desk'],[2.5,5.8,'desk']],waves:'v0 | a1 a2'},
      {at:22.4,posts:[[-2.4,5.2,'desk'],[-.7,6.6,'desk'],[1,6.6,'desk'],[2.6,5.2,'desk']],waves:'a0 a3 i1 | v2 a0',prop:'Projector screen'},
      {at:27.4,posts:[[-1.7,5.2,'left'],[1.7,6,'right'],[0,7.4,'open']],waves:'c0 c1 | m2 c0'},
    ],
  },
  {
    id:'corner',chapter:1,name:'Corner office',duration:6.4,
    boss:{name:'Brad',title:'Associate · Still online?',health:18,lines:['Just one tiny tweak!','Client loved it. Redo it!','I’m basically at the gym!','Can you hop on a call?']},
    lines:['Let’s align!','Circling back!','Pls fix. Thx.','Per my last email!'],
    encounters:[{at:2.8,posts:[[0,5.6,'desk'],[-2.5,4.8,'left'],[2.5,4.8,'right']],waves:'b0 | a1 a2 | v1 c2',pickup:'coffee'}],
  },
  {
    id:'checkin',chapter:2,name:'JFK · Bag drop',scene:'airport',duration:32.2,hazards:[9.8,20.6],hazard:'LOW SIGN',
    lines:['Print my pass!','Rebook me!','Where’s page 12?','Check the baggage fees!','Is this priority?','Aisle seat. Now!'],
    encounters:[
      {at:2.2,posts:[[-2,5,'desk'],[2,5,'desk'],[0,8,'open']],waves:'a0 a1 | c2 a0'},
      {at:7.2,posts:[[-2.4,5.2,'left'],[2.4,5.2,'right'],[0,6.8,'open']],waves:'a0 a1 i2 | v2 a0',prop:'Luggage cart'},
      {at:13,posts:[[-2,5,'desk'],[0,6.4,'desk'],[2,5,'desk']],waves:'v1 a0 | c2 a0 | a1 a2',pickup:'espresso'},
      {at:18.2,posts:[[-2.5,5.4,'left'],[-.8,7,'open'],[.9,7,'open'],[2.5,5.4,'right']],waves:'i1 a0 a3 | c1 c2 | a0 a3'},
      {at:24,posts:[[-2,5,'desk'],[2,5,'desk'],[0,7.2,'open']],waves:'a0 a1 | m2 a0 | c1 a0',prop:'Luggage cart'},
    ],
  },
  {
    id:'walkway',chapter:2,name:'Express walkway',duration:24.2,hazards:[8.6,17.6],hazard:'LOW SIGN',
    lines:['Walk me through it!','Forward the chain!','Move the deadline!','Next steps?','Take this offline!'],
    encounters:[
      {at:3,posts:[[-2.1,5.6,'open'],[2.1,5.6,'open'],[0,7.6,'open']],waves:'c0 c1 | a2 c0'},
      {at:11,posts:[[-2.4,5.4,'left'],[2.4,5.4,'right'],[0,7,'open']],waves:'a0 a1 | v2 i0 a1',prop:'Luggage cart'},
      {at:20,posts:[[-2.4,5.2,'left'],[0,6.6,'open'],[2.4,5.2,'right']],waves:'v0 v2 | c1 a0 | a2 a1',pickup:'coffee'},
    ],
  },
  {
    id:'escalator',chapter:2,name:'Departures ↑',duration:20.4,hazards:[12.8],hazard:'LOW SIGN',
    lines:['Escalate this!','Raise the ceiling!','Cut the overhead!','Rebuild the valuation!','Take it up a level!'],
    encounters:[
      {at:3.2,posts:[[-2.2,5.4,'open'],[2.2,5.4,'open'],[0,6.8,'open']],waves:'a0 a1 | c2 a0'},
      {at:9.2,posts:[[-2.2,5,'open'],[2.2,5.6,'open'],[0,6.4,'open']],waves:'v0 a2 | m1 a2 | a0'},
      {at:16.8,posts:[[-2.1,5.2,'desk'],[0,6.6,'desk'],[2.1,5.2,'desk']],waves:'a0 a2 i1 | v1 c0 c2'},
    ],
  },
  {
    id:'chase',chapter:2,name:'Cart chase · F87',note:'Nine terminals. Three minutes. One tray of spilled hummus.',duration:31,hazards:[10,19],hazard:'LOW SIGN',
    lines:['Faster turnaround!','Run the numbers!','Pull comps!','Book the fast track!','Final boarding!'],
    encounters:[
      {at:5,posts:[[-1.6,5.2,'ride'],[1.6,5.7,'ride'],[.1,7.8,'ride']],waves:'a0 a1 | c2 a0'},
      {at:12.6,posts:[[-1.6,5.1,'ride'],[1.5,5.6,'ride'],[-.1,7.8,'ride']],waves:'v0 a1 | a2 c0 | a1',prop:'Luggage train'},
      {at:22,posts:[[-1.6,5.4,'ride'],[1.6,5.2,'ride'],[0,7,'ride']],waves:'a0 a1 | m2 | c0 c1',pickup:'coffee'},
    ],
  },
  {
    id:'cabin',chapter:2,name:'Seat 1A · Richard',note:'Saturday · 7:40 AM · Over the Atlantic',duration:10.4,
    boss:{name:'Richard',title:'Managing Director · Got a minute?',health:26,lines:['One tiny change!','While you’re up!','Quick question!','It’s a seven-hour flight!']},
    lines:['Chicken or the model?','Your tray is my desk!','Do you mind?'],
    encounters:[{at:6.4,posts:[[0,5.1,'desk'],[-1.72,3.9,'desk'],[1.66,4.2,'desk'],[-1.66,6.5,'desk'],[1.7,6.2,'desk']],waves:'b0 | a1 a2 | v3 a4',pickup:'coffee'}],
  },
  {
    id:'dining',chapter:3,name:'Table for one',scene:'dinner',duration:20.05,hazards:[7.6],hazard:'FLAMBÉ',
    lines:['Expense this!','Split the bill!','Price the menu!','Send it back!','Another bottle!'],
    encounters:[
      {at:2,posts:[[-2.1,5.2,'desk'],[2.1,5.2,'desk'],[0,7,'open']],waves:'a0 a1 | i2 a0 a1'},
      {at:10,posts:[[-2.3,5,'desk'],[0,6.4,'desk'],[2.3,5,'desk']],waves:'v1 a0 | c2 a0 i1 | a0 a2',prop:'Drinks cart'},
      {at:17,posts:[[-2.4,5.2,'left'],[0,6.4,'desk'],[2.4,5.2,'right']],waves:'m1 a0 | c0 c2 | a1 a0',pickup:'espresso'},
    ],
  },
  {
    id:'courses',chapter:3,name:'The tasting menu',duration:21.9,hazards:[8,15.6],hazard:'FLAMBÉ',
    lines:['Spin the story!','New table please!','Check the margins!','More colour!','Less flavour!'],
    encounters:[
      {at:2.6,posts:[[-2.1,5.2,'desk'],[2.1,5.2,'desk'],[0,6.8,'desk']],waves:'a0 a1 v2'},
      {at:10.2,posts:[[-2.4,5.4,'desk'],[0,6.6,'open'],[2.4,5.4,'desk']],waves:'c1 a0 a2 | m1 i0 | a2 a0',prop:'Dessert tower'},
      {at:18,posts:[[-2.2,5,'desk'],[0,6.8,'desk'],[2.2,5,'desk']],waves:'v0 v2 | c1 a0 a2 | a1'},
    ],
  },
  {
    id:'kitchen',chapter:3,name:'Kitchen confidential',duration:22.8,hazards:[8.8],hazard:'FLAMBÉ',
    boss:{name:'Victoria',title:'Vice President · 347 comments',health:26,lines:['These blues aren’t the same blue!','Comment 348!','I said medium rare!','Per my markup!']},
    lines:['Cook the books!','Hot off the press!','Cut the fat!','Another round!'],
    encounters:[
      {at:3.2,posts:[[-1.9,5,'desk'],[1.9,5,'desk'],[0,7,'open']],waves:'a0 a1 | c2 i0 a1'},
      {at:11.8,posts:[[-1.9,5,'desk'],[1.9,5.6,'desk'],[0,7,'open']],waves:'m2 a0 | v0 v1 | c2 a0',prop:'Pot rack',pickup:'coffee'},
      {at:19.8,posts:[[0,5.4,'desk'],[-2,5,'desk'],[2,5,'desk']],waves:'b0 | a1 c2 | v1 a2'},
    ],
  },
  {
    id:'lift',chapter:4,name:'First chair',scene:'alps',duration:22,hazards:[8],hazard:'LOW BEAM',
    lines:['Lift the guidance!','Check the altitude!','Where’s the upside?','Quantify the drop!','Peak valuation!'],
    encounters:[
      {at:2.4,posts:[[-2.1,5.2,'ride'],[2.1,6,'ride'],[0,8.4,'ride']],waves:'a0 a1 | c2 a0'},
      {at:10,posts:[[-2.1,5.6,'ride'],[2.1,5,'ride'],[0,7.8,'ride']],waves:'v0 a1 | a2 i0 a1 | c2 a0',prop:'Fondue cabin'},
      {at:17,posts:[[-2.1,5,'ride'],[2.1,5.4,'ride'],[0,7.4,'ride']],waves:'m2 a0 | c1 v0',pickup:'coffee'},
    ],
  },
  {
    id:'piste',chapter:4,name:'Black diamond',duration:29.4,hazards:[10.4,18.4],hazard:'LOW BEAM',
    lines:['Model the downside!','Smooth the curve!','Stress test it!','Find the bottom!','Steeper returns!'],
    encounters:[
      {at:5,posts:[[-1.9,5.2,'ride'],[1.9,5.6,'ride'],[0,7.6,'ride']],waves:'a0 a1 c2'},
      {at:12.4,posts:[[-1.9,5.2,'ride'],[1.8,5.2,'ride'],[0,7.2,'ride']],waves:'c0 c1 | v2 a0 | a1 a0',prop:'Giant snowball'},
      {at:21,posts:[[-1.9,5.4,'ride'],[1.9,5.2,'ride'],[0,7.2,'ride']],waves:'v0 m1 | c2 a0 c1',pickup:'espresso'},
    ],
  },
  {
    id:'pursuit',chapter:4,name:'Snowmobile pursuit',duration:26.6,hazards:[12,20],hazard:'LOW BEAM',
    lines:['Catch me up!','Chase legal!','Who’s driving?','Run it again!','Cut them off!'],
    encounters:[
      {at:6.6,posts:[[-1.8,5.2,'ride'],[1.8,5.6,'ride'],[0,8,'ride']],waves:'a0 a1 | v2 c0'},
      {at:14.2,posts:[[-1.9,5.2,'ride'],[1.8,5.2,'ride'],[0,7.6,'ride']],waves:'m2 c0 | a1 a0 c2',prop:'Champagne sled'},
      {at:22.6,posts:[[-1.9,5.2,'ride'],[1.9,5.4,'ride'],[0,7.4,'ride']],waves:'v0 v1 | m2 c0 | a0 a1',pickup:'coffee'},
    ],
  },
  {
    id:'elevator',chapter:5,name:'Express lift',scene:'closing',duration:24.4,hazards:[8],hazard:'LOW BEAM',
    lines:['Elevator pitch!','Round it up!','Drop the floor!','Send upstairs!','Top line first!'],
    encounters:[
      {at:2,posts:[[-1.5,5.2,'open'],[1.5,5.2,'open'],[0,6.6,'open']],waves:'c0 c1 | a2 v0'},
      {at:10,posts:[[-1.6,5,'open'],[1.6,5,'open'],[0,6.6,'open']],waves:'m2 a0 | v0 c1 i2 | a0 a1'},
      {at:17,posts:[[-1.6,5.2,'open'],[1.6,5.2,'open'],[0,6.6,'open']],waves:'v0 v1 | c2 m0 | a1 a2',pickup:'espresso'},
    ],
  },
  {
    id:'penthouse',chapter:5,name:'Board approval',duration:23.6,hazards:[8.6,16.6],hazard:'PROJECTOR',
    lines:['Find the minutes!','Do we have quorum?','Sign here!','Get the CEO!','Motion to redo it!'],
    encounters:[
      {at:3,posts:[[-2.2,5,'desk'],[2.2,5,'desk'],[0,7,'desk']],waves:'a0 a1 m2'},
      {at:11,posts:[[-2.3,5.2,'desk'],[-.8,6.6,'desk'],[.9,6.6,'desk'],[2.3,5.2,'desk']],waves:'v0 v3 i1 | c1 c2 a0 | a3 m1',prop:'Chandelier'},
      {at:19.4,posts:[[-2.3,5.2,'left'],[0,6.6,'desk'],[2.3,5.2,'right']],waves:'m1 c0 c2 | v0 v2 | m1 a0',pickup:'coffee'},
    ],
  },
  {
    id:'helipad',chapter:5,name:'Final approach',duration:12.2,
    boss:{name:'Richard',title:'Managing Director · Back to v1',health:40,lines:['Actually, v6!','Print all 600!','Now change it back!','Email it too!','Where’s my pen?']},
    lines:['Clear for signing!','Get the pens!','Final comments!','Last revision!'],
    encounters:[{at:6.6,posts:[[0,6.4,'open'],[-2.5,5.4,'desk'],[2.5,5.4,'desk'],[-1.4,7.4,'open'],[1.4,7.4,'open']],waves:'b0 | a1 a2 | v1 c2 | m3 a4',pickup:'coffee'}],
  },
]
