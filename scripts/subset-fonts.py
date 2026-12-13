"""Make the Latin-only WOFF2 fonts in app/fonts from the originals in public/assets.

Run after replacing a font, or after adding text that needs a character outside
the ranges below:

    uv run --with fonttools --with brotli python scripts/subset-fonts.py
"""

from io import BytesIO
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public" / "assets"
OUTPUT = ROOT / "app" / "fonts"

# Google Fonts' "latin" ranges, plus the left and right arrows and the
# subscript two used in "CO₂".
UNICODES = (
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,"
    "U+0308,U+0329,U+2000-206F,U+2082,U+20AC,U+2122,U+2190-2193,U+2212,"
    "U+2215,U+FEFF,U+FFFD"
)

# Each font, with the weight range to keep if it is a variable font that the
# site does not use in full (see app/layout.tsx).
FONTS = {
    "manrope-variable": (400, 700),
    "poppins-400": None,
    "poppins-700": None,
    "archivo-black": None,
    "ibm-plex-mono-400": None,
    "public-sans-variable": None,
}

OUTPUT.mkdir(parents=True, exist_ok=True)
for name, weights in FONTS.items():
    source = SOURCE / f"{name}.ttf"
    font = TTFont(source, recalcTimestamp=False)
    if weights:
        narrowed = BytesIO()
        instancer.instantiateVariableFont(font, {"wght": weights}).save(narrowed)
        # The subsetter needs a freshly loaded font after instancing.
        font = TTFont(narrowed, recalcTimestamp=False)

    options = subset.Options()
    options.flavor = "woff2"
    # The defaults plus tabular figures, for Tailwind's `tabular-nums`.
    options.layout_features = [*options.layout_features, "tnum"]
    options.name_IDs = ["*"]
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=subset.parse_unicodes(UNICODES))
    subsetter.subset(font)

    target = OUTPUT / f"{name}.woff2"
    subset.save_font(font, target, options)
    print(f"{name}: {source.stat().st_size:,} -> {target.stat().st_size:,} bytes")
