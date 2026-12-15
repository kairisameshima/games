// Offsets and hold lengths are in beats. Only the space between phrases changes.
export const patterns = {
  smoke: [
    { key: 'Z', offset: 0, duration: 0 },
    { key: 'A', offset: 1, duration: 0 },
    { key: 'Q', offset: 2, duration: 2 },
  ],
  text: [
    { key: 'X', offset: 0, duration: 0 },
    { key: 'S', offset: .5, duration: 0 },
    { key: 'W', offset: 1, duration: 0 },
  ],
  boss: [
    { key: 'C', offset: 0, duration: 0 },
    { key: 'D', offset: 1.5, duration: 0 },
    { key: 'E', offset: 2, duration: 0 },
  ],
} as const;

export type Task = keyof typeof patterns;
export type ActionKey = (typeof patterns)[Task][number]['key'];

export type Note = {
  task: Task;
  key: ActionKey;
  /** Position in the song, in beats from the start (beat 0 = song start). */
  beat: number;
  /** 0 for a tap; otherwise the hold length in beats. */
  duration: number;
  /** First note of its task's phrase (used for phrase scoring). */
  phraseStart: boolean;
  /** Last note of its task's phrase. */
  phraseEnd: boolean;
};

export type Judgement = {
  note: Note;
  rating: 'perfect' | 'good' | 'miss';
  phase: 'tap' | 'hold' | 'release';
};

export const BPM = 120;
export const TOTAL_BEATS = 360;

/**
 * Timing windows, in beats, applied symmetrically around a note's target
 * instant (press time for a tap, press time for a hold's start, press+duration
 * for a hold's release). `GOOD_WINDOW` also doubles as the "is this press
 * relevant at all" radius: an input further than this from the next note's
 * target is ignored rather than judged, so idle mashing is never punished.
 */
export const PERFECT_WINDOW = 0.1;
export const GOOD_WINDOW = 0.25;

const TERMINATION_THRESHOLD = 5;

/** Consecutive perfect/good judgements needed to earn a checkpoint restore. */
const STREAK_RESTORE_THRESHOLD = 10;

/** Threat is restored at these intervals when the streak is strong enough. */
const CHECKPOINT_INTERVAL = 60;

// Absolute entrances keep each section aligned with the soundtrack.
const entrances: readonly [number, Task][] = [
  [4, 'smoke'], [12, 'smoke'], [20, 'smoke'], [28, 'smoke'],
  [36, 'smoke'], [44, 'smoke'], [52, 'smoke'],

  [60, 'text'], [64, 'smoke'], [70, 'text'], [74, 'text'],
  [80, 'smoke'], [86, 'text'], [90.5, 'text'], [96, 'smoke'],
  [102, 'text'], [106, 'smoke'], [112.5, 'text'], [116, 'text'],

  [120, 'smoke'], [125.5, 'text'], [130, 'text'], [135.5, 'smoke'],
  [140.5, 'text'], [144, 'text'], [148, 'smoke'], [153.5, 'text'],
  [158, 'smoke'], [163, 'text'], [168.5, 'text'], [173, 'smoke'],

  [180, 'boss'], [185, 'text'], [190, 'smoke'], [195.5, 'boss'],
  [200, 'text'], [204, 'boss'], [208, 'smoke'], [213, 'text'],
  [216, 'boss'], [220, 'text'], [224, 'smoke'], [229.5, 'boss'], [234, 'text'],

  [240, 'boss'], [243.5, 'text'], [246, 'smoke'], [251, 'boss'],
  [254, 'text'], [256, 'smoke'], [261, 'boss'], [264, 'text'],
  [268.5, 'boss'], [272, 'smoke'], [277, 'text'], [279, 'boss'],
  [281.5, 'text'], [284, 'smoke'], [289, 'boss'], [292, 'text'],
  [294, 'boss'], [296.5, 'text'],

  [300, 'smoke'], [305, 'boss'], [307.5, 'text'], [309.5, 'boss'],
  [312, 'smoke'], [317, 'text'], [319, 'boss'], [321.5, 'text'],
  [323.5, 'smoke'], [328.5, 'boss'], [331, 'text'], [333, 'boss'],
  [336, 'smoke'], [341, 'text'], [343, 'boss'], [345.5, 'text'],
  [347.5, 'smoke'], [352.5, 'boss'], [355, 'text'],
];

export const chart: readonly Note[] = entrances.flatMap(([start, task]) => {
  const pattern = patterns[task];
  return pattern.map(({ key, offset, duration }, index) => ({
    task, key, beat: start + offset, duration,
    phraseStart: index === 0,
    phraseEnd: index === pattern.length - 1,
  }));
});

function gradeFor(accuracy: number): string {
  if (accuracy >= 97) return 'S';
  if (accuracy >= 93) return 'A';
  if (accuracy >= 87) return 'B+';
  if (accuracy >= 80) return 'B';
  if (accuracy >= 70) return 'C';
  if (accuracy >= 60) return 'D';
  return 'F';
}

const NO_EVENTS: readonly Judgement[] = [];
type Rating = Judgement['rating'];
type Phase = Judgement['phase'];

const RATING_SCORE: Record<Rating, number> = { perfect: 1, good: 0.6, miss: 0 };

/**
 * Nightclub shift simulation: feed it key presses/releases and the current
 * song beat, read back judgements. Pure — no timers, no I/O.
 */
export class Shift {
  mistakes = 0;
  streak = 0;
  bestStreak = 0;
  accuracy = 100;
  grade = gradeFor(100);
  readonly completed: Record<Task, number> = { smoke: 0, text: 0, boss: 0 };
  readonly attempted: Record<Task, number> = { smoke: 0, text: 0, boss: 0 };
  status: 'playing' | 'dead' | 'survived' = 'playing';
  next = 0;
  holding = false;

  private phraseFailed = false;
  private judgedCount = 0;
  private judgedScore = 0;
  private nextCheckpoint = CHECKPOINT_INTERVAL;

  private emit(note: Note, phase: Phase, rating: Rating): Judgement {
    const entryPhase: Phase = note.duration === 0 ? 'tap' : 'hold';
    if (note.phraseStart && phase === entryPhase) this.phraseFailed = false;
    if (rating === 'miss') this.phraseFailed = true;

    this.judgedCount += 1;
    this.judgedScore += RATING_SCORE[rating];
    this.accuracy = (this.judgedScore / this.judgedCount) * 100;
    this.grade = gradeFor(this.accuracy);

    return { note, rating, phase };
  }

  /** Judge one phase of a note and, if it's the note's last phase, resolve it. */
  private resolve(note: Note, phase: Phase, rating: Rating, terminal: boolean): Judgement {
    const judgement = this.emit(note, phase, rating);

    if (rating === 'miss') {
      this.mistakes += 1;
      if (this.mistakes === TERMINATION_THRESHOLD) this.status = 'dead';
      this.streak = 0;
    } else {
      this.streak += 1;
      if (this.streak > this.bestStreak) this.bestStreak = this.streak;
    }

    if (terminal) {
      if (note.phraseEnd) {
        this.attempted[note.task] += 1;
        if (!this.phraseFailed) this.completed[note.task] += 1;
      }
      this.next += 1;
      this.holding = false;
    }

    return judgement;
  }

  press(key: ActionKey, beat: number): readonly Judgement[] {
    if (this.status !== 'playing') return [];
    if (this.holding) return [];
    if (this.next >= chart.length) return [];

    const note = chart[this.next];
    const diff = Math.abs(beat - note.beat);

    if (diff > GOOD_WINDOW) return [];
    if (key !== note.key) {
      return [this.resolve(note, note.duration ? 'hold' : 'tap', 'miss', true)];
    }
    const rating: Rating = diff <= PERFECT_WINDOW ? 'perfect' : 'good';

    if (note.duration === 0) {
      return [this.resolve(note, 'tap', rating, true)];
    }

    this.holding = true;
    return [this.resolve(note, 'hold', rating, false)];
  }

  release(key: ActionKey, beat: number): readonly Judgement[] {
    if (this.status !== 'playing') return [];
    if (!this.holding) return [];

    const note = chart[this.next];
    if (key !== note.key) return [];

    const diff = Math.abs(beat - (note.beat + note.duration));
    const rating: Rating = diff <= PERFECT_WINDOW ? 'perfect' : diff <= GOOD_WINDOW ? 'good' : 'miss';
    return [this.resolve(note, 'release', rating, true)];
  }

  advance(beat: number): readonly Judgement[] {
    if (this.status !== 'playing') return [];

    let events: Judgement[] | undefined;
    while (this.next < chart.length) {
      const note = chart[this.next];
      const due = this.holding ? note.beat + note.duration : note.beat;
      if (beat <= due + GOOD_WINDOW) break;
      const phase = this.holding ? 'release' : note.duration ? 'hold' : 'tap';
      events ??= [];
      events.push(this.resolve(note, phase, 'miss', true));
      if (this.mistakes === TERMINATION_THRESHOLD) return events;
    }

    while (beat >= this.nextCheckpoint && this.nextCheckpoint <= TOTAL_BEATS) {
      if (this.streak >= STREAK_RESTORE_THRESHOLD && this.mistakes > 0) {
        this.mistakes -= 1;
      }
      this.nextCheckpoint += CHECKPOINT_INTERVAL;
    }

    if (beat >= TOTAL_BEATS) this.status = 'survived';
    return events ?? NO_EVENTS;
  }
}
