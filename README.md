# taotaoo-render

Pipeline render episode animasi stick-figure Tao vs Pak Darman (9:16,
1080x1920, 60fps) yang dijalankan di GitHub Actions. Authoring episode
dilakukan di luar repo ini; repo ini hanya menerima file episode jadi,
me-render-nya di runner, dan meng-upload MP4 final sebagai workflow artifact.

> **PERINGATAN: repo ini PUBLIK.** Semua isi repo — kode, naskah, file suara
> (termasuk yang di-encode base64 `.b64`), dan font — bisa dilihat dan
> diunduh siapa saja di internet. Jangan pernah memasukkan secret, token,
> password, API key, atau data pribadi ke repo ini.

## Cara render

Otomatis: setiap push yang menyentuh `episodes/**`, `engine/**`, workflow,
`package.json`, atau `requirements.txt` memicu workflow **Render episode**.
Push me-render episode yang dinamai di `episodes/render-target.txt`
(marker target render; ubah isinya saat menambah episode baru), bukan
selalu episode default workflow.

Manual: tab **Actions → Render episode → Run workflow**, isi nama episode
(default `tao-paku-stick`).

Hasilnya ada di halaman run sebagai artifact `<episode>-mp4`
(MP4 + `ffprobe.txt`), disimpan 7 hari lalu terhapus otomatis.
Unduh MP4-nya dari sana untuk QC/publikasi.

## Menambah episode baru

1. Buat folder `episodes/<nama-episode>/` berisi:
   - `script.json`, `captions.json`
   - `audio.py` (musik + SFX, menghasilkan `audio/mix.wav`)
   - `audio/vo.mp3.b64` (ringkas, disarankan) atau `audio/vo.wav.b64` —
     voiceover, di-encode base64 (`base64 -w 76 vo.mp3 > vo.mp3.b64`);
     timing kata harus sudah jadi.
     Kalau file-nya besar, pecah jadi `vo.wav.b64.part01`, `.part02`, dst
     (maks ~1,5MB per part, batas ukuran upload) — decoder menyambungnya
     kembali otomatis sebelum render
   - `web/index.html`, `web/*.js` (`lib/chars/env/shots/main/words/warp`)
   - `web/fonts/*.ttf.b64` + lisensi font (`.txt`)
2. Push. Workflow me-render episode default; untuk episode lain pakai
   **Run workflow** dan isi namanya.

Catatan format: aset binary disimpan sebagai `.b64` karena jalur upload yang
dipakai hanya menerima file teks UTF-8. Workflow men-decode-nya kembali
sebelum render (`scripts/decode-assets.sh`).

## Batas nyata (bukan "unlimited" mutlak)

- Runner standar publik (`ubuntu-latest`, 4 vCPU) gratis untuk repo publik,
  tapi satu job maksimal **6 jam** dan workflow di sini dibatasi 120 menit.
- Artifact storage terbatas dan artifact dihapus setelah retention
  (di sini 7 hari) — unduh MP4 final, jangan jadikan artifact arsip.
- Antrean runner bisa membuat run menunggu saat GitHub sibuk.
- Jangan pakai larger runner: itu berbayar.

## Struktur

```
.github/workflows/render.yml   workflow render (push + workflow_dispatch)
engine/render.js               renderer Playwright (canvas -> ffmpeg)
engine/render-ci.sh            decode aset, mix audio, render segmen paralel, mux
scripts/decode-assets.sh       decode *.b64 -> binary
episodes/render-target.txt     episode yang di-render saat push
episodes/tao-paku-stick/       episode "Trik Paku Tumpul" (Tao vs Pak Darman)
episodes/tao-es-batu/          episode "Kenapa Es Batu Mengapung?"
package.json                   playwright
requirements.txt               numpy, scipy, soundfile
```
