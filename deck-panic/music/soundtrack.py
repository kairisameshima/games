import subprocess
import sys
import wave
from collections.abc import Callable, Sequence
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

import numpy as np
from numpy.typing import NDArray

# Renders the chapter music: uv run --no-project --with numpy python music/soundtrack.py [name ...]

Samples = NDArray[np.float64]

SAMPLE_RATE = 44100
STEPS_PER_BAR = 16
PUBLIC = Path(__file__).resolve().parent.parent / "public"
REFERENCE = PUBLIC / "closing-bell.mp3"
# The player loops inside the file, so its first bars are repeated after the seam.
SEAM_BARS = 2
PEAK = 0.84
# How far the spectrum may be pulled toward the reference track, in decibels.
MATCH_LIMIT = 7.0

PITCH_CLASSES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
CHORD_SHAPES = {
    "m7b5": (0, 3, 6, 10), "m9": (0, 3, 7, 10, 14), "maj9": (0, 4, 7, 11, 14), "m7": (0, 3, 7, 10),
    "7b9": (0, 4, 7, 10, 13), "9": (0, 4, 7, 10, 14), "7": (0, 4, 7, 10), "5": (0, 7), "m": (0, 3, 7), "": (0, 4, 7),
}
STRENGTHS = {"X": 1.0, "x": 0.72, "-": 0.4}


def pitch_class(name: str) -> int:
    shift = name.count("#") - name[1:].count("b")
    return (PITCH_CLASSES[name[0]] + shift) % 12


def midi(note: str) -> int:
    """`Eb5` to a MIDI number."""
    return pitch_class(note[:-1]) + 12 * (int(note[-1]) + 1) + (12 if note.startswith("Cb") else 0)


def frequency(note: float) -> float:
    return 440.0 * 2 ** ((note - 69) / 12)


@dataclass(frozen=True)
class Chord:
    root: int
    shape: tuple[int, ...]

    @staticmethod
    def parse(symbol: str) -> "Chord":
        size = 2 if len(symbol) > 1 and symbol[1] in "#b" else 1
        return Chord(pitch_class(symbol[:size]), CHORD_SHAPES[symbol[size:]])

    def voiced(self, centre: int) -> tuple[int, ...]:
        """Every chord tone in the octave around `centre`, so successive chords move by small steps."""
        low = centre - 6
        return tuple(sorted(low + (self.root + interval - low) % 12 for interval in self.shape))

    def ladder(self, lowest: int, count: int) -> list[int]:
        """Chord tones climbing from `lowest`, for arpeggios."""
        tones = {(self.root + interval) % 12 for interval in self.shape[:4]}
        return [note for note in range(lowest, lowest + 60) if note % 12 in tones][:count]


# ---------------------------------------------------------------------- sounds


def seconds(count: int) -> Samples:
    return np.arange(count) / SAMPLE_RATE


def gated(sound: Samples, attack: float, release: float) -> Samples:
    rise, fall = max(1, int(attack * SAMPLE_RATE)), max(1, int(release * SAMPLE_RATE))
    sound = sound.copy()
    sound[:rise] *= np.linspace(0, 1, rise)[: len(sound)]
    sound[-fall:] *= np.linspace(1, 0, fall)[-len(sound):]
    return sound


def noise(count: int, seed: int, low: float, high: float) -> Samples:
    spectrum = np.fft.rfft(np.random.default_rng(seed).standard_normal(count))
    bins = np.fft.rfftfreq(count, 1 / SAMPLE_RATE)
    spectrum *= 1 / np.sqrt((1 + (low / np.maximum(bins, 1)) ** 6) * (1 + (bins / high) ** 6))
    shaped = np.fft.irfft(spectrum, count)
    return shaped / np.abs(shaped).max()


def harmonics(pitch: float, count: int, limit: int, ceiling: float = 9000) -> tuple[Samples, Samples, Samples]:
    """Harmonic numbers below `ceiling`, their phases over time, and the clock."""
    numbers = np.arange(1, max(2, min(limit, int(ceiling / pitch)) + 1), dtype=float)
    clock = seconds(count)
    return numbers, 2 * np.pi * pitch * np.outer(numbers, clock), clock


@lru_cache(maxsize=None)
def bass(note: int, length: float) -> Samples:
    """Rounded saw whose upper harmonics die first, like a filter closing."""
    count = int(length * SAMPLE_RATE)
    numbers, phases, clock = harmonics(frequency(note), count, 26, 3600)
    decay = np.exp(-np.outer(2.2 + numbers * 1.5, clock))
    tone = (np.sin(phases) * decay / numbers[:, None]).sum(axis=0)
    tone += 0.55 * np.sin(phases[0]) * np.exp(-clock * 2.4)
    return gated(np.tanh(tone * 1.7) * 0.8, 0.003, 0.02)


@lru_cache(maxsize=None)
def growl(note: int, length: float) -> Samples:
    """Overdriven bass and guitar in octaves, for the boss riff."""
    count = int(length * SAMPLE_RATE)
    total = np.zeros(count)
    for offset, level in ((0, 1.0), (12, 0.7), (19, 0.35)):
        for cents in (-6, 7):
            numbers, phases, clock = harmonics(frequency(note + offset + cents / 100), count, 22, 5200)
            total += level * (np.sin(phases) * np.exp(-np.outer(1.2 + numbers * 0.5, clock)) / numbers[:, None]).sum(axis=0)
    return gated(np.tanh(total * 2.4) * 0.6, 0.003, 0.025)


@lru_cache(maxsize=None)
def guitar(note: int, length: float) -> Samples:
    """Bright picked string through a slightly overdriven amplifier."""
    count = int(length * SAMPLE_RATE)
    total = np.zeros(count)
    for cents in (-4, 4):
        numbers, phases, clock = harmonics(frequency(note + cents / 100), count, 34, 8000)
        body = np.sin(np.pi * numbers * 0.17) / numbers
        total += (body[:, None] * np.sin(phases) * np.exp(-np.outer(1.6 + numbers * 0.75, clock))).sum(axis=0)
    pick = noise(count, note, 1800, 7000) * np.exp(-seconds(count) * 210) * 0.35
    return gated(np.tanh((total + pick) * 1.9) * 0.7, 0.0015, 0.03)


@lru_cache(maxsize=None)
def clavinet(note: int, length: float) -> Samples:
    count = int(length * SAMPLE_RATE)
    numbers, phases, clock = harmonics(frequency(note), count, 30, 7000)
    body = np.abs(np.sin(np.pi * numbers * 0.29)) / numbers ** 0.8
    tone = (body[:, None] * np.sin(phases) * np.exp(-np.outer(6 + numbers * 1.3, clock))).sum(axis=0)
    return gated(np.tanh(tone * 1.3) * 0.55, 0.001, 0.015)


@lru_cache(maxsize=None)
def brass(note: int, length: float) -> Samples:
    """Detuned saws that scoop into pitch and open up a moment after the attack."""
    count = int(length * SAMPLE_RATE)
    clock = seconds(count)
    opening = 700 + 3600 * (1 - np.exp(-clock / 0.035)) * (0.45 + 0.55 * np.exp(-clock / 0.35))
    total = np.zeros(count)
    for cents in (-9, 0, 8):
        bend = frequency(note + cents / 100) * 2 ** (-0.6 * np.exp(-clock / 0.022) / 12)
        phase = 2 * np.pi * np.cumsum(bend) / SAMPLE_RATE
        for number in range(1, min(24, int(8000 / frequency(note))) + 1):
            total += np.sin(phase * number) / number / (1 + (number * bend / opening) ** 4)
    return gated(np.tanh(total * 0.75) * 0.7, 0.008, 0.05)


@lru_cache(maxsize=None)
def lead(note: int, length: float) -> Samples:
    """Two detuned pulses with vibrato that arrives late, so short notes stay plain."""
    count = int(length * SAMPLE_RATE)
    clock = seconds(count)
    wobble = 0.16 * np.clip((clock - 0.16) / 0.2, 0, 1) * np.sin(2 * np.pi * 5.6 * clock)
    total = np.zeros(count)
    for cents, width in ((-6, 0.32), (6, 0.41)):
        phase = 2 * np.pi * np.cumsum(frequency(note + cents / 100) * 2 ** (wobble / 12)) / SAMPLE_RATE
        for number in range(1, min(18, int(7000 / frequency(note))) + 1):
            total += np.sin(np.pi * number * width) / number * np.cos(phase * number) / (1 + (number * frequency(note) / 3800) ** 2)
    return gated(np.tanh(total * 1.1) * 0.6 * (0.72 + 0.28 * np.exp(-clock * 5)), 0.006, 0.05)


@lru_cache(maxsize=None)
def reed(note: int, length: float) -> Samples:
    """Accordion: two banks of reeds tuned apart so they beat against each other."""
    count = int(length * SAMPLE_RATE)
    clock = seconds(count)
    mix = np.array([1, 0.75, 0.5, 0.55, 0.3, 0.28, 0.16, 0.12, 0.08, 0.05])
    total = np.zeros(count)
    for cents, level in ((-7, 1.0), (8, 0.9)):
        numbers, phases, _ = harmonics(frequency(note + cents / 100), count, len(mix), 7000)
        total += level * (mix[: len(numbers), None] * np.sin(phases + numbers[:, None])).sum(axis=0)
    return gated(total * 0.22 * (0.8 + 0.2 * np.exp(-clock * 9)), 0.018, 0.045)


@lru_cache(maxsize=None)
def strings(note: int, length: float) -> Samples:
    """Short bowed section notes for ostinatos; long ones swell into a pad."""
    count = int(length * SAMPLE_RATE)
    total = np.zeros(count)
    for cents in (-11, -3, 5, 12):
        numbers, phases, _ = harmonics(frequency(note + cents / 100), count, 20, 5200)
        total += (np.sin(phases + numbers[:, None] * cents) / numbers[:, None] / (1 + (numbers[:, None] * frequency(note) / 2600) ** 2)).sum(axis=0)
    attack = 0.012 if length < 0.4 else 0.09
    return gated(total * 0.2, attack, 0.05 if length < 0.4 else 0.16)


@lru_cache(maxsize=None)
def electric_piano(note: int, length: float) -> Samples:
    count = int(length * SAMPLE_RATE)
    clock = seconds(count)
    carrier = 2 * np.pi * frequency(note) * clock
    body = np.sin(carrier + 1.5 * np.exp(-clock * 7) * np.sin(carrier))
    tine = 0.18 * np.exp(-clock * 26) * np.sin(carrier * 7.02)
    return gated((body + tine) * np.exp(-clock * 2.6) * 0.6, 0.002, 0.06)


@lru_cache(maxsize=None)
def bell(note: int, length: float) -> Samples:
    count = int(max(length, 0.5) * SAMPLE_RATE)
    clock = seconds(count)
    total = np.zeros(count)
    for ratio, level, decay in ((1, 1, 4.5), (2.0, 0.35, 7), (3.93, 0.3, 11), (9.2, 0.1, 22)):
        total += level * np.sin(2 * np.pi * frequency(note) * ratio * clock) * np.exp(-clock * decay)
    return gated(total * 0.5, 0.001, 0.05)


@lru_cache(maxsize=None)
def pizzicato(note: int, length: float) -> Samples:
    count = int(max(length, 0.3) * SAMPLE_RATE)
    numbers, phases, clock = harmonics(frequency(note), count, 14, 5000)
    tone = (np.sin(phases) / numbers[:, None] ** 1.4 * np.exp(-np.outer(9 + numbers * 3.5, clock))).sum(axis=0)
    return gated(tone * 0.9, 0.0015, 0.03)


@lru_cache(maxsize=None)
def kick(depth: int = 47) -> Samples:
    clock = seconds(int(0.3 * SAMPLE_RATE))
    phase = 2 * np.pi * (depth * clock + 118 * 0.021 * (1 - np.exp(-clock / 0.021)))
    click = noise(len(clock), 1, 1500, 6000) * np.exp(-clock * 320) * 0.4
    return gated(np.tanh((np.sin(phase) * np.exp(-clock * 11) + click) * 1.7) * 0.95, 0.0008, 0.03)


@lru_cache(maxsize=None)
def snare() -> Samples:
    clock = seconds(int(0.24 * SAMPLE_RATE))
    body = np.sin(2 * np.pi * (186 * clock + 2.2 * (1 - np.exp(-clock / 0.012)))) * np.exp(-clock * 26)
    rattle = noise(len(clock), 2, 1400, 9500) * (np.exp(-clock * 21) * 0.8 + np.exp(-clock * 95) * 0.5)
    return gated(np.tanh((body * 0.75 + rattle) * 1.5) * 0.8, 0.0008, 0.03)


@lru_cache(maxsize=None)
def clap() -> Samples:
    clock = seconds(int(0.22 * SAMPLE_RATE))
    hands = sum((np.exp(-(clock - start) * 130) * (clock >= start) for start in (0, 0.011, 0.023)), np.zeros(len(clock)))
    return gated(noise(len(clock), 3, 900, 6500) * (hands * 0.6 + np.exp(-clock * 24) * 0.45), 0.0005, 0.03)


@lru_cache(maxsize=None)
def rim() -> Samples:
    clock = seconds(int(0.07 * SAMPLE_RATE))
    return gated((np.sin(2 * np.pi * 1720 * clock) + 0.7 * np.sin(2 * np.pi * 540 * clock)) * np.exp(-clock * 85) * 0.6, 0.0005, 0.01)


@lru_cache(maxsize=None)
def hat(opened: bool = False) -> Samples:
    clock = seconds(int((0.24 if opened else 0.06) * SAMPLE_RATE))
    return gated(noise(len(clock), 4, 7200, 15000) * np.exp(-clock * (15 if opened else 75)) * 0.6, 0.0005, 0.01)


@lru_cache(maxsize=None)
def shaker() -> Samples:
    clock = seconds(int(0.09 * SAMPLE_RATE))
    return gated(noise(len(clock), 5, 5200, 12000) * np.sin(np.pi * np.clip(clock / 0.08, 0, 1)) ** 2 * 0.5, 0.004, 0.02)


@lru_cache(maxsize=None)
def sleigh() -> Samples:
    clock = seconds(int(0.2 * SAMPLE_RATE))
    jingle = sum((np.sin(2 * np.pi * pitch * clock + pitch) for pitch in (5210, 6370, 7450, 8830)), np.zeros(len(clock)))
    return gated((jingle * 0.14 + noise(len(clock), 6, 6000, 12000) * 0.3) * np.exp(-clock * 22), 0.002, 0.03)


@lru_cache(maxsize=None)
def tom(pitch: int) -> Samples:
    clock = seconds(int(0.32 * SAMPLE_RATE))
    phase = 2 * np.pi * (pitch * clock + pitch * 0.6 * 0.03 * (1 - np.exp(-clock / 0.03)))
    return gated(np.tanh(np.sin(phase) * np.exp(-clock * 10) * 1.6) * 0.8, 0.001, 0.03)


@lru_cache(maxsize=None)
def conga(pitch: int) -> Samples:
    clock = seconds(int(0.2 * SAMPLE_RATE))
    slap = noise(len(clock), 7, 1200, 5000) * np.exp(-clock * 160) * 0.3
    return gated(np.sin(2 * np.pi * pitch * clock) * np.exp(-clock * 19) * 0.8 + slap, 0.001, 0.02)


@lru_cache(maxsize=None)
def crash() -> Samples:
    clock = seconds(int(1.7 * SAMPLE_RATE))
    return gated(noise(len(clock), 8, 3200, 14000) * np.exp(-clock * 2.9) * 0.6, 0.001, 0.2)


@lru_cache(maxsize=None)
def riser(length: float) -> Samples:
    """Noise swept upward into the next section."""
    count = int(length * SAMPLE_RATE)
    clock = seconds(count) / length
    low, high = noise(count, 9, 300, 1800), noise(count, 10, 2500, 12000)
    return gated((low * (1 - clock) + high * clock) * clock ** 2 * 0.6, 0.01, 0.01)


# -------------------------------------------------------------------- arranging

Voice = Callable[[int, float], Samples]


@dataclass
class Song:
    """One loop. Every note's tail wraps round to the start, so the seam is silent."""

    name: str
    bpm: float
    bars: int
    chords: Sequence[str]
    swing: float = 0.0
    stems: dict[str, Samples] = field(default_factory=dict)
    kicks: list[int] = field(default_factory=list)

    @property
    def step(self) -> float:
        return 60 / self.bpm / 4 * SAMPLE_RATE

    @property
    def length(self) -> int:
        return round(self.bars * STEPS_PER_BAR * self.step)

    def chord(self, bar: int, step: int = 0) -> Chord:
        """`G:A` splits a bar between two chords."""
        parts = self.chords[bar % len(self.chords)].split(":")
        return Chord.parse(parts[step * len(parts) // STEPS_PER_BAR])

    def sample(self, position: int) -> int:
        return round((position + (self.swing if position % 2 else 0)) * self.step)

    def place(self, stem: str, position: int, sound: Samples, level: float, pan: float = 0.0) -> None:
        track = self.stems.setdefault(stem, np.zeros((2, self.length)))
        start = self.sample(position) % self.length
        angle = (pan + 1) * np.pi / 4
        for channel, gain in enumerate((np.cos(angle), np.sin(angle))):
            head = min(len(sound), self.length - start)
            track[channel, start:start + head] += sound[:head] * gain * level
            track[channel, : len(sound) - head] += sound[head:] * gain * level

    def drums(self, stem: str, sound: Samples, bars: range, patterns: str, level: float, pan: float = 0.0) -> None:
        """`patterns` holds one or more bars split by spaces, repeated over `bars`."""
        cycle = patterns.split()
        for index, bar in enumerate(bars):
            for step, mark in enumerate(cycle[index % len(cycle)]):
                if mark not in STRENGTHS:
                    continue
                position = bar * STEPS_PER_BAR + step
                self.place(stem, position, sound, level * STRENGTHS[mark], pan)
                if stem == "kick":
                    self.kicks.append(self.sample(position))

    def line(self, stem: str, voice: Voice, start_bar: int, notes: str, level: float, *, pan: float = 0.0, shift: int = 0, hold: float = 0.92) -> None:
        """`E4/3 -/1` is a dotted eighth and a rest; lengths are sixteenths."""
        position = start_bar * STEPS_PER_BAR
        for token in notes.split():
            name, _, size = token.partition("/")
            steps = int(size or 1)
            if name != "-":
                accent = 1.0 if position % 4 == 0 else 0.88
                self.place(stem, position, voice(midi(name) + shift, steps * self.step / SAMPLE_RATE * hold), level * accent, pan)
            position += steps
        if position % STEPS_PER_BAR:
            raise ValueError(f"{self.name}: a line from bar {start_bar} ends {position % STEPS_PER_BAR} steps into a bar")

    def bassline(self, voice: Voice, bars: range, patterns: str, level: float, lowest: int = 28, stem: str = "bass") -> None:
        """Digits are scale steps over the chord's root: 1 root, 5 fifth, 7 seventh, 8 octave, 3 third."""
        cycle = patterns.split()
        for index, bar in enumerate(bars):
            pattern = cycle[index % len(cycle)]
            for step, mark in enumerate(pattern):
                if mark == ".":
                    continue
                chord = self.chord(bar, step)
                fifth = next((interval for interval in chord.shape if interval in (6, 7)), 7)
                offset = {"1": 0, "3": chord.shape[1], "5": fifth, "7": 10, "8": 12}[mark]
                gap = next((ahead for ahead in range(1, 5) if step + ahead >= len(pattern) or pattern[step + ahead] != "."), 4)
                note = lowest + (chord.root - lowest) % 12 + offset
                self.place(stem, bar * STEPS_PER_BAR + step, voice(note, gap * self.step / SAMPLE_RATE * 0.86), level * (1.0 if step % 4 == 0 else 0.85))

    def comp(self, stem: str, voice: Voice, bars: range, patterns: str, level: float, *, centre: int = 66, length: float = 0.16, width: float = 0.4) -> None:
        """Chord stabs, with the voices fanned across the stereo field."""
        cycle = patterns.split()
        for index, bar in enumerate(bars):
            for step, mark in enumerate(cycle[index % len(cycle)]):
                if mark not in STRENGTHS:
                    continue
                notes = self.chord(bar, step).voiced(centre)
                for order, note in enumerate(notes):
                    pan = width * (order / max(1, len(notes) - 1) * 2 - 1)
                    self.place(stem, bar * STEPS_PER_BAR + step, voice(note, length), level * STRENGTHS[mark] / len(notes) ** 0.5, pan)

    def arpeggio(self, stem: str, voice: Voice, bars: range, pattern: str, level: float, *, lowest: int = 60, hold: float = 0.9, pan: float = 0.3) -> None:
        """Digits climb the chord's own tones."""
        for bar in bars:
            for step, mark in enumerate(pattern):
                if mark == ".":
                    continue
                note = self.chord(bar, step).ladder(lowest, 10)[int(mark)]
                side = pan if step % 4 < 2 else -pan
                self.place(stem, bar * STEPS_PER_BAR + step, voice(note, self.step / SAMPLE_RATE * hold), level * (1.0 if step % 4 == 0 else 0.78), side)


def fill(song: Song, bar: int, level: float = 0.62) -> None:
    """Descending toms over the last half bar, then a crash on the next one."""
    for step, pitch, pan in ((8, 196, -0.4), (9, 196, -0.4), (10, 164, -0.1), (11, 164, -0.1), (12, 130, 0.2), (13, 130, 0.2), (14, 98, 0.45), (15, 98, 0.45)):
        song.place("toms", bar * STEPS_PER_BAR + step, tom(pitch), level * (0.8 + 0.2 * (step % 2 == 0)), pan)
    song.place("cymbals", (bar + 1) * STEPS_PER_BAR, crash(), 0.42)


def lift(song: Song, bar: int, bars: int = 1) -> None:
    song.place("cymbals", bar * STEPS_PER_BAR, riser(bars * STEPS_PER_BAR * song.step / SAMPLE_RATE), 0.3)


# ------------------------------------------------------------------------ songs


def roadshow() -> Song:
    """Airport chase: surf guitar over a sprinting ska beat, in E minor."""
    verse = ["Em", "C", "Am", "B7", "Em", "G", "A7", "B7"]
    bridge = ["G", "D", "Am", "B7", "C", "D", "Am", "B7"]
    song = Song("roadshow", 160, 32, [*verse, *verse, *bridge, *verse])
    riff = """
        E4/2 E4/1 G4/1 A4/2 Bb4/2 B4/3 A4/1 G4/2 E4/2      C5/3 B4/1 G4/2 E4/2 C4/2 E4/2 G4/2 B4/2
        A4/2 A4/1 C5/1 D5/2 D#5/2 E5/3 D5/1 C5/2 A4/2      B4/2 D#5/2 F#5/2 A5/2 G5/2 F#5/2 D#5/2 B4/2
        E4/2 E4/1 G4/1 A4/2 Bb4/2 B4/3 D5/1 B4/2 G4/2      G4/2 G4/1 B4/1 D5/2 E5/2 D5/3 B4/1 G4/2 D4/2
        A4/2 A4/1 C#5/1 E5/2 F#5/2 G5/3 E5/1 C#5/2 A4/2    B4/2 C5/2 C#5/2 D#5/2 F#5/4 B4/4"""
    soar = """
        B5/6 A5/2 G5/4 D5/4      F#5/6 E5/2 D5/4 A4/4      C5/4 E5/4 A5/4 G5/4            F#5/6 D#5/2 B4/4 D#5/2 F#5/2
        G5/6 E5/2 C5/4 G5/4      A5/6 F#5/2 D5/4 A5/4      C6/4 B5/2 A5/2 E5/4 A5/4       B5/8 A5/2 F#5/2 D#5/2 B4/2"""
    for start in (0, 8, 24):
        song.line("guitar", guitar, start, riff, 0.5, pan=-0.22, hold=1.15)
    song.line("lead", guitar, 8, riff, 0.26, pan=0.34, shift=12, hold=1.1)
    song.line("lead", lead, 24, riff, 0.24, pan=0.3, shift=12)
    song.line("lead", lead, 16, soar, 0.44, pan=0.1)
    song.line("guitar", guitar, 16, soar, 0.2, pan=-0.35, shift=-12, hold=1.1)
    song.bassline(bass, range(32), "1.181.1.1.185.7. 1.181.1.1.183.5.", 0.62)
    song.comp("chords", clavinet, range(32), "..X...X...X...Xx ..X...X...X...X.", 0.44, centre=65, length=0.11)
    song.comp("brass", brass, range(8, 16), "X..X..X......... ........x..X..X.", 0.4, length=0.2)
    song.comp("brass", brass, range(16, 24), "X.............x. x...............", 0.3, length=0.42)
    song.comp("brass", brass, range(24, 32), "X..X..X.......x. X..X..X...x.X.x.", 0.4, length=0.18)
    song.drums("kick", kick(), range(32), "X...X...X...X... X...X..xX...X.x.", 0.78)
    song.drums("snare", snare(), range(16), "....X..-....X..- ....X..-.-..X.-x", 0.8)
    song.drums("snare", snare(), range(16, 32), "....X..-....X.-- ....X..-.-..X-xx", 0.8)
    song.drums("hats", hat(), range(32), "X-x-X-x-X-x-X-x-", 0.7, 0.25)
    song.drums("hats", hat(True), range(8, 32), "..x...x...x...x.", 0.42, 0.25)
    for bar in (7, 15, 23, 31):
        fill(song, bar)
    lift(song, 14, 2)
    return song


def dinner() -> Song:
    """Table for one: an accordion tango with a lounge band behind it, in D minor."""
    verse = ["Dm9", "Gm9", "A7b9", "Dm9", "Dm9", "Bbmaj9", "Em7b5", "A7b9"]
    bridge = ["Bbmaj9", "C9", "Fmaj9", "Dm9", "Gm9", "C9", "Em7b5", "A7b9"]
    song = Song("dinner", 126, 32, [*verse, *verse, *bridge, *verse], swing=0.14)
    tango = """
        D5/3 C#5/1 D5/2 F5/2 A5/4 F5/2 D5/2      Bb5/3 A5/1 Bb5/2 G5/2 D5/4 G5/2 Bb5/2
        A5/3 G#5/1 A5/2 G5/2 E5/4 C#5/2 E5/2     F5/3 E5/1 D5/4 -/4 A4/2 C#5/2
        D5/3 C#5/1 D5/2 F5/2 A5/4 D6/4           C6/3 Bb5/1 A5/2 Bb5/2 F5/4 D5/4
        G5/2 Bb5/2 D6/2 C6/2 Bb5/2 A5/2 G5/2 E5/2      A5/4 G5/2 F5/2 E5/2 C#5/2 A4/4"""
    dessert = """
        D5/6 F5/2 Bb5/4 A5/4      G5/6 E5/2 C5/4 E5/4      F5/3 G5/1 A5/4 C6/4 A5/4            F5/6 E5/2 D5/8
        G5/3 A5/1 Bb5/4 D6/4 Bb5/4      Bb5/6 G5/2 E5/4 C5/4      E5/2 G5/2 Bb5/2 D6/2 C6/4 Bb5/4      A5/6 G5/2 E5/4 C#5/4"""
    answers = """
        -/8 D4/2 F4/2 A4/2 D5/2      -/8 Bb4/2 A4/2 G4/2 D4/2      -/8 E4/2 G4/2 Bb4/2 C#5/2      D5/2 A4/2 F4/2 D4/2 -/8
        -/8 D4/2 F4/2 A4/2 C5/2      -/8 D5/2 C5/2 Bb4/2 F4/2      -/8 G4/2 Bb4/2 D5/2 E5/2       C#5/2 A4/2 G4/2 E4/2 -/8"""
    song.line("lead", reed, 8, tango, 0.62, pan=0.12)
    song.line("lead", reed, 24, tango, 0.56, pan=0.12)
    song.line("second", strings, 24, tango, 0.36, pan=-0.3, shift=-12)
    song.line("lead", bell, 16, dessert, 0.5, pan=0.15)
    song.line("second", reed, 16, dessert, 0.2, pan=-0.3, shift=-12)
    for start in (0, 8, 24):
        song.line("plucks", pizzicato, start, answers, 0.62, pan=-0.35)
    song.arpeggio("plucks", pizzicato, range(8), "0.2.3...2.4.3...", 0.5, lowest=62)
    song.bassline(bass, range(32), "1..5..8.1..5..7. 1..5..8.1..5.8..", 0.62)
    song.comp("chords", electric_piano, range(32), "X..x..x...x..x.. X..x..x...x.x...", 0.5, centre=62, length=0.3)
    song.comp("pad", strings, range(16, 32), "X...............", 0.22, centre=67, length=1.75)
    song.drums("kick", kick(50), range(32), "X...x...X...x.-. X...x...X..-x...", 0.7)
    song.drums("snare", rim(), range(32), "....X..x....X.x. ....X..x..x.X...", 0.8, -0.15)
    song.drums("snare", clap(), range(8, 32), "....X.......X...", 0.66)
    song.drums("hats", shaker(), range(32), "x-X-x-X-x-X-x-X-", 0.72, 0.3)
    song.drums("hats", hat(True), range(16, 32), "..x...x...x...x.", 0.34, -0.25)
    song.drums("congas", conga(212), range(32), "......xx......x. ..x...xx......x-", 0.52, 0.35)
    song.drums("congas", conga(296), range(32), "..x.......xx.... ....x.....x.x...", 0.48, -0.35)
    for bar in (15, 31):
        fill(song, bar, 0.42)
    lift(song, 23)
    return song


def offsite() -> Song:
    """Mandatory fun: bright alpine dance-pop with sleigh bells, in D."""
    verse = ["D", "A", "Bm", "G", "D", "A", "Bm", "G:A"]
    bridge = ["Em", "A", "F#m", "Bm", "G", "Em", "A", "A7"]
    song = Song("offsite", 144, 32, [*verse, *verse, *bridge, *verse])
    hook = """
        F#5/3 E5/1 D5/2 A5/4 F#5/2 E5/2 D5/2      E5/3 D5/1 C#5/2 A5/4 E5/2 C#5/2 A4/2
        D5/3 C#5/1 B4/2 F#5/4 D5/2 C#5/2 B4/2     B4/2 D5/2 G5/4 F#5/2 E5/2 D5/2 E5/2
        F#5/3 G5/1 A5/2 D6/4 C#6/2 B5/2 A5/2      C#6/3 B5/1 A5/2 E5/4 A5/2 B5/2 C#6/2
        D6/3 C#6/1 B5/2 F#5/4 B5/2 A5/2 F#5/2     G5/2 A5/2 B5/2 D6/2 C#6/4 A5/4"""
    chairlift = """
        G5/6 F#5/2 E5/4 B4/4      A5/6 G5/2 E5/4 C#5/4      A5/4 F#5/4 C#5/4 F#5/4      D5/4 F#5/4 B5/8
        B5/6 A5/2 G5/4 D5/4       G5/6 F#5/2 E5/4 G5/4      A5/4 B5/4 C#6/4 E6/4         D6/2 C#6/2 B5/2 A5/2 G5/2 E5/2 C#5/2 A4/2"""
    song.line("lead", lead, 8, hook, 0.42, pan=0.08)
    song.line("lead", lead, 24, hook, 0.42, pan=0.08)
    song.line("second", bell, 24, hook, 0.3, pan=-0.3, shift=12)
    song.line("second", brass, 24, hook, 0.16, pan=0.32, shift=-12)
    song.line("lead", bell, 0, hook, 0.42, pan=0.1)
    song.line("lead", lead, 16, chairlift, 0.36, pan=-0.05)
    song.line("second", strings, 16, chairlift, 0.32, pan=0.3, shift=-12)
    song.bassline(bass, range(32), "1.8.1.8.1.8.1.8. 1.8.1.8.1.8.1.58", 0.6)
    song.comp("chords", brass, range(8, 16), "X..X..X..X..X.X.", 0.34, centre=66, length=0.13)
    song.comp("chords", brass, range(24, 32), "X..X..X..X..X.X.", 0.36, centre=66, length=0.13)
    song.comp("chords", clavinet, range(16, 24), "X..x..X...x.X...", 0.4, centre=64, length=0.16)
    song.comp("chords", clavinet, range(8), "X..x..X...x.X...", 0.4, centre=64, length=0.16)
    song.comp("pad", strings, range(16, 32), "X...............", 0.26, centre=70, length=1.55)
    song.arpeggio("bells", bell, range(32), "0.2.4.2.3.4.5.4.", 0.15, lowest=74, hold=2)
    song.drums("kick", kick(49), range(32), "X...X...X...X... X...X...X...X..x", 0.78)
    song.drums("snare", clap(), range(32), "....X.......X...", 0.72)
    song.drums("snare", snare(), range(8, 32), "....X..-....X-.- ....X..-..-.X-x-", 0.66)
    song.drums("hats", sleigh(), range(32), "X.x.X.x.X.x.X.x.", 0.6, 0.3)
    song.drums("hats", hat(), range(8, 32), "x-..x-..x-..x-..", 0.6, -0.25)
    song.drums("hats", hat(True), range(32), "..X...X...X...X.", 0.42, -0.2)
    for bar in (7, 15, 23, 31):
        fill(song, bar, 0.5)
    lift(song, 6, 2)
    lift(song, 22, 2)
    return song


def closing() -> Song:
    """The last night: strings against the clock, with brass on top, in C minor."""
    verse = ["Cm", "Ab", "Fm", "G7", "Cm", "Bb", "Ab", "G7"]
    bridge = ["Ab", "Bb", "Cm", "Eb", "Ab", "Fm", "Dm7b5", "G7"]
    song = Song("closing", 152, 32, [*verse, *verse, *bridge, *verse])
    hook = """
        C5/3 D5/1 Eb5/4 G5/4 F5/2 Eb5/2      C5/3 Eb5/1 Ab5/4 G5/4 Eb5/2 C5/2
        F5/3 G5/1 Ab5/4 C6/4 Bb5/2 Ab5/2     G5/3 F5/1 D5/4 B4/4 D5/2 F5/2
        C5/3 D5/1 Eb5/4 G5/4 C6/4            Bb5/3 Ab5/1 F5/4 D5/4 F5/2 Ab5/2
        G5/3 Ab5/1 Eb5/4 C5/4 Eb5/2 Ab5/2    G5/4 B5/4 D6/4 B5/2 G5/2"""
    skyline = """
        Eb5/6 C5/2 Ab5/8      F5/6 D5/2 Bb5/8      G5/4 Eb5/4 C6/8      Bb5/6 G5/2 Eb5/8
        C6/6 Bb5/2 Ab5/4 Eb5/4      Ab5/6 G5/2 F5/4 C5/4      D5/4 F5/4 Ab5/4 C6/4      B5/8 G5/4 F5/4"""
    song.line("lead", brass, 8, hook, 0.36, pan=0.1)
    song.line("lead", lead, 8, hook, 0.24, pan=-0.12)
    song.line("lead", brass, 24, hook, 0.36, pan=0.1)
    song.line("lead", lead, 24, hook, 0.26, pan=-0.12)
    song.line("second", brass, 24, hook, 0.2, pan=-0.3, shift=-12)
    song.line("lead", lead, 16, skyline, 0.42, pan=0.05)
    song.line("second", strings, 16, skyline, 0.36, pan=-0.25, shift=-12)
    song.arpeggio("ostinato", strings, range(16), "0121012301210123", 0.42, lowest=60)
    song.arpeggio("ostinato", strings, range(16, 24), "0.2.3.2.4.3.2.1.", 0.34, lowest=60)
    song.arpeggio("ostinato", strings, range(24, 32), "0121012301210123", 0.36, lowest=60)
    song.bassline(bass, range(16), "1.111.111.111.58 1.111.111.111.71", 0.56)
    song.bassline(bass, range(16, 24), "1..1..1...1.5.8.", 0.6)
    song.bassline(bass, range(24, 32), "1.111.111.111.58 1.111.111.111.71", 0.58)
    song.comp("chords", brass, range(8), "X..............x ................", 0.34, centre=60, length=0.5)
    song.comp("chords", clavinet, range(8, 32), "..x..x..x..x.xx. ..x..x..x..x.x..", 0.3, centre=65, length=0.12)
    song.comp("pad", strings, range(16, 32), "X...............", 0.26, centre=67, length=1.48)
    song.drums("kick", kick(), range(8), "X...X...X...X...", 0.76)
    song.drums("kick", kick(), range(8, 32), "X..xX...X.x.X... X..xX...X.x.X..x", 0.76)
    song.drums("snare", snare(), range(4, 32), "....X..-....X..- ....X..-.-..X.-x", 0.8)
    song.drums("ticks", rim(), range(32), "x...-...x...-...", 0.6, 0.4)
    song.drums("hats", hat(), range(32), "x-x-X-x-x-x-X-x-", 0.72, 0.2)
    song.drums("hats", hat(True), range(8, 32), "..x...x...x...x.", 0.4, -0.2)
    for bar in (7, 15, 23, 31):
        fill(song, bar)
    lift(song, 6, 2)
    lift(song, 22, 2)
    return song


def boss() -> Song:
    """A senior banker with feedback: one overdriven riff in F minor, all tritones and elbows."""
    chords = ["Fm", "Fm", "Gb", "C7", "Fm", "Fm", "Bbm", "C7"]
    song = Song("boss", 165, 24, chords)
    riff = """
        F2/2 F2/1 F2/1 Ab2/2 F2/2 B2/2 Bb2/2 Ab2/2 F2/2            F2/2 F2/1 F2/1 Ab2/2 F2/2 C3/2 B2/1 Bb2/1 Ab2/2 Eb2/2
        Gb2/2 Gb2/1 Gb2/1 Bb2/2 Gb2/2 Db3/2 C3/1 Bb2/1 Gb2/2 Gb2/2      C3/2 C3/1 Bb2/1 G2/2 E2/2 C2/2 E2/2 G2/2 Bb2/2
        F2/2 F2/1 F2/1 Ab2/2 F2/2 B2/2 Bb2/2 Ab2/2 F2/2            F2/2 F2/1 F2/1 Ab2/2 F2/2 C3/2 B2/1 Bb2/1 Ab2/2 Eb2/2
        Bb2/2 Bb2/1 Bb2/1 Db3/2 Bb2/2 F3/2 E3/1 Eb3/1 Db3/2 Bb2/2      C3/1 C3/1 C3/1 C3/1 Bb2/2 G2/2 C3/1 C3/1 C3/1 C3/1 Db3/2 E3/2"""
    feedback = """
        F4/3 F4/1 Ab4/4 C5/8            B4/2 C5/2 Ab4/4 F4/8      Gb4/3 Gb4/1 Bb4/4 Db5/8      C5/4 Bb4/4 G4/4 E4/4
        F4/3 F4/1 Ab4/4 C5/4 F5/4       Eb5/3 C5/1 Ab4/4 F4/8     Bb4/3 Bb4/1 Db5/4 F5/8       E5/4 G5/4 C5/8"""
    for start in (0, 8, 16):
        song.line("riff", growl, start, riff, 0.46)
        song.line("bass", bass, start, riff, 0.42, shift=-12)
    for start in (8, 16):
        song.line("lead", brass, start, feedback, 0.5, pan=0.12)
        song.line("second", brass, start, feedback, 0.26, pan=-0.3, shift=-12)
    song.line("lead", lead, 16, feedback, 0.26, pan=-0.1, shift=12)
    song.comp("brass", brass, range(8), "X.............x. X.....x...X..... X.............x. X..X..X..X..X.X.", 0.42, centre=65, length=0.17)
    song.arpeggio("ostinato", strings, range(16, 24), "0121012301210123", 0.3, lowest=65)
    song.arpeggio("ostinato", clavinet, range(8), "0..2..1..2..1.2.", 0.4, lowest=65)
    song.drums("kick", kick(48), range(24), "X.x.X...X.x.X.x. X.x.X..xX.x.X...", 0.74)
    song.drums("snare", snare(), range(24), "....X..-....X..- ....X..-.-..X.xx", 0.84)
    song.drums("snare", clap(), range(8, 24), "....X.......X...", 0.5)
    song.drums("hats", hat(), range(24), "X-x-X-x-X-x-X-x-", 0.72, 0.25)
    song.drums("hats", hat(True), range(8, 24), "..x...x...x...x.", 0.46, -0.25)
    for bar in (7, 15, 23):
        fill(song, bar, 0.66)
    lift(song, 6, 2)
    return song


# ----------------------------------------------------------------------- mixing

# Send levels to the room and to the echo.
ROOM = {"lead": 0.2, "guitar": 0.2, "second": 0.24, "brass": 0.2, "chords": 0.14, "snare": 0.12, "toms": 0.18, "bells": 0.3, "plucks": 0.24, "ostinato": 0.2, "pad": 0.2, "congas": 0.16, "ticks": 0.25}
ECHO = {"lead": 0.2, "guitar": 0.1, "bells": 0.25, "plucks": 0.16}
DUCKED = {"bass": 0.5, "chords": 0.3, "pad": 0.55, "ostinato": 0.3, "riff": 0.35, "brass": 0.2}


def room(sound: Samples) -> Samples:
    """Circular convolution with a decaying burst of noise, so the tail loops too."""
    count = sound.shape[1]
    size = int(0.8 * SAMPLE_RATE)
    wet = np.zeros_like(sound)
    for channel in range(2):
        response = np.zeros(count)
        response[:size] = noise(size, 20 + channel, 320, 6500) * np.exp(-seconds(size) * 7.5)
        response /= np.sqrt((response ** 2).sum())
        wet[channel] = np.fft.irfft(np.fft.rfft(sound[channel]) * np.fft.rfft(response), count)
    return wet


def echo(sound: Samples, delay: int) -> Samples:
    wet = np.zeros_like(sound)
    middle = sound.mean(axis=0)
    for bounce in range(1, 5):
        wet[bounce % 2] += np.roll(middle, delay * bounce) * 0.52 ** (bounce - 1)
    return wet


def ducking(song: Song, depth: float) -> Samples:
    """Dips under every kick, which keeps the low end clear."""
    curve = np.ones(song.length)
    dip = 1 - depth * np.exp(-seconds(int(0.22 * SAMPLE_RATE)) / 0.07)
    for start in song.kicks:
        spots = (start + np.arange(len(dip))) % song.length
        curve[spots] = np.minimum(curve[spots], dip)
    return curve


def third_octaves(sound: Samples) -> tuple[Samples, Samples]:
    """Average level in dB for bands a third of an octave wide."""
    spectrum = np.abs(np.fft.rfft(sound.mean(axis=0))) ** 2
    bins = np.fft.rfftfreq(sound.shape[1], 1 / SAMPLE_RATE)
    centres = 1000 * 2.0 ** (np.arange(-15, 13) / 3)
    edges = 2 ** (1 / 6)
    power = [spectrum[(bins >= centre / edges) & (bins < centre * edges)].mean() for centre in centres]
    return centres, 10 * np.log10(np.array(power) + 1e-12)


def matched(sound: Samples, reference: Samples) -> Samples:
    """Leans the tonal balance toward the track the game already had."""
    centres, own = third_octaves(sound)
    _, wanted = third_octaves(reference)
    change = (wanted - wanted.mean()) - (own - own.mean())
    change = np.convolve(np.pad(change, 2, mode="edge"), np.ones(5) / 5, mode="valid")
    change = np.clip(change * 0.7, -MATCH_LIMIT, MATCH_LIMIT)
    bins = np.fft.rfftfreq(sound.shape[1], 1 / SAMPLE_RATE)
    curve = 10 ** (np.interp(np.log(np.maximum(bins, 1)), np.log(centres), change) / 20)
    curve[bins < 28] = 0
    return np.stack([np.fft.irfft(np.fft.rfft(channel) * curve, sound.shape[1]) for channel in sound])


def mixed(song: Song, reference: Samples) -> Samples:
    curves = {depth: ducking(song, depth) for depth in set(DUCKED.values())}
    dry = {name: stem * curves[DUCKED[name]] if name in DUCKED else stem for name, stem in song.stems.items()}
    total = sum(dry.values(), np.zeros((2, song.length)))
    total += room(sum((dry[name] * send for name, send in ROOM.items() if name in dry), np.zeros((2, song.length))))
    total += echo(sum((dry[name] * send for name, send in ECHO.items() if name in dry), np.zeros((2, song.length))), round(song.step * 3))
    total = matched(total, reference)
    # Gentle saturation holds the peaks down without a pumping limiter.
    total = np.tanh(total / np.percentile(np.abs(total), 99.6) * 0.95)
    return total / np.abs(total).max() * PEAK


def decoded(path: Path) -> Samples:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "s16le", "-ac", "2", "-ar", str(SAMPLE_RATE), "-"], check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).reshape(-1, 2).T / 32768


def loudness(path: Path) -> str:
    report = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=framelog=quiet", "-f", "null", "-"], check=True, capture_output=True, text=True).stderr
    return next(line.split()[1] for line in report.splitlines() if line.strip().startswith("I:"))


def export(song: Song, audio: Samples) -> None:
    seam = round(SEAM_BARS * STEPS_PER_BAR * song.step)
    looped = np.concatenate([audio, audio[:, :seam]], axis=1)
    target = PUBLIC / f"{song.name}.mp3"
    sheet = Path(f"/tmp/{song.name}.wav")
    with wave.open(str(sheet), "wb") as file:
        file.setnchannels(2)
        file.setsampwidth(2)
        file.setframerate(SAMPLE_RATE)
        file.writeframes((looped.T * 32767).astype("<i2").tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(sheet), "-b:a", "128k", str(target)], check=True)
    sheet.unlink()
    print(f"{song.name}: {song.bpm:g} bpm, {song.bars} bars, {loudness(target)} LUFS, {target.stat().st_size // 1024} KB")


SONGS: dict[str, Callable[[], Song]] = {"roadshow": roadshow, "dinner": dinner, "offsite": offsite, "closing": closing, "boss": boss}


def main(names: Sequence[str]) -> None:
    reference = decoded(REFERENCE)
    for name in names or SONGS:
        song = SONGS[name]()
        export(song, mixed(song, reference))


if __name__ == "__main__":
    main(sys.argv[1:])
