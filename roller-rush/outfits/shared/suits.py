import bpy
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

import garments as tailor
import parts
import rig
from dressing import sewn_to
from sew import borrow_weights, hold_waist, remove_skin, split_skin


def strap(tree: BVHTree, points: list[tuple[float, float, float]], half: float) -> bpy.types.Object:
    """A flat strap along a line on the body."""
    path, normals = on_skin(tree, parts.spline(np.array(points), 48), 0.0042)
    for _ in range(6):
        path[1:-1] = path[1:-1] * 0.5 + 0.25 * (path[:-2] + path[2:])
        path = parts.clear(path, tree, 0.0042)
    return parts.tube('harness', 'belt', path, half, 0.0016, normals, 8)


# Her crotch is at 0.846 m. Fabric much below that covers the inner thighs and turns the suit into shorts.
GUSSET_FRONT_Z, GUSSET_BACK_Z = 0.836, 0.815
HIP_Z = 0.972
GUSSET_X, HIP_X = 0.018, 0.130


def leg_line(x: np.ndarray, y: np.ndarray, hip: float = HIP_Z) -> np.ndarray:
    """Hem of the leg opening: a steep line from the gusset up to `hip` at her side, and a full seat behind."""
    outward = np.clip((np.abs(x) - GUSSET_X) / (HIP_X - GUSSET_X), 0, 1)
    front = GUSSET_FRONT_Z + (hip - GUSSET_FRONT_Z) * np.sin(outward * np.pi / 2)
    back = GUSSET_BACK_Z + (hip - GUSSET_BACK_Z) * rig.smoothstep(0.0, 1.0, outward)
    toward_back = rig.smoothstep(-0.03, 0.03, y)
    return front * (1 - toward_back) + back * toward_back


def sweetheart(co: np.ndarray) -> np.ndarray:
    """Positive below the upper edge: a heart line well above the bust, and straight across the back."""
    x, y, z = co.T
    front = rig.smoothstep(0.03, -0.04, y)
    lobe = np.exp(-((np.abs(x) - 0.062) / 0.036) ** 2)
    return 1.214 + front * 0.030 * lobe - z


STRAP, STRAP_LIFT = 0.0036, 0.0032
BRIEF_TOP = 0.940
# How far skin reaches under the legs of the briefs, and under their waist, where both are fixed to the hips. More would show through in a crouch.
LEG_MARGIN, WAIST_MARGIN = 0.022, 0.004


def top_edges(co: np.ndarray) -> np.ndarray:
    """Two full cups with a dip between them, on a band that is narrow behind."""
    x, y, z = co.T
    front = rig.smoothstep(0.03, -0.035, y)
    upper = (1.182 + 0.060 * np.exp(-((np.abs(x) - 0.061) / 0.034) ** 2)) * front + 1.146 * (1 - front)
    return np.minimum(upper - z, z - 1.104)


def brief_legs(co: np.ndarray) -> np.ndarray:
    side, behind = rig.smoothstep(0.018, 0.125, np.abs(co[:, 0])), rig.smoothstep(-0.02, 0.05, co[:, 1])
    # Her crotch is at 0.846 m. The front has to end below it, or no fabric joins the front to the back.
    low = 0.836 - 0.046 * behind
    # Behind it reaches further out over the seat, which moves the most when she bends.
    high = 0.893 - 0.030 * behind
    return co[:, 2] - (low + (high - low) * side)


def brief_edges(co: np.ndarray) -> np.ndarray:
    return np.minimum(BRIEF_TOP - co[:, 2], brief_legs(co))


def bikini() -> tuple[list[bpy.types.Object], list[bpy.types.Object]]:
    hold_waist(BRIEF_TOP)
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0036, opening=top_edges, frames=0)
    brief = tailor.fitted('brief', 'suit', (rig.BELLY, rig.THIGH), [], 0.0034, opening=brief_edges, frames=0)
    edges = []
    for cloth in (top, brief):
        for loop in tailor.loops(cloth):
            middle = loop.mean(0)
            axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
            edges += sewn_to(cloth, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    return [top, brief], edges


def remove_skin_under_briefs() -> None:
    # Whole faces would reach over the edge of the cloth and leave gaps there.
    split_skin(BRIEF_TOP - WAIST_MARGIN)
    remove_skin(lambda co: np.minimum(BRIEF_TOP - co[:, 2] - WAIST_MARGIN, brief_legs(co) - LEG_MARGIN))


def on_skin(tree: BVHTree, points: np.ndarray, away: float) -> tuple[np.ndarray, np.ndarray]:
    """The nearest points of the skin, lifted off it, and the way it faces there."""
    hits = [tree.find_nearest(Vector(point)) for point in points]
    normals = np.array([hit[1] for hit in hits])
    return np.array([hit[0] for hit in hits]) + normals * away, normals


def straps() -> list[bpy.types.Object]:
    """From the top of each cup past the side of the neck to the nape, where they are tied."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    out = []
    for sign in (1.0, -1.0):
        guide = parts.spline(np.array([[0.062, -0.12, 1.236], [0.063, -0.11, 1.262], [0.060, -0.07, 1.296], [0.054, -0.02, 1.322], [0.040, 0.030, 1.332], [0.012, 0.060, 1.330]]) * [sign, 1, 1], 72)
        path, normals = on_skin(tree, guide, STRAP_LIFT)
        # Smoothing cuts the corner over the shoulder, so the strap is put back on top of the skin every time.
        for _ in range(8):
            path[1:-1] = path[1:-1] * 0.5 + 0.25 * (path[:-2] + path[2:])
            path = parts.clear(path, tree, STRAP_LIFT)
        strap = parts.tube('strap', 'collar', path, STRAP, 0.0013, normals, 8)
        out.append(strap)
    nape, _ = on_skin(tree, np.array([[0.0, 0.08, 1.330]]), 0.006)
    out.append(tailor.torus('knot', 'collar', nape[0], np.array([1.0, 0, 0]), 0.0048, 0.0042, 0.0, 14, 10))
    for sign in (1.0, -1.0):
        fall = nape[0] + np.array([[0, 0, 0], [sign * 0.010, 0.010, -0.014], [sign * 0.017, 0.014, -0.042], [sign * 0.014, 0.012, -0.072]])
        out.append(parts.tube('end', 'collar', parts.spline(fall, 14), STRAP, 0.0012, np.array([0, 1.0, 0]), 6))
    for obj in out:
        borrow_weights(obj, [body])
    return out


def bra_opening(co: np.ndarray) -> np.ndarray:
    """A round neckline in front, and narrow between the shoulder blades."""
    x, y, z = np.abs(co[:, 0]), co[:, 1], co[:, 2]
    scoop = np.where(y < -0.02, np.maximum(1.198 + 3.2 * np.clip(x, 0, 1) ** 1.7 - z, x - 0.066), 1.0)
    racer = np.where(y > 0.03, 0.050 + 0.75 * np.clip(1.175 - z, 0, 1) + 1.1 * np.clip(z - 1.250, 0, 1) - x, 1.0)
    return np.minimum(np.minimum(scoop, racer), tailor.armhole(co, 0.106, 0.092))


def crossed_front(co: np.ndarray) -> np.ndarray:
    """Without sleeves, open in a V in front."""
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.60 * (co[:, 2] - 1.205), 0.050), 1.0)
    return np.minimum(neck, tailor.armhole(co, 0.112, 0.094))


def kimono_top() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('kimonoTop', 'coat', tailor.TORSO, [tailor.above(0.962)], 0.0062, opening=crossed_front, hips=0.012, slack=0.004, bending=12.0, frames=18)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < 1.05:
            continue
        axis = np.array([np.sign(middle[0]) * 0.93, 0, 0.36]) if abs(middle[0]) > 0.05 else np.array([0, -0.35, 0.94])
        edges.append(tailor.tape('edge', 'lining', loop, axis, 0.010))
    return top, edges
