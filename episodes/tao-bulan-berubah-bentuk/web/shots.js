// ---------- Taotaoo: Kenapa Bulan Berubah Bentuk? EKSPERIMEN 40.5 dtk ----------
// S = start tiap line VO (audio/timing.json). Kemasan: Darman salah paham ->
// Tao membuktikan bola+senter -> punchline stok bulan warung aman.
const S = [0.15, 5.0, 11.0, 18.0, 26.0, 32.0, 37.0];
const TOTAL = 40.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const SHOTS = [];
// 1 HOOK mute: bulan sabit berubah jadi bulat di atas warung, Darman mengucek mata
SHOTS.push({ start: 0, end: S[1], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  nightSky(ctx, t, cam);
  const k = clamp((lt - .7) / 2.6); // sabit -> bulat cepat terbaca
  drawMoonPhase(ctx, 540, 430, 185, ease(k), 1);
  sparkle(ctx, 340, 300, 30, clamp(lt * 2) * (1 - k * .4));
  sparkle(ctx, 760, 520, 24, clamp((lt - 1.4) * 2));
  if (lt > 3.3) labelTag(ctx, 540, 700, 'sabit jadi bulat?!', clamp((lt - 3.3) / .4), '#ffd23a', 58);
  drawWarung(ctx, 540, 1560, .62, t, 0);
  const rub = lt > 1.2 && lt < 3.6;
  drawStick(ctx, C(DARMAN, {
    x: 255, y: 1810, s: 630, lean: -.05, headTilt: -.12,
    arms: rub
      ? { L: { ik: [-.1, -.78], bend: 1 }, R: { ik: [.14, -.78], bend: -1 } }
      : { L: POSE.hips.arms.L, R: { ik: [.55, -.95], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: rub ? 'happy' : 'wide', look: [.5, -.8], mouth: 'o', browUp: 1, blink: rub ? 1 : blinkAt(t, [4.2]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1810, s: 610, flip: -1, bob: Math.sin(t * 2.6) * .005, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: [.35, -.2] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.4, -.7], mouth: 'smile', browUp: .5, blink: blinkAt(t, [2.6]) },
  }));
  drawCat(ctx, 540, 1845, 105, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.9] });
} });
// 2 Tao menyalakan senter + pegang bola, lampu warung diredupkan
SHOTS.push({ start: S[1], end: S[2], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .01);
  nightSky(ctx, t, cam);
  drawMoonPhase(ctx, 855, 330, 105, .25, .7);
  drawWarung(ctx, 300, 1520, .55, t, clamp(lt / 1.2));
  const on = clamp((lt - 1.1) / .35);
  // berkas senter Tao (kanan) ke bola di tengah
  drawStick(ctx, C(TAO, {
    x: 800, y: 1810, s: 640, flip: -1, lean: -.06, headTilt: -.06,
    arms: { L: { ik: [.62, -.72], bend: -1 }, R: { ik: [.5, -.5], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.8, -.35], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[1] + 3.4]) },
  }));
  drawSenter(ctx, 800 - .62 * 640, 1810 - .72 * 640, Math.PI + .12, on, 460);
  const bobY = Math.sin(t * 2.2) * 10;
  drawDemoBall(ctx, 405, 1010 + bobY, 150, on);
  if (on > .5) sparkle(ctx, 520, 880, 26, clamp((lt - 1.6) * 2));
  drawStick(ctx, C(DARMAN, {
    x: 215, y: 1820, s: 600, lean: .06, headTilt: .1,
    arms: { L: [.3, -.15], R: { ik: [.42, -.62], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.85, -.4], mouth: 'o', browUp: 1 },
  }));
  if (lt > 2.2) labelTag(ctx, 540, 700, 'bola + senter', clamp((lt - 2.2) / .4), '#ffd23a', 56);
} });
// 3 close-up: senter menyinari separuh bola, garis terang-gelap jelas
SHOTS.push({ start: S[2], end: S[3], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .012, 980);
  nightSky(ctx, t, cam);
  // senter besar kanan = Matahari
  drawSun(ctx, 900, 620, 95, t, 1);
  labelTag(ctx, 885, 800, 'Matahari', clamp(lt / .5), '#ffd23a', 54);
  drawSenter(ctx, 830, 1010, Math.PI, 1, 520);
  const bobY = Math.sin(t * 1.8) * 12;
  drawDemoBall(ctx, 430, 950 + bobY, 235, 1);
  labelTag(ctx, 300, 620, 'gelap', clamp((lt - .8) / .4), '#8fa8d8', 52);
  labelTag(ctx, 575, 620, 'terang', clamp((lt - 1.5) / .4), '#ffe9a8', 52);
  if (lt > 3.2) fitText(ctx, 'SEPARUH TERANG', 540, 330, 84, '#ffd23a', 860, clamp((lt - 3.2) / .5));
  if (lt > 4.6) fitText(ctx, 'TERUS-TERUSAN', 540, 445, 72, '#fff', 860, clamp((lt - 4.6) / .5));
  drawStick(ctx, C(TAO, {
    x: 215, y: 1840, s: 540, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.55, -.9], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, -.7], mouth: 'grin', browUp: .6, blink: blinkAt(t, [S[2] + 2.8]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 875, y: 1840, s: 540, flip: -1, lean: -.05,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.8, -.6], mouth: 'o', browUp: .9 },
  }));
} });
// 4 bola mengelilingi kepala Tao (Bumi), senter diam, fase tampak berubah
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .008, 990);
  nightSky(ctx, t, cam);
  // senter diam di kanan = Matahari, tidak berpindah
  drawSun(ctx, 925, 900, 80, t, 1);
  labelTag(ctx, 845, 1065, 'Matahari diam', clamp(lt / .5), '#ffd23a', 46);
  drawSenter(ctx, 845, 900, Math.PI, .7, 480);
  // orbit elips mengelilingi kepala Tao
  const cx = 470, cy = 880, rx = 330, ry = 250;
  ctx.save(); ctx.setLineDash([22, 18]); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.65)';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  const ang = -Math.PI / 2 + clamp(lt / 6.4) * TAU * .92;
  const bx = cx + Math.cos(ang) * rx, by = cy + Math.sin(ang) * ry;
  // fase tampak dari Bumi: berubah mengikuti posisi orbit
  const phaseK = .5 + .5 * Math.cos(ang + Math.PI / 2);
  drawDemoBall(ctx, bx, by, 92, 1);
  drawMoonPhase(ctx, bx, by - 215, 62, clamp(phaseK), .8);
  // Tao = Bumi di tengah orbit
  drawStick(ctx, C(TAO, {
    x: cx, y: 1500, s: 620, bob: Math.sin(t * 2.4) * .005, headTilt: Math.sin(ang) * .14,
    arms: { L: [.45, -.3], R: [.45, -.3] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [Math.cos(ang), Math.sin(ang) * .8], mouth: 'grin', browUp: .6, blink: blinkAt(t, [S[3] + 3.1, S[3] + 6.2]) },
  }));
  labelTag(ctx, cx, 540, 'Tao = Bumi', clamp((lt - .6) / .4), '#8fd8ff', 50);
  if (lt > 3.4) labelTag(ctx, 300, 1210, '±29,5 hari', clamp((lt - 3.4) / .4), '#ffd23a', 58);
  drawStick(ctx, C(DARMAN, {
    x: 885, y: 1830, s: 560, flip: -1, lean: -.05,
    arms: { L: { ik: [.5, -.85], bend: -1 }, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.7, -.7], mouth: 'o', browUp: 1 },
  }));
} });
// 5 ikon sabit -> separuh -> purnama berurutan, bola tetap bulat utuh
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .01);
  nightSky(ctx, t, cam);
  const phases = [[250, .12, 'sabit'], [540, .5, 'separuh'], [830, 1, 'purnama']];
  phases.forEach(([x, k, label], i) => {
    const pop = clamp((lt - .5 - i * 1.15) / .55);
    if (pop <= 0) return;
    const r = 128 * backOut(pop);
    drawMoonPhase(ctx, x, 520, Math.max(r, 1), k, pop);
    labelTag(ctx, x, 740, label, pop, '#ffd23a', 54);
    if (i < 2 && lt > 1.4 + i * 1.15) drawArrow(ctx, x + 150, 520, x + 235, 520, '#ffd23a', 15);
  });
  const bobY = Math.sin(t * 2) * 10;
  drawDemoBall(ctx, 540, 1020 + bobY, 120, 1);
  if (lt > 3.9) fitText(ctx, 'BULANNYA TETAP BULAT', 540, 320, 76, '#fff', 900, clamp((lt - 3.9) / .5));
  drawStick(ctx, C(TAO, {
    x: 240, y: 1820, s: 610, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.6, -.95], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.7, -.8], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[4] + 4.8]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 850, y: 1820, s: 610, flip: -1, lean: -.05,
    arms: { L: { ik: [.55, -.9], bend: -1 }, R: [.3, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.5, -.85], mouth: 'o', browUp: 1 },
  }));
  drawCat(ctx, 540, 1850, 100, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.9] });
} });
// 6 PUNCHLINE: Darman memeluk toples stok bulan, lega
SHOTS.push({ start: S[5], end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .012);
  nightSky(ctx, t, cam);
  drawMoonPhase(ctx, 830, 360, 110, 1, .9);
  drawWarung(ctx, 270, 1540, .58, t, 0);
  const hug = clamp(lt / .8);
  drawStick(ctx, C(DARMAN, {
    x: 640, y: 1820, s: 650, lean: -.04, bob: Math.sin(t * 2.2) * .006, headTilt: .1,
    arms: { L: { ik: [.34, -.52], bend: 1 }, R: { ik: [.34, -.52], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.3, .3], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[5] + 3.6]) },
  }));
  drawJar(ctx, 705, 1575, .82 * (.8 + .2 * backOut(hug)), t);
  heart(ctx, 500, 1080 - (lt % 1.6) * 60, .8, clamp(1 - (lt % 1.6) / 1.6) * .9);
  heart(ctx, 790, 1140 - ((lt + .7) % 1.6) * 60, .6, clamp(1 - ((lt + .7) % 1.6) / 1.6) * .9);
  if (lt > 1.6) labelTag(ctx, 640, 760, 'stok bulan aman!', clamp((lt - 1.6) / .4), '#ffd23a', 58);
  drawStick(ctx, C(TAO, {
    x: 215, y: 1830, s: 580, lean: .05,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.2], mouth: 'grin', browUp: .6 },
  }));
} });
// 7 CTA: Tao menunjuk Bulan ke kamera, Darman ikut menatap langit
SHOTS.push({ start: S[6], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .014);
  nightSky(ctx, t, cam);
  const k = .5 + .5 * Math.sin(lt * 1.4);
  drawMoonPhase(ctx, 540, 420, 165, .25 + .65 * k, 1);
  sparkle(ctx, 330, 300, 28, .8); sparkle(ctx, 760, 540, 22, .7);
  drawWarung(ctx, 540, 1580, .6, t, 0);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1820, s: 640, lean: .05, bob: Math.abs(Math.sin(t * 3)) * .007,
    arms: { L: POSE.hips.arms.L, R: { ik: [.58, -1.0], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.4, -.75], mouth: 'grin', browUp: 1, blink: blinkAt(t, [S[6] + 2.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 800, y: 1820, s: 630, flip: -1, lean: -.05, headTilt: -.14,
    arms: { L: { ik: [.55, -.95], bend: -1 }, R: [.3, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.4, -.85], mouth: 'smile', browUp: .8 },
  }));
  drawCat(ctx, 545, 1855, 105, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.95] });
  if (lt > 1.2) labelTag(ctx, 540, 720, 'bentuk apa malam ini?', clamp((lt - 1.2) / .4), '#ffd23a', 56);
} });
function heart(ctx, x, y, s, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(0, 34);
  ctx.bezierCurveTo(-52, -6, -34, -48, 0, -22);
  ctx.bezierCurveTo(34, -48, 52, -6, 0, 34); ctx.closePath();
  fillStroke(ctx, '#ff5a7a', 6); ctx.restore();
}
