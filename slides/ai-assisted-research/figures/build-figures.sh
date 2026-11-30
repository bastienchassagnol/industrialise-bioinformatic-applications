#!/usr/bin/env bash
# SVG-first build for the slide schematics. See latex-scientific.
set -euo pipefail
cd "$(dirname "$0")"

# Pass file names to rebuild only those; the default rebuilds every figure.
files=("$@")
[ ${#files[@]} -eq 0 ] && files=(fig-*.tex)
for tex in "${files[@]}"; do
  stem="${tex%.tex}"
  lualatex -interaction=nonstopmode -halt-on-error "$tex"
  qpdf --qdf --object-streams=disable "${stem}.pdf" "${stem}-qdf.pdf"
  sed 's/STIXTwoMath-Regular/STIXTwoMathOutlined/g' \
    "${stem}-qdf.pdf" > "${stem}-src.pdf"
  inkscape "${stem}-src.pdf" --pages=1 \
    --pdf-font-strategy=draw-missing \
    --export-plain-svg -o "${stem}-edit.svg"
  inkscape "${stem}-edit.svg" --export-text-to-path \
    --export-plain-svg -o "${stem}.svg"
  rm -f "${stem}.aux" "${stem}.log" "${stem}.pdf" \
    "${stem}-qdf.pdf" "${stem}-src.pdf"
  echo "built ${stem}.svg"
done
