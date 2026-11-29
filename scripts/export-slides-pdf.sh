#!/usr/bin/env bash
# Exports the Session 1 slides to PDF in English and French, using headless Chrome.
# Run from anywhere:  npm run pdf:slides   (or bash scripts/export-slides-pdf.sh)
# Re-run after editing index.html or slides-fr.js, then commit the PDFs.
set -euo pipefail

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
DIR="$(cd "$(dirname "$0")/../course-1/slides" && pwd)"

for lang in en fr; do
  out="$DIR/session-1-slides-$lang.pdf"
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
    --virtual-time-budget=8000 \
    --print-to-pdf="$out" \
    "file://$DIR/index.html?lang=$lang" 2>/dev/null
  echo "Wrote $out"
done
