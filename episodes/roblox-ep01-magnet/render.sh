#!/usr/bin/env bash
# Render satu segmen "Tas Tahu Duluan" ep01 magnet (blocky, three.js).
# segment.txt berisi "START END" frame range inklusif (60fps, total 2400 frame, 40 dtk).
# Range dipecah 4 worker capture paralel (Chromium SwiftShader), retry sekali
# untuk sub yang gagal. Output: roblox-ep01-magnet.mp4 (segmen silent) di folder ini.
# Watermark/VO/SFX dimux lokal setelah semua segmen turun (build.py post_process).
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EPISODE="$(basename "$DIR")"
read -r START END < "$DIR/segment.txt"
echo "segment frames $START-$END"
cd "$DIR"
echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"
echo "== three.js vendor (kit bersama: three@0.169.0)"
if [ ! -f work/vendor/three/three.module.js ]; then
  npm install --no-audit --no-fund --prefix "$DIR/.three-npm" three@0.169.0
  mkdir -p work/vendor/three/addons/environments
  cp .three-npm/node_modules/three/build/three.module.js work/vendor/three/
  cp .three-npm/node_modules/three/examples/jsm/environments/RoomEnvironment.js \
     work/vendor/three/addons/environments/
fi
free -m || true
df -h . || true
TOTAL=$((END - START + 1))
WORKERS=4
SUB=$(( (TOTAL + WORKERS - 1) / WORKERS ))
render_sub() {
  local i="$1" S="$2" E="$3"
  echo "sub $i frames $S-$E"
  NODE_PATH="$ROOT/node_modules" node capture.js "sub$i" "$S" "$E" "$DIR/sub-$i.mp4" \
    > "$DIR/sub-$i.log" 2>&1
}
pids=()
ranges=()
for i in 0 1 2 3; do
  S=$((START + i * SUB))
  E=$((S + SUB - 1)); [ "$E" -gt "$END" ] && E=$END
  [ "$S" -gt "$END" ] && continue
  ranges+=("$i $S $E")
  render_sub "$i" "$S" "$E" &
  pids+=($!)
done
fail=()
for p in "${pids[@]}"; do wait "$p" || fail+=("$p"); done
# retry sekali, berurutan, sub yang file-nya tidak ada / frame-nya kurang
for r in "${ranges[@]}"; do
  set -- $r; i="$1"; S="$2"; E="$3"
  want=$((E - S + 1))
  got=0
  if [ -f "$DIR/sub-$i.mp4" ]; then
    got=$(ffprobe -v error -count_frames -select_streams v:0 \
      -show_entries stream=nb_read_frames -of csv=p=0 "$DIR/sub-$i.mp4" || echo 0)
  fi
  echo "sub $i frames got=$got want=$want"
  if [ "$got" != "$want" ]; then
    echo "--- sub-$i log tail"; tail -20 "$DIR/sub-$i.log" || true
    echo "retry sub $i frames $S-$E"
    render_sub "$i" "$S" "$E" || { echo "sub $i retry failed"; tail -30 "$DIR/sub-$i.log"; exit 1; }
  fi
done
for r in "${ranges[@]}"; do set -- $r; echo "--- sub-$1 log tail"; tail -3 "$DIR/sub-$1.log"; done
: > "$DIR/list.txt"
for r in "${ranges[@]}"; do set -- $r; echo "file '$DIR/sub-$1.mp4'" >> "$DIR/list.txt"; done
ffmpeg -v error -y -f concat -safe 0 -i "$DIR/list.txt" -c copy "$DIR/$EPISODE.mp4"
ffprobe -v error -show_entries format=duration,size \
  -show_entries stream=width,height,r_frame_rate,avg_frame_rate,nb_frames \
  -of default=noprint_wrappers=1 "$DIR/$EPISODE.mp4"
ls -lh "$DIR/$EPISODE.mp4"
echo "done: $DIR/$EPISODE.mp4 segment $START-$END"
