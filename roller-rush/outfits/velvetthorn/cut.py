"""Velvet Thorn: a boned velvet teddy with crossed back lacing and a pleated rosette."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.bow import bow_wing
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.uniform import high_cut_suit, stockings

SIDE_TOP_Z = 1.232
CUP_PEAK_Z = 1.262
NOTCH_Z = 1.196
PEAK_X = 0.066
TEDDY_HIP_Z = 0.984
ARMHOLE_X = 0.115


def sweetheart_bodice(co: np.ndarray) -> np.ndarray:
    """Top edge: two cups standing high and close under her arms, over a deep notch at the centre, and a
    tall, almost straight corset line at her sides and back."""
    x, y, z = co.T
    ax = np.abs(x)
    front = rig.smoothstep(0.035, -0.045, y)
    cup = np.exp(-((ax - PEAK_X) / 0.040) ** 2)
    notch = np.exp(-(ax / 0.023) ** 2)
    top = SIDE_TOP_Z + front * ((CUP_PEAK_Z - SIDE_TOP_Z) * cup - (SIDE_TOP_Z - NOTCH_Z) * notch)
    return np.minimum(top - z, tailor.armhole(co, ARMHOLE_X))


LACE_TOP_Z, LACE_BOTTOM_Z = 1.205, 0.978
LACE_LEVELS = 11
LACE_HALF_W = 0.0195
RIBBON_HALF, RIBBON_THICK = 0.0058, 0.0017
BOW_Z = LACE_BOTTOM_Z - 0.022


def back_point(tree, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = tree.ray_cast(Vector((x, 0.5, z)), Vector((0, -1, 0)))
    return np.array(hit), np.array(normal)


def back_lacing(suit: bpy.types.Object) -> tuple[list[bpy.types.Object], list[bpy.types.Object], tailor.Bones]:
    """Follow the curve of the back at every crossing, not just at the eyelets."""
    tree = parts.surface_tree(suit)
    rigid_pieces = []
    steps = 6
    levels = np.linspace(LACE_TOP_Z, LACE_BOTTOM_Z, (LACE_LEVELS - 1) * steps + 1)
    for sign in (-1, 1):
        points, normals = [], []
        for i, z in enumerate(levels):
            x = sign * LACE_HALF_W * (1 - 2 * abs((i / steps + 1) % 2 - 1))
            point, normal = back_point(tree, x, z)
            points.append(point + normal * (RIBBON_THICK + (sign + 1) * 0.001))
            normals.append(normal)
            if i % steps == 0:
                rigid_pieces.append(gear.eyelet(points[-1], normal))
        rigid_pieces.append(parts.tube('corsetRibbon', 'ribbon', np.array(points), RIBBON_HALF, RIBBON_THICK, np.array(normals), 8))

    knot_centre, knot_normal = back_point(tree, 0.0, BOW_Z)
    side = np.array([1.0, 0, 0])
    wings = [bow_wing(f'laceBow{tag}', knot_centre + knot_normal * RIBBON_THICK, side * sign, np.cross(knot_normal, side), knot_normal, 0.044, 0.030, 0.0075)
             for tag, sign in (('L', 1), ('R', -1))]
    knot = tailor.aim(tailor.boss('laceKnot', 0.0095, 0.011, 0.009, 0.8, 24), knot_centre + knot_normal * 0.007, knot_normal)
    for piece in wings:
        parts.label(piece, 'ribbon')
    rigid_pieces.extend([knot, *wings])

    bones = {}
    tails = []
    for tag, sign, length in (('L', 1, 0.15), ('R', -1, 0.19)):
        root = knot_centre + knot_normal * 0.005
        way = np.array([sign * 0.30, 0.78, -0.55])
        way /= np.linalg.norm(way)
        share = np.linspace(0, 1, 18)
        path = root + np.outer(share * length, way) + np.outer(np.sin(share * np.pi) * 0.007, side * sign)
        tail = parts.tube(f'laceTail{tag}', 'ribbon', path, lambda t: RIBBON_HALF * 1.3 * (1 - 0.3 * t), RIBBON_THICK, knot_normal, 8)
        names = [f'ribbonHips_lace{tag}_{i}' for i in (1, 2)]
        bones.update(chain_bones(names, 'hips', path))
        chain_weights(tail, path, names)
        tails.append(tail)
    return rigid_pieces, tails, bones


# --- Dramatic side rosette fascinator: pleated ribbon loops around a gold button, a few bare black
# thorns at its foot, and two short ribbon tails that sway against her neck. ---

FASCINATOR_AZIMUTH, FASCINATOR_SHARE = np.radians(-41), 0.58
ROSE_SIZE = 0.064
THORN_COUNT = 4


def rosette(root: np.ndarray, face: np.ndarray) -> tuple[bpy.types.Object, bpy.types.Object]:
    """Three rings of pleated ribbon loops, each creased sharply down the middle instead of curving like
    a real petal, around a domed gold button."""
    face = face / np.linalg.norm(face)
    side = np.cross(tailor.UP, face)
    side /= np.linalg.norm(side)
    up = np.cross(face, side)
    rise, across = np.linspace(0, 1, 7), np.linspace(-1, 1, 9)
    loops = []
    for ring, (count, foot, tip, tall) in enumerate(((6, 0.10, 0.42, 0.56), (7, 0.26, 0.70, 0.46), (8, 0.42, 1.0, 0.30))):
        for k in range(count):
            middle = 2 * np.pi * (k + 0.4 * ring) / count
            angle = middle + across * np.pi / count * 1.15
            radius = ROSE_SIZE * (foot + (tip - foot) * rise[:, None] ** 1.3 + 0.024 * across[None, :] - 0.09 * rise[:, None] * across[None, :] ** 4)
            crease = 1 - 0.22 * np.exp(-(across[None, :] / 0.4) ** 2) * rise[:, None]
            height = ROSE_SIZE * tall * np.sin(rise[:, None] * np.pi * 0.60) * crease
            loops.append(parts.grid('loop', 'ribbon', root + (radius * np.cos(angle))[..., None] * side + (radius * np.sin(angle))[..., None] * up + height[..., None] * face))
    button = tailor.aim(tailor.boss('rosetteButton', ROSE_SIZE * 0.17, ROSE_SIZE * 0.17, ROSE_SIZE * 0.18, 0.8, 24), root + face * ROSE_SIZE * 0.34, face)
    return parts.join('rosette', loops), button


def thorn_sprig(root: np.ndarray, face: np.ndarray) -> bpy.types.Object:
    """A few bare black thorns tucked at the foot of the rosette."""
    face = face / np.linalg.norm(face)
    side = np.cross(tailor.UP, face)
    side /= np.linalg.norm(side)
    up = np.cross(face, side)
    spikes = []
    for i in range(THORN_COUNT):
        angle = np.radians(-40 + 32 * i)
        way = np.cos(angle) * side + np.sin(angle) * up
        base = root + way * (ROSE_SIZE * 0.63)
        spikes.append(tailor.spike(base, way, 0.005, 0.035 + 0.015 * (i % 2)))
    return parts.join('thornSprig', spikes)


def fascinator() -> tuple[list[bpy.types.Object], list[bpy.types.Object], tailor.Bones]:
    root = gear.helmet_point(np.array(FASCINATOR_AZIMUTH), np.array(FASCINATOR_SHARE), -0.004)
    face = root - gear.HELMET
    unit_face = face / np.linalg.norm(face)
    bloom = rosette(root, face)
    sprig = thorn_sprig(root + unit_face * 0.004, face)
    rigid = [parts.rigid(obj, 'head') for obj in (*bloom, sprig)]

    side = np.cross(tailor.UP, unit_face)
    side /= np.linalg.norm(side)
    down = np.array([0, 0, -1.0])
    tails, bones = [], {}
    for tag, sign, length in (('L', -1, 0.085), ('R', 1, 0.065)):
        share = np.linspace(0, 1, 10)
        path = root + np.outer(share * length, down) + np.outer(0.012 * np.sin(share * np.pi) * sign, side)
        tail = parts.tube(f'fascinatorTail{tag}', 'ribbon', path, lambda t: 0.0048 * (1 - 0.3 * t), 0.0014, side, 8)
        names = [f'ribbonHead_fasc{tag}_{i}' for i in (1, 2)]
        bones.update(chain_bones(names, 'head', path))
        chain_weights(tail, path, names)
        tails.append(tail)
    return rigid, tails, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    suit, edges = high_cut_suit(sweetheart_bodice, hip=TEDDY_HIP_Z)
    lace_rigid, lace_tails, lace_bones = back_lacing(suit)
    fascinator_rigid, fascinator_tails, fascinator_bones = fascinator()
    gloves, bands = long_gloves()
    sewn_to(gloves, bands)
    bones = {**lace_bones, **fascinator_bones}
    whole = [suit, *edges, *sewn_to(suit, lace_rigid), *lace_tails, *fascinator_rigid, *fascinator_tails]
    left = [*stockings('collar'), gloves, *bands, *handwear(guards=False)]
    return Clothes(whole, left, bones, swinging=[*lace_tails, *fascinator_tails])
