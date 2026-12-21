const shapes = {
  ticket: '<path d="M3 5h18v5a2 2 0 0 0 0 4v5H3v-5a2 2 0 1 0 0-4Z"/><path d="M15 6v2m0 3v2m0 3v2"/>',
  shop: '<path d="M14 5.5 18.5 10M8 3h7l6 6-3 3-2-2L6 21l-3-3L14 8l-3-3-5 1Z"/>',
  cash: '<path d="M20 10V6H5a2 2 0 0 1 0-4h12v4M3 4v14a2 2 0 0 0 2 2h15v-5"/><rect x="14" y="10" width="8" height="5" rx="2"/><path d="M17 12.5h.2"/>',
  ledger: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 8h3m-3 8h3m6-7h5m-5 4h3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .2-1 2M12 17h.01"/>',
  sound: '<path d="M3 9h4l5-4v14l-5-4H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  arrow: '<path d="m9 5 7 7-7 7"/>',
  play: '<path fill="currentColor" d="m6 4 13 8-13 8Z"/>',
  pause: '<path stroke-width="5" d="M7 5v14M17 5v14"/>',
  guests: '<circle cx="9" cy="7" r="3.5"/><path d="M2 20v-2a7 5 0 0 1 14 0v2M16 4a3 3 0 0 1 0 6m2 4q4 1 4 6"/>',
  star: '<path fill="currentColor" stroke="none" d="m12 0 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 3"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  seat: '<path d="M5 11V6q0-3 3-3h8q3 0 3 3v5M5 19v2m14-2v2M3 11h3v4h12v-4h3v8H3Z"/>',
  film: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 4v16M18 4v16M2 9h4m12 0h4M2 15h4m12 0h4M6 12h12"/>',
  popcorn:
    '<path d="m5 9 2 12h10l2-12ZM4 9h16a3 3 0 0 0-3-4 3 3 0 0 0-5-1 3 3 0 0 0-5 1 3 3 0 0 0-3 4ZM10 9l1 12m3-12-1 12"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18M8 15h2m4 0h2"/>',
  broom: '<path d="m19 2-8 10m-4-2 8 6-4 6-9-7Zm-3 8 4-4"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
}
export type Icon = keyof typeof shapes

export function icon(name: Icon): string {
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`
}
