import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import feathers, plain, plain_helmet
from designs import Figure, creases, flat, sequins
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

PINK, PINK_DEEP = rgb(0xFF8FB4), rgb(0xD8507C)
STOCKING = rgb(0xFFC2DA)
BLUSH = rgb(0xFFF6FA)
SILVER = rgb(0xDCDCE2)


def ribbon_wrap(p: np.ndarray) -> np.ndarray:
    """A lighter pink than the bodice, so the ribbon shows, crossed only from the boot to just below the knee."""
    around, along = np.arctan2(p[:, 0], -p[:, 1]) * 0.05, p[:, 2]
    period = 0.030
    a, b = np.sin((around + along) / period * np.pi), np.sin((around - along) / period * np.pi)
    cross = np.maximum(step(0.30, 0.06, np.abs(a)), step(0.30, 0.06, np.abs(b)))
    zone = step(0.39, 0.33, p[:, 2])
    return blend(flat(STOCKING, p, 0.03, 60), PINK_DEEP, cross * zone)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    wear.fill(at, flat(PINK, p, 0.03, 40), creases(p, f, 0.0006), 0.18, extra=0.75)
    # Inner net tiers: a solid satin pink, darker toward the waist where each tier is gathered.
    at, p, _, c = wear.select('frill')
    wear.fill(at, blend(PINK_DEEP, PINK, step(0.05, 0.38, c[:, 1])), 0.0, 0.42, extra=0.6)
    # The one outer, looser tier: lighter, with a pale edge and a little sparkle, and faintly see-through.
    at, p, _, c = wear.select('cape')
    disc, tone = sequins(np.arctan2(p[:, 0], -p[:, 1]) * 0.10, c[:, 1], 0.0120)
    wear.fill(at, blend(flat(PINK, p, 0.03, 30), BLUSH, 0.5 * step(0.10, 0.34, c[:, 1])) * (0.92 + 0.14 * tone)[:, None],
              0.0010 * disc, 0.46, extra=0.65)
    at, p, _, c = wear.select('skirt')
    wear.fill(at, flat(PINK_DEEP, p, 0.04, 40), 0.0, 0.40, extra=0.5)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.3], 50, 3)
    wear.fill(at, blend(flat(BLUSH, p, 0.03, 50), PINK, 0.4 * fold), 0.0004 * fold, 0.44, extra=0.6)
    at, p, _, _ = wear.select('sock')
    wear.fill(at, ribbon_wrap(p), 0.0003 * fractal(p, 260, 2), 0.20, extra=0.7)
    plain(wear, 'collar', BLUSH, 0.30, 0.3)
    plain(wear, 'belt', PINK_DEEP, 0.45)
    plain(wear, 'trousers', PINK_DEEP, 0.30, extra=0.7)
    feathers(wear, PINK_DEEP, BLUSH, 0.1)
    # extra feeds the night wheel-light mask on gear parts: must stay 0 on anything that is not a wheel.
    plain(gear, 'clasp', SILVER, 0.14, metal=0.9, extra=0.0)
    plain_helmet(gear, PINK, BLUSH, PINK_DEEP)
    paint_gloves(wear, BLUSH, PINK)
    paint_scrunchie(wear, PINK_DEEP, PINK)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD8708C), lids=rgb(0xE8A8C0), ink=rgb(0x2A1A20), polish=PINK))
    paint_skate(gear, SkatePaint(leather=BLUSH, crease=rgb(0xE8D4DC), counter=PINK, stay=PINK, thread=PINK_DEEP, badge=PINK_DEEP, badge_rim=SILVER,
                                 scuff=rgb(0xE8D4DC), tongue=PINK, label=PINK_DEEP, sole=rgb(0xC89AA8), welt=BLUSH, heel=rgb(0xC89AA8), lace=PINK,
                                 lace_shade=PINK_DEEP, metal=SILVER, wheel=PINK, tread=PINK_DEEP, ring=BLUSH, hub=BLUSH, stopper=PINK_DEEP, gloss=0.20))
