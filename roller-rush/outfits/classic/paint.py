import numpy as np

from atlas import AMBER, CREAM, CRIMSON, ELBOW, GOLD, NAVY, PALE_DENIM, RED, SHOULDER, THREAD, WHITE, Atlas, bell, blend, fractal, noise, seam_field, star, step, stitches
from recipes import (
    denim, fill_shell, paint_caps, paint_denim_trim, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_sock, paint_straps,
    paint_zip,
)


def paint_jacket(atlas: Atlas) -> None:
    at, p, n, _ = atlas.select('jacket')
    x, y, z = p.T
    sign = np.where(x >= 0, 1, -1)
    sleeve = (np.abs(x) - 0.128) * 0.93 + (z - 1.2) * 0.36 > 0
    axis = (ELBOW - SHOULDER) / np.linalg.norm(ELBOW - SHOULDER)
    arm = (np.stack([np.abs(x), y, z], 1) - SHOULDER) @ axis
    band = np.where(sleeve, arm - 0.078, 1.222 - z)
    color = blend(np.broadcast_to(GOLD, p.shape), AMBER, 0.55 * step(1.16, 1.0, z) * ~sleeve + 0.5 * step(0.1, 0.32, arm) * sleeve)
    color = color * (0.95 + 0.1 * fractal(p, 14, 3))[:, None]
    color = blend(color, RED, step(0.0308, 0.0298, np.abs(band)) - step(0.0212, 0.0202, np.abs(band)))
    color = blend(color, CREAM, step(0.0212, 0.0202, np.abs(band)))
    # Embroidered star on the back and a small one on the chest.
    height = np.zeros(len(p))
    for where, cx, cz, radius in ((n[:, 1] > 0.1, 0.0, 1.222, 0.082), (n[:, 1] < -0.1, 0.071, 1.222, 0.021)):
        field = np.where(where & ~sleeve, star(x - cx, z - cz, radius), -1)
        rim = radius * 0.13
        color = blend(color, NAVY, step(-rim * 1.05, -rim * 0.95, field))
        color = blend(color, CREAM, step(-0.0006, 0.0006, field))
        color = blend(color, RED, step(rim - 0.0006, rim + 0.0006, field))
        thread = np.sin((x + z) * 4200) * 0.00005
        height += step(-rim * 1.1, -rim * 0.8, field) * (0.0007 + thread)
    distance, along = seam_field('jacket', p)
    height -= 0.0011 * bell(distance, 0.0013)
    height += 0.0011 * (fractal(p, 95, 2, 5) - 0.5) * bell(distance, 0.013)
    for offset in (0.0048, 0.0082):
        thread = stitches(distance - offset, along)
        color = blend(color, GOLD * 0.8, 0.75 * thread)
        height += thread * 0.00025 - 0.00022 * bell(distance - offset, 0.0014)
    # Slanted welt pockets.
    front = (n[:, 1] < 0.1) & ~sleeve
    a, b = np.array([0.058, 1.128]), np.array([0.098, 1.046])
    q = np.stack([np.abs(x), z], 1)
    t = np.clip((q - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)
    gap = np.where(front, np.linalg.norm(q - a - t[:, None] * (b - a), axis=1), 1)
    height += 0.0012 * step(0.0085, 0.0075, gap) - 0.0022 * bell(gap, 0.0012)
    color = blend(color, NAVY, 0.8 * bell(gap, 0.0012))
    color = blend(color, AMBER * 0.86, stitches(gap - 0.0066, t * 0.09))
    # Creases gather where the arm bends and above the waistband.
    bend = bell(arm - 0.2, 0.05) * sleeve + 0.6 * bell(z - 1.03, 0.025) * ~sleeve
    crease = 1 - np.abs(noise(p * [1, 1, 1.9], 38, 9) * 2 - 1)
    height += 0.0011 * bend * crease ** 2 + 0.0004 * (fractal(p, 48, 2, 2) - 0.5)
    atlas.fill(at, color, height, 0.46 + 0.12 * (fractal(p, 30, 3, 4) - 0.5) + 0.12 * bell(distance, 0.004), extra=0.4)


def paint_ribs(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('rib')
    u, v, around = c.T
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0052))))
    color = blend(np.broadcast_to(RED, p.shape), CRIMSON, 0.75 * (1 - knit))
    for low, high, where in ((0.034, 0.041, around > 0.55), (0.047, 0.054, around > 0.55), (0.030, 0.0365, (around > 0.3) & (around < 0.55)), (0.0215, 0.0285, around < 0.3)):
        stripe = step(low - 0.0006, low + 0.0006, v) * step(high + 0.0006, high - 0.0006, v) * where
        color = blend(color, CREAM * (0.8 + 0.2 * knit)[:, None], stripe)
    row = np.abs(np.sin(np.pi * v / 0.0024))
    color *= (0.93 + 0.12 * fractal(p, 260, 2))[:, None]
    atlas.fill(at, color, 0.0013 * knit ** 0.8 + 0.00018 * row, 0.86, extra=0.7)


def paint_denim(atlas: Atlas) -> None:
    at, p, n, _ = atlas.select('denim')
    x, y, z = p.T
    side = np.abs(np.abs(x) - 0.082)
    fade = 0.5 * bell(side, 0.05) * bell(z - 0.79, 0.09) * (n[:, 1] < 0) + 0.55 * bell(side, 0.055) * bell(z - 0.885, 0.06) * (n[:, 1] > 0)
    whisker = np.sin((z + np.abs(x) * 0.55) * 260 + 2.5 * noise(p, 30)) * 0.5 + 0.5
    fade += 0.22 * whisker ** 3 * bell(z - 0.87, 0.045) * bell(np.abs(x) - 0.095, 0.05) * (n[:, 1] < 0.2)
    fade += 0.3 * (fractal(p, 22, 4, 7) - 0.45)
    color, height = denim(p, np.clip(fade, 0, 0.9))
    distance, along = seam_field('shorts', p)
    height += 0.0011 * step(0.0062, 0.0052, distance) - 0.001 * bell(distance, 0.0009)
    rub = step(0.0085, 0.004, distance) * noise(p, 420, 2)
    color = blend(color, PALE_DENIM, 0.5 * rub)
    # Four seams meet at the inseam, where the cut follows the mesh in a zigzag. Leave the thread out there.
    clear = step(0.052, 0.078, np.linalg.norm(p - [0, -0.02, 0.785], axis=1))
    for offset in (0.0022, 0.0049):
        thread = stitches(distance - offset, along, 0.0036, 0.00075) * clear
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    # Centre seam and fly topstitching.
    for offset in (0.0022, 0.0049):
        thread = stitches(np.abs(x) - offset, z, 0.0036, 0.00075) * (z > 0.8) * clear
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    height -= 0.0012 * bell(x, 0.0009) * (z > 0.8)
    height += 0.0012 * fractal(p, 34, 3, 11)
    atlas.fill(at, color, height, 0.82 - 0.06 * fade, extra=0.75)


def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    ax = np.abs(x)
    color = np.broadcast_to(RED, p.shape) * (0.97 + 0.05 * fractal(p, 18, 2))[:, None]
    color = blend(color, CREAM, step(0.0172, 0.0166, ax))
    color = blend(color, CREAM, step(0.0262, 0.0256, ax) * step(0.0216, 0.0222, ax))
    # Roundel on the back, where the chase camera looks, and stars on the sides.
    disc = np.where(y > 0.05, np.hypot(x, (z - 1.572) * 1.06), 1)
    color = blend(color, NAVY, step(0.0288, 0.0282, disc))
    color = blend(color, CREAM, step(0.0258, 0.0252, disc) * step(0.0236, 0.0242, disc))
    color = blend(color, GOLD, step(-0.0004, 0.0004, np.where(y > 0.05, star(x, (z - 1.572) * 1.06, 0.0205), -1)))
    side = np.where(ax > 0.07, star((y + 0.052) * -1.0, z - 1.563, 0.021), -1)
    color = blend(color, NAVY, step(-0.0032, -0.0026, side))
    color = blend(color, CREAM, step(-0.0004, 0.0004, side))
    scratch = step(0.9, 0.97, noise(p * [260, 260, 30], 1.0, 5)) * step(0.55, 0.75, fractal(p, 22, 2, 8))
    color = blend(color, WHITE, 0.25 * scratch)
    fill_shell(gear, color, -0.0001 * scratch, 0.16 + 0.35 * scratch + 0.05 * fractal(p, 40, 2))


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_jacket(wear)
    paint_ribs(wear)
    paint_zip(wear)
    paint_denim(wear)
    paint_denim_trim(wear)
    paint_sock(wear)
    paint_knee_sleeves(wear)
    paint_caps(gear)
    paint_straps(wear)
    paint_gloves(wear)
    paint_scrunchie(wear)
    paint_skin(wear)
    paint_helmet(gear)
    paint_helmet_lining(gear)
    paint_skate(gear)
