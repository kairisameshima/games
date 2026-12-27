"""Generates src/assets/tex/leaf_c.webp: the foliage card atlas.

Run with /tmp/rr-art/py/bin/python art/leaf.py [crops]
Shapes are drawn as near-white grayscale silhouettes (colour comes from the
vertex tint in-game) with alpha, supersampled for AA and edge-dilated so
bilinear/mip filtering never blends the live colour toward black.
"""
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

OUT = Path(__file__).parent.parent / 'src' / 'assets' / 'tex' / 'leaf_c.webp'
SIZE = 1024
SS = 4  # supersample factor

# name -> (x, y, w, h) in final atlas pixels, y measured from the image top.
LAYOUT = {
    'fan_a': (0, 0, 512, 512),
    'fan_b': (512, 0, 512, 512),
    'dead_a': (0, 512, 256, 512),
    'date': (256, 512, 256, 512),
    'fan_c': (512, 512, 256, 256),
    'bougain_a': (768, 512, 256, 256),
    'dead_b': (512, 768, 256, 256),
    'bougain_b': (768, 768, 256, 256),
}


def uv_rect(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1): u left->right, v bottom->top (Blender UV convention)."""
    x, y, w, h = LAYOUT[name]
    return x / SIZE, 1 - (y + h) / SIZE, (x + w) / SIZE, 1 - y / SIZE


# ---------------------------------------------------------------- geometry --

def _lerp(a, b, t):
    return a + (b - a) * t


def blade_polygon(origin, base_dir, length, width0, droop=0.3, tip_w=2.0, steps=10, wave=0.0, rng=None):
    """A tapering blade centreline that bends from `base_dir` towards straight
    down (gravity) over its back half. Pixel space, y grows downward."""
    down = (0.0, 1.0)
    pos = list(origin)
    pts, dirs = [pos[:]], []
    step_len = length / steps
    d = base_dir
    for i in range(1, steps + 1):
        t = i / steps
        bend = max(0.0, (t - 0.3) / 0.7) ** 1.25 * droop
        dx = base_dir[0] * (1 - bend) + down[0] * bend
        dy = base_dir[1] * (1 - bend) + down[1] * bend
        n = math.hypot(dx, dy) or 1.0
        d = (dx / n, dy / n)
        pos = [pos[0] + d[0] * step_len, pos[1] + d[1] * step_len]
        pts.append(pos[:])
        dirs.append(d)
    dirs.insert(0, dirs[0])
    left, right = [], []
    for i, (p, d) in enumerate(zip(pts, dirs)):
        t = i / steps
        w = (width0 * (1 - t ** 1.4) + tip_w * t ** 1.4) / 2
        jitter = math.sin(t * 9 + (rng.random() * 6 if rng else 0)) * wave if wave else 0.0
        perp = (-d[1], d[0])
        left.append((p[0] + perp[0] * (w + jitter), p[1] + perp[1] * (w + jitter)))
        right.append((p[0] - perp[0] * w, p[1] - perp[1] * w))
    return left + right[::-1]


def leaf_oval(cx, cy, length, width, angle_deg, point=0.55, steps=28):
    """A rounded-base, pointed-tip leaf silhouette (ovate)."""
    ang = math.radians(angle_deg)
    ca, sa = math.cos(ang), math.sin(ang)
    pts = []
    for i in range(steps):
        t = i / steps * 2 * math.pi
        lx = math.cos(t) * length / 2
        ly = math.sin(t) * width / 2
        if lx > 0:
            ly *= 1 - point * (lx / (length / 2)) ** 2
        rx, ry = lx * ca - ly * sa, lx * sa + ly * ca
        pts.append((cx + rx, cy + ry))
    return pts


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

def gapped_finger(origin, base_dir, length, base_w, tip_w, droop=0.3, steps=9, wave=0.0, rng=None):
    """Like blade_polygon but `base_w` is fixed (already proportioned to leave a
    real angular gap to its neighbours), tapering down to `tip_w`."""
    down = (0.0, 1.0)
    pos = list(origin)
    pts, dirs = [pos[:]], []
    step_len = length / steps
    d = base_dir
    for i in range(1, steps + 1):
        t = i / steps
        bend = max(0.0, (t - 0.3) / 0.7) ** 1.25 * droop
        dx = base_dir[0] * (1 - bend) + down[0] * bend
        dy = base_dir[1] * (1 - bend) + down[1] * bend
        n = math.hypot(dx, dy) or 1.0
        d = (dx / n, dy / n)
        pos = [pos[0] + d[0] * step_len, pos[1] + d[1] * step_len]
        pts.append(pos[:])
        dirs.append(d)
    dirs.insert(0, dirs[0])
    left, right = [], []
    for i, (p, dd) in enumerate(zip(pts, dirs)):
        t = i / steps
        w = base_w * (1 - t ** 1.4) + tip_w * t ** 1.4
        jitter = math.sin(t * 9 + (rng.random() * 6 if rng else 0)) * wave if wave else 0.0
        perp = (-dd[1], dd[0])
        left.append((p[0] + perp[0] * (w / 2 + jitter), p[1] + perp[1] * (w / 2 + jitter)))
        right.append((p[0] - perp[0] * (w / 2), p[1] - perp[1] * (w / 2)))
    return left + right[::-1]


def fan_frond(w, h, seed, n_fingers=24, half_spread=88, split_at=0.4, droop=0.5,
              shape_fill=0.92, fill_factor=0.5, frayed=False) -> np.ndarray:
    """A costapalmate Washingtonia fan: a solid pleated base for the inner
    `split_at` of the radius, then real gaps between the fingers for the rest
    (so the silhouette reads as spiky and open, not a solid disc)."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    ox, oy = W / 2, H * 0.97
    margin_u, margin_top = 0.03 * W, 0.06 * H
    rmax_u, rmax_v = W / 2 - margin_u, oy - margin_top

    def reach(theta):
        su = rmax_u / max(abs(math.sin(theta)), 1e-4)
        sv = rmax_v / math.cos(theta) if math.cos(theta) > 1e-4 else 1e9
        return shape_fill * min(su, sv)

    half = math.radians(half_spread)
    slot = 2 * half / n_fingers
    wedge_half = min(half, math.radians(78))
    if not frayed:
        # fused pleated base: a rounded wedge under the fingers, covering only
        # the inner (1 - split_at)-ish fraction of the radius.
        wedge = [(ox, oy)]
        for i in range(25):
            th = -wedge_half + 2 * wedge_half * i / 24
            wedge.append((ox + math.sin(th) * reach(th) * split_at * 0.88,
                          oy - max(math.cos(th), 0.12) * reach(th) * split_at * 0.88))
        wedge.append((ox, oy))
        _stroke(dc, da, wedge, 0.68)
        for i in range(14):
            th = -wedge_half + 2 * wedge_half * i / 13
            tip = (ox + math.sin(th) * reach(th) * split_at * 0.82,
                   oy - max(math.cos(th), 0.12) * reach(th) * split_at * 0.82)
            dc.line([(ox, oy), tip], fill=int((0.56 + 0.1 * (i % 2)) * 255), width=max(1, int(2 * SS)))
    fill = fill_factor if not frayed else fill_factor * 0.65
    for i in range(n_fingers):
        t = i / (n_fingers - 1)
        theta = -half + 2 * half * t + rng.uniform(-slot * 0.08, slot * 0.08)
        length = reach(theta) * rng.uniform(0.88, 1.0)
        start_r = split_at * length * (0.82 if not frayed else 0.08)
        base_cos = max(math.cos(theta), 0.12)
        origin = (ox + math.sin(theta) * start_r, oy - base_cos * start_r)
        base_dir = (math.sin(theta), -math.cos(theta))
        gray = rng.uniform(0.8, 0.98) if not frayed else rng.uniform(0.3, 0.48)
        droop_i = droop * rng.uniform(0.7, 1.25) if not frayed else droop * rng.uniform(1.15, 1.7)
        base_w = slot * max(start_r, 0.04 * min(W, H)) * fill
        tip_w = max(base_w * 0.05, 1.1 * SS)
        poly = gapped_finger(origin, base_dir, length - start_r, base_w, tip_w,
                              droop=min(droop_i, 0.95), steps=9,
                              wave=(2.6 * SS if frayed else 0.0), rng=rng)
        _stroke(dc, da, poly, gray)
        dc.line([origin, poly[9 // 2]], fill=int(min(gray + 0.1, 1.0) * 255), width=max(1, int(1.1 * SS)))
    return finish_cell(col, a, SS)


def pinnate_frond(w, h, seed, n_leaflets=30, arch=0.42) -> np.ndarray:
    """Canary date palm style feather frond: curved rachis with tapering
    leaflets angled off both sides, longest at mid-length."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    base = (W * 0.52, H * 0.985)
    ctrl = (W * (0.52 + arch * 0.35), H * 0.42)
    tip = (W * (0.52 + arch * 0.95), H * 0.05)

    def bez(t):
        x = (1 - t) ** 2 * base[0] + 2 * (1 - t) * t * ctrl[0] + t ** 2 * tip[0]
        y = (1 - t) ** 2 * base[1] + 2 * (1 - t) * t * ctrl[1] + t ** 2 * tip[1]
        return x, y

    pts = [bez(t) for t in np.linspace(0, 1, 90)]
    rachis = []
    for i, p in enumerate(pts):
        t = i / (len(pts) - 1)
        rw = _lerp(0.018, 0.004, t) * min(W, H)
        rachis.append((p[0] + rw, p[1]))
    for i, p in enumerate(reversed(pts)):
        t = 1 - i / (len(pts) - 1)
        rw = _lerp(0.018, 0.004, t) * min(W, H)
        rachis.append((p[0] - rw, p[1]))
    _stroke(dc, da, rachis, 0.62)
    for i in range(n_leaflets):
        t = (i + 0.6) / n_leaflets
        if t < 0.05 or t > 0.96:
            continue
        idx = min(int(t * (len(pts) - 1)), len(pts) - 2)
        p = pts[idx]
        nxt = pts[idx + 1]
        tangent = (nxt[0] - p[0], nxt[1] - p[1])
        tl = math.hypot(*tangent) or 1
        tangent = (tangent[0] / tl, tangent[1] / tl)
        droopiness = 0.18 + 0.1 * t
        reach_fac = math.sin(min(t, 1 - t) * math.pi) ** 0.55
        length = reach_fac * 0.5 * min(W, H) * rng.uniform(0.85, 1.05)
        width0 = 0.02 * min(W, H)
        for side in (1, -1):
            ang = math.radians(38 + rng.uniform(-6, 6)) * side
            ca, sa = math.cos(ang), math.sin(ang)
            d = (tangent[0] * ca - tangent[1] * sa, tangent[0] * sa + tangent[1] * ca)
            gray = rng.uniform(0.78, 0.95)
            poly = blade_polygon(p, d, length, width0, droop=droopiness, tip_w=1.2 * SS,
                                  steps=7, wave=1.2 * SS, rng=rng)
            _stroke(dc, da, poly, gray)
    return finish_cell(col, a, SS)


def bougain_sprig(w, h, seed, with_bracts=True) -> np.ndarray:
    """A short leafy twig: ovate leaves plus a few papery bract 'flowers'."""
    rng = np.random.default_rng(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    base = (W * 0.5, H * 0.95)
    tip = (W * 0.5 + rng.uniform(-0.1, 0.1) * W, H * 0.12)
    n = 10
    stem = [(base[0] + (tip[0] - base[0]) * i / 40, base[1] + (tip[1] - base[1]) * i / 40) for i in range(41)]
    for i in range(len(stem) - 1):
        dc.line([stem[i], stem[i + 1]], fill=140, width=max(1, int(2.0 * SS)))
        da.line([stem[i], stem[i + 1]], fill=255, width=max(1, int(2.0 * SS)))
    for i in range(n):
        t = (i + 1) / (n + 1)
        idx = int(t * (len(stem) - 1))
        p = stem[idx]
        side = 1 if i % 2 == 0 else -1
        along = (tip[0] - base[0], tip[1] - base[1])
        al = math.hypot(*along) or 1
        along = (along[0] / al, along[1] / al)
        perp = (-along[1], along[0])
        length = min(W, H) * rng.uniform(0.16, 0.24)
        width = length * rng.uniform(0.42, 0.55)
        cx = p[0] + perp[0] * side * length * 0.42 + along[0] * length * 0.3
        cy = p[1] + perp[1] * side * length * 0.42 + along[1] * length * 0.3
        ang = math.degrees(math.atan2(perp[1] * side, perp[0] * side)) + rng.uniform(-10, 10)
        gray = rng.uniform(0.82, 1.0)
        poly = leaf_oval(cx, cy, length, width, ang, point=0.6)
        _stroke(dc, da, poly, gray)
        dc.line([p, (cx, cy)], fill=120, width=max(1, int(1.2 * SS)))
    if with_bracts:
        for i in range(5):
            t = rng.uniform(0.15, 0.55)
            idx = int(t * (len(stem) - 1))
            p = stem[idx]
            length = min(W, H) * rng.uniform(0.12, 0.17)
            ang = rng.uniform(0, 360)
            gray = rng.uniform(0.9, 1.0)
            poly = leaf_oval(p[0] + rng.uniform(-10, 10) * SS, p[1] + rng.uniform(-10, 10) * SS,
                              length, length * 0.8, ang, point=0.35, steps=20)
            _stroke(dc, da, poly, gray)
    return finish_cell(col, a, SS)


def build() -> None:
    atlas = np.zeros((SIZE, SIZE, 4), dtype=np.float32)

    def place(name, cell):
        x, y, w, h = LAYOUT[name]
        atlas[y:y + h, x:x + w] = cell

    place('fan_a', fan_frond(512, 512, seed=1, n_fingers=24, half_spread=90, split_at=0.4, droop=0.42, fill_factor=0.5))
    place('fan_b', fan_frond(512, 512, seed=2, n_fingers=19, half_spread=76, split_at=0.36, droop=0.62, fill_factor=0.46))
    place('fan_c', fan_frond(256, 256, seed=3, n_fingers=17, half_spread=84, split_at=0.42, droop=0.38, fill_factor=0.52))
    place('dead_a', fan_frond(256, 512, seed=4, n_fingers=15, half_spread=42, droop=0.85, frayed=True))
    place('dead_b', fan_frond(256, 256, seed=5, n_fingers=12, half_spread=48, droop=0.9, frayed=True))
    place('date', pinnate_frond(256, 512, seed=6))
    place('bougain_a', bougain_sprig(256, 256, seed=7))
    place('bougain_b', bougain_sprig(256, 256, seed=8, with_bracts=True))

    picture = Image.fromarray((np.clip(atlas, 0, 1) * 255 + 0.5).astype(np.uint8), mode='RGBA')
    OUT.parent.mkdir(parents=True, exist_ok=True)
    picture.save(OUT, quality=92, method=6, lossless=False)
    print(f'EXPORT {OUT.name} {OUT.stat().st_size // 1024}KB', file=sys.stderr)


def crops() -> None:
    picture = Image.open(OUT)
    sheet = Image.new('RGB', (SIZE, SIZE), (40, 70, 40))
    sheet.paste(picture, (0, 0), picture)
    sheet.save('/tmp/rr-art/leaf/atlas.png')
    for name in LAYOUT:
        x, y, w, h = LAYOUT[name]
        bg = Image.new('RGB', (w, h), (36, 60, 92))
        bg.paste(picture.crop((x, y, x + w, y + h)), (0, 0), picture.crop((x, y, x + w, y + h)))
        bg.save(f'/tmp/rr-art/leaf/{name}.png')


if __name__ == '__main__':
    Path('/tmp/rr-art/leaf').mkdir(parents=True, exist_ok=True)
    build()
    if len(sys.argv) > 1 and sys.argv[1] == 'crops':
        crops()
