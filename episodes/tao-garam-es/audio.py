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
    x+=thud(70,.55,.8)[:n]
    return x

# ---------- SFX episode garam es ----------
def drip(f=1500):
    n = int(.22 * SR); t = T(n)
    fr = f * (1 + 1.6 * t * 6)
    return (np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 26)
            + hp(rng.standard_normal(n), 3200) * np.exp(-t * 90) * .5) * .8
def shiver_sfx(dur=1.1):
    out = np.zeros(int(dur * SR)); tt = 0.0; i = 0
    while tt < dur - .05:
        place(out, tok(1500 + (i % 3) * 220), tt, .30)
        tt += .085 + (i % 2) * .02; i += 1
    return out
def heat_rush(dur=1.6, fast=True):
    n = int(dur * SR); t = T(n)
    if fast:
        x = bp(rng.standard_normal(n), 600, 4200) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.2
        f = 500 + 900 * (t / dur)
        x += np.sin(2 * np.pi * np.cumsum(f) / SR) * .12 * np.sin(np.pi * np.clip(t / dur, 0, 1))
        return x * .5
    x = bp(rng.standard_normal(n), 300, 1100) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return x * .45
def squeak(f=1400):
    n = int(.16 * SR); t = T(n)
    fr = f * (1 + .5 * np.sin(2 * np.pi * 22 * t))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 16) * .5
def salt_shake(dur=2.2):
    # kristal garam ditabur: desis halus + butiran jatuh
    n = int(dur * SR); t = T(n)
    x = hp(rng.standard_normal(n), 5200) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.3 * .55
    out = x.copy()
    tt = 0.05
    while tt < dur - .1:
        place(out, tok(2600 + rng.integers(0, 900)), tt, .16)
        tt += .045 + rng.random() * .07
    return out
def ice_crackle(dur=1.8):
    out = np.zeros(int(dur * SR)); tt = 0.0
    while tt < dur - .08:
        place(out, krak() * .55, tt, .5)
        tt += .22 + rng.random() * .3
    return out
def fizz(dur=2.4):
    n = int(dur * SR); t = T(n)
    x = hp(rng.standard_normal(n), 3800) * (0.55 + 0.45 * np.sin(2 * np.pi * 13 * t)) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.1
    return x * .34
def suck(dur=1.5):
    # panas kesedot: whoosh turun + nada meluncur turun
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 500, 3600) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.4
    f = 1250 - 750 * (t / dur)
    x += np.sin(2 * np.pi * np.cumsum(f) / SR) * .14 * np.sin(np.pi * np.clip(t / dur, 0, 1))
    return x * .55
def clock_tick(dur=1.6):
    out = np.zeros(int(dur * SR)); tt = 0.0; i = 0
    while tt < dur - .05:
        place(out, tok(1900 if i % 2 else 1500), tt, .38)
        tt += .24; i += 1
    return out

# ST: [0.15 Darman hook, 5.42 Tao tabur garam, 10.32 Darman kira panas,
#      15.71 Tao titik beku, 21.09 Tao endotermik, 26.55 Tao kaleng,
#      33.09 Darman lama-lama?, 37.81 Tao aman, 43.65 Darman punchline,
#      49.77 Tao CTA]
for w in [5.422, 10.315, 15.707, 33.093, 43.653, 49.768]:
    place(sfx, whoosh(.36), w - .22, .26)
for at in [2.4, 12.0, 35.0, 52.0]:
    place(sfx, tweet(), at, .12)
# hook: es retak + menggigil perih di kata "perih banget" (1.34), kaleng berdenting
place(sfx, ice_crackle(1.6), .35, .8)
place(sfx, shiver_sfx(1.5), 1.3, .85)
place(sfx, clang(1350, .8), 2.6, .3)
place(sfx, sparkle_sfx(), 3.7, .24)
place(sfx, fizz(1.8), 3.4, .7)
# tabur garam
place(sfx, salt_shake(2.6), ST[1] + .35, .95)
place(sfx, ice_crackle(1.8), ST[1] + 1.5, .7)
place(sfx, chime(1568, .9), 8.35, .36)
place(sfx, sparkle_sfx(), 8.5, .26)
# kira panas: api kecil + tanda tanya, lalu dingin
place(sfx, squeak(900), ST[2] + 1.35, .4)
for i in range(3):
    place(sfx, pop(650 + i * 180), ST[2] + 1.9 + i * .42, .26)
place(sfx, shiver_sfx(1.1), 13.9, .7)
place(sfx, boing(230, .5), 14.0, .32)
# titik beku turun: garam jatuh, termometer tick turun, ding di bawah nol
place(sfx, salt_shake(2.0), ST[3] + .7, .8)
for i in range(6):
    place(sfx, tick(), ST[3] + 1.9 + i * .26, .42)
place(sfx, chime(1175, .9), 19.35, .4)
place(sfx, ice_crackle(1.5), 18.2, .75)
# endotermik: panas terserap + tetes lelehan
place(sfx, suck(2.2), ST[4] + 1.0, .95)
for i in range(4):
    place(sfx, drip(900 + i * 140), ST[4] + 1.5 + i * .7, .3)
place(sfx, sparkle_sfx(), 25.0, .3)
place(sfx, chime(1568, .9), 24.95, .36)
# kaleng: aliran panas keluar, fizz dingin, ding termometer -8
place(sfx, heat_rush(2.0, fast=True), ST[5] + .15, .85)
place(sfx, fizz(2.4), ST[5] + 1.6, .8)
place(sfx, clang(1450, .7), 29.1, .3)
place(sfx, chime(1319, .9), 31.3, .4)
place(sfx, sparkle_sfx(), 31.45, .28)
# lama-lama?: jam berdetak makin cepat + perih
place(sfx, shiver_sfx(.9), 34.0, .65)
place(sfx, clock_tick(1.9), ST[6] + 1.9, .9)
for i in range(3):
    place(sfx, pop(700 + i * 160), ST[6] + 2.3 + i * .45, .24)
# aman: buzzer lembut jangan, lalu centang ding
place(sfx, boing(200, .45), ST[7] + .25, .36)
place(sfx, tok(520), ST[7] + 1.6, .45)
for i, m in enumerate([74, 79, 84]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .9), ST[7] + 2.35 + i * .16, .38)
place(sfx, sparkle_sfx(), ST[7] + 2.5, .3)
# punchline: api kesedot (squeak + suck) fanfare di "panas!" (48.21)
for i in range(4):
    place(sfx, squeak(1250 + i * 150), ST[8] + 2.4 + i * .32, .48)
place(sfx, suck(1.7), ST[8] + 3.7, 1.0)
place(sfx, clang(1250, .8), 48.2, .34)
for i, m in enumerate([74, 78, 81, 86]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .9), 48.28 + i * .15, .38)
place(sfx, boing(260, .5), 48.32, .3)
# CTA: kaleng + kantong garam ceria + jingle komentar
place(sfx, clang(1450, .7), ST[9] + .8, .3)
place(sfx, salt_shake(1.2), ST[9] + 1.0, .6)
for i, m in enumerate([62, 66, 69, 74, 78, 81]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.0), ST[9] + 2.7 + i * .16, .40)
place(sfx, sparkle_sfx(), ST[9] + 2.85, .34)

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
playful(0, ST[4], DMAJ, .58, glock_on=True)
place(music, strings((50, 57, 62), ST[8] - ST[4], .20), ST[4])
for k in range(10): place(music, pizz([38, 45][k % 2], .6, .34), ST[4] + .5 + k * 2.1)
playful(ST[8], DUR, DMAJ, .64, glock_on=True)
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
