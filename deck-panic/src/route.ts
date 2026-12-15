export const route = [
  { id:'checkin', chapter:2, name:'JFK · Bag drop', scene:'airport', cover:'case', duration:32, wave:'012103210132', hazard:'LOW SIGN', prop:'Luggage cart', lines:['Print my pass!', 'Rebook me!', 'Where’s page 12?', 'Check the baggage fees!'] },
  { id:'walkway', chapter:2, name:'Express walkway', cover:'case', duration:34, wave:'1023012301123', hazard:'LOW SIGN', prop:'Luggage cart', lines:['Walk me through it!', 'Forward the chain!', 'Move the deadline!', 'Next steps?'] },
  { id:'escalator', chapter:2, name:'Departures ↑', cover:'case', duration:32, wave:'201320102313', hazard:'LOW SIGN', prop:'Luggage cart', lines:['Escalate this!', 'Raise the ceiling!', 'Cut the overhead!', 'Rebuild the valuation!'] },
  { id:'chase', chapter:2, name:'Cart chase · F87', scene:'gate', cover:'cart', duration:38, wave:'01230132010321', hazard:'LOW SIGN', prop:'Luggage cart', lines:['Faster turnaround!', 'Run the numbers!', 'Pull comps!', 'Book the fast track!'] },
  { id:'cabin', chapter:2, name:'Seat 1A · Richard', scene:'cabin', cover:'seat', duration:0, wave:'3', lines:['One tiny change!'] },
  { id:'dining', chapter:3, name:'Table for one', scene:'dinner', cover:'tray', duration:24, wave:'0123011203', hazard:'FLAMBÉ', prop:'Drinks cart', lines:['Expense this!', 'Split the bill!', 'Add a footnote!', 'Price the menu!'] },
  { id:'courses', chapter:3, name:'The tasting menu', cover:'tray', duration:25, wave:'0312102310', hazard:'FLAMBÉ', prop:'Drinks cart', lines:['Spin the story!', 'New table please!', 'Check the margins!', 'More colour!'] },
  { id:'kitchen', chapter:3, name:'Kitchen confidential', cover:'tray', duration:26, wave:'20312031021', hazard:'FLAMBÉ', prop:'Drinks cart', lines:['Cook the books!', 'Hot off the press!', 'Cut the fat!', 'Another round!'] },
  { id:'lift', chapter:4, name:'First chair', scene:'alps', cover:'ski', duration:25, wave:'1203012013', hazard:'LOW BEAM', prop:'Snow drift', lines:['Lift the guidance!', 'Check the altitude!', 'Where’s the upside?', 'Quantify the drop!'] },
  { id:'piste', chapter:4, name:'Black diamond', cover:'ski', duration:26, wave:'23012013201', hazard:'LOW BEAM', prop:'Snow drift', lines:['Model the downside!', 'Smooth the curve!', 'Stress test it!', 'Find the bottom!'] },
  { id:'pursuit', chapter:4, name:'Snowmobile pursuit', cover:'ski', duration:26, wave:'02131023012', hazard:'LOW BEAM', prop:'Snow drift', lines:['Catch me up!', 'Chase legal!', 'Who’s driving?', 'Run it again!'] },
  { id:'elevator', chapter:5, name:'Express lift', scene:'closing', cover:'case', duration:24, wave:'2301201320', hazard:'LOW BEAM', prop:'File trolley', lines:['Elevator pitch!', 'Round it up!', 'Drop the floor!', 'Send upstairs!'] },
  { id:'penthouse', chapter:5, name:'Board approval', cover:'table', duration:26, wave:'30123023102', hazard:'PROJECTOR', prop:'File trolley', lines:['Find the minutes!', 'Do we have quorum?', 'Sign here!', 'Get the CEO!'] },
  { id:'helipad', chapter:5, name:'Final approach', cover:'case', duration:0, wave:'21032103', lines:['Clear for signing!', 'Get the pens!', 'Final comments!', 'Last revision!'] },
] as const

export type Beat = typeof route[number]
