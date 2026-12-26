#!/usr/bin/env python3
"""Regenerates every image and font the site ships, from the app repo and a
folder of real device captures.

    python3 tools/build-assets.py [--shots DIR] [--app DIR]

Captures are 1170x2532 iPhone screenshots of ritsu! 3.2.3. Crop boxes below are
in those pixels; if you re-shoot, check the boxes still frame the same thing.
Nothing here draws UI: every image is a crop of a real capture or an asset
straight from the app.
"""
import argparse
import os
import shutil
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
HOME = Path.home()
p = argparse.ArgumentParser()
p.add_argument("--shots", default=HOME / "Desktop" / "ritsu! 3.2.3")
p.add_argument("--app", default=HOME / "Documents" / "Projects" / "osu!companion")
args = p.parse_args()
SHOTS, APP = Path(args.shots), Path(args.app)

IMG = ROOT / "public" / "img"
FONTS = ROOT / "public" / "fonts"
shutil.rmtree(IMG, ignore_errors=True)  # stale crops never linger
IMG.mkdir(parents=True, exist_ok=True)
FONTS.mkdir(parents=True, exist_ok=True)


def webp(im: Image.Image, name: str, widths, quality=82):
    """writes name-<w>.webp for each width (never upscales)."""
    im = im.convert("RGB")
    for w in widths:
        w = min(w, im.width)
        h = round(im.height * w / im.width)
        out = IMG / f"{name}-{w}.webp"
        im.resize((w, h), Image.LANCZOS).save(out, "WEBP", quality=quality, method=6)
    return [min(w, im.width) for w in widths]


def shot(name):
    return Image.open(SHOTS / f"{name}.PNG")


# ── full screens shown inside the CSS phone (390pt wide at 3x) ──────────
SCREENS = {
    "home": "HOME",
    "maps": "MAPS",
    "beatmap": "BEATMAPPAGE",
    "stats": "STATSHISTORYTOP",
    "insights": "STATSHISTORYSCROLL",
    "score": "PLAYSSCOREOPEN",
}
for name, n in SCREENS.items():
    webp(shot(n), f"screen-{name}", [440, 780, 1170])

# the big cover from the beatmap page hero, clear of the back button and title
webp(shot("BEATMAPPAGE").crop((0, 300, 1170, 920)), "art-cover-wide", [800, 1170])

# the member card on Me, without the screen around it. a regular member card
# for a made-up player (winstonsk, ID 1234 5678, guest avatar), rendered by
# the app's preview build on an iPhone 17 Pro simulator, so no real account
# is shown on the site.
card = Image.open(ROOT / "tools" / "card-sample.png")
webp(card.crop((60, 606, 1146, 1291)), "card", [525, 1086])

# avatar, inside the violet ring
av = shot("HOME").crop((82, 172, 190, 280)).convert("RGB")
mask = Image.new("L", av.size, 0)
ImageDraw.Draw(mask).ellipse((0, 0, av.width - 1, av.height - 1), fill=255)
av.putalpha(mask)
av.resize((112, 112), Image.LANCZOS).save(IMG / "avatar-112.webp", "WEBP", quality=88)

# ── app icon → favicons ────────────────────────────────────────────────
icon = Image.open(APP / "assets" / "icons" / "app_icon_1024.png").convert("RGB")
for s in (32, 180, 192, 512):
    icon.resize((s, s), Image.LANCZOS).save(ROOT / "public" / f"icon-{s}.png", optimize=True)
webp(icon, "app-icon", [256])

# ── fonts: subset the app's variable fonts, keep both axes ─────────────
LATIN = (
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,"
    "U+2000-206F,U+2190-2193,U+2122,U+2191,U+2193,U+2212,U+2215,U+25B2,U+25BC,U+2605"
)


def woff2(src: Path, dst: str, unicodes: str):
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = ["*"]
    opts.notdef_outline = True
    font = TTFont(src)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=subset.parse_unicodes(unicodes))
    sub.subset(font)
    font.flavor = "woff2"
    font.save(FONTS / dst)


woff2(APP / "assets/fonts/Archivo-Variable.ttf", "archivo-var.woff2", LATIN)
woff2(APP / "assets/fonts/Inter-Variable.ttf", "inter-var.woff2", LATIN)
# 律 and the member card ranks: 会員 古参 創設者 共同創設者
woff2(APP / "assets/fonts/ZenKakuGothicNew-Black-ritsu.ttf", "zen-ritsu.woff2", "U+4F1A,U+5171,U+5275,U+53C2,U+53E4,U+540C,U+54E1,U+5F8B,U+8005,U+8A2D")
for lic in ("OFL-Archivo.txt", "OFL-Inter.txt", "OFL-ZenKakuGothicNew.txt"):
    shutil.copy(APP / "assets/fonts" / lic, FONTS / lic)

print("images:", len(list(IMG.iterdir())), "fonts:", [f.name for f in FONTS.iterdir()])


# the plays list, then the score sheet from the capture with it open, so the
# sheet can slide up over the list.
SHEET_TOP = 974
webp(shot("PLAYS").crop((0, 0, 1170, SHEET_TOP)), "screen-score-list", [780, 1170])
webp(shot("PLAYSSCOREOPEN").crop((0, SHEET_TOP, 1170, 2532)), "screen-score-sheet", [780, 1170])
