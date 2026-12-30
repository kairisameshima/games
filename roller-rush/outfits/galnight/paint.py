import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import flat, line, sequins
from outfits.shared.uniform_paint import fur, leopard, plain, plain_helmet
from recipes import MakeUp, SkatePaint, denim, paint_gloves, paint_scrunchie, paint_skate, paint_skin

HOT_PINK, DEEP_PINK = rgb(0xFF2E87), rgb(0x9A0C48)
BLACK, SILVER, GOLD = rgb(0x18141A), rgb(0xE8E8F0), rgb(0xE8C25A)


def paint_shorts(wear: Atlas) -> None:
    """Dark denim microshorts with hot pink stitching down the sides and the fly."""
    at, p, n, _ = wear.select('trousers')
    color, height = denim(p, np.clip(0.50 + 0.5 * (fractal(p, 20, 3) - 0.5), 0, 1))
    front = n[:, 1] < 0
    stitch = np.maximum(line(p[:, 0] - 0.012, 0.0008) * front, line(p[:, 1] + 0.010, 0.0010) * (np.abs(p[:, 0]) > 0.09))
    wear.fill(at, blend(color, HOT_PINK, stitch), height + 0.0004 * stitch, 0.82, extra=0.8)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Honey leopard with a rhinestone sparkle worked through it.
    at, p, _, _ = wear.select('suit')
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.12
    disc, sparkle = sequins(around, p[:, 2], 0.0085)
    tone = np.clip(sparkle, 0, 1)
    color = blend(leopard(p), np.ones(3), 0.10 * tone)
    wear.fill(at, color, 0.0005 * disc + 0.0002 * fractal(p, 300, 2), 0.32 - 0.10 * tone, metal=0.14 * tone, extra=0.4)

    paint_shorts(wear)

    # Black fur at the bust, hot pink fur at the leg warmers, on the same bucket.
    at, p, _, _ = wear.select('fur')
    high = p[:, 2] > 0.9
    base = np.where(high[:, None], np.broadcast_to(BLACK, p.shape), np.broadcast_to(HOT_PINK, p.shape))
    fur(wear, base, at, p)

    # The warmer tube and the choker share this bucket, split by height.
    at, p, _, _ = wear.select('lining')
    choker = p[:, 2] > 1.2
    knit = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 24))
    color = np.where(choker[:, None], np.broadcast_to(SILVER, p.shape), flat(HOT_PINK, p, 0.06, 80) * (0.84 + 0.16 * knit)[:, None])
    wear.fill(at, color, 0.0010 * knit * ~choker, np.where(choker, 0.20, 0.52), extra=0.4)

    plain(wear, 'collar', BLACK, 0.40)
    plain(wear, 'belt', DEEP_PINK, 0.44)
    plain(wear, 'strap', BLACK, 0.80)
    for coat in ('clasp', 'chain'):
        plain(gear, coat, GOLD, 0.18, 1.0)

    # Rhinestone heart and silver crystal centre, gold setting.
    at, p, _, c = gear.select('stud')
    centre = (c[:, 2] > 0) & (c[:, 1] > 0.006)
    color = np.where(centre[:, None], np.broadcast_to(SILVER, p.shape), np.broadcast_to(GOLD, p.shape))
    gear.fill(at, color, 0.0002 * fractal(p, 260, 2), 0.18, metal=np.where(centre, 0.10, 0.85))

    plain_helmet(gear, BLACK, HOT_PINK, rgb(0x2A1A22))
    paint_gloves(wear, BLACK, HOT_PINK)
    paint_scrunchie(wear, DEEP_PINK, HOT_PINK)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE0366E), lids=rgb(0xB85C86), ink=BLACK, polish=HOT_PINK))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=rgb(0x2A2026), counter=HOT_PINK, stay=HOT_PINK, thread=GOLD, badge=GOLD, badge_rim=DEEP_PINK, scuff=rgb(0x332830),
                                 tongue=BLACK, label=HOT_PINK, sole=BLACK, welt=GOLD, heel=HOT_PINK, lace=HOT_PINK, lace_shade=DEEP_PINK, metal=GOLD, wheel=HOT_PINK,
                                 tread=DEEP_PINK, ring=SILVER, hub=GOLD, stopper=GOLD, gloss=0.12))
