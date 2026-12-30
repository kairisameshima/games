import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import Figure, creases, flat, line
from outfits.shared.bloom_paint import BLACK, SILVER, flowers, hardware, macrame
from outfits.shared.rave_paint import accessories
from outfits.shared.uniform_paint import plain

PINK, ORANGE, LIME = rgb(0xFA287C), rgb(0xFF7929), rgb(0xCAFF25)


def paint(wear: Atlas, gear: Atlas) -> None:
    # The same pink shimmer as the daytime look, just on much less fabric.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    shimmer = 0.5 + 0.5 * np.sin(14 * p[:, 0] + 9 * p[:, 2] + 4 * n[:, 1])
    color = blend(flat(PINK, p, 0.07, 70), np.ones(3), 0.10 * shimmer ** 3)
    wear.fill(at, color, creases(p, f, 0.0010), 0.20 + 0.10 * shimmer, metal=0.08, extra=0.5)
    plain(wear, 'collar', ORANGE, 0.26)
    # Pink cross-cords above the waist, black straps on the thigh below it.
    at, p, _, _ = wear.select('belt')
    high = p[:, 2] > 0.95
    color = np.where(high[:, None], np.broadcast_to(PINK, p.shape), np.broadcast_to(BLACK, p.shape))
    color = color * (0.92 + 0.12 * fractal(p, 240, 2))[:, None]
    wear.fill(at, color, 0.0004, np.where(high, 0.22, 0.34), metal=0.05)
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    rim = v.max() - v
    wear.fill(at, blend(flat(PINK, p, 0.07, 70), ORANGE, line(rim - 0.009, 0.0028)), 0.0, 0.26, extra=0.5)
    plain(wear, 'frill', PINK, 0.26, extra=0.5)
    plain(wear, 'lining', ORANGE, 0.28)
    plain(wear, 'coat', LIME, 0.55)
    plain(wear, 'trousers', BLACK, 0.55)
    macrame(wear, LIME)
    flowers(wear, ORANGE)
    hardware(gear, SILVER)
    accessories(wear, gear, bloom=True)
