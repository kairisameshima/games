import numpy as np

from atlas import Atlas, blend, step
from designs import Figure, creases, edge, line
from outfits.shared.lowbattery_paint import BASE, DEEP, INK, LIME, battery_icon, heather, kit
from outfits.shared.uniform_paint import plain


def paint_crop_top(wear: Atlas) -> None:
    """Heather lilac, cropped and loose, with the same pixel battery gauge between the shoulders."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = heather(BASE, p)
    back = step(0.1, 0.4, n[:, 1]) * ~f.sleeve
    rim, lit = battery_icon(p[:, 0], p[:, 2], 0.0, 1.188, 0.184)
    x, z = p[:, 0], p[:, 2] - 1.19
    bolt = (np.abs(z) < 0.073) & (np.abs(x - z * 0.60 + 0.020 * np.sign(z)) < 0.017)
    lit = np.maximum(lit, bolt)
    mark = np.maximum(rim, lit) * back
    color = blend(color, INK, rim * back)
    color = blend(color, LIME, lit * back)
    wear.fill(at, color, creases(p, f, 0.0006) + 0.0010 * mark, 0.76 - 0.3 * mark, extra=0.5, light=0.35 * lit * back)


def paint_bra(wear: Atlas) -> None:
    at, p, n, _ = wear.select('lining')
    f = Figure(p, n)
    color = heather(DEEP, p, 0.04)
    color = blend(color, LIME, line(f.z - 1.104, 0.0022))
    wear.fill(at, color, creases(p, f, 0.0004), 0.30, extra=0.4)


def paint_shorts(wear: Atlas) -> None:
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    color = heather(DEEP, p, 0.05)
    color = blend(color, LIME, line(f.outseam - 0.006, 0.0024))
    wear.fill(at, color, creases(p, f, 0.0005), 0.46, extra=0.4)


def paint_short_sock(wear: Atlas) -> None:
    """Rest-space knit: fitted socks have no circular UVs, so the ribs run on raw position."""
    at, p, _, _ = wear.select('sock')
    z = p[:, 2]
    ribs = np.abs(np.sin(np.arctan2(p[:, 1] + 0.010, np.abs(p[:, 0]) - 0.073) * 26))
    color = heather(DEEP, p, 0.05)
    color = blend(color, LIME, edge(0.012 - np.abs(z - 0.432)))
    wear.fill(at, color * (0.90 + 0.10 * ribs)[:, None], 0.0006 * ribs, 0.76, extra=0.6)


def paint_tall_sock(wear: Atlas) -> None:
    """A striped over-the-knee sock, also painted in rest space."""
    at, p, _, _ = wear.select('tights')
    z = p[:, 2]
    ribs = np.abs(np.sin(np.arctan2(p[:, 1] + 0.010, np.abs(p[:, 0]) - 0.088) * 34))
    color = heather(BASE, p, 0.04)
    for low, high, tint in ((0.560, 0.585, LIME), (0.525, 0.548, DEEP), (0.490, 0.513, LIME)):
        color = blend(color, tint, edge(np.minimum(z - low, high - z)))
    wear.fill(at, color * (0.92 + 0.08 * ribs)[:, None], 0.0005 * ribs, 0.80, extra=0.7)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_crop_top(wear)
    paint_bra(wear)
    paint_shorts(wear)
    paint_short_sock(wear)
    paint_tall_sock(wear)
    plain(wear, 'collar', LIME, 0.35, extra=0.4)
    plain(wear, 'belt', LIME, 0.30, extra=0.5)
    kit(wear, gear)
