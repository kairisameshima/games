"""Stage 5: paints colour, relief, roughness and masks from the baked geometry maps. Runs outside Blender: OUTFIT=<name> python paint.py"""
import importlib
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from atlas import OUTFIT, OUTFIT_ID, OUTPUT, Atlas, check_colorway
from designs import DESIGNS
from recipes import paint_classic


def main() -> None:
    wear, gear = Atlas('wear'), Atlas('gear')
    first = {'classic': paint_classic, **DESIGNS}
    paint = first[OUTFIT] if OUTFIT in first else importlib.import_module(f'closet.{OUTFIT}_paint').paint
    paint(wear, gear)
    for atlas in (wear, gear):
        atlas.write()
    check_colorway()
    print({p.name: p.stat().st_size // 1024 for p in sorted(OUTPUT.glob(f'skater_{OUTFIT_ID}_*'))})


main()
