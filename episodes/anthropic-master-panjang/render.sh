#!/usr/bin/env bash
# Master-panjang /anthropic: 16 potongan unik, 660 frame capture 20fps
# (interpolasi ke 60fps dilakukan lokal), 1080x1920, tanpa judul.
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
echo "== capture $TOTAL frames @20fps, 8 segment workers (2 potongan/worker)"
rm -rf frames; mkdir -p frames
groups=(
  "g0 0-81" "g1 82-164" "g2 165-246" "g3 247-329"
  "g4 330-411" "g5 412-494" "g6 495-576" "g7 577-659"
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
