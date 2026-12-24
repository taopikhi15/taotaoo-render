#!/usr/bin/env bash
# Master Alam Indonesia /anthropic: 16 potongan unik, 660 frame capture 20fps
# (interpolasi ke 60fps dilakukan lokal), 1080x1920, tanpa judul/subtitle/watermark.
# Urutan: badai sawah hutan danau gua gunung sungai pantaiPagi hutanSenja
# gunungFajar danauMalam sawahSenja guaTerang sungaiSenja badaiReda pantai.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EPISODE="$(basename "$DIR")"
TOTAL=660
cd "$DIR"
echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"
echo "== prepare template"
python3 prepare.py
echo "== capture $TOTAL frames @20fps, 8 segment workers (dunia statis disebar)"
rm -rf frames; mkdir -p frames
# Potongan 41/42 frame; awal: 0 41 82 123 164 206 247 288 330 371 412 453 494 536 577 618.
# Dunia statis (sawah/gua/gunung + varian) expose sekali per worker: jangan
# menumpuk dua statis di satu worker. Pasangan: (badai,sawah) (hutan,danau)
# (gua,sungai) (gunung,pantaiPagi) (hutanSenja,gunungFajar)
# (danauMalam,sawahSenja) (guaTerang,sungaiSenja) (badaiReda,pantai).
groups=(
  "g0 0-81" "g1 82-163" "g2 164-205,247-287" "g3 206-246,288-329"
  "g4 330-411" "g5 412-493" "g6 494-576" "g7 577-659"
)
pids=()
for g in "${groups[@]}"; do
  set -- $g
  NODE_PATH="$ROOT/node_modules" node capture.js "$1" "$2" > "capture-$1.log" 2>&1 &
  pids+=($!)
done
fail=0
for p in "${pids[@]}"; do wait "$p" || fail=1; done
for f in capture-*.log; do echo "--- $f"; tail -3 "$f"; done
count=$(ls frames/frame-????.png 2>/dev/null | wc -l)
if [ "$fail" != "0" ] || [ "$count" -ne "$TOTAL" ]; then
  echo "frame capture failed: $count/$TOTAL frames"; exit 1
fi
echo "== encode 20fps"
ffmpeg -v error -y -framerate 20 -i frames/frame-%04d.png \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18 -preset medium \
  -r 20 -movflags +faststart "$EPISODE.mp4"
ls -lh "$EPISODE.mp4"
echo "done: $DIR/$EPISODE.mp4"
