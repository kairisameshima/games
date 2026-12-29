import sys
from pathlib import Path

import bpy
import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut
from closet.frills import ruffle
from outfits import sewn_to
from sew import settle_waist


def bodice(edge_width: float = 0.010) -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A strapless top with a heart line, and the tape for its upper edge. Sew the tape on once the waist is settled."""
    top = tailor.fitted('dressTop', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    return top, [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), edge_width, 0.0034, 96) for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]


def close_waist(top: bpy.types.Object, waist: list[bpy.types.Object], edges: list[bpy.types.Object]) -> None:
    """Holds the top and what goes around her waist to the hips, and then sews on the edges."""
    for obj in waist:
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)


def ankle_sock(top: float, frill: bool) -> list[bpy.types.Object]:
    """The sock of the left foot, from inside the boot up to `top`."""
    sock = tailor.fitted('ankleSock', 'sock', tailor.LEGS, [tailor.below(top), tailor.above(tailor.BOOT_TOP - 0.045)], 0.0030, frames=0)
    edge = next(loop for loop in tailor.loops(sock) if loop[:, 2].mean() > top - 0.02)
    trim = ruffle(edge, -tailor.UP, 0.034, 0.014, 11) if frill else [tailor.tape('sockTop', 'sock', edge, tailor.UP, 0.012, 0.0036)]
    return [sock, *sewn_to(sock, trim, 1)]


def solid(name: str, coat: str, front: np.ndarray, back: np.ndarray) -> bpy.types.Object:
    """A thin closed part between two sheets of points."""
    obj = parts.grid(name, coat, np.array([*front, *back[::-1]]))
    tailor.weld(obj)
    parts.face_outward(obj)
    return obj


def helmet_band(share: float, width: float, coat: str) -> bpy.types.Object:
    """A ribbon all around the helmet, `share` of the way from its top to its rim."""
    turn = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    rows = [np.array([gear.helmet_point(np.array(a), np.array(share + up * width / 0.17), -lift) for a in turn]) for up, lift in ((-0.5, 0.0), (-0.48, 0.0032), (0.0, 0.0040), (0.48, 0.0032), (0.5, 0.0))]
    return parts.rigid(parts.grid('helmetBand', coat, np.array(rows), wrap=True, flip=True), 'head')


def behind(surface: bpy.types.Object, x: float, z: float) -> np.ndarray:
    """The point of her back at that place."""
    return np.array(parts.surface_tree(surface, bpy.data.objects['body']).ray_cast((x, 0.5, z), (0, -1, 0))[0])
