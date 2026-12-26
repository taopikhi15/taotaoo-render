#!/usr/bin/env python3
"""Gabungkan VO kita episode tao-ikan-kecil-takut-arus (EKSPERIMEN 35-45 dtk target 40) jadi audio/vo.wav + timing kata.
Pola build_vo.py tao-lampu-jalan: start per beat naskah, timing kata proporsional.
Suara kita sendiri (Muse TTS): Tao avocado_v2:vg_id_m22 speed 105,
Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100, bahasa id. BUKAN Kokoro.
Tulis script.json, captions.json, web/words.js, audio/words_ref.json, web/warp.js, audio/timing.json.
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'audio-src'); SR = 44100
SEGMENTS = [('01-darman.mp3', 'Ikan sekecil itu? Udah, diam di kolam aja!', 0.15), ('02-tao.mp3', 'Dia takut, Pak. Tapi lihat, dia nggak nyerah.', 4.0), ('03-tao.mp3', 'Sedikit-sedikit dia berenang lawan arus, istirahat di balik batu.', 9.0), ('04-tao.mp3', 'Capek, pegangan daun dulu. Habis itu jalan lagi.', 16.0), ('05-darman.mp3', 'Eh, sampai juga dia!', 23.0), ('06-tao.mp3', 'Berani itu bukan nggak takut, Pak. Jalan pelan-pelan.', 25.0), ('07-darman.mp3', 'Tao... pegangin saya nyebrang jembatan ini, goyang banget!', 29.8), ('08-tao.mp3', 'Siap, Pak. Pelan-pelan, kayak ikan tadi.', 34.2), ('09-tao.mp3', 'Kamu lagi berani belajar apa? Ceritain ya!', 37.0)]
TOTAL = 40.0
def decode(path):
    tmp = '/tmp/_vo_line_tao-ikan-kecil-takut-arus.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',path,'-ac','1','-ar',str(SR),tmp],check=True)
    a, sr = sf.read(tmp, dtype='float32')
    thr = 10 ** (-45/20); idx = np.where(np.abs(a) > thr)[0]
    if len(idx): a = a[max(0,idx[0]-int(.02*SR)): idx[-1]+int(.05*SR)]
    return a
words, chunks, starts, spans = [], [], [], []
for li,(fn,text,start) in enumerate(SEGMENTS):
    a = decode(os.path.join(SRC,fn)); dur = len(a)/SR
    chunks.append((start,a)); starts.append(round(start,3)); spans.append([round(start,3),round(start+dur,3)])
    toks = text.split(); weights = []
    for w in toks:
        wt = max(len(re.sub(r'[^A-Za-z0-9]','',w)),1) + 1.5
        if w.endswith((',', ';')): wt += 2.0
        if w.endswith(('.', '!', '?')): wt += 3.5
        if w.endswith('...'): wt += 4.0
        weights.append(wt)
    tw = sum(weights); wt_t = start
    for w,wt in zip(toks,weights):
        d = dur*wt/tw
        words.append({'w':w,'s':round(wt_t,3),'e':round(wt_t+d,3),'line':li}); wt_t += d
    print(f"seg {li} {fn}: start {start:.2f} dur {dur:.2f} end {start+dur:.2f}")
assert spans[-1][1] < TOTAL, f"line terakhir {spans[-1][1]} >= TOTAL {TOTAL}"
for i in range(len(spans)-1):
    assert spans[i][1] <= starts[i+1]+0.01, f"overlap {i}: {spans[i]} vs {starts[i+1]}"
out = np.zeros(int(TOTAL*SR), dtype='float32')
for start,a in chunks:
    i = int(start*SR); out[i:i+len(a)] += a
os.makedirs(os.path.join(ROOT,'audio'),exist_ok=True); os.makedirs(os.path.join(ROOT,'web'),exist_ok=True)
sf.write(os.path.join(ROOT,'audio/vo.wav'),out,SR)
json.dump([t for _,t,_ in SEGMENTS],open(os.path.join(ROOT,'script.json'),'w'),indent=2,ensure_ascii=False)
json.dump({},open(os.path.join(ROOT,'captions.json'),'w'))
json.dump(words,open(os.path.join(ROOT,'audio/words_ref.json'),'w'),indent=0)
open(os.path.join(ROOT,'web/words.js'),'w').write('const WORDS='+json.dumps(words)+';')
open(os.path.join(ROOT,'web/warp.js'),'w').write('window.WARP=null;')
json.dump({'starts':starts,'spans':spans,'total':TOTAL},open(os.path.join(ROOT,'audio/timing.json'),'w'),indent=2)
print(f"vo.wav {TOTAL:.2f}s, {len(words)} kata, starts={starts}")
