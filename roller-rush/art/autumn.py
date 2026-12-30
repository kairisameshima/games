from __future__ import annotations

import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
sys.path.insert(0, str(ART))

try:  # only needed to (re)generate the atlas; LAYOUT/uv_rect must stay importable without them
    import numpy as np
    from PIL import Image
    from leaf import _canvas, _stroke, dilate_color, downsample, finish_cell  # noqa: F401
except ImportError:
    np = Image = None

try:  # only available inside Blender
    import bmesh
    import bpy
    from mathutils import Matrix, Vector

    from kit import ASSETS, Build, bake_occlusion, export, render, srgb, studio, triangles
except ImportError:
    bpy = None

TEX = ART.parent / 'src' / 'assets' / 'tex'
OUT = TEX / 'autumn_leaf_c.webp'
SIZE = 1024
SS = 4  # supersample factor

# name -> (x, y, w, h) in final atlas pixels, y measured from the image top.
LAYOUT = {
    'ginkgo_single_a': (0, 0, 256, 256),
    'ginkgo_single_b': (256, 0, 256, 256),
    'ginkgo_single_c': (512, 0, 256, 256),
    'ginkgo_single_d': (768, 0, 256, 256),
    'maple_single_a': (0, 256, 256, 256),
    'maple_single_b': (256, 256, 256, 256),
    'maple_single_c': (512, 256, 256, 256),
    'maple_single_d': (768, 256, 256, 256),
    'drift_a': (0, 512, 256, 256),
    'drift_b': (256, 512, 256, 256),
}


def uv_rect(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1): u left->right, v bottom->top (Blender UV convention)."""
    x, y, w, h = LAYOUT[name]
    return x / SIZE, 1 - (y + h) / SIZE, (x + w) / SIZE, 1 - y / SIZE


# ---------------------------------------------------------------- leaf shapes --

def ginkgo_leaf(cx: float, cy: float, length: float, width: float, angle_deg: float,
                notch: float = 0.08, rng: random.Random | None = None) -> list[tuple[float, float]]:
    """A fan-shaped, long-petioled ginkgo blade: narrow at the base, a broad gently
    waved outer rim, with a shallow notch splitting the rim into two lobes."""
    rng = rng or random.Random(0)
    ang = math.radians(angle_deg)
    ca, sa = math.cos(ang), math.sin(ang)
    petiole = length * 0.22
    top = length
    half_w = width / 2
    steps = 11
    right: list[tuple[float, float]] = [(0.0, 0.0), (half_w * 0.1, petiole * 0.9)]
    for i in range(1, steps + 1):
        t = i / steps
        y = petiole + (top - petiole) * t ** 0.82
        x = half_w * math.sin(t * math.pi / 2) ** 0.7
        x += math.sin(t * 11 + rng.uniform(0, 6)) * width * 0.018
        right.append((x, y))
    left = [(-x, y) for x, y in reversed(right)]
    # The outer rim is a broad, nearly flat arc with a very shallow central dip and a slightly
    # crenulated edge, like the real leaf's rounded, barely-notched margin.
    rim_r = top * 1.15
    center = (0.0, top - rim_r)
    theta_max = math.asin(min(0.94, half_w / rim_r))
    rim: list[tuple[float, float]] = []
    arc_steps = 12
    for i in range(1, arc_steps):
        t = i / arc_steps
        theta = theta_max - 2 * theta_max * t
        dip = notch * math.cos(theta / theta_max * math.pi / 2) ** 6
        ripple = 1 + 0.012 * math.sin(theta * 14 + rng.uniform(0, 6))
        r = rim_r * (1 - dip) * ripple
        rim.append((center[0] + math.sin(theta) * r, center[1] + math.cos(theta) * r))
    pts = right[:-1] + rim + left[1:]

    def rot(p: tuple[float, float]) -> tuple[float, float]:
        x, y = p
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)

    return [rot(p) for p in pts]


def maple_leaf(cx: float, cy: float, length: float, width: float, angle_deg: float,
               lobes: int = 5, notch: float = 0.4, rng: random.Random | None = None) -> list[tuple[float, float]]:
    """A deeply palmate acer-palmatum blade: narrow pointed lobes radiating from a short petiole,
    like splayed fingers, with real concave sinuses between them and a serrated edge."""
    rng = rng or random.Random(0)
    ang = math.radians(angle_deg)
    ca, sa = math.cos(ang), math.sin(ang)
    petiole = length * 0.12
    span = math.radians(152)
    tips = [-span / 2 + span * i / (lobes - 1) for i in range(lobes)]
    mid = (lobes - 1) / 2
    # The centre lobe reaches furthest; the outer pair are shortest, as on a real acer palmatum leaf.
    tip_len = [length * (0.74 + 0.26 * (1 - abs(i - mid) / mid) ** 1.3) for i in range(lobes)]
    width_half = span / (lobes - 1) * 0.62
    steps = 16 * lobes
    pts: list[tuple[float, float]] = [(0.0, 0.0)]
    for i in range(steps + 1):
        t = i / steps
        theta = -span / 2 + span * t
        bump = 0.0
        for center, reach in zip(tips, tip_len):
            d = abs(theta - center) / width_half
            bump = max(bump, max(0.0, 1 - d) ** 1.5 * reach)
        r = petiole + max(bump, notch * length * 0.001)
        tooth = 1.0 + 0.05 * math.sin(theta * 26 + rng.uniform(0, 6))
        r *= tooth
        x = math.sin(theta) * r * (width / length)
        y = math.cos(theta) * r
        pts.append((x, y))
    pts.append((0.0, 0.0))

    def rot(p: tuple[float, float]) -> tuple[float, float]:
        x, y = p
        return (cx + x * ca - y * sa, cy + x * sa + y * ca)

    return [rot(p) for p in pts]


def single_leaf(w: int, h: int, kind: str, seed: int, angle: float = 0.0, width_scale: float = 1.0) -> np.ndarray:
    """One clearly separated leaf with generous padding, for the crown-ball billboard cards."""
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    cx, cy = W / 2, H * 0.54
    length, width = H * 0.58, W * 0.64 * width_scale
    rng = random.Random(seed)
    if kind == 'ginkgo':
        poly = ginkgo_leaf(cx, cy - length * 0.5, length, width, angle, notch=0.2, rng=rng)
    else:
        poly = maple_leaf(cx, cy - length * 0.5, length, width, angle, rng=rng)
    _stroke(dc, da, poly, 1.0)
    return finish_cell(col, a, SS)


def drift_patch(w: int, h: int, seed: int, n: int = 14) -> np.ndarray:
    """A loose scatter of fallen leaves, flat on the ground, for the leaf-carpet cards."""
    rng = random.Random(seed)
    W, H = w * SS, h * SS
    col, a, dc, da = _canvas(W, H)
    for _ in range(n):
        cx, cy = rng.uniform(0.08, 0.92) * W, rng.uniform(0.08, 0.92) * H
        length = min(W, H) * rng.uniform(0.1, 0.2)
        ang = rng.uniform(0, 360)
        gray = rng.uniform(0.6, 1.0)
        kind = ginkgo_leaf if rng.random() < 0.5 else maple_leaf
        poly = kind(cx, cy, length, length * rng.uniform(0.85, 1.1), ang, rng=rng)
        _stroke(dc, da, poly, gray)
    return finish_cell(col, a, SS)


def build_atlas() -> None:
    atlas = np.zeros((SIZE, SIZE, 4), dtype=np.float32)

    def place(name: str, cell: np.ndarray) -> None:
        x, y, w, h = LAYOUT[name]
        atlas[y:y + h, x:x + w] = cell

    place('ginkgo_single_a', single_leaf(256, 256, 'ginkgo', seed=1, angle=-6, width_scale=0.92))
    place('ginkgo_single_b', single_leaf(256, 256, 'ginkgo', seed=2, angle=5, width_scale=1.08))
    place('ginkgo_single_c', single_leaf(256, 256, 'ginkgo', seed=3, angle=-11, width_scale=1.0))
    place('ginkgo_single_d', single_leaf(256, 256, 'ginkgo', seed=4, angle=9, width_scale=0.88))
    place('maple_single_a', single_leaf(256, 256, 'maple', seed=11, angle=-6, width_scale=0.92))
    place('maple_single_b', single_leaf(256, 256, 'maple', seed=12, angle=5, width_scale=1.08))
    place('maple_single_c', single_leaf(256, 256, 'maple', seed=13, angle=-11, width_scale=1.0))
    place('maple_single_d', single_leaf(256, 256, 'maple', seed=14, angle=9, width_scale=0.88))
    place('drift_a', drift_patch(256, 256, seed=7, n=10))
    place('drift_b', drift_patch(256, 256, seed=8, n=9))

    picture = Image.fromarray((np.clip(atlas, 0, 1) * 255 + 0.5).astype(np.uint8), mode='RGBA')
    OUT.parent.mkdir(parents=True, exist_ok=True)
    picture.save(OUT, quality=92, method=6, lossless=False)
    print(f'EXPORT {OUT.name} {OUT.stat().st_size // 1024}KB', file=sys.stderr)


def crops() -> None:
    picture = Image.open(OUT)
    sheet = Image.new('RGB', (SIZE, SIZE), (46, 36, 30))
    sheet.paste(picture, (0, 0), picture)
    out = Path('/tmp/rr-art/leaf')
    out.mkdir(parents=True, exist_ok=True)
    sheet.save(out / 'atlas.png')
    for name in LAYOUT:
        x, y, w, h = LAYOUT[name]
        bg = Image.new('RGB', (w, h), (36, 60, 42))
        bg.paste(picture.crop((x, y, x + w, y + h)), (0, 0), picture.crop((x, y, x + w, y + h)))
        bg.save(out / f'{name}.png')


# =================================================================== models --
if bpy is not None:
    PREVIEW = Path('/tmp/rr-art/autumn')
    GLB = ASSETS / 'autumn.glb'
    TAU = 2 * math.pi

    GINKGO_GOLD = srgb(0xE8B93A)
    GINKGO_BRIGHT = srgb(0xFFDD5C)
    GINKGO_AMBER = srgb(0xE0962A)
    MAPLE_RED = srgb(0xC8401E)
    MAPLE_ORANGE = srgb(0xE87A24)
    MAPLE_DEEP_RED = srgb(0x8A1E14)
    GREEN_LEAF = srgb(0x4C7A3A)
    BARK_A = srgb(0x5C4A3A)
    BARK_B = srgb(0x7A6450)
    BARK_GINKGO_A = srgb(0x9C8D72)
    BARK_GINKGO_B = srgb(0xB4A488)

    def lerp3(a, b, t):
        return tuple(x + (y - x) * t for x, y in zip(a, b))

    def scale3(c, k):
        return tuple(min(1.0, max(0.0, x * k)) for x in c)

    def frame_from_normal(origin, normal, twist_deg=0.0):
        """Like frame_from_dir, but `normal` becomes the card's own face normal (local Z), not its
        growth axis, so a flat card built in it faces exactly that direction."""
        normal = normal.normalized()
        ref = Vector((0.0, 0.0, 1.0)) if abs(normal.z) < 0.9 else Vector((1.0, 0.0, 0.0))
        x_axis = normal.cross(ref).normalized()
        y_axis = x_axis.cross(normal).normalized()
        basis = Matrix((x_axis, y_axis, normal)).transposed().to_4x4()
        twist = Matrix.Rotation(math.radians(twist_deg), 4, 'Z')
        return Matrix.Translation(origin) @ basis @ twist

    def leaf_flat(build, shape, tint, transform, size):
        """A single flat, two-triangle leaf card. Its one face normal is fixed by `transform`'s Z
        axis, so a crown built from hundreds of these, each facing its own blend of outward and
        up, shades the way a ball of real foliage does instead of jumping from card to card."""
        slot = build._slot('autumn_leaf')
        u0, v0, u1, v1 = uv_rect(shape)
        bm, uv_layer, tint_layer = build.bm, build.uv, build.tint
        half = size / 2
        verts = [bm.verts.new(transform @ Vector((x, y, 0.0))) for x, y in
                 ((-half, -half), (half, -half), (half, half), (-half, half))]
        face = bm.faces.new(verts)
        face.material_index = slot
        face.smooth = False
        for loop, uv in zip(face.loops, ((u0, v0), (u1, v0), (u1, v1), (u0, v1))):
            loop[uv_layer].uv = uv
            loop[tint_layer] = (*tint, 1)
        bm.normal_update()

    def leaf_card(build, shape, tint, transform, w, h, droop=0.0, fold=0.1, tint_tip=None, cols=2, rows=3):
        """A double-sided, gently folded & drooping card textured with the atlas `shape`."""
        slot = build._slot('autumn_leaf')
        u0, v0, u1, v1 = uv_rect(shape)
        bm, uv_layer, tint_layer = build.bm, build.uv, build.tint
        tint_tip = tint_tip or tint
        normal = (transform.to_3x3() @ Vector((0, 0, 1))).normalized()
        eps = normal * 0.0012
        pos = {}
        for j in range(rows + 1):
            vy = j / rows
            y = vy * h
            bend = max(0.0, (vy - 0.3) / 0.7) ** 1.3
            for i in range(cols + 1):
                vx = i / cols - 0.5
                x = vx * w
                z = math.sin(vx * math.pi) * fold * w * (0.25 + 0.75 * vy)
                yy = y - bend * droop * h * 0.55
                zz = z - bend * droop * h * 0.3
                pos[i, j] = transform @ Vector((x, yy, zz))
        vcache = {}

        def vert(i, j, side):
            key = (i, j, side)
            if key not in vcache:
                p = pos[i, j] + (eps if side else -eps)
                vcache[key] = bm.verts.new(p)
            return vcache[key]

        def uv_of(i, j):
            return u0 + (i / cols) * (u1 - u0), v0 + (j / rows) * (v1 - v0)

        def col_of(j):
            return lerp3(tint, tint_tip, j / rows)

        for j in range(rows):
            for i in range(cols):
                corners = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
                for side, winding in ((1, corners), (0, list(reversed(corners)))):
                    f = bm.faces.new([vert(ci, cj, side) for ci, cj in winding])
                    f.material_index = slot
                    f.smooth = True
                    for loop, (ci, cj) in zip(f.loops, winding):
                        loop[uv_layer].uv = uv_of(ci, cj)
                        loop[tint_layer] = (*col_of(cj), 1)
        bm.normal_update()

    def clamp_leaf_alpha(objs, min_alpha=0.4):
        """After AO baking, keep Col alpha (occlusion) from crushing foliage too dark."""
        for obj in objs:
            if obj.type != 'MESH' or 'autumn_leaf' not in obj.data.materials or 'Col' not in obj.data.color_attributes:
                continue
            mesh = obj.data
            leaf_idx = mesh.materials.find('autumn_leaf')
            col = mesh.color_attributes['Col']
            for poly in mesh.polygons:
                if poly.material_index != leaf_idx:
                    continue
                for li in poly.loop_indices:
                    r, g, b, a = col.data[li].color
                    col.data[li].color = (r, g, b, max(a, min_alpha))

    # ----------------------------------------------------------------- trees --

    GOLDEN_ANGLE = math.pi * (3 - math.sqrt(5))
    GINKGO_LEAVES = ['ginkgo_single_a', 'ginkgo_single_b', 'ginkgo_single_c', 'ginkgo_single_d']
    MAPLE_LEAVES = ['maple_single_a', 'maple_single_b', 'maple_single_c', 'maple_single_d']

    def crown_balls(rng, trunk_top, height, variant):
        """5 to 8 overlapping ball volumes that make up the crown, in one of three silhouettes:
        a round head, a wide spread, or a cluster leaning to one side."""
        span = height - trunk_top
        n = rng.randint(5, 8)
        lean_dir = rng.uniform(0, TAU)
        lean = Vector((math.cos(lean_dir), math.sin(lean_dir), 0))
        balls = []
        for i in range(n):
            t = (i + 0.5) / n
            az = i * GOLDEN_ANGLE + rng.uniform(-0.3, 0.3)
            lift = 0.08 + 0.88 * t
            if variant == 'wide':
                horiz = height * rng.uniform(0.24, 0.42)
                lift *= 0.9
            elif variant == 'leaning':
                horiz = height * rng.uniform(0.12, 0.3)
            else:
                horiz = height * rng.uniform(0.08, 0.22)
            center = Vector((math.cos(az) * horiz, math.sin(az) * horiz, trunk_top + span * lift))
            if variant == 'leaning':
                center += lean * span * 0.32 * t
            fullness = 1.0 - abs(t - 0.55) * 0.55
            radius = height * (0.3 if variant == 'wide' else 0.24) * fullness * rng.uniform(0.85, 1.15)
            balls.append((center, max(height * 0.14, radius)))
        return balls

    def grow_to_ball(build, origin, center, radius, bark_tint, finish_radius, rng):
        """One bough from the trunk into a crown ball, stopping short of its far side so the leaf
        cards always hide the tip: no bare fork can stick out past its own ball."""
        dirv = (center - origin)
        length = dirv.length
        if length < 1e-4:
            return
        dirv /= length
        target = center - dirv * radius * (0.25 + rng.uniform(0, 0.25))
        mid = origin.lerp(target, 0.5) + Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(-0.3, 0.3))) * length * 0.1
        build.tube('bark', bark_tint, [origin, mid, target], radius=lambda t: max(0.01, finish_radius * (1 - 0.55 * t)),
                   steps=5, caps=True)
        if rng.random() < 0.6:
            twig_end = target + Vector((rng.uniform(-1, 1), rng.uniform(-1, 1), rng.uniform(0, 1))).normalized() * radius * 0.5
            build.tube('bark', bark_tint, [target, twig_end], radius=lambda t: max(0.007, finish_radius * 0.5 * (1 - 0.6 * t)),
                       steps=5, caps=True)

    def scatter_crown(build, balls, rng, shapes, hue_at, cards_per_ball):
        """Fills the crown balls with small flat single-leaf cards. Each one is shaded by how deep
        inside its ball it sits and whether it faces up toward the light, and its face normal is
        70% the direction out from the middle of that ball and 30% up, so the light flows softly
        across the whole crown instead of jumping from card to card."""
        for center, radius in balls:
            for _ in range(cards_per_ball):
                theta = rng.random() * TAU
                z = 2 * rng.random() - 1
                horiz = math.sqrt(max(0.0, 1 - z * z))
                dirv = Vector((math.cos(theta) * horiz, math.sin(theta) * horiz, z))
                depth = rng.uniform(0.55, 1.0)
                pos = center + dirv * radius * depth
                normal = (dirv * 0.7 + Vector((0, 0, 0.3))).normalized()
                tf = frame_from_normal(pos, normal, rng.uniform(0, 360))
                size = rng.uniform(0.32, 0.42)
                tint = hue_at(depth, max(0.0, dirv.z), rng)
                leaf_flat(build, rng.choice(shapes), tint, tf, size)

    def ginkgo_hue(hue_t, green_share):
        base = lerp3(GINKGO_GOLD, GINKGO_AMBER, hue_t)

        def hue_at(depth, up, rng):
            tint = lerp3(scale3(base, 0.62), scale3(lerp3(base, GINKGO_BRIGHT, 0.4), 1.0), depth)
            tint = scale3(tint, 1.0 + 0.22 * up)
            if depth < 0.7 and rng.random() < green_share:
                tint = lerp3(tint, GREEN_LEAF, rng.uniform(0.4, 0.8))
            return tint
        return hue_at

    def maple_hue(hue_t, green_share):
        base = lerp3(MAPLE_ORANGE, MAPLE_DEEP_RED, hue_t)

        def hue_at(depth, up, rng):
            tint = lerp3(scale3(base, 0.6), scale3(base, 1.08), depth)
            tint = scale3(tint, 1.0 + 0.2 * up)
            if depth < 0.7 and rng.random() < green_share:
                tint = lerp3(tint, GREEN_LEAF, rng.uniform(0.4, 0.8))
            return tint
        return hue_at

    def ginkgo_tree(name, height, seed, green_share=0.12, variant='round'):
        rng = random.Random(seed)
        build = Build(name)
        bark_tint = lerp3(BARK_GINKGO_A, BARK_GINKGO_B, rng.random())
        trunk_r = (0.07 + height * 0.006) * 0.88
        trunk_top = height * 0.56
        build.tube('bark', bark_tint, [(0, 0, 0), (0, 0, trunk_top * 0.5), (0, 0, trunk_top)],
                   radius=lambda t: trunk_r * (1 - 0.3 * t), steps=6, caps=True)
        for k in range(4):
            a = k / 4 * TAU + rng.uniform(-0.3, 0.3)
            root_r = trunk_r * 1.5
            build.tube('bark', bark_tint, [(0, 0, 0.03), (math.cos(a) * root_r, math.sin(a) * root_r, -0.03)],
                       radius=lambda t: trunk_r * (1.1 - 0.7 * t), steps=5, caps=True)
        balls = crown_balls(rng, trunk_top, height, variant)
        for center, radius in balls:
            grow_to_ball(build, Vector((0, 0, trunk_top * rng.uniform(0.75, 0.95))), center, radius, bark_tint, trunk_r * 0.6, rng)
        scatter_crown(build, balls, rng, GINKGO_LEAVES, ginkgo_hue(rng.random(), green_share), 165)
        max_z = max((v.co.z for v in build.bm.verts), default=height)
        if max_z > 0:
            s = height / max_z
            bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
        return build.finish()

    def maple_tree(name, height, seed, green_share=0.12, variant='wide'):
        rng = random.Random(seed)
        build = Build(name)
        bark_tint = lerp3(BARK_A, BARK_B, rng.random())
        n_stems = rng.randint(2, 3)
        trunk_top = height * 0.32
        for i in range(n_stems):
            az = i / n_stems * TAU + rng.uniform(-0.3, 0.3)
            lean = math.radians(rng.uniform(12, 24))
            direction = Vector((math.sin(lean) * math.cos(az), math.sin(lean) * math.sin(az), math.cos(lean)))
            origin = Vector((math.cos(az), math.sin(az), 0)) * 0.05
            stem_r = (0.055 + height * 0.0045) * 1.6
            end = origin + direction * trunk_top * rng.uniform(0.95, 1.15)
            build.tube('bark', bark_tint, [origin, origin.lerp(end, 0.5), end],
                       radius=lambda t: max(0.012, stem_r * (1 - 0.35 * t)), steps=6, caps=True)
        for k in range(4):
            a = k / 4 * TAU + rng.uniform(-0.3, 0.3)
            root_r = (0.055 + height * 0.0045) * 1.6 * 1.6
            build.tube('bark', bark_tint, [(0, 0, 0.03), (math.cos(a) * root_r, math.sin(a) * root_r, -0.03)],
                       radius=lambda t: root_r * 0.5 * (1.1 - 0.7 * t), steps=5, caps=True)
        balls = crown_balls(rng, trunk_top, height, variant)
        for center, radius in balls:
            grow_to_ball(build, Vector((0, 0, trunk_top * rng.uniform(0.8, 1.0))), center, radius, bark_tint,
                         (0.055 + height * 0.0045) * 0.9, rng)
        scatter_crown(build, balls, rng, MAPLE_LEAVES, maple_hue(rng.random(), green_share), 165)
        max_z = max((v.co.z for v in build.bm.verts), default=height)
        if max_z > 0:
            s = height / max_z
            bmesh.ops.scale(build.bm, vec=(s, s, s), verts=list(build.bm.verts))
        return build.finish()

    def leaf_drift(name, shape, seed):
        rng = random.Random(seed)
        build = Build(name)
        # One flat textured quad: the drift atlas cell already paints a whole scatter of fallen leaves.
        tf = Matrix.Rotation(rng.uniform(0, TAU), 4, 'Z')
        tint = scale3(lerp3(MAPLE_RED, GINKGO_GOLD, rng.random()), rng.uniform(0.9, 1.1))
        leaf_card(build, shape, tint, tf, 1.4, 1.4, droop=0.0, fold=0.0, cols=1, rows=1)
        return build.finish()

    # ------------------------------------------------------------- the bridge --

    # --------------------------------------------------------------- the train --

    # --------------------------------------------------------------- the water --

    def row_boat(name='row_boat', length=5.2, beam=1.3):
        build = Build(name)
        bow, stern = -length * 0.56, length * 0.44
        stations = [bow, bow + length * 0.16, bow + length * 0.42, 0.0, stern * 0.6, stern]
        widths = [0.03, 0.6, 0.95, 1.0, 0.82, 0.3]
        rings = []
        for sx, wd in zip(stations, widths):
            half_b = beam / 2 * wd
            rings.append([(sx, -half_b, 0.3), (sx, -half_b * 0.7, 0.02), (sx, 0, -0.1), (sx, half_b * 0.7, 0.02), (sx, half_b, 0.3)])
        build.loft('paint', srgb(0x8A5A3A), rings, caps=True, closed=False)
        for i, y in enumerate((-0.42, 0.42)):
            build.box('timber', srgb(0x6E4A30), (0, y, 0.28), (length * 0.75, 0.06, 0.05), bevel=0.01)
        for oar_side in (-1, 1):
            base = Vector((0.3, oar_side * 0.6, 0.3))
            tip = base + Vector((0.3, oar_side * 1.8, 0.35))
            build.tube('timber', srgb(0x7A5438), [base, tip], radius=0.025, steps=6, caps=True)
            build.box('timber', srgb(0x7A5438), tip + Vector((0.12, oar_side * 0.12, 0)), (0.3, 0.12, 0.012), bevel=0.006)
        return build.finish()

    def heron(name='heron'):
        build = Build(name)
        body_c = Vector((0, 0, 0.55))
        build.lathe('skin', srgb(0xE8E6E0), [(0.01, -0.3), (0.13, -0.1), (0.15, 0.1), (0.1, 0.28), (0.02, 0.36)],
                    center=body_c, steps=12, axis='Y')
        neck = [body_c + Vector((0, 0.3, 0.02)), body_c + Vector((0, 0.42, 0.3)), body_c + Vector((0, 0.3, 0.58)),
                body_c + Vector((0, 0.18, 0.78))]
        build.tube('skin', srgb(0xECEAE4), neck, radius=lambda t: 0.05 - 0.02 * t, steps=8, caps=True)
        head = neck[-1]
        build.lathe('skin', srgb(0xECEAE4), [(0.02, -0.04), (0.06, 0.0), (0.05, 0.08), (0.0, 0.12)],
                    center=head, steps=10, axis='Y')
        build.box('paint', srgb(0x2A2622), head + Vector((0, 0.12, 0.02)), (0.02, 0.22, 0.03), bevel=0.004)
        for side in (-1, 1):
            build.tube('skin', srgb(0x8A8278), [body_c + Vector((side * 0.04, -0.05, -0.28)),
                       body_c + Vector((side * 0.05, -0.05, -0.75))], radius=0.018, steps=6, caps=True)
            build.tube('skin', srgb(0x8A8278), [body_c + Vector((side * 0.05, -0.05, -0.75)),
                       body_c + Vector((side * 0.09, 0.12, -0.9))], radius=0.012, steps=6, caps=True)
        max((v.co.z for v in build.bm.verts), default=0.9) - min(v.co.z for v in build.bm.verts)
        obj = build.finish()
        return obj

    # ------------------------------------------------------------------- main --

    ASSETS_LIST = [
        lambda: [ginkgo_tree('ginkgo_a', 5.6, 1, variant='round')],
        lambda: [ginkgo_tree('ginkgo_b', 6.8, 2, variant='wide')],
        lambda: [ginkgo_tree('ginkgo_c', 8.0, 3, variant='leaning')],
        lambda: [ginkgo_tree('ginkgo_green', 6.2, 4, green_share=0.55, variant='round')],
        lambda: [maple_tree('maple_a', 4.6, 5, variant='wide')],
        lambda: [maple_tree('maple_b', 5.8, 6, variant='leaning')],
        lambda: [maple_tree('maple_green', 5.0, 7, green_share=0.5, variant='round')],
        lambda: [leaf_drift('leaf_drift_a', 'drift_a', 8)],
        lambda: [leaf_drift('leaf_drift_b', 'drift_b', 9)],
        lambda: [row_boat()],
        lambda: [heron()],
    ]

    def _frame(objs):
        xs = [v.co for o in objs for v in o.data.vertices] if objs[0].data else []
        if not xs:
            return 1.0, 1.0, 1.0
        zmax = max(v.z for v in xs)
        xmax = max(abs(v.x) for v in xs)
        ymax = max(abs(v.y) for v in xs)
        return max(zmax, 0.3), max(xmax, 0.3), max(ymax, 0.3)

    def main():
        PREVIEW.mkdir(parents=True, exist_ok=True)
        arg = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv and len(sys.argv) > sys.argv.index('--') + 1 else ''
        bpy.ops.wm.read_factory_settings(use_empty=True)
        studio()
        tri_report = {}
        all_tops = []
        col = 0
        for make in ASSETS_LIST:
            objs = make()
            top = objs[0]
            if arg and arg not in ('preview', 'full') and top.name != arg:
                for o in objs:
                    bpy.data.objects.remove(o, do_unlink=True)
                continue
            h, xr, yr = _frame(objs)
            dist = max(h, xr, yr) * 2.3 + 1.5
            target = (0, 0, h * 0.5)
            for o in objs:
                tri_report.update(triangles([o]))
            if arg not in ('preview',):
                bake_occlusion(objs)
                clamp_leaf_alpha(objs)
            render(str(PREVIEW / f'{top.name}_wide.png'), target, dist, azimuth=25, elevation=12, lens=32)
            is_crown = top.name.startswith(('ginkgo', 'maple'))
            close_target = (0, 0, h * 0.72) if is_crown else (0, 0, min(h * 0.5, 1.8))
            close_dist = max(h * 0.55, 1.6) if is_crown else max(2.6, h * 0.9)
            render(str(PREVIEW / f'{top.name}_close.png'), close_target, close_dist, azimuth=-25, elevation=8, lens=45)
            col += 1
            top.location = Vector((col * 40.0, 0.0, 0.0))
            all_tops.append(top)
            if arg and arg not in ('preview', 'full'):
                break
        print('TRIANGLES', tri_report, file=sys.stderr)
        if arg not in ('preview',) and all_tops:
            for top in all_tops:
                top.location = Vector((0, 0, 0))
            export(GLB, all_tops)

    if __name__ == '__main__':
        main()
elif __name__ == '__main__' and np is not None:
    if len(sys.argv) > 1 and sys.argv[1] == 'atlas':
        build_atlas()
        if len(sys.argv) > 2 and sys.argv[2] == 'crops':
            crops()
