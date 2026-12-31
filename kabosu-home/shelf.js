const dialog = document.querySelector('dialog')
const tray = dialog.querySelector('.tray')
const ticket = dialog.querySelector('.ticket')
const title = ticket.querySelector('h2')
const description = ticket.querySelector('p')
const play = ticket.querySelector('.play')
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
let selected

function liftCase(link) {
  const origin = link.getBoundingClientRect()
  const destination = tray.getBoundingClientRect()
  const x = origin.left + origin.width / 2 - destination.left - destination.width / 2
  const y = origin.top + origin.height / 2 - destination.top - destination.height / 2
  const scale = origin.width / destination.width
  tray.animate([
    { transform: `translate(${x}px, ${y}px) scale(${scale})` },
    { transform: 'scale(1.03)', offset: .8 },
    { transform: 'none' }
  ], { duration: 390, easing: 'cubic-bezier(.25,.7,.24,1)' })
  ticket.animate([
    { opacity: 0, transform: 'translateY(14px)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 200, delay: 130, fill: 'backwards' })
}

function takeCase(event) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  selected = event.currentTarget
  title.textContent = selected.getAttribute('aria-label')
  description.textContent = selected.dataset.description
  play.href = selected.href
  tray.append(selected.querySelector('.box'))
  dialog.showModal()
  if (motion.matches && tray.animate) liftCase(selected)
}

function returnCase() {
  selected.append(tray.firstElementChild)
  dialog.close()
  selected.focus({ preventScroll: true })
}

function dismiss(event) {
  if (event.target === dialog || event.target.classList.contains('display')) returnCase()
}

function cancel(event) {
  event.preventDefault()
  returnCase()
}

if (dialog.showModal) {
  for (const game of document.querySelectorAll('.shelf a')) {
    game.setAttribute('aria-haspopup', 'dialog')
    game.addEventListener('click', takeCase)
  }
  dialog.querySelector('button').addEventListener('click', returnCase)
  dialog.addEventListener('click', dismiss)
  dialog.addEventListener('cancel', cancel)
}
