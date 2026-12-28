import sys
from pathlib import Path

import bmesh
import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from outfits import sewn_to
from sew import join_thighs

STOCKING_TOP = 0.635
SHORTS_MARGIN = 0.030


def bind_edges(cloth: bpy.types.Object, hem: float = 0.020) -> list[bpy.types.Object]:
    """Tape around the armholes, the neckline and the lower edge of a cropped top."""
    edges = []
    for loop in tailor.loops(cloth):
        middle = loop.mean(0)
        if abs(middle[0]) > 0.05:
            edges.append(tailor.tape('armhole', 'collar', loop, np.array([np.sign(middle[0]) * 0.93, 0, 0.36]), 0.010))
        elif np.ptp(loop[:, 2]) < 0.02:
            edges.append(tailor.tape('topHem', 'collar', loop, tailor.UP, hem, 0.0036))
        else:
            edges.append(tailor.tape('neckEdge', 'collar', loop, np.array([0, -0.35, 0.94]), 0.010))
    return sewn_to(cloth, edges)


def fluff(name: str, loop: np.ndarray, axis: np.ndarray, radius: float) -> bpy.types.Object:
    """A thick, uneven roll of fur along an edge."""
    around = np.linspace(0, 2 * np.pi, 11)
    roll = parts.band(name, 'fur', parts.resample(loop, 110, 3), axis, [(radius * (0.35 + np.cos(a)), radius * np.sin(a)) for a in around])
    tailor.weld(roll)
    parts.face_outward(roll)
    parts.shell_mesh(roll, np.random.default_rng(5).uniform(-0.12, 0.38, len(roll.data.vertices)) * radius)
    return roll


def tight_shorts(top: float, hem: float) -> list[bpy.types.Object]:
    """Close-fitting shorts with a band at the waist and thin tape at the legs."""
    join_thighs(bpy.data.objects['body'])
    shorts = tailor.fitted('shorts', 'trousers', (rig.BELLY, rig.THIGH), [tailor.below(top), tailor.above(hem)], 0.0040, hips=0.008, legs=0.006, slack=0.006, bending=9.0, frames=14)
    bands = [tailor.tape('waistband' if loop[:, 2].mean() > 0.9 else 'legHem', 'belt', loop, tailor.UP, 0.024 if loop[:, 2].mean() > 0.9 else 0.007, 0.0030) for loop in tailor.loops(shorts)]
    return [shorts, *sewn_to(shorts, bands)]


def remove_skin_under_shorts(top: float, hem: float) -> None:
    """Between the legs the usual search for covered skin finds the other thigh, and leaves skin that shows through. Call it once the clothes are cut."""
    body = bpy.data.objects['body']
    shape = bmesh.new()
    shape.from_mesh(body.data)
    # Skin has to reach under both edges, since the shorts slide when she moves.
    hidden = [face for face in shape.faces if hem + SHORTS_MARGIN < face.calc_center_median().z < top - SHORTS_MARGIN and abs(face.calc_center_median().x) < 0.2]
    bmesh.ops.delete(shape, geom=hidden, context='FACES')
    shape.to_mesh(body.data)
    shape.free()


def leg_warmers(top: float, ease: float) -> bpy.types.Object:
    """A loose knitted tube from the boot of the left leg up to `top`."""
    return tailor.fitted('legWarmers', 'lining', tailor.LEGS, [tailor.below(top), tailor.above(tailor.BOOT_TOP - 0.010)], ease, frames=0)


def hanging_panel(cone: tailor.Cone, middle: float, half: float, length: float) -> tuple[bpy.types.Object, tailor.Bones]:
    """A strip of cloth with a pointed end that hangs from the belt around the angle `middle`, on the bones of a skirt."""
    across, down = np.linspace(-1, 1, 21), np.linspace(0, 1, 26)
    turn = middle + across * half
    ring, heights = cone.at(turn), np.linspace(0, 1, len(cone.z))
    shares = down[:, None] * length * (1 - 0.20 * np.abs(across))[None, :]
    rows = np.stack([np.stack([np.interp(shares[:, i], heights, ring[:, i, axis]) for axis in range(3)], 1) for i in range(len(across))], 1)
    rows[..., :2] += (0.003 + 0.004 * shares * np.cos(across * 7))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = parts.grid('panel', 'skirt', rows, flip=True)
    return cloth, tailor.swing(cloth, cone, np.tile(turn, len(down)), shares.ravel())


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
