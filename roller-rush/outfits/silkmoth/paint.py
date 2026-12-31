import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import flat, line
from outfits.shared.mainstage_paint import moth
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

NIGHT, INDIGO, VIOLET = rgb(0x1B1832), rgb(0x33286E), rgb(0x6A4FA6)
PERIWINKLE, ICE, MINT = rgb(0x93A2E0), rgb(0xC9ECF4), rgb(0xD6FBEA)
SILVER, PALE = rgb(0xE2E4F0), rgb(0xDCE6FF)
LIP, LID, KOHL = rgb(0xB85C78), rgb(0x7E66B0), rgb(0x362850)
# How many lace scallops the hero hem dips into, as in cut.py.
SCALLOPS = 16


def dusk_satin(p: np.ndarray) -> np.ndarray:
    """Midnight indigo at the bust, warming through violet and periwinkle to a pale, luminous hem."""
    z = p[:, 2]
    color = flat(NIGHT, p, 0.04, 60)
    color = blend(color, INDIGO, step(1.22, 1.05, z))
    color = blend(color, VIOLET, step(1.08, 0.92, z))
    color = blend(color, PERIWINKLE, step(0.96, 0.84, z))
    dust = step(0.90, 0.97, fractal(p * [1, 1, 0.6], 180, 2))
    return blend(color, MINT, 0.16 * dust)


def paint_satin(wear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    # Mirrored embroidery on both faces of the satin, clear of the tie below.
    motif, cover, highlights = moth(p, 0.0, 1.16, 0.092, VIOLET, PERIWINKLE, MINT, NIGHT)
    color = blend(dusk_satin(p), motif, cover)
    wear.fill(at, color, 0.00075 * highlights, 0.29, metal=0.29 * highlights, extra=0.4, light=0.24 * highlights)
    at, p, _, _ = wear.select('skirt')
    wear.fill(at, dusk_satin(p), 0.0005 * fractal(p, 260, 2), 0.24, extra=0.4)


def paint_chiffon(wear: Atlas) -> None:
    """Airy, floating layers: pale periwinkle and ice, with soft folds."""
    at, p, _, c = wear.select('frill')
    u, v, total = c.T
    fold = fractal(p * [1, 1, 0.4], 100, 3)
    color = blend(np.broadcast_to(VIOLET, p.shape), ICE, 0.45 + 0.35 * np.sin(v * 46))
    across = (u / total * SCALLOPS % 1 - 0.5) * total / SCALLOPS
    spot = np.hypot(across, v - 0.136)
    color = blend(color, INDIGO, step(0.020, 0.016, spot))
    rim = line(spot - 0.013, 0.003)
    color = blend(color, MINT, rim)
    wear.fill(at, color * (0.86 + 0.26 * fold)[:, None], 0.0003 * fold + 0.0006 * rim, 0.30, extra=0.60)


def eyelash_lace(wear: Atlas) -> None:
    """Fine net at the inner edge, fringed with tiny looped eyelash fibres along the scalloped hem."""
    at, p, _, c = wear.select('lining')
    u, v, total = c.T
    free = v / np.maximum(v.max(), 1e-6)
    pitch = total / (SCALLOPS * 4)
    lash = step(0.30, 0.56, np.clip(0.5 - np.abs((u / pitch) % 1 - 0.5) * 2.4, 0, 1) ** 0.5) * step(0.45, 0.78, free)
    weave = np.abs(np.sin(u * 1300)) * np.abs(np.sin(v * 1300))
    color = blend(np.broadcast_to(ICE, p.shape) * (0.92 + 0.10 * weave)[:, None], np.broadcast_to(np.ones(3), p.shape), lash)
    wear.fill(at, color, 0.0006 * lash, 0.42, extra=0.75)


def paint_empire_ribbon(wear: Atlas) -> None:
    at, p, _, _ = wear.select('belt')
    z = p[:, 2]
    piping = np.maximum(line(np.abs(z - 1.004) - 0.015, 0.002), line(np.abs(z - 1.082) - 0.010, 0.002))
    color = blend(flat(INDIGO, p, 0.04, 70), PERIWINKLE, step(1.03, 1.06, z))
    wear.fill(at, blend(color, MINT, piping), 0.0004 * piping, 0.24, extra=0.45)


def paint_moth(gear: Atlas) -> None:
    """Dusky violet wings with a ring of pale, luminous eyespots on every wing, and a soft furred thorax."""
    at, _, _, c = gear.select('mask')
    u, v, length = c.T
    spot = np.hypot(u - np.where(length < 0.083, 0.65, 0.32), 0.30 * v)
    rim = line(spot - 0.155, 0.036, 0.018)
    color = blend(VIOLET, ICE, step(0.3, 1.0, u))
    color = blend(color, NIGHT, step(0.18, 0.13, spot))
    color = blend(color, MINT, np.maximum(rim, step(0.075, 0.04, spot)))
    gear.fill(at, color, 0.001 * rim, 0.18, metal=0.3, light=0.4 * rim)
    plain(gear, 'clasp', SILVER, 0.18, metal=0.6)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_satin(wear)
    paint_chiffon(wear)
    eyelash_lace(wear)
    paint_empire_ribbon(wear)
    paint_moth(gear)
    plain_helmet(gear, INDIGO, PERIWINKLE, NIGHT)
    plain(wear, 'collar', MINT, 0.26, extra=0.4)
    plain(wear, 'sock', VIOLET, 0.24, extra=0.35)
    plain(wear, 'tights', PALE, 0.46)
    plain(wear, 'trousers', INDIGO, 0.32, extra=0.4)
    paint_gloves(wear, INDIGO, PERIWINKLE)
    paint_scrunchie(wear, VIOLET, PERIWINKLE)
    paint_skin(wear, look=MakeUp(lips=LIP, lids=LID, ink=KOHL, polish=VIOLET))
    paint_skate(gear, SkatePaint(leather=PERIWINKLE, crease=VIOLET * 0.8, counter=ICE, stay=SILVER, thread=SILVER, badge=MINT, badge_rim=NIGHT,
                                 scuff=INDIGO * 0.7, tongue=ICE, label=VIOLET, sole=NIGHT, welt=SILVER, heel=NIGHT, lace=SILVER, lace_shade=INDIGO,
                                 metal=SILVER, wheel=VIOLET, tread=INDIGO, ring=ICE, hub=SILVER, stopper=VIOLET, gloss=0.22, shine=0.15))
