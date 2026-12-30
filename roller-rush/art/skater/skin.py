"""Bake the fitted skin volumes: art/.work/py/bin/python art/skater/skin.py."""
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
sys.dont_write_bytecode = True
from atlas import bell, step
from outfits.darkelf.paint import DUSK
from recipes import Complexion, skin_base, skin_folds


def main() -> None:
    # Rest-space texel centres in metres. Z slices, then rows, then columns.
    # One continuous field for both meshes, including their overlapping edges.
    k, j, i = np.indices((20, 25, 30), dtype=float).reshape(3, -1) + 0.5
    x, y, z = i * 0.012 - 0.180, j * 0.012 + 0.830, k * 0.012 - 0.135
    p = np.column_stack((-x, z, y - 0.105))  # back to the painter's axes

    # Only soft contact between the legs and under the belt belongs here.
    # Moving skirts and bindings cast their own shadows, not the old cut's.
    inner = bell(x, 0.043) * bell(z + 0.014, 0.084) * step(1.019, 0.929, y)
    waist = step(1.020, 1.109, y)
    ao = 1 - 0.39 * inner - 0.32 * waist
    for name, tone in (('skin', Complexion()), ('skin-dusk', DUSK)):
        color = skin_folds(skin_base(p, tone), ao, tone)
        linear = np.where(color <= 0.04045, color / 12.92, ((color + 0.055) / 1.055) ** 2.4)
        rgba = np.column_stack((linear, ao))
        np.rint(rgba * 255).astype(np.uint8).tofile(ROOT / f'src/assets/{name}.bin')


if __name__ == '__main__':
    main()
