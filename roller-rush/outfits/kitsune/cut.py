import bpy
import numpy as np
from mathutils import Vector
from mathutils.kdtree import KDTree

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import back_bow
from outfits.shared.headwear import helmet_normal
from outfits.shared.jewellery import collar_with_bell
from outfits.shared.suits import kimono_top
from sew import join_thighs, settle_waist, slim_under_skirt

UP = np.array([0, 0, 1.0])
# The sash hides where the top ends and the skirt begins.
SASH = 0.084
# Share of the upper arm that stays bare, and how much wider the sleeve is at the wrist.
SLEEVE_TOP, SLEEVE_END = 0.40, 0.90
SOCK_TOP = 0.668


def trumpet(co: np.ndarray) -> np.ndarray:
    """Opens the left sleeve on the way to the wrist, most of all on its lower side."""
    bones = rig.joints()
    shoulder, elbow, wrist = (np.array(bones[name][1]) for name in ('armL', 'foreL', 'handL'))
    upper, lower = np.linalg.norm(elbow - shoulder), np.linalg.norm(wrist - elbow)
    before, beyond = (co - elbow) @ ((elbow - shoulder) / upper), np.maximum((co - elbow) @ ((wrist - elbow) / lower), 0)
    above = before < 0
    middle = elbow + np.where(above[:, None], np.outer(before, (elbow - shoulder) / upper), np.outer(beyond, (wrist - elbow) / lower))
    reached = upper + np.where(above, before, beyond)
    share = np.clip((reached - SLEEVE_TOP * upper) / (upper * (1 - SLEEVE_TOP) + lower * SLEEVE_END), 0, 1)
    length = np.linalg.norm(co - middle, axis=1, keepdims=True)
    way = (co - middle) / np.maximum(length, 1e-6)
    out = middle + way * (length + (0.008 + 0.046 * share ** 1.3)[:, None])
    out[:, 2] -= 0.052 * share ** 1.6 * np.clip(-way[:, 2], 0, 1)
    return out


def loose_sleeves() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """Sleeves of their own, held above the elbow by a red band."""
    sleeves = tailor.fitted('sleeves', 'coat', tailor.ARMS, [], 0.0060,
                            opening=lambda co: np.minimum(tailor.sleeve_end(co, SLEEVE_END), -tailor.short_sleeves(co, SLEEVE_TOP)), reshape=trumpet, frames=0)
    edges = []
    for loop in tailor.loops(sleeves):
        wide = np.ptp(loop, axis=0).max() > 0.13
        edges.append(tailor.tape('cuff' if wide else 'armband', 'lining', loop, tailor.arm_axis(loop), 0.012 if wide else 0.022, 0.0034))
    return sleeves, edges


def mask_cord() -> bpy.types.Object:
    """A red cord around the helmet that holds the mask."""
    ways = np.linspace(-np.pi, np.pi, 120, endpoint=False)
    ring = np.array([gear.helmet_point(np.array(a), np.array(0.66), 0.002) for a in ways])
    return parts.band('maskCord', 'braid', ring, np.array([0, 0, 1.0]), [(-0.001, -0.0045), (0.0036, -0.0030), (0.0046, 0), (0.0036, 0.0030), (-0.001, 0.0045)])


MASK_AZ0 = np.radians(50.0)
MASK_T_TOP, MASK_T_BOTTOM = 0.30, 1.0
MASK_SPREAD = 0.52
MASK_STANDOFF = 0.0075


def mask_width(v: np.ndarray) -> np.ndarray:
    """0 at the chin (v=0) and the brow (v=1), widest a little below the eyes."""
    return np.sin(np.pi * np.clip(v, 0, 1) ** 0.85) ** 0.8


def eye_mask(s: np.ndarray, v: np.ndarray) -> np.ndarray:
    """Narrow almond eyes, slanting up toward the outer corners."""
    angle = np.radians(24.0)
    ca, sa = np.cos(angle), np.sin(angle)
    out = np.zeros_like(s)
    for side in (1.0, -1.0):
        du, dv = (s - 0.40 * side) * side, v - 0.56
        along, across = du * ca - dv * sa, du * sa + dv * ca
        out = np.maximum(out, np.exp(-(along / 0.17) ** 2 - (across / 0.044) ** 2))
    return out


def cheek_mask(s: np.ndarray, v: np.ndarray) -> np.ndarray:
    out = np.zeros_like(s)
    for side in (1.0, -1.0):
        out = np.maximum(out, np.exp(-((s - 0.62 * side) / 0.14) ** 2 - ((v - 0.30) / 0.13) ** 2))
    return out


def ear_bump(s: np.ndarray, v: np.ndarray) -> np.ndarray:
    """Two small ear points at the top of the face."""
    out = np.zeros_like(s)
    for side in (1.0, -1.0):
        out = np.maximum(out, np.exp(-((s - 0.42 * side) / 0.14) ** 2 - ((v - 0.92) / 0.09) ** 2))
    return out


def mask_relief(s: np.ndarray, v: np.ndarray) -> np.ndarray:
    snout = 0.021 * np.exp(-(s / 0.19) ** 2) * np.exp(-((v - 0.10) / 0.12) ** 2)
    bridge = 0.010 * np.exp(-(s / 0.10) ** 2) * np.clip(np.sin(np.pi * np.clip((v - 0.08) / 0.75, 0, 1)), 0, 1)
    brow = 0.012 * np.exp(-((v - 0.78) / 0.10) ** 2) * (1 - 0.30 * s ** 2)
    ears = 0.006 * ear_bump(s, v)
    return snout + bridge + brow + ears + 0.007 * cheek_mask(s, v) - 0.012 * eye_mask(s, v)


def fox_mask() -> bpy.types.Object:
    rows, cols = 26, 22
    pts = []
    for v in np.linspace(0, 1, rows):
        half = MASK_SPREAD * mask_width(np.array(v))
        s = np.linspace(-1, 1, cols)
        az = MASK_AZ0 + s * half
        t = np.full(cols, MASK_T_BOTTOM + (MASK_T_TOP - MASK_T_BOTTOM) * v)
        base = gear.helmet_point(az, t)
        normal = helmet_normal(az, t)
        relief = mask_relief(s, np.full(cols, v))
        standoff = MASK_STANDOFF * (1 - 0.5 * np.abs(s) ** 3)
        pts.append(base + normal * (standoff + relief)[:, None])
    return parts.grid('mask', 'mask', np.array(pts))


EAR_AZ, EAR_T = np.radians(8.0), 0.28
EAR_HEIGHT = 0.110
EAR_SINK = 0.020
EAR_TILT = np.radians(15.0)


def fox_ear() -> bpy.types.Object:
    az, t = np.array(EAR_AZ), np.array(EAR_T)
    surface = gear.helmet_point(az, t)
    normal = helmet_normal(az, t)
    root = surface - normal * EAR_SINK
    outward = np.array([1.0, 0.0, 0.0]) * np.sign(root[0])
    axis = UP * np.cos(EAR_TILT) + outward * np.sin(EAR_TILT)
    axis = axis / np.linalg.norm(axis)
    across = np.cross(axis, np.array([0.0, 1.0, 0.0]))
    across = across / np.linalg.norm(across)
    inward = np.cross(across, axis)
    inward = inward / np.linalg.norm(inward)
    a = np.linspace(0, 2 * np.pi, 18, endpoint=False)
    rows = []
    for v in np.linspace(-0.18, 1, 14):
        taper = np.clip(1 - max(v, 0) ** 1.5, 0, 1)
        half = 0.006 + 0.034 * taper ** 0.75
        thick = 0.005 + 0.013 * taper ** 0.7
        depth = np.sin(a) * thick
        rim = np.clip(1 - ((np.abs(a - np.pi) - np.pi * 0.5) / (np.pi * 0.42)) ** 2, 0, 1) * max(v, 0.0)
        hollow = np.clip(1 - (np.cos(a) / 0.70) ** 4, 0, 1) * (np.sin(a) < 0) * max(v, 0.0)
        depth = depth + hollow * thick * 1.3 - rim * 0.0012
        rows.append(root + axis * EAR_HEIGHT * v + np.outer(np.cos(a) * half, across) + np.outer(depth, inward))
    return parts.grid('ear', 'mask', np.array(rows), wrap=True, close_ends=True)


TAIL_LINKS = 5


def tail_spine(hips: np.ndarray) -> np.ndarray:
    """An S-curve: up and out behind her, over the top, then curling back down to a point."""
    base = hips + np.array([0.0, 0.05, 0.015])
    control = [
        base,
        base + np.array([0.000, 0.078, 0.038]),
        base + np.array([0.012, 0.150, 0.068]),
        base + np.array([0.018, 0.200, 0.040]),
        base + np.array([0.013, 0.205, -0.035]),
        base + np.array([0.003, 0.168, -0.130]),
        base + np.array([-0.007, 0.112, -0.222]),
        base + np.array([-0.012, 0.068, -0.308]),
        base + np.array([-0.009, 0.040, -0.382]),
    ]
    return parts.spline(control, 58)


def tail_radius(t: np.ndarray) -> np.ndarray:
    """Thin at the root (4 cm), widest (13 cm) at 62% of the length, pointed at the tip."""
    t = np.clip(t, 0, 1)
    bump = np.exp(-((t - 0.62) / 0.26) ** 2)
    point = np.clip(1 - np.clip((t - 0.84) / 0.16, 0, 1), 0, 1) ** 0.7
    return (0.020 + 0.045 * bump) * (0.10 + 0.90 * point)


def tail_lock(spine: np.ndarray, ahead: np.ndarray, rise: np.ndarray, side: np.ndarray, angle: float, lean: float, reach: float, scale: float) -> bpy.types.Object:
    """One long, smoothly tapered, pointed strip of fur following the spine, offset to its own side."""
    n = len(spine)
    steps = max(int(round((n - 1) * reach)) + 1, 2)
    t = np.linspace(0, reach, steps)
    idx = np.clip(np.round(t / reach * (n - 1)).astype(int), 0, n - 1)
    centre = spine[idx]
    out_dir = np.cos(angle) * rise[idx] + np.sin(angle) * side
    radius = tail_radius(t) * scale
    path = centre + out_dir * (radius * lean)[:, None]
    face = out_dir + ahead[idx] * 0.12
    return parts.tube('lock', 'fur', path, lambda tt: radius_at(tt, t, radius), lambda tt: radius_at(tt, t, radius) * 0.6, face, 5, power=1.0)


def radius_at(tt: float, t: np.ndarray, radius: np.ndarray) -> float:
    return float(np.interp(tt, t / t[-1] if t[-1] else t, radius))


def fox_tail(hips: np.ndarray) -> tuple[bpy.types.Object, dict[str, tuple[str, Vector, Vector]]]:
    """A smooth horn-shaped tail: 16 long, pointed, overlapping locks over a thin core, following an S-curved spine."""
    spine = tail_spine(hips)
    n = len(spine)
    ahead = np.gradient(spine, axis=0)
    ahead = ahead / np.linalg.norm(ahead, axis=1, keepdims=True)
    rise = np.cross(ahead, np.array([1.0, 0, 0]))
    rise = rise / np.linalg.norm(rise, axis=1, keepdims=True)
    side = np.array([1.0, 0, 0])

    LOCKS = 16
    rng = np.random.default_rng(71)
    locks = []
    for i in range(LOCKS):
        angle = 2 * np.pi * i / LOCKS + rng.uniform(-0.08, 0.08)
        locks.append(tail_lock(spine, ahead, rise, side, angle, lean=rng.uniform(0.70, 0.92), reach=rng.uniform(0.95, 1.0), scale=rng.uniform(0.92, 1.05)))
    core = parts.tube('tailCore', 'fur', spine, lambda t: tail_radius(np.array(t)) * 0.55, lambda t: tail_radius(np.array(t)) * 0.50, UP, 6, power=1.0)

    tail_obj = parts.join('tail', [core, *locks])
    names = [f'tailHips_fox_{i + 1}' for i in range(TAIL_LINKS)]
    nodes = [spine[int(round(i / TAIL_LINKS * (n - 1)))] for i in range(TAIL_LINKS + 1)]
    bones = {names[i]: ('hips' if i == 0 else names[i - 1], Vector(nodes[i]), Vector(nodes[i + 1])) for i in range(TAIL_LINKS)}

    co = rig.positions(tail_obj.data)
    tree = KDTree(n)
    for i, pt in enumerate(spine):
        tree.insert(Vector(pt), i)
    tree.balance()
    s_param = np.array([tree.find(Vector(v))[1] / (n - 1) for v in co])
    along = s_param * TAIL_LINKS - 0.5
    table = np.zeros((len(co), TAIL_LINKS + 1))
    for i in range(TAIL_LINKS):
        table[:, i] = np.clip(1 - np.abs(np.clip(along, 0, TAIL_LINKS - 1) - i), 0, 1)
    sewn = rig.smoothstep(0.09, 0.0, s_param)
    table *= (1 - sewn)[:, None]
    table[:, -1] = sewn
    rig.assign(tail_obj, [*names, 'hips'], table)
    return tail_obj, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = kimono_top()
    skirt, skirt_bones = tailor.skirt(top)
    sash = tailor.belt(top, width=SASH, ease=0.0035)
    sewn_to(top, [sash], 3)
    for obj in (sash, top):
        settle_waist(obj)
    sewn_to(top, edges)
    bow, bow_bones = back_bow(sash)
    sleeves, bands = loose_sleeves()
    sewn_to(sleeves, bands)
    join_thighs(bpy.data.objects['body'])
    briefs, *hems = tailor.briefs('tights')
    sewn_to(briefs, hems)
    socks = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(SOCK_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    cuffs = [tailor.tape('stockingBand', 'lining', loop, tailor.UP, 0.024, 0.0030) for loop in tailor.loops(socks) if loop[:, 2].mean() > 0.5]
    sewn_to(socks, cuffs)
    tail, tail_bones = fox_tail(np.array(rig.joints()['hips'][1]))
    clothes = Clothes([top, *edges, skirt, sash, *bow, briefs, *hems, *collar_with_bell(), parts.rigid(fox_mask(), 'head'), parts.rigid(mask_cord(), 'head'), tail],
                      [sleeves, *bands, socks, *cuffs, parts.rigid(fox_ear(), 'head')], {**skirt_bones, **bow_bones, **tail_bones}, swinging=[skirt, tail, *bow])
    slim_under_skirt(tailor.SKIRT_HEM)
    return clothes
