#!/usr/bin/env python3
"""Gabungkan VO kita episode sepeda tua jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode lampu-jalan. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105 (line hangat 100),
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 95-102,
Sepeda avocado_v2:vg_id_m41 speed 92-100 (berat tua, beda dari Tao/Darman).
BUKAN Kokoro bawaan kit.

Timing kata VO: proporsional per line (bobot panjang kata + jeda tanda baca).
Tulis script.json, captions.json, web/words.js, audio/words_ref.json,
web/warp.js (null), audio/timing.json (starts + spans segmen + total).
Sumber mp3 per line: audio-src/ bila ada, else folder konten vo-src
(file sumber tidak ikut folder episode agar tetap bersih < 3,5MB).
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'audio-src')
if not os.path.isdir(SRC) or not os.listdir(SRC):
    SRC = os.path.expanduser(
        '~/workspace/media-operations/content/20261228_cerita_sepeda-tua/vo-src')
SR = 44100

# (file, teks, start detik) — jeda antarline adalah beat visual (sepeda baru
# impian, kenangan, awan datang, motor mogok, naik sepeda, tiba pasar, CTA).
SEGMENTS = [
    ("01-sepeda.mp3", "Kriet... kriet... Badanku tua, rodaku bunyi. Tapi aku masih bisa jalan.", 0.15),
    ("02-tao.mp3",    "Pak, sepeda ini sudah berderit. Ganti yang baru saja, lebih cepat!", 6.30),
    ("03-darman.mp3", "Ini sepeda sejak saya muda, Tao. Dia mengantar saya ke mana-mana.", 10.70),
    ("04-sepeda.mp3", "Kalau diganti... aku cuma jadi besi tua di pojok gudang.", 16.10),
    ("05-darman.mp3", "Aduh, motor mogok! Hujan pula! Saya harus sampai pasar sebelum buka!", 21.30),
    ("06-tao.mp3",    "Pak, naik sepeda tua! Aku temani, kita kayuh pelan-pelan!", 26.60),
    ("07-sepeda.mp3", "Pegang yang kuat, Pak! Kriet... tapi aku nggak akan berhenti!", 30.70),
    ("08-darman.mp3", "Sampai juga... tepat waktu. Terima kasih, kawan lama.", 35.60),
    ("09-tao.mp3",    "Ternyata yang setia itu bukan yang paling baru. Tapi yang dirawat dan tetap menemani.", 40.40),
    ("10-darman.mp3", "Besok kita cuci dan kasih oli. Biar deritnya jadi musik! Kring, kring!", 46.40),
]
TOTAL = 55.50  # target 50-60 detik; napas CTA di ekor

def decode(path):
    tmp = '/tmp/_vo_line_sepeda.wav'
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
