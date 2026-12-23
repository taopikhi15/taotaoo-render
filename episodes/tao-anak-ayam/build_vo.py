#!/usr/bin/env python3
"""Gabungkan VO kita episode anak ayam jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode lampu jalan. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105 (line hangat 100),
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100 (kunci 95),
Anak ayam avocado_v2:vg_id_f31 speed 108-112 (kecil, tinggi, gemetar->berani),
Induk ayam avocado_v2:vg_id_f33 speed 95-96 (hangat, pelan) — beda dari Tao/Darman.
BUKAN Kokoro bawaan kit.

Timing kata VO: proporsional per line (bobot panjang kata + jeda tanda baca).
Tulis script.json, captions.json, web/words.js, audio/words_ref.json,
web/warp.js (null), audio/timing.json (starts + spans segmen + total).
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'audio-src')
SR = 44100

# (file, teks, start detik) — jeda antarline adalah beat visual (gemetar,
# pasang papan, langkah pertama, menyeberang 1-2-3, peluk induk, balapan).
SEGMENTS = [
    ("01-anak.mp3",   "Ciap... ciap! Ibu, paritnya lebar banget!", 0.15),
    ("02-induk.mp3",  "Tenang, Nak. Ibu di sini. Jangan lompat, ya.", 4.60),
    ("03-tao.mp3",    "Eh, ada anak ayam gemetar. Kamu mau menyeberang?", 9.60),
    ("04-anak.mp3",   "Mau ke Ibu... tapi kakiku kecil, airnya jalan terus.", 14.00),
    ("05-darman.mp3", "Jangan dipaksa lompat. Kita bikin jembatan papan.", 19.40),
    ("06-tao.mp3",    "Papannya kokoh. Aku pegang ujungnya, kamu langkah pelan-pelan.", 24.60),
    ("07-induk.mp3",  "Satu langkah kecil dulu, Nak. Ibu tunggu di sini.", 29.60),
    ("08-anak.mp3",   "Satu... dua... tiga... Aku bisa! Aku sampai!", 35.20),
    ("09-darman.mp3", "Nah! Berani itu langkah kecil, bukan lompat nekat.", 41.60),
    ("10-tao.mp3",    "Baru sekali berani, sekarang dia yang ngajak balapan!", 47.40),
]
TOTAL = 54.50  # target 50-60 detik; napas CTA di ekor

def decode(path):
    tmp = '/tmp/_vo_line_anakayam.wav'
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
    assert spans[i][1] <= starts[i + 1] + 0.01, f"segmen {i} tumpang tindih segmen {i+1}: {spans[i]} vs start {starts[i+1]}"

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
