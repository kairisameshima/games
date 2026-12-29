import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import flat
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

CREAM, MILK_TEA, CARAMEL, CARAMEL_DEEP = rgb(0xF6E8D2), rgb(0xDFC08A), rgb(0xC98A4A), rgb(0x8A5A28)
PEARL, PEARL_DEEP = rgb(0x241408), rgb(0x120A04)
WHITE, PINK = rgb(0xFBF6EE), rgb(0xFF4C78)
# Cream at the chest, milk tea at the waist, caramel at the hem: the same three stops run through the whole
# dress, bodice and skirt alike, so the colour never breaks at the seam between them.
HEM_Z, WAIST_Z, CHEST_Z = 0.76, 0.99, 1.20


def dress_gradient(p: np.ndarray) -> np.ndarray:
    z = p[:, 2]
    lower = step(HEM_Z, WAIST_Z, z)
    upper = step(WAIST_Z, CHEST_Z, z)
    color = blend(CARAMEL, MILK_TEA, lower)
    return blend(color, CREAM, upper)


def swirls(p: np.ndarray, near_hem: np.ndarray) -> np.ndarray:
    """Tiger-stripe swirls of brown sugar, strongest near the hem."""
    turn = np.arctan2(p[:, 0], -p[:, 1])
    swirl = np.sin(turn * 9 + p[:, 2] * 40 + 2.2 * np.sin(turn * 2.3)) * 0.5 + 0.5
    return step(0.42, 0.58, swirl) * near_hem


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    wear.fill(at, dress_gradient(p), 0.0003 * fractal(p, 90, 2), 0.42, extra=0.5)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    near_hem = step(0.10, 0.02, rise)
    color = blend(dress_gradient(p), CARAMEL_DEEP, 0.6 * swirls(p, near_hem))
    wear.fill(at, color, 0.0003 * fractal(p, 90, 2), 0.42, extra=0.5)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.3], 50, 3)
    wear.fill(at, blend(flat(WHITE, p, 0.03, 50), CREAM, 0.5 * fold), 0.0004 * fold, 0.40, extra=0.6)
    at, p, _, _ = wear.select('frill')
    wear.fill(at, flat(WHITE, p, 0.03, 60), 0.0, 0.14, metal=0.05, extra=0.80)
    plain(wear, 'collar', WHITE, 0.40)
    plain(wear, 'belt', CARAMEL_DEEP, 0.50)
    plain(wear, 'trousers', CREAM, 0.60)
    # extra feeds the night wheel-light mask on gear parts: must stay 0 on anything that is not a wheel.
    at, p, n, _ = gear.select('duck')
    shade = step(0.1, -0.3, n[:, 2])
    gear.fill(at, blend(flat(PEARL, p, 0.04, 60), PEARL_DEEP, shade), 0.0, 0.26, metal=0.25)
    at, p, _, c = gear.select('crest')
    along = c[:, 1] / c[:, 1].max()
    stripe = np.floor(along * 9) % 2
    gear.fill(at, np.where(stripe[:, None] > 0.5, PINK, WHITE), 0.0, 0.20)
    plain(gear, 'clasp', CARAMEL_DEEP, 0.18, metal=1.0, extra=0.0)
    plain_helmet(gear, CREAM, CARAMEL, CARAMEL_DEEP)
    paint_gloves(wear, CARAMEL, CREAM)
    paint_scrunchie(wear, CARAMEL_DEEP, CREAM)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD88068), lids=rgb(0xE8C090), ink=rgb(0x2A1A10), polish=CARAMEL))
    paint_skate(gear, SkatePaint(leather=CREAM, crease=rgb(0xE4D2B4), counter=CARAMEL, stay=CARAMEL, thread=CARAMEL_DEEP, badge=CARAMEL, badge_rim=CREAM,
                                 scuff=rgb(0xE4D2B4), tongue=CREAM, label=CARAMEL_DEEP, sole=CARAMEL_DEEP, welt=CREAM, heel=CARAMEL_DEEP, lace=CARAMEL,
                                 lace_shade=CARAMEL_DEEP, metal=rgb(0xD8C0A0), wheel=CARAMEL, tread=CARAMEL_DEEP, ring=CREAM, hub=CREAM, stopper=CARAMEL_DEEP, gloss=0.16))
