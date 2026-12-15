# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy==2.5.5", "scipy==1.18.1"]
# ///

from functools import cache
from pathlib import Path
from subprocess import run

import numpy as np
from numpy.typing import NDArray
from scipy import signal

Samples = NDArray[np.float32]
RATE = 44100
BPM = 120
BEAT = 60 / BPM
BARS = 90
BAR = 4 * BEAT
LENGTH = int(BARS * BAR * RATE)
TAU = 2 * np.pi
RNG = np.random.default_rng(38)


def time(seconds: float) -> Samples:
    return np.arange(round(RATE * seconds), dtype=np.float32) / RATE


def hz(note: int) -> float:
    return 440 * 2 ** ((note - 69) / 12)


def band(wave: Samples, low: float, high: float) -> Samples:
    sos = signal.butter(2, (low, high), btype='bandpass', fs=RATE, output='sos')
    return signal.sosfilt(sos.astype(np.float32), wave)


def noise(t: Samples, low: float, high: float) -> Samples:
    filtered = band(RNG.standard_normal(len(t), dtype=np.float32), low, high)
    return filtered / filtered.std()


def gate(t: Samples, attack: float, release: float) -> Samples:
    return np.minimum(np.minimum(t / attack, (t[-1] - t) / release), 1)


def kick() -> Samples:
    t = time(.49)
    # The tail settles on F1. A short pitch drop gives the front of the kick its knock.
    cycles = hz(29) * t - 1.35 * np.exp(-t / .018) - .72 * np.exp(-t / .0028)
    body = np.sin(TAU * cycles) + .26 * np.sin(2 * TAU * cycles + .6)
    click = .74 * noise(t, 1800, 7900) * np.exp(-t / .0028)
    punch = .68 + .32 * np.exp(-t / .044)
    return punch * np.tanh(2.05 * body * np.exp(-t / .112) + click) * gate(t, .0004, .16)


def backbeat() -> Samples:
    t = time(.42)
    drum = np.sin(TAU * (174 * t - .86 * np.exp(-t / .012))) * np.exp(-t / .053)
    slap = np.zeros_like(t)
    for start, decay in [(0, .006), (.009, .005), (.018, .006), (.027, .065)]:
        slap += np.exp(-np.maximum(t - start, 0) / decay) * (t >= start)
    snap = noise(t, 960, 10200) + .68 * noise(t, 1050, 2250)
    return np.tanh(1.4 * drum + .65 * slap * snap) * gate(t, .0006, .03)


def cymbal(seconds: float) -> Samples:
    t = time(seconds)
    alloy = sum(np.sign(np.sin(TAU * f * t)) for f in (411, 538, 819, 1135, 1571, 2077))
    shimmer = noise(t, 7350, 14800) + .78 * band(alloy, 5600, 11300)
    return np.tanh(shimmer * .64) * np.exp(-t * 4.6 / seconds) * gate(t, .001, .009)


def pipe(note: int) -> Samples:
    t = time(.32)
    phase = TAU * hz(note) * t
    return np.sin(phase + 4 * np.sin(phase * 2.78) * np.exp(-t * 26)) * np.exp(-t * 19) * gate(t, .001, .02)


@cache
def bass(note: int, steps: int, drive: int) -> Samples:
    t = time(steps * BEAT / 4 + .045)
    phase = TAU * hz(note) * t
    # A stable sub below two detuned, saturating saws. The overtones carry the rhythm on phone speakers.
    saw = np.zeros_like(t)
    for harmonic in range(1, 15):
        amplitude = np.exp(-harmonic * (1.6 * t + .04) / drive) / harmonic
        saw += amplitude * (np.sin(harmonic * phase) + .68 * np.sin(harmonic * phase * 1.009))
    grit = band(np.tanh(saw * drive), 96, 460 + drive * 480)
    return (.67 * np.sin(phase) + .57 * grit) * gate(t, .004, .057) * np.exp(-t * 1.38)


@cache
def key(note: int, length: float, bright: bool) -> Samples:
    t = time(length * BEAT + .32)
    phase = TAU * hz(note) * t
    strike = np.exp(-t / .078)
    glass = np.sin(phase + (1.1 + strike * 1.7) * strike * np.sin(phase * 2.003))
    if bright:
        glass += .58 * np.sin(phase * 1.005 + .6) + .36 * np.sin(phase * 1.994)
    return glass * gate(t, .004, .28) * (.55 * strike + .45 * np.exp(-t * 2.1 / length))


@cache
def strings(note: int, length: float, detune: int) -> Samples:
    t = time(length * BEAT + .45)
    phase = TAU * hz(note) * t * (1 + detune * .003) + .17 * np.sin(t * 5.2 + note)
    pad = sum(np.sin(n * phase + n * detune) / n**1.32 for n in range(1, 8))
    return pad * gate(t, .32, .64) * (.78 + .22 * np.sin(4 * t + note))


@cache
def stab(note: int, wide: bool) -> Samples:
    t = time(.74)
    phase = TAU * (hz(note) * t + .25 * np.exp(-t / .012))
    wave = np.zeros_like(t)
    for n in range(1, 13):
        wave += np.cos(n * phase) * np.exp(-t * (4 + n * 1.5)) / n**.68
    if wide:
        wave += np.sin(phase * .991) * np.exp(-t * 4.4)
    return np.tanh(1.25 * wave) * gate(t, .012, .12)


class Mix:
    def __init__(self) -> None:
        self.drums = np.zeros((2, LENGTH), np.float32)
        self.band = np.zeros_like(self.drums)
        self.room = np.zeros_like(self.drums)
        self.duck = np.ones(LENGTH, np.float32)

    def add(self, bar: int, step: float, wave: Samples, level: float, pan: float = 0,
            send: float = 0, *, drum: bool = False, echo: bool = False) -> None:
        start = round((bar * BAR + step * BEAT / 4) * RATE)
        bus = self.drums if drum else self.band
        for delay, gain in enumerate((1, .33, .16, .07) if echo else (1,)):
            index = start + round(delay * .75 * BEAT * RATE)
            if index >= LENGTH:
                break
            part = wave[:LENGTH - index] * (level * gain)
            end = index + len(part)
            position = pan if not delay else .69 * (-1) ** delay
            for channel, side in enumerate((-1, 1)):
                scaled = part * np.sqrt(1 + side * position)
                bus[channel, index:end] += scaled
                if send:
                    self.room[channel, index:end] += scaled * send

    def master(self) -> Samples:
        # A shared short concrete room. Different reflections on each side, dry kick and sub in the middle.
        t = time(1.95)
        for channel in range(2):
            impulse = noise(t, 430, 6500) * np.exp(-t * 3.9) * gate(t, .027, .25)
            impulse /= np.linalg.norm(impulse)
            reflections = signal.oaconvolve(self.room[channel], impulse)[:LENGTH]
            self.band[channel] += reflections * .55
            self.band[channel] *= self.duck
            self.band[channel] += self.drums[channel]
            # The door opens during the first lighter phrase, before the main groove arrives.
            intro = self.band[channel, :int(8 * RATE)]
            closed = band(intro, 28, 590)
            intro += (closed - intro) * np.linspace(1, 0, len(intro), dtype=np.float32)**1.7
            self.band[channel] = band(self.band[channel], 24, 18000)
        self.band[:, -RATE:] *= np.linspace(1, 0, RATE, dtype=np.float32)
        return .84 * np.tanh(self.band * 1.45)


# F minor. The inner voices change over a pedal note in the second half.
FM = (29, (53, 60, 65, 68))
DB = (37, (53, 60, 61, 68))
BB = (34, (53, 56, 61, 65))
EB = (39, (51, 58, 63, 67))
CM = (36, (51, 55, 60, 67))
PEDAL = (29, (51, 58, 63, 67))
VERSE = (FM, FM, DB, DB, BB, BB, EB, CM)
CHASE = (FM, FM, PEDAL, FM, DB, BB, CM, CM)
# Each tuple is a sixteenth-note position, MIDI pitch and length in beats.
HOOK = (
    ((0, 72, .7), (3, 68, .32), (6, 67, .35), (10, 65, .75)),
    ((6, 63, .35), (8, 65, .5), (14, 68, .3)),
    ((0, 72, .95), (6, 68, .45), (9, 65, .48), (12, 61, .85)),
    ((10, 65, .33), (12, 68, .5)),
    ((0, 70, .8), (3, 68, .32), (6, 65, .4), (10, 61, .75)),
    ((6, 65, .5), (9, 68, .45), (12, 70, .48)),
    ((0, 75, .72), (4, 72, .46), (7, 70, .33), (10, 67, .8)),
    ((4, 63, .42), (7, 67, .35), (10, 60, .74)),
)
BASS_LINES = (
    ((2, 2, 0), (6, 2, 0), (10, 2, 0), (14, 2, 0)),
    ((2, 2, 0), (5, 1, 12), (6, 2, 0), (10, 2, 0), (13, 1, 7), (14, 2, 0)),
    ((1, 2, 0), (3, 1, 12), (6, 2, 0), (9, 1, 0), (10, 2, 0), (14, 1, 12), (15, 1, 7)),
    ((2, 2, 0), (6, 1, 0), (7, 1, 7), (10, 2, 12), (13, 1, 0), (14, 2, 0)),
)
DROPS = (8, 16, 32, 48, 64, 75, 83)


def arrange_drums(mix: Mix) -> None:
    thump = kick()
    snare = backbeat()
    closed, open_hat, splash = cymbal(.084), cymbal(.39), cymbal(1.75)
    t = time(.44)
    sidechain = 1 - .84 * np.exp(-np.maximum(t - .038, 0) / .091)
    for bar in range(BARS):
        sparse = bar in (0, 1, 40, 41, 42, 43, 44, 72, 73, 74, 89)
        fill = bar + 1 in DROPS
        if bar in DROPS:
            mix.add(bar, 0, splash, .18, .22, .6, drum=True)
        for step in (0, 4, 8, 12):
            if (fill and step == 12) or (bar == 89 and step > 0):
                continue
            if bar in (40, 41, 72, 73) and step % 8:
                mix.add(bar, step, closed, .17, -.12, .24, drum=True)
                continue
            mix.add(bar, step, thump, .68 if step == 0 else .61, drum=True)
            index = round((bar * BAR + step * BEAT / 4) * RATE)
            mix.duck[index:index + len(t)] = sidechain
            if bar >= 3 and step % 8 and not sparse:
                mix.add(bar, step + .034, snare, .31, .035, .29, drum=True)
            if not sparse:
                wave = open_hat if bar >= 7 and (step != 8 or bar % 2) else closed
                mix.add(bar, step + 2, wave, .158 if step % 8 else .123, -.23, .14, drum=True)
        if bar >= 12 and not sparse:
            for step in (1, 3, 7, 9, 11, 15):
                if bar % 2 == 0 and step in (1, 9):
                    continue
                mix.add(bar, step + .074, closed, RNG.uniform(.042, .085), .43, .1, drum=True)
        if bar >= 24 and not sparse and bar % 4 in (1, 3):
            for step in (3, 6, 14):
                mix.add(bar, step + .05, pipe(53 if step == 6 else 48), .092, -.46, .5, drum=True)
        if fill or bar in (72, 73):
            spacing = 2 if bar == 72 else 1 if bar != 74 else .5
            for step in np.arange(0 if bar in (72, 73, 74) else 12, 15.5, spacing):
                mix.add(bar, step, snare, .05 + .18 * (step / 16)**2, .24 * np.sin(step), .18, drum=True)


def arrange_music(mix: Mix) -> None:
    for bar in range(BARS):
        cycle = (bar - 75 if bar >= 75 else bar) % 8
        breakdown = 40 <= bar < 48 or 72 <= bar < 75
        opening = bar < 8
        chase = 48 <= bar < 64
        final = bar >= 75
        root, chord = (CHASE if chase else VERSE)[cycle]
        if bar == 89:
            mix.add(bar, 0, bass(29, 10, 2), .36)
            for note in FM[1]:
                mix.add(bar, 0, stab(note, True), .13, send=.6)
            break
        if not breakdown or 45 <= bar < 48:
            pattern = 0 if opening else (1, 0, 1, 3, 1, 0, 1, 2)[cycle]
            if chase or final:
                pattern = (2, 1, 2, 3)[cycle % 4]
            for step, length, octave in BASS_LINES[pattern]:
                if step >= 12 and bar + 1 in DROPS:
                    continue
                mix.add(bar, step, bass(root + octave, length, 3 if final or chase else 1 if opening else 2), .33)
        if cycle % 2 == 0 or cycle == 7 or chase or bar in (73, 74):
            length = 3.8 if cycle >= 6 or chase or bar in (72, 73, 74) else 7.8
            for note in chord:
                for side in (-1, 1):
                    mix.add(bar, 0, strings(note, length, side), .047 if breakdown else .025, .82 * side, .32)
        if bar < 16 or 32 <= bar < 40 or 64 <= bar < 72 or final:
            for step, note, length in HOOK[cycle]:
                if bar == 88 and step >= 10:
                    continue
                mix.add(bar, step, key(note, length, not opening), .255 if opening else .195, .09, .38, echo=True)
                if final or 32 <= bar < 40:
                    mix.add(bar, step, stab(note - 12, True), .085, -.23, .25)
        if bar in (2, 6, 19, 23, 27, 31, 42, 46, 51, 55, 59, 63, 70, 78, 85):
            for step, note in ((5, chord[1]), (8, chord[2]), (11, chord[3])):
                mix.add(bar, step, key(note + 12, .36, False), .12, -.34, .58, echo=True)
        if 16 <= bar < 32 or chase or 40 <= bar < 45 or 83 <= bar < 89:
            steps = (2, 5, 10, 15) if chase else (2, 10) if bar % 2 == 0 else (6, 9)
            for step in steps:
                for i, note in enumerate(chord[1:]):
                    mix.add(bar, step, stab(note, chase), .086, (i - 1) * .48, .4, echo=not chase)
        if 24 <= bar < 32 or 56 <= bar < 64 or 68 <= bar < 75 or final:
            for step in (1, 3, 6, 9, 11, 14):
                note = chord[(step + bar) % 4] + 12
                mix.add(bar, step, key(note, .22, False), .075, .53 * np.sin(step + bar), .28)

    for drop in DROPS:
        bars = 3 if drop == 75 else 2 if drop in (32, 48) else 1
        t = time(BAR * bars)
        rise = t / t[-1]
        sweep = noise(t, 520, 9500) * rise**3 + np.sin(TAU * (174.6 * t + 174.6 * t * rise)) * rise**4
        mix.add(drop - bars, 0, sweep * gate(t, .04, .17), .109, .21, .22)
        mix.add(drop, 0, noise(t, 280, 6400) * np.exp(-t * 2.8), .113, -.33, .35)


def render() -> None:
    mix = Mix()
    arrange_drums(mix)
    arrange_music(mix)
    audio = mix.master()
    output = Path(__file__).parent / 'public' / 'no-overtime.mp3'
    run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '2', '-i', '-',
         '-codec:a', 'libmp3lame', '-b:a', '192k', str(output)], input=audio.T.tobytes(), check=True)


if __name__ == '__main__':
    render()
