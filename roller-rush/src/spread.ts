/** Milliseconds of every frame that may go into getting something new ready. The game keeps the rest, unless it waits for just that. */
const SHARE = 4
const WHOLE = 30

let share = SHARE

/** Call with whether a run waits for what is being readied. */
export function hurry(on: boolean): void {
  share = on ? WHOLE : SHARE
}

/** Does something with every item, over as many frames as that takes, so that the game keeps moving. */
export async function spread<Item>(items: readonly Item[], work: (item: Item) => void): Promise<void> {
  let until = 0
  for (const item of items) {
    if (performance.now() >= until) {
      await new Promise(requestAnimationFrame)
      until = performance.now() + share
    }
    work(item)
  }
}
