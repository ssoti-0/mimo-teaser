#!/usr/bin/env python3
"""Turn a folder of rendered PNG frames into the site's butterfly sprite.

Usage:
    python3 scripts/make_sprite.py path/to/frames_dir

Reads every .png in the folder (sorted), crops to the shared alpha bounding
box, resizes to 220px tall, packs a horizontal strip, writes
public/creature/butterfly-sprite.webp + sprite.json. The site auto-detects
them on load; delete both to return to the built-in vector butterfly.
Blender: render the flap loop as RGBA PNGs (Film > Transparent), 12-36
frames, camera top-down.
"""
import json
import sys
from pathlib import Path

from PIL import Image


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    frames = sorted(src.glob('*.png'))
    if len(frames) < 2:
        sys.exit(f'Need at least 2 PNG frames in {src}')
    images = [Image.open(f).convert('RGBA') for f in frames]
    boxes = [im.getbbox() for im in images]
    left = min(b[0] for b in boxes)
    top = min(b[1] for b in boxes)
    right = max(b[2] for b in boxes)
    bottom = max(b[3] for b in boxes)
    target_h = 220
    cropped = [im.crop((left, top, right, bottom)) for im in images]
    scale = target_h / cropped[0].height
    w = round(cropped[0].width * scale)
    resized = [im.resize((w, target_h), Image.LANCZOS) for im in cropped]
    strip = Image.new('RGBA', (w * len(resized), target_h), (0, 0, 0, 0))
    for i, im in enumerate(resized):
        strip.paste(im, (i * w, 0))
    out = Path(__file__).resolve().parent.parent / 'public' / 'creature'
    out.mkdir(parents=True, exist_ok=True)
    strip.save(out / 'butterfly-sprite.webp', 'WEBP', quality=90)
    (out / 'sprite.json').write_text(json.dumps({'frames': len(resized), 'frameWidth': w, 'frameHeight': target_h}))
    print(f'Wrote {len(resized)} frames ({w}x{target_h}) -> butterfly-sprite.webp + sprite.json')


if __name__ == '__main__':
    main()
