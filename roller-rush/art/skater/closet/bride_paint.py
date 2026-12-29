import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import petals, plain, plain_helmet
from designs import Figure, creases, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

SATIN, LACE, SHADOW = rgb(0xF6F0EA), rgb(0xFFFCF8), rgb(0xD8CCC6)
VEIL, PEARL, SILVER = rgb(0xFAF7F6), rgb(0xEFE6DC), rgb(0xD6D8E0)
BLUE, BLUSH, BLUSH_DEEP = rgb(0x7DB4EC), rgb(0xFFB0BE), rgb(0xD8506C)


def lace(u: np.ndarray, v: np.ndarray, pitch: float) -> np.ndarray:
    """Flowers of six petals in rows, joined by a fine net."""
    row = np.floor(v / pitch)
    a, b = ((u / pitch + 0.5 * (row % 2)) % 1 - 0.5) * pitch, (v / pitch - row - 0.5) * pitch
    reach, turn = np.hypot(a, b), np.arctan2(b, a)
    flower = step(0.0008, -0.0008, reach - pitch * (0.26 + 0.12 * np.cos(6 * turn))) * step(0.0004, 0.0012, np.abs(reach - pitch * 0.09))
    mesh = np.minimum(np.abs(((u + v) / (pitch * 0.25)) % 1 - 0.5), np.abs(((u - v) / (pitch * 0.25)) % 1 - 0.5))
    return np.maximum(flower, 0.45 * step(0.12, 0.05, mesh))


def paint(wear: Atlas, gear: Atlas) -> None:
    # Lace over satin.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.12
    flowers = lace(around, p[:, 2], 0.026)
    seam = line(f.ax - 0.040 - 0.20 * np.abs(f.z - 1.01), 0.0013)
    wear.fill(at, blend(blend(flat(SHADOW, p, 0.04, 60), LACE, flowers), SATIN, seam), 0.0007 * flowers + 0.0006 * seam + creases(p, f, 0.0006), 0.50 - 0.1 * flowers, extra=0.5)
    at, p, _, _ = wear.select('skirt')
    wear.fill(at, flat(SATIN, p, 0.04, 40), 0.0, 0.40, extra=0.5)
    at, p, _, c = wear.select('frill')
    fold = fractal(p * [1, 1, 0.3], 50, 3)
    flowers = lace(c[:, 0], c[:, 1], 0.024)
    wear.fill(at, blend(np.broadcast_to(PEARL, p.shape) * (0.90 + 0.12 * fold)[:, None], LACE, flowers), 0.0005 * flowers, 0.62, extra=0.8)
    # The bow and the trims are what stands out from behind.
    plain(wear, 'lining', BLUSH, 0.32)
    # A sheer cloth with a border of lace.
    at, p, _, c = wear.select('cape')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    border = step(0.052, 0.046, rim)
    flowers = lace(u, v, 0.030) * border
    weave = np.abs(np.sin(u * 1400)) * np.abs(np.sin(v * 1400))
    wear.fill(at, blend(np.broadcast_to(VEIL * 0.94, p.shape) * (0.95 + 0.05 * weave)[:, None], LACE, np.maximum(flowers, line(rim - 0.050, 0.0016))), 0.0004 * flowers, 0.70, extra=0.9)
    petals(wear, BLUSH_DEEP, BLUSH)
    plain(wear, 'sock', BLUE, 0.40)
    plain(wear, 'collar', SATIN, 0.34)
    plain(wear, 'belt', BLUSH, 0.30)
    plain(wear, 'tights', LACE, 0.50)
    plain(wear, 'trousers', SATIN, 0.55)
    plain(wear, 'strap', PEARL, 0.80)
    plain(gear, 'clasp', SILVER, 0.14, 1.0)
    plain_helmet(gear, SATIN, SILVER, BLUSH)
    paint_gloves(wear, LACE, PEARL)
    paint_scrunchie(wear, BLUSH, BLUSH_DEEP)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD0586A), lids=rgb(0xD8A0A0), ink=rgb(0x4A2A2A), polish=BLUSH))
    paint_skate(gear, SkatePaint(leather=SATIN, crease=SHADOW, counter=LACE, stay=SILVER, thread=SILVER, badge=BLUE, badge_rim=SILVER, scuff=SHADOW, tongue=LACE, label=BLUE, sole=PEARL,
                                 welt=SILVER, heel=PEARL, lace=BLUE, lace_shade=rgb(0x4A7CB0), metal=SILVER, wheel=BLUSH, tread=BLUSH_DEEP, ring=LACE, hub=SILVER, stopper=BLUSH, gloss=0.18))
