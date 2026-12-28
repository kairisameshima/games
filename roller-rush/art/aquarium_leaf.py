from __future__ import annotations

import math
import sys
from pathlib import Path

try:  # only needed to actually (re)generate the atlas; LAYOUT/uv_rect must stay importable without them
    import numpy as np
    from PIL import Image, ImageDraw
    from scipy import ndimage
except ImportError:
    np = Image = ImageDraw = ndimage = None

OUT = Path(__file__).parent.parent / 'src' / 'assets' / 'tex' / 'aquarium_leaf_c.webp'
SIZE = 1024
SS = 4  # supersample factor

# name -> (x, y, w, h) in final atlas pixels, y measured from the image top.
LAYOUT = {
    'kelp_a': (0, 0, 256, 1024),
    'kelp_b': (256, 0, 256, 1024),
    'kelp_c': (512, 0, 256, 768),
    'grass_a': (768, 0, 128, 512),
    'grass_b': (896, 0, 128, 512),
    'tentacle': (512, 768, 256, 256),
    'frond_fine': (768, 512, 256, 512),
}


def uv_rect(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1): u left->right, v bottom->top (Blender UV convention)."""
    x, y, w, h = LAYOUT[name]
    return x / SIZE, 1 - (y + h) / SIZE, (x + w) / SIZE, 1 - y / SIZE


# ----------------------------------------------------------------- shading --

def _canvas(w, h):
    col = Image.new('L', (w, h), 0)
    a = Image.new('L', (w, h), 0)
    return col, a, ImageDraw.Draw(col), ImageDraw.Draw(a)


def _stroke(dc, da, poly, gray):
    dc.polygon(poly, fill=int(gray * 255))
    da.polygon(poly, fill=255)


def dilate_color(color: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    mask = alpha > 0.01
    if mask.all() or not mask.any():
        return color
    idx = ndimage.distance_transform_edt(~mask, return_distances=False, return_indices=True)
    return color[tuple(idx)]


def downsample(arr: np.ndarray, factor: int) -> np.ndarray:
    h, w = arr.shape[:2]
    arr = arr.reshape(h // factor, factor, w // factor, factor, *arr.shape[2:])
    return arr.mean(axis=(1, 3))


def finish_cell(col_im: Image.Image, a_im: Image.Image, factor: int) -> np.ndarray:
    color = np.asarray(col_im, dtype=np.float32) / 255
    alpha = np.asarray(a_im, dtype=np.float32) / 255
    color = dilate_color(color, alpha)
    color = downsample(color, factor)
    alpha = downsample(alpha, factor)
    return np.dstack([color, color, color, alpha])


# ------------------------------------------------------------------ fronds --

def kelp_blade(w, h, seed, ribbon=True) -> np.ndarray:
    """A long, gently swaying kelp ribbon, wide at the holdfast, tapering as it rises."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    steps = 72
    cx = W * 0.5
    sway = rng.uniform(0.05, 0.08) * W
    freq = rng.uniform(0.8, 1.2)
    phase = rng.uniform(0, 1)
    left, right = [], []
    for i in range(steps + 1):
        t = i / steps
        y = H * (1 - t)
        x = cx + math.sin(t * math.pi * freq + phase) * sway * t
        width = W * (0.3 if ribbon else 0.2) * (1 - 0.7 * t) + W * 0.025
        left.append((x - width / 2, y))
        right.append((x + width / 2, y))
    poly = left + right[::-1]
    gray = rng.uniform(0.78, 0.95)
    _stroke(dc, da, poly, gray)
    # A darker midrib reads as a spine down the blade.
    midrib = [((lx + right[i][0]) / 2, y) for i, (lx, y) in enumerate(left)]
    dc.line(midrib, fill=int(gray * 0.74 * 255), width=max(1, int(1.1 * SS)))
    return finish_cell(col, a, SS)


def grass_tuft(w, h, seed, blades=5) -> np.ndarray:
    """A cluster of short, pointed sea-grass blades fanning from one base."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    base = (W * 0.5, H * 0.99)
    for i in range(blades):
        t = (i + 0.5) / blades
        lean = (t - 0.5) * 1.3
        length = H * rng.uniform(0.74, 0.98)
        tip = (base[0] + lean * W * 0.42 + rng.uniform(-6, 6), base[1] - length)
        mid = (base[0] + lean * W * 0.22, base[1] - length * 0.55)
        width = W * rng.uniform(0.07, 0.11)
        left = [base[0] - width / 2, mid[0] - width * 0.3, tip[0]]
        right = [base[0] + width / 2, mid[0] + width * 0.3, tip[0]]
        ys = [base[1], mid[1], tip[1]]
        poly = list(zip(left, ys)) + list(zip(reversed(right), reversed(ys)))
        gray = rng.uniform(0.75, 0.96)
        _stroke(dc, da, poly, gray)
    return finish_cell(col, a, SS)


def tentacle_card(w, h, seed, count=6) -> np.ndarray:
    """Thin drooping anemone tentacles, bulbous tip, for a radial fan of cards."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    base_y = H * 0.08
    for i in range(count):
        t = (i + 0.5) / count
        x0 = W * (0.1 + 0.8 * t)
        sway = rng.uniform(-0.12, 0.12) * W
        length = H * rng.uniform(0.75, 0.97)
        tipx = x0 + sway
        width = W * rng.uniform(0.045, 0.07)
        poly = [(x0 - width / 2, base_y), (x0 + width / 2, base_y),
                (tipx + width * 0.3, base_y + length * 0.8), (tipx, base_y + length), (tipx - width * 0.3, base_y + length * 0.8)]
        gray = rng.uniform(0.82, 1.0)
        _stroke(dc, da, poly, gray)
        bulb_r = width * 0.75
        dc.ellipse((tipx - bulb_r, base_y + length - bulb_r, tipx + bulb_r, base_y + length + bulb_r), fill=int(min(1.0, gray + 0.08) * 255))
        da.ellipse((tipx - bulb_r, base_y + length - bulb_r, tipx + bulb_r, base_y + length + bulb_r), fill=255)
    return finish_cell(col, a, SS)


def frond_fine(w, h, seed) -> np.ndarray:
    """A feathery soft-coral polyp frond: a stalk with many short side branchlets."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    base = (W * 0.5, H * 0.99)
    tip = (W * 0.5 + rng.uniform(-0.08, 0.08) * W, H * 0.08)
    steps = 26
    stalk = [(base[0] + (tip[0] - base[0]) * i / steps, base[1] + (tip[1] - base[1]) * i / steps) for i in range(steps + 1)]
    for i in range(steps):
        dc.line([stalk[i], stalk[i + 1]], fill=170, width=max(1, int(2.4 * SS)))
        da.line([stalk[i], stalk[i + 1]], fill=255, width=max(1, int(2.4 * SS)))
    for i in range(2, steps - 1):
        t = i / steps
        p = stalk[i]
        length = W * 0.22 * (1 - abs(t - 0.5) * 0.9) * rng.uniform(0.8, 1.1)
        for side in (-1, 1):
            tipx = p[0] + side * length
            tipy = p[1] - length * 0.3
            width = W * 0.018
            poly = [(p[0] - width, p[1]), (p[0] + width, p[1]), (tipx, tipy)]
            _stroke(dc, da, poly, rng.uniform(0.8, 0.98))
    return finish_cell(col, a, SS)


def build() -> None:
    atlas = np.zeros((SIZE, SIZE, 4), dtype=np.float32)

    def place(name, cell):
        x, y, w, h = LAYOUT[name]
        atlas[y:y + h, x:x + w] = cell

    place('kelp_a', kelp_blade(256, 1024, seed=1))
    place('kelp_b', kelp_blade(256, 1024, seed=2))
    place('kelp_c', kelp_blade(256, 768, seed=3, ribbon=False))
    place('grass_a', grass_tuft(128, 512, seed=4, blades=5))
    place('grass_b', grass_tuft(128, 512, seed=5, blades=7))
    place('tentacle', tentacle_card(256, 256, seed=6, count=6))
    place('frond_fine', frond_fine(256, 512, seed=7))

    picture = Image.fromarray((np.clip(atlas, 0, 1) * 255 + 0.5).astype(np.uint8), mode='RGBA')
    OUT.parent.mkdir(parents=True, exist_ok=True)
    picture.save(OUT, quality=92, method=6, lossless=False)
    print(f'EXPORT {OUT.name} {OUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    build()
