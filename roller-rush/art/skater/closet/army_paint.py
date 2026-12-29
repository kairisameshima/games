import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain
from designs import Figure, capsule, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

OLIVE, DARK_GREEN, BROWN, SAND = rgb(0x5E6B3A), rgb(0x2F3F25), rgb(0x5A4028), rgb(0xB8A878)
WEBBING, TANK = rgb(0x3A4026), rgb(0x6B7445)
BUCKLE, STEEL, AMBER, FLASH = rgb(0x1C1A1C), rgb(0x9AA0A6), rgb(0xFF9A1C), rgb(0xFFE39A)
BLACK, FACE_PAINT, LEAF = rgb(0x18161A), rgb(0x2F3F25), rgb(0x6F9A3A)


# Height of her knees.
KNEE = 0.485


def woodland(p: np.ndarray) -> np.ndarray:
    """Four-colour woodland camouflage: hard-edged organic patches, each colour on its own seed."""
    color = flat(SAND, p, 0.04, 70)
    color = blend(color, OLIVE, step(0.42, 0.46, fractal(p, 8, 2, 29)))
    color = blend(color, BROWN, step(0.55, 0.59, fractal(p, 9, 2, 61)))
    color = blend(color, DARK_GREEN, step(0.60, 0.64, fractal(p, 11, 2, 97)))
    return color


def paint_trousers(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    # Reinforced knees, sewn on with a double seam.
    inside = np.where(n[:, 1] < 0.25, np.minimum(0.050 - np.abs(np.abs(p[:, 0]) - 0.078), 0.078 - np.abs(p[:, 2] - KNEE)), -1.0)
    knee = edge(inside)
    seam = np.maximum(line(inside - 0.005, 0.0011), line(inside - 0.011, 0.0011)) * knee
    color = blend(blend(woodland(p), DARK_GREEN * 0.9, knee), SAND, 0.6 * seam)
    wear.fill(at, color, creases(p, f, 0.0009) + 0.0010 * knee - 0.0005 * seam, 0.62, extra=0.5)


def paint_tank(wear: Atlas) -> None:
    """Ribbed knit: fine vertical ribs all around her."""
    at, p, _, _ = wear.select('suit')
    rib = 0.5 + 0.5 * np.sin(np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 46)
    wear.fill(at, flat(TANK, p, 0.04, 60) * (0.88 + 0.16 * rib)[:, None], 0.0006 * rib, 0.60, extra=0.5)


def paint_face(wear: Atlas) -> None:
    """Two short stripes of face paint on each cheek."""
    at, p, _, _ = wear.select('skin')
    front = (p[:, 1] < -0.06) & (p[:, 2] > 1.42)
    q = np.stack([np.abs(p[:, 0]), p[:, 2]], 1)
    marks = ((np.array([0.040, 1.462]), np.array([0.079, 1.452]), 0.0034), (np.array([0.043, 1.444]), np.array([0.082, 1.433]), 0.0032))
    mark = np.max([capsule(q[:, 0], q[:, 1], a, b, half, half) for a, b, half in marks], axis=0)
    wear.color[at] = blend(wear.color[at], FACE_PAINT, 0.88 * edge(mark) * front)


def paint_helmet(gear: Atlas) -> None:
    """A camouflage cloth cover over the whole shell."""
    _, p, _, _ = gear.select('shell')
    fill_shell(gear, woodland(p), 0.0, 0.70)
    paint_helmet_lining(gear, WEBBING)
    # A black rubber frame, and a slanted reflection, set the lens off from the pattern around it.
    at, p, _, c = gear.select('mask')
    u, v, total = c.T
    frame = edge(0.0075 - np.minimum(np.minimum(v, v.max() - v), np.minimum(u, total - u)))
    glare = edge(0.012 - np.abs(np.abs(p[:, 0]) - 0.045 - 0.5 * (p[:, 2] - p[:, 2].mean())))
    gear.fill(at, blend(blend(np.broadcast_to(AMBER, p.shape), FLASH, 0.8 * glare), BUCKLE, frame), 0.0, 0.08)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_trousers(wear)
    paint_tank(wear)
    plain(wear, 'belt', WEBBING, 0.55)
    plain(wear, 'strap', WEBBING, 0.60)
    plain(wear, 'frill', LEAF, 0.68)
    plain(gear, 'clasp', BUCKLE, 0.30, 0.55)
    plain(gear, 'metal', STEEL, 0.22, 0.85)
    paint_helmet(gear)
    paint_gloves(wear, BLACK, rgb(0x3A3730))
    paint_scrunchie(wear, WEBBING, OLIVE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA45C42), lids=rgb(0x7A5A46), ink=rgb(0x201C1A), polish=rgb(0x6A6058)))
    paint_face(wear)
    paint_skate(gear, SkatePaint(leather=BLACK, crease=rgb(0x2E2B30), counter=rgb(0x141216), stay=OLIVE, thread=SAND, badge=OLIVE, badge_rim=rgb(0x141216),
                                 scuff=rgb(0x3A3730), tongue=BLACK, label=SAND, sole=rgb(0x141216), welt=rgb(0x2A2824), heel=rgb(0x141216), lace=SAND,
                                 lace_shade=rgb(0x8C8268), metal=STEEL, wheel=OLIVE, tread=rgb(0x141216), ring=SAND, hub=STEEL, stopper=rgb(0x141216), gloss=0.08))
