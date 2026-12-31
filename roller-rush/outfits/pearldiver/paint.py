import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import Complexion, MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

# Opaline ivory satin, sea-teal piping, pearl beads, pale gold hardware.
OPALINE = rgb(0xF2E9DC)
SATIN_SHADE = rgb(0xDCCDB4)
SEA_TEAL = rgb(0x1E9E92)
TEAL_SHADE = rgb(0x0E6B63)
PALE_GOLD = rgb(0xE3C48B)
PEARL = rgb(0xF7EFE3)
PEARL_SHADE = rgb(0xD8C9AE)
STOCKING = rgb(0xEFE3D2)
ROSE = rgb(0xC9566F)


def paint_satin(wear: Atlas) -> None:
    """Ivory shell flutes and a scalloped contrast band following each pearl strand."""
    at, p, _, _ = wear.select('suit')
    x, _, z = p.T
    ax = np.abs(x)
    top = z > 1.08
    level = np.where(top, 1.160 + 0.022 * (ax / 0.094) ** 2, 0.955 + 0.026 * (ax / 0.105) ** 2)
    across = np.where(top, ax - 0.061, x)
    rise = np.where(top, z - 1.145, z - 0.829)
    rays = np.abs(np.sin(6 * np.arctan2(across, rise)))
    piping = np.where(top, z - level, level - z)
    trim = piping - 0.010 - 0.004 * np.cos(192 * x)
    edge = line(trim, 0.0019)
    band = np.maximum(step(0.002, -0.002, trim), step(0.100, 0.140, ax))
    sheen = fractal(p, 70, 3)
    satin = blend(OPALINE, SEA_TEAL, 0.19 * (1 - rays) ** 3)
    color = blend(satin, blend(TEAL_SHADE, SEA_TEAL, 0.25 + 0.70 * rays), band)
    color = blend(color, PALE_GOLD, edge)
    wear.fill(at, color, 0.0004 * sheen + 0.0008 * edge + 0.00035 * rays, 0.23 + 0.06 * sheen, metal=0.08 + 0.45 * edge, extra=0.35)


def paint_piping(wear: Atlas) -> None:
    at, p, _, c = wear.select('collar')
    u, _, _ = c.T
    weave = 0.5 + 0.5 * np.sin(u * np.pi / 0.0032)
    color = blend(np.broadcast_to(SEA_TEAL, p.shape), TEAL_SHADE, 0.3 * (1 - weave))
    wear.fill(at, color, 0.0006 * weave, 0.30, metal=0.05, extra=0.4)


def paint_straps(wear: Atlas) -> None:
    at, p, _, _ = wear.select('belt')
    weave = fractal(p, 150, 2)
    color = np.broadcast_to(SEA_TEAL, p.shape) * (0.88 + 0.2 * weave)[:, None]
    wear.fill(at, color, 0.0004 * weave, 0.34, extra=0.4)


def paint_pearls(gear: Atlas) -> None:
    at, p, n, _ = gear.select('clasp')
    speck = fractal(p, 900, 2)
    sheen = np.clip(n[:, 2] * 0.5 + 0.5, 0, 1)
    color = blend(np.broadcast_to(PEARL_SHADE, p.shape), PEARL, sheen) * (0.96 + 0.06 * speck)[:, None]
    gear.fill(at, color, 0.00012 * speck, 0.12, metal=0.10)


def paint_fan(gear: Atlas) -> None:
    at, _, _, c = gear.select('fan')
    u, _, total = c.T
    tip = u / total
    color = blend(TEAL_SHADE, SEA_TEAL, step(0.0, 0.55, tip))
    color = blend(color, OPALINE, step(0.48, 0.91, tip))
    rim = line(tip - 0.82, 0.035, 0.012)
    gear.fill(at, blend(color, PALE_GOLD, rim), 0.0008 * rim, 0.22, metal=0.28 + 0.48 * rim)
    plain(gear, 'brass', PALE_GOLD, 0.18, metal=0.85)


def paint_gem(gear: Atlas) -> None:
    at, p, _, _ = gear.select('mask')
    gear.fill(at, flat(PEARL, p, 0.04, 90), 0.0, 0.08, metal=0.15, light=0.18)


def paint_stockings(wear: Atlas) -> None:
    """Sheer-look satin hosiery with a thin seam up the back of the leg."""
    at, p, _, _ = wear.select('tights')
    x, y, z = p.T
    seam = line(x - 0.078, 0.0012) * step(-0.010, 0.010, y)
    color = flat(STOCKING, p, 0.04, 70)
    color = blend(color, TEAL_SHADE, seam)
    wear.fill(at, color, 0.0006 * seam, 0.28, extra=0.45)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_satin(wear)
    paint_piping(wear)
    paint_straps(wear)
    paint_stockings(wear)
    paint_pearls(gear)
    paint_fan(gear)
    paint_gem(gear)
    paint_gloves(wear, OPALINE, rgb(0xE2B8A0))
    paint_scrunchie(wear, TEAL_SHADE, SEA_TEAL)
    paint_skin(wear, look=MakeUp(lips=ROSE, lids=rgb(0xB8D8D2), ink=rgb(0x241E1C), polish=ROSE), tone=Complexion())
    plain_helmet(gear, OPALINE, SEA_TEAL, TEAL_SHADE)
    paint_skate(gear, SkatePaint(leather=OPALINE, crease=SATIN_SHADE, counter=OPALINE, stay=SEA_TEAL, thread=PALE_GOLD,
                                 badge=SEA_TEAL, badge_rim=PALE_GOLD, scuff=SATIN_SHADE, tongue=OPALINE, label=SEA_TEAL,
                                 sole=TEAL_SHADE, welt=PALE_GOLD, heel=TEAL_SHADE, lace=PEARL, lace_shade=SATIN_SHADE,
                                 metal=PALE_GOLD, wheel=PEARL, tread=SEA_TEAL, ring=PALE_GOLD, hub=PALE_GOLD,
                                 stopper=SEA_TEAL, gloss=0.22))
