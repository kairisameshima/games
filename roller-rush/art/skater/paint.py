"""Stage 5: paints colour, relief, roughness and masks from the baked geometry maps. Runs outside Blender: OUTFIT=<name> python paint.py"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from atlas import OUTFIT, OUTPUT, Atlas
from designs import DESIGNS
from recipes import paint_classic


def main() -> None:
    wear, gear = Atlas('wear'), Atlas('gear')
    {'classic': paint_classic, **DESIGNS}[OUTFIT](wear, gear)
    for atlas in (wear, gear):
        atlas.write()
    print({p.name: p.stat().st_size // 1024 for p in sorted(OUTPUT.glob(f'skater_{OUTFIT}_*'))})


main()
