export type Key = readonly [time: number, value: number]

/** A smooth line through unevenly spaced keys, level before the first and after the last. It never swings past a key. */
export function through(keys: readonly Key[]): (time: number) => number {
  const rise = (i: number): number => (keys[i + 1][1] - keys[i][1]) / (keys[i + 1][0] - keys[i][0])
  const slopes = keys.map((_, i) => i === 0 || i === keys.length - 1 || rise(i - 1) * rise(i) <= 0 ? 0 : 2 * rise(i - 1) * rise(i) / (rise(i - 1) + rise(i)))
  return time => {
    const next = keys.findIndex(([at]) => at > time)
    if (next <= 0) return (next === 0 ? keys[0] : keys[keys.length - 1])[1]
    const [[from, a], [to, b]] = [keys[next - 1], keys[next]], span = to - from, u = (time - from) / span
    return a + (b - a) * u * u * (3 - 2 * u) + span * u * (1 - u) * (slopes[next - 1] * (1 - u) - slopes[next] * u)
  }
}

/** How far something has turned, `t` of the way (0..1), that is set going within the share `soft`, turns evenly, and is stopped within the same share at the end. In the air nothing changes its pace in between. */
export function evenly(t: number, soft: number): number {
  const at = Math.max(0, Math.min(1, t)), full = 1 - soft
  return (at < soft ? at * at / (2 * soft) : at > full ? full - (1 - at) ** 2 / (2 * soft) : at - soft / 2) / full
}
