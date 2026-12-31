/** What does not happen often. Each has a colour of its own. */
export type News = 'combo' | 'pace' | 'best' | 'arrive' | 'ultimate'
export type Grade = 'perfect' | 'good'

/** Puts into words what just happened, flat on the screen or in the world around her. */
export interface Commentary {
  /** Names something that she does. `worth` are the points for it, if there are any. */
  trick(name: string, worth?: string): void
  /** Names the trick of a well-timed tap, and says how many of those there were in a row. `linked` is whether it flowed from the trick before it. */
  timed(name: string, grade: Grade, row: number, linked: boolean): void
  /** Names the trick of a well-timed tap where nothing is judged. */
  perform(name: string): void
  /** `stage` is the one that the combo has reached. */
  banner(text: string, news: News, worth?: string, stage?: number): void
}
