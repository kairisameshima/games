const wheels = '<path stroke="#11162b" stroke-width="18" d="M24 57v20m112-20v20"/><path stroke="#8eabd1" stroke-width="4" d="M24 62v9m112-9v9"/>'
const cart = `${wheels}<path fill="#ffce43" d="M6 13h148l5 46H1z"/><path fill="#fff" d="M11 24h32l5 13H15zm138 0h-32l-5 13h33z"/><path fill="#152649" d="M54 24h52l-4 16H58z"/><path d="M0 52h160" stroke-width="10"/><path fill="none" d="M9 10v-130h142V10M1-120h158" stroke-width="6"/>`
const sled = '<path d="M8 68h144M40 65L26 39m94 26 14-26" stroke-width="9"/><path fill="#f04743" d="M4 39l25-36h102l25 36-42 14H46z"/><path fill="#ffed80" d="M45 17h70l-13 14H58z"/><path fill="#182747" d="M48 37h64L99 59H61z"/>'
const bags = '<path d="M28 19V7h15v12m52 5V12h15v12" fill="none"/><rect x="9" y="15" width="55" height="47" rx="6" fill="#ff765b"/><rect x="70" y="20" width="76" height="42" rx="6" fill="#5953be"/><path d="M24 16v44m23-44v44m38-40v40m45-40v40"/><path d="M100 19v14h14V19" fill="#ffd332"/>'
const trolley = `${wheels}<path d="M2 3h12v60h139" stroke-width="7" fill="none"/>`
const tray = '<path d="M25 57a55 45 0 0 1 110 0z" fill="#cadbf5"/><path fill="#fff" stroke="none" d="M37 48q6-26 37-28L54 48z"/><circle cx="80" cy="10" r="7" fill="#ffcb4f"/><path d="M10 57h140l-12 10H22z" fill="#f7b63a"/>'
const snow = '<path d="M3 63q4-33 36-28 17-60 67-17 31-4 32 22 19 2 19 23z" fill="#e0fcff"/><path stroke="none" fill="#86c6ed" d="M7 60l40-15 11-19 9 21 45-23-10 25 42 11z"/>'
const files = '<path fill="#ffcc45" d="M32 60V20h22V8h64v52z"/><path d="M32 30h86M32 45h86" stroke="#fff" stroke-width="8"/>'
const rail = '<path d="M5 6h150v11H5zM23 17h9v55h-9zm105 0h9v55h-9z" fill="#b8d8ed"/>'
const chair = `${rail}<path d="M15 5v-97h130V5M80-92v-69" fill="none" stroke-width="6"/><path d="M13 47h52m30 0h52" stroke="#f45848" stroke-width="10"/>`
const legs = '<path d="M42 0h74l-4 64H86L78 20 62 62H36z" fill="#2a3864"/><path d="M29 62h35v9H24zm56 0h30l13 10H85z"/>'
const skis = `${legs}<path d="M10 74h57m14 0h68" stroke="#fc4949" stroke-width="8"/>`
const table = '<path d="M0 2h160v59H0z" fill="#fff4da"/><path fill="#dc5666" d="M49 2h62v59H49z"/><path fill="#ffcd54" d="M0 0h160v9H0z"/>'
const seat = '<path fill="#29477c" d="M6 78V16Q6 2 24 2h112q18 0 18 14v62z"/><path fill="#f3f6ff" d="M35 2h90v34H35z"/>'
const vehicles: Record<string,string> = {checkin:bags,walkway:legs,escalator:rail,chase:cart,cabin:seat,dining:table,courses:tray,kitchen:tray,lift:chair,piste:skis,pursuit:sled,elevator:rail,penthouse:table,helipad:legs}
const props: Record<string,string> = {'Luggage cart':bags+trolley,'Drinks cart':tray+trolley,'Snow drift':snow,'File trolley':files+trolley}

export function illustration(name: string): string {
  return `<svg viewBox="0 0 160 80" stroke="#11162b" fill="#11162b" stroke-width="4" stroke-linejoin="round">${vehicles[name] ?? props[name]}</svg>`
}
