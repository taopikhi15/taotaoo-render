#!/usr/bin/env python3
"""Gabungkan VO kita (8 line mp3 dari project cutout) jadi audio/vo.wav + timing kata.

Timing kata: proporsional per line (bobot panjang kata + jeda tanda baca),
karena aligner sherpa tidak ada. Tulis script.json, web/words.js,
audio/words_ref.json, web/warp.js (null).
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.expanduser('~/workspace/video-projects/a66142a7-1d8f-5455-8d81-218d338f75c1/audio')
SR = 44100

LINES = [
    ("01-hook.mp3",   "Ngaco nih! Paku baru beli dari toko bangunan malah dipukul ujungnya sampai tumpul sama Tao!"),
    ("02-darman.mp3", "Eh Tao, lu sehat? Paku itu dibikin lancip biar gampang masuk, bukan ditumpulin! Liat nih cara orang bener."),
    ("03-tao.mp3",    "Tuh, masuk mulus kan? Kayunya nggak pecah sama sekali."),
    ("04-asal.mp3",   "Asal mulanya gini..."),
    ("05-tajam.mp3",  "Paku yang ujungnya tajam itu kerja kayak baji. Dia ngedorong serat kayu ke kiri dan ke kanan. Kalau papannya tipis atau deket ujung, seratnya langsung robek dan kebelah!"),
    ("06-tumpul.mp3", "Beda sama paku yang udah ditumpulin. Ujung datarnya langsung memotong serat kayu lurus ke bawah, bukan ngedorong ke samping. Jadinya papan tetap rapet dan utuh."),
    ("07-inget.mp3",  "Tapi inget, trik ini cuma buat kayu yang gampang pecah atau deket ujung papan. Kalau buat beton ya beda cerita."),
    ("08-punch.mp3",  "Tao... tolong tumpulin sekalian yang satu kotak ini, ya."),
]
# jeda sebelum tiap line (detik): jeda panjang = beat aksi tanpa VO
GAPS = [0.15, 0.5, 6.5, 0.6, 0.4, 0.5, 0.6, 1.4]
TAIL = 1.3  # napas + jingle setelah line terakhir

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
sf.write(os.path.join(ROOT, 'audio/vo.wav'), out, SR)
json.dump([text for _, text in LINES], open(os.path.join(ROOT, 'script.json'), 'w'), indent=2, ensure_ascii=False)
json.dump({}, open(os.path.join(ROOT, 'captions.json'), 'w'))
json.dump(words, open(os.path.join(ROOT, 'audio/words_ref.json'), 'w'), indent=0)
open(os.path.join(ROOT, 'web/words.js'), 'w').write('const WORDS=' + json.dumps(words) + ';')
open(os.path.join(ROOT, 'web/warp.js'), 'w').write('window.WARP=null;')
json.dump({'starts': starts, 'total': round(total_dur, 3)}, open(os.path.join(ROOT, 'audio/timing.json'), 'w'), indent=2)
print(f"vo.wav {total_dur:.2f}s, {len(words)} kata, starts={starts}")
