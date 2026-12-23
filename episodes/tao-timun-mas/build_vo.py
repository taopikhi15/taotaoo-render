#!/usr/bin/env python3
"""Gabungkan VO kita episode Timun Mas versi 45 detik jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode lampu jalan/kancil. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 95-102,
Timun Mas avocado_v2:vg_id_f25 speed 108 (cerah, mid-range),
Raksasa avocado_v2:vg_id_m43 speed 86-88 (mid-low, pelan berat).
BUKAN Kokoro bawaan kit.

Sumber mp3 per line: workspace/media-operations/content/
20261230_dongeng_timun-mas/vo-src/ (di luar folder episode biar bersih).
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
    '20261230_dongeng_timun-mas', 'vo-src'))
SR = 44100

# (file, teks, start detik) — jeda antarline adalah beat visual (timun emas
# terbelah, raksasa masuk, ikon 4 bekal, ladang/hutan tumbuh, raksasa
# nyangkut, danau garam, tenggelam lumpur, pelukan, moral, CTA).
SEGMENTS = [
    ("01-tao.mp3",     "Pak Darman, Timun Mas versi empat puluh lima detik, bisa?", 0.15),
    ("02-darman.mp3",  "Bisa. Dulu, seorang ibu membelah timun emas... isinya bayi mungil, Timun Mas!", 3.90),
    ("03-raksasa.mp3", "Hahaha! Janjimu sudah jatuh tempo. Mana Timun Mas?!", 10.00),
    ("04-darman.mp3",  "Ibu memberinya empat bekal: biji timun, jarum, garam, dan terasi. Lari, Timun Mas!", 14.90),
    ("05-timun.mp3",   "Biji timun, tumbuh! Jarum, jadi hutan bambu!", 21.40),
    ("06-raksasa.mp3", "Aduh, nyangkut! Tunggu aku, Timun Mas!", 25.20),
    ("07-timun.mp3",   "Garam, jadi danau! Terasi, jadi lumpur!", 28.70),
    ("08-raksasa.mp3", "Eh... eh! Lumpurnya menelan aku. Dadah...?", 32.80),
    ("09-darman.mp3",  "Raksasa tenggelam di lumpur terasi, dan Timun Mas pulang memeluk ibunya.", 37.00),
    ("10-darman.mp3",  "Berani saja belum cukup. Siapkan bekalmu sebelum masalah datang.", 41.70),
    ("11-tao.mp3",     "Follow Taotaoo buat dongeng kilat berikutnya!", 46.40),
]
TOTAL = 50.50  # target 45-55 detik; napas CTA di ekor

def decode(path):
    tmp = '/tmp/_vo_line_timun.wav'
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
