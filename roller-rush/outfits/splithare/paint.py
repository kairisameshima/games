import numpy as np

from atlas import SKIN, Atlas, blend, heart, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia, zip_teeth


INK, VIOLET, PINK, SILVER, SHADOW = map(rgb, [0x211832, 0x963BBA, 0xF0A8FF, 0xC6D1EE, 0x140F20])


def blocked(wear: Atlas, coat: str) -> None:
    at, p, _, _ = wear.select(coat)
    x, y, z = p.T
    ridges = np.sin(126 * np.arctan2(x, -y - 0.026) + z * 7)
    base = blend(VIOLET, INK, step(-0.0007, 0.0007, x))
    seam = line(np.abs(x) - 0.0038, 0.0009)
    color = blend(base * (0.99 + 0.053 * ridges)[:, None], PINK, 0.38 * seam)
    wear.fill(at, color, 0.00019 * ridges - 0.00048 * seam, 0.56, extra=0.74)


def ear_lining(wear: Atlas) -> None:
    at, p, _, c = wear.select('cape')
    x, _, z = p.T
    u = c[:, 0] / c[:, 2]
    side = np.abs(np.sin(2 * np.pi * u))
    piping = step(0.43, 0.17, side) + step(1.274, 1.257, z)
    lining = blend(SHADOW, VIOLET, step(0.54, 0.72, u) * 0.44)
    panel = blend(lining, VIOLET, piping)
    x_tip = np.abs(x) - (0.239 - (z - 1.315) * 0.26)
    love = heart(x_tip / 0.055, (z - 1.322) / 0.055)
    fill = edge(love, 0.023)
    thread = line(love + 0.078, 0.026, 0.012)
    color = blend(blend(panel, SILVER, thread), PINK, fill + 0.6 * line(side - 0.3, 0.055, 0.028))
    wear.fill(at, color, 0.0007 * (fill + piping) + 0.00052 * thread, 0.52, extra=0.65)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, VIOLET, SHADOW, INK, PINK, SILVER)
    insignia(gear, INK, VIOLET, PINK, SILVER, lambda x, y: edge(heart(x, y), 0.02))
    plain(gear, 'horn', SHADOW, 0.24, 0.32)
    for coat in ('suit', 'lining', 'frill', 'collar'):
        blocked(wear, coat)
    ear_lining(wear)
    plain(wear, 'tights', SHADOW * 0.90 + 0.10 * SKIN, 0.60, extra=0.75)
    plain(wear, 'rib', SHADOW, 0.52, extra=0.46)
    plain(wear, 'rope', VIOLET, 0.50, extra=0.68)
    zip_teeth(wear, SHADOW, SILVER)
