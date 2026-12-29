"""Stage 5: paints colour, relief, roughness and masks from the baked geometry maps. Runs outside Blender: OUTFIT=<name> python paint.py"""
import importlib
import sys
from pathlib import Path

# The outfits import each other as `outfits.<id>`. Without compiled files their folders hold only what belongs there.
sys.path.insert(0, str(Path(__file__).parent.parent.parent))
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).parent))
from atlas import OUTFIT, OUTFIT_ID, OUTPUT, Atlas, check_colorway


def main() -> None:
    wear, gear = Atlas('wear'), Atlas('gear')
    OUTPUT.mkdir(parents=True, exist_ok=True)
    importlib.import_module(f'outfits.{OUTFIT}.paint').paint(wear, gear)
    for atlas in (wear, gear):
        atlas.write()
    check_colorway()
    print({p.name: p.stat().st_size // 1024 for p in sorted(OUTPUT.glob(f'skater_{OUTFIT_ID}_*'))})


main()
