#!/bin/bash
# Regenerate icons from icons/logo-art.jpg (decode logo-art.jpg.b64 first: base64 -d logo-art.jpg.b64 > logo-art.jpg)
# Requires ImageMagick. Produces web icons and Android launcher PNGs (rounded 3-tile logo).
set -e
SRC=${1:-icons/logo-art.jpg}
for s in 72 96 128 144 152 192 384 512; do magick "$SRC" -resize ${s}x${s} icons/icon-${s}x${s}.png; done
magick "$SRC" -resize 512x512 icon.png
for d in mdpi:48 hdpi:72 xhdpi:96 xxhdpi:144 xxxhdpi:192; do n=${d%%:*}; s=${d##*:}; for f in ic_launcher ic_launcher_round ic_launcher_foreground; do magick "$SRC" -resize ${s}x${s} android/app/src/main/res/mipmap-$n/$f.png; done; done
