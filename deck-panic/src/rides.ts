const wheels = '<path stroke="#11162b" stroke-width="18" d="M24 57v20m112-20v20"/><path stroke="#8eabd1" stroke-width="4" d="M24 62v9m112-9v9"/>'
const bags = '<path d="M28 19V7h15v12m52 5V12h15v12" fill="none"/><rect x="9" y="15" width="55" height="47" rx="6" fill="#ff765b"/><rect x="70" y="20" width="76" height="42" rx="6" fill="#5953be"/><path d="M24 16v44m23-44v44m38-40v40m45-40v40"/><path d="M100 19v14h14V19" fill="#ffd332"/>'
const trolley = `${wheels}<path d="M2 3h12v60h139" stroke-width="7" fill="none"/>`
const tray = '<path d="M25 57a55 45 0 0 1 110 0z" fill="#cadbf5"/><path fill="#fff" stroke="none" d="M37 48q6-26 37-28L54 48z"/><circle cx="80" cy="10" r="7" fill="#ffcb4f"/><path d="M10 57h140l-12 10H22z" fill="#f7b63a"/>'
const snow = '<path d="M3 63q4-33 36-28 17-60 67-17 31-4 32 22 19 2 19 23z" fill="#e0fcff"/><path stroke="none" fill="#86c6ed" d="M7 60l40-15 11-19 9 21 45-23-10 25 42 11z"/>'
const files = '<path fill="#ffcc45" d="M32 60V20h22V8h64v52z"/><path d="M32 30h86M32 45h86" stroke="#fff" stroke-width="8"/>'
const props: Record<string,string> = {'Luggage cart':bags+trolley,'Drinks cart':tray+trolley,'Snow drift':snow,'File trolley':files+trolley}

export function illustration(name: string): string {
  return `<svg viewBox="0 0 160 80" stroke="#11162b" fill="#11162b" stroke-width="4" stroke-linejoin="round">${props[name]}</svg>`
}
