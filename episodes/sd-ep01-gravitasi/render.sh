#!/usr/bin/env bash
# Seandainya Dunia ep01 gravitasi: capture Three.js 1080x1920 60fps penuh
# (2496 frame, 4 worker), mix audio synth, mux loudnorm -14 LUFS.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EPISODE="$(basename "$DIR")"
TOTAL=2496
WORKERS="${WORKERS:-4}"
cd "$DIR"
echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"
if [ ! -f audio/vo.wav ] && [ -f audio/vo.mp3 ]; then
  ffmpeg -v error -y -i audio/vo.mp3 -ac 1 -ar 44100 audio/vo.wav
fi
[ -f audio/vo.wav ] || { echo "audio/vo.wav missing"; exit 1; }
echo "== music + sfx mix"
python3 audio.py
[ -f audio/mix.wav ] || { echo "audio.py did not produce audio/mix.wav"; exit 1; }
echo "== capture $TOTAL frames @60fps, $WORKERS workers"
rm -rf frames; mkdir -p frames
PER=$(( (TOTAL + WORKERS - 1) / WORKERS ))
pids=()
for ((w = 0; w < WORKERS; w++)); do
  a=$((w * PER)); b=$((a + PER)); [ "$b" -gt "$TOTAL" ] && b=$TOTAL
  NODE_PATH="$ROOT/node_modules" node capture.js "$a" "$b" > "capture-$w.log" 2>&1 &
  pids+=($!)
done
fail=0
for p in "${pids[@]}"; do wait "$p" || fail=1; done
for f in capture-*.log; do echo "--- $f"; tail -4 "$f"; done
count=$(ls frames/f?????.jpg 2>/dev/null | wc -l)
if [ "$fail" != "0" ] || [ "$count" -ne "$TOTAL" ]; then
  echo "frame capture failed: $count/$TOTAL frames"; exit 1
fi
echo "== encode 60fps + mux"
ffmpeg -v error -y -framerate 60 -i frames/f%05d.jpg -i audio/mix.wav \
  -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -r 60 \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$EPISODE.part.mp4"
mv "$EPISODE.part.mp4" "$EPISODE.mp4"
rm -rf frames
ls -lh "$EPISODE.mp4"
echo "done: $DIR/$EPISODE.mp4"
