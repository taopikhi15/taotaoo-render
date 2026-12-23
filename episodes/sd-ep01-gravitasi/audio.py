"""Musik + SFX synth episode sd-ep01-gravitasi -> audio/mix.wav (VO + underscore).
VO di audio/vo.wav (hasil decode vo.mp3.b64 oleh render-ci/decode-assets).
Underscore: drone minor pelan + pluck jarang, riser saat melayang, impact saat
gravitasi kembali. Semua synth, tanpa aset berlisensi."""
import json, wave
import numpy as np
from scipy import signal

SR = 44100
TIMING = json.load(open('audio/timing.json'))
DUR = TIMING['total']
N = int(DUR * SR)
rng = np.random.default_rng(11)

def read_wav(p):
    w = wave.open(p)
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return a

vo = read_wav('audio/vo.wav')
mix = np.zeros(N, dtype=np.float32)
mix[:min(N, len(vo))] += vo[:N] * 1.0

def place(x, at, g=1.0):
    i = int(at * SR); j = min(N, i + len(x))
    if 0 <= i < N:
        mix[i:j] += x[:j - i] * g

def T(n): return np.arange(n) / SR
def midi(m): return 440 * 2 ** ((m - 69) / 12)
def bp(x, lo, hi):
    b, a = signal.butter(2, [lo / (SR / 2), min(hi / (SR / 2), .99)], 'band')
    return signal.lfilter(b, a, x)
def lp(x, f):
    b, a = signal.butter(2, f / (SR / 2), 'low')
    return signal.lfilter(b, a, x)

# --- drone Am pelan sepanjang video, swell saat melayang ---
t = T(N)
swell = 0.5 + 0.5 * np.clip((t - 1) / 8, 0, 1) * np.clip((30 - t) / 8, 0, 1)
drone = (np.sin(2 * np.pi * midi(45) * t) * .5 + np.sin(2 * np.pi * midi(52) * t) * .28
         + np.sin(2 * np.pi * midi(57) * t) * .18) * 0.055 * swell
mix += drone.astype(np.float32)

# --- pluck arpeggio jarang (Am - F - C - G), pelan di bawah VO ---
def pluck(f, dur=1.1):
    n = int(dur * SR); tt = T(n)
    x = (np.sin(2 * np.pi * f * tt) + .4 * np.sin(2 * np.pi * f * 2 * tt)
         + .15 * np.sin(2 * np.pi * f * 3 * tt)) * np.exp(-tt * 3.2)
    return x * .5
chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
beat = 0.0; ci = 0
while beat < DUR - 2:
    if beat > 3.5:  # hook bersih dulu
        for k, m in enumerate(chords[ci % 4]):
            place(pluck(midi(m + 12)), beat + k * 0.42, 0.10)
    beat += 2.12; ci += 1  # selaras tick counter simulasi

# --- tick counter tiap detik simulasi (0,6 + k*2,12) ---
def tick():
    n = int(.05 * SR); tt = T(n)
    return (np.sin(2 * np.pi * 1900 * tt) * np.exp(-tt * 160)) * .5
for k in range(11):
    place(tick(), 0.6 + k * 2.12, 0.16 if k < 10 else 0.3)

# --- whoosh naik saat benda mulai melayang + riser ke detik 10 ---
def whoosh(dur=1.6, up=True):
    n = int(dur * SR); x = rng.standard_normal(n); tt = T(n)
    lo, hi = bp(x, 220, 900), bp(x, 1400, 5200)
    k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    return (lo * (1 - k) + hi * k) * np.sin(np.pi * tt / dur) ** 1.4
place(whoosh(2.2, True), 0.5, 0.30)
place(whoosh(2.6, True), 9.8, 0.22)
n = int(3.4 * SR); tt = T(n)
riser = np.sin(2 * np.pi * np.cumsum(160 * 2 ** (tt / 3.4 * 2)) / SR) * (tt / 3.4) ** 2 * .22
place(riser, 18.4, 1.0)

# --- gravitasi kembali: sub drop + impact serentak 23,55 + crash/splash ---
n = int(1.2 * SR); tt = T(n)
drop = np.sin(2 * np.pi * np.cumsum(220 * np.exp(-tt * 2.2) + 42) / SR) * np.exp(-tt * 2.6)
place(drop, 21.8, 0.5)
def thud(f0=64, dur=.7):
    n = int(dur * SR); tt = T(n)
    f = f0 * (1 + 1.6 * np.exp(-tt * 26))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
    x += lp(rng.standard_normal(n), 800) * np.exp(-tt * 30) * .8
    return x
place(thud(), 23.55, 0.95)
place(thud(88, .5), 23.62, 0.6)
n = int(1.4 * SR); tt = T(n)
crash = bp(rng.standard_normal(n), 900, 6500) * np.exp(-tt * 5.5)
place(crash, 23.55, 0.34)
splash = bp(rng.standard_normal(n), 500, 2400) * np.sin(np.pi * np.clip(tt / 1.4, 0, 1)) * np.exp(-tt * 2.2)
place(splash, 23.7, 0.30)
place(whoosh(1.1, False), 22.4, 0.30)  # jatuh

# --- penutup: chime lembut + Si Retak shimmer di loop point ---
def chime(f, dur=1.4):
    n = int(dur * SR); tt = T(n)
    return (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * f * 2.01 * tt)) * np.exp(-tt * 3.4) * .4
place(chime(midi(81)), 35.9, 0.22)
place(chime(midi(76)), 39.5, 0.20)

peak = np.abs(mix).max()
if peak > 0.89: mix = mix * (0.89 / peak)
with wave.open('audio/mix.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
print(f"mix.wav {DUR:.1f}s peak {np.abs(mix).max():.3f}")
