#!/usr/bin/env bash
# Episode penuh 2.5D Seandainya Dunia: kompositor PIL, render GitHub Actions.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
EPISODE="$(basename "$DIR")"
cd "$DIR"
echo "== decode base64 assets"
bash "$ROOT/scripts/decode-assets.sh" "$DIR"
echo "== render frames + encode (WORKERS=${WORKERS:-4})"
OUT_NAME="$EPISODE.mp4" WORKERS="${WORKERS:-4}" python3 build_episode.py
ls -lh "$EPISODE.mp4"
echo "done: $DIR/$EPISODE.mp4"
