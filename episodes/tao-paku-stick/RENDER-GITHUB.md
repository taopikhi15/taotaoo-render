# Render di GitHub Actions (bukan di sistem Muse)

Keputusan Taopik 22 Des 2026: render video penuh selalu di repo publik GitHub
(GitHub Actions). Muse hanya authoring file, memicu/memantau workflow, QC artifact.

## Struktur yang perlu masuk repo

```
skills/stick-figure/     <- dari ~/workspace/custom-skills/stick-figure/ (SKILL.md + engine/)
kit/                     <- HANYA README.md + package.json/package-lock.json
                            (jangan commit .venv/, node_modules/, ms-playwright/)
reels/pirate/            <- contoh bawaan (dari engine/template)
reels/tao-paku-stick/    <- project combine Tao vs Pak Darman (folder ini)
```

`engine/make.sh` mengharapkan kit di `../../kit` relatif terhadap `engine/`
(yaitu `skills/kit` bila skill di `skills/stick-figure`). Sesuaikan layout repo
atau symlink `skills/kit -> ../kit` di workflow.

## Setup di runner (ubuntu-latest)

```bash
sudo apt-get update && sudo apt-get install -y ffmpeg
python3 -m venv kit/.venv
kit/.venv/bin/pip install numpy scipy soundfile
cd kit && npm ci && PLAYWRIGHT_BROWSERS_PATH=$PWD/ms-playwright npx playwright install --only-shell chromium
```

Catatan: `make.sh` otomatis mengeset `NODE_PATH`, `PLAYWRIGHT_BROWSERS_PATH`,
dan mencari `CHROME` (chrome-headless-shell) di `kit/ms-playwright`.

## Perintah render persis

```bash
# contoh pirate (~37 dtk, VO + timing bawaan)
SKIP_ALIGN=1 WORKERS=4 bash skills/stick-figure/engine/make.sh reels/pirate
# -> reels/pirate/pirate.mp4

# combine Tao vs Pak Darman "Trik Paku Tumpul" (~59 dtk, VO kita sendiri di audio/vo.wav)
SKIP_ALIGN=1 WORKERS=4 bash skills/stick-figure/engine/make.sh reels/tao-paku-stick
# -> reels/tao-paku-stick/tao-paku-stick.mp4
```

Mode `keep` (default): memakai `audio/vo.wav` yang sudah ada
(pirate: dari `audio/vo_kokoro.wav`; Tao: VO gabungan kita).
`SKIP_ALIGN=1`: timing kata sudah jadi di `web/words.js`, aligner sherpa tidak
dipakai dan model Kokoro/sherpa memang tidak diperlukan (VO pakai punya kita).

Upload kedua MP4 sebagai workflow artifact, lalu QC: ffprobe
(1080x1920, durasi, stream audio) + contact sheet frame kunci.

## Status saat file ini ditulis

- Pirate: render lokal sempat jalan, 10 dari 12 segmen selesai
  (`reels/pirate/seg/shot_*.mp4`), lalu DIHENTIKAN atas instruksi Taopik
  sebelum `pirate.mp4` final terbentuk. Segmen parsial tidak perlu dibawa ke
  repo; render ulang bersih di Actions.
- Tao combine: authoring selesai (shots/env2/karakter/audio.py/VO/timing),
  QC stills lokal lolos (lihat `stills/contact-sheet.jpg`), render penuh
  BELUM dijalankan — menunggu GitHub Actions.
