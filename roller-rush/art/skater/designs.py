"""Patterns and fabrics that several outfits are painted with. Runs outside Blender."""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from atlas import ELBOW, HELMET, SHOULDER, Atlas, bell, blend, fractal, noise, rgb, star, step

WRIST = np.array([0.3282, -0.0166, 0.953])
KNEE, SHIN_END = np.array([0.077, -0.024, 0.516]), np.array([0.069, -0.002, 0.094])


def flat(tint: np.ndarray, p: np.ndarray, wear: float = 0.06, grain: float = 40) -> np.ndarray:
    """An even colour with a little life in it."""
    return np.broadcast_to(tint, p.shape) * (1 - wear / 2 + wear * fractal(p, grain, 3))[:, None]


def line(distance: np.ndarray, half: float, soft: float = 0.0007) -> np.ndarray:
    return step(half + soft, half - soft, np.abs(distance))


def edge(distance: np.ndarray, soft: float = 0.0006) -> np.ndarray:
    """1 where `distance` is positive."""
    return step(-soft, soft, distance)


def capsule(u: np.ndarray, v: np.ndarray, a: np.ndarray, b: np.ndarray, r0: float, r1: float) -> np.ndarray:
    """Positive inside a capsule stroke from `a` to `b`, tapering from radius `r0` to `r1`."""
    ab = b - a
    t = np.clip(((u - a[0]) * ab[0] + (v - a[1]) * ab[1]) / (ab @ ab), 0, 1)
    px, pz = a[0] + t * ab[0], a[1] + t * ab[1]
    radius = r0 + (r1 - r0) * t
    return radius - np.hypot(u - px, v - pz)


def flames(u: np.ndarray, v: np.ndarray, pitch: float, height: float) -> np.ndarray:
    """Metres inside the nearest flame. They rise from v = 0, one per `pitch`, each with its own height, bent, and pointed."""
    best = np.full(len(u), -1.0)
    for shift in (-1, 0, 1):
        index = np.floor(u / pitch) + shift
        tall = height * (0.62 + 0.38 * np.abs(np.sin(index * 2.4 + 0.7)))
        share = np.clip(v / tall, 0, 1)
        centre = (index + 0.5) * pitch + 0.30 * pitch * np.sin(share * 3.4 + index * 2.1) * share
        half = 0.60 * pitch * (1 - share) ** 0.8 * (1 + 0.28 * np.sin(share * 5.5 + 0.6))
        best = np.maximum(best, np.where(v < tall, half - np.abs(u - centre), -1.0))
    return best


def rim_line(p: np.ndarray) -> np.ndarray:
    """Height of the helmet's lower edge all around, as in gear.py."""
    azimuth = np.arctan2(p[:, 1] - HELMET[1], p[:, 0] - HELMET[0]) + np.pi / 2
    front, side = np.cos(azimuth), np.abs(np.sin(azimuth))
    return HELMET[2] + 0.012 + 0.012 * front - 0.052 * side ** 2 - 0.036 * np.clip(-front, 0, 1) ** 1.5


class Figure:
    """Coordinates on a suit: which limb a point is on, and where along and around it."""

    def __init__(self, p: np.ndarray, n: np.ndarray) -> None:
        self.x, self.y, self.z = p.T
        self.ax = np.abs(self.x)
        self.side = np.where(self.x >= 0, 1.0, -1.0)
        self.front = n[:, 1] < 0
        self.sleeve = (self.ax - 0.121) * 0.93 + (self.z - 1.2) * 0.36 > 0
        self.leg = (self.z < 0.80) & ~self.sleeve
        q = np.stack([self.ax, self.y, self.z], 1)
        upper = (ELBOW - SHOULDER) / np.linalg.norm(ELBOW - SHOULDER)
        lower = (WRIST - ELBOW) / np.linalg.norm(WRIST - ELBOW)
        above_elbow = (q - ELBOW) @ upper < 0
        # Metres from the shoulder, straight through the elbow.
        self.arm = np.where(above_elbow, (q - SHOULDER) @ upper, np.linalg.norm(ELBOW - SHOULDER) + (q - ELBOW) @ lower)
        axis = np.where(above_elbow[:, None], upper, lower)
        out = np.cross(axis, [0, 1.0, 0])
        out /= np.linalg.norm(out, axis=1, keepdims=True)
        out *= np.sign(out[:, :1])
        off = q - np.where(above_elbow[:, None], SHOULDER, ELBOW)
        off -= axis * (off * axis).sum(1, keepdims=True)
        # Signed metres from the outer seam of the sleeve, positive toward the front.
        self.seam = np.arctan2(-off[:, 1], (off * out).sum(1)) * 0.042
        t = np.clip((KNEE[2] - self.z) / (KNEE[2] - SHIN_END[2]), -1, 1)
        centre = KNEE[:2] + np.outer(np.maximum(t, 0), SHIN_END[:2] - KNEE[:2])
        centre[:, 0] = np.where(self.z > KNEE[2], 0.078, centre[:, 0])
        centre[:, 1] = np.where(self.z > KNEE[2], -0.018, centre[:, 1])
        away = q[:, :2] - centre
        self.reach = np.linalg.norm(away, axis=1)
        self.turn = np.arctan2(-away[:, 1], away[:, 0])
        # Signed metres from the outer seam of the trousers, positive toward the front.
        self.outseam = self.turn * self.reach


def creases(p: np.ndarray, f: Figure, strength: float) -> np.ndarray:
    """Folds where a suit bends: elbows, knees, waist and hips."""
    fold = 1 - np.abs(noise(p * [1, 1, 1.8], 34, 9) * 2 - 1)
    fine = 1 - np.abs(noise(p * [1.4, 1.4, 1], 78, 4) * 2 - 1)
    bend = bell(f.arm - 0.205, 0.05) * f.sleeve + (~f.sleeve) * (0.8 * bell(f.z - 0.53, 0.05) + 0.7 * bell(f.z - 0.81, 0.04) + 0.6 * bell(f.z - 1.04, 0.05))
    return strength * bend * (fold ** 3 + 0.4 * fine ** 3)


def stars_field(u: np.ndarray, v: np.ndarray, pitch: float, radius: float) -> np.ndarray:
    """Rows of stars, every other row shifted by half a step."""
    row = np.floor(v / pitch)
    a = (u / pitch + 0.5 * (row % 2)) % 1 - 0.5
    return star(a * pitch, (v / pitch - row - 0.5) * pitch, radius)


def sequins(u: np.ndarray, v: np.ndarray, size: float) -> tuple[np.ndarray, np.ndarray]:
    """Overlapping discs in staggered rows. Returns a height and a random tone per disc."""
    row = np.floor(v / (size * 0.62))
    column = np.floor(u / size + 0.5 * (row % 2))
    a = (u / size + 0.5 * (row % 2)) % 1 - 0.5
    b = (v / (size * 0.62)) % 1
    disc = np.sqrt(np.clip(1 - (a * 1.9) ** 2, 0, 1)) * (1 - 0.75 * b)
    tone = np.modf(np.sin(row * 127.1 + column * 311.7) * 43758.5)[0] % 1
    return disc, tone


def paint_buckle(gear: Atlas) -> None:
    """Gold plates with a raised star."""
    at, p, _, _ = gear.select('clasp')
    waist = p[:, 2] < 1.15
    field = np.where(waist, star(p[:, 0], p[:, 2] - 1.004, 0.0185), star(np.abs(p[:, 0]) - 0.062, p[:, 2] - 1.302, 0.0082))
    raised = edge(field)
    color = blend(flat(rgb(0xD9A53A), p, 0.16, 180), rgb(0xFFE08A), raised)
    gear.fill(at, color, 0.0011 * raised + 0.0001 * fractal(p, 400, 2), 0.24 + 0.14 * fractal(p, 200, 2), 1.0)


def hoops(p: np.ndarray) -> np.ndarray:
    """Metres down a sleeve. Both halves of the arm share the turn at the elbow, so stripes go around it without a step."""
    q = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    upper = (ELBOW - SHOULDER) / np.linalg.norm(ELBOW - SHOULDER)
    lower = (WRIST - ELBOW) / np.linalg.norm(WRIST - ELBOW)
    past = step(-0.045, 0.045, (q - ELBOW) @ (upper + lower) / 2)
    return np.linalg.norm(ELBOW - SHOULDER) + (q - ELBOW) @ upper * (1 - past) + (q - ELBOW) @ lower * past
