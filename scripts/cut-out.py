"""Removes photo backgrounds. Free: the model runs on this computer, no account or API.

Setup once:  pip install "rembg[cpu]"
Use:         python scripts/cut-out.py photos/ cutouts/
"""
import sys
from pathlib import Path

from PIL import Image, ImageOps
from rembg import new_session, remove

source, target = map(Path, sys.argv[1:3])
target.mkdir(parents=True, exist_ok=True)
session = new_session('isnet-general-use')

for photo in sorted(source.iterdir()):
    if photo.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.webp'}:
        continue
    image = ImageOps.exif_transpose(Image.open(photo)).convert('RGB')
    remove(image, session=session).save(target / f'{photo.stem}.webp', quality=88)
    print(photo.name)
