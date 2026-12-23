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
    x+=thud(70,.4,.8)[:n]
    return x

# ---------- SFX episode anak ayam ----------
# ST: [0.15 Anak hook, 4.6 Induk jangan lompat, 9.6 Tao menyapa,
#      14.0 Anak kaki kecil, 19.4 Darman papan, 24.6 Tao pegang ujung,
#      29.6 Induk langkah kecil, 35.2 Anak 1-2-3 sampai,
#      41.6 Darman kalimat kunci, 47.4 Tao punchline balapan]
def stream_bed(dur, g=1.0):
    # gemericik parit tenang sepanjang episode, di bawah VO
    n = int(dur * SR); t = T(n)
    x = lp(rng.standard_normal(n), 1400) * .55 + bp(rng.standard_normal(n), 1800, 5200) * .3
    x *= (0.72 + 0.28 * np.sin(2 * np.pi * t / 3.7)) * (0.85 + 0.15 * np.sin(2 * np.pi * 2.3 * t))
    x *= np.minimum(1, t / 1.0) * np.minimum(1, (dur - t) / 1.2)
    return x * .16 * g
def peep(f0=2100, dur=.16, g=1.0):
    # ciap anak ayam: chirp turun-naik pendek
    n = int(dur * SR); t = T(n)
    f = f0 * (1 + .35 * np.sin(np.pi * np.clip(t / dur, 0, 1)) - .18 * t / dur)
    ph = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * ph) + .3 * np.sin(4 * np.pi * ph)
    return bp(x, 900, 6500) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.3 * .42 * g
def cluck(g=1.0):
    # kokok pendek induk: dua denyut rendah
    out = np.zeros(int(.5 * SR))
    for i, f0 in enumerate([720, 640]):
        n = int(.14 * SR); t = T(n)
        f = f0 * (1 - .3 * t / .14)
        ph = np.cumsum(f) / SR
        x = np.sin(2 * np.pi * ph) + .45 * np.sin(4 * np.pi * ph) + .2 * np.sin(6 * np.pi * ph)
        place(out, bp(x, 350, 2800) * np.sin(np.pi * t / .14) ** 1.2 * .5, i * .17, g)
    return out
def footsteps(n_steps=6, gap=.34, g=1.0):
    out = np.zeros(int((n_steps * gap + .3) * SR))
    for i in range(n_steps):
        place(out, thud(85 + (i % 2) * 18, .16, .5), i * gap, g)
        place(out, bp(rng.standard_normal(int(.09 * SR)), 500, 2400) * np.exp(-T(int(.09 * SR)) * 42), i * gap, .5 * g)
    return out
def tiny_steps(n_steps=8, gap=.42, g=1.0):
    out = np.zeros(int((n_steps * gap + .25) * SR))
    for i in range(n_steps):
        place(out, tok(1050 + (i % 2) * 140), i * gap, .32 * g)
    return out
def plank_creak(dur=.7, g=1.0):
    n = int(dur * SR); t = T(n)
    f = 130 * (1 + .5 * np.sin(2 * np.pi * t / dur))
    ph = np.cumsum(f) / SR
    x = np.sign(np.sin(2 * np.pi * ph)) * .3 + np.sin(2 * np.pi * ph) * .5
    x = lp(x, 700) * (0.5 + 0.5 * np.sin(2 * np.pi * 17 * t)) ** 2
    return x * np.sin(np.pi * t / dur) ** 1.4 * .5 * g
def rustle(dur=.7, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 1600, 5600) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t))
    return x * np.sin(np.pi * t / dur) ** 1.5 * .3 * g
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
for w in [4.6, 9.6, 14.0, 19.4, 24.6, 29.6, 41.6]:
    place(sfx, whoosh(.36), w - .22, .24)
# parit tenang + burung pagi pelan sepanjang episode
place(sfx, stream_bed(54.0, .9), .25, 1.0)
place(sfx, tweet(), 1.8, .35)
place(sfx, tweet(), 26.5, .3)
place(sfx, tweet(), 44.0, .32)
# hook: ciap gemetar + pop judul
for i, at in enumerate([.35, .62, 2.55, 2.85]):
    place(sfx, peep(2250 - i * 90, .15, .9), at, .8)
place(sfx, pop(650), .95, .32)
place(sfx, pop(520), 1.25, .28)
# induk menenangkan: kokok lembut + chime hati
place(sfx, cluck(.8), ST[1] + .25, .75)
place(sfx, chime(1568, 1.1), ST[1] + 1.7, .3)
place(sfx, peep(1950, .16, .7), ST[1] + 3.7, .65)
# Tao masuk: langkah tanah
place(sfx, footsteps(4, .3, .7), ST[2] - .05, .8)
place(sfx, pop(880), ST[2] + 2.25, .26)
# anak ayam menjelaskan: ciap kecil + gemericik menonjol sesaat
for i, at in enumerate([.4, 1.5, 2.7]):
    place(sfx, peep(2150 - i * 110, .15, .8), ST[3] + at, .7)
place(sfx, rustle(.8, .7), ST[3] + 3.6, .6)
# Darman membawa papan: langkah berat + derit kayu
place(sfx, footsteps(6, .34, .85), ST[4] - .05, .85)
place(sfx, plank_creak(.8, .8), ST[4] + .7, .8)
place(sfx, plank_creak(.6, .6), ST[4] + 1.7, .7)
place(sfx, pop(760), ST[4] + 2.65, .3)
# papan dipasang: thud dua ujung + derit + tok kokoh
place(sfx, thud(78, .4, 1.0), ST[5] + 1.05, .95)
place(sfx, thud(92, .35, .8), ST[5] + 1.28, .85)
place(sfx, plank_creak(.7, .7), ST[5] + 1.45, .75)
place(sfx, tok(620), ST[5] + 2.15, .5)
place(sfx, chime(1318, 1.1), ST[5] + 2.5, .3)
# langkah pertama ke papan
place(sfx, cluck(.7), ST[6] + .2, .65)
place(sfx, tiny_steps(3, .45, .8), 32.55, .8)
place(sfx, plank_creak(.55, .55), 33.35, .65)
place(sfx, pop(980), 33.75, .3)
# menyeberang 1-2-3: langkah kecil di papan + chime naik + ciap berani
place(sfx, tiny_steps(9, .44, .9), 34.45, .85)
for i, m in enumerate([76, 79, 84]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.0), 36.35 + i * .9, .38)
for i, at in enumerate([36.3, 37.2, 38.1]):
    place(sfx, peep(2050 + i * 160, .15, .85), at, .75)
# sampai: kokok induk, ciap gembira, sparkle hati
place(sfx, cluck(1.0), 39.05, .85)
for i, at in enumerate([39.35, 39.65, 40.0]):
    place(sfx, peep(2350 + i * 120, .14, .9), at, .8)
place(sfx, sparkle_sfx(), 39.8, .34)
place(sfx, chime(1568, 1.3), 40.35, .34)
# kalimat kunci: chime hangat + eong Miko pelan
place(sfx, chime(1318, 1.3), ST[8] + 3.35, .34)
place(sfx, meow(700, .45, .7), ST[8] + 4.35, .45)
# punchline balapan: langkah cepat bolak-balik, whoosh, tawa Tao, jingle CTA
place(sfx, tiny_steps(14, .21, 1.0), ST[9] + .15, .9)
place(sfx, whoosh(.4, True), ST[9] + 1.05, .3)
place(sfx, whoosh(.4, False), ST[9] + 2.15, .3)
for i, at in enumerate([.5, 1.25, 2.0, 2.7]):
    place(sfx, peep(2400, .13, .85), ST[9] + at, .7)
place(sfx, laugh(.95, .9), ST[9] + 1.35, .8)
place(sfx, cluck(.85), ST[9] + 3.25, .75)
for i, m in enumerate([69, 74, 78, 81]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .95), 51.15 + i * .17, .36)
place(sfx, sparkle_sfx(), 51.55, .3)

# ---- underscore pagi cerah (pelan, ducked di bawah VO) ----
music = np.zeros(N)
BEAT = 60 / 100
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
# C - G - Am - F cerah pagi, lalu D mayor lembut di punchline
DM = [(36, (60, 64, 67)), (43, (59, 62, 67)), (45, (60, 64, 69)), (41, (60, 65, 69))]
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

gentle(0, ST[3], DM, .5, glock_on=False)
place(music, strings((48, 55, 60), ST[5] - ST[3], .18), ST[3])
gentle(ST[3], ST[5], DM, .42, glock_on=True)
place(music, strings((50, 57, 62), ST[8] - ST[5], .2), ST[5])
gentle(ST[5], ST[9], DM, .48, glock_on=True)
gentle(ST[9], DUR, DMAJ, .55, glock_on=True)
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
