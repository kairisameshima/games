import './style.css';
import { Music } from './music.ts';
import { artwork, drawScene, type Ending } from './scene.ts';
import { drawLane, releaseInRange } from './lane.ts';
import { BPM, TOTAL_BEATS, Shift, chart, patterns, type ActionKey, type Judgement, type Task } from './shift.ts';

type Screen = 'title' | 'instructions' | 'playing' | 'paused' | 'ending' | 'review';
const game = document.querySelector<HTMLElement>('#game')!;
const menus = document.querySelectorAll<HTMLElement>('.menu');
const buttons = new Map<ActionKey, HTMLButtonElement>();
const keyByCode = new Map<string, ActionKey>();
const track = document.querySelector<HTMLElement>('.play')!;
const sound = document.getElementById('sound')!;
const pause = document.getElementById('pause')!;
const full = document.getElementById('full')!;
const timer = document.getElementById('timer')!;
const combo = document.getElementById('combo')!;
const cue = document.getElementById('cue')!;
const bubble = document.getElementById('bubble')!;
const speaker = document.getElementById('speaker')!;
const line = document.getElementById('line')!;
const endingCaption = document.getElementById('ending')!;
const pressed = new Set<ActionKey>();
let highlighted: ActionKey | undefined;
const messages = [
  'Can you pick up eggs?', 'You said you’d be home by 11.', 'Are you still at work?',
  'Why do you keep saying “Yes, boss” to me?', 'Milk too. Not the weird one.', 'Are you reading these?',
];
const calls = [
  'Anybody heard from Dimitri?', 'Is the back door covered?', 'No overtime. Understood?',
  'Did you fill out the incident form?', 'Management asks us not to speculate.', 'You’re still there, right?',
];
let screen: Screen = 'title';
let music: Music | undefined;
let shift = new Shift();
let muted = false;
let transitioning = false;
let beat = 0;
let lastSecond = -1;
let lastAction: Judgement | undefined;
let actionBeat = -Infinity;
let approachBeat = -Infinity;
let announced = -1;
let bubbleUntil = 0;
let ending: Ending = null;
let endedAt = 0;
let reprise = false;

function show(next: Screen): void {
  screen = next;
  game.dataset.screen = next;
  for (const menu of menus) menu.hidden = menu.id !== next;
  const playing = next === 'playing';
  track.hidden = !playing;
  pause.hidden = !playing;
  combo.hidden = !playing;
  endingCaption.hidden = next !== 'ending';
  for (const button of buttons.values()) {
    button.disabled = !playing;
    button.classList.remove('down', 'next');
  }
  highlighted = undefined;
  pressed.clear();
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
}

function updateTime(): void {
  const seconds = Math.max(0, Math.ceil((TOTAL_BEATS - beat) * 60 / BPM));
  if (seconds === lastSecond) return;
  lastSecond = seconds;
  timer.textContent = `0${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function resetShift(): void {
  shift = new Shift();
  beat = 0;
  lastAction = undefined;
  actionBeat = approachBeat = -Infinity;
  announced = -1;
  ending = null;
  reprise = false;
  cue.textContent = '';
  bubble.hidden = true;
  combo.textContent = '0 STREAK';
  updateTime();
}

async function clockIn(): Promise<void> {
  if (transitioning) return;
  const label = document.querySelector<HTMLElement>(screen === 'title' ? '#start span' : '#again span')!;
  transitioning = true;
  game.inert = true;
  label.textContent = 'Loading track…';
  try {
    music ??= new Music();
    music.setMuted(muted);
    await music.start();
  } catch (error) {
    console.error('Unable to start the soundtrack', error);
    label.textContent = 'Retry audio';
    return;
  } finally {
    game.inert = false;
    transitioning = false;
  }
  label.textContent = screen === 'title' ? 'Clock in' : 'Clock in again';
  resetShift();
  show('playing');
  if (document.hidden) takeBreak();
}

function goHome(): void {
  music?.stop();
  resetShift();
  show('title');
}

function takeBreak(): void {
  if (screen !== 'playing') return;
  music!.pause();
  show('paused');
}

async function resume(): Promise<void> {
  if (transitioning) return;
  transitioning = true;
  try {
    await music!.resume();
    show('playing');
  } finally {
    transitioning = false;
  }
}

function evaluation(): void {
  const survived = ending === 'survived';
  document.getElementById('outcome')!.textContent = survived ? 'Shift complete' : 'Shift terminated';
  document.getElementById('accuracy')!.textContent = `${shift.accuracy.toFixed(1)}%  /  ${shift.grade}`;
  document.getElementById('best')!.textContent = String(shift.bestStreak);
  document.getElementById('cigarettes')!.textContent = String(shift.completed.smoke);
  document.getElementById('texts')!.textContent = `${shift.completed.text}/${shift.attempted.text}`;
  document.getElementById('calls')!.textContent = `${shift.completed.boss}/${shift.attempted.boss}`;
  document.getElementById('verdict')!.textContent = survived
    ? 'Satisfactory. Please cover Dimitri’s shift tomorrow.'
    : 'Employee failed to remain available for the remainder of his scheduled shift.';
  show('review');
}

function dialogue(from: string, words: string, duration: number): void {
  bubble.hidden = false;
  speaker.textContent = from;
  line.textContent = words;
  bubbleUntil = beat + duration;
}

function feedback(events: readonly Judgement[]): void {
  for (const event of events) {
    lastAction = event;
    actionBeat = beat;
    const { note, rating, phase } = event;
    const miss = rating === 'miss';
    if (miss) {
      approachBeat = beat;
      music!.miss();
    } else music!.hit(note, phase);
    cue.textContent = miss ? 'MISS' : phase === 'hold' ? 'HOLD…' : rating === 'perfect' ? 'PERFECT!' : 'GOOD';
    cue.style.color = miss ? '#ff5486' : rating === 'perfect' ? '#fff29b' : '#6ffaff';
    combo.textContent = `${shift.streak} STREAK`;
    if (note.task === 'text' && miss) dialogue('YOU', 'Yse, bss.', 3);
    if (note.task === 'boss' && !miss && note.phraseEnd) dialogue('YOU', 'Yes, boss.', 2);
  }
  if (shift.status !== 'playing') {
    music!.stop();
    ending = shift.status;
    endedAt = performance.now() / 1000;
    endingCaption.textContent = '';
    show('ending');
  }
}

function input(key: ActionKey, down: boolean): void {
  if (screen !== 'playing') return;
  const held = shift.holding && chart[shift.next].key === key;
  // A key held through pause can be released without a second keydown.
  if (down ? pressed.has(key) : !pressed.has(key) && !held) return;
  if (down) pressed.add(key);
  else pressed.delete(key);
  buttons.get(key)!.classList.toggle('down', down);
  beat = music!.beat;
  feedback(down ? shift.press(key, beat) : shift.release(key, beat));
}

function updatePrompts(): void {
  const note = chart[shift.next];
  if (beat >= bubbleUntil) bubble.hidden = true;
  if (note && shift.next !== announced && note.beat - beat < 3.5) {
    announced = shift.next;
    if (note.phraseStart && note.task === 'text') dialogue('GIRLFRIEND', messages[shift.attempted.text % messages.length], 5);
    if (note.phraseStart && note.task === 'boss') dialogue('BOSS', calls[shift.attempted.boss % calls.length], 5);
  }
  if (releaseInRange(beat, shift)) {
    cue.textContent = 'RELEASE!';
    cue.style.color = '#fff29b';
  } else if (beat - actionBeat > 1.1 && !shift.holding) cue.textContent = '';
  if (highlighted !== note?.key) {
    if (highlighted) buttons.get(highlighted)!.classList.remove('next');
    highlighted = note?.key;
    if (highlighted) buttons.get(highlighted)!.classList.add('next');
  }
}

function frame(now: number): void {
  const seconds = now / 1000;
  if (screen === 'playing') {
    music!.update();
    beat = music!.beat;
    feedback(shift.advance(beat));
    updateTime();
    if (screen === 'playing') {
      updatePrompts();
      drawLane(beat, shift);
    }
  }
  const elapsed = seconds - endedAt;
  if (screen === 'ending') {
    if (ending === 'dead') {
      if (elapsed > .55) endingCaption.textContent = 'SHIFT TERMINATED';
      if (elapsed > 1.7) evaluation();
    } else {
      endingCaption.textContent = elapsed < 1.45 ? '“Your turn.”' : '“Quiet night?”';
      if (elapsed > 2.5 && !reprise) {
        reprise = true;
        void music!.start();
      }
      if (reprise) music!.update();
      if (elapsed > 4.5) {
        music!.stop();
        evaluation();
      }
    }
  }
  const idle = screen === 'title' || screen === 'instructions' || screen === 'review';
  const clock = idle ? seconds * BPM / 60 : beat;
  if (screen !== 'paused') {
    drawScene(seconds, clock, idle ? 0 : shift.mistakes, idle ? undefined : lastAction,
      (clock - actionBeat) * 60 / BPM, (clock - approachBeat) * 60 / BPM,
      !idle && shift.holding, screen === 'ending' ? ending : null, elapsed);
  }
  requestAnimationFrame(frame);
}

function toggleSound(): void {
  muted = !muted;
  music?.setMuted(muted);
  sound.classList.toggle('quiet', muted);
  sound.setAttribute('aria-label', muted ? 'Enable audio' : 'Mute audio');
}

function toggleFullscreen(): void {
  if (!document.fullscreenEnabled) return;
  if (document.fullscreenElement) void document.exitFullscreen();
  else void document.body.requestFullscreen();
}

for (const task of Object.keys(patterns) as Task[]) {
  const pad = document.querySelector<HTMLElement>(`.pad.${task}`)!;
  const row = document.querySelector<HTMLElement>(`#patterns .${task}`)!;
  const keyset = document.createElement('div');
  keyset.className = 'keyset';
  pad.append(keyset);
  for (const { key, offset, duration } of patterns[task]) {
    const symbol = document.createElement('kbd');
    symbol.textContent = key;
    // One column for the task name, then two columns per beat.
    symbol.style.gridColumn = String(2 + offset * 2);
    if (duration) {
      symbol.className = 'hold';
      symbol.style.setProperty('--tail', `${duration * 200}%`);
    }
    row.append(symbol);

    const button = document.createElement('button');
    button.disabled = true;
    button.textContent = key;
    button.setAttribute('aria-label', `${task} ${key}`);
    button.onpointerdown = event => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      input(key, true);
    };
    button.onlostpointercapture = () => input(key, false);
    button.oncontextmenu = event => event.preventDefault();
    buttons.set(key, button);
    keyByCode.set(`Key${key}`, key);
    keyset.append(button);
  }
}

window.addEventListener('keydown', event => {
  if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;
  const key = keyByCode.get(event.code);
  if (key) input(key, true);
  if (event.code === 'KeyM') toggleSound();
  if (event.code === 'KeyF') toggleFullscreen();
  if (event.code === 'Escape') {
    if (screen === 'instructions') show('title');
    else if (screen === 'paused') void resume();
    else takeBreak();
  }
  if (event.code === 'Enter' && !(document.activeElement instanceof HTMLButtonElement)) {
    if (screen === 'title' || screen === 'review') void clockIn();
    else if (screen === 'paused') void resume();
    else if (screen === 'instructions') show('title');
  }
});
window.addEventListener('keyup', event => {
  const key = keyByCode.get(event.code);
  if (key) input(key, false);
});
window.addEventListener('blur', takeBreak);
document.addEventListener('visibilitychange', () => { if (document.hidden) takeBreak(); });
document.addEventListener('fullscreenchange', () => {
  full.setAttribute('aria-label', document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen');
});
full.hidden = !document.fullscreenEnabled;
full.onclick = toggleFullscreen;
sound.onclick = toggleSound;
pause.onclick = takeBreak;
document.getElementById('help')!.onclick = () => show('instructions');
document.getElementById('back')!.onclick = () => show('title');
document.getElementById('resume')!.onclick = resume;
document.getElementById('start')!.onclick = clockIn;
document.getElementById('again')!.onclick = clockIn;
document.getElementById('quit')!.onclick = goHome;
document.getElementById('home')!.onclick = goHome;
void artwork.then(() => requestAnimationFrame(frame));
