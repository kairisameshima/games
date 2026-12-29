import numpy as np

from atlas import CREAM, SKIN, WHITE, Atlas, bell, blend, fractal, noise, rgb, seam_field, star, step, stitches
from designs import Figure, edge, flat, line
from recipes import (
    SkatePaint, fill_shell, paint_caps, paint_denim_trim, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_sock,
    paint_straps, paint_zip,
)

LEATHER, LIME, HOT, TARTAN = rgb(0x1D1B22), rgb(0xB4F01E), rgb(0xFF2F7E), rgb(0xB3182B)


def skull(x: np.ndarray, y: np.ndarray, size: float) -> tuple[np.ndarray, np.ndarray]:
    """Signed fields of a cartoon skull and of the holes in it, positive inside. `y` points up."""
    x, y = np.abs(x) / size, y / size
    dome = 0.62 - np.hypot(x / 1.06, (y - 0.18) / 0.98)
    jaw = np.minimum(0.36 - x, np.minimum(y + 0.78, 0.2 - y))
    bone = np.maximum(dome, jaw)
    socket = 0.185 - np.hypot(x - 0.27, (y - 0.10) * 1.1)
    nose = np.minimum(0.10 - x - (y + 0.20) * 0.62, y + 0.27)
    teeth = np.minimum(np.maximum(0.028 - x, 0.024 - np.abs(x - 0.18)), np.minimum(-0.42 - y, y + 0.80))
    return bone * size, np.maximum(np.maximum(socket, nose), teeth) * size


def paint(wear: Atlas, gear: Atlas) -> None:
    def leather(p: np.ndarray, tint: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        grain = fractal(p, 520, 2, 3)
        rub = step(0.55, 0.8, fractal(p, 26, 4, 5))
        return blend(flat(tint, p, 0.2, 60), rgb(0x6A6470), 0.35 * rub), 0.0004 * grain, 0.40 + 0.2 * rub

    at, p, n, _ = wear.select('jacket')
    x, z = p[:, 0], p[:, 2]
    color, height, rough = leather(p, LEATHER)
    distance, along = seam_field('vest', p)
    height += 0.0014 * step(0.007, 0.006, distance) - 0.0012 * bell(distance, 0.0012) + 0.0010 * (fractal(p, 48, 3, 2) - 0.5)
    for offset in (0.0045, 0.0095):
        color = blend(color, LIME * 0.9, stitches(distance - offset, along, 0.005, 0.0011))
    # Back patch: a skull with a star for an eye, crossed bones behind it, in a ring.
    back = n[:, 1] > 0.05
    cx, cz = np.where(back, x, 9), z - 1.182
    ring = np.hypot(cx, cz)
    color = blend(color, HOT, edge(0.088 - ring))
    color = blend(color, LEATHER, edge(0.079 - ring))
    for turn in (0.62, -0.62):
        u, v = cx * np.cos(turn) + cz * np.sin(turn), -cx * np.sin(turn) + cz * np.cos(turn)
        bone = np.maximum(0.0075 - np.hypot(np.maximum(np.abs(u) - 0.056, 0), v), 0.0095 - np.hypot(np.abs(u) - 0.060, np.abs(v) - 0.0068))
        color = blend(color, CREAM, edge(bone))
    outline, holes = skull(cx, cz - 0.002, 0.072)
    color = blend(color, LEATHER, edge(outline + 0.0045))
    color = blend(color, CREAM, edge(outline))
    color = blend(color, LEATHER, edge(holes) * edge(outline))
    color = blend(color, HOT, edge(star(cx - 0.0195, cz - 0.0095, 0.0125)))
    height += 0.0007 * edge(0.088 - ring)
    # Badges on the chest.
    front = n[:, 1] < -0.05
    bolt_x, bolt_z = np.where(front, x + 0.062, 9), z - 1.20
    slant = bolt_x + 0.55 * bolt_z
    bolt = np.maximum(np.minimum(0.0085 - np.abs(slant - 0.004), np.minimum(bolt_z + 0.002, 0.026 - bolt_z)), np.minimum(0.0085 - np.abs(slant + 0.006), np.minimum(0.004 - bolt_z, bolt_z + 0.026)))
    color = blend(color, LIME, edge(bolt))
    pin = np.hypot(np.where(front, x - 0.066, 9), z - 1.205)
    color = blend(color, HOT, edge(0.0165 - pin))
    color = blend(color, WHITE, edge(star(np.where(front, x - 0.066, 9), z - 1.205, 0.0115)))
    wear.fill(at, color, height, rough, extra=0.05)

    for coat in ('rib', 'collar'):
        at, p, _, c = wear.select(coat)
        color, height, rough = leather(p, LEATHER * 1.1)
        color = blend(color, LIME * 0.9, stitches(np.abs(c[:, 1] - 0.0045), c[:, 0], 0.005, 0.001))
        wear.fill(at, color, height, rough, extra=0.05)
    paint_zip(wear, rgb(0xD5D8DE), LEATHER, LIME)

    # Tartan, woven: every stripe is mixed half and half with whatever crosses it.
    at, p, n, _ = wear.select('denim')
    f = Figure(p, n)
    u = np.where(f.leg, f.outseam, np.arctan2(f.x, -f.y - 0.02) * 0.145)
    color = tartan(u, f.z, p)
    distance, along = seam_field('shorts', p)
    height = 0.0002 * np.sin((u + f.z) * 4200) + 0.0011 * step(0.0062, 0.0052, distance) - 0.001 * bell(distance, 0.0009) + 0.0012 * fractal(p, 34, 3, 11)
    for offset in (0.0022, 0.0049):
        color = blend(color, CREAM, stitches(distance - offset, along, 0.004, 0.0008))
    wear.fill(at, color, height, 0.85, extra=0.7)
    paint_denim_trim(wear, tartan)

    # One leg striped, the other torn.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    hoops = blend(flat(LEATHER, p, 0.1), HOT, edge(np.abs((f.z % 0.05) - 0.025) - 0.0125))
    tears = np.zeros(len(p))
    for angle, z, wide, tall in ((1.5, 0.655, 0.030, 0.020), (2.3, 0.615, 0.022, 0.013), (0.6, 0.685, 0.020, 0.012), (-1.7, 0.625, 0.034, 0.017), (-2.6, 0.675, 0.022, 0.014),
                                 (-1.2, 0.30, 0.026, 0.016), (1.4, 0.335, 0.028, 0.014), (2.7, 0.29, 0.02, 0.013), (-2.2, 0.375, 0.02, 0.011)):
        gap = np.abs(np.angle(np.exp(1j * (f.turn - angle)))) * 0.062
        tears = np.maximum(tears, edge(1 - np.hypot(gap / wide, (f.z - z) / tall) + 0.28 * (noise(p, 260, 6) - 0.5), 0.05))
    ladder = tears * line((f.z * 260) % 1 - 0.5, 0.13, 0.05)
    torn = blend(flat(LEATHER, p, 0.1), SKIN, tears * (1 - ladder))
    color = np.where((f.x > 0)[:, None], hoops, torn)
    mesh = np.abs(np.sin(f.turn * 90)) * np.abs(np.sin(f.z * 1500))
    wear.fill(at, color, 0.0003 * mesh - 0.0005 * tears * (f.x < 0), 0.82, extra=0.5)

    at, p, _, _ = gear.select('stud')
    gear.fill(at, flat(rgb(0xD9DDE6), p, 0.1, 200), 0.0001 * fractal(p, 300, 2), 0.2 + 0.1 * fractal(p, 150, 2), 1.0)
    at, p, _, c = gear.select('crest')
    strip = c[:, 1] > 0.2
    lift = np.clip(c[:, 1] / 0.085, 0, 1)
    bristle = noise(np.stack([c[:, 0] * 900, c[:, 1] * 30, np.zeros(len(p))], 1), 1.0, 3)
    color = blend(flat(rgb(0x8A0E48), p, 0.1), rgb(0xFF2A86), step(0.0, 0.45, lift))
    color = blend(color, rgb(0xFFC13A), step(0.55, 1.0, lift)) * (0.72 + 0.5 * bristle)[:, None]
    color = np.where(strip[:, None], flat(LEATHER, p, 0.2), color)
    gear.fill(at, color, 0.0008 * bristle, 0.72)

    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    color, height, rough = leather(p, rgb(0x232028))
    side = np.where(np.abs(x) > 0.05, 1, 0)
    rays = star((y + 0.036) * np.sign(x), z - 1.562, 0.038)
    color = blend(color, HOT, edge(np.where(side, rays, -1) + 0.0045))
    color = blend(color, LEATHER, edge(np.where(side, rays, -1)))
    color = blend(color, HOT, edge(np.where(side, rays, -1) - 0.0045))
    scratch = step(0.86, 0.96, noise(p * [240, 240, 28], 1.0, 5)) * step(0.45, 0.7, fractal(p, 22, 2, 8))
    color = blend(color, rgb(0x8E8A98), 0.6 * scratch)
    fill_shell(gear, color, -0.0002 * scratch, 0.34 + 0.25 * scratch)
    paint_helmet_lining(gear, LIME * 0.85)

    paint_sock(wear, HOT * 0.92, ((0.372, 0.396, LEATHER), (0.336, 0.360, LEATHER)))
    paint_knee_sleeves(wear, LEATHER, LIME)
    paint_caps(gear, rgb(0x2A2730), rgb(0x2A2730), LIME)
    paint_straps(wear, LEATHER, LIME)
    paint_gloves(wear, LEATHER, rgb(0x3A3540))
    paint_scrunchie(wear, rgb(0xB01850), HOT)
    paint_skin(wear, top=HOT * 0.92)
    paint_skate(gear, SkatePaint(leather=rgb(0x25222B), crease=rgb(0x5A5563), counter=rgb(0x322E3A), stay=HOT, thread=LIME, badge=LIME, badge_rim=LEATHER, scuff=rgb(0x7A7484),
                                 label=HOT, tongue=rgb(0x2D2934), sole=rgb(0xE9E4D8), welt=LIME, heel=LEATHER, lace=LIME, lace_shade=rgb(0x7DB010), wheel=rgb(0x9BE01A), tread=rgb(0x5C7A22),
                                 ring=LEATHER, stopper=HOT, gloss=0.08))


def tartan(u: np.ndarray, v: np.ndarray, p: np.ndarray) -> np.ndarray:
    sett = 0.062

    def thread(t: np.ndarray) -> np.ndarray:
        t = (t / sett) % 1
        color = np.broadcast_to(TARTAN, (len(t), 3))
        color = blend(color, rgb(0x15131A), edge(0.15 - np.abs(t - 0.28), 0.012))
        color = blend(color, rgb(0x15131A), edge(0.05 - np.abs(t - 0.55), 0.012))
        color = blend(color, rgb(0xF2C230), edge(0.018 - np.abs(t - 0.78), 0.008))
        return blend(color, CREAM, edge(0.014 - np.abs(t - 0.93), 0.008))

    weave = step(-0.2, 0.2, np.sin((u + v) * 2 * np.pi / 0.0022))
    return blend(thread(u), thread(v), 0.35 + 0.3 * weave) * (0.92 + 0.14 * noise(p, 600, 2))[:, None]
