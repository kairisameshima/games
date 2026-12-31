/** Milliseconds between two looks at what has arrived. */
const LOOK = 200
/** Seconds after which nothing at all is a bad sign, on a fast line. */
const DOUBT = 2.5
/** Seconds that the chosen one is worth waiting for longer than for the stand-in when everything else is here. */
const WORTH = 4

/** What is known about the files of the chosen one. */
export interface Outlook {
  /** Seconds that as much would take from the server where the stand-in lies. */
  again: number
  /** Seconds that the rest should take at the pace of the last `span` seconds, which is `Infinity` if nothing came in them. */
  left: (span: number) => number
}

export type Arrival<T> = { here: T; stood: boolean }

/**
 * Waits for what was chosen, but not longer than it is worth. If it fails, if its server stays silent, or if everything else is ready
 * and it would take much longer than a stand-in, that takes its place.
 */
export async function chosenOrStandIn<T>(chosen: Promise<T>, standIn: () => Promise<T>, others: Promise<unknown>, outlook: () => Outlook): Promise<Arrival<T>> {
  const own = chosen.then(here => ({ here, stood: false }))
  let other: Promise<Arrival<T>> | undefined, ready = false
  const instead = (): Promise<Arrival<T>> => other ??= standIn().then(here => ({ here, stood: true }))
  others.then(() => { ready = true }, () => {})
  const began = performance.now()
  for (;;) {
    try {
      const arrived = await Promise.race([own, new Promise<null>(resolve => setTimeout(resolve, LOOK, null))])
      if (arrived) return arrived
    } catch {
      return instead()
    }
    // On a slow line everything takes long. The line is to blame then, and a second outfit would only make it worse.
    const { again, left } = outlook(), patience = Math.max(DOUBT, again)
    if (performance.now() - began < patience * 1000) continue
    const rest = left(patience)
    if (rest <= WORTH + again || (!ready && rest < Infinity)) continue
    const spare = instead()
    // It takes a moment as well, so whichever is here first.
    if (ready) return Promise.any([own, spare])
    spare.catch(() => {})
  }
}
