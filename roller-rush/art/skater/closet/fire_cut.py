import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet.army_cut import cargo_pocket
from closet.bow import puffed
from closet.diver_cut import vent_covers
from closet.uniform import remove_skin_under_shorts
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import hold_waist, join_thighs, stiffen

# High-waisted turnout trousers, an open cuff above the boot, and a cropped tee that leaves a span of midriff bare.
WAIST_TOP = 1.055
CUFF_HEM = tailor.BOOT_TOP + 0.022
TOP_HEM = WAIST_TOP + 0.060
KNEE = 0.48
# Where the braces cross on her back, well clear of the ponytail.
CROSS_HEIGHT = 1.045
BRACE_HALF = 0.0175
# How far the straight leg widens below the crotch, and the extra flare right at the open cuff.
ROOM, CUFF_FLARE = 0.030, 0.012
# Share of that on the inside of each leg, where the cuffs would touch and stick to each other.
ROOM_INSIDE = 0.25
# Above the upper reflective band.
POCKET_BOTTOM = 0.645
# The eight ribs of the crown, and the shape of the brim's long tail behind her.
SEAM_COUNT = 8
NARROW, TAIL_WIDTH, TAIL_SPREAD, TAIL_DROP = 0.024, 0.072, 0.85, 0.095
# The axe hangs from this height, this far behind the middle of her body.
AXE_TOP, AXE_BACK, AXE_LENGTH = 1.010, 0.045, 0.29


def loosen_legs(co: np.ndarray) -> np.ndarray:
    """Hugs the hips and seat, then opens into a straight, roomy leg below the crotch, with extra flare at the open cuff."""
    knee, ankle = np.array(rig.joints()['shinL'][1]), np.array(rig.joints()['footL'][1])
    out = co.copy()
    for sign in (1, -1):
        leg = (co[:, 0] * sign > 0) & (co[:, 2] < tailor.CROTCH)
        x, y, z = co[leg].T
        room = rig.smoothstep(tailor.CROTCH, tailor.CROTCH - 0.30, z)
        cuff = rig.smoothstep(0.26, CUFF_HEM, z)
        t = np.clip((knee[2] - z) / max(knee[2] - ankle[2], 1e-6), 0, 1)
        centre = (knee[:2] + np.outer(t, ankle[:2] - knee[:2])) * [sign, 1]
        offset = np.stack([x, y], 1) - centre
        radius = np.linalg.norm(offset, axis=1)
        way = offset / np.clip(radius, 1e-6, None)[:, None]
        widen = (room * ROOM + cuff * CUFF_FLARE) * (ROOM_INSIDE + (1 - ROOM_INSIDE) * rig.smoothstep(-0.5, 0.3, way[:, 0] * sign))
        out[leg, :2] = centre + way * (radius + widen)[:, None]
    return out


def trousers_and_boots() -> tuple[list[bpy.types.Object], list[bpy.types.Object]]:
    """Close over the hips and seat, with a roomy straight leg and an open cuff that clears the boot."""
    body = bpy.data.objects['body']
    join_thighs(body)
    hold_waist(WAIST_TOP)
    pants = tailor.fitted('turnoutPants', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(WAIST_TOP), tailor.above(CUFF_HEM)], 0.0078,
                          reshape=loosen_legs, hips=0.016, legs=0.014, hem=0.30, slack=0.024, bending=6.0, frames=20)
    edges = [tailor.tape('waistband' if loop[:, 2].mean() > 0.9 else 'cuffHem', 'trousers', loop, tailor.UP,
                         0.022 if loop[:, 2].mean() > 0.9 else 0.018, 0.0032) for loop in tailor.loops(pants)]
    boots = tailor.under_flares(gear.skate(), CUFF_HEM)
    tailor.drape_over_boots(pants, boots)
    return [pants, *sewn_to(pants, edges)], boots


def crop_top() -> list[bpy.types.Object]:
    """A close-fitting short-sleeved tee, cropped to leave a span of midriff above the high waistband."""
    top = tailor.fitted('turnoutTee', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(TOP_HEM)], 0.0046,
                        opening=tailor.short_sleeves, hips=0.010, slack=0.012, bending=6.0, frames=16)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.1:
            edges.append(tailor.tape('sleeveHem', 'ribbon', loop, tailor.arm_axis(loop), 0.015, 0.0028))
        elif middle[2] < TOP_HEM + 0.02:
            edges.append(tailor.tape('hem', 'collar', loop, tailor.UP, 0.012, 0.0032))
        else:
            edges.append(tailor.tape('neck', 'collar', loop, np.array([0, -0.35, 0.94]), 0.012, 0.0032))
    return [top, *sewn_to(top, edges)]


def front_point(tree: BVHTree, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = tree.ray_cast(Vector((x, -0.4, z)), Vector((0, 1, 0)))
    return (np.array(hit), np.array(normal)) if hit is not None else (np.array([x, -0.05, z]), np.array([0, -1.0, 0]))


def back_point(tree: BVHTree, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = tree.ray_cast(Vector((x, 0.4, z)), Vector((0, -1, 0)))
    return (np.array(hit), np.array(normal)) if hit is not None else (np.array([x, 0.05, z]), np.array([0, 1.0, 0]))


def brace_strap(tree: BVHTree, points: list[tuple[float, float, float]], half: float) -> bpy.types.Object:
    """A flat strap that hugs whatever lies outermost along its path, the tee or the trousers where they cover her, skin where they do not."""
    path = parts.spline(np.array(points), 64)
    hits, normals = [], []
    for x, y, z in path:
        centre = np.array([0.0, 0.015, z])
        out = np.array([x, y, 0.0]) - centre
        out[2] = 0.0
        out /= max(np.linalg.norm(out), 1e-6)
        start = centre + out * 0.32
        hit, normal, _, _ = tree.ray_cast(Vector(start), Vector(-out), 0.45)
        if hit is None:
            hit, normal = Vector((x, y, z)), Vector((out[0], out[1], 0.0))
        hits.append(np.array(hit))
        normals.append(np.array(normal))
    hits, normals = np.array(hits), np.array(normals)
    hits[1:-1] = hits[1:-1] * 0.5 + 0.25 * (hits[:-2] + hits[2:])
    hits = parts.clear(hits, tree, 0.0038)
    return parts.tube('brace', 'belt', hits + normals * 0.0030, half, 0.0018, normals, 8)


def brace_points(sign: float) -> list[tuple[float, float, float]]:
    """Front waistband, up over the shoulder, then down across the back (under the ponytail) to cross just above the waistband, clear of her hair, and clip on the other side."""
    return [
        (sign * 0.060, -0.085, WAIST_TOP + 0.006),
        (sign * 0.088, -0.028, 1.145),
        (sign * 0.100, 0.015, 1.280),
        (sign * 0.072, 0.090, 1.160),
        (sign * 0.034, 0.100, 1.080),
        (0.0, 0.098, CROSS_HEIGHT),
        (-sign * 0.058, 0.055, WAIST_TOP + 0.028),
        (-sign * 0.058, 0.040, WAIST_TOP + 0.006),
    ]


def braces(top: bpy.types.Object, pants: bpy.types.Object) -> list[bpy.types.Object]:
    """Wide braces that cross in an X on her back, with a buckle at the crossing and clips at the waistband. They lie on the tee and the trousers wherever those cover her."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, pants, body)
    lines = [brace_strap(tree, brace_points(sign), BRACE_HALF) for sign in (1.0, -1.0)]
    hit, normal, _, _ = tree.ray_cast(Vector((0, 0.5, CROSS_HEIGHT)), Vector((0, -1, 0)))
    point, out = (np.array(hit), np.array(normal)) if hit is not None else (np.array([0, 0.09, CROSS_HEIGHT]), np.array([0, 1.0, 0]))
    buckle = tailor.aim(tailor.boss('braceBuckle', 0.019, 0.019, 0.0062, 0.70, 24), point + out * 0.0035, out)
    clips = []
    for sign in (1.0, -1.0):
        clips.append(tailor.aim(tailor.boss('braceClip', 0.0085, 0.0125, 0.0038, steps=20), *front_point(tree, sign * 0.060, WAIST_TOP + 0.006)))
        clips.append(tailor.aim(tailor.boss('braceClip', 0.0085, 0.0125, 0.0038, steps=20), *back_point(tree, -sign * 0.058, WAIST_TOP + 0.006)))
    sewn_to(body, lines, 2)
    for obj in (buckle, *clips):
        sewn_to(body, [obj], 2)
        stiffen(obj)
    return [*lines, buckle, *clips]


def crown_seams() -> list[bpy.types.Object]:
    """Eight raised leather seams running from the crown down to the brim."""
    out = []
    for i in range(SEAM_COUNT):
        a = -np.pi / 2 + i * (2 * np.pi / SEAM_COUNT)
        t = np.linspace(0.03, 0.83, 16)
        path = np.array([gear.helmet_point(np.array(a), np.array(tt)) for tt in t])
        outward = path - gear.HELMET
        outward /= np.linalg.norm(outward, axis=1, keepdims=True)
        width = lambda s: 0.0022 + 0.0062 * np.sin(np.pi * np.clip(s / 0.92, 0, 1)) ** 0.6
        seam = parts.tube(f'crownSeam{i}', 'brass', path + outward * 0.0010, width, 0.0050, outward, 8, power=0.7)
        out.append(parts.rigid(seam, 'head'))
    return out


def brim_shape(turn: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """How far the brim reaches, and how far it droops, by azimuth (pi/2 is the back)."""
    centred = (turn - np.pi / 2 + np.pi) % (2 * np.pi) - np.pi
    tail = np.exp(-(centred / TAIL_SPREAD) ** 2)
    return NARROW + TAIL_WIDTH * tail, TAIL_DROP * tail ** 1.6


def fire_brim() -> tuple[bpy.types.Object, np.ndarray]:
    """A short peak in front, so her eyes stay clear, swept down into a long curved tail behind the crown."""
    turn = np.linspace(0, 2 * np.pi, 140, endpoint=False)
    foot = np.array([gear.helmet_point(np.array(a), np.array(0.86), -0.002) for a in turn])
    out = np.stack([np.cos(turn), np.sin(turn), np.zeros(len(turn))], 1)
    reach, droop = brim_shape(turn)
    profile = [(0.0, 0.0026), (0.3, 0.0024), (0.6, 0.0018), (0.88, 0.0009), (1.0, 0.0), (0.88, -0.0009), (0.6, -0.0018), (0.3, -0.0024), (0.0, -0.0026)]
    rows = [foot + out * (reach * share)[:, None] - tailor.UP * (droop * share ** 1.7)[:, None] + tailor.UP * thick for share, thick in profile]
    rim = foot + out * reach[:, None] - tailor.UP * droop[:, None]
    return parts.rigid(parts.grid('fireBrim', 'peak', np.array(rows), wrap=True), 'head'), rim


def round_profile(radius: float, steps: int = 10) -> list[tuple[float, float]]:
    a = np.linspace(0, 2 * np.pi, steps + 1)
    return list(zip(radius * np.cos(a), radius * np.sin(a)))


def brim_edge(rim: np.ndarray) -> bpy.types.Object:
    """A brass rolled edge following the brim all the way around, including its long tail."""
    return parts.rigid(parts.band('brimEdge', 'brass', rim, tailor.UP, round_profile(0.0020)), 'head')


def shield_outline(share: np.ndarray) -> np.ndarray:
    """Half-width of an upright shield badge: rounded shoulders, narrowing to a point at the foot."""
    shoulder = 0.80 + 0.20 * np.sin(np.pi * np.clip(share / 0.28, 0, 1))
    point = (1 - np.clip((share - 0.60) / 0.40, 0, 1)) ** 1.3
    return np.where(share < 0.60, shoulder, shoulder * point)


def shield_badge() -> bpy.types.Object:
    """An upright shield standing on the front of the shell, like a classic leather helmet's badge."""
    root = gear.helmet_point(np.array(-np.pi / 2), np.array(0.52), -0.0030)
    ahead = gear.helmet_point(np.array(-np.pi / 2), np.array(0.70)) - gear.helmet_point(np.array(-np.pi / 2), np.array(0.36))
    side = gear.helmet_point(np.array(-np.pi / 2 + 0.09), np.array(0.52)) - gear.helmet_point(np.array(-np.pi / 2 - 0.09), np.array(0.52))
    badge = puffed('shieldBadge', 'crest', root, ahead, side, 0.092, 0.042, 0.0105, shield_outline)
    return parts.rigid(badge, 'head')


def fire_axe(pants: bpy.types.Object) -> list[bpy.types.Object]:
    """A small fire axe in a loop behind her right hip, where neither her hand nor the ponytail hides it. It hangs straight, clear of the widest place of her hip."""
    tree = parts.surface_tree(pants)
    heights = AXE_TOP - AXE_LENGTH * np.linspace(0, 1, 12)
    hits = [tree.ray_cast(Vector((-0.34, AXE_BACK, z)), Vector((1, 0, 0)), 0.40)[0] for z in heights]
    # Further down her leg lies in front of it.
    side = min(hit[0] for hit in hits if hit) - 0.010
    path = np.array([[side, AXE_BACK, z] for z in heights])
    # Half outward and half back, so that the blade shows from behind and from the side.
    out, ahead = np.array([-0.71, -0.71, 0]), np.array([-0.71, 0.71, 0])
    handle = parts.tube('axeHandle', 'sheath', path, 0.0100, 0.0085, out, 10)
    loop = tailor.torus('axeLoop', 'clasp', path[2], np.array([0.02, 0, 1.0]), 0.0150, 0.0038, 0.0038, 24, 10)
    neck = path[0] - [0, 0, 0.022]
    blade = puffed('axeHead', 'horn', neck - ahead * 0.012, ahead, tailor.UP, 0.078, 0.040, 0.0090, blade_outline)
    pick = puffed('axePick', 'horn', neck, -ahead, tailor.UP, 0.046, 0.016, 0.0070, pick_outline)
    return [parts.rigid(obj, 'hips') for obj in (loop, handle, blade, pick)]


def blade_outline(share: np.ndarray) -> np.ndarray:
    """Half the height of the blade: narrow at the handle and widest at its edge."""
    return (0.42 + 0.58 * share ** 1.6) * np.where(share > 0.96, 0.92, 1.0)


def pick_outline(share: np.ndarray) -> np.ndarray:
    return 1 - 0.92 * share


def build() -> Clothes:
    without_jacket_and_shorts()
    top = crop_top()
    pants, boots = trousers_and_boots()
    brim, rim = fire_brim()
    helmet_pieces = [*crown_seams(), brim, brim_edge(rim), shield_badge()]
    strap_pieces = braces(top[0], pants[0])
    axe = fire_axe(pants[0])
    pockets = [obj for sign in (1.0, -1.0) for obj in cargo_pocket(pants[0], sign, POCKET_BOTTOM)]
    covers = vent_covers()
    for obj in covers:
        parts.label(obj, 'peak')
    clothes = Clothes([*top, *pants, *strap_pieces, *helmet_pieces, *(parts.rigid(obj, 'head') for obj in covers), *axe, *pockets], [*handwear(guards=False)], boots=boots, sealed=(rig.THIGH,))
    remove_skin_under_shorts(WAIST_TOP, CUFF_HEM)
    return clothes
