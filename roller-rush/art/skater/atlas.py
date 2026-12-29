"""Drawing tools for the painters, and the texture atlas they fill. Runs outside Blender."""
import importlib
import os
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage
from scipy.spatial import cKDTree

sys.path.insert(0, str(Path(__file__).parent))
from coats import COATS

OUTFIT = os.environ.get('OUTFIT', 'classic')
COLORWAY = os.environ.get('COLORWAY')
OUTFIT_ID = f'{OUTFIT}-{COLORWAY}' if COLORWAY else OUTFIT
# Set for a quick draft: the folder that takes its files. The stages in Blender follow the same rule, see rig.py.
DRAFT = os.environ.get('DRAFT_ASSETS')
WORK = Path(__file__).parent.parent / '.work' / ('draft' if DRAFT else '') / OUTFIT
MAPS = WORK / 'maps'
OUTPUT = (Path(DRAFT) if DRAFT else Path(__file__).parent.parent.parent / 'outfits') / OUTFIT / 'textures'
SIZE = 512 if DRAFT else 2048
# How hard the picture formats try: 6 and 4 give the smallest files, 0 and 10 the quickest ones.
WEBP_EFFORT, AVIF_SPEED = (0, 10) if DRAFT else (6, 4)

SHOULDER, ELBOW = np.array([0.12, 0.012, 1.2768]), np.array([0.2371, 0.0176, 1.1233])
ANKLE, FOOT_HEADING = np.array([0.069, -0.002, 0.0]), np.arctan2(0.029, 0.108)
HELMET = np.array([0, -0.026, 1.538])
EYE, NOSE, MOUTH = np.array([0.0416, -0.09, 1.511]), np.array([0, -0.1467, 1.4698]), np.array([0, -0.119, 1.4407])

# A second colour is a list of paints to swap, by the number they have in the code. Skin, eyes and lips are never in it, and what is not in it stays as it is.
_swap: dict[int, int] = importlib.import_module(f'outfits.{OUTFIT}.{COLORWAY}').SWAPS if COLORWAY else {}
_swap_used: set[int] = set()


def rgb(value: int) -> np.ndarray:
    if value in _swap:
        _swap_used.add(value)
        value = _swap[value]
    return np.array([(value >> 16) & 255, (value >> 8) & 255, value & 255]) / 255


def check_colorway() -> None:
    """Every key of the outfit's colourway must have been asked for at least once, or it is a typo."""
    unused = sorted(set(_swap) - _swap_used)
    if unused:
        raise ValueError(f'{OUTFIT} colorway {COLORWAY}: never painted {[hex(k) for k in unused]}')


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


def heart(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    """Signed distance to a heart around the origin, about 1.2 wide and 1.1 tall, positive inside."""
    x, y = np.abs(x), y + 0.55
    lobe = np.hypot(x - 0.25, y - 0.75) - np.sqrt(2) / 4
    fold = 0.5 * np.maximum(x + y, 0)
    side = np.sqrt(np.minimum(x ** 2 + (y - 1) ** 2, (x - fold) ** 2 + (y - fold) ** 2)) * np.sign(x - y)
    return -np.where(x + y > 1, lobe, side)


class Atlas:
    def __init__(self, name: str) -> None:
        self.name = name
        self.position, self.normal, self.coat = (np.load(MAPS / f'{name}_{k}.npy') for k in ('position', 'normal', 'coat'))
        self.mask = np.load(MAPS / f'{name}_mask.npy')
        self.part = np.round(np.load(MAPS / f'{name}_part.npy')).astype(int)
        # Baked at rest. Limbs move, so covered areas such as the waistband must not turn black when they show.
        least = np.where(np.isin(self.part, [COATS.index(coat) for coat in ('denim', 'denim_trim', 'suit')]), 0.85, 0.5 if name == 'wear' else 0.25)
        self.occlusion = least + (1 - least) * np.load(MAPS / f'{name}_occlusion.npy')
        self.color = np.zeros((SIZE, SIZE, 3))
        self.height = np.zeros((SIZE, SIZE))
        self.rough = np.full((SIZE, SIZE), 0.6)
        self.metal = np.zeros((SIZE, SIZE))
        self.extra = np.zeros((SIZE, SIZE))
        self.light = np.zeros((SIZE, SIZE))

    def select(self, coat: str) -> tuple[np.ndarray, ...]:
        at = np.nonzero(self.mask & (self.part == COATS.index(coat)))
        return at, self.position[at].astype(float), self.normal[at].astype(float), self.coat[at].astype(float)

    def fill(self, at: tuple, color: np.ndarray, height: np.ndarray | float, rough: np.ndarray | float,
             metal: np.ndarray | float = 0.0, extra: np.ndarray | float = 0.0, light: np.ndarray | float = 0.0) -> None:
        self.color[at], self.height[at], self.rough[at], self.metal[at], self.extra[at], self.light[at] = color, height, rough, metal, extra, light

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
        layers = [self.occlusion, self.metal, self.extra]
        # Lit areas are the see-through ones, so outfits without any stay opaque and cost nothing.
        if self.light.any():
            layers.append(1 - self.light)
        masks = np.dstack(layers)[rows, columns]
        color = self.color[rows, columns]
        # A colourway only recolours the shipped model, so its relief and masks are the original outfit's and are never duplicated.
        channels = (('c', color, 'webp'),) if COLORWAY else (('c', color, 'webp'), ('n', surface, 'avif'), ('m', masks, 'webp'))
        for suffix, data, kind in channels:
            picture = Image.fromarray((np.clip(data, 0, 1) * 255 + 0.5).astype(np.uint8))
            if suffix == 'm':
                picture = picture.resize((SIZE // 2, SIZE // 2), Image.LANCZOS)
            path = OUTPUT / f'skater_{OUTFIT_ID}_{self.name}_{suffix}.{kind}'
            if kind == 'avif':
                picture.save(path, quality=80, subsampling='4:4:4', speed=AVIF_SPEED)
            else:
                picture.save(path, quality=90, method=WEBP_EFFORT, exact=True)
        Image.fromarray((np.clip(color, 0, 1) * 255).astype(np.uint8)).save(WORK / f'{self.name}_{OUTFIT_ID}_color.png')


def stitches(distance: np.ndarray, along: np.ndarray, pitch: float = 0.0042, width: float = 0.00085) -> np.ndarray:
    """Thread mask for a dashed line at `distance` == 0."""
    dash = step(0.12, 0.2, (along / pitch) % 1) * step(0.98, 0.9, (along / pitch) % 1)
    return step(width, width * 0.45, np.abs(distance)) * dash


def seam_field(name: str, p: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    samples = np.load(MAPS / f'{name}_seams.npy')
    distance, index = cKDTree(samples[:, :3]).query(p, workers=-1)
    return distance, samples[index, 3]
