/** Milliseconds within which a picture has to be finished to count as prompt. */
const PROMPT = 150
/** Prompt pictures in a row after which the world is really on screen. */
const ENOUGH = 4

/**
 * Tells when the graphics chip keeps up. A phone goes on asking for frames while its chip is still busy with the first one,
 * so the page alone cannot know whether anything has been drawn yet.
 */
export class Arrival {
  private readonly gl: WebGL2RenderingContext
  private sent: { fence: WebGLSync; at: number } | null = null
  private prompt = 0

  constructor(gl: WebGL2RenderingContext) {
    this.gl = gl
  }

  /** Whether the last pictures were prompt. */
  get here(): boolean {
    return this.prompt >= ENOUGH
  }

  reset(): void {
    if (this.sent) this.gl.deleteSync(this.sent.fence)
    this.sent = null
    this.prompt = 0
  }

  /** Call after every drawn frame, with the milliseconds since the last one. */
  check(now: number, passed: number): void {
    const { gl, sent } = this
    if (passed > PROMPT) this.prompt = 0
    if (sent && gl.getSyncParameter(sent.fence, gl.SYNC_STATUS) === gl.SIGNALED) {
      this.prompt = now - sent.at < PROMPT ? this.prompt + 1 : 0
      gl.deleteSync(sent.fence)
      this.sent = null
    }
    if (!this.sent) {
      const fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
      if (fence) this.sent = { fence, at: now }
      gl.flush()
    }
  }
}
