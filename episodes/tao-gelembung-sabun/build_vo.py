#!/usr/bin/env python3
"""Gabungkan VO kita (9 line mp3 episode gelembung sabun) jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode es batu. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100 (punchline 95).
BUKAN Kokoro bawaan kit.
Timing kata: proporsional per line (bobot panjang kata + jeda tanda baca).
Tulis script.json, captions.json, web/words.js, audio/words_ref.json,
web/warp.js (null), audio/timing.json (starts + spans + total).
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'audio-src')
SR = 44100

LINES = [
    ("01-darman.mp3", "Tao! Sabun saya kok bisa bikin pelangi terbang?"),
    ("02-tao.mp3",    "Itu bukan pelangi, Pak. Itu selaput air sabun yang sangat tipis, isinya udara."),
    ("03-darman.mp3", "Loh, disentuh malah meletus! Berarti dia takut sama saya?"),
    ("04-tao.mp3",    "Air murni permukaannya tegang, susah direntangkan jadi balon. Sabun melonggarkan tegangan itu, jadi selaputnya bisa membungkus udara."),
    ("05-tao.mp3",    "Warnanya muncul karena cahaya memantul di dua sisi selaput yang tipisnya beda-beda. Makanya warnanya muter kayak pelangi."),
    ("06-darman.mp3", "Terus kenapa dia meletus sendiri, padahal nggak saya sentuh?"),
    ("07-tao.mp3",    "Air di selaputnya pelan-pelan turun dan menguap. Begitu terlalu tipis, bolong, dan... pop!"),
    ("08-tao.mp3",    "Makanya tangan basah lebih aman buat nangkap. Nggak langsung merusak selaputnya."),
    ("09-darman.mp3", "Lihat, Tao! Topi pelangi! ...Yah, kumis saya yang meletuskannya."),
]
# jeda sebelum tiap line (detik); jeda lebih panjang = ruang aksi visual
# (pop jari kering, gelembung menipis, tiup gelembung baru, topi mendarat)
GAPS = [0.15, 0.9, 1.1, 1.2, 1.0, 1.4, 1.0, 1.2, 1.6]
TAIL = 2.8  # napas CTA setelah punchline

def decode(path):
    tmp = '/tmp/_vo_line_gelembung.wav'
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
    starts.append(round(t, 3))
    spans.append([round(t, 3), round(t + dur, 3)])
    chunks.append((t, a))
    toks = text.split()
    weights = []
    for w in toks:
        wt = max(len(re.sub(r'[^A-Za-z0-9]', '', w)), 1) + 1.5
        if w.endswith((',', ';')): wt += 2.0
        if w.endswith(('.', '!', '?')): wt += 3.5
        if w.endswith('...') or w.startswith('...'): wt += 4.0
        weights.append(wt)
    total_w = sum(weights)
    wt_t = t
    for w, wt in zip(toks, weights):
        d = dur * wt / total_w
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
json.dump({'starts': starts, 'spans': spans, 'total': round(total_dur, 3)}, open(os.path.join(ROOT, 'audio/timing.json'), 'w'), indent=2)
print(f"vo.wav {total_dur:.2f}s, {len(words)} kata, starts={starts}")
