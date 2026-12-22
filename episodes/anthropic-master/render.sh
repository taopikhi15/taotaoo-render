#!/usr/bin/env bash
# Render the /anthropic master WITHOUT title (empty spec title): 264 frames, 1080x1920, 60 fps.
# Frames are captured with Playwright hf-seek (HyperFrames times out on this
# template in SwiftShader). Workers take whole world segments so each
# non-live world's one-time expose is paid once, not once per worker:
#   savanna 0-35, steppe 36-70, sea 71-106, dune 107-123, ice 124-138,
#   orbit 139-151, moon 152-163, mars 164-263 (cuts at 60 fps, END=164).
# Optimized profile (benchmarked locally, SSIM >= 0.98 vs full profile):
# non-live expose 12 samples (was 28), live sea 4 / savanna+steppe 3 samples
# (was 8/4), relief map 1024x1280 (was 2048x2560), traveller SS 2 (was 3).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EPISODE="$(basename "$DIR")"
TOTAL=264
cd "$DIR"

echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"

echo "== prepare template at 60 fps"
python3 prepare.py

echo "== capture $TOTAL frames, segment workers"
rm -rf frames
mkdir -p frames
groups=(
  "savanna 0-35"
  "steppe 36-70"
  "sea 71-106"
  "dune-ice 107-138"
  "orbit-moon 139-163"
  "mars 164-263"
)
pids=()
for g in "${groups[@]}"; do
  set -- $g
  NODE_PATH="$ROOT/node_modules" node capture.js "$1" "$2" > "capture-$1.log" 2>&1 &
  pids+=($!)
done
fail=0
for p in "${pids[@]}"; do wait "$p" || fail=1; done
for f in capture-*.log; do echo "--- $f"; cat "$f"; done
count=$(ls frames/frame-????.png 2>/dev/null | wc -l)
if [ "$fail" != "0" ] || [ "$count" -ne "$TOTAL" ]; then
  echo "frame capture failed: $count/$TOTAL frames"; exit 1
fi

echo "== encode 60 fps"
ffmpeg -v error -y -framerate 60 -i frames/frame-%04d.png \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 18 -preset medium \
  -r 60 -movflags +faststart "$EPISODE.mp4"
ls -lh "$EPISODE.mp4"
echo "done: $DIR/$EPISODE.mp4"
