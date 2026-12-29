"""Half-size copies of the largest textures, for phones: lite.py [start of the file names] [folder]. Run after anything that writes a 2048 texture."""
import sys
from pathlib import Path

from PIL import Image

WORLD = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'tex'
LARGEST = 1024
# Relief maps store a direction in red and green, so they keep full colour resolution.
SETTINGS = {'.webp': {'quality': 90, 'method': 6}, '.avif': {'quality': 80, 'subsampling': '4:4:4', 'speed': 4}}


def main(start: str = '', folder: str | Path = WORLD) -> None:
    paths = sorted(Path(folder).glob(f'{start}*'))
    if not paths:
        raise FileNotFoundError(f'No texture in {folder} starts with {start}')
    for path in paths:
        if path.stem.endswith('_lite') or path.suffix not in SETTINGS:
            continue
        with Image.open(path) as image:
            if min(image.size) <= LARGEST:
                continue
            small = image.resize((LARGEST, LARGEST * image.height // image.width), Image.Resampling.LANCZOS)
            out = path.with_stem(f'{path.stem}_lite')
            small.save(out, **SETTINGS[path.suffix])
            print(out.name, small.mode, path.stat().st_size // 1024, 'KB ->', out.stat().st_size // 1024, 'KB')


main(*sys.argv[1:])
