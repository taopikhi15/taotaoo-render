#!/usr/bin/env bash
# Render one episode end to end on a GitHub Actions runner.
# Usage: bash engine/render-ci.sh <episode-folder-name>
# The episode must live in episodes/<name>/ with web/index.html, web/shots.js,
# web/words.js, web/warp.js, audio.py and audio/vo.wav (or vo.wav.b64).
# Word timings are precomputed (SKIP_ALIGN equivalent): no TTS/aligner models.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
REQUESTED="${1:?usage: render-ci.sh <episode>}"
# Push-triggered runs always pass the workflow default episode. The committed
# marker episodes/render-target.txt names the episode a push should render,
# so authoring a new episode renders that episode, not the default.
EPISODE="$REQUESTED"
if [ -f "$ROOT/episodes/render-target.txt" ]; then
  TARGET="$(tr -d '[:space:]' < "$ROOT/episodes/render-target.txt")"
  if [ -n "$TARGET" ] && [ -d "$ROOT/episodes/$TARGET" ]; then EPISODE="$TARGET"; fi
fi
echo "requested episode: $REQUESTED; rendering: $EPISODE"
DIR="$ROOT/episodes/$EPISODE"
WORKERS="${WORKERS:-4}"
[ -d "$DIR" ] || { echo "episode not found: $DIR"; exit 1; }
cd "$DIR"

# /anthropic shots are not stick-figure episodes: no VO/audio/shots.js.
# Their own render.sh captures frames and encodes the MP4; mirror it to the
# requested episode folder so the workflow probe/artifact steps find it.
if [ -f "$DIR/render.sh" ]; then
  WORKERS="$WORKERS" bash "$DIR/render.sh"
  if [ "$EPISODE" != "$REQUESTED" ]; then
    cp "$DIR/$EPISODE.mp4" "$ROOT/episodes/$REQUESTED/$REQUESTED.mp4"
    echo "mirrored to episodes/$REQUESTED/$REQUESTED.mp4 for workflow artifact step"
  fi
  echo "done: $DIR/$EPISODE.mp4"
  exit 0
fi
mkdir -p audio

echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"

# VO may ship as compact vo.mp3.b64 instead of vo.wav.b64; decode-assets
# already turned it into audio/vo.mp3, convert losslessly to wav for mixing.
if [ ! -f audio/vo.wav ] && [ -f audio/vo.mp3 ]; then
  ffmpeg -v error -y -i audio/vo.mp3 -ac 1 -ar 44100 audio/vo.wav
fi
[ -f audio/vo.wav ] || { echo "audio/vo.wav missing (expected vo.wav, vo.wav.b64 or vo.mp3.b64)"; exit 1; }
# NOTE: vo.wav is NOT silence-trimmed here. Episode word timings
# (web/words.js) are built against the untrimmed file, including its
# intentional leading gap, so trimming would desync captions and SFX.

echo "== music + sfx mix"
python3 audio.py
[ -f audio/mix.wav ] || { echo "audio.py did not produce audio/mix.wav"; exit 1; }

echo "== rendering shots with $WORKERS workers"
rm -rf seg; mkdir -p seg
N=$(grep -c "SHOTS.push" web/shots.js)
echo "shots: $N"
pids=()
for ((w = 0; w < WORKERS; w++)); do
  ids=""; for ((i = w; i < N; i += WORKERS)); do ids="${ids:+$ids,}$i"; done
  [ -n "$ids" ] && { NODE_PATH="$ROOT/node_modules" node "$ROOT/engine/render.js" segments "$ids" > "seg/log$w.txt" 2>&1 & pids+=($!); }
done
fail=0
for p in "${pids[@]}"; do wait "$p" || fail=1; done
for f in seg/log*.txt; do echo "--- $f"; cat "$f"; done
count=$(ls seg/shot_??.mp4 2>/dev/null | wc -l)
if [ "$fail" != "0" ] || [ "$count" -ne "$N" ]; then
  echo "shot render failed: $count/$N segments"; exit 1
fi
for f in seg/shot_??.mp4; do echo "file '$PWD/$f'"; done > seg/list.txt
ffmpeg -v error -y -f concat -safe 0 -i seg/list.txt -c copy silent.mp4

echo "== final mux"
ffmpeg -v error -y -i silent.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy \
  -af "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9" \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$EPISODE.part.mp4"
mv "$EPISODE.part.mp4" "$EPISODE.mp4"
ls -lh "$EPISODE.mp4"
# The workflow probe/artifact steps address episodes/$REQUESTED/$REQUESTED.mp4
# (the workflow default on push). Mirror the rendered file there when the
# marker redirected the render, so those steps find the fresh result.
if [ "$EPISODE" != "$REQUESTED" ]; then
  cp "$EPISODE.mp4" "$ROOT/episodes/$REQUESTED/$REQUESTED.mp4"
  echo "mirrored to episodes/$REQUESTED/$REQUESTED.mp4 for workflow artifact step"
fi
echo "done: $DIR/$EPISODE.mp4"
