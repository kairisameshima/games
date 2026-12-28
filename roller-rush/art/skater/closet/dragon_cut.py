import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import cloth_tools as cut
import garments as tailor
import gear
import parts
import rig
import trims
from outfits import Clothes, sewn_to, without_jacket_and_shorts
from sew import blend, borrow_weights

# The dress is closed down to the hips. Below, a front and a back panel hang free, with slits up both sides.
HIP = 0.925
PANEL_ROWS, PANEL_COLUMNS, PANEL_LINKS = 26, 25, 5
# Rows lie closer together at the top, where the panel rises off the dress.
PANEL_SHARES = np.linspace(0, 1, PANEL_ROWS) ** 1.5
# The panels begin a little above the hem, so that no gap opens between them.
OVERLAP = 0.030
# Room between the dress and a panel: where the panel begins, and from the hem of the dress on down, above its piping.
PANEL_TOP_GAP, PANEL_GAP = 0.0010, 0.0058
# Width of the band of cloth that goes round the neck and holds the front and the back together.
NECKBAND = 0.017
STOCKING_TOP = 0.668
BUN_RADIUS = 0.043
TASSEL_LENGTH = 0.15

Bones = dict[str, tuple[str, Vector, Vector]]


def teardrop(co: np.ndarray, top: float, low: float, half: float) -> np.ndarray:
    """Positive outside a drop with its point at the top."""
    share = np.clip((top - co[:, 2]) / (top - low), 0, 1)
    return np.abs(co[:, 0]) - half * 1.3 * np.sin(np.pi * share ** 1.4) ** 0.9


def opening(co: np.ndarray) -> np.ndarray:
    """Bare shoulders, a small drop below the collar, and a long one between the shoulder blades."""
    front = np.where(co[:, 1] < -0.02, teardrop(co, 1.284, 1.216, 0.020), 1.0)
    behind = np.where(co[:, 1] > 0.02, teardrop(co, 1.290, 1.085, 0.040), 1.0)
    return np.minimum(np.minimum(tailor.armhole(co, 0.088, 0.022), front), behind)


class Halter:
    """The opening above, with a closed band around the neck."""

    def __init__(self) -> None:
        torso = cut.cut_from_body('torso', tailor.TORSO, [])
        line = parts.resample(tailor.neckline(torso), 160, 0)
        self.neck = KDTree(len(line))
        for i, point in enumerate(line):
            self.neck.insert(Vector(point), i)
        self.neck.balance()
        bpy.data.objects.remove(torso)

    def __call__(self, co: np.ndarray) -> np.ndarray:
        away = np.array([self.neck.find(Vector(point))[2] for point in co])
        return np.maximum(opening(co), NECKBAND - away)


def dress() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    # The sides of the hips count as thighs.
    cloth = tailor.fitted('qipao', 'coat', (*tailor.TORSO, rig.THIGH), [tailor.above(HIP)], 0.0052, opening=Halter(), hips=0.006, slack=0.012, bending=7.0, frames=20)
    collar = trims.stand_collar(tailor.neckline(cloth), 'collar', [(a * 0.94, b * 0.94) for a, b in trims.COLLAR])
    edges = []
    for loop in tailor.loops(cloth):
        middle = loop.mean(0)
        if middle[2] > 1.29 and abs(middle[0]) < 0.03:
            continue
        axis = tailor.UP if middle[2] < 1.0 else np.array([np.sign(middle[0]) * 0.93, 0, 0.36]) if abs(middle[0]) > 0.03 else np.array([0, np.sign(middle[1]), 0.0])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.0075, 0.0030, 96))
    return cloth, [collar, *edges]


def taut(across: np.ndarray, reach: np.ndarray) -> np.ndarray:
    """Cloth stretched over what sticks out: it does not follow the hollow between two legs."""
    hull: list[int] = []
    for i in range(len(across)):
        while len(hull) > 1 and (reach[hull[-1]] - reach[hull[-2]]) * (across[i] - across[hull[-2]]) <= (reach[i] - reach[hull[-2]]) * (across[hull[-1]] - across[hull[-2]]):
            hull.pop()
        hull.append(i)
    return np.interp(across, across[hull], reach[hull])


def panel_rows(dress_cloth: bpy.types.Object, sign: float, half_top: float, half_hem: float, hem: float) -> np.ndarray:
    """Rows of points that lie on the dress and fall straight down from the widest point of the hip. `sign` is -1 in front."""
    tree = parts.surface_tree(bpy.data.objects['body'], dress_cloth)
    top = HIP + OVERLAP
    across, before, rows = np.linspace(-1, 1, PANEL_COLUMNS), None, []
    for share in PANEL_SHARES:
        z = top - (top - hem) * share
        x = across * (half_top + (half_hem - half_top) * share)
        hits = [tree.ray_cast(Vector((each, sign * 0.6, z)), Vector((0, -sign, 0)))[0] for each in x]
        reach = np.array([hit.y * sign if hit else np.nan for hit in hits])
        reach = np.interp(x, x[~np.isnan(reach)], reach[~np.isnan(reach)]) if not np.isnan(reach).all() else before
        reach = taut(x, reach)
        before = reach if before is None else np.maximum(reach, before - 0.0008)
        # The lower corners are rounded.
        corner = 0.030 * np.clip((np.abs(across) - 0.80) / 0.20, 0, 1) ** 2 * share ** 6
        gap = PANEL_TOP_GAP + (PANEL_GAP - PANEL_TOP_GAP) * rig.smoothstep(HIP + OVERLAP, HIP + 0.006, np.array(z))
        rows.append(np.stack([x, sign * (before + gap + 0.010 * share), z + corner], 1))
    return np.array(rows)


def panel(dress_cloth: bpy.types.Object, name: str, sign: float, half_top: float, half_hem: float, hem: float) -> tuple[list[bpy.types.Object], Bones]:
    """One hanging panel with a lining and a golden edge, on two chains of bones side by side."""
    rows = panel_rows(dress_cloth, sign, half_top, half_hem, hem)
    cloth = parts.grid(name, 'coat', rows, flip=sign < 0)
    lining = parts.grid(name + 'Lining', 'lining', rows - np.outer(np.minimum(PANEL_SHARES * 0.06, 0.0035), [0, sign, 0])[:, None], flip=sign > 0)
    share, across = np.repeat(PANEL_SHARES, PANEL_COLUMNS), np.tile(np.linspace(-1, 1, PANEL_COLUMNS), PANEL_ROWS)
    root = 0.12
    levels = np.linspace(root, 1, PANEL_LINKS + 1)
    names, bones, tables = [], {}, []
    for side, column, weight in (('L', round(PANEL_COLUMNS * 0.75), rig.smoothstep(-0.4, 0.4, across)), ('R', round(PANEL_COLUMNS * 0.25) - 1, rig.smoothstep(0.4, -0.4, across))):
        nodes = np.stack([np.interp(levels, PANEL_SHARES, rows[:, column, axis]) for axis in range(3)], 1)
        links = [f'flapHips_{name}{side}_{i + 1}' for i in range(PANEL_LINKS)]
        for i, link in enumerate(links):
            bones[link] = ('hips' if i == 0 else links[i - 1], Vector(nodes[i]), Vector(nodes[i + 1]))
        at = np.clip((share - root) / (1 - root) * PANEL_LINKS - 0.5, 0, PANEL_LINKS - 1)
        tables.append(np.stack([np.clip(1 - np.abs(at - i), 0, 1) * weight for i in range(PANEL_LINKS)], 1))
        names += links
    held = rig.smoothstep(root + 0.06, root - 0.05, share)
    for obj in (cloth, lining):
        # Its top moves with the dress, so that neither comes through the other.
        borrow_weights(obj, [dress_cloth])
        table = np.column_stack([np.hstack(tables) * (1 - held)[:, None], rig.weights(obj) * held[:, None]])
        rig.assign(obj, [*names, *(g.name for g in obj.vertex_groups)], table)
        tailor.mark_loose(obj, 0.6 * rig.smoothstep(root, 1.0, share))
    edge = np.vstack([rows[:, 0], rows[-1, 1:-1], rows[::-1, -1]])
    cord = parts.tube(name + 'Edge', 'collar', edge, 0.0032, 0.0032, np.array([0, 0, 1.0]), 8)
    sewn_to(cloth, [cord], 0)
    return [cloth, lining, cord], bones


def bun(sign: float) -> bpy.types.Object:
    centre = gear.helmet_point(np.array(0.95 if sign > 0 else np.pi - 0.95), np.array(0.56))
    turn = np.linspace(0, np.pi, 19)
    return parts.rigid(gear.revolve('bun', 'mask', [(BUN_RADIUS * np.sin(a), -BUN_RADIUS * 0.92 * np.cos(a)) for a in turn], tuple(centre), 'Z', 32), 'head')


def tassel(sign: float) -> tuple[bpy.types.Object, Bones]:
    """A red silk cord with a fringe, hanging from a bun."""
    side = 'L' if sign > 0 else 'R'
    root = gear.helmet_point(np.array(0.95 if sign > 0 else np.pi - 0.95), np.array(0.56)) - [0, -0.010, BUN_RADIUS * 0.8]
    way = np.array([0.10 * sign, 0.34, -1.0]) / np.linalg.norm([0.10, 0.34, 1.0])
    pieces = [parts.tube('cord', 'ribbon', root + np.outer(np.linspace(0, 0.62, 12) * TASSEL_LENGTH, way), 0.0032, 0.0032, np.array([1.0, 0, 0]), 8)]
    head = root + way * TASSEL_LENGTH * 0.62
    pieces.append(parts.tube('knot', 'ribbon', head + np.outer(np.linspace(-0.010, 0.012, 9), way), lambda t: 0.0095 * np.sin(np.pi * np.clip(t, 0.06, 0.94)) ** 0.6, lambda t: 0.0095 * np.sin(np.pi * np.clip(t, 0.06, 0.94)) ** 0.6,
                             np.array([1.0, 0, 0]), 12))
    for i in range(14):
        angle, out = i * 2.39996, 0.0015 + 0.0075 * np.sqrt((i + 0.5) / 14)
        share = np.linspace(0, 1, 7)
        spread = np.outer(out * (0.55 + 0.75 * share), [np.cos(angle), np.sin(angle), 0])
        pieces.append(parts.tube('strand', 'ribbon', head + np.outer(0.010 + share * TASSEL_LENGTH * 0.40, way) + spread, 0.0024, 0.0024, np.array([1.0, 0, 0]), 5))
    obj = parts.join('tassel' + side, pieces)
    names = [f'ribbonHead_tassel{side}_{i + 1}' for i in range(3)]
    along = np.clip((rig.positions(obj.data) - root) @ way / TASSEL_LENGTH, 0, 1) * 3 - 0.5
    rig.assign(obj, names, np.stack([np.clip(1 - np.abs(np.clip(along, 0, 2) - i), 0, 1) for i in range(3)], 1))
    nodes = [Vector(root + way * TASSEL_LENGTH * i / 3) for i in range(4)]
    return obj, {name: ('head' if i == 0 else names[i - 1], nodes[i], nodes[i + 1]) for i, name in enumerate(names)}


def hairpin() -> bpy.types.Object:
    """A long golden pin through her left bun, with a pearl on its end."""
    centre = gear.helmet_point(np.array(0.95), np.array(0.56))
    way = np.array([0.80, 0.10, 0.58]) / np.linalg.norm([0.80, 0.10, 0.58])
    path = centre + np.outer(np.linspace(-0.085, 0.085, 8), way)
    pearl = gear.revolve('pearl', 'clasp', [(0.0072 * np.sin(a), -0.0072 * np.cos(a)) for a in np.linspace(0, np.pi, 11)], tuple(path[-1]), 'Z', 14)
    return parts.rigid(parts.join('hairpin', [parts.tube('pin', 'clasp', path, 0.0024, 0.0024, np.array([0, 1.0, 0]), 8), pearl]), 'head')


def bangle(joint: str, end: str, share: float, half: float, thick: float, shares: dict[str, float]) -> bpy.types.Object:
    bones = rig.joints()
    a, b = np.array(bones[joint][1]), np.array(bones[end][2])
    axis = (b - a) / np.linalg.norm(b - a)
    side = np.array([0, 1.0, 0])
    ring = trims.around(parts.surface_tree(bpy.data.objects['body']), a + (b - a) * share, side, np.cross(axis, side), 48, 0.045)
    band = parts.band('bangle', 'clasp', ring, axis, [(-0.0015, -half), (thick * 0.7, -half * 0.94), (thick, -half * 0.5), (thick, half * 0.5), (thick * 0.7, half * 0.94), (-0.0015, half)])
    blend(band, shares)
    return band


def build() -> Clothes:
    without_jacket_and_shorts()
    cloth, edges = dress()
    sewn_to(cloth, edges)
    front, front_bones = panel(cloth, 'front', -1.0, 0.118, 0.128, 0.600)
    behind, behind_bones = panel(cloth, 'behind', 1.0, 0.128, 0.150, 0.520)
    shorts = tailor.fitted('shorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(0.960), tailor.above(0.790)], 0.0026, frames=0)
    stockings = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(STOCKING_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = sewn_to(stockings, [tailor.tape('stockingBand', 'collar', loop, tailor.UP, 0.016, 0.0028) for loop in tailor.loops(stockings) if loop[:, 2].mean() > 0.5])
    left_tassel, left_bones = tassel(1.0)
    right_tassel, right_bones = tassel(-1.0)
    bangles = [bangle('armL', 'armTwistL', 0.62, 0.015, 0.0055, {'armL': 0.55, 'armTwistL': 0.45}), *(bangle('foreTwistL', 'foreTwistL', at, 0.0036, 0.0030, {'foreTwistL': 1.0}) for at in (0.62, 0.74, 0.86))]
    return Clothes([cloth, *edges, *front, *behind, shorts, bun(1.0), bun(-1.0), left_tassel, right_tassel, hairpin()], [stockings, *cuffs, *bangles],
                   {**front_bones, **behind_bones, **left_bones, **right_bones}, swinging=[*front, *behind, left_tassel, right_tassel], sealed=(rig.BELLY,))
