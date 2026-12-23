#!/usr/bin/env python3
"""Gabungkan VO kita (10 line mp3 episode bayangan panjang) jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode gelembung sabun. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100 (punchline 95).
BUKAN Kokoro bawaan kit.
Timing kata: proporsional per line (bobot panjang kata + jeda tanda baca).
Tulis script.json, captions.json, web/words.js, audio/words_ref.json,
web/warp.js (null), audio/timing.json (starts + spans + total).
Line mp3 dibaca dari audio-src/ (atau $VO_SRC bila diset).
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.environ.get('VO_SRC', os.path.join(ROOT, 'audio-src'))
SR = 44100

LINES = [
    ("01-darman.mp3", "Tao! Pagi-pagi bayanganmu panjang banget! Kamu diam-diam jadi raksasa, ya?"),
    ("02-tao.mp3",    "Haha, nggak, Pak. Badanku tetap. Yang berubah itu posisi mataharinya."),
    ("03-darman.mp3", "Lho, sekarang siang bayanganmu pendek. Berarti bayanganmu capek, terus menyusut?"),
    ("04-tao.mp3",    "Bukan capek, Pak. Siang matahari tinggi, cahayanya turun hampir tegak lurus."),
    ("05-tao.mp3",    "Bayangkan segitiga. Kepala kita di atas, kaki di tanah, ujung bayangan di ujung sana."),
    ("06-tao.mp3",    "Pagi dan sore matahari rendah. Cahayanya datang miring, jadi bayangannya tertarik panjang."),
    ("07-darman.mp3", "Terus sore ini panjang lagi? Bayangannya bangun tidur, dong?"),
    ("08-tao.mp3",    "Haha, matahari turun lagi, sudut cahayanya miring lagi. Bayangan pun memanjang lagi."),
    ("09-darman.mp3", "Oh... jadi bukan bayangannya yang capek. Mataharinya yang pindah-pindah tempat!"),
    ("10-tao.mp3",    "Di rumah kamu, bayangan paling panjang pagi atau sore? Tulis di komentar, ya!"),
]
# jeda sebelum tiap line (detik); ruang aksi visual bayangan memanjang/memendek
GAPS = [0.15, 0.6, 0.7, 0.7, 0.8, 0.7, 0.8, 0.7, 1.0, 0.9]
TAIL = 1.8  # napas CTA setelah line terakhir

def decode(path):
    tmp = '/tmp/_vo_line_bayangan.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), tmp], check=True)
    a, sr = sf.read(tmp, dtype='float32')
    thr = 10 ** (-45 / 20)
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx):
        a = a[max(0, idx[0] - int(.02 * SR)): idx[-1] + int(.05 * SR)]
    return a

words, chunks, starts, spans = [], [], [], []
t = 0.0
for li, ((fn, text), gap) in enumerate(zip(LINES, GAPS)):
    a = decode(os.path.join(SRC, fn))
    dur = len(a) / SR
    t += gap
    start = t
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
    t = start + dur

TOTAL = round(t + TAIL, 3)
out = np.zeros(int(TOTAL * SR), dtype='float32')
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
json.dump({'starts': starts, 'spans': spans, 'total': TOTAL}, open(os.path.join(ROOT, 'audio/timing.json'), 'w'), indent=2)
print(f"vo.wav {TOTAL:.2f}s, {len(words)} kata, starts={starts}")
