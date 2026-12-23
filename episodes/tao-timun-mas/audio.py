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
    _th=thud(70,.4,.8); x[:len(_th)]+=_th
    return x

# ---------- SFX episode Timun Mas ----------
# ST: [0.15 Tao hook, 3.9 Darman timun emas, 10.0 Raksasa nagih janji,
#      14.9 Darman 4 bekal, 21.4 Timun biji+jarum, 25.2 Raksasa nyangkut,
#      28.7 Timun garam+terasi, 32.8 Raksasa tenggelam, 37.0 Darman pulang,
#      41.7 Darman moral, 46.4 Tao CTA]
def birds_bed(dur, g=1.0):
    n = int(dur * SR); out = np.zeros(n); R = np.random.default_rng(7)
    t0 = .4
    while t0 < dur - 1.4:
        f0 = R.uniform(2400, 3800)
        for j in range(int(R.integers(2, 5))):
            m = int(.11 * SR); tt = T(m)
            fr = f0 * (1 + .22 * np.sin(2 * np.pi * 26 * tt))
            chirp = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * tt / .11) ** 1.4
            place(out, chirp * .16, t0 + j * .17)
        t0 += R.uniform(1.6, 3.4)
    out *= np.minimum(1, T(n) / 1.0) * np.minimum(1, (dur - T(n)) / 1.5)
    return bp(out, 1800, 7000) * g
def footsteps(n_steps=6, gap=.34, g=1.0, f0=85):
    out = np.zeros(int((n_steps * gap + .3) * SR))
    for i in range(n_steps):
        place(out, thud(f0 + (i % 2) * 18, .16, .5), i * gap, g)
        place(out, bp(rng.standard_normal(int(.09 * SR)), 500, 2400) * np.exp(-T(int(.09 * SR)) * 42), i * gap, .5 * g)
    return out
def rustle(dur=.7, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 1600, 5600) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t))
    return x * np.sin(np.pi * t / dur) ** 1.5 * .3 * g
def grow_sfx(dur=1.3):
    out = np.zeros(int(dur * SR))
    for i, m in enumerate([64, 67, 71, 76, 79]):
        place(out, chime(440 * 2 ** ((m - 69) / 12), .8) * .8, i * dur / 6)
    place(out, rustle(dur, 1.1), 0, .9)
    place(out, boing(240, .55), dur * .55, .3)
    return out
def splash(dur=1.1, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 500, 3800) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.2
    for at in [.05, .22, .45, .7]:
        i = int(at * SR); m = int(.16 * SR)
        x[i:i+m] += bp(rng.standard_normal(m), 900, 4500) * np.exp(-T(m) * 26) * .8
    return x * .42 * g
def bubble_mud(dur=3.6, g=1.0):
    out = np.zeros(int(dur * SR)); R = np.random.default_rng(11)
    t0 = .1
    while t0 < dur - .4:
        f0 = R.uniform(180, 420)
        place(out, pop(f0) * 1.4, t0, g)
        t0 += R.uniform(.16, .42)
    n = int(dur * SR)
    out += lp(rng.standard_normal(n), 420) * .12 * np.sin(np.pi * T(n) / dur)
    return out
def giant_laugh(dur=1.15):
    out = np.zeros(int(dur * SR))
    for i, f in enumerate([190, 175, 200, 165]):
        n = int(.2 * SR); t = T(n)
        fr = f * (1 + .18 * np.sin(np.pi * t / .2))
        x = np.sin(2 * np.pi * np.cumsum(fr) / SR) + .45 * np.sin(4 * np.pi * np.cumsum(fr) / SR)
        place(out, lp(x, 900) * np.sin(np.pi * t / .2) ** 1.2 * .75, i * .24)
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

# whip di batas shot
for w in [3.9, 10.0, 14.9, 21.4, 25.2, 28.7, 32.8]:
    place(sfx, whoosh(.36), w - .22, .24)
# siang dongeng: burung pelan sepanjang episode
place(sfx, birds_bed(50.0, .8), .3, 1.0)
# hook: kilau timun emas + pop judul
place(sfx, sparkle_sfx(), .7, .34)
place(sfx, pop(650), .95, .32); place(sfx, pop(520), 1.25, .28)
place(sfx, chime(1568, 1.0), 2.9, .3)
# timun terbelah: krak lembut + sparkle + pop bayi + tawa kecil
place(sfx, krak(), ST[1] + 2.15, .5)
place(sfx, sparkle_sfx(), ST[1] + 2.5, .4)
place(sfx, pop(880), ST[1] + 3.3, .34)
place(sfx, laugh(.8, .7), ST[1] + 4.75, .55)
# raksasa masuk: langkah berat + tawa besar + thud berhenti
place(sfx, footsteps(4, .34, 1.15, 55), ST[2] - .05, 1.0)
place(sfx, giant_laugh(), ST[2] + .15, .8)
place(sfx, thud(48, .45, 1.0), ST[2] + 1.3, .8)
place(sfx, boing(200, .5), ST[2] + 1.65, .24)
# 4 bekal: pop ikon satu-satu + kresek kantong + langkah raksasa mendekat
for i in range(4):
    place(sfx, pop(620 + i * 140), ST[3] + 1.15 + i * .82, .36)
    place(sfx, chime(1175 + i * 220, .8), ST[3] + 1.22 + i * .82, .24)
place(sfx, rustle(.8, .9), ST[3] + 4.75, .8)
place(sfx, footsteps(7, .4, .9, 55), ST[3] + 3.55, .75)
place(sfx, footsteps(8, .24, .55), ST[3] + 5.0, .8)
# kejar-kejaran 1: langkah Timun cepat + raksasa berat + tumbuh ladang/bambu
place(sfx, footsteps(13, .26, .6), ST[4] - .1, .85)
place(sfx, footsteps(8, .42, 1.0, 55), ST[4] - .05, .9)
place(sfx, whoosh(.4), ST[4] + .3, .3)
place(sfx, grow_sfx(1.5), ST[4] + .6, .85)
place(sfx, whoosh(.4), ST[4] + 2.0, .3)
place(sfx, grow_sfx(1.5), ST[4] + 2.3, .85)
# raksasa nyangkut: ranting patah kecil + boing + daun kresek
place(sfx, krak(), ST[5] + .25, .42)
place(sfx, boing(180, .6), ST[5] + .65, .34)
place(sfx, rustle(1.6, 1.0), ST[5] + .8, .85)
place(sfx, footsteps(10, .26, .55), ST[5] + .2, .75)
place(sfx, laugh(.8, .65), ST[5] + 2.5, .5)
# garam jadi danau: splash; terasi jadi lumpur: gelembung mulai
place(sfx, whoosh(.4), ST[6] + .25, .3)
place(sfx, splash(1.3, 1.0), ST[6] + .5, .9)
place(sfx, splash(.9, .7), ST[6] + 1.5, .7)
place(sfx, whoosh(.4), ST[6] + 1.95, .3)
place(sfx, bubble_mud(1.9, .8), ST[6] + 2.2, .8)
place(sfx, footsteps(10, .26, .55), ST[6] - .05, .75)
# tenggelam lumpur: gelembung + splash pelan + pop dadah + chime lega
place(sfx, bubble_mud(3.9, 1.0), ST[7] + .1, .95)
place(sfx, splash(1.0, .55), ST[7] + .45, .65)
place(sfx, pop(520), ST[7] + 2.75, .3)
place(sfx, chime(1318, 1.2), ST[7] + 3.35, .32)
# pulang peluk ibu: langkah lari berhenti + hati chime + meow Miko
place(sfx, footsteps(6, .24, .6), ST[8] - .05, .85)
place(sfx, thud(95, .3, .6), ST[8] + 1.25, .6)
for i, m in enumerate([76, 79, 84, 88]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.0), ST[8] + 1.55 + i * .34, .32)
place(sfx, meow(700, .45, .8), ST[8] + 3.1, .5)
# moral: pop bekal lagi + chime kunci
for i in range(4):
    place(sfx, pop(620 + i * 140), ST[9] + .55 + i * .38, .3)
place(sfx, sparkle_sfx(), ST[9] + 2.55, .34)
# CTA: tawa + meow + jingle
place(sfx, laugh(.95, .9), ST[10] + .35, .75)
place(sfx, meow(760, .4, .7), ST[10] + 1.35, .45)
for i, m in enumerate([69, 74, 78, 81]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .95), ST[10] + 1.7 + i * .17, .36)
place(sfx, sparkle_sfx(), ST[10] + 2.1, .32)

# ---- underscore dongeng siang (pelan, ducked di bawah VO) ---- (pelan, ducked di bawah VO) ----
music = np.zeros(N)
BEAT = 60 / 92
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
# Dm tegang saat raksasa/kejar-kejaran, D mayor cerah dongeng di awal+akhir
DM = [(38, (62, 65, 69)), (46, (62, 65, 70)), (41, (60, 65, 69)), (45, (61, 64, 67))]
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]
motif = [(0, 74), (1, 77), (2, 81), (3, 79)]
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

gentle(0, ST[2], DMAJ, .5, glock_on=True)
place(music, strings((45, 52, 57), ST[4] - ST[2], .2), ST[2])
gentle(ST[2], ST[4], DM, .46, glock_on=False)
place(music, strings((50, 57, 62), ST[8] - ST[4], .18), ST[4])
gentle(ST[4], ST[8], DM, .5, glock_on=True)
gentle(ST[8], DUR, DMAJ, .56, glock_on=True)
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
