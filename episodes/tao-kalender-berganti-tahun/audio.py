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

# ---------- SFX episode lampu jalan ----------
# ST: [0.15 Lampu hook, 4.8 Tao, 10.0 Lampu bayangan, 17.4 Tao ibu lewat,
#      24.0 Tao temani, 31.6 Lampu nggak padam, 37.6 Darman senter,
#      43.4 Lampu kalimat kunci, 50.2 Lampu punchline]
def cricket_bed(dur, g=1.0):
    n = int(dur * SR); out = np.zeros(n)
    for f0, rate, ph in [(4200, 13, 0.0), (4800, 11, 1.7), (3900, 15, 3.1)]:
        t = T(n)
        chirp = np.sin(2 * np.pi * f0 * t) * (np.sin(2 * np.pi * rate * t + ph) > .55)
        out += chirp * .33
    t = T(n)
    out *= np.minimum(1, t / 1.2) * np.minimum(1, (dur - t) / 1.5)
    return bp(out, 3000, 6500) * .14 * g
def lamp_buzz(dur=.5, g=1.0):
    n = int(dur * SR); t = T(n)
    x = np.sin(2 * np.pi * 120 * t) * .4 + np.sin(2 * np.pi * 240 * t) * .25
    x += hp(rng.standard_normal(n), 4000) * .35
    x *= (0.4 + 0.6 * (np.sin(2 * np.pi * 19 * t) > 0))
    return x * np.exp(-t * 3) * .3 * g
def footsteps(n_steps=6, gap=.34, g=1.0):
    out = np.zeros(int((n_steps * gap + .3) * SR))
    for i in range(n_steps):
        place(out, thud(85 + (i % 2) * 18, .16, .5), i * gap, g)
        place(out, bp(rng.standard_normal(int(.09 * SR)), 500, 2400) * np.exp(-T(int(.09 * SR)) * 42), i * gap, .5 * g)
    return out
def rustle(dur=.7, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 1600, 5600) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t))
    return x * np.sin(np.pi * t / dur) ** 1.5 * .3 * g
def wind_gust(dur=2.6, g=1.0):
    n = int(dur * SR); t = T(n)
    x = lp(rng.standard_normal(n), 650) * (0.55 + 0.45 * np.sin(2 * np.pi * t / dur * 1.6))
    return x * np.sin(np.pi * t / dur) ** 1.4 * .34 * g
def snore(dur=1.15, g=1.0):
    n = int(dur * SR); t = T(n)
    f = 82 * (1 + .22 * np.sin(2 * np.pi * t / dur))
    ph = np.cumsum(f) / SR
    x = np.sign(np.sin(2 * np.pi * ph)) * .55 + np.sin(2 * np.pi * ph) * .45
    x = lp(x, 420)
    x *= (0.55 + 0.45 * np.sin(2 * np.pi * 24 * t)) ** 2
    e = np.minimum(1, t / .16) * np.minimum(1, (dur - t) / .3)
    return x * e * .62 * g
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
def purr(dur=2.6):
    n = int(dur * SR); t = T(n)
    x = np.sin(2 * np.pi * 52 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * t)) ** 2
    x += lp(rng.standard_normal(n), 500) * .35 * (0.5 + 0.5 * np.sin(2 * np.pi * 23 * t))
    return x * np.minimum(1, t / .4) * np.minimum(1, (dur - t) / .5) * .5


# ---------- SFX tambahan batch tahun baru ----------
def paper(dur=.5, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 1800, 7000) * (0.45 + 0.55 * np.sin(2 * np.pi * 7 * t))
    return x * np.sin(np.pi * t / dur) ** 1.3 * .42 * g
def coin_clink(n_coins=4, g=1.0):
    out = np.zeros(int(.8 * SR))
    for i in range(n_coins):
        place(out, chime(2400 + rng.random() * 1400, .45) * .8, i * .09 + rng.random() * .04, g)
        place(out, tok(1500 + rng.random() * 600), i * .09, .35 * g)
    return out
def clock_tick(dur=6.0, g=1.0):
    out = np.zeros(int(dur * SR))
    for i in range(int(dur)):
        place(out, tick(), i * 1.0, .55 * g)
        place(out, tok(1150), i * 1.0 + .5, .22 * g)
    return out
def bite_crunch(g=1.0):
    n = int(.4 * SR); t = T(n)
    x = bp(rng.standard_normal(n), 700, 4500) * np.exp(-t * 16)
    for at in [.02, .09, .17]:
        i = int(at * SR); m = int(.06 * SR)
        x[i:i+m] += hp(rng.standard_normal(m), 1500) * np.exp(-T(m) * 60) * .9
    return x * .8 * g
def boom_far(g=1.0):
    n = int(1.5 * SR); t = T(n)
    x = lp(rng.standard_normal(n), 320) * np.exp(-t * 3.2)
    x += np.sin(2 * np.pi * (58 - 22 * t) * t) * np.exp(-t * 4.5) * .9
    x += hp(rng.standard_normal(n), 2500) * np.exp(-t * 22) * .5
    return x * .95 * g
def crackle(dur=1.6, g=1.0):
    out = np.zeros(int(dur * SR))
    for i in range(46):
        at = rng.random() * (dur - .08)
        place(out, tok(1400 + rng.random() * 2200), at, (.16 + rng.random() * .3) * g)
    return out
def rocket_whistle(dur=.8, g=1.0):
    n = int(dur * SR); t = T(n)
    f = 700 * (2 ** (t / dur * 1.7))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .28
    x += bp(rng.standard_normal(n), 1800, 6500) * .22
    return x * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** .7 * g
def flame_hiss(dur=1.4, g=1.0):
    n = int(dur * SR); t = T(n)
    x = bp(rng.standard_normal(n), 900, 5200) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t))
    return x * np.minimum(1, t / .18) * np.minimum(1, (dur - t) / .3) * .3 * g
def scribble_cross(g=1.0):
    out = np.zeros(int(.7 * SR))
    place(out, scribble(.28), 0, 1.1 * g)
    place(out, scribble(.28), .3, 1.1 * g)
    return out
def droplet(g=1.0):
    n = int(.3 * SR); t = T(n)
    f = 1350 * (1 - .55 * t / .3)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 17) * .55 * g
def page_count(dur=5.5, g=1.0):
    out = np.zeros(int(dur * SR))
    steps = int(dur / .16)
    for i in range(steps):
        place(out, paper(.13, .8), i * .16, (.3 + .35 * i / steps) * g)
        if i % 6 == 0: place(out, tok(980), i * .16, .2 * g)
    return out
def orbit_whoosh(dur=6.0, g=1.0):
    n = int(dur * SR); t = T(n)
    pan = .5 + .5 * np.sin(2 * np.pi * t / dur)
    x = bp(rng.standard_normal(n), 500, 2800) * (0.35 + 0.65 * np.sin(np.pi * t / dur) ** 1.4)
    f = 320 * (2 ** (np.sin(2 * np.pi * t / dur) * .8))
    x += np.sin(2 * np.pi * np.cumsum(f) / SR) * .12
    return x * .4 * g
def blow_out(dur=.9, g=1.0):
    n = int(dur * SR); t = T(n)
    x = lp(rng.standard_normal(n), 1100) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.2
    return x * .75 * g
def pop_in(g=1.0):
    out = np.zeros(int(.8 * SR))
    place(out, pop(520), 0, .8 * g)
    place(out, boing(300, .5), .05, .5 * g)
    place(out, sparkle_sfx(), .12, .45 * g)
    return out


# ---------- cue episode kalender berganti tahun ----------
# ST: [0.15 hook, 5.0 Bumi orbit, 12.0 satu putaran, 22.0 365 1/4,
#      33.0 29 Februari, 44.0 1 Januari, 50.0 kabisat awet muda]
for w in [5.0, 12.0, 22.0, 33.0, 44.0, 50.0]:
    place(sfx, whoosh(.36), w - .22, .24)
# hook: globe berputar + halaman beterbangan
place(sfx, paper(1.1, 1.0), .3, .85)
place(sfx, paper(.9, .9), 1.6, .75)
place(sfx, paper(.9, .8), 2.9, .7)
place(sfx, pop(650), 1.0, .34)
place(sfx, boing(280, .45), 3.7, .28)
# Bumi mulai orbit: whoosh melingkar + musik kagum (chime naik)
place(sfx, orbit_whoosh(6.4, 1.0), ST[1] + .3, .8)
for i, m in enumerate([69, 74, 78, 83]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.2), ST[1] + 1.2 + i * 1.15, .3)
# satu putaran selesai: lingkaran menyala + fanfare kecil
place(sfx, orbit_whoosh(7.8, .9), ST[2] + .3, .75)
place(sfx, riser(3.2), ST[2] + 4.6, .4)
for i, m in enumerate([72, 76, 79, 84]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.1), ST[2] + 8.25 + i * .18, .38)
place(sfx, sparkle_sfx(), ST[2] + 8.6, .4)
place(sfx, pop(880), ST[2] + 8.2, .34)
# kalender menghitung cepat + tetesan sisa seperempat
place(sfx, page_count(6.2, 1.0), ST[3] + .6, .8)
place(sfx, pop(760), ST[3] + 3.5, .3)
for i in range(4):
    place(sfx, droplet(1.0), ST[3] + 6.7 + i * .87, .7)
place(sfx, chime(1318, 1.2), ST[3] + 9.6, .3)
# empat gelas seperempat + 29 Februari pop
for i in range(4):
    place(sfx, droplet(.9), ST[4] + .9 + i * 1.25, .65)
    place(sfx, pop(700 + i * 120), ST[4] + 1.35 + i * 1.25, .28)
place(sfx, pop_in(1.1), ST[4] + 6.25, .9)
place(sfx, boom_far(.35), ST[4] + 6.3, .45)
for i, m in enumerate([72, 76, 79, 84, 88]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), 1.0), ST[4] + 6.9 + i * .16, .36)
# bendera START 1 Januari
place(sfx, rustle(.6, .9), ST[5] + .75, .7)
place(sfx, tok(880), ST[5] + 1.05, .45)
place(sfx, chime(1568, 1.2), ST[5] + 1.55, .34)
place(sfx, sparkle_sfx(), ST[5] + 2.4, .3)
# punchline: tiup lilin padam + lilin bingung + tawa
place(sfx, blow_out(.95, 1.1), ST[6] + 2.75, .9)
place(sfx, pop(420), ST[6] + 3.55, .35)
place(sfx, boing(340, .5), ST[6] + 4.35, .32)
place(sfx, laugh(1.0, .95), ST[6] + 4.9, .85)
for i, m in enumerate([69, 74, 78, 81]):
    place(sfx, chime(440 * 2 ** ((m - 69) / 12), .95), ST[6] + 6.2 + i * .17, .36)
place(sfx, sparkle_sfx(), ST[6] + 6.6, .3)

# ---- underscore malam hangat (pelan, ducked di bawah VO) ----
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
# Dm - Bb - F - A (hangat malam), lalu D mayor lembut di punchline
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


# underscore plucked pelan sepanjang episode, mayor cerah di punchline
_mid = ST[len(ST) // 2]
gentle(0, _mid, DM, .5, glock_on=False)
place(music, strings((50, 57, 62), max(1.0, ST[-2] - _mid), .2), _mid)
gentle(_mid, ST[-2], DM, .44, glock_on=True)
gentle(ST[-2], DUR, DMAJ, .55, glock_on=True)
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
