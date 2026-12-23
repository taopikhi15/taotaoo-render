#!/usr/bin/env bash
# Render one segment range of Seandainya Dunia ep01 cartoon-3d (Remotion).
# segment.txt holds "START END" frame range (60fps, total 2496 frames).
# The range is split into 4 parallel sub-renders of equal size.
# Output: sd-ep01-cartoon3d.mp4 (silent segment) in this folder.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
read -r START END < "$DIR/segment.txt"
echo "segment frames $START-$END"
PROJ="$ROOT/cartoon3d/sd-ep01-gravitasi/project"
cd "$PROJ"
npm ci --no-audit --no-fund
npx remotion browser ensure
TOTAL=$((END - START + 1))
SUB=$((TOTAL / 4))
pids=()
for i in 0 1 2 3; do
  S=$((START + i * SUB))
  if [ "$i" = "3" ]; then E=$END; else E=$((S + SUB - 1)); fi
  echo "sub $i frames $S-$E"
  npx remotion render src/index.tsx GravitasiFull "$DIR/sub-$i.mp4" \
    --frames=$S-$E --codec=h264 --crf=16 --concurrency=1 \
    --gl=angle --chromium-flags='{"enable-unsafe-swiftshader":true}' --muted \
    > "$DIR/sub-$i.log" 2>&1 &
  pids+=($!)
done
fail=0
for p in "${pids[@]}"; do wait "$p" || fail=1; done
for i in 0 1 2 3; do echo "--- sub-$i log tail"; tail -5 "$DIR/sub-$i.log"; done
if [ "$fail" != "0" ]; then echo "sub render failed"; exit 1; fi
for i in 0 1 2 3; do echo "file '$DIR/sub-$i.mp4'"; done > "$DIR/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$DIR/list.txt" -c copy "$DIR/sd-ep01-cartoon3d.mp4"
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,avg_frame_rate,nb_frames -of default=noprint_wrappers=1 "$DIR/sd-ep01-cartoon3d.mp4"
ls -lh "$DIR/sd-ep01-cartoon3d.mp4"
