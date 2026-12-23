#!/usr/bin/env python3
"""Gabungkan VO kita episode hadiah tetangga jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode lampu jalan. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105 (line hangat 100),
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100,
Bu Lastri avocado_v2:vg_id_f33 speed 92 (ibu tua, pelan hangat).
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

# (file, teks, start detik) — jeda antarline adalah beat visual (bunga
# gemetar, siraman pot kosong, Miko mendorong Tao, melati dicium, tawa).
SEGMENTS = [
    ("01-tao.mp3",    "Hadiahku cuma sekuntum bunga. Malu banget mau ngasihnya!", 0.15),
    ("02-bu.mp3",     "Pagi, Melati... Ibu kangen wangimu.", 4.20),
    ("03-tao.mp3",    "Tiap pagi Bu Lastri nyiram pot kosong itu. Tanamannya sudah lama layu.", 8.40),
    ("04-darman.mp3", "Halah! Satu bunga doang? Nanti dikira pelit, Tao!", 13.60),
    ("05-tao.mp3",    "Tapi cuma ini yang aku punya, Pak...", 17.80),
    ("06-tao.mp3",    "Bu Lastri... ini buat Ibu. Kecil, sih, tapi wanginya manis.", 21.80),
    ("07-bu.mp3",     "Ya ampun... melati. Sudah lama Ibu nggak mencium wangi ini.", 27.00),
    ("08-bu.mp3",     "Dulu tiap pagi ada yang metikin buat Ibu. Hari ini, kamu yang ingat.", 32.80),
    ("09-tao.mp3",    "Ternyata yang kecil buat kita, bisa terasa besar buat orang lain.", 39.60),
    ("10-darman.mp3", "Besok giliran saya! Nih, buket daun pisang!", 45.00),
    ("11-tao.mp3",    "Follow Taotaoo buat cerita berikutnya!", 50.40),
]
TOTAL = 55.00  # target paket 50-60 detik; napas CTA di ekor

def decode(path):
    tmp = '/tmp/_vo_line_hadiah.wav'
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
