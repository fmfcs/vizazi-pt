"""Rename + resize the WhatsApp source photos into web-ready assets under media/.

Reads media-source/, writes:
  media/full/<name>.webp|.jpg    1200px wide - used by the lightbox
  media/thumb/<name>.webp|.jpg    600px wide - used by the gallery grid

Run:  python tools/build-media.py
"""

import json
import os
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "media-source")
OUT = os.path.join(ROOT, "media")

PREFIX = "WhatsApp Image 2026-08-12 at 6.33.59 PM"

# (source suffix, new name, room key) in the order they should appear on the site.
# Captions and the room labels themselves live in content.js.
PHOTOS = [
    ("(13)", "pool", "outdoor"),
    ("(12)", "pool-garden", "outdoor"),
    ("(18)", "living-room", "living"),
    ("(20)", "living-room-wide", "living"),
    ("(23)", "living-room-tv", "living"),
    ("(21)", "living-dining", "living"),
    ("(22)", "dining-room", "living"),
    ("(24)", "dining-table", "living"),
    ("(8)", "kitchen", "kitchen"),
    ("(7)", "kitchen-nook", "kitchen"),
    ("(11)", "kitchen-lounge", "kitchen"),
    ("(26)", "suite", "bedrooms"),
    ("(25)", "suite-dressing", "bedrooms"),
    ("(14)", "kids-bedroom", "bedrooms"),
    ("(17)", "kids-bedroom-patio", "bedrooms"),
    ("(15)", "third-bedroom", "bedrooms"),
    ("(16)", "third-bedroom-wide", "bedrooms"),
    ("(10)", "patio", "outdoor"),
    ("(9)", "patio-dining", "outdoor"),
    ("", "hallway-kitchen", "interior"),
    ("(1)", "hallway-shelving", "interior"),
    ("(19)", "hallway-entrance", "interior"),
    ("(6)", "storage-entrance", "utility"),
    ("(3)", "storage-room", "utility"),
    ("(4)", "storage-utility", "utility"),
    ("(5)", "laundry", "utility"),
    ("(2)", "laundry-sink", "utility"),
]

SIZES = {"full": 1200, "thumb": 600}

# Which source photo becomes the link-preview card, and where to centre the
# landscape crop vertically (0 = top, 1 = bottom). "(13)" is the pool.
SOCIAL_CARD = "(13)"
SOCIAL_CARD_FOCUS = 0.34


def source_path(suffix):
    name = PREFIX + (" " + suffix if suffix else "") + ".jpeg"
    return os.path.join(SRC, name)


def main():
    for sub in SIZES:
        os.makedirs(os.path.join(OUT, sub), exist_ok=True)

    manifest = []
    for index, (suffix, name, room) in enumerate(PHOTOS, start=1):
        path = source_path(suffix)
        if not os.path.exists(path):
            raise SystemExit("missing source: " + path)

        slug = "{:02d}-{}".format(index, name)
        im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")

        for sub, width in SIZES.items():
            height = round(im.height * width / im.width)
            resized = im.resize((width, height), Image.LANCZOS)
            base = os.path.join(OUT, sub, slug)
            resized.save(base + ".jpg", "JPEG", quality=82, optimize=True, progressive=True)
            resized.save(base + ".webp", "WEBP", quality=80, method=6)

        manifest.append({"slug": slug, "room": room, "w": im.width, "h": im.height})
        print("{:<26} <- {}".format(slug, os.path.basename(path)))

    with open(os.path.join(OUT, "photos.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2)

    build_social_card()
    print("\n{} photos written to {}".format(len(manifest), OUT))


def build_social_card():
    """Landscape 1200x630 card for WhatsApp / Facebook link previews.

    Every source photo is portrait, and link previews crop to landscape, so
    choosing the crop here beats letting each platform guess at it."""
    src = source_path(SOCIAL_CARD)
    im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
    height = round(im.width * 630 / 1200)
    top = round((im.height - height) * SOCIAL_CARD_FOCUS)
    card = im.crop((0, top, im.width, top + height)).resize((1200, 630), Image.LANCZOS)
    card.save(os.path.join(OUT, "social-card.jpg"), "JPEG",
              quality=84, optimize=True, progressive=True)
    print("{:<26} <- {} (1200x630)".format("social-card.jpg", os.path.basename(src)))


if __name__ == "__main__":
    main()
