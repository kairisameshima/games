"""What an outfit is made of, and the pieces that many of them share."""
import sys
from dataclasses import dataclass, field
from pathlib import Path

import bpy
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


def legwear(under: bpy.types.Object, socks: bool = True) -> list[bpy.types.Object]:
    out = trims.legwear(under)
    if not socks:
        discard([o for o in out if o.name.startswith('sock')])
        out = [o for o in out[1:]]
    for obj in out:
        if obj.name.startswith(('sock', 'kneeL')):
            borrow_weights(obj, [bpy.data.objects['body']], 3)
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
