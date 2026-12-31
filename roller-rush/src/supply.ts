/** Seconds of the past that count at most. */
const MEMORY = 60

/** What comes in from a server, to judge how long the rest is going to take. */
export class Supply {
  private readonly files = new Map<string, { here: number; all: number }>()
  /** Bytes that had arrived at some moments of the past. */
  private readonly past: { at: number; sum: number }[] = []
  private sum = 0

  /** `here` of the `all` bytes of a file have arrived at the time `at`, in seconds. */
  receive(file: string, here: number, all: number, at: number): void {
    const { files, past } = this
    this.sum += here - (files.get(file)?.here ?? 0)
    files.set(file, { here, all })
    past.push({ at, sum: this.sum })
    while (past[1]?.at < at - MEMORY) past.shift()
  }

  /** Nobody waits for this file any more. */
  drop(file: string): void {
    this.files.delete(file)
  }

  /** Bytes of all files together, whether they are here or not. */
  get size(): number {
    let size = 0
    for (const { all } of this.files.values()) size += all
    return size
  }

  /** Bytes per second from the first file that was asked for to the last byte that came. */
  get pace(): number {
    const { past, sum } = this, came = sum - (past[0]?.sum ?? 0)
    return came && came / (past.find(moment => moment.sum === sum)!.at - past[0].at)
  }

  /** Seconds until everything should be here at the pace of the last `span` seconds, which is `Infinity` if nothing came in them. */
  left(at: number, span: number): number {
    const { files, past, sum } = this
    let missing = 0
    for (const { here, all } of files.values()) missing += Math.max(0, all - here)
    if (!missing) return 0
    const from = past.findLast(moment => moment.at <= at - span) ?? past[0], came = sum - from.sum
    return came > 0 ? missing * (at - from.at) / came : Infinity
  }
}
