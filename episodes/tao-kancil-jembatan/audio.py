import numpy as np, soundfile as sf, json
from scipy import signal
SR = 44100
import json as _j, os as _os
WARP = _j.load(open('audio/warp.json')) if _os.path.exists('audio/warp.json') else None
def toNew(x):
    if not WARP: return x
    A = WARP['anchors']
    if x <= A[0][0]: return x - A[0][0] + A[0][1]
    for i in range(len(A) - 1):
        if x <= A[i + 1][0]: k = (x - A[i][0]) / (A[i + 1][0] - A[i][0]); return A[i][1] + k * (A[i + 1][1] - A[i][1])
    return x - A[-1][0] + A[-1][1]
import json as _tj
TIMING = _tj.load(open('audio/timing.json'))
ST = TIMING['starts']  # start tiap line VO
DUR = TIMING['total']
N = int(DUR * SR)
rng = np.random.default_rng(3)
def midi(m): return 440 * 2 ** ((m - 69) / 12)
plk_cache = {}
def T(n): return np.arange(n) / SR
def env(n, a=.005, d=.2, curve=4):
    t = T(n); e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) * curve / max(d, 1e-4)); return e
def place(buf, x, at, g=1.0):
    i = int(toNew(at) * SR); j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf): return
    buf[i:j] += x[:j - i] * g
def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band'); return signal.lfilter(b, a, x)
def lp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, order=2):
    b, a = signal.butter(order, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)

# ---------------- SFX ----------------
def whoosh(dur=.35, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); t = T(n)
    lo, hi = bp(x, 250, 1200), bp(x, 1500, 6000); k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return (lo * (1 - k) + hi * k) * e * 1.6
def thud(f0=70, dur=.35, g=1):
    n = int(dur * SR); t = T(n); f = f0 * (1 + 1.5 * np.exp(-t * 30))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 40) * .6
    return x * g
def clang(f0=520, dur=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for k, (r, a, d) in enumerate([(1, 1, 5), (2.76, .6, 7), (5.4, .4, 10), (8.9, .25, 14), (1.5, .5, 6)]):
        x += a * np.sin(2 * np.pi * f0 * r * t + k) * np.exp(-t * d)
    x += hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .8
    return x * .5 + thud(90, dur, .7)[:n]
def pluck(f, dur=.5, bright=.5):
    n = int(dur * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = bright * buf[i % p] + (1 - bright) * .5 * (buf[i % p] + buf[(i + 1) % p]) * .996 if False else .5 * (buf[i % p] + buf[(i + 1) % p]) * .995
    return out
def chime(f=1760, dur=.8):
    n = int(dur * SR); t = T(n)
    return (np.sin(2 * np.pi * f * t) + .5 * np.sin(2 * np.pi * f * 2.01 * t) + .3 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * np.minimum(1, t / .003) * .5
def sparkle_sfx():
    out = np.zeros(int(.7 * SR))
    for i, f in enumerate([2093, 2637, 3136, 4186]): place(out, chime(f, .5) * .5, i * .05)
    return out
def tick(): n = int(.04 * SR); t = T(n); return hp(rng.standard_normal(n), 3000) * np.exp(-t * 200) * .8 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .4
def pop(f=600):
    n = int(.12 * SR); t = T(n); fr = f * (1 + 2 * t * 10); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)
def boing(f=220, dur=.5):
    n = int(dur * SR); t = T(n); fr = f * (1 + .35 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 3)) * (1 + t)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 5) * .6
def tweet():
    out = np.zeros(int(1.2 * SR))
    for i in range(4):
        n = int(.1 * SR); t = T(n); fr = 3200 + 900 * np.sin(2 * np.pi * 30 * t)
        place(out, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / .1) * .25, i * .25)
    return out
def scribble(dur=.18):
    n = int(dur * SR); t = T(n); return bp(rng.standard_normal(n), 1500, 6000) * (0.5 + .5 * np.sin(2 * np.pi * 30 * t)) * np.sin(np.pi * t / dur) * .5
def riser(dur=2.8):
    n = int(dur * SR); t = T(n); f = 200 * (2 ** (t / dur * 2.5))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + bp(rng.standard_normal(n), 800, 5000) * .3 * (t / dur)
    return x * (t / dur) ** 2
def waves(dur):
    n = int(dur * SR); t = T(n); x = lp(rng.standard_normal(n), 700, 2)
    return x * (0.5 + .5 * np.sin(2 * np.pi * t / 4.5) ** 2) * .5
def heartbeat():
    out = np.zeros(int(.8 * SR)); place(out, thud(55, .3, .8), 0); place(out, thud(50, .3, .6), .22); return out


sfx = np.zeros(N)
def tok(f=900):
    n=int(.16*SR); t=T(n)
    x=np.sin(2*np.pi*f*t)*np.exp(-t*55)+.6*np.sin(2*np.pi*f*2.7*t)*np.exp(-t*80)
    x+=hp(rng.standard_normal(n),2500)*np.exp(-t*120)*.7
    return x*.8
def krak():
    n=int(.55*SR); t=T(n)
    x=lp(rng.standard_normal(n),2600)*np.exp(-t*14)
    for at in [0,.05,.12,.22]:
        i=int(at*SR); m=int(.07*SR)
        x[i:i+m]+=hp(rng.standard_normal(m),1200)*np.exp(-T(m)*70)*.9
    th = thud(70,.4,.8); x[:len(th)] += th
    return x

# ---------- SFX episode Kancil dan Jembatan Bambu ----------
# ST: [0.15 Tao minta dongeng, 3.4 Darman narasi, 8.8 Kancil krak,
#      13.2 Buaya nawarin, 17.8 Kancil ide, 22.2 Buaya banyak,
#      26.6 berbaris, 31.8 hitung 1-5, 37.2 Buaya loh, 40.6 moral,
#      45.4 punchline utang warung, 52.2 CTA Tao]
def river_bed(dur, g=1.0):
    n = int(dur * SR); t = T(n)
    x = lp(rng.standard_normal(n), 900, 2) * (0.55 + 0.45 * np.sin(2 * np.pi * t / 3.7) ** 2)
    x += bp(rng.standard_normal(n), 1400, 4200) * .18 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 1.9 + 1))
    x *= np.minimum(1, t / 1.0) * np.minimum(1, (dur - t) / 1.5)
    return x * .3 * g
def splash(dur=.55, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 500, 5200) * np.exp(-t * 7)
    x += lp(rng.standard_normal(n), 700) * np.exp(-t * 10) * .8
    return x * np.minimum(1, t / .015) * .75 * g
def bubble(f0=700, dur=.16):
    n = int(dur * SR); t = T(n)
    f = f0 * (1 + 1.6 * t / dur)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 26) * .55
def creak(dur=.7, g=1.0):
    n = int(dur * SR); t = T(n)
    f = 130 + 90 * np.sin(2 * np.pi * 2.2 * t) + 40 * t / dur
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .4 + np.sin(2 * np.pi * np.cumsum(f) / SR) * .5
    x = bp(x, 180, 1400) + hp(rng.standard_normal(n), 1800) * .16 * (0.5 + 0.5 * np.sin(2 * np.pi * 17 * t))
    return x * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.3 * .5 * g
def jaw_snap(g=1.0):
    out = np.zeros(int(.3 * SR))
    place(out, tok(420), 0, 1.0 * g)
    place(out, thud(95, .22, .8), .015, .8 * g)
    place(out, splash(.3, .6), .03, .55 * g)
    return out
def grass_steps(n_steps=6, gap=.3, g=1.0):
    out = np.zeros(int((n_steps * gap + .3) * SR))
    for i in range(n_steps):
        place(out, bp(rng.standard_normal(int(.09 * SR)), 600, 2800) * np.exp(-T(int(.09 * SR)) * 40), i * gap, .5 * g)
        place(out, thud(80 + (i % 2) * 16, .13, .4), i * gap, .65 * g)
    return out
def laugh(dur=.9, g=1.0):
    out = np.zeros(int(dur * SR))
    for i, f in enumerate([620, 700, 660, 740]):
        n = int(.13 * SR); t = T(n)
        fr = f * (1 + .3 * np.sin(np.pi * t / .13))
        x = np.sin(2 * np.pi * np.cumsum(fr) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(fr) / SR)
        place(out, bp(x, 350, 2200) * np.sin(np.pi * t / .13) ** 1.2 * .4, i * .17, g)
    return out
def meow(f0=620, dur=.55, g=1.0):
    n = int(dur * SR); t = T(n)
    f = f0 * (1 + .45 * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5) * (1 - .18 * t / dur)
    ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) + .35 * np.sin(4 * np.pi * ph) + .12 * np.sin(6 * np.pi * ph)
    x = bp(x, 400, 2600)
    e = np.minimum(1, t / .06) * np.minimum(1, (dur - t) / .12)
    return x * e * .5 * g

# whip di batas shot (shot 10-12 cut, tanpa whip)
for w in ST[1:10]:
    place(sfx, whoosh(.36), w - .22, .24)
# sungai mengalir sepanjang episode + burung pagi sesekali
place(sfx, river_bed(55.5, .9), .25, 1.0)
for at in [1.8, 10.6, 24.9, 39.8, 50.6]:
    place(sfx, tweet(), at, .32)
# hook: pop judul + eong Miko
place(sfx, pop(650), .7, .34)
place(sfx, pop(880), 1.05, .3)
place(sfx, meow(720, .45, .8), 2.35, .45)
# Kancil masuk tepi kiri: langkah rumput + jembatan berderit tertiup angin
place(sfx, grass_steps(7, .3, .8), ST[1] + .1, .8)
place(sfx, creak(.9, .8), ST[1] + 3.2, .75)
place(sfx, pop(520), ST[1] + 4.35, .26)
# coba injak jembatan: derit naik, KRAK, mundur melompat
place(sfx, creak(1.1, 1.0), ST[2] + .35, .9)
place(sfx, krak(), ST[2] + 1.15, 1.0)
place(sfx, splash(.6, .8), ST[2] + 1.35, .7)
place(sfx, boing(340, .45), ST[2] + 2.55, .3)
place(sfx, grass_steps(3, .26, .7), ST[2] + 2.6, .7)
# Buaya muncul: cipratan besar, rahang mengatup, gelembung
place(sfx, splash(.85, 1.1), ST[3] - .15, 1.0)
place(sfx, jaw_snap(.9), ST[3] + 1.15, .85)
for i, f in enumerate([520, 680, 840, 640]):
    place(sfx, bubble(f), ST[3] + 2.1 + i * .34, .5)
# ide Kancil: chime lampu ide + sparkle, Buaya bingung (pop tanda tanya)
place(sfx, chime(1568, 1.0), ST[4] + .6, .36)
place(sfx, sparkle_sfx(), ST[4] + .85, .32)
place(sfx, pop(980), ST[4] + 2.75, .3)
# teman buaya nongol bergantian: cipratan + gelembung tiap kepala
for i in range(4):
    at = ST[5] + .55 + i * .42
    place(sfx, splash(.55, .85), at, .8)
    place(sfx, bubble(560 + i * 130), at + .3, .45)
place(sfx, jaw_snap(.7), ST[5] + 3.35, .7)
# berbaris: kayuh air, derit jembatan di atas, chime saat barisan rapi
for i in range(5):
    place(sfx, splash(.45, .6), ST[6] + .25 + i * .42, .62)
place(sfx, creak(.8, .6), ST[6] + 1.2, .55)
place(sfx, chime(1318, 1.1), ST[6] + 2.5, .34)
place(sfx, sparkle_sfx(), ST[6] + 3.95, .28)
# hitung 1-5: lompat (boing kecil), mendarat di punggung (thud empuk + ciprat),
# angka naik chime pentatonik; lompat terakhir ke darat + sparkle
for i, m in enumerate([72, 74, 76, 79, 81]):
    hop = ST[7] + [0, .55, 1.25, 1.95, 2.65][i]
    place(sfx, boing(300 + i * 45, .4), hop, .26)
    place(sfx, thud(88, .28, .75), hop + .43, .8)
    place(sfx, splash(.4, .55), hop + .45, .6)
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .9), hop + .47, .34)
place(sfx, boing(560, .45), ST[7] + 3.35, .3)
place(sfx, grass_steps(2, .24, .8), ST[7] + 3.8, .8)
place(sfx, sparkle_sfx(), ST[7] + 3.85, .3)
# Buaya sadar: rahang mengatup kaget + boing pusing
place(sfx, jaw_snap(1.0), ST[8] + .55, .9)
place(sfx, boing(210, .6), ST[8] + 1.05, .3)
place(sfx, splash(.6, .8), ST[8] + 1.2, .7)
# moral: chime hangat + eong pelan Miko
place(sfx, chime(1046, 1.3), ST[9] + 2.95, .32)
place(sfx, meow(640, .5, .7), ST[9] + 3.9, .4)
# punchline: garuk kepala (scribble) + Tao tertawa
place(sfx, scribble(.35), ST[10] + 4.15, .8)
place(sfx, laugh(.95, .95), ST[10] + 4.55, .85)
place(sfx, meow(760, .4, .7), ST[10] + 5.5, .42)
# CTA: jingle naik + sparkle + cipratan senang buaya
for i, m in enumerate([69, 74, 78, 81]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .95), ST[11] + .35 + i * .17, .36)
place(sfx, sparkle_sfx(), ST[11] + .75, .3)
place(sfx, splash(.6, .7), ST[11] + 1.6, .65)
place(sfx, meow(800, .42, .75), ST[11] + 2.2, .45)

# ---- underscore dongeng cerah (pelan, ducked di bawah VO) ----
music = np.zeros(N)
BEAT = 60 / 104
def pizz(m, dur=.45, g=1.0):
    k = ('pz', m, round(dur, 2))
    if k not in plk_cache:
        x = pluck(midi(m), dur); n = len(x); t = T(n)
        x = bp(x, 180, 3500) * np.exp(-t * 7) + bp(rng.standard_normal(n), 1500, 5000) * np.exp(-t * 300) * .15
        plk_cache[k] = x / (np.max(np.abs(x)) + 1e-9)
    return plk_cache[k] * g
def glock(m, dur=1.2, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m)
    x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .15 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 12))
    return x * np.exp(-t * 3.5) * np.minimum(1, t / .002) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
# C - G - Am - F (dongeng cerah), motif pentatonik ringan
PROG = [(36, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69))]
motif = [(0, 72), (1, 76), (2, 79), (3, 76)]
def gentle(t0, t1, prog, g=1.0, glock_on=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .6, .85), t, g)
        place(music, pizz(root + 7, .6, .6), t + 2 * BEAT, g)
        for bt in (1, 3):
            for m in ch: place(music, pizz(m - 12, .35, .24), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                if t + bt * BEAT < t1: place(music, glock(m, 1.1, .3), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1

gentle(0, ST[3], PROG, .48, glock_on=False)
place(music, strings((48, 55, 60), ST[7] - ST[3], .18), ST[3])
gentle(ST[3], ST[7], PROG, .42, glock_on=True)
gentle(ST[7], ST[9], PROG, .55, glock_on=True)  # hitung 1-5 lebih lincah
place(music, strings((48, 55, 64), DUR - ST[9], .2), ST[9])
gentle(ST[9], DUR, PROG, .5, glock_on=True)
music = lp(music, 6000)

# ---------------- VO + mix ----------------
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr)
vo = hp(vo, 90)
# gentle compression
envv = np.abs(signal.hilbert(vo)); envv = lp(envv, 20)
gain = np.where(envv > .15, (.15 / np.maximum(envv, 1e-6)) ** .4, 1.0); vo = vo * gain
vo = vo / np.max(np.abs(vo)) * .9
VO = np.zeros(N); VO[:min(N, len(vo))] = vo[:N]
# duck music under VO
venv = lp(np.abs(VO), 6); vtrack = np.clip(venv / .05, 0, 1)
duck = 1 - .55 * vtrack
mixL = VO * 1.0 + music * .22 * duck + sfx * .7
mixR = mixL.copy()
out = np.stack([mixL, mixR], 1)
fade = np.ones(N); fl = int(.5 * SR); fade[-fl:] = np.linspace(1, 0, fl); out *= fade[:, None]
pk = np.max(np.abs(out)); out = out / pk * .89
sf.write('audio/mix.wav', out, SR)
print('done', out.shape, 'rms dB', 20 * np.log10(np.sqrt(np.mean(out ** 2))))
