import numpy as np

from atlas import HELMET, Atlas, blend, fractal, rgb, star, step
from designs import Figure, creases, edge, flat, line
from recipes import SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

NIGHT, INDIGO, CYAN, ICE = rgb(0x20243E), rgb(0x363E69), rgb(0x20E6F5), rgb(0xBFE9FF)
AMBER, ROSE, ORCHID = rgb(0xFF982C), rgb(0xFF3D8E), rgb(0xB85CFF)


def last_light(z: np.ndarray) -> np.ndarray:
    """The colours after sunset, from the horizon at her skates to the night at her shoulders."""
    low = blend(np.broadcast_to(AMBER, (len(z), 3)), ROSE, step(0.30, 0.82, z))
    return blend(low, ORCHID, step(0.98, 1.34, z))


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    torso = ~f.sleeve & (f.z > 0.99)
    back = ~f.sleeve & ~f.front
    # Two lines run down the body and turn out to the hips, further apart on the back to leave room for the arrows.
    lane = np.where(f.front, 0.052, 0.064)
    outward = (0.169 - lane) / 0.13
    # Darker panels with a hexagon weave between plain ones. On the body the panel fills the shape between the lines and tapers toward the crotch.
    a, b = p[:, 0] + p[:, 1], p[:, 2]
    hexes = np.abs(np.sin(a * 420)) * np.abs(np.sin((a * 0.5 + b * 0.866) * 420)) * np.abs(np.sin((a * 0.5 - b * 0.866) * 420))
    middle = (f.ax < lane + outward * np.maximum(1.03 - f.z, 0)) & (f.z - 0.80 > 0.55 * np.maximum(f.ax - 0.015, 0))
    panel = np.where(f.sleeve, np.abs(f.seam) < 0.026, middle | ((np.abs(f.outseam) < 0.034) & (f.z < 0.93)))
    color = blend(flat(NIGHT, p, 0.12), flat(INDIGO, p, 0.12), panel * 0.9)
    height = 0.0006 * hexes * panel + creases(p, f, 0.0012) + 0.0008 * panel

    def glowing(distance: np.ndarray, half: float, where: np.ndarray) -> np.ndarray:
        return line(np.where(where, distance, 1), half, 0.0012)

    yoke = f.z - 1.262 + 0.55 * f.ax
    arrows = (f.z + 0.62 * f.ax - 1.040) % 0.046 - 0.023
    warm = np.maximum.reduce([
        glowing(f.seam, 0.0052, f.sleeve & (f.arm > 0.03)),
        glowing(yoke, 0.0055, torso & (f.ax > lane)),
        glowing(f.ax - lane, 0.0052, torso & (yoke < 0) & (f.z > 1.03)),
        glowing(f.ax - lane - (1.03 - f.z) * outward, 0.0052, ~f.sleeve & (f.z <= 1.03) & (f.z > 0.90) & (f.ax < 0.17)),
        glowing(f.outseam, 0.0064, ~f.sleeve & (f.z < 0.905)),
        glowing(arrows, 0.0070, back & (f.ax < 0.050) & (f.z + 0.62 * f.ax > 1.040) & (f.z + 0.62 * f.ax < 1.270)),
    ])
    # A ring with a star on the chest, and bands around arms and legs.
    emblem_x, emblem_z = np.where(torso & f.front, f.x, 9), f.z - 1.165
    ring = line(np.hypot(emblem_x, emblem_z) - 0.036, 0.0026, 0.0010)
    warm = np.maximum(warm, edge(star(emblem_x, emblem_z, 0.024)))
    cool = np.maximum.reduce([
        glowing(f.arm - 0.118, 0.0040, f.sleeve), glowing(f.arm - 0.262, 0.0040, f.sleeve), glowing(f.z - 0.690, 0.0044, f.leg), glowing(f.z - 0.360, 0.0044, f.leg), ring,
    ])
    light = np.maximum(warm, cool)
    color = blend(color, last_light(f.z), warm)
    color = blend(color, CYAN, cool)
    wear.fill(at, color, height + 0.0006 * light, 0.46 - 0.12 * panel, extra=0.18, light=light)

    at, p, _, c = wear.select('collar')
    top = c[:, 1] / c[:, 1].max()
    lit = line(top - 0.52, 0.05, 0.012)
    wear.fill(at, blend(flat(NIGHT, p, 0.1), CYAN, lit), 0.0003 * np.abs(np.sin(c[:, 0] * 800)), 0.5, extra=0.2, light=lit)

    at, p, _, c = gear.select('headset')
    band = c[:, 1] > 0.09
    q = np.hypot(p[:, 1] + 0.016, p[:, 2] - 1.514)
    outer = np.abs(p[:, 0]) > 0.128
    ring = line(np.where(outer & ~band, q, 1) - 0.0315, 0.0036, 0.0008)
    hub = edge(star(np.where(outer & ~band, p[:, 1] + 0.016, 9), p[:, 2] - 1.514, 0.0145))
    arc = line(np.where(band, np.abs(p[:, 1] + 0.026), 1), 0.0030, 0.0008) * (np.abs(p[:, 0]) < 0.12)
    lit = np.maximum.reduce([ring, hub, arc])
    color = blend(flat(NIGHT, p, 0.06), CYAN, np.maximum(ring, arc))
    color = blend(color, ROSE, hub)
    gear.fill(at, color, 0.0002 * fractal(p, 300, 2), 0.28 + 0.1 * fractal(p, 90, 2), light=lit)

    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    angle = np.arctan2(y - HELMET[1], x)
    rim = line(z - 1.547 + 0.032 * np.cos(angle) ** 2 + 0.010 * np.sin(angle), 0.0036)
    stripes = line(np.abs(x) - 0.026, 0.0028) * (z > 1.565)
    chevrons = line(np.where((np.abs(x) < 0.022) & (y > 0.02), (z + np.abs(x) * 0.9) % 0.022 - 0.011, 1), 0.0032)
    warm = np.maximum(stripes, chevrons)
    color = blend(flat(rgb(0x1A1E36), p, 0.06), CYAN, rim)
    color = blend(color, blend(np.broadcast_to(AMBER, p.shape), ROSE, step(1.50, 1.64, z)), warm)
    fill_shell(gear, color, 0.0, 0.10 + 0.05 * fractal(p, 40, 2), light=np.maximum(rim, warm))
    paint_helmet_lining(gear, NIGHT)

    paint_knee_sleeves(wear, NIGHT, ROSE)
    paint_caps(gear, rgb(0x2C3356), rgb(0x2C3356), AMBER, lit=True)
    paint_straps(wear, NIGHT, ROSE)
    paint_gloves(wear, rgb(0x2C3356), INDIGO)
    paint_scrunchie(wear, rgb(0x0E8A98), CYAN)
    paint_skin(wear, socks=NIGHT)
    paint_skate(gear, SkatePaint(leather=rgb(0x232743), crease=rgb(0x454D78), counter=rgb(0x2E3558), stay=ROSE, thread=AMBER, badge=AMBER, badge_rim=NIGHT, scuff=rgb(0x4F5780), label=ROSE,
                                 tongue=rgb(0x2E3558), sole=NIGHT, welt=AMBER, heel=NIGHT, lace=ROSE, lace_shade=rgb(0xB02A66), metal=rgb(0x9AA2BC), wheel=rgb(0xFFD9A6), tread=rgb(0xB98A5A), ring=ROSE,
                                 hub=ICE, stopper=ROSE, gloss=0.12), lit_welt=True)
