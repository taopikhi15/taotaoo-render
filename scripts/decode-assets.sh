#!/usr/bin/env bash
# Decode every *.b64 asset under a directory back to its binary file.
# Binary assets (voice wav, fonts) are stored base64-encoded in this repo
# because the upload path only accepts UTF-8 text files. Large assets may
# be split into <name>.b64.part01, .part02, ... chunks (upload size limit);
# they are concatenated in order before decoding.
set -euo pipefail
DIR="${1:?usage: decode-assets.sh <dir>}"

# Split assets: one entry per .part01, reassemble all parts in order.
find "$DIR" -name '*.b64.part01' -print0 | while IFS= read -r -d '' first; do
  base="${first%.part01}"          # e.g. .../vo.wav.b64
  out="${base%.b64}"               # e.g. .../vo.wav
  cat "$base".part* | base64 -d > "$out"
  echo "decoded $base.part* -> $out ($(stat -c%s "$out") bytes)"
done

# Whole (unsplit) assets.
find "$DIR" -name '*.b64' -print0 | while IFS= read -r -d '' f; do
  out="${f%.b64}"
  base64 -d "$f" > "$out"
  echo "decoded $f -> $out ($(stat -c%s "$out") bytes)"
done
