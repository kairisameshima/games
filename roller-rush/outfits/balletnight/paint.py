import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, flat, sequins
from outfits.shared.uniform_paint import feathers, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, DEEP = rgb(0x121018), rgb(0x1E1A26)
TEAL, DEEP_TEAL = rgb(0x1FCFC4), rgb(0x0E7A76)
SILVER, STOCKING = rgb(0xD8DEE6), rgb(0xCB9D86)


def shimmer(p: np.ndarray, n: np.ndarray) -> np.ndarray:
    """An oily, iridescent sheen that slides with the angle of view."""
    return 0.5 + 0.5 * np.sin(16 * p[:, 0] + 10 * p[:, 2] + 5 * n[:, 1])


def ribbon_wrap(p: np.ndarray) -> np.ndarray:
    """Teal ribbon crossed from the boot to just below the knee, over smoky nude tights."""
    around, along = np.arctan2(p[:, 0], -p[:, 1]) * 0.05, p[:, 2]
    period = 0.030
    a, b = np.sin((around + along) / period * np.pi), np.sin((around - along) / period * np.pi)
    cross = np.maximum(step(0.30, 0.06, np.abs(a)), step(0.30, 0.06, np.abs(b)))
    zone = step(0.39, 0.33, p[:, 2])
    return blend(flat(STOCKING, p, 0.03, 60), DEEP_TEAL, cross * zone)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    sheen = shimmer(p, n)
    color = blend(flat(BLACK, p, 0.05, 60), TEAL, 0.10 * sheen ** 3)
    wear.fill(at, color, creases(p, f, 0.0007), 0.16 + 0.10 * sheen, metal=0.10, extra=0.65)
    # Inner net tiers: black satin, darker toward the waist where each tier is gathered.
    at, p, _, c = wear.select('frill')
    wear.fill(at, blend(DEEP, BLACK, step(0.05, 0.40, c[:, 1])), 0.0, 0.30, extra=0.55)
    # The one outer, looser tier: a faintly see-through net with a teal edge and crystal sequins.
    at, p, _, c = wear.select('cape')
    disc, tone = sequins(np.arctan2(p[:, 0], -p[:, 1]) * 0.10, c[:, 1], 0.0120)
    color = blend(flat(BLACK, p, 0.04, 30), TEAL, 0.35 * step(0.10, 0.34, c[:, 1])) * (0.90 + 0.18 * tone)[:, None]
    wear.fill(at, blend(color, SILVER, 0.5 * disc), 0.0012 * disc, 0.26, metal=0.30 * disc, extra=0.65)
    at, p, _, c = wear.select('skirt')
    wear.fill(at, flat(BLACK * 0.85, p, 0.05, 40), 0.0, 0.26, extra=0.5)
    at, p, _, _ = wear.select('lining')
    fold = fractal(p * [1, 1, 0.3], 50, 3)
    wear.fill(at, blend(flat(DEEP, p, 0.04, 50), BLACK, 0.4 * fold), 0.0004 * fold, 0.32, extra=0.6)
    at, p, _, _ = wear.select('sock')
    wear.fill(at, ribbon_wrap(p), 0.0003 * fractal(p, 260, 2), 0.18, extra=0.7)
    plain(wear, 'collar', SILVER, 0.18, metal=0.5)
    plain(wear, 'belt', BLACK, 0.34)
    plain(wear, 'trousers', DEEP, 0.28, extra=0.7)
    plain(wear, 'strap', BLACK, 0.55)
    feathers(wear, BLACK, TEAL, 0.14)
    # extra feeds the night wheel-light mask on gear parts: must stay 0 on anything that is not a wheel.
    plain(gear, 'clasp', SILVER, 0.12, metal=0.95, extra=0.0)
    plain_helmet(gear, BLACK, TEAL, DEEP)
    paint_gloves(wear, BLACK, DEEP)
    paint_scrunchie(wear, DEEP_TEAL, TEAL)
    paint_skin(wear, look=MakeUp(lips=rgb(0x7A1830), lids=rgb(0x16222A), ink=BLACK, polish=TEAL))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=DEEP, counter=BLACK, stay=TEAL, thread=SILVER, badge=SILVER, badge_rim=BLACK, scuff=DEEP,
                                 tongue=BLACK, label=SILVER, sole=BLACK, welt=SILVER, heel=BLACK, lace=TEAL, lace_shade=DEEP_TEAL, metal=SILVER,
                                 wheel=BLACK, tread=DEEP, ring=SILVER, hub=SILVER, stopper=TEAL, gloss=0.32))
