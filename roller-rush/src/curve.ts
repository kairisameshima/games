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
