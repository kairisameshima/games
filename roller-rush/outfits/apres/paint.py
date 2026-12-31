import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, line
from outfits.shared.apres_paint import BASE, MINT, PURPLE, ROSE, channel_quilt, chevron, frosted, paint_fur, single_snowflake, ski_kit

ICE = rgb(0x88BAEA)


def paint_jacket(wear: Atlas) -> None:
    """Channel-quilted puffer, a chevron down the chest and back, and one big snowflake between the shoulders."""
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    bulge, seam = channel_quilt(f)
    color = frosted(BASE, p)
    color = blend(color, ICE, 0.28 * seam)
    color = np.where(f.sleeve[:, None], color, chevron(color, f, apex=1.16))
    back = step(0.1, 0.4, n[:, 1]) * ~f.sleeve
    snow = single_snowflake(p[:, 0], p[:, 2], 0.0, 1.260, 0.081) * back
    color = blend(color, ROSE, snow)
    wear.fill(at, color, 0.0016 * bulge - 0.0009 * seam + 0.0012 * snow, 0.30 + 0.10 * seam, extra=0.55, light=0.12 * seam + 0.10 * snow)


def paint_pants(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    stripe = np.minimum(np.abs(f.outseam - 0.014), np.abs(f.outseam + 0.014))
    color = blend(frosted(ICE, p, 0.04), PURPLE, line(f.outseam - 0.014, 0.0030))
    color = blend(color, MINT, line(f.outseam + 0.014, 0.0030))
    wear.fill(at, color, creases(p, f, 0.0005) - 0.0007 * step(0.004, 0.0, stripe), 0.42, extra=0.4)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_jacket(wear)
    paint_pants(wear)
    paint_fur(wear)
    ski_kit(wear, gear)
