import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from outfits import sewn_to
from sew import join_thighs

STOCKING_TOP = 0.635


def stockings(band: str) -> list[bpy.types.Object]:
    """Thigh-high stockings for the left leg, held by a band of the coat `band`."""
    socks = tailor.fitted('stockings', 'tights', tailor.LEGS, [tailor.below(STOCKING_TOP), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0022, frames=0)
    bands = [tailor.tape('stockingBand', band, loop, tailor.UP, 0.026, 0.0030) for loop in tailor.loops(socks) if loop[:, 2].mean() > 0.5]
    return [socks, *sewn_to(socks, bands)]


def covered_briefs(coat: str) -> list[bpy.types.Object]:
    """Opaque briefs for under a skirt."""
    join_thighs(bpy.data.objects['body'])
    briefs, *hems = tailor.briefs(coat)
    return [briefs, *sewn_to(briefs, hems)]


def slim_under_sleeves(share: float) -> None:
    """Draws the upper arms in where short sleeves hide them, or they come through the cloth when she bends her arms. Call it once the clothes are cut."""
    body = bpy.data.objects['body']
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    hem = np.linalg.norm(elbow - shoulder) * share
    co = rig.positions(body.data)
    for sign in (1, -1):
        flip = np.array([sign, 1, 1])
        arm = (tailor.armhole(co) < 0) & (co[:, 0] * sign > 0) & (co[:, 2] > elbow[2])
        q = co[arm] * flip
        along = (q - shoulder) @ axis
        hidden = rig.smoothstep(0.0, 0.025, along) * rig.smoothstep(hem - 0.006, hem - 0.026, along)
        middle = shoulder + np.outer(along, axis)
        co[arm] = (middle + (q - middle) * (1 - 0.16 * hidden)[:, None]) * flip
    rig.place(body.data, co)


def skirt_cone(under: bpy.types.Object, hem: float = tailor.SKIRT_HEM, flare: float = tailor.SKIRT_FLARE, room: float = 0.0) -> tailor.Cone:
    """The shape a skirt hangs in, with the same space for moving hips as the pleated one. `room` widens all of it."""
    close = tailor.cone_around([under], hem, flare)
    down = np.linspace(0, 1, len(close.z))
    return tailor.Cone(close.z, close.ways, close.girth + room + tailor.SKIRT_HIP_ROOM * np.clip(down / 0.1, 0, 1)[:, None])


def smooth_skirt(under: bpy.types.Object, hem: float, flare: float, room: float = 0.0) -> tuple[bpy.types.Object, tailor.Bones]:
    """A short skirt without pleats that falls in a few soft folds."""
    cone = skirt_cone(under, hem, flare, room)
    turn, down = np.linspace(0, 2 * np.pi, 144, endpoint=False), np.linspace(0, 1, len(cone.z))
    rows = cone.at(turn)
    rows[..., :2] += (0.0045 * down[:, None] * np.cos(9 * turn))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    obj = parts.grid('skirt', 'skirt', rows, wrap=True, flip=True)
    return obj, tailor.swing(obj, cone, np.tile(turn, len(down)), np.repeat(down, len(turn)))
