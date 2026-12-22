#!/usr/bin/env python3
"""VO episode 1 seri psikologi "Terus berjalan" -> audio/vo.wav + timing kata.

Suara kita: Tao avocado_v2:vg_id_m22 speed 100,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100 (reflektif/punchline 95).
Line 5 (indeks 4) adalah VO di atas shot /anthropic 4,4 dtk:
shotStart = start line5 - 0,25; line 6 mulai shotStart + 4,4 + 0,7.
Shot anthropic di-overlay lokal (gabung.sh) pada jendela [shotStart, shotStart+4,4].
Timing kata proporsional per line (pola episode es batu).
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'audio-src')
SR = 44100
SHOT_DUR = 4.4
SHOT_LINE = 4  # indeks line VO di atas shot anthropic

LINES = [
    ("01-tao.mp3",    "Pak... capek. Rasanya hidup berat terus, nggak selesai-selesai."),
    ("02-darman.mp3", "Hmm. Duduk dulu, To."),
    ("03-tao.mp3",    "Orang lain kok kelihatan gampang ya, Pak? Gua kayak jalan di tempat terus."),
    ("04-darman.mp3", "Lihat dulu ke sana."),
    ("05-darman.mp3", "Keadaannya ganti-ganti. Langkahnya tetap satu-satu."),
    ("06-darman.mp3", "Pelan nggak apa-apa, To. Berhenti yang jangan."),
    ("07-tao.mp3",    "Jadi... tetap jalan aja ya, Pak?"),
    ("08-darman.mp3", "Tetap jalan. Lu lagi di fase dunia yang mana?"),
]
GAPS = [0.15, 1.0, 1.2, 1.4, 1.2, None, 1.2, 1.2]  # gap line6 dihitung dari akhir shot
TAIL = 3.2

def decode(path):
    tmp = '/tmp/_vo_line.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), tmp], check=True)
    a, sr = sf.read(tmp, dtype='float32')
    thr = 10 ** (-45 / 20)
    idx = np.where(np.abs(a) > thr)[0]
    if len(idx):
        a = a[max(0, idx[0] - int(.02 * SR)): idx[-1] + int(.05 * SR)]
    return a

words, chunks, t = [], [], 0.0
starts, shot_start = [], None
for li, ((fn, text), gap) in enumerate(zip(LINES, GAPS)):
    a = decode(os.path.join(SRC, fn))
    dur = len(a) / SR
    if gap is None:  # line setelah shot: mulai 0,7 dtk setelah shot selesai
        t = shot_start + SHOT_DUR + 0.7
    else:
        t += gap
    starts.append(round(t, 3))
    if li == SHOT_LINE:
        shot_start = round(t - 0.25, 3)
        assert dur <= SHOT_DUR - 0.25, f"VO shot {dur:.2f}s tidak muat di shot {SHOT_DUR}s"
    chunks.append((t, a))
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
json.dump({'starts': starts, 'total': round(total_dur, 3),
           'shotStart': shot_start, 'shotDur': SHOT_DUR},
          open(os.path.join(ROOT, 'audio/timing.json'), 'w'), indent=2)
print(f"vo.wav {total_dur:.2f}s, {len(words)} kata, starts={starts}, shotStart={shot_start}")
