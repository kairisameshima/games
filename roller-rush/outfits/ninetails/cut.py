import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import back_bow
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.headwear import helmet_normal
from outfits.shared.jewellery import collar_with_bell
from outfits.shared.uniform import remove_skin_under_shorts, remove_skin_under_sleeves
from sew import settle_waist

UP = np.array([0, 0, 1.0])
SASH = 0.078
HAKAMA_TOP = 1.006


def hakama(co: np.ndarray) -> np.ndarray:
    """Full silk legs, gathered at both the knee and the boot cuff."""
    knee, foot = (np.array(rig.joints()[name][1]) for name in ('shinL', 'footL'))
    x, y, z = co.T
    t = np.clip((knee[2] - z) / (knee[2] - tailor.BOOT_TOP), 0, 1)
    centre = knee[:2] + np.outer(t, foot[:2] - knee[:2])
    radial = np.column_stack((np.abs(x), y)) - centre
    r = np.linalg.norm(radial, axis=1)
    direction = radial / np.maximum(r[:, None], 1e-6)
    puff = np.sin(t * np.pi)**1.25 * 0.032
    puff += 0.021 * rig.smoothstep(0.93, 0.775, z) * rig.smoothstep(knee[2] + 0.032, 0.69, z)
    offset = direction * (puff * np.clip(1 + 0.77 * direction[:, 0], 0.12, 1.22))[:, None]
    out = co.copy()
    out[:, :2] += offset * np.column_stack([np.sign(x), np.ones_like(x)])
    return out


def hakama_legs() -> list[bpy.types.Object]:
    pants = tailor.fitted('hakama', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP), tailor.below(HAKAMA_TOP)],
                          0.012, reshape=hakama, hips=0.014, legs=0.021, slack=0.026, bending=7.0, frames=16)
    cuffs = [tailor.tape('hakamaHem', 'lining', loop, tailor.UP, 0.017, 0.004) for loop in tailor.loops(pants) if loop[:, 2].mean() < 0.32]
    return [pants, *sewn_to(pants, cuffs)]


MASK_AZ0 = -np.pi / 2
MASK_T_TOP, MASK_T_BOTTOM = 0.32, 1.0
MASK_SPREAD = 0.46
MASK_STANDOFF = 0.0072


def mask_width(v: np.ndarray) -> np.ndarray:
    return 0.045 + 0.955 * np.sin(np.pi * np.clip(v, 0, 1) ** 0.85) ** 0.8


def mask_relief(s: np.ndarray, v: np.ndarray) -> np.ndarray:
    snout = 0.019 * np.exp(-(s / 0.18) ** 2) * np.exp(-((v - 0.10) / 0.12) ** 2)
    bridge = 0.009 * np.exp(-(s / 0.095) ** 2) * np.clip(np.sin(np.pi * np.clip((v - 0.08) / 0.75, 0, 1)), 0, 1)
    brow = 0.010 * np.exp(-((v - 0.80) / 0.10) ** 2)
    return snout + bridge + brow


def fox_mask() -> bpy.types.Object:
    rows, cols = 24, 20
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


EAR_AZ, EAR_T = np.radians(10.0), 0.30
EAR_HEIGHT, EAR_SINK, EAR_TILT = 0.120, 0.018, np.radians(16.0)


def fox_ear() -> bpy.types.Object:
    """Widen the ear at its base, so it reads as fuller and softer than a sharp mask-top point."""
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
    a = np.linspace(0, 2 * np.pi, 16, endpoint=False)
    rows = []
    for v in np.linspace(-0.16, 1, 12):
        taper = np.clip(1 - max(v, 0) ** 1.5, 0, 1)
        half = 0.007 + 0.038 * taper ** 0.75
        thick = 0.005 + 0.014 * taper ** 0.7
        depth = np.sin(a) * thick
        hollow = np.clip(1 - (np.cos(a) / 0.70) ** 4, 0, 1) * (np.sin(a) < 0) * max(v, 0.0)
        depth = depth + hollow * thick * 1.3
        rows.append(root + axis * EAR_HEIGHT * v + np.outer(np.cos(a) * half, across) + np.outer(depth, inward))
    return parts.grid('ear', 'mask', np.array(rows), wrap=True, close_ends=True)


# Four mirrored pairs fan upwards, the ninth curves down beneath the knot.
PLUMES = ((0.141, 0.370), (0.274, 0.262), (0.376, 0.140), (0.423, -0.001))


def nine_tails() -> tuple[list[bpy.types.Object], tailor.Bones]:
    """Keep the plumes separate while skinning, even where they overlap at the root."""
    tail, bones = [], {}
    root = np.array([0, 0.075, tailor.WAIST - 0.021])
    for i in range(-4, 5):
        sign = np.sign(i)
        if i:
            x, z = PLUMES[abs(i) - 1]
            tip = np.array([sign * x, 0.17 + abs(i) * 0.015, z])
            path = parts.spline([root, root + tip * 0.23 + [0, 0.040, 0.005],
                                 root + tip * 0.63 + [0.034 * sign, 0.036, -0.020],
                                 root + tip + [0.024 * sign, 0.010, 0.0],
                                 root + tip + [0, -0.02, 0.090]], 31)
        else:
            path = parts.spline([root, root + [0, 0.101, 0.01], root + [0, 0.168, -0.070],
                                 root + [-0.01, 0.195, -0.190], root + [0.052, 0.149, -0.281]], 31)
        names = [f'tailHips_plume{i + 4}_{k}' for k in range(1, 5)]
        bones.update(chain_bones(names, 'hips', path))
        radius = lambda t: float(np.interp(t, [0, 0.17, 0.42, 0.60, 0.78, 0.90, 1], [0.013, 0.025, 0.055, 0.063, 0.043, 0.019, 0.001]))
        tuft = parts.tube('plume', 'fur', path, radius, lambda t: 0.82 * radius(t), np.array([0.0, 1.0, 0.07]), 12)
        chain_weights(tuft, path, names)
        tail.append(tuft)
    return tail, bones


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('courtRobe', 'coat', (*tailor.TORSO, *tailor.ARMS), [tailor.above(0.954)], 0.010,
                        opening=lambda co: np.minimum(np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - 0.54 * (co[:, 2] - 1.212), 1.0),
                                                       tailor.sleeve_end(co, 0.94)), hips=0.016, slack=0.035, bending=8.0, frames=16)
    edges = [tailor.tape('silkEdge', 'lining', loop, tailor.arm_axis(loop) if abs(loop[:, 0].mean()) > 0.20 else tailor.UP,
                         0.018, 0.004) for loop in tailor.loops(top)]
    sash = tailor.belt(top, width=SASH, ease=0.006)
    sewn_to(top, [sash, *edges], 3)
    settle_waist(sash)
    trousers = hakama_legs()
    bow, bow_bones = back_bow(sash)
    tails, tail_bones = nine_tails()
    clothes = Clothes([top, *edges, sash, *trousers, *collar_with_bell(), parts.rigid(fox_mask(), 'head'), *tails, *bow],
                      [parts.rigid(fox_ear(), 'head'), *legwear(trousers[0], socks=False), *handwear(guards=False)],
                      {**tail_bones, **bow_bones}, swinging=[*tails, *bow], sealed=(rig.THIGH, rig.UPPER_ARM))
    remove_skin_under_sleeves()
    remove_skin_under_shorts(HAKAMA_TOP, tailor.BOOT_TOP)
    return clothes
