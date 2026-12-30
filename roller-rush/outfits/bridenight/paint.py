import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, flat, line
from outfits.bride.paint import lace
from outfits.shared.uniform_paint import petals, plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

JET, ONYX, CHARCOAL = rgb(0x111016), rgb(0x1C1A22), rgb(0x2E2A34)
VEIL, PEARL, SILVER = rgb(0x242028), rgb(0xF3ECE4), rgb(0xD8D8E2)
CRIMSON, BLUSH_DEEP = rgb(0xAC173D), rgb(0x4A1122)
DAMASK, THREAD = rgb(0x57334F), rgb(0xBE98AE)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Black lace over a satin-black corset.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.12
    flowers = lace(around, p[:, 2], 0.026)
    seam = line(f.ax - 0.040 - 0.20 * np.abs(f.z - 1.01), 0.0013)
    yoke = step(1.114, 1.25, f.z) * (0.36 + 0.64 * flowers)
    colour = blend(blend(flat(JET, p, 0.04, 60), DAMASK, flowers), THREAD, yoke * 0.42)
    wear.fill(at, blend(colour, THREAD, seam * 0.45), 0.0007 * flowers + 0.0006 * seam + creases(p, f, 0.0006), 0.33 - 0.1 * flowers, extra=0.6)
    # A short sheer overskirt in the same black lace, with a pale rim at the hem.
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    flowers = lace(u, v, 0.028)
    rim = v.max() - v
    hem = np.maximum(line(rim - 0.003, 0.0024), line(rim - 0.029, 0.0015))
    color = blend(np.broadcast_to(VEIL, p.shape), THREAD, flowers * (0.36 + 0.58 * step(0.050, 0.034, rim)))
    wear.fill(at, blend(color, PEARL, 0.75 * hem), 0.0004 * flowers, 0.42, extra=0.7)
    # The short comb veil: black net with a lace border.
    at, p, _, c = wear.select('cape')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    border = step(0.040, 0.034, rim)
    flowers = lace(u, v, 0.030) * border
    weave = np.abs(np.sin(u * 1400)) * np.abs(np.sin(v * 1400))
    wear.fill(at, blend(np.broadcast_to(VEIL * 0.9, p.shape) * (0.95 + 0.05 * weave)[:, None], ONYX, np.maximum(flowers, line(rim - 0.038, 0.0016))), 0.0004 * flowers, 0.58, extra=0.9)
    # Dark petals with a rich red rim, on the comb and above the hip.
    petals(wear, BLUSH_DEEP, CRIMSON)
    plain(wear, 'sock', ONYX, 0.30)
    plain(wear, 'collar', CHARCOAL, 0.28)
    plain(wear, 'belt', CHARCOAL, 0.26)
    plain(wear, 'tights', VEIL, 0.46)
    plain(wear, 'trousers', JET, 0.55)
    plain(wear, 'strap', ONYX, 0.80)
    # The pearl hip chain and choker drop.
    plain(gear, 'clasp', PEARL, 0.10, metal=0.4)
    plain_helmet(gear, JET, SILVER, CHARCOAL)
    paint_gloves(wear, ONYX, CHARCOAL)
    paint_scrunchie(wear, CHARCOAL, ONYX)
    paint_skin(wear, look=MakeUp(lips=rgb(0x7A1026), lids=rgb(0x2A1C24), ink=rgb(0x15111A), polish=CRIMSON))
    paint_skate(gear, SkatePaint(leather=JET, crease=ONYX, counter=CHARCOAL, stay=SILVER, thread=SILVER, badge=CRIMSON, badge_rim=SILVER, scuff=ONYX, tongue=CHARCOAL, label=CRIMSON, sole=ONYX,
                                 welt=SILVER, heel=JET, lace=SILVER, lace_shade=CHARCOAL, metal=SILVER, wheel=CHARCOAL, tread=CRIMSON, ring=SILVER, hub=SILVER, stopper=CRIMSON, gloss=0.35))
