#!/usr/bin/env bash
# Render one segment range of Seandainya Dunia ep02 matahari mati (Remotion).
# segment.txt holds "START END" frame range (60fps, total 2650 frames).
# Range split into 2 parallel sub-renders (ep01 lesson: 4 parallel Chromium/
# swiftshader instances starved the runner; 2 + retry-once is proven).
# Output: sd-ep02-matahari.mp4 (silent segment) in this folder.
set -euo pipefail
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
read -r START END < "$DIR/segment.txt"
echo "segment frames $START-$END"
PROJ="$DIR/project"
cd "$PROJ"
npm ci --no-audit --no-fund
npx remotion browser ensure
free -m || true
df -h . || true
TOTAL=$((END - START + 1))
SUB=$((TOTAL / 2))
render_sub() {
  local i="$1" S="$2" E="$3"
  echo "sub $i frames $S-$E"
  npx remotion render src/index.tsx MatahariFull "$DIR/sub-$i.mp4" \
    --frames=$S-$E --codec=h264 --crf=16 --concurrency=1 --timeout=180000 \
    --gl=angle --chromium-flags='{"enable-unsafe-swiftshader":true}' --muted \
    > "$DIR/sub-$i.log" 2>&1
}
pids=()
ranges=()
for i in 0 1; do
  S=$((START + i * SUB))
  if [ "$i" = "1" ]; then E=$END; else E=$((S + SUB - 1)); fi
  ranges+=("$S $E")
  render_sub "$i" "$S" "$E" &
  pids+=($!)
done
fail=()
for i in 0 1; do wait "${pids[$i]}" || fail+=("$i"); done
for i in "${fail[@]:-}"; do
  [ -n "$i" ] || continue
  echo "--- sub-$i failed, log tail"; tail -30 "$DIR/sub-$i.log" || true
  read -r S E <<< "${ranges[$i]}"
  echo "retry sub $i frames $S-$E"
  render_sub "$i" "$S" "$E" || { echo "sub $i retry failed"; tail -30 "$DIR/sub-$i.log" || true; exit 1; }
done
for i in 0 1; do echo "--- sub-$i log tail"; tail -5 "$DIR/sub-$i.log"; done
for i in 0 1; do echo "file '$DIR/sub-$i.mp4'"; done > "$DIR/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$DIR/list.txt" -c copy "$DIR/sd-ep02-matahari.mp4"
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,avg_frame_rate,nb_frames -of default=noprint_wrappers=1 "$DIR/sd-ep02-matahari.mp4"
ls -lh "$DIR/sd-ep02-matahari.mp4"
