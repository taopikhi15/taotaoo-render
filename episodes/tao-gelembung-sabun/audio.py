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

# ---------- SFX episode gelembung sabun ----------
def drip(f=1500):
    n = int(.22 * SR); t = T(n)
    fr = f * (1 + 1.6 * t * 6)
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 26)
            + hp(rng.standard_normal(n), 3200) * np.exp(-t * 90) * .5) * .8

# ST: [0.15 Darman hook, 4.16 Tao selaput, 9.88 Darman jari kering,
#      15.31 Tao tegangan, 23.58 Tao warna, 31.84 Darman pop sendiri,
#      36.67 Tao drainase, 43.30 Tao tangan basah, 49.17 Darman topi]
def bubble_pop(f=900, dur=.22):
    # pop gelembung: chirp turun cepat + cipratan halus
    n = int(dur * SR); t = T(n)
    fr = f * (1.6 * np.exp(-t * 55) + .55)
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 42)
    x += hp(rng.standard_normal(n), 2600) * np.exp(-t * 90) * .45
    return x * .85
def blow_sfx(dur=1.3):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 500, 2600)
    return x * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.4 * .30
def splash(dur=.5, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 700, 4200) * np.exp(-t * 9)
    x += lp(rng.standard_normal(n), 900) * np.exp(-t * 16) * .7
    return x * .5 * g
def stretch_sfx(dur=1.9):
    # permukaan tegang ditarik: nada naik tegang lalu snap
    n = int(dur * SR); t = T(n)
    f = 300 + 520 * (t / dur) ** 1.6
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .16
    x += bp(rng.standard_normal(n), 900, 3000) * .10
    return x * np.minimum(1, t / .15)
def shimmer(dur=2.6):
    out = np.zeros(int(dur * SR))
    for i, m in enumerate([86, 90, 93, 97, 101, 105]):
        place(out, chime(440 * 2 ** ((m - 69) / 12), .9), i * .34)
    return out * .8

# whip di batas shot
for w in [4.157, 9.882, 23.578, 31.843, 43.298]:
    place(sfx, whoosh(.36), w - .22, .26)
# pagi kampung: burung pelan
for at in [1.2, 8.8, 33.5, 45.5]:
    place(sfx, tweet(), at, .12)
# hook: tiupan Pak Darman + gelembung membesar + sparkle pelangi
place(sfx, blow_sfx(1.4), .25, .9)
place(sfx, pop(520), 1.55, .30)
place(sfx, sparkle_sfx(), 2.05, .34)
place(sfx, splash(.45, .7), .5, .7)
# Tao menangkap tangan basah: cipratan kecil + boing lembut gelembung mendarat
place(sfx, splash(.5, .8), ST[1] + .95, .8)
place(sfx, boing(340, .45), ST[1] + 1.15, .30)
place(sfx, sparkle_sfx(), ST[1] + 1.7, .26)
# jari kering: POP tepat di kata "meletus!" (11.27) + kaget
place(sfx, bubble_pop(980), 11.27, .95)
place(sfx, boing(240, .5), 11.38, .36)
place(sfx, pop(620), 12.75, .26)
# cross-section tegangan: tarik tegang lalu snap balik
place(sfx, stretch_sfx(1.9), ST[3] + .15, .9)
place(sfx, bubble_pop(620, .18), ST[3] + 2.28, .55)
place(sfx, boing(200, .45), ST[3] + 2.32, .30)
# sabun menyisip + selaput membungkus udara
for i in range(5):
    place(sfx, pop(700 + i * 130), 18.75 + i * .30, .30)
place(sfx, riser(2.2), 20.35, .20)
place(sfx, sparkle_sfx(), 22.35, .34)
# warna pantulan: shimmer pelangi
place(sfx, shimmer(2.8), ST[4] + .35, .55)
place(sfx, sparkle_sfx(), ST[4] + 4.85, .32)
# gelembung menipis lalu pop sendiri (35.86)
place(sfx, stretch_sfx(1.6), 34.15, .55)
place(sfx, bubble_pop(860), 35.86, .9)
place(sfx, pop(560), 36.05, .26)
# drainase + penguapan: tetesan turun, lalu POP di kata "pop!" (41.70)
for i in range(7):
    place(sfx, drip(1250 + (i % 3) * 180), ST[6] + .4 + i * .62, .30)
place(sfx, bubble_pop(1050), 41.70, 1.0)
place(sfx, sparkle_sfx(), 41.85, .30)
# tiup gelembung baru + celup tangan basah
place(sfx, splash(.6, .9), ST[7] + .55, .9)
place(sfx, blow_sfx(2.3), ST[7] + .75, .95)
place(sfx, splash(.45, .7), ST[7] + 2.75, .7)
place(sfx, sparkle_sfx(), ST[7] + 3.55, .30)
# punchline: topi mendarat, fanfare kecil, pop kena kumis (51.03), jingle CTA
place(sfx, boing(300, .5), 49.92, .38)
for i, m in enumerate([74, 78, 81, 86]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .9), 50.02 + i * .15, .38)
place(sfx, bubble_pop(920), 51.03, .95)
place(sfx, splash(.4, .6), 51.10, .6)
place(sfx, boing(210, .5), 51.25, .32)
for i, m in enumerate([62, 66, 69, 74, 78, 81]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.0), 53.85 + i * .16, .40)
place(sfx, sparkle_sfx(), 54.0, .36)

# ---- whimsical comedic underscore (replaces jig) ----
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
def reed(m, dur=.22, g=1.0):
    n = int(dur * SR); t = T(n); f = midi(m); ph = (f * t) % 1
    x = lp(np.sign(np.sin(2 * np.pi * ph)) * .6 + (2 * ph - 1) * .4, 900)
    return x * np.minimum(1, t / .015) * np.exp(-t * 6) * np.minimum(1, (dur - t) / .03) * .5 * g
def strings(ms, dur, g=1.0):
    n = int(dur * SR); t = T(n); x = np.zeros(n)
    for m in ms:
        for d in (-.004, 0, .005):
            ph = np.cumsum(midi(m) * (1 + d) * (1 + .003 * np.sin(2 * np.pi * 5 * t))) / SR; x += 2 * (ph % 1) - 1
    x = lp(x / (len(ms) * 3), 1100); e = np.minimum(1, t / .5) * np.minimum(1, (dur - t) / .5)
    return x * e * g
# progressions (root, chord tones) in midi
DM = [(38, (62, 65, 69)), (43, (62, 67, 71)), (38, (62, 65, 69)), (45, (61, 64, 67))]   # Dm G Dm A7
DMAJ = [(38, (62, 66, 69)), (43, (62, 67, 71)), (45, (61, 64, 69)), (38, (62, 66, 69))]  # D G A D
motif = [(0, 74), (.5, 77), (1, 81), (2, 79), (2.5, 77), (3, 76)]  # glock line over 1 bar
def playful(t0, t1, prog, g=1.0, glock_on=True, stabs=True):
    t = t0; bar = 0
    while t < t1 - .05:
        root, ch = prog[bar % 4]
        place(music, pizz(root, .5, .9), t, g); place(music, pizz(root + 7, .5, .7), t + 2 * BEAT, g)
        if stabs:
            for bt in (1, 3): 
                for m in ch: place(music, pizz(m - 12, .3, .28), t + bt * BEAT, g)
        if glock_on and bar % 2 == 0:
            for (bt, m) in motif:
                mm = m if prog is DM else m + (1 if m % 12 in (5,) else 0)
                if t + bt * BEAT < t1: place(music, glock(mm, 1.0, .35), t + bt * BEAT, g)
        t += 4 * BEAT; bar += 1
def sneak(t0, t1, g=1.0):
    steps = [38, 38, 41, 40, 39, 38, 36, 37]
    t = t0; i = 0
    while t < t1 - .05:
        place(music, reed(steps[i % 8] + 12, .2, .8), t, g); place(music, pizz(steps[i % 8], .35, .6), t, g)
        t += BEAT * (1 if i % 2 == 0 else 1); i += 1


# underscore pelan di bawah VO kita; malam hujan lebih tipis & hangat
playful(0, ST[3], DMAJ, .58, glock_on=True)
place(music, strings((50, 57, 62), ST[5] - ST[3], .22), ST[3])
for k in range(8): place(music, pizz([38, 45][k % 2], .6, .36), ST[3] + .5 + k * 2.0)
playful(ST[5], DUR, DMAJ, .64, glock_on=True)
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
