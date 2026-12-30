import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, flat, line
from outfits.shared.bloom_paint import BLACK, SILVER, eyelets, flowers, hardware, macrame
from outfits.shared.rave_paint import accessories
from outfits.shared.uniform_paint import plain

PINK, ORANGE, LIME = rgb(0xFA287C), rgb(0xFF7929), rgb(0xCAFF25)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Pink vinyl with a faint holographic shimmer and a little wear at the seams.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    shimmer = 0.5 + 0.5 * np.sin(14 * p[:, 0] + 9 * p[:, 2] + 4 * n[:, 1])
    color = blend(flat(PINK, p, 0.07, 70), np.ones(3), 0.10 * shimmer ** 3)
    wear.fill(at, color, creases(p, f, 0.0010), 0.22 + 0.10 * shimmer, metal=0.08, extra=0.5)
    # Orange piping with a dashed silver rivet line along it.
    at, p, _, c = wear.select('collar')
    wear.fill(at, blend(flat(ORANGE, p, 0.06, 70), SILVER, eyelets(c, 0.022, 0.003)), 0.0006, 0.24, metal=0.3)
    # Pink skirt, orange scalloped hem.
    at, p, _, c = wear.select('skirt')
    u, v, _ = c.T
    rim = v.max() - v
    wear.fill(at, blend(flat(PINK, p, 0.07, 70), ORANGE, line(rim - 0.009, 0.0028)), 0.0, 0.26, extra=0.5)
    plain(wear, 'frill', PINK, 0.26, extra=0.5)
    plain(wear, 'lining', ORANGE, 0.28)
    # Black belt leather, with silver rivets along its length.
    at, p, _, c = wear.select('belt')
    grommets = eyelets(c, 0.042, 0.008)
    wear.fill(at, blend(flat(BLACK, p, 0.10, 60), SILVER, grommets), 0.0018 * grommets, 0.32, metal=0.76 * grommets)
    plain(wear, 'coat', LIME, 0.55)
    plain(wear, 'trousers', BLACK, 0.55)
    macrame(wear, LIME)
    flowers(wear, ORANGE, PINK)
    hardware(gear, SILVER)
    accessories(wear, gear, bloom=True)
