import { Kitchen } from './game.ts'
import { catalog, choose, flipCoins, maxMultiplier, readProfile, reward, serveCoins, shelves, type Profile, type Shelf } from './progression.ts'
import type { View } from './view.ts'

const saveKey = 'butterflip.kitchen.v1'
const dialog = document.querySelector<HTMLDialogElement>('#shop')!
const tabs = document.getElementById('shelves')!
const buy = document.getElementById('buy')!
const label = document.getElementById('item-name')!
const wallet = document.getElementById('wallet')!
const preview = new Kitchen()
const balances = document.querySelectorAll('[data-balance]')
let profile = readProfile(localStorage.getItem(saveKey))
let shelf: Shelf = 'sill'
let item: string = profile.equipped[shelf]
let view: View

function balance(): void {
  for (const counter of balances) counter.textContent = String(profile.coins)
}

function save(next: Profile): void {
  localStorage.setItem(saveKey, JSON.stringify(next))
  profile = next
  balance()
}

export function earn(streak: number, flipped: boolean): void {
  const coins = reward(streak, flipped)
  save({ ...profile, coins: profile.coins + coins })
  const gain = document.getElementById('gain')!
  gain.textContent = `+${coins}` + (streak > 1 ? ` · ${Math.min(maxMultiplier, streak)}× serve` : '')
  gain.animate([{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], 1400)
}

function showItem(): void {
  const items: Record<string, readonly [string, number]> = catalog[shelf]
  const [name, price] = items[item]
  const equipped = profile.equipped[shelf] === item
  const owned = !price || profile.owned.includes(item)
  label.textContent = name
  buy.textContent = equipped ? 'Equipped' : owned ? 'Equip' : `Buy & equip · ${price} coins`
  buy.toggleAttribute('disabled', equipped || (!owned && price > profile.coins))
  dialog.dataset.shelf = shelf
  for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.id === `shelf-${shelf}`))
  view.equip({ ...profile.equipped, [shelf]: item })
  view.draw(preview, 0)
}

function selectShelf(category: Shelf): void {
  shelf = category
  item = profile.equipped[shelf]
  showItem()
}

function browse(direction: number): void {
  const ids = Object.keys(catalog[shelf])
  item = ids[(ids.indexOf(item) + direction + ids.length) % ids.length]
  showItem()
}

export function setupShop(renderer: View): void {
  view = renderer
  view.equip(profile.equipped)
  balance()
  document.getElementById('rates')!.textContent = `${flipCoins} per clean flip · ${serveCoins} per pancake × streak (up to ${maxMultiplier}×)`
  for (const category of Object.keys(shelves) as Shelf[]) {
    const tab = document.createElement('button')
    tab.id = `shelf-${category}`
    tab.textContent = shelves[category]
    tab.onclick = () => selectShelf(category)
    tabs.append(tab)
  }
  window.addEventListener('storage', event => {
    if (event.key !== saveKey && event.key !== null) return
    profile = readProfile(localStorage.getItem(saveKey))
    balance()
    if (dialog.open) showItem()
    else view.equip(profile.equipped)
  })
  wallet.onclick = openShop
  document.getElementById('open-shop')!.onclick = openShop
  document.getElementById('prev-item')!.onclick = () => browse(-1)
  document.getElementById('next-item')!.onclick = () => browse(1)
  buy.onclick = () => {
    const next = choose(profile, shelf, item)
    if (next !== profile) save(next)
    showItem()
  }
  document.getElementById('close-shop')!.onclick = () => dialog.close()
  dialog.onclose = () => view.equip(profile.equipped)
}

function openShop(): void {
  dialog.showModal()
  selectShelf(shelf)
}

export function previewing(): boolean {
  return dialog.open
}

export function redrawPreview(): void {
  view.draw(preview, 0)
}
