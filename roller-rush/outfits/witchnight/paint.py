import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, edge, flat, line, stars_field
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

INK, AMETHYST, LILAC = rgb(0x0E0A16), rgb(0x3E1868), rgb(0x8C5CC8)
GOLD = rgb(0xCBA048)
SKIRT_REF_Z = 0.86


def paint_bodice(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    seam = np.maximum(line(f.ax - 0.044 - 0.12 * np.abs(f.z - 1.02), 0.0018), line(f.x, 0.0013) * f.front)
    wear.fill(at, blend(flat(INK, p, 0.06, 60), AMETHYST, seam), creases(p, f, 0.0009) + 0.0006 * seam, 0.38, extra=0.5)


def paint_skirt(wear: Atlas) -> None:
    # Night sky over the asymmetric hem: gold stars scattered toward its lowest reach.
    at, p, _, _ = wear.select('skirt')
    rise = SKIRT_REF_Z - p[:, 2]
    around = np.arctan2(p[:, 0], p[:, 1] + 0.02) * 0.22
    stars = edge(stars_field(around, rise - 0.02, 0.05, 0.0105)) * step(-0.12, 0.0, rise) * step(0.26, 0.10, rise)
    color = blend(blend(flat(INK, p, 0.06, 60), AMETHYST, step(-0.06, 0.12, rise)), GOLD, stars)
    wear.fill(at, color, 0.0005 * stars, 0.46 - 0.18 * stars, metal=0.6 * stars, extra=0.5)


def paint_sleeve(wear: Atlas) -> None:
    # The sheer bell: a gauzy amethyst weave with a gold band at either edge.
    at, p, _, c = wear.select('cape')
    u, v, _ = c.T
    weave = np.abs(np.sin(u * 900)) * np.abs(np.sin(v * 900))
    edge_band = step(0.014, 0.010, np.minimum(v, v.max() - v))
    color = blend(np.broadcast_to(AMETHYST * 0.9, p.shape) * (0.92 + 0.08 * weave)[:, None], GOLD, edge_band)
    wear.fill(at, color, 0.0003 * weave, 0.42, metal=0.3 * edge_band, extra=0.75)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_bodice(wear)
    paint_skirt(wear)
    paint_sleeve(wear)
    plain(wear, 'tights', INK, 0.42)
    plain(wear, 'collar', GOLD, 0.26, 0.85)
    plain(wear, 'ribbon', AMETHYST, 0.40)
    plain(wear, 'belt', rgb(0x1C1420), 0.46)
    plain(wear, 'trousers', INK, 0.55)
    plain(wear, 'strap', AMETHYST, 0.80)
    plain(wear, 'coat', INK, 0.80, extra=0.9)
    plain(gear, 'clasp', GOLD, 0.18, 1.0)
    plain_helmet(gear, INK, AMETHYST, INK)
    paint_gloves(wear, INK, AMETHYST)
    paint_scrunchie(wear, AMETHYST, LILAC)
    paint_skin(wear, look=MakeUp(lips=rgb(0x5C1E42), lids=rgb(0x3A2458), ink=INK, polish=GOLD))
    paint_skate(gear, SkatePaint(leather=INK, crease=AMETHYST * 0.7, counter=INK, stay=AMETHYST, thread=GOLD, badge=GOLD, badge_rim=INK, scuff=AMETHYST * 0.6, tongue=INK, label=GOLD, sole=INK,
                                 welt=GOLD, heel=INK, lace=GOLD, lace_shade=rgb(0x8C6A1E), metal=GOLD, wheel=LILAC, tread=AMETHYST, ring=GOLD, hub=INK, stopper=LILAC, gloss=0.14))
