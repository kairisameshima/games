import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.arms import long_gloves
from outfits.shared.suits import straps as halter_straps, sweetheart
from outfits.shared.uniform import hanging_panel, right_only, stockings
from sew import hold_waist, join_thighs, settle_waist

# Crop of the halter: the gown's sweetheart line stays, but it ends well above the waist.
HALTER_HEM = 1.058
# High-waisted shorts, cut on a single diagonal: a long drop under the drape on her left hip,
# a high, bare line on her right. Both stay above the hollow of the hip, well below the crotch.
SHORT_TOP = tailor.WAIST - 0.006
HEM_LOW, HEM_HIGH = 0.775, 0.825
HIP_WIDTH = 0.140
# A stiff cuff low on the left stocking, like the shaft of an over-the-knee boot.
CUFF_Z = 0.560


def halter_opening(co: np.ndarray) -> np.ndarray:
    """The stage gown's own sweetheart line, bare at both shoulders instead of one."""
    return np.minimum(sweetheart(co), tailor.armhole(co, 0.118, 0.098))


def tilted_hem(low: float, high: float, half_width: float) -> tuple[Vector, Vector]:
    """A straight diagonal cutting plane: `low` at +half_width, `high` at -half_width."""
    slope = (high - low) / (2 * half_width)
    return Vector((0, 0, (low + high) / 2)), Vector((slope, 0, 1.0)).normalized()


def crystal_trim(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A line of faceted stones down the centre seam, and a few more climbing each strap."""
    points = [(0.0, z) for z in np.linspace(1.095, 1.205, 5)]
    for sign in (1.0, -1.0):
        points += [(sign * (0.030 + 0.050 * t), 1.140 + 0.085 * t) for t in (0.30, 0.65, 1.0)]
    tree = parts.surface_tree(top)
    gems = []
    for x, z in points:
        loc, normal, _, _ = tree.ray_cast((x, -0.5, z), (0.0, 1.0, 0.0))
        if loc is None:
            continue
        loc, normal = np.array(loc), np.array(normal)
        size = 0.0085 if x == 0.0 else 0.0065
        gems.append(tailor.aim(tailor.boss('gem', size, size, size * 0.5, 0.70, 14), loc + normal * 0.0012, normal))
    return gems


def mic_jewel() -> bpy.types.Object:
    """Her one bespoke touch on the headset: a small faceted stone set where the band meets the shell."""
    root = gear.helmet_point(0.0, 0.08, -0.002)
    out = root - gear.HELMET
    return tailor.aim(tailor.boss('micJewel', 0.0085, 0.0085, 0.0042, 0.72, 16), root, out / np.linalg.norm(out))


def boot_cuff(stocking: bpy.types.Object) -> bpy.types.Object:
    """A stiff band low on the left stocking, like the cuff of an over-the-knee boot."""
    centre = np.array([0.077, -0.024, CUFF_Z])
    profile = [(0.0008, -0.052), (0.0048, -0.049), (0.0066, -0.030), (0.0072, 0.0), (0.0066, 0.030), (0.0048, 0.049), (0.0008, 0.052)]
    return tailor.wrap('bootCuff', 'belt', stocking, centre, tailor.UP, profile, 56, 0.075)


def build() -> Clothes:
    """Encore After Dark: a crystal halter and a drape hip panel in place of the stage gown's skirt and train."""
    without_jacket_and_shorts()
    body = bpy.data.objects['body']

    top = tailor.fitted('halterTop', 'suit', tailor.TORSO, [tailor.above(HALTER_HEM)], 0.0052,
                         opening=halter_opening, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        if middle[2] < HALTER_HEM + 0.016:
            axis = tailor.UP
        elif abs(middle[0]) < 0.03:
            axis = np.array([0.0, -0.2, 0.98])
        else:
            axis = np.array([np.sign(middle[0]) * 0.93, 0.0, 0.36])
        edges.append(tailor.tape('edge', 'collar', loop, axis, 0.008, 0.0032, 96))
    edges = sewn_to(top, edges)
    edges += halter_straps()
    gems = sewn_to(top, crystal_trim(top), 2)

    join_thighs(body)
    hold_waist(SHORT_TOP)
    shorts = tailor.fitted('shorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(SHORT_TOP), tilted_hem(HEM_LOW, HEM_HIGH, HIP_WIDTH)], 0.0040,
                           hips=0.009, legs=0.007, slack=0.006, bending=9.0, frames=14)
    short_edges = []
    for loop in tailor.loops(shorts):
        high = loop[:, 2].mean() > 0.92
        short_edges.append(tailor.tape('waistband' if high else 'legHem', 'belt', loop, tailor.UP, 0.022 if high else 0.007, 0.0028))
    short_edges = sewn_to(shorts, short_edges)

    sash = tailor.belt(body, width=0.040, ease=0.009)
    buckle = tailor.aim(tailor.heart('buckle', 0.022, 0.008), *tailor.front_of(sash, 0.0, tailor.WAIST))
    for obj in (sash, buckle):
        sewn_to(shorts, [obj], 3)
        settle_waist(obj)

    cone = tailor.cone_around([shorts], 0.50, 0.46)
    panel, panel_bones = hanging_panel(cone, np.radians(-42), np.radians(22), 0.92, 0.32, 31)
    parts.label(panel, 'frill')

    gloves, bands = long_gloves()
    glove = right_only([gloves, *sewn_to(gloves, bands)])

    band, cup = tailor.headset()
    head = [parts.rigid(obj, 'head') for obj in (*band, *tailor.microphone(), mic_jewel())]
    necklace = [parts.rigid(obj, 'neck') for obj in tailor.choker()]

    socks = stockings('collar')
    cuff = boot_cuff(socks[0])
    socks += sewn_to(socks[0], [cuff], 2)

    return Clothes(
        [top, *edges, *gems, shorts, *short_edges, sash, buckle, panel, *glove, *head, *necklace],
        [*socks, *handwear(guards=False), *(parts.rigid(obj, 'head') for obj in cup)],
        panel_bones,
        swinging=[panel],
    )
