#!/usr/bin/env bash
# Turn a slide PDF into page images for the project slide viewer.
# Usage: scripts/pdf-to-slides.sh <deck.pdf> <project-id>
# Output: site/assets/slides/<id>.pdf and site/assets/slides/<id>/01.jpg, 02.jpg, ...
# Then add to the project in site/js/data/projects.js:
#   slides: { dir: "assets/slides/<id>/", count: <pages>, ext: "jpg", pdf: "assets/slides/<id>.pdf" }
# Needs pdftoppm (poppler-utils).
set -euo pipefail
pdf="$1"; id="$2"
out="site/assets/slides/$id"
mkdir -p "$out"
cp "$pdf" "site/assets/slides/$id.pdf"
pdftoppm -jpeg -jpegopt quality=85 -scale-to-x 1920 -scale-to-y -1 "$pdf" "$out/p"
i=0
for f in $(ls "$out"/p-*.jpg | sort -V); do
  i=$((i + 1))
  mv "$f" "$out/$(printf '%02d' "$i").jpg"
done
echo "pages: $i"
