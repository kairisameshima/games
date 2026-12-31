"""Shared cut helpers for Grease Monkey and its After Dark pair: the knotted shop bandana worn
in the hair and tied around a thigh, and the wrench that hangs from the tool belt."""
import numpy as np

import garments as tailor
import parts
from outfits.shared.bow import knot, leaf_outline, puffed
from outfits.shared.chains import Bones, chain_bones, chain_weights
from outfits.shared.rave_hair import CONTROLS, plait


def tied_bandana(centre: np.ndarray, axis: np.ndarray, out: np.ndarray, radius: float, bone: str) -> list:
    """A folded neckerchief knotted around a limb or a ponytail, with two pointed ends hanging free.

    `axis` runs along the thing it is tied to, `out` points away from it toward the knot.
    """
    axis = axis / np.linalg.norm(axis)
    out = out - axis * (out @ axis)
    out /= np.linalg.norm(out)
    side = np.cross(axis, out)
    turn = np.linspace(0, 2 * np.pi, 56, endpoint=False)
    radial = np.outer(np.cos(turn), out) + np.outer(np.sin(turn), side)
    cloth = [centre + (radius + 0.0038 * np.cos(b)) * radial + axis * (0.012 * np.sin(b))
             for b in np.linspace(0, 2 * np.pi, 13)]
    band = parts.grid('bandanaBand', 'ribbon', np.array(cloth), wrap=True)
    tailor.weld(band)
    root = centre + out * (radius + 0.004)
    ends = [puffed('bandanaEnd', 'ribbon', root, -out * 0.25 + axis * (0.95 * sign) - side * 0.1, out, 0.095, 0.026, 0.0065, leaf_outline, 0.018 * sign)
            for sign in (1.0, -1.0)]
    tie = knot('ribbon', root, out, 0.015, 0.011)
    return [parts.rigid(obj, bone) for obj in (band, tie, *ends)]


def shop_braid() -> tuple[list, Bones]:
    """A single plait over the shoulder, tied where it exits the helmet."""
    path = parts.spline(CONTROLS, 85) * [-1, 1, 1]
    pieces = plait(path)
    names = [f'bunchHead_shop_{i}' for i in range(1, 8)]
    for obj in pieces:
        chain_weights(obj, path, names)
    return pieces, chain_bones(names, 'head', path)


def hair_tie() -> list:
    return tied_bandana(np.array([-0.084, 0.032, 1.473]), np.array([-0.08, -0.33, -0.95]),
                        np.array([-0.58, 0.84, 0.0]), 0.025, 'head')


def wrench_outline(share: np.ndarray) -> np.ndarray:
    """Half the width of a small open-end wrench: a plain shaft, flared into a jaw at its free end."""
    return 0.26 + 0.10 * np.sin(np.pi * share) + 0.62 * np.exp(-((share - 0.92) / 0.075) ** 2)


def hanging_wrench(root: np.ndarray, out: np.ndarray, length: float = 0.052) -> object:
    """A small wrench, hanging head-down from `root` with its face toward `out`."""
    down = np.array([0.0, 0.0, -1.0])
    along = down - out * (down @ out)
    along /= np.linalg.norm(along)
    across = np.cross(out, along)
    return puffed('wrench', 'metal', root, along, across, length, 0.0068, 0.0020, wrench_outline)
