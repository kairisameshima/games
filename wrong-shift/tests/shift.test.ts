import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BPM,
  GOOD_WINDOW,
  PERFECT_WINDOW,
  Shift,
  TOTAL_BEATS,
  chart,
  type Judgement,
} from '../src/shift.ts';

function playPerfectly(shift: Shift, upToIndex: number): void {
  for (let i = 0; i < upToIndex; i++) {
    const note = chart[i];
    shift.press(note.key, note.beat);
    if (note.duration > 0) shift.release(note.key, note.beat + note.duration);
  }
}

test('the three-minute chart leaves room for every press and release', () => {
  assert.equal(TOTAL_BEATS * 60 / BPM, 180);
  let previousEnd = 0;
  for (const note of chart) {
    assert.ok(note.beat - previousEnd >= .5, `overlap or short gap at ${note.beat}`);
    assert.ok(note.duration === 0 || note.duration >= .5);
    previousEnd = note.beat + note.duration;
  }
  assert.ok(previousEnd + GOOD_WINDOW < TOTAL_BEATS);
});

test('each learned rhythm scores perfectly even when phrases get closer together', () => {
  const shift = new Shift();
  for (const { task, beat, phraseStart } of chart) {
    if (!phraseStart) continue;
    const before = shift.completed[task];
    shift.advance(beat);
    if (task === 'smoke') {
      shift.press('Z', beat);
      shift.press('A', beat + 1);
      shift.press('Q', beat + 2);
      shift.release('A', beat + 2.1);
      assert.equal(shift.holding, true);
      assert.equal(shift.completed.smoke, before);
      shift.release('Q', beat + 4);
    } else if (task === 'text') {
      shift.press('X', beat);
      shift.press('S', beat + .5);
      shift.press('W', beat + 1);
    } else {
      shift.press('C', beat);
      shift.press('D', beat + 1.5);
      shift.press('E', beat + 2);
    }
    assert.equal(shift.completed[task], before + 1, `${task} at beat ${beat}`);
  }
  shift.advance(TOTAL_BEATS);
  assert.equal(shift.status, 'survived');
  assert.equal(shift.accuracy, 100);
});

test('repeating the first key on the second beat of its group fails the phrase', () => {
  for (const task of ['smoke', 'text', 'boss'] as const) {
    const shift = new Shift();
    const start = chart.findIndex(note => note.task === task);
    playPerfectly(shift, start);
    const first = chart[start];
    const second = chart[start + 1];
    const last = chart[start + 2];
    shift.press(first.key, first.beat);
    const [mistake] = shift.press(first.key, second.beat);
    assert.equal(mistake.rating, 'miss');
    shift.advance(last.beat);
    shift.press(last.key, last.beat);
    if (last.duration) shift.release(last.key, last.beat + last.duration);
    assert.equal(shift.mistakes, 1);
    assert.equal(shift.attempted[task], 1);
    assert.equal(shift.completed[task], 0);
  }
});

test('a dead-on-time tap is perfect and builds streak', () => {
  const shift = new Shift();
  const first = chart[0];
  const events = shift.press(first.key, first.beat);
  assert.equal(events.length, 1);
  assert.equal(events[0].rating, 'perfect');
  assert.equal(events[0].phase, 'tap');
  assert.equal(shift.streak, 1);
  assert.equal(shift.mistakes, 0);
  assert.equal(shift.next, 1);
});

test('timing windows: inside perfect, inside good-only, and just outside good', () => {
  const shift = new Shift();
  const first = chart[0];

  // Right at the edge of the perfect window: still perfect.
  let events = shift.press(first.key, first.beat + PERFECT_WINDOW);
  assert.equal(events[0].rating, 'perfect');

  const shift2 = new Shift();
  // Comfortably inside good but outside perfect.
  events = shift2.press(first.key, first.beat + (PERFECT_WINDOW + GOOD_WINDOW) / 2);
  assert.equal(events[0].rating, 'good');

  const shift3 = new Shift();
  // Just past the good window: not judged yet (ignored, not a miss).
  events = shift3.press(first.key, first.beat + GOOD_WINDOW + 0.01);
  assert.equal(events.length, 0);
  assert.equal(shift3.next, 0);
  assert.equal(shift3.mistakes, 0);
});

test('an unanswered note is swept into a miss once its window closes', () => {
  const shift = new Shift();
  const first = chart[0];
  const events = shift.advance(first.beat + GOOD_WINDOW + 0.01);
  assert.equal(events.length, 1);
  assert.equal(events[0].rating, 'miss');
  assert.equal(events[0].phase, 'tap');
  assert.equal(shift.mistakes, 1);
  assert.equal(shift.streak, 0);
  assert.equal(shift.next, 1);
});

test('pressing the wrong task fails the active note exactly once, without a later double miss', () => {
  const shift = new Shift();
  const first = chart[0];
  const wrongKey = first.task === 'smoke' ? 'X' : 'Z';

  const pressEvents = shift.press(wrongKey, first.beat);
  assert.equal(pressEvents.length, 1);
  assert.equal(pressEvents[0].rating, 'miss');
  assert.equal(shift.mistakes, 1);
  assert.equal(shift.next, 1);

  // Sweeping far past that note must not produce a second miss for it.
  const laterEvents = shift.advance(first.beat + 50);
  const missesForFirstNote = laterEvents.filter((e) => e.note === first);
  assert.equal(missesForFirstNote.length, 0);
});

test('a press far from any due note is ignored (no spamming penalty)', () => {
  const shift = new Shift();
  const first = chart[0];
  const events = shift.press(first.key, first.beat - 10);
  assert.equal(events.length, 0);
  assert.equal(shift.mistakes, 0);
  assert.equal(shift.next, 0);
});

test('holds: on-time press then on-time release both score perfect and resolve the note', () => {
  const holdIndex = chart.findIndex((n) => n.duration > 0);
  assert.ok(holdIndex >= 0, 'fixture chart should contain at least one hold');
  const holdNote = chart[holdIndex];

  const shift = new Shift();
  playPerfectly(shift, holdIndex);

  const pressEvents = shift.press(holdNote.key, holdNote.beat);
  assert.equal(pressEvents.length, 1);
  assert.equal(pressEvents[0].phase, 'hold');
  assert.equal(pressEvents[0].rating, 'perfect');
  assert.equal(shift.holding, true);
  assert.equal(shift.next, holdIndex);

  const releaseEvents = shift.release(holdNote.key, holdNote.beat + holdNote.duration);
  assert.equal(releaseEvents.length, 1);
  assert.equal(releaseEvents[0].phase, 'release');
  assert.equal(releaseEvents[0].rating, 'perfect');
  assert.equal(shift.holding, false);
  assert.equal(shift.next, holdIndex + 1);
});

test('holds: releasing far too early fails only the release, not the already-good hold start', () => {
  const holdIndex = chart.findIndex((n) => n.duration > 0);
  const holdNote = chart[holdIndex];

  const shift = new Shift();
  playPerfectly(shift, holdIndex);
  shift.press(holdNote.key, holdNote.beat);
  assert.equal(shift.mistakes, 0);

  const releaseEvents = shift.release(holdNote.key, holdNote.beat + 0.01);
  assert.equal(releaseEvents[0].rating, 'miss');
  assert.equal(shift.mistakes, 1);
  assert.equal(shift.holding, false);
  assert.equal(shift.next, holdIndex + 1);
});

test('holds: missing the hold start (wrong key) resolves the note with no separate release judgement', () => {
  const holdIndex = chart.findIndex((n) => n.duration > 0);
  const holdNote = chart[holdIndex];
  const wrongKey = 'A';

  const shift = new Shift();
  playPerfectly(shift, holdIndex);

  const events = shift.press(wrongKey, holdNote.beat);
  assert.equal(events.length, 1);
  assert.equal(events[0].phase, 'hold');
  assert.equal(events[0].rating, 'miss');
  assert.equal(shift.holding, false);
  assert.equal(shift.next, holdIndex + 1);
  assert.equal(shift.mistakes, 1);

  // No one is holding anything, so a release call is a harmless no-op.
  const releaseEvents = shift.release(holdNote.key, 9999);
  assert.equal(releaseEvents.length, 0);
  assert.equal(shift.mistakes, 1);
});

test('holds: an unreleased hold is swept into a release miss once its window closes', () => {
  const holdIndex = chart.findIndex((n) => n.duration > 0);
  const holdNote = chart[holdIndex];

  const shift = new Shift();
  playPerfectly(shift, holdIndex);
  shift.press(holdNote.key, holdNote.beat);

  const events = shift.advance(holdNote.beat + holdNote.duration + GOOD_WINDOW + 0.01);
  assert.equal(events.length, 1);
  assert.equal(events[0].phase, 'release');
  assert.equal(events[0].rating, 'miss');
  assert.equal(shift.holding, false);
  assert.equal(shift.next, holdIndex + 1);
});

test('five mistakes end the shift dead, and no further events are produced', () => {
  const shift = new Shift();
  for (let i = 0; i < 5; i++) {
    const note = chart[shift.next];
    shift.press(note.task === 'smoke' ? 'X' : 'Z', note.beat);
  }
  assert.equal(shift.mistakes, 5);
  assert.equal(shift.status, 'dead');

  const nextNote = chart[shift.next];
  assert.equal(shift.press(nextNote.key, nextNote.beat).length, 0);
  assert.equal(shift.advance(TOTAL_BEATS).length, 0);
});

test('a strong streak restores one mistake at the next 60-beat checkpoint', () => {
  const shift = new Shift();
  // One deliberate miss before building a long clean streak.
  const first = chart[0];
  const wrongKey = first.task === 'smoke' ? 'X' : 'Z';
  shift.press(wrongKey, first.beat);
  assert.equal(shift.mistakes, 1);

  // Play perfectly through every note before beat 60.
  let i = shift.next;
  while (i < chart.length && chart[i].beat < 60) {
    const note = chart[i];
    shift.press(note.key, note.beat);
    if (note.duration > 0) shift.release(note.key, note.beat + note.duration);
    i++;
  }
  assert.ok(shift.streak >= 10, `expected a strong streak before the checkpoint, got ${shift.streak}`);

  shift.advance(60);
  assert.equal(shift.mistakes, 0);
});

test('a weak streak does not earn a checkpoint restore', () => {
  const shift = new Shift();
  const lastBeforeCheckpoint = chart.findIndex(note => note.beat >= 60) - 1;
  playPerfectly(shift, lastBeforeCheckpoint);
  shift.advance(60);
  assert.equal(shift.streak, 0);
  assert.equal(shift.mistakes, 1);
});

test('completed and attempted phrase counts only credit a phrase that had no misses', () => {
  const shift = new Shift();
  const first = chart[0]; // phraseStart tap of the first phrase
  shift.press(first.key, first.beat);

  for (let i = 1; i < chart.length; i++) {
    const note = chart[i];
    shift.press(note.key, note.beat);
    if (note.duration > 0) shift.release(note.key, note.beat + note.duration);
    if (note.phraseEnd) break;
  }

  assert.equal(shift.attempted[first.task], 1);
  assert.equal(shift.completed[first.task], 1);
});

test('a failed note still counts the phrase as attempted but not completed', () => {
  const shift = new Shift();
  const first = chart[0];
  const wrongKey = first.task === 'smoke' ? 'X' : 'Z';
  shift.press(wrongKey, first.beat);

  for (let i = 1; i < chart.length; i++) {
    const note = chart[i];
    shift.press(note.key, note.beat);
    if (note.duration > 0) shift.release(note.key, note.beat + note.duration);
    if (note.phraseEnd) break;
  }

  assert.equal(shift.attempted[first.task], 1);
  assert.equal(shift.completed[first.task], 0);
});

test('a perfect run through the entire chart survives the full 360 beats', () => {
  const shift = new Shift();
  const allEvents: Judgement[] = [];
  for (const note of chart) {
    const pressEvents = shift.press(note.key, note.beat);
    allEvents.push(...pressEvents);
    if (note.duration > 0) {
      const releaseEvents = shift.release(note.key, note.beat + note.duration);
      allEvents.push(...releaseEvents);
    }
  }
  shift.advance(TOTAL_BEATS);

  assert.equal(shift.status, 'survived');
  assert.equal(shift.mistakes, 0);
  assert.equal(shift.accuracy, 100);
  assert.equal(shift.grade, 'S');
  assert.equal(shift.next, chart.length);
  assert.ok(allEvents.every((e) => e.rating === 'perfect'));

  for (const task of ['smoke', 'text', 'boss'] as const) {
    assert.ok(shift.attempted[task] > 0);
    assert.equal(shift.completed[task], shift.attempted[task]);
  }
});

test('never answering a single note of the chart ends the shift dead well before beat 360', () => {
  const shift = new Shift();
  for (let beat = 0; beat <= TOTAL_BEATS && shift.status === 'playing'; beat += 1) {
    shift.advance(beat);
  }
  assert.equal(shift.status, 'dead');
  assert.equal(shift.mistakes, 5);
});
