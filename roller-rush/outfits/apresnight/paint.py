import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, line
from outfits.shared.apres_paint import BASE, PURPLE, ROSE, SILVER, channel_quilt, diamond_quilt, frosted, paint_fur, single_snowflake, ski_kit
from outfits.shared.uniform_paint import plain

CHROME = rgb(0x84BDF7)


def paint_halter(wear: Atlas) -> None:
    """Pearly chrome cups, the way a ski-slope halter picks up the light."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    sheen = np.clip(0.5 + 0.5 * np.sin(f.ax * 30 - (p[:, 2] - 1.14) * 24), 0, 1)
    color = blend(frosted(CHROME, p, 0.03), PURPLE, 0.22 * (1 - sheen))
    wear.fill(at, color, creases(p, f, 0.0004), 0.16, metal=0.55, extra=0.3, light=0.10 * sheen)


def paint_jacket(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    bulge, seam = channel_quilt(f)
    color = frosted(BASE, p)
    color = blend(color, SILVER, 0.26 * seam)
    wear.fill(at, color, 0.0016 * bulge - 0.0009 * seam, 0.30 + 0.10 * seam, extra=0.55, light=0.10 * seam)


def paint_skirt(wear: Atlas) -> None:
    """Diamond-quilted and pearly, with one embroidered snowflake toward her left hip, on the back."""
    at, p, n, c = wear.select('skirt')
    u, v, _ = c.T
    bulge, seam = diamond_quilt(u, v, pitch=0.135)
    stitch = step(0.048, 0.010, seam)
    color = blend(frosted(CHROME, p, 0.03), PURPLE, 0.30 * bulge)
    color = blend(color, SILVER, stitch)
    color = blend(color, ROSE, line(p[:, 2] - 0.738, 0.005))
    back = step(0.1, 0.4, n[:, 1])
    snow = single_snowflake(p[:, 0], p[:, 2], 0.072, 0.833, 0.063) * back
    color = blend(color, np.ones(3), snow)
    wear.fill(at, color, 0.0012 * bulge - 0.0010 * stitch + 0.0012 * snow, 0.26 + 0.12 * snow, extra=0.6, light=0.10 * snow)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_halter(wear)
    paint_jacket(wear)
    paint_skirt(wear)
    paint_fur(wear)
    plain(wear, 'trousers', rgb(0x1E2240), 0.55)
    plain(wear, 'collar', SILVER, 0.22, extra=0.4)
    ski_kit(wear, gear)
