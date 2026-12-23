#!/usr/bin/env python3
"""Gabungkan VO kita episode payung terbang jadi audio/vo.wav + timing kata.

Pola persis build_vo.py episode lampu jalan. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105 (line hangat 100),
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100 (line cemas 95),
Payung avocado_v2:vg_id_f33 speed 100 (terbang 105, kalimat kunci 95) — suara
payung dibedakan dari Tao/Darman, pola sama seperti Lampu/Bu Lastri.
BUKAN Kokoro bawaan kit. Sumber line VO: folder konten episode (vo-src),
tidak ikut ter-push supaya folder episode tetap bersih <3,5MB.

Timing kata VO: proporsional per line (bobot panjang kata + jeda tanda baca).
Tulis script.json, captions.json, web/words.js, audio/words_ref.json,
web/warp.js (null), audio/timing.json (starts + spans segmen + total).
Setelah jalan: encode audio/vo.wav -> audio/vo.mp3.b64 lalu hapus vo.wav.
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(
    ROOT, '..', '..', '..', 'media-operations', 'content',
    '20261226_cerita_payung-terbang', 'vo-src'))
SR = 44100

# (file, teks, start detik) — jeda antarline adalah beat visual (layangan
# melintas, angin datang, hujan turun, payung menukik pulang, CTA).
SEGMENTS = [
    ("01-payung.mp3", "Seumur hidup aku cuma membuka, menutup, membuka lagi. Sekali saja... aku ingin terbang.", 0.15),
    ("02-tao.mp3",    "Terbang? Kamu kan payungnya Pak Darman. Nanti kehujanan dia.", 7.80),
    ("03-payung.mp3", "Layangan itu bebas di langit. Aku cuma menunggu hujan di pojok teras.", 12.20),
    ("04-darman.mp3", "Payung saya mana? Tao, jangan diapa-apakan payung tua itu!", 18.10),
    ("05-tao.mp3",    "Tenang, Pak. Kita ikat benang. Terbang sebentar, pulangnya tetap aman.", 22.60),
    ("06-payung.mp3", "Waaah! Aku terbang! Lihat, Tao! Aku seperti layangan!", 27.70),
    ("07-darman.mp3", "Aduh, hujan turun! Payungku... pulanglah!", 33.10),
    ("08-payung.mp3", "Aku bisa pergi jauh... tapi tuanku kehujanan. Aku pulang.", 37.20),
    ("09-tao.mp3",    "Terbang itu berani. Tapi pulang melindungi yang kita sayang, itu juga berani.", 42.50),
    ("10-darman.mp3", "Nah, payung pintar. Besok terbang lagi, tapi jangan pas hujan, ya!", 47.70),
]
TOTAL = 55.50  # target 50-60 detik; napas CTA di ekor

def decode(path):
    tmp = '/tmp/_vo_line_payung.wav'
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
