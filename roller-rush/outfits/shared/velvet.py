import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import sewn_to
from outfits.shared.frills import on_cone, ruffle
from outfits.shared.suits import straps, top_edges
from outfits.shared.uniform import skirt_cone
from sew import settle_waist


FRONT = np.array([0.0, -1.0, 0.0])


def lined_top(opening: tailor.Reshape = top_edges, ties: bool = True) -> list[bpy.types.Object]:
    top = tailor.fitted('camisole', 'suit', tailor.TORSO, [], 0.0048, opening=opening, frames=0)
    binding = [tailor.tape('binding', 'collar', loop, tailor.UP, 0.006, 0.0026, 126) for loop in tailor.loops(top)]
    return [top, *sewn_to(top, binding), *(straps() if ties else [])]


def open_front(co: np.ndarray, hem: float, gap: float) -> np.ndarray:
    x, y, z = co.T
    # Keep the cuffs independent of the height of the shirttails.
    front = np.maximum(np.abs(x) - gap, y + 0.009)
    return np.minimum(front, np.maximum(z - hem, np.abs(x) - 0.204))


def open_coat(opening: tailor.Reshape, ease: float, reshape: tailor.Reshape | None = None) -> bpy.types.Object:
    coat = tailor.fitted('overcoat', 'coat', (*tailor.TORSO, *tailor.ARMS), [], ease, opening, reshape, frames=0)
    settle_waist(coat)
    return coat


def cuffs(coat: bpy.types.Object, material: str, width: float) -> list[bpy.types.Object]:
    pieces = [tailor.tape('rolledCuff', material, loop, tailor.arm_axis(loop), width, 0.006)
              for loop in tailor.loops(coat) if abs(loop[:, 0].mean()) > 0.17]
    return sewn_to(coat, pieces)


def drape_front(pieces: list[bpy.types.Object], layers: list[bpy.types.Object]) -> list[bpy.types.Object]:
    """The depth of each piece is relative to the foremost layer, not a flat plane through the chest."""
    tree = parts.surface_tree(*layers, bpy.data.objects['body'])
    for piece in pieces:
        p = rig.positions(piece.data)
        p[:, 1] += [tree.ray_cast(Vector((x, -0.5, z)), -FRONT)[0].y for x, _, z in p]
        rig.place(piece.data, p)
    return sewn_to(bpy.data.objects['body'], pieces)


def neckband() -> list[bpy.types.Object]:
    return [parts.rigid(piece, 'neck') for piece in tailor.choker()]


def transparent(obj: bpy.types.Object) -> bpy.types.Object:
    values = np.ones(len(obj.data.vertices), dtype=np.float32)
    obj.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', values)
    return obj


def hip_frill(length: float) -> list[bpy.types.Object]:
    body = bpy.data.objects['body']
    belt = tailor.belt(body, width=0.019, ease=0.010)
    lower = min(tailor.loops(belt), key=lambda ring: ring[:, 2].mean())
    pieces = sewn_to(body, [belt, *ruffle(lower, -tailor.UP, length, 0.014, 32)])
    for piece in pieces:
        settle_waist(piece)
    return pieces


def mini(hem: float, flare: float, waist: float = tailor.SKIRT_TOP, room: float = 0.006) -> tailor.Cone:
    cone = skirt_cone(bpy.data.objects['body'], hem, flare, room)
    if waist == tailor.SKIRT_TOP:
        return cone
    heights = np.linspace(waist, hem, len(cone.z))
    # Re-root all twelve chains at the lowered waistband. Cropping off rows instead
    # would let the entire waistband swing away from the hips when she jumps.
    radii = np.stack([np.interp(-heights, -cone.z, radius) for radius in cone.girth.T], 1)
    return tailor.Cone(heights, cone.ways, radii)


def drape(cone: tailor.Cone, turn: np.ndarray, down: np.ndarray, offset: np.ndarray | float,
          material: str = 'skirt', closed: bool = True) -> tuple[bpy.types.Object, tailor.Bones]:
    rows = on_cone(cone, turn, down)
    rows[..., :2] += np.asarray(offset)[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    cloth = parts.grid('drape', material, rows, wrap=closed, flip=True)
    return cloth, tailor.swing(cloth, cone, np.tile(turn, len(down)), down.ravel())


def skirt_band(cone: tailor.Cone, width: float, material: str = 'belt') -> bpy.types.Object:
    turn = np.linspace(0, np.pi * 2, 116, endpoint=False)
    down = np.broadcast_to(np.linspace(0, width / (cone.z[0] - cone.z[-1]), 5)[:, None], (5, len(turn)))
    band, _ = drape(cone, turn, down, 0.0035, material)
    return band
