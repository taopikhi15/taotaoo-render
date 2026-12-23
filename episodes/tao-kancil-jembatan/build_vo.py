#!/usr/bin/env python3
"""Gabungkan VO kita episode Kancil dan Jembatan Bambu jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode lampu jalan. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 95-100,
Kancil avocado_v2:vg_id_f31 speed 100-108 (lincah, mid-high),
Buaya avocado_v2:vg_id_m41 speed 88-92 (berat, pelan).
BUKAN Kokoro bawaan kit.

Sumber mp3 per line: workspace/media-operations/content/
20261227_dongeng_kancil-jembatan/vo-src/ (di luar folder episode biar bersih).
Timing kata VO: proporsional per line (bobot panjang kata + jeda tanda baca).
Tulis script.json, captions.json, web/words.js, audio/words_ref.json,
web/warp.js (null), audio/timing.json (starts + spans segmen + total).
Sesudah ini: encode audio/vo.wav -> audio/vo.mp3 (mono 96k) -> base64
audio/vo.mp3.b64, lalu hapus vo.wav/vo.mp3 lokal (pola lampu jalan).
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(
    ROOT, '..', '..', '..', 'media-operations', 'content',
    '20261227_dongeng_kancil-jembatan', 'vo-src'))
SR = 44100

# (file, teks, start detik) — jeda antarline adalah beat visual (Kancil masuk,
# jembatan krak, buaya muncul, teman buaya nongol, berbaris, lompat ke darat,
# buaya sadar, reaksi moral, CTA).
SEGMENTS = [
    ("01-tao.mp3",    "Pak Darman, ceritain dongeng Kancil lagi dong!", 0.15),
    ("02-darman.mp3", "Dulu, Kancil mau menyeberang sungai. Tapi jembatan bambunya rapuh banget.", 3.40),
    ("03-kancil.mp3", "Waduh... sekali injak, bisa krak! Terus aku lewat mana?", 8.80),
    ("04-buaya.mp3",  "Hahaha! Lewat sini saja, Cil. Airnya dangkal kok...", 13.20),
    ("05-kancil.mp3", "Eh, Buaya! Kamu kuat ya? Teman-temanmu ada berapa sih?", 17.80),
    ("06-buaya.mp3",  "Banyak! Mau kuhitungkan? Eh, buat apa?", 22.20),
    ("07-kancil.mp3", "Berbaris yang rapi ya. Biar aku hitung satu-satu, biar nggak ada yang ketinggalan!", 26.60),
    ("08-kancil.mp3", "Satu... dua... tiga... empat... lima! Makasih ya, Buaya!", 31.80),
    ("09-buaya.mp3",  "Loh, kok kamu sudah di seberang?!", 37.20),
    ("10-darman.mp3", "Kancil selamat karena akalnya jalan, tapi langkahnya tetap hati-hati.", 40.60),
    ("11-darman.mp3", "Yang asal ngitung tanpa mikir, ya kayak Buaya... eh, kayak saya ngitung utang warung.", 45.40),
    ("12-tao.mp3",    "Follow Taotaoo buat dongeng berikutnya!", 52.20),
]
TOTAL = 56.00  # target 50-60 detik; napas CTA di ekor

def decode(path):
    tmp = '/tmp/_vo_line_kancil.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), tmp], check=True)
    a, sr = sf.read(tmp, dtype='float32')
    thr = 10 ** (-45 / 20)
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx):
        a = a[max(0, idx[0] - int(.02 * SR)): idx[-1] + int(.05 * SR)]
    return a

words, chunks, starts, spans = [], [], [], []
for li, (fn, text, start) in enumerate(SEGMENTS):
    a = decode(os.path.join(SRC, fn))
    dur = len(a) / SR
    chunks.append((start, a))
    starts.append(round(start, 3))
    spans.append([round(start, 3), round(start + dur, 3)])
    toks = text.split()
    weights = []
    for w in toks:
        wt = max(len(re.sub(r'[^A-Za-z0-9]', '', w)), 1) + 1.5
        if w.endswith((',', ';')): wt += 2.0
        if w.endswith(('.', '!', '?')): wt += 3.5
        if w.endswith('...'): wt += 4.0
        weights.append(wt)
    total_w = sum(weights)
    wt_t = start
    for w, wt in zip(toks, weights):
        d = dur * wt / total_w
        words.append({'w': w, 's': round(wt_t, 3), 'e': round(wt_t + d, 3), 'line': li})
        wt_t += d
    print(f"seg {li} {fn}: start {start:.2f} dur {dur:.2f} end {start+dur:.2f}")

assert spans[-1][1] < TOTAL, f"line terakhir berakhir {spans[-1][1]} >= TOTAL {TOTAL}"
for i in range(len(spans) - 1):
    assert spans[i][1] <= starts[i + 1] + 0.01, f"segmen {i} tumpang tindih segmen {i+1}: {spans[i]} vs start {starts[i + 1]}"

out = np.zeros(int(TOTAL * SR), dtype='float32')
for start, a in chunks:
    i = int(start * SR)
    out[i:i + len(a)] += a
os.makedirs(os.path.join(ROOT, 'audio'), exist_ok=True)
os.makedirs(os.path.join(ROOT, 'web'), exist_ok=True)
sf.write(os.path.join(ROOT, 'audio/vo.wav'), out, SR)
json.dump([text for _, text, _ in SEGMENTS], open(os.path.join(ROOT, 'script.json'), 'w'), indent=2, ensure_ascii=False)
json.dump({}, open(os.path.join(ROOT, 'captions.json'), 'w'))
json.dump(words, open(os.path.join(ROOT, 'audio/words_ref.json'), 'w'), indent=0)
open(os.path.join(ROOT, 'web/words.js'), 'w').write('const WORDS=' + json.dumps(words) + ';')
open(os.path.join(ROOT, 'web/warp.js'), 'w').write('window.WARP=null;')
json.dump({'starts': starts, 'spans': spans, 'total': TOTAL}, open(os.path.join(ROOT, 'audio/timing.json'), 'w'), indent=2)
print(f"vo.wav {TOTAL:.2f}s, {len(words)} kata, starts={starts}")
