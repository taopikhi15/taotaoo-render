#!/usr/bin/env python3
"""Gabungkan VO kita (10 line mp3 episode es batu) jadi audio/vo.wav + timing kata.

Timing kata: proporsional per line (bobot panjang kata + jeda tanda baca),
karena aligner sherpa tidak ada. Tulis script.json, web/words.js,
audio/words_ref.json, web/warp.js (null).
Suara: Tao avocado_v2:vg_id_m22 speed 105,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100 (punchline 95).
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'audio-src')
SR = 44100

LINES = [
    ("01-darman.mp3", "Es kok ngambang? Berarti isinya angin, Tao!"),
    ("02-tao.mp3",    "Bukan angin, Pak. Batu tenggelam, es ngambang. Bedanya ada di dalam sini."),
    ("03-darman.mp3", "Di dalam es teh saya? Jangan-jangan ada pelampungnya!"),
    ("04-tao.mp3",    "Waktu air membeku, molekulnya menyusun diri jadi kristal yang renggang. Ada ruang kosong di antara susunannya."),
    ("05-tao.mp3",    "Jadi es lebih ringan daripada air dengan volume yang sama. Massa jenisnya lebih kecil, makanya dia mengapung."),
    ("06-darman.mp3", "Pantes cuma ujungnya yang nongol..."),
    ("07-tao.mp3",    "Iya. Sekitar sembilan puluh persen es ada di bawah permukaan. Yang kelihatan cuma puncaknya."),
    ("08-darman.mp3", "Terus kalau esnya cair, gelasnya luber dong?"),
    ("09-tao.mp3",    "Nggak, Pak. Air lelehannya pas mengisi ruang yang tadi ditempati es di bawah permukaan."),
    ("10-darman.mp3", "Oh... jadi es teh saya pintar. Tao, tambahin esnya, biar pintarnya nambah!"),
]
# jeda sebelum tiap line (detik)
GAPS = [0.15, 0.9, 0.8, 1.3, 1.0, 1.2, 0.9, 1.0, 0.9, 1.8]
TAIL = 2.2  # napas setelah line terakhir

def decode(path):
    tmp = '/tmp/_vo_line.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), tmp], check=True)
    a, sr = sf.read(tmp, dtype='float32')
    # trim silence ujung (threshold -45dB)
    thr = 10 ** (-45 / 20)
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx):
        a = a[max(0, idx[0] - int(.02 * SR)): idx[-1] + int(.05 * SR)]
    return a

words, chunks, t = [], [], 0.0
starts = []
for li, ((fn, text), gap) in enumerate(zip(LINES, GAPS)):
    a = decode(os.path.join(SRC, fn))
    dur = len(a) / SR
    t += gap
    starts.append(round(t, 3))
    chunks.append((t, a))
    # timing kata proporsional: bobot = panjang huruf + jeda tanda baca
    toks = text.split()
    weights = []
    for w in toks:
        wt = max(len(re.sub(r'[^A-Za-z0-9]', '', w)), 1) + 1.5
        if w.endswith((',', ';')): wt += 2.0
        if w.endswith(('.', '!', '?')): wt += 3.5
        if w.endswith('...'): wt += 4.0
        weights.append(wt)
    total = sum(weights)
    wt_t = t
    for w, wt in zip(toks, weights):
        d = dur * wt / total
        words.append({'w': w, 's': round(wt_t, 3), 'e': round(wt_t + d, 3), 'line': li})
        wt_t += d
    t += dur
    print(f"line {li} {fn}: start {starts[-1]:.2f} dur {dur:.2f} end {t:.2f}")

total_dur = t + TAIL
out = np.zeros(int(total_dur * SR), dtype='float32')
for start, a in chunks:
    i = int(start * SR)
    out[i:i + len(a)] += a
os.makedirs(os.path.join(ROOT, 'audio'), exist_ok=True)
os.makedirs(os.path.join(ROOT, 'web'), exist_ok=True)
sf.write(os.path.join(ROOT, 'audio/vo.wav'), out, SR)
json.dump([text for _, text in LINES], open(os.path.join(ROOT, 'script.json'), 'w'), indent=2, ensure_ascii=False)
json.dump({}, open(os.path.join(ROOT, 'captions.json'), 'w'))
json.dump(words, open(os.path.join(ROOT, 'audio/words_ref.json'), 'w'), indent=0)
open(os.path.join(ROOT, 'web/words.js'), 'w').write('const WORDS=' + json.dumps(words) + ';')
open(os.path.join(ROOT, 'web/warp.js'), 'w').write('window.WARP=null;')
json.dump({'starts': starts, 'total': round(total_dur, 3)}, open(os.path.join(ROOT, 'audio/timing.json'), 'w'), indent=2)
print(f"vo.wav {total_dur:.2f}s, {len(words)} kata, starts={starts}")
