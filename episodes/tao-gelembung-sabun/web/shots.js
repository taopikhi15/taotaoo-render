// ---------- Taotaoo: Kenapa Gelembung Sabun Berwarna Pelangi? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: pelangi terbang 2.14 | meletus (jari) 11.27 | Sabun melonggarkan 18.69
// pop (selaput) 41.70 | Topi pelangi 50.10 | ...Yah 51.10
const S = [0.15, 4.157, 9.882, 15.311, 23.578, 31.843, 36.666, 43.298, 49.165];
const TOTAL = 56.516;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
// gelembung-gelembung kecil melayang naik (latar)
function smallBubbles(ctx, t, n = 7, seed = 11, alpha = .8) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const bx = 90 + R() * 900, sp = 26 + R() * 40, r = 14 + R() * 34;
    const by = 1750 - ((t * sp + R() * 1600) % 1650);
    drawBubble(ctx, bx + Math.sin(t * 1.3 + i * 2.1) * 16, by, r, t + i, { alpha: alpha * .75, wobble: .6 });
  }
}

const SHOTS = [];
// 1 — HOOK: Pak Darman meniup busa cuci, gelembung besar pelangi melayang
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .022);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawWell(ctx, 945, 1335, .78, t);
  smallBubbles(ctx, t, 6, 11, .7);
  const blow = clamp(lt / .5) * (1 - clamp((lt - 1.5) / .6));
  drawStick(ctx, C(DARMAN, {
    x: 320, y: 1760, s: 640, bob: Math.sin(t * 3) * .004, lean: .10 + blow * .08, headTilt: -.06 - blow * .1,
    arms: { L: { ik: [.30, -.42], bend: 1 }, R: { ik: [.17, -.64], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt < 1.7
      ? { eyes: 'squint', look: [.8, -.2], mouth: 'o', browUp: .4 }
      : { eyes: 'wide', look: [.75, -.75], mouth: 'o', browUp: 1.1, blink: blinkAt(t, [3.3]) },
  }));
  drawBasin(ctx, 335, 1835, 450, t, {});
  // Tao menonton dari kanan, kaget
  const wow = clamp((lt - 1.6) / .5);
  drawStick(ctx, C(TAO, {
    x: 800, y: 1760, s: 620, flip: -1, bob: Math.abs(Math.sin(t * 4.2)) * .006 * wow, lean: -.05,
    arms: wow > .4 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [-.7, -.7], mouth: 'o', browUp: 1 },
  }));
  // gelembung utama: membesar di depan mulut lalu melayang naik
  const grow = easeOut(clamp(lt / 1.45));
  const floatK = ease(clamp((lt - 1.45) / 2.4));
  const bx = lerp(520, 655, floatK) + Math.sin(t * 2.2) * 12;
  const by = lerp(1085, 705, floatK) + Math.cos(t * 1.9) * 10;
  drawBubble(ctx, bx, by, 24 + grow * 132, t, { shadowY: 1765 });
  if (lt > 1.85) tokText(ctx, 540, 365, 'pelangi terbang?!', clamp((lt - 1.85) / 1.5), '#ffd23a', 76);
} });
// 2 — Tao menangkap gelembung dengan tangan basah, gelembung utuh di telapak
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  smallBubbles(ctx, t, 5, 12, .6);
  drawStick(ctx, C(DARMAN, {
    x: 275, y: 1760, s: 630, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: .08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.42, -.5], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.8, -.55], mouth: 'o', browUp: .9, blink: blinkAt(t, [S[1] + 3.1]) },
  }));
  const catchK = ease(clamp(lt / 1.25));
  drawStick(ctx, C(TAO, {
    x: 745, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04, headTilt: -.1,
    arms: { L: { ik: [-.24, -.80], bend: 1 }, R: [.3, -.12] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.35, -.8], mouth: 'grin', browUp: .8 },
  }));
  drawBasin(ctx, 480, 1855, 400, t, {});
  const bx = lerp(655, 898, catchK) + Math.sin(t * 2) * 7;
  const by = lerp(705, 1102, catchK) + Math.cos(t * 1.8) * 7;
  drawBubble(ctx, bx, by, 148 - catchK * 30, t, { shadowY: 1765 });
  if (catchK > .85) {
    droplets(ctx, 878, 1285, 6, t, 55, 21); // tangan basah berkilau
    sparkle(ctx, 800, 1010, 24, .85); sparkle(ctx, 962, 1180, 19, .7);
  }
  if (lt > 1.65) labelTag(ctx, 540, 335, 'selaput air sabun', clamp((lt - 1.65) / .6), '#ffd23a', 52);
  if (lt > 4.15) tokText(ctx, 470, 560, 'isinya udara!', clamp((lt - 4.15) / 1.3), '#bfe3ff', 68);
} });
// 3 — Pak Darman menusuk dengan jari kering: POP, dia kaget
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const POP = 1.39; // t=11.27 kata "meletus!"
  const cam = camBase(t, 1.04 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  smallBubbles(ctx, t, 5, 13, .6);
  const poke = ease(clamp((lt - .55) / (POP - .55)));
  const jump = lt > POP ? Math.sin(clamp((lt - POP) / .55) * Math.PI) : 0;
  drawStick(ctx, C(DARMAN, {
    x: lerp(315, 262, clamp((lt - POP) / .5)), y: 1760 - jump * 46, s: 640,
    lean: lerp(.14, -.10, clamp((lt - POP) / .5)), headTilt: lt > POP ? .14 : -.05,
    arms: lt > POP
      ? { L: [2.5, .35], R: [2.5, .35] }
      : { L: [.3, -.1], R: { ik: [lerp(.3, .24, poke), lerp(-.5, -.83, poke)], bend: -1 } },
    legs: { L: [.2, -.06], R: [.2, -.06] },
    face: lt > POP
      ? { eyes: 'wide', look: [.6, -.4], mouth: 'o', browUp: 1.2 }
      : { eyes: 'squint', look: [.85, -.5], mouth: 'flat', browAng: .3 },
  }));
  drawStick(ctx, C(TAO, {
    x: 815, y: 1760, s: 620, flip: -1, bob: Math.sin(t * (lt > POP ? 6 : 2.6)) * .006, lean: -.05,
    arms: lt > POP ? { L: POSE.hips.arms.L, R: POSE.hips.arms.R } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt > POP
      ? { eyes: 'happy', mouth: 'grin', browUp: .9 }
      : { eyes: 'wide', look: [-.8, -.4], mouth: 'flat', browUp: .6 },
    blush: lt > POP,
  }));
  drawBasin(ctx, 470, 1855, 390, t, {});
  const bx = 545 + Math.sin(t * 2.4) * 9, by = 1095 + Math.cos(t * 2) * 9;
  if (lt < POP) drawBubble(ctx, bx, by, 150, t, { wobble: 1 + poke * 2.2, shadowY: 1765 });
  else drawPop(ctx, bx, by, 150, (lt - POP) / .6, 5);
  if (lt > POP) tokText(ctx, 545, 880, 'POP!', clamp((lt - POP) / 1.15), '#ffd23a', 112);
  if (lt > POP + .25 && lt < POP + 1.8) sweat(ctx, 215, 1130, 30, .95);
  if (lt > 2.75) labelTag(ctx, 540, 335, 'jari kering!', clamp((lt - 2.75) / .6), '#ff8a5a', 56);
} });
// 4 — cross-section: permukaan air murni tegang seperti kulit karet
SHOTS.push({ start: S[3], end: 18.6, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 205);
  const surfY = 960, x0 = 180, x1 = 900, n = 9;
  // air di bawah permukaan
  ctx.save(); rrect(ctx, 70, 420, 940, 1010, 34); ctx.clip();
  const wg = ctx.createLinearGradient(0, surfY, 0, 1430);
  wg.addColorStop(0, 'rgba(90,180,235,.55)'); wg.addColorStop(1, 'rgba(35,110,190,.75)');
  ctx.fillStyle = wg; ctx.fillRect(70, surfY, 940, 470);
  const R = rng(31);
  for (let i = 0; i < 16; i++) waterMol(ctx, 150 + R() * 780, surfY + 110 + R() * 300, 26, R() * 3);
  ctx.restore();
  // usaha merentangkan: tonjolan selaput naik lalu mental balik (snap di lt 2.25)
  const stretch = lt < 2.25 ? ease(clamp(lt / 1.9)) : Math.max(0, 1 - (lt - 2.25) / .18);
  const bulge = stretch * 150;
  // garis permukaan tegang + pegas antar molekul
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n - 1; i++) {
    const ax = x0 + (x1 - x0) * i / (n - 1), bx2 = x0 + (x1 - x0) * (i + 1) / (n - 1);
    const ay = surfY - bulge * Math.sin(Math.PI * i / (n - 1));
    const by2 = surfY - bulge * Math.sin(Math.PI * (i + 1) / (n - 1));
    ctx.beginPath(); ctx.moveTo(ax, ay);
    const mx = (ax + bx2) / 2, my = (ay + by2) / 2;
    ctx.quadraticCurveTo(mx, my - 16 - stretch * 10, bx2, by2);
    ctx.lineWidth = 9; ctx.strokeStyle = '#17618f'; ctx.stroke();
  }
  ctx.restore();
  for (let i = 0; i < n; i++) {
    const mx = x0 + (x1 - x0) * i / (n - 1);
    const my = surfY - bulge * Math.sin(Math.PI * i / (n - 1)) + Math.sin(t * 6 + i * 1.9) * 3;
    waterMol(ctx, mx, my, 37, Math.sin(t * 2 + i) * .25);
  }
  // panah tarik ke dua sisi (tegangan)
  const pull = Math.sin(t * 5) * 12;
  drawArrow(ctx, 300, surfY - 150, 185 - pull, surfY - 150, '#e0392f', 18);
  drawArrow(ctx, 780, surfY - 150, 895 + pull, surfY - 150, '#e0392f', 18);
  if (lt > 2.25 && lt < 2.75) { // garis snap
    for (let i = 0; i < 6; i++) {
      const ang = -Math.PI * (.15 + i * .14);
      line(ctx, 540 + Math.cos(ang) * 90, surfY - 60 + Math.sin(ang) * 90,
        540 + Math.cos(ang) * 150, surfY - 60 + Math.sin(ang) * 150, 9, '#ffd23a');
    }
  }
  if (lt < 1.75) labelTag(ctx, 540, 300, 'permukaan air tegang', clamp(lt / .5), '#ffd23a', 54);
  else labelTag(ctx, 540, 300, 'susah direntangkan!', clamp((lt - 1.75) / .5), '#ff8a5a', 54);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.7, -.5], mouth: 'smile', browUp: .6 },
  }));
} });
// 5 — molekul sabun menyisip, tegangan melonggar, selaput membungkus udara
SHOTS.push({ start: 18.6, end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 160);
  const surfY = 1080;
  ctx.save(); rrect(ctx, 70, 420, 940, 1010, 34); ctx.clip();
  const wg = ctx.createLinearGradient(0, surfY, 0, 1430);
  wg.addColorStop(0, 'rgba(90,180,235,.5)'); wg.addColorStop(1, 'rgba(35,110,190,.72)');
  ctx.fillStyle = wg; ctx.fillRect(70, surfY, 940, 350);
  ctx.restore();
  // molekul sabun naik menyisip di antara molekul air permukaan
  const ins = easeOut(clamp(lt / 1.5));
  const n = 9, x0 = 180, x1 = 900;
  const loosen = ease(clamp((lt - 1.2) / 1.6)); // jarak antar molekul melebar
  for (let i = 0; i < n; i++) {
    const spread = lerp(.82, 1.0, loosen);
    const mx = 540 + (x0 + (x1 - x0) * i / (n - 1) - 540) * spread;
    const my = surfY + Math.sin(t * 3 + i * 1.7) * (3 + loosen * 7);
    waterMol(ctx, mx, my, 36, Math.sin(t * 1.8 + i) * .3);
    if (i < n - 1) {
      const sx = 540 + (x0 + (x1 - x0) * (i + .5) / (n - 1) - 540) * spread;
      const sy = lerp(surfY + 300, surfY - 6, ins) + Math.sin(t * 3.4 + i * 2.2) * 4;
      soapMol(ctx, sx, sy, 27, Math.sin(t * 2.4 + i) * .22, t);
    }
  }
  // selaput kini lentur: membungkus udara jadi gelembung
  const wrap = ease(clamp((lt - 2.0) / 2.5));
  if (wrap > 0) {
    const br = 40 + wrap * 185, bx = 540, by = surfY - 40 - wrap * 235;
    // leher selaput dari permukaan ke gelembung
    ctx.save(); ctx.globalAlpha = .5 * (1 - wrap * .5);
    ctx.beginPath(); ctx.moveTo(bx - br * .55, by + br * .8);
    ctx.quadraticCurveTo(bx - 60, surfY - 30, bx - 130, surfY);
    ctx.lineTo(bx + 130, surfY);
    ctx.quadraticCurveTo(bx + 60, surfY - 30, bx + br * .55, by + br * .8);
    ctx.closePath(); ctx.fillStyle = 'rgba(190,230,255,.6)'; ctx.fill(); ctx.restore();
    drawBubble(ctx, bx, by, br, t, {});
    if (wrap > .55) text(ctx, 'udara', bx, by + 6, 46, '#17618f', '#fff', 8);
    if (wrap > .8) { sparkle(ctx, bx - br - 40, by - 60, 24, .85); sparkle(ctx, bx + br + 42, by + 30, 20, .7); }
  }
  if (lt < 3.15) labelTag(ctx, 540, 300, 'sabun melonggarkan', clamp(lt / .5), '#7ee08a', 54);
  else labelTag(ctx, 540, 300, 'membungkus udara', clamp((lt - 3.15) / .5), '#ffd23a', 54);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.6], mouth: 'grin', browUp: .8 },
  }));
} });
// 6 — zoom selaput: cahaya memantul di dua sisi, warna ikut tebal selaput
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014, 960);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  smallBubbles(ctx, t, 6, 14, .55);
  const bx = 540, by = 905, br = 425;
  drawBubble(ctx, bx, by, br, t, { wobble: .45, bandAlpha: .34 });
  // matahari kecil + sinar masuk ke selaput
  drawSun(ctx, 150, 320, 52, t, .9);
  const pulse = .75 + Math.sin(t * 4) * .25;
  ctx.save(); ctx.globalAlpha = pulse;
  drawArrow(ctx, 215, 385, 335, 600, '#f2b52a', 17);            // cahaya datang
  drawArrow(ctx, 360, 625, 545, 800, 'rgba(255,255,255,.95)', 11); // pantulan sisi dalam
  ctx.restore();
  // pantulan keluar terurai jadi pita warna
  const cols = ['#e0392f', '#f2762e', '#ffd23a', '#3fa35b', '#2f8fd0', '#7a4bc4'];
  cols.forEach((col, i) => {
    const off = (i - 2.5) * 27;
    drawArrow(ctx, 352 + off * .35, 612 + off, 730 + off * .5, 452 + off * 1.05, col, 13);
  });
  sparkle(ctx, 345, 612, 30, .95);
  if (lt < 4.55) labelTag(ctx, 540, 252, 'pantul di dua sisi', clamp(lt / .5), '#ffd23a', 54);
  else labelTag(ctx, 540, 252, 'warna ikut tebalnya', clamp((lt - 4.55) / .5), '#7ee08a', 54);
  drawStick(ctx, C(TAO, {
    x: 200, y: 1810, s: 530, bob: Math.sin(t * 2.8) * .004, lean: .07,
    arms: { L: [.3, -.1], R: { ik: [.42, -.68], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.6, -.7], mouth: 'grin', browUp: .8 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 895, y: 1810, s: 530, flip: -1, bob: Math.sin(t * 3) * .004, lean: -.06,
    arms: { L: { ik: [-.4, -.6], bend: 1 }, R: [.3, -.1] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.6, -.7], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[4] + 5.2]) },
  }));
} });
// 7 — gelembung melayang, atasnya menipis memudar, lalu pop sendiri
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const POP = 4.02; // t=35.86, sesudah line Pak Darman selesai
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawWell(ctx, 945, 1335, .78, t);
  smallBubbles(ctx, t, 5, 15, .6);
  const shrug = clamp(lt / .8);
  drawStick(ctx, C(DARMAN, {
    x: 285, y: 1760, s: 640, bob: Math.sin(t * 2.8) * .005, lean: Math.sin(t * 1.8) * .04, headTilt: .1,
    arms: { L: [lerp(.3, 1.65, shrug), -.5], R: [lerp(.3, 1.65, shrug), -.5] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > POP
      ? { eyes: 'wide', look: [.5, -.5], mouth: 'o', browUp: 1.2 }
      : { eyes: 'normal', look: [.65, -.75], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[5] + 2.4]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 790, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.55, -.75], mouth: 'smirk', browUp: .5 },
  }));
  drawBasin(ctx, 480, 1855, 390, t, {});
  const bx = 540 + Math.sin(t * 1.7) * 26, by = 745 + Math.cos(t * 1.45) * 20 - lt * 9;
  if (lt < POP) drawBubble(ctx, bx, by, 172, t, { thin: clamp((lt - .7) / 3.1), wobble: 1 + clamp(lt / POP) * 1.6, shadowY: 1765 });
  else drawPop(ctx, bx, by, 172, (lt - POP) / .6, 9);
  if (lt > 1.15 && lt < POP) labelTag(ctx, 540, 320, 'makin tipis di atas', clamp((lt - 1.15) / .6), '#bfe3ff', 50);
  if (lt > POP) tokText(ctx, 540, 430, 'pop sendiri?!', clamp((lt - POP) / 1.5), '#ffd23a', 76);
} });
// 8 — zoom drainase: air turun + menguap, selaput bolong, POP
SHOTS.push({ start: S[6], end: S[7], tr: 'cut', draw(ctx, lt, t) {
  const POP = 5.03; // t=41.70 kata "pop!"
  const cam = camBase(t, 1.02 + lt * .013, 960);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 280, true);
  const bx = 540, by = 925, br = 335;
  if (lt < POP) {
    drawBubble(ctx, bx, by, br, t, { thin: clamp(lt / POP) * .95, wobble: .7 + clamp(lt / POP), bandAlpha: .42 });
    // panah air mengalir turun di dalam selaput (kiri & kanan)
    for (const sd of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const k = (t * .45 + i / 3) % 1;
        const ax = bx + sd * (br * .78 - k * 26), ay = by - br * .55 + k * br * 1.15;
        drawArrow(ctx, ax, ay - 42, ax - sd * 8, ay + 42, '#2f8fd0', 14);
      }
      // tetesan terkumpul di bawah
      sweat(ctx, bx + sd * 70, by + br * .86 + Math.sin(t * 3 + sd) * 5, 20, .95);
    }
    sweat(ctx, bx, by + br * .93, 24, .95);
    // penguapan: uap naik dari atas selaput
    ctx.save(); ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      const wx = bx + i * 95, ph = (t * .7 + Math.abs(i) * .22) % 1;
      ctx.globalAlpha = (1 - ph) * .8;
      ctx.beginPath();
      ctx.moveTo(wx, by - br - 14 - ph * 95);
      ctx.quadraticCurveTo(wx + 22, by - br - 52 - ph * 95, wx, by - br - 92 - ph * 95);
      ctx.lineWidth = 10; ctx.strokeStyle = '#ffffff'; ctx.stroke();
    }
    ctx.restore();
    // titik bolong membesar sesaat sebelum pop
    if (lt > POP - .55) {
      const hk = clamp((lt - (POP - .55)) / .55);
      circle(ctx, bx + 60, by - br + 26, 6 + hk * 30);
      ctx.fillStyle = '#173a52'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke();
    }
  } else {
    drawPop(ctx, bx, by, br, (lt - POP) / .7, 7);
    tokText(ctx, 540, 760, 'POP!', clamp((lt - POP) / 1.3), '#ffd23a', 122);
  }
  if (lt < 3.75) labelTag(ctx, 540, 300, 'air turun + menguap', clamp(lt / .5), '#bfe3ff', 54);
  else if (lt < POP) labelTag(ctx, 540, 300, 'terlalu tipis... bolong!', clamp((lt - 3.75) / .5), '#ff8a5a', 50);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt > POP
      ? { eyes: 'happy', mouth: 'grin', browUp: .9 }
      : { eyes: 'normal', look: [.7, -.55], mouth: 'smile', browUp: .6 },
  }));
} });
// 9 — Tao meniup gelembung baru pakai lingkaran kawat; Pak Darman membasahi tangan
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawWell(ctx, 945, 1335, .78, t);
  smallBubbles(ctx, t, 5, 16, .6);
  const blow = clamp((lt - .6) / .5) * (1 - clamp((lt - 3.1) / .6));
  drawStick(ctx, C(TAO, {
    x: 295, y: 1760, s: 640, bob: Math.sin(t * 2.7) * .004, lean: .10 + blow * .07, headTilt: -.05,
    arms: { L: [.3, -.12], R: { ik: [.34, -.60], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: blow > .3
      ? { eyes: 'squint', look: [.85, -.25], mouth: 'o', browUp: .4 }
      : { eyes: 'happy', look: [.7, -.5], mouth: 'grin', browUp: .8 },
  }));
  drawWand(ctx, 548, 1105, 92, .95);
  // Pak Darman: celup tangan ke baskom lalu siap menangkap
  const dip = clamp(lt / .9) * (1 - clamp((lt - 2.5) / .7));
  const ready = clamp((lt - 3.1) / .8);
  drawStick(ctx, C(DARMAN, {
    x: 795, y: 1760, s: 640, flip: -1, bob: Math.abs(Math.sin(t * 3.6)) * .005 * ready, lean: -.06 - dip * .1,
    arms: ready > .4
      ? { L: [2.3, .25], R: [2.3, .25] }
      : { L: { ik: [-.26, lerp(-.3, -.18, dip)], bend: 1 }, R: { ik: [.26, lerp(-.3, -.18, dip)], bend: -1 } },
    legs: { L: [.2, -.06], R: [.2, -.06] },
    face: { eyes: 'wide', look: [-.7, -.45], mouth: ready > .4 ? 'grin' : 'o', browUp: 1, blink: blinkAt(t, [S[7] + 4.4]) },
  }));
  drawBasin(ctx, 795, 1845, 420, t, {});
  if (dip > .4) droplets(ctx, 795, 1560, 7, t, 120, 27);
  if (ready > .5) droplets(ctx, 700, 1240, 5, t, 60, 29);
  // gelembung baru membesar di lingkaran lalu lepas melayang ke arah Pak Darman
  const grow = easeOut(clamp((lt - .7) / 2.5));
  const fly = ease(clamp((lt - 3.3) / 2.4));
  const bx = lerp(548, 712, fly) + Math.sin(t * 2.1) * 10;
  const by = lerp(1105, 720, fly) + Math.cos(t * 1.8) * 9;
  if (grow > 0) drawBubble(ctx, bx, by, 18 + grow * 140, t, { shadowY: 1765 });
  if (lt > 1.0) labelTag(ctx, 540, 325, 'tangan basah = aman', clamp((lt - 1.0) / .6), '#7ee08a', 52);
} });
// 10 — PUNCHLINE: gelembung jadi topi di kepala Pak Darman, pecah kena kumis + CTA
SHOTS.push({ start: S[8], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const LAND = .78, POP = 1.86; // mendarat t~49.95, pop t~51.03 sebelum "...Yah"
  const cam = camBase(t, 1.02 + lt * .013);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawWell(ctx, 955, 1335, .74, t);
  smallBubbles(ctx, t, 8, 17, .75);
  const proud = clamp((lt - LAND) / .5) * (1 - clamp((lt - POP) / .4));
  const sheep = clamp((lt - POP - .25) / .7);
  drawStick(ctx, C(TAO, {
    x: 255, y: 1760, s: 625, bob: Math.abs(Math.sin(t * (lt > POP ? 6.5 : 3))) * .007, lean: .07,
    arms: lt > POP ? { L: [2.45, .3], R: [2.45, .3] } : { L: { ik: [.44, -.55], bend: -1 }, R: [.3, -.12] },
    legs: { L: [.2, -.06], R: [.2, -.06] },
    face: { eyes: 'happy', look: [.65, -.45], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawCat(ctx, 168, 1778, 158, { pose: 'sit', t, eyes: lt > POP ? 'wide' : 'open', mouth: lt > POP ? 'o' : 'smile', look: [.7, -.5], tilt: Math.sin(t * 1.9) * .05 });
  drawStick(ctx, C(DARMAN, {
    x: 700, y: 1780, s: 660, bob: proud * Math.abs(Math.sin(t * 5)) * .006, lean: proud * Math.sin(t * 3.2) * .05,
    headTilt: proud * .07 + sheep * .12,
    arms: proud > .4 ? { L: [2.55, .3], R: [2.55, .3] }
      : sheep > .4 ? { L: { ik: [-.3, -.42], bend: 1 }, R: { ik: [.3, -.42], bend: -1 } }
      : { L: [2.3, .25], R: [2.3, .25] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: sheep > .4
      ? { eyes: 'happy', look: [-.4, .3], mouth: 'smirk', browUp: .7 }
      : lt > POP
        ? { eyes: 'wide', look: [0, -.8], mouth: 'o', browUp: 1.2 }
        : { eyes: 'happy', look: [0, -.6], mouth: 'grin', browUp: 1 },
    blush: sheep > .4,
  }));
  drawBasin(ctx, 470, 1860, 370, t, {});
  // gelembung turun jadi topi
  const fall = ease(clamp(lt / LAND));
  const bx = lerp(712, 700, fall) + Math.sin(t * 2) * 6 * (1 - fall);
  const by = lerp(720, 1038, fall) + (lt > LAND && lt < POP ? Math.sin(t * 3.4) * 5 : 0);
  if (lt < POP) {
    drawBubble(ctx, bx, by, 162, t, { shadowY: 1775 });
    if (proud > .5) { sparkle(ctx, 520, 880, 26, .9); sparkle(ctx, 885, 940, 22, .8); sparkle(ctx, 700, 800, 20, .75); }
  } else {
    drawPop(ctx, bx, by, 162, (lt - POP) / .6, 13);
    // tetesan nempel di kumis
    if (lt < POP + 2.6) {
      sweat(ctx, 648, 1306, 17, .95); sweat(ctx, 700, 1322, 20, .95); sweat(ctx, 754, 1304, 16, .95);
    }
  }
  if (lt > LAND && lt < POP + .15) tokText(ctx, 540, 395, 'topi pelangi!', clamp((lt - LAND) / 1.05), '#ffd23a', 84);
  if (lt > POP + .3 && lt < POP + 2.2) tokText(ctx, 540, 430, 'yah...', clamp((lt - POP - .3) / 1.4), '#bfe3ff', 82);
  // CTA akhir
  const cta = clamp((lt - 4.55) / .6);
  if (cta > 0) {
    ctx.save(); ctx.globalAlpha = cta;
    const sc = .85 + .15 * backOut(cta);
    ctx.translate(540, 330); ctx.scale(sc, sc); ctx.translate(-540, -330);
    text(ctx, 'Follow Taotaoo', 540, 278, 64, '#fff', INK, 13);
    text(ctx, 'buat trik kampung', 540, 356, 64, '#ffd23a', INK, 13);
    text(ctx, 'berikutnya!', 540, 434, 64, '#fff', INK, 13);
    ctx.restore();
    sparkle(ctx, 205, 300, 24, .85); sparkle(ctx, 880, 360, 22, .8);
  }
} });
