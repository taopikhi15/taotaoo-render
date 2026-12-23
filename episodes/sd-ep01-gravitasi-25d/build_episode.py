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
    # 2.5D hybrid: geser per band kedalaman (langit lambat berlawanan,
    # rumah tengah sedang, jalan/foreground paling cepat) + ayun jemuran/pohon.
    arr = np.asarray(fr).copy()
    yy = np.linspace(0, 1, H)
    depth = -0.45*np.clip(1-yy/0.42, 0, 1)**1.4 + 0.55*np.exp(-((yy-0.58)/0.20)**2) \
            + 1.25*np.clip((yy-0.72)/0.28, 0, 1)**1.6
    cam = 13*math.sin(t*0.32) + 7*math.sin(t*0.11+1.3)
    sway_arr = sway*np.clip(1-yy/0.55, 0, 1)**1.5 \
        + 3.2*np.sin(t*1.7+yy*9.0)*np.exp(-((yy-0.52)/0.16)**2) \
        + 2.0*np.sin(t*2.3+yy*14.0)*np.clip((yy-0.78)/0.22, 0, 1)
    offs = np.round(cam*depth + sway_arr).astype(int)
    for y in range(0, H, 2):
        off = int(offs[y])
        if off:
            row = arr[y:y+2]
            if off > 0: arr[y:y+2] = np.concatenate([np.repeat(row[:, :1], off, 1), row[:, :-off]], 1)
            else: arr[y:y+2] = np.concatenate([row[:, -off:], np.repeat(row[:, -1:], -off, 1)], 1)
    fr = Image.fromarray(arr, "RGBA")
    # foreground blur tipis di dasar frame, bergerak paling cepat
    fg = fr.crop((0, int(H*0.90), W, H)).filter(ImageFilter.GaussianBlur(5))
    mask = Image.linear_gradient("L").resize((W, H-int(H*0.90))).point(lambda v: int(v*0.55))
    fr.paste(fg, (int(cam*1.6), int(H*0.90)), mask)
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


# ---------- dunia hidup 2.5D hybrid ----------
def _cloud_sprite(w, seed):
    r = np.random.default_rng(seed)
    im = Image.new("RGBA", (w, int(w*0.42)), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for _ in range(16):
        cx, cy = r.uniform(0.12, 0.88)*w, r.uniform(0.35, 0.75)*im.height
        rw, rh = r.uniform(0.16, 0.34)*w, r.uniform(0.20, 0.38)*im.height
        d.ellipse([cx-rw/2, cy-rh/2, cx+rw/2, cy+rh/2], fill=(255, 252, 244, 105))
    return im.filter(ImageFilter.GaussianBlur(w*0.035))
CLOUDS = [(_cloud_sprite(w, 40+i), x, y, sp) for i, (w, x, y, sp) in enumerate(
    [(620, 0.05, 0.10, 9), (460, 0.55, 0.20, 14), (760, 0.30, 0.045, 6),
     (380, 0.82, 0.30, 18), (540, 0.68, 0.13, 11)])]
PAPERS = [(rng.uniform(0, W), rng.uniform(0.25, 0.95), rng.uniform(0.5, 1.0),
           rng.uniform(0, 6.28)) for _ in range(9)]

def world_life(fr, t, kind="village", grav=0.0, fall=0.0):
    """Elemen dunia bergerak sendiri. grav 0..1 = gravitasi hilang bertahap,
    fall 0..1 = semua jatuh bersamaan."""
    d = ImageDraw.Draw(fr, "RGBA")
    # awan cumulus melayang + morph halus
    for i, (spr, x0, y0, sp) in enumerate(CLOUDS):
        xx = ((x0*W + t*sp*(1+2.2*grav)) % (W+spr.width)) - spr.width/2
        yy = y0*H + 14*math.sin(t*0.22+i*1.7) - 60*grav
        sc = 1 + 0.045*math.sin(t*0.35+i*2.1)
        paste_rot(fr, spr.resize((int(spr.width*sc), int(spr.height*(2-sc))), Image.BICUBIC),
                  xx, yy, 1.2*math.sin(t*0.18+i))
    # burung jauh melintas (hilang saat semua jatuh)
    if fall < 0.4:
        for j in range(3):
            bx = ((t*(26+9*j) + j*430) % (W+240)) - 120
            by = H*(0.16+0.05*j) + 26*math.sin(t*0.9+j*2.0) - 90*grav
            flap = 9*math.sin(t*9+j*2.4); sz = 17-3*j
            d.arc([bx-sz, by-sz+flap*0.4, bx, by+sz*0.7], 200, 335, fill=(40, 55, 80, 190), width=4)
            d.arc([bx, by-sz+flap*0.4, bx+sz, by+sz*0.7], 205, 340, fill=(40, 55, 80, 190), width=4)
    if kind in ("village", "lamp", "eskalasi", "closing"):
        # jemuran/bendera berkibar di tepi atas; talinya ikut terangkat saat gravitasi hilang
        for side, cols in [(0, [(240,120,110),(250,220,150),(150,200,230)]),
                           (1, [(170,220,170),(250,180,200),(240,240,230)])]:
            x_base = -30 if side == 0 else W+30
            x_end = W*0.27 if side == 0 else W*0.73
            y_line = H*0.235 - 130*grav + 10*math.sin(t*1.8+side*2)
            pts = []
            for k in range(21):
                u = k/20
                pts.append((lerp(x_base, x_end, u),
                            y_line + 34*math.sin(u*math.pi)*(1-1.6*grav)
                            + 7*math.sin(t*3.1+u*7+side)))
            d.line(pts, fill=(70, 60, 55, 200), width=3)
            for c_i, col in enumerate(cols):
                u = 0.22+0.27*c_i
                cx = lerp(x_base, x_end, u)
                cy = y_line + 34*math.sin(u*math.pi)*(1-1.6*grav) + 7*math.sin(t*3.1+u*7+side)
                wdt, hgt = 52, 68+34*grav
                wav = 15*math.sin(t*5.2+c_i*1.9+side*3)
                poly = [(cx-wdt/2, cy), (cx+wdt/2, cy+6*math.sin(t*4+c_i)),
                        (cx+wdt/2+wav, cy+hgt), (cx+wdt/6+wav*0.6, cy+hgt+12*math.sin(t*6+c_i)),
                        (cx-wdt/2+wav*0.4, cy+hgt*0.92)]
                d.polygon(poly, fill=col+(185,))
    # daun bentuk daun berputar + kertas: yang ringan lepas duluan
    for (lx, ly, s, sp, ph) in LEAVES[:30]:
        rise = grav*ease_io(clamp01(grav*1.5-0.1))
        yy = (ly - t*60*sp*rise + fall*t*900*sp) % H if (grav or fall) else (ly+30*math.sin(t*sp+ph)) % H
        xx = (lx + 60*math.sin(t*sp*1.4+ph)) % W
        ang = t*(40+70*grav)*sp+ph*57
        leaf = Image.new("RGBA", (44, 44), (0, 0, 0, 0))
        ImageDraw.Draw(leaf).ellipse([4, 14, 40, 30], fill=(105, 175, 85, 225))
        paste_rot(fr, leaf.resize((int(s*2.4), int(s*2.4))), xx, yy, ang)
    for (lx, y0, sp, ph) in (PAPERS[:5] if (grav>0.12 or fall>0) else []):
        k = ease_io(clamp01((grav-0.08)*1.7)) if grav else 0.0
        yy = y0*H - k*H*0.55*sp + fall*H*0.8 + 18*math.sin(t*2.2+ph)
        xx = (lx + 90*math.sin(t*0.9*sp+ph) + t*14*k) % W
        pap = Image.new("RGBA", (58, 74), (0, 0, 0, 0))
        pd = ImageDraw.Draw(pap); pd.rectangle([3, 3, 55, 71], fill=(250, 248, 238, 235))
        for ln in range(4): pd.line([12, 18+ln*13, 46, 18+ln*13], fill=(150, 160, 175, 200), width=3)
        paste_rot(fr, pap, xx, yy % (H+80)-40, 55*math.sin(t*1.6*sp+ph)+120*k)
    if kind in ("harbor", "pulau", "eskalasi"):
        # gelembung/bola air melayang berputar + riak
        for j in range(9):
            bx = (j*137 + 80*math.sin(t*0.7+j*1.9)) % W
            by = (H*(0.30+0.07*j) - t*(26+8*j)*(0.4+grav) + fall*t*700) % H
            r = 22+15*((j*37) % 4)
            d.ellipse([bx-r, by-r, bx+r, by+r], outline=(190, 235, 255, 170), width=4)
            d.ellipse([bx-r*0.45, by-r*0.55, bx-r*0.05, by-r*0.15], fill=(255, 255, 255, 150))
            d.arc([bx-r*0.8, by-r*0.8, bx+r*0.8, by+r*0.8], t*70+j*40, t*70+j*40+110,
                  fill=(120, 205, 240, 150), width=5)
        if kind == "harbor":
            for j in range(6):
                rx = (j*191+60) % W; ry = H*(0.80+0.028*j)
                rr = 30+((t*46+j*37) % 90)
                d.ellipse([rx-rr, ry-rr*0.22, rx+rr, ry+rr*0.22],
                          outline=(200, 240, 255, max(0, 130-int(rr))), width=3)
    # debu/partikel cahaya
    for (lx, ly, s, sp, ph) in LEAVES[30:]:
        xx = (lx + 34*math.sin(t*sp+ph)) % W
        yy = (ly + 20*math.cos(t*sp*0.8+ph) - 120*grav) % H
        d.ellipse([xx, yy, xx+5, yy+5], fill=(255, 244, 205, 85))
    return fr

def staged_props(fr, t, grav):
    """Benda berat lepas belakangan: ember/ikan setelah daun/kertas."""
    kb = ease_io(clamp01((grav-0.35)*1.8))
    if kb > 0:
        paste_rot(fr, scaled(BUCKET, 190), W*0.86+36*math.sin(t*1.3),
                  H*(0.84-0.46*kb)+14*math.sin(t*1.8), -50*kb+12*math.sin(t*1.5))
    kf = ease_io(clamp01((grav-0.22)*1.9))
    if kf > 0:
        paste_rot(fr, scaled(FISH, 130), W*(0.14+0.10*math.sin(t*0.8)),
                  H*(0.78-0.50*kf)+12*math.sin(t*2.6), 24*math.sin(t*1.9)+40*kf)
    return fr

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
    world_life(fr, t, "village", grav=lift)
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
        lt = t-4.0; g = ease_io(clamp01(lt/5.2))
        fr = clip_plate(lt, 6.5, "plate-lamp", 1.18, 1.02, 0.42, 0.54, 0.46, 0.42)
        world_life(fr, t, "lamp", grav=0.35+0.65*g); staged_props(fr, t, 0.3+0.7*g)
        return fr
    if t < 15.9:  # semua melayang (kf2: Bara/Mara/Pak Jagat/truk)
        fr = clip_plate(t-10.5, 5.4, "plate-eskalasi", 1.02, 1.16, 0.5, 0.5, 0.52, 0.44)
        world_life(fr, t, "eskalasi", grav=1.0); staged_props(fr, t, 1.0)
        return fr
    if t < 20.1:  # inersia pelabuhan, tracking lateral
        fr = clip_plate(t-15.9, 4.2, "plate-harbor", 1.14, 1.06, 0.38, 0.60, 0.48, 0.46, mode="drift")
        world_life(fr, t, "harbor", grav=1.0); staged_props(fr, t, 1.0)
        return fr
    if t < 22.9:  # zoom pulau + beat hening
        lt = t-20.1
        k = ease_io(clamp01(lt/1.9))
        fr = plate_frame("plate-pulau", lerp(1.28, 1.0, k), 0.5, lerp(0.42, 0.5, k),
                         sway=3*math.sin(t*1.4), t=t)
        world_life(fr, t, "pulau", grav=1.0 if lt < 2.45 else 0.4)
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
        world_life(fr, t, "eskalasi", grav=0.0, fall=k)
        particles(fr, t, "down", 1.4)
        return fr
    if t < 31.4:  # pendaratan kf4 + shake awal + debu
        lt = t-27.2
        shake = 9*math.exp(-lt*3.2) if lt < 1.2 else 0.0
        fr = clip_plate(lt, 4.2, "plate-penutup", 1.14, 1.05, 0.5, 0.5, 0.55, 0.5,
                        mode="drift", shake=shake, sway=4.0)
        world_life(fr, t, "village", grav=0.12*math.exp(-lt*1.4))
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
    world_life(fr, t, "closing", grav=0.0)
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
