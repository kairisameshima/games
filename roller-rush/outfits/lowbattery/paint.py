import numpy as np

from atlas import Atlas, blend, step
from designs import Figure, creases, line
from outfits.shared.lowbattery_paint import BASE, DEEP, INK, LIME, SILVER, battery_icon, heather, kit
from outfits.shared.uniform_paint import plain


def paint_hoodie(wear: Atlas) -> None:
    """Heather lilac fleece with a pixel battery gauge between the shoulders."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = heather(BASE, p)
    back = step(0.1, 0.4, n[:, 1]) * ~f.sleeve
    rim, lit = battery_icon(p[:, 0], p[:, 2], 0.0, 1.133, 0.193)
    mark = np.maximum(rim, lit) * back
    color = blend(color, INK, rim * back)
    color = blend(color, LIME, lit * back)
    wear.fill(at, color, creases(p, f, 0.0007) + 0.0010 * mark, 0.78 - 0.3 * mark, extra=0.5, light=0.35 * lit * back)


def paint_joggers(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    color = heather(DEEP, p, 0.06)
    color = blend(color, LIME, line(f.outseam - 0.010, 0.0026))
    wear.fill(at, color, creases(p, f, 0.0005), 0.52, extra=0.4)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_hoodie(wear)
    paint_joggers(wear)
    at, p, _, _ = wear.select('rib')
    shade = np.where(((p[:, 2] < 0.9) | (np.abs(p[:, 0]) > 0.23))[:, None], DEEP, BASE * 0.79)
    wear.fill(at, shade, 0.0003 * np.sin(p[:, 0] * 1300), 0.70, extra=0.5)
    plain(gear, 'clasp', SILVER, 0.20, metal=0.4)
    kit(wear, gear)
