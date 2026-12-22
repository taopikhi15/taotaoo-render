#!/usr/bin/env bash
# Render the /anthropic shot "Terus berjalan": 264 frames, 1080x1920, 60 fps.
# Frames are captured with Playwright hf-seek (HyperFrames times out on this
# template in SwiftShader), strided across parallel workers so the expensive
# live-shader worlds (savanna/steppe/sea) are spread evenly, then encoded.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EPISODE="$(basename "$DIR")"
WORKERS="${WORKERS:-4}"
TOTAL=264
cd "$DIR"

echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"

echo "== prepare template at 60 fps"
python3 prepare.py

echo "== capture $TOTAL frames with $WORKERS workers"
rm -rf frames
mkdir -p frames
pids=()
for ((w = 0; w < WORKERS; w++)); do
  NODE_PATH="$ROOT/node_modules" node capture.js "$w" "$WORKERS" "$TOTAL" > "capture-$w.log" 2>&1 &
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
