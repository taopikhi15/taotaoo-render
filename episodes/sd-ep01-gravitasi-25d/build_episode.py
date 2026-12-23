#!/usr/bin/env python3
"""Episode penuh Seandainya Gravitasi Hilang 10 Detik — animasi 2.5D standar v2.
Render di GitHub Actions (render.sh). Frame PIL 1080x1920 60fps, 8 klip."""
import math, os, subprocess, sys, wave
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage

BASE = os.path.dirname(os.path.abspath(__file__))
A = os.path.join(BASE, "assets")
W, H, FPS, DUR = 1080, 1920, 60, 41.6
N = int(FPS * DUR)
FONT_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

def font(sz): return ImageFont.truetype(FONT_B, sz)
def clamp01(x): return max(0.0, min(1.0, x))
def ease_io(x):
    x = clamp01(x)
    return 4*x**3 if x < 0.5 else 1 - ((-2*x + 2) ** 3) / 2
def lerp(a, b, k): return a + (b - a) * k

# ---------- sprites (chroma magenta, sama seperti uji v2) ----------
def chroma(path):
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(np.int32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    key = np.minimum(r, b) - g
    alpha = np.clip((90 - key) * 255 // 70, 0, 255).astype(np.uint8)
    alpha = ndimage.binary_closing(alpha > 40, np.ones((3, 3)))
    alpha = (ndimage.gaussian_filter(alpha.astype(np.float32), 1.2) * 255).clip(0, 255).astype(np.uint8)
    out = np.dstack([np.asarray(im), alpha])
    spill = (out[..., 3] > 0) & (out[..., 3] < 250)
    out[..., 0] = np.where(spill, np.minimum(out[..., 0], out[..., 1] + 40), out[..., 0])
    out[..., 2] = np.where(spill, np.minimum(out[..., 2], out[..., 1] + 40), out[..., 2])
    return Image.fromarray(out, "RGBA")

def trim(im, pad=8):
    x0, y0, x1, y1 = im.getchannel("A").getbbox()
    return im.crop((max(0, x0-pad), max(0, y0-pad), min(im.width, x1+pad), min(im.height, y1+pad)))

def split_props(im):
    alpha = np.asarray(im.getchannel("A")) > 40
    lab, n = ndimage.label(alpha); objs = []
    for i in range(1, n+1):
        ys, xs = np.where(lab == i)
        if len(xs) < 1500: continue
        x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
        crop = im.crop((x0, y0, x1+1, y1+1))
        arr = np.asarray(crop).copy()
        arr[..., 3] = np.where(lab[y0:y1+1, x0:x1+1] == i, arr[..., 3], 0)
        objs.append(((x0+x1)/2, (y0+y1)/2, Image.fromarray(arr, "RGBA")))
    objs.sort(key=lambda o: o[0])
    return [o[2] for o in objs]

PLATES = {}
for name in ["bg-jalan", "plate-lamp", "plate-eskalasi", "plate-harbor",
             "plate-pulau", "plate-penutup", "plate-closing"]:
    PLATES[name] = Image.open(os.path.join(A, name + ".jpg")).convert("RGB")
WALK = [trim(chroma(os.path.join(A, f"walk{i}.webp"))) for i in range(1, 5)]
TIPTOE = trim(chroma(os.path.join(A, "tiptoe.webp")))
FLOAT = trim(chroma(os.path.join(A, "float.webp")))
_props = split_props(chroma(os.path.join(A, "props.webp")))
PIP = _props[0]; _rest = _props[1:]
BUCKET = max(_rest, key=lambda p: p.height)
FISH = [p for p in _rest if p is not BUCKET][0]
_pa = np.asarray(PIP).astype(int)
_cyan = (_pa[..., 2] > 150) & (_pa[..., 1] > 120) & (_pa[..., 0] < 120) & (_pa[..., 3] > 100)
_ys, _xs = np.where(_cyan)
EYE = ((_xs.mean()/PIP.width) if len(_xs) else 0.5, (_ys.mean()/PIP.height) if len(_ys) else 0.4)

def scaled(im, h):
    return im.resize((max(1, int(im.width*h/im.height)), int(h)), Image.LANCZOS)

def paste_rot(canvas, im, cx, cy, angle=0.0, alpha=1.0):
    if alpha < 1.0:
        im = im.copy(); im.putalpha(im.getchannel("A").point(lambda v: int(v*alpha)))
    if angle: im = im.rotate(angle, expand=True, resample=Image.BICUBIC)
    canvas.alpha_composite(im, (int(cx-im.width/2), int(cy-im.height/2)))

def paste_bottom(canvas, im, cx, bottom_y, angle=0.0, alpha=1.0):
    if alpha < 1.0:
        im = im.copy(); im.putalpha(im.getchannel("A").point(lambda v: int(v*alpha)))
    if angle: im = im.rotate(angle, expand=True, resample=Image.BICUBIC)
    canvas.alpha_composite(im, (int(cx-im.width/2), int(bottom_y-im.height)))

def warp_lag(im, amp_top, amp_bot):
    a = np.asarray(im); h, w = a.shape[:2]
    yy = np.linspace(0, 1, h)
    off = (amp_top*np.clip(1-yy/0.35, 0, 1)**1.5 + amp_bot*np.clip((yy-0.55)/0.45, 0, 1)**1.5).astype(int)
    pad = int(max(abs(amp_top), abs(amp_bot))) + 2
    canvas = np.zeros((h, w+2*pad, 4), np.uint8)
    for y in range(h):
        canvas[y, pad+off[y]:pad+off[y]+w] = a[y]
    return Image.fromarray(canvas, "RGBA")

rng = np.random.default_rng(11)
LEAVES = [(rng.uniform(0, W), rng.uniform(0, H), rng.uniform(6, 16),
           rng.uniform(0.4, 1.0), rng.uniform(0, 6.28)) for _ in range(52)]

def plate_frame(name, zoom, cx=0.5, cy=0.5, sway=0.0, shake=0.0, t=0.0):
    """Crop kamera dari plate overscan + sway baris atas (jemuran/awan)."""
    src = PLATES[name]
    cw, ch = int(src.width/zoom), int(src.height/zoom)
    x0 = int(clamp01(cx)*src.width - cw/2); y0 = int(clamp01(cy)*src.height - ch/2)
    x0 = max(0, min(src.width-cw, x0)); y0 = max(0, min(src.height-ch, y0))
    fr = src.crop((x0, y0, x0+cw, y0+ch)).resize((W, H), Image.LANCZOS).convert("RGBA")
    if sway:
        arr = np.asarray(fr).copy()
        for y in range(0, int(H*0.55), 4):
            off = int(sway*(1-y/(H*0.55))**1.5)
            if off: arr[y:y+4] = np.roll(arr[y:y+4], off, axis=1)
        fr = Image.fromarray(arr, "RGBA")
    if shake:
        dx = int(shake*math.sin(t*47)); dy = int(shake*0.7*math.cos(t*53))
        fr = fr.crop((-dx, -dy, W-dx, H-dy)) if False else fr.transform(
            (W, H), Image.AFFINE, (1, 0, dx, 0, 1, dy), resample=Image.BICUBIC)
    return fr

def particles(fr, t, mode, strength=1.0):
    d = ImageDraw.Draw(fr, "RGBA")
    for (lx, ly, s, sp, ph) in LEAVES:
        if mode == "up":
            yy = (ly - t*85*sp*strength) % H
        elif mode == "down":
            yy = (ly + t*620*sp*strength) % H
        else:
            yy = (ly + 26*math.sin(t*sp+ph)) % H
        xx = (lx + 46*math.sin(t*sp*1.3+ph)) % W
        a = 150 if mode != "down" else 110
        d.ellipse([xx, yy, xx+s, yy+s*0.55], fill=(255, 240, 200, a))

def pip_overlay(fr, t, cx, cy, h=300, tilt=0.0):
    s = scaled(PIP, h)
    paste_rot(fr, s, cx, cy + 20*math.sin(t*2.5), tilt + 5*math.sin(t*1.8))
    if (t % 1.7) < 0.11:
        ex = cx + (EYE[0]-0.5)*s.width; ey = cy + 20*math.sin(t*2.5) + (EYE[1]-0.5)*s.height
        ImageDraw.Draw(fr, "RGBA").ellipse([ex-30, ey-6, ex+30, ey+6], fill=(240, 248, 255, 235))

# ---------- klip ----------
def clip1(t):  # 0-4 hook, standar v2
    lift = ease_io(clamp01((t-1.42)/2.9)); cam = ease_io(clamp01(t/4.0))
    fr = plate_frame("bg-jalan", 1.0/(1.10+0.12*cam)*1.22, 0.5+0.02*math.sin(t*0.45)*cam,
                     lerp(0.62, 0.38, lift), sway=5*math.sin(t*1.9)+7*lift*math.sin(t*2.7), t=t)
    sh_w = int(350*(1-0.58*lift)); sh_a = int(125*(1-0.85*lift))
    if sh_a > 4:
        sh = Image.new("RGBA", (sh_w, sh_w//4), (0, 0, 0, 0))
        ImageDraw.Draw(sh).ellipse([0, 0, sh_w, sh_w//4], fill=(20, 25, 40, sh_a))
        fr.alpha_composite(sh.filter(ImageFilter.GaussianBlur(14)),
                           (int(W*0.46-sh_w/2), int(H*0.905)))
    arc_cx = W*0.46 + 22*math.sin(t*0.85)*lift; ground = H*0.905; arc_h = 1180+70*cam
    lag_t = 10*math.sin(t*2.4-0.9)*(0.35+lift) + 14*lift*math.sin(t*1.6-1.2)
    lag_b = 8*math.sin(t*2.4-1.7)*(0.35+lift)
    if t < 1.25:
        idx = int(t/0.16) % 4
        bob = -13*abs(math.sin(math.pi*(t/0.32))) + 4*math.sin(2*math.pi*t/0.64)
        sprite = warp_lag(scaled(WALK[idx], arc_h), lag_t*0.6, lag_b*0.6)
        paste_bottom(fr, sprite, arc_cx, ground+bob, 2.2*math.sin(2*math.pi*t/0.64))
    elif t < 1.42:
        k = clamp01((t-1.25)/0.17)
        sprite = scaled(WALK[1], arc_h*(1-0.035*math.sin(k*math.pi)))
        paste_bottom(fr, sprite, arc_cx, ground+8*math.sin(k*math.pi))
    elif t < 1.78:
        k = ease_io(clamp01((t-1.42)/0.36))
        paste_bottom(fr, warp_lag(scaled(TIPTOE, arc_h), lag_t, lag_b),
                     arc_cx, ground-120*k, -2.5*k)
    else:
        rise = 120 + 330*ease_io(clamp01((t-1.78)/2.6))
        sprite = warp_lag(scaled(FLOAT, arc_h), lag_t, lag_b)
        bottom = ground - rise + 12*math.sin(t*1.9)*lift
        tilt = math.sin(t*1.25)*3.6*lift
        if t < 1.92:
            for j, a in enumerate([0.25, 0.45, 1.0]):
                paste_bottom(fr, sprite, arc_cx, bottom+(2-j)*26, tilt, a)
        else:
            paste_bottom(fr, sprite, arc_cx, bottom, tilt)
    pip_overlay(fr, t, W*0.80+30*math.sin(t*1.6), H*0.47-420*lift, 330,
                -14*lift*math.cos(clamp01((t-1.42)/2.9)*math.pi))
    if t > 1.55:
        fp = clamp01((t-1.55)/3.1)
        p0, p1, p2 = (W*1.14, H*0.66), (W*0.55, H*0.30), (W*-0.12, H*0.44)
        bx = (1-fp)**2*p0[0]+2*(1-fp)*fp*p1[0]+fp**2*p2[0]
        by = (1-fp)**2*p0[1]+2*(1-fp)*fp*p1[1]+fp**2*p2[1]
        ang = -math.degrees(math.atan2(2*(1-fp)*(p1[1]-p0[1])+2*fp*(p2[1]-p1[1]),
                                       2*(1-fp)*(p1[0]-p0[0])+2*fp*(p2[0]-p1[0]))) + 180
        paste_rot(fr, scaled(FISH, 150), bx, by+10*math.sin(t*5), ang+6*math.sin(t*3.1))
    if t > 1.35:
        bp = ease_io(clamp01((t-1.35)/3.4))
        paste_rot(fr, scaled(BUCKET, 240), W*(0.16+0.10*math.sin(bp*math.pi)),
                  H*(0.86-0.44*bp), -38*bp+10*math.sin(t*1.7))
    particles(fr, t, "up", 0.35+lift)
    return fr

def clip_plate(t, dur, name, z0, z1, cx0, cx1, cy0, cy1, mode="up", shake=0.0, sway=6.0):
    k = ease_io(clamp01(t/dur))
    fr = plate_frame(name, lerp(z0, z1, k), lerp(cx0, cx1, k), lerp(cy0, cy1, k),
                     sway=sway*math.sin(t*1.9), shake=shake, t=t)
    particles(fr, t, mode)
    return fr

def scene(t):
    if t < 4.0: return clip1(t)
    if t < 10.5:  # lepas pijakan: pegangan tiang, orbit pelan
        fr = clip_plate(t-4.0, 6.5, "plate-lamp", 1.18, 1.02, 0.42, 0.54, 0.46, 0.42)
        return fr
    if t < 15.9:  # semua melayang (kf2: Bara/Mara/Pak Jagat/truk)
        return clip_plate(t-10.5, 5.4, "plate-eskalasi", 1.02, 1.16, 0.5, 0.5, 0.52, 0.44)
    if t < 20.1:  # inersia pelabuhan, tracking lateral
        return clip_plate(t-15.9, 4.2, "plate-harbor", 1.14, 1.06, 0.38, 0.60, 0.48, 0.46, mode="drift")
    if t < 22.9:  # zoom pulau + beat hening
        lt = t-20.1
        k = ease_io(clamp01(lt/1.9))
        fr = plate_frame("plate-pulau", lerp(1.28, 1.0, k), 0.5, lerp(0.42, 0.5, k),
                         sway=3*math.sin(t*1.4), t=t)
        particles(fr, t, "drift", 0.5)
        if lt > 2.45:  # flash gravitasi kembali
            a = int(120*clamp01((lt-2.45)/0.35)*(1-clamp01((lt-2.45)/0.35))*4/1.0)
            ov = Image.new("RGBA", (W, H), (190, 235, 255, max(0, min(130, a))))
            fr.alpha_composite(ov)
        return fr
    if t < 27.2:  # jatuh bersamaan: dive + streaks
        lt = t-22.9; k = clamp01(lt/4.3)
        fr = plate_frame("plate-eskalasi", lerp(1.0, 1.30, k*k), 0.5, lerp(0.44, 0.58, k),
                         sway=10*math.sin(t*3.1), shake=3.5*k, t=t)
        d = ImageDraw.Draw(fr, "RGBA")
        for (lx, ly, s, sp, ph) in LEAVES[:34]:
            yy = (ly + lt*1500*sp) % H; xx = (lx + 30*math.sin(ph)) % W
            d.line([xx, yy, xx, yy+90+120*k], fill=(255, 255, 255, 70), width=3)
        particles(fr, t, "down", 1.4)
        return fr
    if t < 31.4:  # pendaratan kf4 + shake awal + debu
        lt = t-27.2
        shake = 9*math.exp(-lt*3.2) if lt < 1.2 else 0.0
        fr = clip_plate(lt, 4.2, "plate-penutup", 1.14, 1.05, 0.5, 0.5, 0.55, 0.5,
                        mode="drift", shake=shake, sway=4.0)
        if lt < 1.6:
            d = ImageDraw.Draw(fr, "RGBA")
            for j in range(26):
                ang = j/26*math.pi; rad = 120+520*ease_io(clamp01(lt/1.6))
                x = W*0.5+math.cos(ang)*rad*1.15; y = H*0.86-math.sin(ang)*rad*0.34
                r = 16+30*clamp01(lt/1.6)
                d.ellipse([x-r, y-r*0.6, x+r, y+r*0.6], fill=(235, 220, 190, int(42*(1-lt/1.6))))
        return fr
    # penutup loop: pull-back, daun terangkat lagi di akhir
    lt = t-31.4; dur = DUR-31.4
    fr = clip_plate(lt, dur, "plate-closing", 1.16, 1.0, 0.5, 0.5, 0.56, 0.48, mode="drift", sway=5.0)
    if lt > dur-2.2:
        k = ease_io(clamp01((lt-(dur-2.2))/2.0))
        d = ImageDraw.Draw(fr, "RGBA")
        x = W*0.68+40*math.sin(k*5); y = H*0.88-340*k
        d.ellipse([x-26, y-13, x+26, y+13], fill=(120, 190, 90, 255))
        d.line([x-26, y+8, x+30, y-10], fill=(80, 140, 60, 255), width=4)
    return fr

# ---------- overlay: HUD, judul, caption, watermark ----------
VO = [  # (start, dur, [frasa caption])
    (0.15, 3.75, ["GRAVITASI HILANG...", "SEPULUH DETIK SAJA"]),
    (4.00, 6.35, ["DETIK PERTAMA", "KAKI ARCILLA LEPAS DARI TANAH", "BUKAN TERLEMPAR KE ANGKASA", "HANYA KEHILANGAN PIJAKAN"]),
    (10.50, 5.25, ["SEMUA YANG TAK TERIKAT", "IKUT MELAYANG", "EMBER MARA, KUNCI BARA", "AIR PELABUHAN"]),
    (15.90, 4.02, ["TUBUH KITA TETAP MEMBAWA", "KECEPATAN BUMI", "JADI TAK ADA YANG TERTINGGAL"]),
    (20.10, 2.65, ["DETIK KESEPULUH", "GRAVITASI KEMBALI"]),
    (22.90, 4.15, ["DAN INILAH BAHAYANYA", "SEMUA YANG MELAYANG", "JATUH BERSAMAAN"]),
    (27.20, 4.05, ["MOBIL, AIR, DAN MANUSIA", "MENGHANTAM TANAH", "DI DETIK YANG SAMA"]),
    (31.40, 4.18, ["SEPULUH DETIK TANPA GRAVITASI", "TAK MEMBUANG KITA", "KE LUAR ANGKASA"]),
    (35.80, 5.12, ["YANG MENGHANCURKAN", "JUSTRU PENDARATANNYA", "JADI, SEANDAINYA", "GRAVITASI HILANG?"]),
]
def caption_at(t):
    for start, dur, phrases in VO:
        if start <= t < start+dur:
            weights = [len(p) for p in phrases]; total = sum(weights)
            acc = start
            for p, wgt in zip(phrases, weights):
                seg = dur*wgt/total
                if acc <= t < acc+seg: return p
                acc += seg
            return phrases[-1]
    return None

def overlays(fr, t):
    d = ImageDraw.Draw(fr, "RGBA")
    if t < 0.6: hud = "SIMULASI • DETIK 00:00"
    elif t < 21.8:
        sec = int((t-0.6)/21.2*10)
        hud = f"SIMULASI • DETIK 00:{sec:02d}"
    elif t < 31.4: hud = "GRAVITASI KEMBALI"
    else: hud = "SIMULASI • SELESAI"
    f = font(40); tw = d.textlength(hud, font=f)
    x0, y0 = (W-tw)/2-34, 64
    d.rounded_rectangle([x0, y0, x0+tw+68, y0+76], 38, fill=(8, 30, 44, 185),
                        outline=(64, 224, 255, 255), width=3)
    d.text(((W-tw)/2, y0+14), hud, font=f, fill=(140, 240, 255, 255))
    if t < 2.2:
        a = 255 if t < 1.7 else int(255*(2.2-t)/0.5)
        for i, line in enumerate(["SEANDAINYA", "GRAVITASI HILANG"]):
            f2 = font(96 if i == 0 else 84); tw2 = d.textlength(line, font=f2)
            y = 190+i*118
            d.text(((W-tw2)/2+4, y+5), line, font=f2, fill=(10, 20, 40, int(a*0.75)))
            d.text(((W-tw2)/2, y), line, font=f2, fill=(255, 244, 214, a))
    cap = caption_at(t)
    if cap:
        sz = 58
        while sz > 34 and d.textlength(cap, font=font(sz)) > W-150: sz -= 4
        f3 = font(sz); tw3 = d.textlength(cap, font=f3); y = H-300
        d.rounded_rectangle([(W-tw3)/2-30, y-18, (W+tw3)/2+30, y+84], 24, fill=(0, 0, 0, 150))
        d.text(((W-tw3)/2, y), cap, font=f3, fill=(255, 255, 255, 255))
    wm = "Seandainya Dunia"; f4 = font(38); tw4 = d.textlength(wm, font=f4)
    d.text(((W-tw4)/2+2, H-166), wm, font=f4, fill=(0, 0, 0, 110))
    d.text(((W-tw4)/2, H-168), wm, font=f4, fill=(255, 255, 255, 128))
    return fr

FRAMES = os.path.join(BASE, "frames")
def render_range(rng_):
    a, b = rng_
    for i in range(a, b):
        t = i/FPS
        fr = overlays(scene(t), t)
        fr.convert("RGB").save(os.path.join(FRAMES, f"f{i:04d}.jpg"), quality=92)
    return b-a

# ---------- audio ----------
def build_audio():
    sr = 48000; n = int(sr*DUR); tt = np.arange(n)/sr
    rng2 = np.random.default_rng(3); noise = rng2.standard_normal(n)
    wind = np.convolve(noise, np.ones(2400)/2400, mode="same")
    wind *= (0.55+0.45*np.sin(2*np.pi*0.13*tt))*2.2
    mix = wind*0.10
    def add_whoosh(t0, amp=0.20, width=0.55):
        nonlocal mix
        env = np.exp(-((tt-t0)**2)/width)
        mix = mix + np.convolve(noise, np.ones(500)/500, mode="same")*env*amp
    add_whoosh(1.85); add_whoosh(22.6, 0.30, 0.9); add_whoosh(26.6, 0.26, 0.7)
    for f0, t0 in [(1318.5, 1.45), (1760.0, 1.75), (2093.0, 2.1), (1046.5, 21.9)]:
        m = tt >= t0
        mix[m] += 0.07*np.sin(2*np.pi*f0*(tt[m]-t0))*np.exp(-(tt[m]-t0)*3.2)
    # thud pendaratan 27.2 + gemuruh pendek
    m = tt >= 27.2
    mix[m] += 0.55*np.sin(2*np.pi*52*(tt[m]-27.2))*np.exp(-(tt[m]-27.2)*7)
    mix[m] += np.convolve(noise, np.ones(900)/900, mode="same")[m]*0.5*np.exp(-(tt[m]-27.2)*5)
    # VO
    for idx, (start, dur, _) in enumerate(VO, 1):
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(A, f"vo{idx:02d}.mp3"),
                              "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                             capture_output=True).stdout
        vo = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
        s0 = int(start*sr); s1 = min(n, s0+len(vo))
        mix[s0:s1] += vo[:s1-s0]*0.95
    fade = np.minimum(1, np.minimum(tt/0.4, (DUR-tt)/0.8))
    mix = (mix*fade).clip(-0.95, 0.95)
    stereo = np.stack([mix, np.roll(mix, 700)], axis=1)
    wav = os.path.join(BASE, "mix.wav")
    with wave.open(wav, "wb") as wf:
        wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes((stereo*32767).astype(np.int16).tobytes())
    return wav

def main():
    os.makedirs(FRAMES, exist_ok=True)
    if "--smoke" in sys.argv:
        for t in [0.5, 2.0, 7.0, 13.0, 18.0, 21.5, 25.0, 28.5, 34.0, 40.5]:
            fr = overlays(scene(t), t)
            fr.convert("RGB").save(os.path.join(BASE, f"smoke-{t}.jpg"), quality=88)
            print("smoke", t, caption_at(t))
        return
    workers = int(os.environ.get("WORKERS", "4"))
    chunk = (N+workers-1)//workers
    ranges = [(i*chunk, min(N, (i+1)*chunk)) for i in range(workers)]
    with Pool(workers) as pool:
        print("frames rendered:", sum(pool.map(render_range, ranges)), flush=True)
    wav = build_audio()
    out = os.path.join(BASE, os.environ.get("OUT_NAME", "sd-ep01-gravitasi-25d.mp4"))
    cmd = ["ffmpeg", "-y", "-framerate", str(FPS), "-i", os.path.join(FRAMES, "f%04d.jpg"),
           "-i", wav, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", str(FPS),
           "-crf", "19", "-preset", "medium", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
           "-af", "alimiter=limit=0.8:attack=2:release=60,loudnorm=I=-14:TP=-1.5:LRA=9",
           "-t", str(DUR), "-movflags", "+faststart", out]
    r = subprocess.run(cmd, capture_output=True, text=True)
    print(r.stderr[-1200:])
    if r.returncode != 0: sys.exit(r.returncode)
    print("OUT", out, os.path.getsize(out))

if __name__ == "__main__":
    main()
