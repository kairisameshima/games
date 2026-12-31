import numpy as np

from atlas import SKIN, Atlas, blend, fractal, heart, rgb, star, step
from designs import Figure, edge, flat, line
from outfits.punk.paint import skull
from outfits.shared.uniform_paint import leopard, net, plain
from outfits.shared.velvet_paint import finish, insignia


BLACK, HONEY, SCARLET, BONE = map(rgb, [0x201C24, 0xDF9648, 0xFD3439, 0xFCDFBD])
STEEL = rgb(0xCFCCD9)


def death_head(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    bone, holes = skull(x, y, 1.00)
    return edge(bone, 0.023) * edge(-holes, 0.023)


def tour_print(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    x, y, z = p.T
    u, v = x / 0.106, (z - 1.172) / 0.106
    face = step(-0.018, -0.066, y)
    arc = np.arctan2(u, v)
    brim = 0.71 + 0.24 * np.cos(arc * 11 + 0.88 * np.sin(7 * arc))
    flame = edge(brim - np.hypot(u * 0.9, v * 0.87) + 0.26 * v, 0.019)
    mask = death_head(1.2 * u + 0.15 * v, 1.2 * v - 0.15 * u)
    wing = edge(0.105 - np.abs(v + 0.16 - 0.52 * np.abs(u)), 0.01) * edge(1 - np.abs(u))
    flash = line(np.hypot(u, v) - 0.94, 0.023, 0.009)
    print_color = blend(SCARLET, HONEY, step(0.86, -0.20, v))
    print_color = blend(print_color, BLACK, step(0.13, 0.17, mask) + 0.67 * line(np.hypot(u, v), 0.55))
    print_color = blend(print_color, BONE, mask + wing + flash)
    wear_off = step(0.32, 0.48, fractal(p, 206, 3))
    paint = np.maximum.reduce([flame, wing, flash, mask]) * face * wear_off
    shirt = blend(flat(BLACK, p, 0.25, 90), print_color, paint)
    arm = Figure(p, n)
    stripe = arm.sleeve * line(arm.arm - 0.066, 0.007)
    wear.fill(at, blend(shirt, SCARLET, stripe), 0.00026 * paint, 0.74, extra=0.84)


def tattoos(wear: Atlas) -> None:
    at, p, n, _ = wear.select('skin')
    a = Figure(p, n)
    arm = a.sleeve & (a.arm > 0.115) & (a.arm < 0.332)
    u, v = a.seam[arm], a.arm[arm]
    outline = heart(u / 0.043, (0.165 - v) / 0.043)
    stars = np.maximum(edge(star(u + 0.010, 0.236 - v, 0.014)), edge(star(u - 0.006, 0.270 - v, 0.009)))
    slash = line(u + 0.3 * (v - 0.165), 0.0018) * edge(outline)
    colors = wear.color[at]
    emblem = blend(SCARLET, BLACK, line(outline, 0.086, 0.021) + slash + stars)
    colors[arm] = blend(colors[arm], emblem, np.maximum(stars, edge(outline, 0.034)) * 0.86)
    wear.color[at] = colors


def torn_net(wear: Atlas) -> None:
    at, p, n, _ = wear.select('tights')
    a = Figure(p, n)
    around = a.outseam
    thread = net(p, SKIN * 0.87, BLACK, around, a.z, 0.018)
    torn = np.zeros(len(p))
    for middle, height, length, rise in ((0.066, 0.522, 0.053, 0.30), (0.064, 0.482, 0.041, 0.24), (-0.013, 0.658, 0.062, -0.40)):
        hole = np.hypot((around - middle) / length, (a.z - height - rise * (around - middle)) / 0.021)
        torn = np.maximum(torn, step(1.15, 0.84, hole + 0.07 * np.sin(650 * around)))
    rim = 4 * torn * (1 - torn)
    wear.fill(at, blend(blend(thread, SKIN, torn), BLACK, rim), 0.0005 * rim, 0.78, extra=0.64)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, BLACK, BLACK, SCARLET, SCARLET, STEEL)
    insignia(gear, BLACK, SCARLET, BONE, STEEL, death_head)
    tour_print(wear)
    tattoos(wear)
    torn_net(wear)
    plain(wear, 'rib', BLACK, 0.62)
    plain(wear, 'lining', BLACK, 0.38)
    at, p, _, _ = wear.select('skirt')
    wear.fill(at, leopard(p), 0.00019 * fractal(p, 220, 2), 0.57, extra=0.82)
    at, p, _, _ = wear.select('belt')
    angle = np.arctan2(p[:, 0], -p[:, 1] - 0.012)
    stud = edge(0.006 - np.abs(np.sin(angle * 13)) * 0.010 - np.abs(p[:, 2] - 1.004))
    wear.fill(at, blend(flat(BLACK, p), STEEL, stud), 0.0014 * stud, 0.32, 0.85 * stud)
    plain(gear, 'chain', STEEL, 0.28, 0.79, 0.0)
    plain(gear, 'stud', STEEL, 0.22, 0.92, 0.0)
