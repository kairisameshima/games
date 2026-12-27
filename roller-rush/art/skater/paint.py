"""Stage 5: paints colour, relief, roughness and masks in object space from the baked geometry maps.

Runs outside Blender. Everything is a function of position on the skater, so patterns cross UV seams.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.spatial import cKDTree

WORK = Path('/tmp/rr-art/skater')
MAPS = WORK / 'maps'
OUTPUT = Path(__file__).parent.parent.parent / 'src' / 'assets' / 'tex'
COATS = ['skin', 'jacket', 'rib', 'zip', 'denim', 'denim_trim', 'sock', 'neoprene', 'cap', 'strap', 'glove', 'plate', 'shell', 'shell_trim',
         'liner', 'buckle', 'leather', 'sole', 'heel', 'lace', 'metal', 'wheel', 'hub', 'rubber', 'tongue', 'hair', 'scrunchie', 'brow', 'lash']
SIZE = 2048

SHOULDER, ELBOW = np.array([0.12, 0.012, 1.2768]), np.array([0.2371, 0.0176, 1.1233])
ANKLE, FOOT_HEADING = np.array([0.069, -0.002, 0.0]), np.arctan2(0.029, 0.108)
HELMET = np.array([0, -0.026, 1.538])
EYE, NOSE, MOUTH = np.array([0.0416, -0.09, 1.511]), np.array([0, -0.1467, 1.4698]), np.array([0, -0.119, 1.4407])


def rgb(value: int) -> np.ndarray:
    return np.array([(value >> 16) & 255, (value >> 8) & 255, value & 255]) / 255


GOLD, AMBER, RED, CRIMSON, CREAM, WHITE = rgb(0xF6B424), rgb(0xE98A1C), rgb(0xD3223C), rgb(0xA3142F), rgb(0xF6EBD3), rgb(0xF4EFE3)
NAVY, INK, TEAL, DEEP_TEAL = rgb(0x2B2A4A), rgb(0x1C1A26), rgb(0x1CC3BD), rgb(0x118A8C)
INDIGO, FADED, PALE_DENIM, THREAD = rgb(0x35528A), rgb(0x7E9CCB), rgb(0xA9BEDC), rgb(0xE0A046)
SKIN, BLUSH, SHADE, LIP = rgb(0xCB9270), rgb(0xCF7261), rgb(0xA3674C), rgb(0xBC5752)


def step(low: float, high: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


def bell(x: np.ndarray, width: float) -> np.ndarray:
    return np.exp(-(x / width) ** 2)


def blend(a: np.ndarray, b: np.ndarray, t: np.ndarray) -> np.ndarray:
    return a + (b - a) * np.clip(t, 0, 1)[:, None]


_table = np.random.default_rng(12).random(4096)
_order = np.random.default_rng(13).permutation(256)
_order = np.concatenate([_order, _order, _order])


def noise(p: np.ndarray, frequency: float | np.ndarray, seed: int = 0) -> np.ndarray:
    """Smooth lattice noise, 0..1, evaluated at 3D positions."""
    q = p * frequency + seed * 17.31
    cell = np.floor(q).astype(np.int64)
    f = q - cell
    f = f * f * (3 - 2 * f)
    cell &= 255
    out = np.zeros(len(p))
    for corner in range(8):
        d = np.array([corner & 1, corner >> 1 & 1, corner >> 2 & 1])
        weight = np.prod(np.where(d, f, 1 - f), axis=1)
        c = (cell + d) & 255
        out += weight * _table[_order[_order[_order[c[:, 0]] + c[:, 1]] + c[:, 2]] * 16 % 4096]
    return out


def fractal(p: np.ndarray, frequency: float, octaves: int, seed: int = 0) -> np.ndarray:
    total, amplitude, reach = 0.0, 1.0, 0.0
    for i in range(octaves):
        total = total + noise(p, frequency * 2 ** i, seed + i) * amplitude
        reach += amplitude
        amplitude *= 0.5
    return total / reach


def star(x: np.ndarray, y: np.ndarray, radius: float) -> np.ndarray:
    """Signed distance-like field of a five-pointed star, positive inside, in metres."""
    a = np.arctan2(x, y)
    r = np.hypot(x, y)
    sector = np.abs((a + np.pi / 5) % (2 * np.pi / 5) - np.pi / 5)
    inner = radius * 0.47
    px, py = r * np.sin(sector), r * np.cos(sector)
    ax, ay, bx, by = 0.0, radius, inner * np.sin(np.pi / 5), inner * np.cos(np.pi / 5)
    nx, ny = by - ay, -(bx - ax)
    length = np.hypot(nx, ny)
    return ((px - ax) * nx + (py - ay) * ny) / length


class Atlas:
    def __init__(self, name: str) -> None:
        self.name = name
        self.position, self.normal, self.coat = (np.load(MAPS / f'{name}_{k}.npy') for k in ('position', 'normal', 'coat'))
        self.mask = np.load(MAPS / f'{name}_mask.npy')
        self.part = np.round(np.load(MAPS / f'{name}_part.npy')).astype(int)
        # Baked at rest. Limbs move, so covered areas such as the waistband must not turn black when they show.
        least = np.where(np.isin(self.part, [COATS.index('denim'), COATS.index('denim_trim')]), 0.85, 0.5 if name == 'wear' else 0.25)
        self.occlusion = least + (1 - least) * np.load(MAPS / f'{name}_occlusion.npy')
        self.color = np.zeros((SIZE, SIZE, 3))
        self.height = np.zeros((SIZE, SIZE))
        self.rough = np.full((SIZE, SIZE), 0.6)
        self.metal = np.zeros((SIZE, SIZE))
        self.extra = np.zeros((SIZE, SIZE))

    def select(self, coat: str) -> tuple[np.ndarray, ...]:
        at = np.nonzero(self.mask & (self.part == COATS.index(coat)))
        return at, self.position[at].astype(float), self.normal[at].astype(float), self.coat[at].astype(float)

    def fill(self, at: tuple, color: np.ndarray, height: np.ndarray | float, rough: np.ndarray | float,
             metal: np.ndarray | float = 0.0, extra: np.ndarray | float = 0.0) -> None:
        self.color[at], self.height[at], self.rough[at], self.metal[at], self.extra[at] = color, height, rough, metal, extra

    def write(self) -> None:
        texel = []
        for axis in (1, 0):
            delta = np.linalg.norm(np.roll(self.position, -1, axis) - np.roll(self.position, 1, axis), axis=2) / 2
            typical = np.median(delta[self.mask])
            delta = np.where(self.mask & (delta > typical * 0.2) & (delta < typical * 3), delta, typical)
            texel.append(ndimage.median_filter(delta, 5))
        slopes = []
        for axis, size in zip((1, 0), texel):
            ahead, behind = np.roll(self.height, -1, axis), np.roll(self.height, 1, axis)
            same = np.ones_like(self.mask)
            for shift in (-1, 1):
                same &= np.roll(self.part, shift, axis) == self.part
                same &= np.roll(self.mask, shift, axis)
            slopes.append(np.where(same & self.mask, (ahead - behind) / (2 * size), 0))
        nx, ny = -slopes[0], slopes[1]
        length = np.sqrt(nx ** 2 + ny ** 2 + 1)
        rows, columns = ndimage.distance_transform_edt(~self.mask, return_distances=False, return_indices=True)
        surface = np.dstack([nx / length * 0.5 + 0.5, ny / length * 0.5 + 0.5, self.rough])[rows, columns]
        masks = np.dstack([self.occlusion, self.metal, self.extra])[rows, columns]
        color = self.color[rows, columns]
        for suffix, data, kind in (('c', color, 'webp'), ('n', surface, 'avif'), ('m', masks, 'webp')):
            picture = Image.fromarray((np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8))
            if suffix == 'm':
                picture = picture.resize((1024, 1024), Image.LANCZOS)
            path = OUTPUT / f'skater_{self.name}_{suffix}.{kind}'
            if kind == 'avif':
                picture.save(path, quality=80, subsampling='4:4:4', speed=4)
            else:
                picture.save(path, quality=90, method=6)
        Image.fromarray((np.clip(color, 0, 1) * 255).astype(np.uint8)).save(WORK / f'{self.name}_color.png')


def stitches(distance: np.ndarray, along: np.ndarray, pitch: float = 0.0042, width: float = 0.00085) -> np.ndarray:
    """Thread mask for a dashed line at `distance` == 0."""
    dash = step(0.12, 0.2, (along / pitch) % 1) * step(0.98, 0.9, (along / pitch) % 1)
    return step(width, width * 0.45, np.abs(distance)) * dash


def seam_field(name: str, p: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    samples = np.load(MAPS / f'{name}_seams.npy')
    distance, index = cKDTree(samples[:, :3]).query(p, workers=-1)
    return distance, samples[index, 3]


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


def paint_zip(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('zip')
    u, v, _ = c.T
    middle = u - u.max() / 2
    teeth = step(0.0036, 0.0031, np.abs(middle))
    bite = np.sin(2 * np.pi * (v / 0.0036 + 0.5 * (middle > 0)))
    gold = rgb(0xE3C684)
    color = blend(np.broadcast_to(NAVY, p.shape), gold * (0.7 + 0.3 * step(-0.2, 0.4, bite))[:, None], teeth)
    stitch = stitches(np.abs(middle) - 0.0098, v, 0.0038)
    color = blend(color, GOLD, stitch)
    atlas.fill(at, color, 0.0011 * teeth * step(-0.3, 0.5, bite) + 0.0002 * np.sin((v + middle) * 5200) * (1 - teeth), 0.75 - 0.45 * teeth, teeth)


def denim(p: np.ndarray, fade: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    slub = noise(p * [1100, 1100, 70], 1.0, 3) * 0.6 + noise(p * [90, 90, 900], 1.0, 4) * 0.4
    color = blend(np.broadcast_to(INDIGO, p.shape), FADED, fade)
    color = color * (0.86 + 0.28 * slub)[:, None]
    twill = np.sin((p[:, 0] * 0.8 + p[:, 1] * 0.8 + p[:, 2]) * 2 * np.pi / 0.0021)
    return color, 0.00012 * twill + 0.0002 * slub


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


def paint_denim_trim(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('denim_trim')
    u, v, around = c.T
    pocket = around < 0.2
    color, height = denim(p, np.where(pocket, 0.22 + 0.5 * bell(u - around / 2, 0.035) * bell(v - 0.05, 0.03) + 0.25 * (fractal(p, 40, 3, 8) - 0.5), 0))
    pale = PALE_DENIM * (0.86 + 0.24 * noise(p * [900, 900, 120], 1.0, 3))[:, None]
    color = np.where(pocket[:, None], color, pale)
    base = v[pocket].max() if pocket.any() else 0.11
    edge = np.minimum(np.minimum(u, around - u), np.minimum(v, base - v))
    for offset in (0.0028, 0.0056):
        thread = stitches(edge - offset, u + v, 0.0036, 0.00075) * pocket
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    for offset in (0.0, 0.0042):
        arc = v - 0.052 - offset - 0.016 * np.abs(2 * u / around - 1) ** 1.5
        thread = stitches(arc, u, 0.0036, 0.0008) * pocket * (edge > 0.007)
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    tab = pocket & (u < 0.0045) & (v > 0.022) & (v < 0.036)
    color[tab] = RED
    height += 0.0006 * tab
    thread = stitches(v - 0.034, u, 0.0036, 0.0008) * ~pocket
    color = blend(color, THREAD, thread)
    atlas.fill(at, color, height + 0.0008 * fractal(p, 70, 3, 5), 0.86, extra=0.75)


def paint_sock(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('sock')
    u, _, around = c.T
    z = p[:, 2]
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0056))))
    color = np.broadcast_to(WHITE, p.shape) * (0.86 + 0.14 * knit)[:, None]
    for low, high, tint in ((0.372, 0.394, RED), (0.340, 0.362, TEAL)):
        stripe = step(low - 0.0012, low + 0.0012, z) * step(high + 0.0012, high - 0.0012, z)
        color = blend(color, tint * (0.8 + 0.2 * knit)[:, None], stripe)
    color *= (0.95 + 0.08 * fractal(p, 300, 2))[:, None]
    grime = step(0.25, 0.19, z) * fractal(p, 60, 3, 3)
    color = blend(color, rgb(0x9C8F86), 0.35 * grime)
    atlas.fill(at, color, 0.0010 * knit + 0.0002 * np.abs(np.sin(np.pi * z / 0.0026)), 0.9, extra=0.8)


def paint_pads(atlas: Atlas, gear: Atlas) -> None:
    at, p, _, c = atlas.select('neoprene')
    u, v, _ = c.T
    top = v.max()
    edge = np.minimum(v, top - v)
    holes = np.hypot((u / 0.0072 + 0.5 * (np.floor(v / 0.0062) % 2)) % 1 - 0.5, (v / 0.0062) % 1 - 0.5)
    dots = step(0.27, 0.18, holes) * (edge > 0.03)
    color = np.broadcast_to(rgb(0x2C2B40), p.shape) * (0.9 + 0.2 * fractal(p, 120, 2))[:, None]
    color = blend(color, INK, 0.8 * dots)
    piping = step(0.0022, 0.0014, np.abs(edge - 0.0215))
    color = blend(color, TEAL, piping)
    color = blend(color, CREAM, stitches(edge - 0.0175, u))
    atlas.fill(at, color, -0.0007 * dots + 0.0007 * piping + 0.0003 * fractal(p, 200, 2), 0.82, extra=0.6)

    for name, tint in (('cap', TEAL), ('plate', TEAL)):
        at, p, _, c = gear.select(name)
        u, v, around = c.T
        radial = np.hypot((u - around / 2) / (around / 2), (v - v.max() / 2) / (v.max() / 2))
        scuff = step(0.52, 0.72, fractal(p * [1, 1, 2.4], 85, 4, 6)) * step(0.95, 0.35, radial)
        color = np.broadcast_to(tint, p.shape) * (0.94 + 0.1 * fractal(p, 25, 2))[:, None]
        color = blend(color, blend(np.broadcast_to(tint, p.shape), WHITE, np.full(len(p), 0.45)), 0.7 * scuff)
        height = -0.0003 * scuff
        if name == 'cap':
            field = star(u - around / 2, -(v - v.max() / 2), 0.017)
            color = blend(color, CREAM, step(-0.0005, 0.0005, field) * (1 - 0.5 * scuff))
        rivet = np.min([np.hypot(u - around / 2 - a, v - v.max() / 2 - b) for a in (-0.042, 0.042) for b in (-0.056, 0.056)], axis=0) if name == 'cap' else np.ones(len(p))
        head = step(0.0048, 0.0042, rivet)
        color = blend(color, rgb(0xD5D8DE), head)
        gear.fill(at, color, height + 0.001 * head, 0.24 + 0.4 * scuff, head)

    at, p, _, c = atlas.select('strap')
    u, v, _ = c.T
    web = np.abs(np.sin(np.pi * u / 0.0021)) * 0.6 + 0.4 * np.abs(np.sin(np.pi * v / 0.0011))
    color = np.broadcast_to(rgb(0x2A2942), p.shape) * (0.75 + 0.35 * web)[:, None]
    wrist = p[:, 2] > 0.8
    middle = v - (v[wrist].max() / 2 if wrist.any() else 0)
    color = blend(color, TEAL * 0.9, step(0.0042, 0.0034, np.abs(middle)) * (wrist & (np.abs(p[:, 0]) > 0.2)))
    atlas.fill(at, color, 0.0004 * web, 0.85, extra=0.5)

    at, p, n, _ = atlas.select('glove')
    palm = step(0.1, 0.5, -n[:, 0])
    pores = np.hypot((p[:, 1] * 260) % 1 - 0.5, (p[:, 2] * 260) % 1 - 0.5)
    color = blend(np.broadcast_to(rgb(0x34324E), p.shape), rgb(0x8C6A55), palm) * (0.88 + 0.22 * fractal(p, 150, 3))[:, None]
    color = blend(color, INK, 0.6 * step(0.3, 0.2, pores) * (1 - palm))
    atlas.fill(at, color, -0.0004 * step(0.3, 0.2, pores) * (1 - palm) + 0.0008 * fractal(p, 160, 3) * palm, 0.72, extra=0.5)

    at, p, _, _ = atlas.select('scrunchie')
    fold = fractal(p, 180, 3)
    atlas.fill(at, blend(np.broadcast_to(DEEP_TEAL, p.shape), TEAL, fold), 0.001 * fold, 0.95, extra=0.9)


def paint_skin(atlas: Atlas) -> None:
    at, p, n, _ = atlas.select('skin')
    x, y, z = p.T
    ax = np.abs(x)
    face = z > 1.36
    color = np.broadcast_to(SKIN, p.shape).copy()
    color = blend(color, SHADE, 0.32 * (fractal(p, 16, 3) - 0.4))
    mirror = np.stack([ax, y, z], 1)
    cheek = bell(np.linalg.norm(mirror - [0.058, -0.108, 1.468], axis=1), 0.027) * face
    tip = bell(np.linalg.norm(p - NOSE, axis=1), 0.013) * face
    chin = bell(np.linalg.norm(p - [0, -0.118, 1.405], axis=1), 0.016) * face
    ear = step(0.094, 0.104, ax) * face
    color = blend(color, BLUSH, 0.46 * cheek + 0.42 * tip + 0.18 * chin + 0.5 * ear)
    bright = rgb(0xE2B193)
    color = blend(color, bright, face * (0.4 * bell(np.linalg.norm(p - [0, -0.135, 1.51], axis=1), 0.022) + 0.35 * bell(np.linalg.norm(mirror - [0.045, -0.115, 1.488], axis=1), 0.013)))
    # Lids carry a warm tint and a defined crease.
    lid = bell(np.linalg.norm((mirror - EYE - [0, 0, 0.019]) * [0.7, 0.6, 1.25], axis=1), 0.0135) * face
    color = blend(color, rgb(0x8E4452), 0.55 * lid)
    line = bell(np.linalg.norm((mirror - EYE - [0.004, 0, -0.018]) * [0.55, 0.5, 1.5], axis=1), 0.008) * face
    color = blend(color, SHADE, 0.35 * line)

    wide = np.clip(ax / 0.0325, 0, 1)
    centre = MOUTH[2] + 0.0032 * wide ** 2
    upper = 0.0088 * (1 - wide ** 2.2) * (1 - 0.22 * bell(ax, 0.0045)) + 0.0004
    lower = 0.0104 * (1 - wide ** 2.4) + 0.0004
    inside = np.where(z > centre, (z - centre) / upper, (centre - z) / lower)
    lips = step(1.1, 0.86, inside) * (ax < 0.0335) * (y < -0.085) * face
    color = blend(color, np.where((z > centre)[:, None], LIP * 0.86, LIP * 1.08), 0.88 * lips)
    seam = bell(z - centre, 0.0011) * (ax < 0.034) * (y < -0.085) * face
    color = blend(color, rgb(0x5C2226), 0.75 * seam)

    speck = noise(p, 520, 21)
    freckle = step(0.83, 0.9, speck) * face * (bell(np.linalg.norm(mirror - [0.034, -0.125, 1.474], axis=1), 0.022) + 0.5 * tip)
    color = blend(color, rgb(0x8A4A2E), 0.6 * freckle)
    hand = (ax > 0.28) & (z < 1.0)
    knuckle = hand * step(0.86, 0.80, z) * (0.5 + 0.5 * noise(p, 60, 3))
    color = blend(color, BLUSH, 0.28 * knuckle)
    color = blend(color, BLUSH, 0.25 * (z < 0.75) * (n[:, 1] > 0) * fractal(p, 26, 2, 4))
    ao = atlas.occlusion[at]
    color = blend(color, color * rgb(0xD98068) * 1.1, 0.35 * (1 - ao))
    pores = 0.00022 * (fractal(p, 620, 2, 2) - 0.5) * (1 - lips)
    crease = 0.0005 * np.abs(np.sin(x * 900 + 3 * noise(p, 200))) * lips
    rough = 0.5 - 0.1 * face * bell(np.linalg.norm(p - [0, -0.13, 1.5], axis=1), 0.035) - 0.2 * lips + 0.08 * (fractal(p, 90, 2) - 0.5)
    atlas.fill(at, color, pores - crease, rough, extra=1.0)


def paint_helmet(gear: Atlas) -> None:
    at, p, n, _ = gear.select('shell')
    outward = ((p - HELMET + [0, 0, 0.03]) * n).sum(1) > 0.02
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
    foam = rgb(0x2B2838) * (0.85 + 0.3 * fractal(p, 260, 2))[:, None]
    color = np.where(outward[:, None], color, foam)
    gear.fill(at, color, np.where(outward, -0.0001 * scratch, 0.0008 * fractal(p, 300, 2)), np.where(outward, 0.16 + 0.35 * scratch + 0.05 * fractal(p, 40, 2), 0.95))
    for name, tint, rough in (('shell_trim', INK, 0.55), ('liner', rgb(0x34304A), 0.95), ('buckle', rgb(0x1A1822), 0.36)):
        at, p, _, _ = gear.select(name)
        gear.fill(at, np.broadcast_to(tint, p.shape) * (0.9 + 0.2 * fractal(p, 150, 2))[:, None], 0.0004 * fractal(p, 260, 2), rough)


def foot_space(p: np.ndarray) -> np.ndarray:
    c, s = np.cos(FOOT_HEADING), np.sin(FOOT_HEADING)
    q = p - ANKLE
    return np.stack([q[:, 0] * c + q[:, 1] * s, -q[:, 0] * s + q[:, 1] * c, q[:, 2]], 1)


def paint_skate(gear: Atlas) -> None:
    at, p, n, c = gear.select('leather')
    q = foot_space(p)
    x, y, z = q.T
    flap = c[:, 2] < 0.06
    color = np.broadcast_to(WHITE, p.shape) * (0.95 + 0.06 * fractal(p, 40, 3))[:, None]
    height = 0.00028 * (fractal(p, 480, 2, 3) - 0.5)
    crease = 1 - np.abs(np.sin(z * 520 + 2.2 * noise(p, 60) + y * 40))
    flex = bell(z - 0.088, 0.024) * step(0.045, -0.03, y)
    height += 0.0007 * crease ** 4 * flex
    color = blend(color, rgb(0xC9BCA6), 0.45 * crease ** 4 * flex)
    # Heel counter, back stay and toe stitching.
    counter = np.maximum(-(y - 0.004) - 0.0, z - 0.074 - 0.006 * np.sin(y * 60))
    stay = np.abs(x) - 0.0085
    inside = step(0.0008, -0.0008, np.where(~flap, counter, 1))
    height += 0.0008 * inside
    color = blend(color, CREAM * 0.97, inside)
    backstay = step(0.0006, -0.0006, stay) * (y > 0.02) * ~flap
    color = blend(color, RED, backstay)
    height += 0.0011 * backstay
    toe = np.abs(np.hypot(x * 1.15, y + 0.108) - 0.047 - 0.004 * np.cos(x * 90))
    for distance, along, where in ((counter + 0.003, y + z, (y > -0.002) & ~flap), (stay + 0.0022, z, (y > 0.02) & ~flap), (toe, x, (y < -0.108) & (z > 0.012) & ~flap), (toe - 0.003, x, (y < -0.108) & (z > 0.012) & ~flap),
                                   (np.minimum(c[:, 0], c[:, 2] - c[:, 0]) - 0.0032, c[:, 1], flap)):
        thread = stitches(np.where(where, distance, 1), along, 0.0032, 0.0007)
        color = blend(color, rgb(0xB9A88C), thread)
        height += 0.0003 * thread - 0.0002 * bell(np.where(where, distance, 1), 0.0012)
    badge = np.where((x > 0.02) & ~flap, star(y - 0.012, z - 0.118, 0.0155), -1)
    color = blend(color, NAVY, step(-0.0026, -0.002, badge))
    color = blend(color, RED, step(-0.0004, 0.0004, badge))
    scuff = step(0.5, 0.75, fractal(p, 75, 4, 4)) * (step(-0.13, -0.165, y) + 0.7 * step(0.03, 0.012, z))
    color = blend(color, rgb(0xA8968A), 0.5 * scuff)
    gear.fill(at, color, height, 0.38 + 0.25 * scuff + 0.08 * fractal(p, 120, 2))

    at, p, _, c = gear.select('tongue')
    high = foot_space(p)[:, 2]
    label = step(0.196, 0.1975, high)
    color = blend(np.broadcast_to(CREAM, p.shape) * (0.93 + 0.1 * fractal(p, 120, 2))[:, None], RED, label)
    color = blend(color, CREAM, step(-0.0004, 0.0004, star(c[:, 0] - c[:, 2] / 2, high - 0.2085, 0.0072)))
    gear.fill(at, color, 0.0005 * np.abs(np.sin(high * 420)), 0.6)

    at, p, _, _ = gear.select('sole')
    q = foot_space(p)
    lift = 0.02 * step(-0.055, 0.02, q[:, 1])
    welt = step(-0.0022, -0.0014, q[:, 2] - lift)
    gear.fill(at, blend(np.broadcast_to(INK, p.shape), CREAM, welt), 0.0003 * np.abs(np.sin(q[:, 1] * 900)), 0.62)
    at, p, _, _ = gear.select('heel')
    layers = np.abs(np.sin(foot_space(p)[:, 2] * np.pi / 0.0085))
    gear.fill(at, np.broadcast_to(rgb(0x2A2330), p.shape) * (0.75 + 0.35 * layers)[:, None], 0.0005 * layers, 0.5)

    at, p, _, c = gear.select('lace')
    twist = np.sin((c[:, 1] * 2 + c[:, 0] * 3) * 1900) * 0.5 + 0.5
    gear.fill(at, blend(np.broadcast_to(CRIMSON, p.shape), RED * 1.05, twist), 0.0003 * twist, 0.8)
    at, p, _, _ = gear.select('metal')
    brushed = fractal(p * [1, 6, 1], 160, 3)
    gear.fill(at, np.broadcast_to(rgb(0xD0D3DA), p.shape) * (0.86 + 0.18 * brushed)[:, None], 0.00012 * brushed, 0.26 + 0.2 * brushed, 1.0)

    axles = [np.array([0.0, y, -0.074]) for y in (-0.116, 0.028)]
    for name in ('wheel', 'hub'):
        at, p, _, _ = gear.select(name)
        q = foot_space(p)
        radius = np.min([np.hypot(q[:, 1] - a[1], q[:, 2] - a[2]) for a in axles], axis=0)
        if name == 'wheel':
            tread = step(0.0296, 0.0306, radius)
            grit = fractal(p, 210, 3)
            color = blend(np.broadcast_to(rgb(0xDB2038), p.shape), rgb(0x7E2A34), 0.65 * tread * grit)
            ring = step(0.0009, 0.0004, np.abs(radius - 0.0262)) * (np.abs(q[:, 0]) > 0.05)
            gear.fill(at, blend(color, CREAM, ring), 0.0004 * tread * grit, 0.28 + 0.4 * tread)
        else:
            steel = step(0.0098, 0.0092, radius)
            color = blend(np.broadcast_to(CREAM, p.shape), rgb(0xCFD2D8), steel)
            gear.fill(at, color, 0.0, 0.34, steel, step(0.0108, 0.012, radius))
    at, p, _, _ = gear.select('rubber')
    gear.fill(at, np.broadcast_to(rgb(0xE79B2A), p.shape) * (0.86 + 0.2 * fractal(p, 130, 3))[:, None], 0.0004 * fractal(p, 160, 2), 0.6)


def main() -> None:
    wear, gear = Atlas('wear'), Atlas('gear')
    paint_jacket(wear)
    paint_ribs(wear)
    paint_zip(wear)
    paint_denim(wear)
    paint_denim_trim(wear)
    paint_sock(wear)
    paint_pads(wear, gear)
    paint_skin(wear)
    paint_helmet(gear)
    paint_skate(gear)
    for atlas in (wear, gear):
        atlas.write()
    print({p.name: p.stat().st_size // 1024 for p in sorted(OUTPUT.glob('skater_*'))})


main()
