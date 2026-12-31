import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, line
from outfits.shared.uniform_paint import fur, plain
from outfits.shared.velvet_paint import finish, insignia, zip_teeth


INK, SLATE, SILVER, SNOW, ICE = map(rgb, [0x232638, 0x585F79, 0xB1BBCE, 0xFFFAFA, 0x75E9EC])


def paw(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    pad = 0.47 - np.hypot(x, 1.23 * (y + 0.21 + np.abs(x) * 0.29))
    for dx, dy in ((0.51, 0.10), (0.20, 0.44)):
        pad = np.maximum(pad, 0.16 - np.hypot(np.abs(x) - dx, (y - dy) * 0.74))
    return edge(pad, 0.023)


def ribbed(wear: Atlas, cloth: str) -> None:
    at, p, _, _ = wear.select(cloth)
    x, y, z = p.T
    u = np.arctan2(np.abs(x) - (0.083 if cloth == 'tights' else 0.0), -y - 0.01)
    if cloth == 'coat':
        u = np.arctan2(0.343 - np.abs(x) + (1.087 - z), -y - 0.01)
    cable = np.sin(18 * u + 3 * np.sin(z * 79))
    rib = np.sin(u * (132 if cloth == 'suit' else 76) + 0.5 * np.sin(z * 321))
    nap = 0.44 * fractal(p, 280, 2) + 0.10 * rib + 0.10 * cable
    color = blend(SLATE, SILVER, 0.14 + 0.45 * nap)
    trim = step(0.579, 0.583, z) if cloth == 'tights' else np.zeros(len(p))
    wear.fill(at, blend(color, SNOW, trim), 0.00062 * nap, 0.76, extra=0.78)


def coat(wear: Atlas) -> None:
    at, p, _, _ = wear.select('cape')
    x, y, z = p.T
    mottled = fractal(p, 68, 3) - 0.48
    tip = step(0.425, 0.467, y + x * 0.46 + 0.084 * mottled)
    under = step(0.84, 0.711, z + 0.16 * x + 0.024 * mottled)
    color = blend(INK, SLATE * 1.2, 0.48 + mottled + 0.25 * np.sin(28 * y))
    fur(wear, blend(blend(color, SILVER, 0.82 * under), SNOW, tip), at, p)
    at, p, n, _ = wear.select('sock')
    x, _, z = p.T
    hollow = line(x - 0.091 - 0.26 * (z - 1.72), 0.023, 0.007) * step(1.766, 1.716, z) * step(-0.1, -0.5, n[:, 1])
    color = blend(blend(SNOW, SILVER, step(1.783, 1.685, z)), SLATE, hollow)
    fur(wear, color, at, p)
    at, p, _, _ = wear.select('lining')
    x, y, z = p.T
    crown = np.abs(x) - 0.022 - 0.28 * np.abs(z - 1.635)
    blaze = step(0.008, -0.008, crown) * step(0.021, -0.042, y)
    fur(wear, blend(blend(SLATE, SILVER, 0.34 + 0.16 * np.sin(25 * z + 17 * y)), SNOW, 0.72 * blaze), at, p)
    at, p, _, _ = wear.select('fur')
    fur(wear, SNOW, at, p)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, SLATE, INK, SNOW, ICE, SILVER)
    insignia(gear, SLATE, INK, SNOW, SILVER, paw)
    for cloth in ('suit', 'coat', 'tights'):
        ribbed(wear, cloth)
    coat(wear)
    zip_teeth(wear, INK, SILVER)
    plain(wear, 'collar', SLATE, 0.42)
    plain(wear, 'rib', SNOW, 0.74)
