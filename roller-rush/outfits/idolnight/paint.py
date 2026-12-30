import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, edge, line, sequins, stars_field
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

# Black, violet and silver mirror gems for the primary set; alt.py swaps the first three to Pink Noise.
JET, VIOLET, DEEP_VIOLET = rgb(0x171320), rgb(0x8C3FE8), rgb(0x3A1854)
MIRROR = rgb(0xE7ECFA)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Dense pave crystals over the cups, darkest at the hem and brightest where they catch the light near the bust.
    at, p, _, _ = wear.select('suit')
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.30
    disc, tone = sequins(around, p[:, 2], 0.0034)
    glow = np.clip(tone, 0, 1)
    color = blend(np.broadcast_to(JET, p.shape), VIOLET, step(1.10, 1.19, p[:, 2])) * (0.70 + 0.55 * glow)[:, None]
    wear.fill(at, color, 0.0005 * disc, 0.18, metal=0.72, extra=0.12)

    # A night-sky drape, with silver stars caught along its free edge.
    at, p, _, c = wear.select('frill')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    stars = edge(stars_field(u, v, 0.052, 0.0100))
    silver = np.maximum(stars, line(rim - 0.006, 0.0030))
    fall = np.clip((0.99 - p[:, 2]) / 0.40, 0, 1)
    fold = fractal(p * [1, 1, 0.2], 50, 3)
    base = blend(np.broadcast_to(DEEP_VIOLET, p.shape), VIOLET, fall) * (0.84 + 0.26 * fold)[:, None]
    wear.fill(at, blend(base, MIRROR, silver), 0.0004 * fold, 0.30, metal=0.7 * silver, extra=0.35, light=0.20 * stars)

    at, p, _, _ = wear.select('trousers')
    shimmer = fractal(p, 220, 2)
    wear.fill(at, np.broadcast_to(JET, p.shape) * (0.90 + 0.18 * shimmer)[:, None], 0.0003 * shimmer, 0.20, metal=0.25, extra=0.15)

    # Long glove on her right hand, a bare shimmer up the left stocking.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    shimmer = fractal(p, 240, 2)
    glove_color = 0.84 * JET + 0.16 * MIRROR
    stocking_color = blend(np.broadcast_to(JET, p.shape), VIOLET, 0.08 + 0.10 * shimmer)
    color = np.where(f.sleeve[:, None], glove_color, stocking_color)
    rough = np.where(f.sleeve, 0.20, 0.26)
    metal = np.where(f.sleeve, 0.55, 0.22)
    wear.fill(at, color, 0.0003 * shimmer, rough, metal=metal, extra=0.30)

    plain(wear, 'collar', MIRROR, 0.16, 0.85)
    plain(wear, 'belt', VIOLET, 0.22, 0.50)
    plain(wear, 'strap', DEEP_VIOLET, 0.80)
    plain(gear, 'headset', JET, 0.22, 0.35)
    plain_helmet(gear, JET, MIRROR, DEEP_VIOLET)

    # Every faceted stone, from the cups to the heart buckle to the mic, reads as one silver mirror set.
    at, p, _, _ = gear.select('clasp')
    sparkle = fractal(p, 260, 3)
    color = np.broadcast_to(MIRROR, p.shape) * (0.78 + 0.42 * sparkle)[:, None]
    gear.fill(at, color, 0.0006 * sparkle, 0.10, metal=0.92, extra=0.18, light=0.10 * step(0.82, 0.95, sparkle))

    paint_gloves(wear, JET, DEEP_VIOLET)
    paint_scrunchie(wear, DEEP_VIOLET, VIOLET)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD1316B), lids=rgb(0x7A3FC8), ink=rgb(0x241830), polish=MIRROR))
    paint_skate(gear, SkatePaint(leather=JET, crease=DEEP_VIOLET, counter=VIOLET, stay=VIOLET, thread=MIRROR, badge=VIOLET, badge_rim=MIRROR, scuff=DEEP_VIOLET,
                                 tongue=JET, label=MIRROR, sole=DEEP_VIOLET, welt=MIRROR, heel=VIOLET, lace=MIRROR, lace_shade=rgb(0x6A4AA0), metal=MIRROR,
                                 wheel=VIOLET, tread=DEEP_VIOLET, ring=MIRROR, hub=VIOLET, stopper=VIOLET, gloss=0.18, shine=0.5))
