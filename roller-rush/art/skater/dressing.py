"""What an outfit is made of, and the pieces that many of them share."""
import sys
from dataclasses import dataclass, field
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent))
import gear
import parts
import rig
import trims
from sew import blend, borrow_weights, settle_waist


@dataclass
class Clothes:
    """`whole` parts span both sides. `left` parts still need their mirror image."""
    whole: list[bpy.types.Object] = field(default_factory=list)
    left: list[bpy.types.Object] = field(default_factory=list)
    bones: dict[str, tuple[str, Vector, Vector]] = field(default_factory=dict)
    boots: list[bpy.types.Object] = field(default_factory=gear.skate)
    # Cloth that swings aside, so what lies under it has to be complete.
    swinging: list[bpy.types.Object] = field(default_factory=list)
    # Regions of the body that nobody can see in these clothes.
    sealed: tuple[int, ...] = ()
    # Hair attached to the outfit's own chains instead of the usual ponytail.
    braids: list[bpy.types.Object] = field(default_factory=list)
    # Without it `braids` hold the whole haircut down from the crown, bangs included.
    helmet: bool = True


SUITED = (rig.BELLY, rig.THIGH, rig.UPPER_ARM)


def discard(objects: list[bpy.types.Object]) -> None:
    for obj in objects:
        bpy.data.objects.remove(obj)


def sewn_to(cloth: bpy.types.Object, objects: list[bpy.types.Object], rounds: int = 2) -> list[bpy.types.Object]:
    for obj in objects:
        borrow_weights(obj, [cloth], rounds)
    return objects


def left_leg_only(obj: bpy.types.Object) -> None:
    """Loose legs touch at rest, and whatever is wrapped around one of them must not hold on to the other."""
    names, table = [g.name for g in obj.vertex_groups], rig.weights(obj)
    table[:, [i for i, name in enumerate(names) if name.endswith('R')]] = 0
    rig.assign(obj, names, table)


def cinch(trousers: bpy.types.Object, band: bpy.types.Object, gap: float = 0.005) -> None:
    """An elastic knee band holds loose cloth in. Folds of either leg that would come through it are pressed under it, and ease out above and below."""
    tree, rows = parts.surface_tree(band), rig.positions(band.data)
    low, high = rows[:, 2].min(), rows[:, 2].max()
    middle = (rows.max(0) + rows.min(0)) / 2
    co = rig.positions(trousers.data)
    for i in np.nonzero((co[:, 2] > low - 0.02) & (co[:, 2] < high + 0.02))[0]:
        side = 1.0 if co[i, 0] >= 0 else -1.0
        centre = np.array([middle[0], middle[1], np.clip(co[i, 2], low + 0.004, high - 0.004)])
        offset = np.array([co[i, 0] * side - centre[0], co[i, 1] - centre[1], 0])
        radius = np.linalg.norm(offset)
        hit = tree.ray_cast(Vector(centre), Vector(offset / radius), 0.2)[0]
        if hit is None:
            continue
        beyond = max(low - co[i, 2], co[i, 2] - high, 0)
        most = np.linalg.norm(np.array(hit) - centre) - gap + 1.2 * beyond
        if radius > most:
            co[i, :2] = (centre + offset * (most / radius))[:2] * [side, 1]
    rig.place(trousers.data, co)


def legwear(under: bpy.types.Object, socks: bool = True) -> list[bpy.types.Object]:
    out = trims.legwear(under)
    if not socks:
        discard([o for o in out if o.name.startswith('sock')])
        out = [o for o in out[1:]]
    # Over wide trousers the nearest skin to the inside of a knee band can be that of the other leg.
    loose = under.bound_box[0][2] < rig.joints()['shinL'][1].z
    for obj in out:
        if obj.name.startswith(('sock', 'kneeL')):
            borrow_weights(obj, [under if loose else bpy.data.objects['body']], 3)
            left_leg_only(obj)
            if loose and obj.name.startswith('kneeL'):
                cinch(under, obj)
                band = obj
        elif loose:
            # Hard parts lie on a band that moves with the trousers and not with the knee inside them.
            borrow_weights(obj, [band], 12)
        else:
            blend(obj, {'thighTwistL': 0.38, 'shinL': 0.62})
    return out


def handwear(guards: bool = True) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    glove, *rest = trims.handwear(body)
    borrow_weights(glove, [body], 1)
    if not guards:
        discard(rest)
        rest = []
    for obj in rest:
        blend(obj, {'foreTwistL': 0.35, 'handL': 0.65})
    return [glove, *rest]


def jacket_and_shorts() -> tuple[bpy.types.Object, bpy.types.Object]:
    jacket, shorts = bpy.data.objects['jacket'], bpy.data.objects['shorts']
    parts.label(jacket, 'jacket')
    parts.label(shorts, 'denim')
    return jacket, shorts


def without_jacket_and_shorts() -> None:
    discard([bpy.data.objects['jacket'], bpy.data.objects['shorts']])


def jacket_details(jacket: bpy.types.Object, shorts: bpy.types.Object) -> list[bpy.types.Object]:
    out = []
    for obj in trims.jacket_trims(jacket, shorts):
        borrow_weights(obj, [jacket], 2)
        settle_waist(obj)
        out.append(obj)
    settle_waist(jacket)
    return out
