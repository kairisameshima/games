const windowFrames = 48
/** Slowest frames of each window to ignore: a set being built is not a slow chip. */
const outliers = 4
/** Seconds per frame that count as crawling, as struggling, and as comfortable. */
const crawling = 1/36
const struggling = 1/54
const comfortable = 1/58
const target = 1/60
/** Longer than this is a hidden tab. */
const hitch = .1
const lowest = .5
const smallestCut = .08
const step = .07
/** A cut has to shorten frames by at least this share to be worth its pixels. */
const worthwhile = .93

/** Decides what share of the native resolution to draw, from frame times alone. */
export class Quality {
  scale = 1
  private readonly window = new Float32Array(windowFrames)
  private filled = 0
  private slowWindows = 0
  private calmWindows = 0
  private trial?: { scale: number; average: number }
  /** Windows left before another cut may be tried, and how many to wait after the next one that fails. */
  private rest = 0
  private patience = 24
  /** Calm windows needed before drawing more, which doubles whenever that turns out too much. */
  private climbAfter = 12
  private climbed = false

  /** Returns true when the scale changed. */
  measure(frameSeconds: number): boolean {
    if (frameSeconds>hitch) return false
    this.window[this.filled++] = frameSeconds
    if (this.filled<windowFrames) return false
    this.filled = 0
    this.window.sort()
    let average = 0
    for (let i=0;i<windowFrames-outliers;i++) average += this.window[i]/(windowFrames-outliers)
    return this.judge(average)
  }

  private judge(average: number): boolean {
    if (this.rest) this.rest--
    const {trial} = this
    this.trial = undefined
    if (trial && average>trial.average*worthwhile) {
      // Fewer pixels changed nothing, so the browser or another program sets the pace.
      this.rest = this.patience
      this.patience *= 2
      return this.change(trial.scale)
    }
    this.slowWindows = average>struggling ? this.slowWindows+1 : 0
    this.calmWindows = average<comfortable ? this.calmWindows+1 : 0
    if ((average>crawling || this.slowWindows>1) && this.scale>lowest && !this.rest) {
      if (this.climbed) this.climbAfter *= 2
      this.climbed = false
      this.trial = {scale:this.scale,average}
      return this.change(Math.max(lowest,Math.min(this.scale-smallestCut,this.scale*Math.sqrt(target/average))))
    }
    if (this.scale<1 && this.calmWindows>=this.climbAfter) {
      this.climbed = true
      return this.change(Math.min(1,this.scale+step))
    }
    return false
  }

  private change(scale: number): boolean {
    this.scale = scale
    this.slowWindows = this.calmWindows = 0
    return true
  }
}
