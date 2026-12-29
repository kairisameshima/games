import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import SKIN, Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, flat, line, sequins
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

FROST, SKY, DEEP = rgb(0xF2FBFF), rgb(0x9CD8FA), rgb(0x3E86D0)
SILVER, SHADOW = rgb(0xDDE6F0), rgb(0xA8BCD4)


def snowflakes(u: np.ndarray, v: np.ndarray, pitch: float, size: float) -> np.ndarray:
    """Rows of six-armed flakes, every other one shifted by half a step."""
    row = np.floor(v / pitch)
    a, b = ((u / pitch + 0.5 * (row % 2)) % 1 - 0.5) * pitch, (v / pitch - row - 0.5) * pitch
    reach, turn = np.hypot(a, b) / size, np.arctan2(b, a)
    # Folded into one half of one arm.
    fold = np.abs((turn + np.pi / 6) % (np.pi / 3) - np.pi / 6)
    along, side = reach * np.cos(fold), reach * np.sin(fold)
    twigs = np.minimum(np.abs(side - (along - 0.42) * 0.9), np.abs(side - (along - 0.68) * 0.9))
    return np.maximum(step(0.10, 0.05, side), step(0.09, 0.04, twigs) * step(0.40, 0.44, along) * step(0.34, 0.28, side)) * step(1.0, 0.95, along)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Crystals that thin out from the heart line down to the waist.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    disc, tone = sequins(np.arctan2(p[:, 0], -p[:, 1]) * 0.12, f.z, 0.0085)
    deep = step(1.24, 0.99, f.z)
    color = blend(flat(FROST, p, 0.03), DEEP, 0.75 * deep) * (0.80 + 0.30 * tone)[:, None]
    wear.fill(at, color, 0.0011 * disc, 0.16 + 0.14 * tone, metal=0.55, extra=0.2)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    color = blend(flat(DEEP, p, 0.04, 40), SKY, step(0.17, 0.02, rise))
    wear.fill(at, color, 0.0, 0.42, extra=0.5)
    # The icicles are plain, since anything on them flickers when she moves. The cape darkens toward its hem, so that she stands out from behind.
    at, p, _, c = wear.select('frill')
    wear.fill(at, blend(flat(SKY, p, 0.03, 30), FROST, step(0.10, 0.34, c[:, 1])), 0.0, 0.34, extra=0.7)
    at, p, _, c = wear.select('cape')
    down = np.abs(p[:, 2] - p[:, 2].max()) / np.ptp(p[:, 2])
    flakes = snowflakes(c[:, 0], c[:, 1], 0.150, 0.056)
    wear.fill(at, blend(blend(flat(FROST, p, 0.03, 30), DEEP, step(0.05, 0.95, down)), np.ones(3), flakes), 0.0, 0.40, extra=0.7, light=0.35 * flakes)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    flakes = snowflakes(np.where(f.sleeve, f.seam, f.outseam), np.where(f.sleeve, f.arm, f.z), 0.046, 0.016)
    cloth = blend(flat(FROST, p, 0.03, 60), SKY, np.where(f.sleeve, step(0.12, 0.38, f.arm), step(0.62, 0.20, f.z)))
    wear.fill(at, blend(cloth, np.ones(3), flakes), 0.0003 * flakes, 0.44 - 0.2 * flakes, extra=0.5)
    plain(wear, 'collar', SILVER, 0.22, 0.8)
    plain(wear, 'belt', SILVER, 0.22, 0.8)
    plain(wear, 'trousers', DEEP, 0.55)
    plain(wear, 'strap', SHADOW, 0.80)
    plain(gear, 'clasp', FROST, 0.08, 0.4)
    at, p, _, _ = gear.select('stud')
    gear.fill(at, blend(flat(SKY, p, 0.05), FROST, step(1.60, 1.71, p[:, 2])), 0.0, 0.06, 0.25, light=0.25 * step(1.62, 1.72, p[:, 2]))
    plain_helmet(gear, SKY, SILVER, DEEP)
    paint_gloves(wear, FROST, SHADOW)
    paint_scrunchie(wear, SHADOW, FROST)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC0708A), lids=rgb(0x8AB4DC), ink=rgb(0x1C2030), polish=SKY))
    paint_skate(gear, SkatePaint(leather=FROST, crease=SHADOW, counter=SKY, stay=SKY, thread=SHADOW, badge=DEEP, badge_rim=SILVER, scuff=SHADOW, tongue=SKY, label=DEEP, sole=DEEP,
                                 welt=SILVER, heel=DEEP, lace=SKY, lace_shade=DEEP, metal=SILVER, wheel=SKY, tread=DEEP, ring=FROST, hub=SILVER, stopper=DEEP, gloss=0.20))
