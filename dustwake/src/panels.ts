import { dockedAt, market, sites, spire, type Device } from './basin.ts'
import { chartPanel, drawChart, factions, siteName } from './chart.ts'
import type { Expedition } from './expedition.ts'
import { icon } from './icons.ts'
import { catalog, devices, expeditionGoal, hullPatch, inPort, maxTier, platePrice, powered, salePrice, upgradePrice, type Logbook, type Unit } from './workshop.ts'

const headings = {
  chart: 'Navigation chart', site: 'Field crew', haul: 'Salvage report', bench: 'Workshop',
  circuit: 'Repair bench', trade: 'Parts exchange', mods: 'Outfit crawler',
  journal: 'Basin log', finish: 'Longwave transmission', pause: 'Paused', reset: 'Start over?',
}
export type Panel = keyof typeof headings
export const modal = document.querySelector<HTMLElement>('#modal')!

function money(book: Logbook): string {
  return `<div class="funds">${icon('credit')}${book.credits}${icon('plate')}${book.plates}</div>`
}

function componentRow(book: Logbook, item: Unit, trade: boolean): string {
  const device = catalog[item.kind]
  const price = salePrice(book,item)
  const action = trade ? `<button data-act="sell" data-index="${item.id}">Sell ${icon('credit')}${price}</button>` : item.fixed ? '<span class="good">Ready</span>' : `<button data-act="fix" data-index="${item.id}">${icon('bench')}Repair</button>`
  return `<div class="row"><div class="tile">${icon(item.kind)}</div><div><b>${device.name}</b><small>${item.fixed ? 'Restored' : 'Damaged'}${trade ? '' : ` · ${price} cr`}</small></div>${action}</div>`
}

function inventory(book: Logbook, trade: boolean): string {
  if (!book.cargo.length) return `<div class="empty">No devices in the hold.<button class="secondary" data-act="scan">${icon('scan')}Scan for salvage</button></div>`
  return `<div class="list">${book.cargo.map(item => componentRow(book,item,trade)).join('')}</div>`
}

function modRow(book: Logbook, kind: Device): string {
  const device = catalog[kind]
  const tier = book.mods[kind]
  const price = upgradePrice(book,kind)
  const barter = book.cargo.some(item => item.fixed && item.kind === kind)
  const buy = `<button data-act="buy" data-kind="${kind}" ${book.credits < price ? 'disabled' : ''}>${icon('credit')}${price}</button>`
  const swap = `<button data-act="swap" data-kind="${kind}" ${barter ? '' : 'disabled'}>Trade ${icon(kind)}</button>`
  return `<div class="row upgrade"><div class="tile">${icon(kind)}</div><div><b>${device.upgrade} <span>${tier}/${maxTier}</span></b><small>${device.effect} · ${device.name}</small></div>${tier === maxTier ? '<span class="good">Max</span>' : `<div class="cost">${swap}${buy}</div>`}</div>`
}

function workshop(book: Logbook): string {
  const free = inPort(book)
  const patchLabel = free ? 'Free overhaul' : `+${hullPatch}% · 2 plates`
  return `${money(book)}<div class="row hull-row"><div class="tile">${icon('hull')}</div><div><b>Hull · ${book.hull}%</b><small>${book.hull === 100 ? 'At full strength' : patchLabel}</small></div><button data-act="patch" ${book.hull === 100 || (!free && book.plates < 2) ? 'disabled' : ''}>Patch hull</button></div>
    <div class="eyebrow">Cargo hold · ${book.cargo.length}</div>${inventory(book,false)}
    <p>Restore a device for a higher sale price or trade it directly for a matching upgrade.</p>
    <div class="pair"><button class="secondary" data-act="trade">Sell parts</button><button class="primary" data-act="mods">Upgrades</button></div>`
}

function exchange(book: Logbook, mods: boolean): string {
  const tabs = `<div class="tabs"><button data-act="trade" class="${mods ? '' : 'active'}">Sell parts</button><button data-act="mods" class="${mods ? 'active' : ''}">Upgrades</button></div>`
  const location = inPort(book) ? 'Copper Quay · +25% on all sales' : 'Longwave trading · courier pickup'
  const plates = `<div class="row"><div class="tile">${icon('plate')}</div><div><b>Hull plate × ${book.plates}</b><small>Two plates patch ${hullPatch}% hull</small></div><button data-act="sell-plate" ${book.plates ? '' : 'disabled'}>Sell 1 ${icon('credit')}${platePrice(book)}</button></div>`
  const content = mods ? `<p>Pay credits or trade one restored device. Each upgrade has two tiers.</p>${devices.map(kind => modRow(book,kind)).join('')}` : `${plates}${inventory(book,true)}`
  return `${money(book)}<div class="eyebrow">${icon('market')}${location}</div>${tabs}${content}<button class="secondary" data-act="bench">${icon('bench')} Workshop</button>`
}

function sitePanel(game: Expedition): string {
  const site = sites[dockedAt(game.book)]
  const extra = game.book.mods.relay*2
  const risk = site.threat ? `${factions[site.threat]} · defend the crew` : 'No hostiles detected'
  return `<div class="eyebrow">${icon(site.kind)}${siteName[site.kind]}</div><h2>${site.name}</h2>
    <p>${site.description}</p><div class="crew"><div>M</div><div>N</div><div>P</div><span>Mica, Nori & Pip<small>Ready to deploy</small></span></div>
    <p>Both routes recover a sky chart. The crew can strip this site only once.</p>
    <button class="choice" data-act="light"><span>Surface sweep ${icon('right')}</span><small>1 device · ${3+extra} plates · safe</small></button>
    <button class="choice primary" data-act="deep"><span>Deep salvage ${icon('right')}</span><small>2 devices · ${6+extra} plates</small><small>${risk}</small></button>`
}

function haulPanel(game: Expedition): string {
  const {book,field,deep} = game
  const recovered = book.cargo.slice(deep ? -2 : -1)
  const completed = !book.beacon && book.cleared.length === expeditionGoal
  return `<div class="eyebrow">${game.defeated ? 'Crew withdrew · surface haul' : 'Crew aboard · all hands safe'}</div><h2>${sites[field].name}</h2>
    <div class="manifest">${recovered.map(item => `<div>${icon(item.kind)}${catalog[item.kind].name}<b>Damaged</b></div>`).join('')}
    <div>${icon('plate')}Hull plates<b>+${(deep ? 6 : 3)+book.mods.relay*2}</b></div><div>${icon('chart')}Sky chart<b>${book.cleared.length} recovered</b></div></div>
    <blockquote>${sites[field].recording}</blockquote>
    ${completed ? '<p class="good">Course unlocked. Bring the charts to Lantern Spire.</p>' : ''}
    <div class="pair"><button class="secondary" data-act="${completed ? 'spire' : 'scan'}">${completed ? 'Plot spire' : 'Scan again'}</button><button class="primary" data-act="bench">${icon('bench')}Workshop</button></div>`
}

function circuitPanel(book: Logbook, id: number, board: number[]): string {
  const unit = book.cargo.find(item => item.id === id)!
  const active = powered(board)
  const tiles = board.map((bits,i) => {
    const exits = ['north','east','south','west'].filter((_,side) => bits & (1<<side)).join(' and ')
    const path = ['M24 24V0','M24 24H48','M24 24V48','M24 24H0'].filter((_,side) => bits & (1<<side)).join(' ')
    return `<button class="trace ${active.has(i) ? 'live' : ''}" data-act="turn" data-index="${i}" aria-label="Tile ${i+1}, ${exits}${active.has(i) ? ', live' : ''}" ${unit.fixed ? 'disabled' : ''}><svg viewBox="0 0 48 48" fill="none" stroke="currentColor"><path d="${path}" stroke-width="5"/><circle cx="24" cy="24" r="5" fill="var(--panel)" stroke-width="2"/></svg></button>`
  }).join('')
  return `<div class="eyebrow">${icon(unit.kind)}${catalog[unit.kind].name}</div><p>${unit.fixed ? 'Circuit live. The device is ready to sell or trade.' : 'Tap to rotate. Connect the left power lead to the lower right socket.'}</p>
    <div id="circuit" class="${unit.fixed ? 'complete' : ''}">${tiles}</div>
    ${unit.fixed ? `<div class="pair"><button class="secondary" data-act="trade">Sell · ${salePrice(book,unit)} cr</button><button class="primary" data-act="mods">Trade for upgrade</button></div>` : ''}
    <button class="secondary" data-act="bench">Back to workshop</button>`
}

function logPanel(book: Logbook): string {
  const ready = book.cleared.length >= expeditionGoal
  const records = book.cleared.map(i => `<details><summary>${sites[i].name}</summary><p>${sites[i].recording}</p></details>`).join('')
  return `<div class="eyebrow">${icon('drive')}Morrow 07 · ${(book.odometer/1000).toFixed(2)} km</div>
    <h2>${book.beacon ? 'A light in the basin' : 'Bring the convoy home'}</h2>
    <p>${book.beacon ? 'Lantern Spire is lit. Keep exploring to recover the rest of the basin’s stories.' : 'The last convoy is waiting beyond the dunes. Scan the horizon and recover sky charts from three wrecks or ruins. Take them to Lantern Spire to guide the convoy home.'}</p>
    <div class="manifest"><div>Sky charts<b>${book.cleared.length} / ${sites.length-2}</b></div><div>Lantern Spire<b>${book.beacon ? 'Lit' : ready ? 'Ready' : `${expeditionGoal-book.cleared.length} more needed`}</b></div></div>
    ${records}<button class="primary" data-act="${ready && !book.beacon ? 'spire' : 'scan'}">${ready && !book.beacon ? 'Plot Lantern Spire' : 'Scan horizon'}</button>
    <button class="secondary" data-act="port">${icon('market')}Copper Quay · trade & repairs</button>`
}

function pausePanel(game: Expedition, saved: boolean): string {
  return `<div class="eyebrow">${saved ? 'Autosave · this browser' : 'Storage unavailable · session only'}</div>
    <h2>Saltwind Basin</h2><p>Drive with WASD or the arrows. Drag to orbit, scroll to zoom, press C for the driver’s cab. Use X to brake or take over from the pilot.</p>
    <p>Space opens the scanner. Center a signal, plot a course, then set out. Send the crew on a safe sweep or defend a deep haul. Tap enemies to fire and use Space to shield.</p>
    <p>Repair devices in the workshop, then sell or trade them. Three charts relight Lantern Spire.</p>
    <button class="primary" data-act="close">Resume</button>
    ${game.phase === 'drive' ? `<div class="pair"><button class="secondary" data-act="photo">${icon('photo')}Photo mode</button><button class="secondary" data-act="journal">Basin log</button></div>` : ''}
    <a class="secondary" href="https://kabosugames.com/">${icon('kabosu')}All games</a>
    <button class="plain" data-act="reset">New expedition</button>`
}

export type Selection = { site: number; item: number; board: number[]; saved: boolean }

export function showPanel(panel: Panel, game: Expedition, selection: Selection): void {
  const {book} = game
  let html: string
  switch (panel) {
    case 'chart': html = chartPanel(game,selection.site); break
    case 'site': html = sitePanel(game); break
    case 'haul': html = haulPanel(game); break
    case 'bench': html = workshop(book); break
    case 'circuit': html = circuitPanel(book,selection.item,selection.board); break
    case 'trade': case 'mods': html = exchange(book,panel === 'mods'); break
    case 'journal': html = logPanel(book); break
    case 'pause': html = pausePanel(game,selection.saved); break
    case 'reset': html = `<p>Clear this expedition’s cargo, log and upgrades and return to the first dune?</p><div class="pair"><button class="secondary" data-act="pause">Keep playing</button><button class="primary" data-act="restart">Start over</button></div>`; break
    case 'finish': html = `<div class="eyebrow">${icon('beacon')}${sites[spire].name} · online</div><h2>Light received</h2><blockquote>Morrow, we see you. Twelve ships turning for ${sites[market].name}. Leave the kettle on.</blockquote><p>${book.cleared.length} sites recovered · ${(book.odometer/1000).toFixed(2)} km travelled. The basin is still yours to explore.</p><button class="primary" data-act="close">Keep exploring</button>`; break
  }
  const same = modal.dataset.panel === panel && !modal.hidden
  const scroll = same ? modal.querySelector('section')!.scrollTop : 0
  const listScroll = same ? modal.querySelector('.list')?.scrollTop : 0
  modal.dataset.panel = panel
  modal.innerHTML = `<section role="dialog" aria-modal="true" aria-label="${headings[panel]}"><div class="panel-head"><strong>${headings[panel]}</strong><button class="round" aria-label="Close" data-act="close">${icon('close')}</button></div><div class="content">${html}</div><div id="feedback" role="status" hidden></div></section>`
  modal.hidden = false
  modal.querySelector('section')!.scrollTop = scroll
  if (listScroll) modal.querySelector('.list')!.scrollTop = listScroll
  if (panel === 'chart') drawChart(game,selection.site)
}
