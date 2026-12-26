#!/usr/bin/env python3
"""Gabungkan VO kita episode Bulan Berubah Bentuk jadi audio/vo.wav + timing kata.
Pola build_vo.py tao-lampu-jalan. Suara kita sendiri (Muse TTS):
Tao avocado_v2:vg_id_m22 speed 105, Pak Darman avocado_v2:vd2_r8_rep1k_0363_v068_28k_g5k speed 100, bahasa id. BUKAN Kokoro.
Timing kata proporsional per line. Start mengikuti beat naskah final; jeda antarline = beat visual.
Label durasi: EKSPERIMEN 35-45 target +-40. TOTAL 40.5 dtk.
"""
import json, os, re, subprocess
import numpy as np, soundfile as sf
ROOT = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(ROOT, 'audio-src'); SR = 44100
SEGMENTS = [('01-darman.mp3', 'Bulan kemarin sabit, sekarang bulat! Dimakan siapa tuh?', 0.15), ('02-tao.mp3', 'Nggak dimakan, Pak. Lihat bola sama senter ini.', 5.0), ('03-tao.mp3', 'Matahari nyinarin separuh Bulan, terus-terusan kayak senter ini.', 11.0), ('04-tao.mp3', 'Bulan keliling Bumi hampir sebulan, kita lihat terangnya dari sudut beda.', 18.0), ('05-tao.mp3', 'Makanya tampak sabit, separuh, lalu purnama. Bulannya tetap bulat.', 26.0), ('06-darman.mp3', 'Syukurlah, stok bulan warung saya aman.', 32.0), ('07-tao.mp3', 'Malam ini Bulan bentuk apa di tempatmu?', 37.0)]
TOTAL = 40.5
def decode(path):
    tmp = '/tmp/_vo_line_tao-bulan-berubah-bentuk.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',path,'-ac','1','-ar',str(SR),tmp],check=True)
    a, sr = sf.read(tmp, dtype='float32'); thr = 10 ** (-45/20); idx = np.where(np.abs(a) > thr)[0]
    if len(idx): a = a[max(0, idx[0]-int(.02*SR)): idx[-1]+int(.05*SR)]
    return a
words, chunks, starts, spans = [], [], [], []
for li,(fn,text,start) in enumerate(SEGMENTS):
    a = decode(os.path.join(SRC,fn)); dur = len(a)/SR
    chunks.append((start,a)); starts.append(round(start,3)); spans.append([round(start,3),round(start+dur,3)])
    toks = text.split(); weights = []
    for w in toks:
        wt = max(len(re.sub(r'[^A-Za-z0-9]','',w)),1)+1.5
        if w.endswith((',', ';')): wt += 2.0
        if w.endswith(('.','!','?')): wt += 3.5
        if w.endswith('...'): wt += 4.0
        weights.append(wt)
    total_w = sum(weights); wt_t = start
    for w,wt in zip(toks,weights):
        d = dur*wt/total_w; words.append({'w':w,'s':round(wt_t,3),'e':round(wt_t+d,3),'line':li}); wt_t += d
    print(f"seg {li} {fn}: start {start:.2f} dur {dur:.2f} end {start+dur:.2f}")
assert spans[-1][1] < TOTAL, f"line terakhir {spans[-1][1]} >= TOTAL {TOTAL}"
for i in range(len(spans)-1): assert spans[i][1] <= starts[i+1]+0.01, f"overlap {i}"
out = np.zeros(int(TOTAL*SR),dtype='float32')
for start,a in chunks:
    i=int(start*SR); out[i:i+len(a)] += a
os.makedirs(os.path.join(ROOT,'audio'),exist_ok=True); os.makedirs(os.path.join(ROOT,'web'),exist_ok=True)
sf.write(os.path.join(ROOT,'audio/vo.wav'),out,SR)
json.dump([t for _,t,_ in SEGMENTS],open(os.path.join(ROOT,'script.json'),'w'),indent=2,ensure_ascii=False)
json.dump({},open(os.path.join(ROOT,'captions.json'),'w'))
json.dump(words,open(os.path.join(ROOT,'audio/words_ref.json'),'w'),indent=0)
open(os.path.join(ROOT,'web/words.js'),'w').write('const WORDS='+json.dumps(words)+';')
open(os.path.join(ROOT,'web/warp.js'),'w').write('window.WARP=null;')
json.dump({'starts':starts,'spans':spans,'total':TOTAL},open(os.path.join(ROOT,'audio/timing.json'),'w'),indent=2)
print(f"vo.wav {TOTAL:.2f}s, {len(words)} kata, starts={starts}")
