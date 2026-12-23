// ---------- Taotaoo: Kenapa Roda Bentuknya Bulat? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: loncat-loncat 1.59 | kotak 3.02 | segitiga 4.32 | naik turun 8.90
// menghantam tanah 10.15 | segitiga 12.31 | halus 15.35 | porosnya 19.38
// berubah-ubah 20.90 | bulat 22.94 | sama jauh 25.08 | menggelinding 28.41
// sama tinggi 29.81 | halus 35.39 | kodok 37.24 | nyambung 41.08
// sudut menghantam 41.87 | pantat 46.94 | korban 48.35 | komentar 54.25
const S = [0.15, 6.848, 11.939, 17.234, 22.649, 27.866, 33.4, 38.571, 44.259, 50.002];
const TOTAL = 57.304;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const GROUND = 1715;
const bounceK = (shape, rot) => shape === 'circle' ? 0 :
  clamp((axleH(shape, 118, rot) - 118 * (shape === 'square' ? .72 : .5)) / (118 * .45));

const SHOTS = [];
// 1 — HOOK: gerobak roda kotak loncat-loncat, Pak Darman usul segitiga
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 300);
  const rot = t * 2.3, bk = bounceK('square', rot);
  drawStick(ctx, C(DARMAN, {
    x: 205, y: 1825 - bk * 26, s: 665, lean: .16, headTilt: -.06,
    arms: { L: { ik: [.42, -.5], bend: -1 }, R: { ik: [.46, -.42], bend: -1 } },
    legs: { L: [.34, -.28], R: [.1, .12] },
    face: lt < 2.4
      ? { eyes: 'wide', look: [.7, -.3], mouth: 'o', browUp: 1.1 }
      : { eyes: 'happy', look: [.6, -.6], mouth: 'grin', browUp: .9 },
  }));
  drawCart(ctx, 590, GROUND, 'square', rot, .92, { load: 'fruit' });
  impactBurst(ctx, 590 - 198, GROUND, (t * 1.46) % 1);
  impactBurst(ctx, 590 + 198, GROUND, (t * 1.46 + .5) % 1);
  drawStick(ctx, C(TAO, {
    x: 915, y: 1825, s: 625, flip: -1, bob: Math.abs(Math.sin(t * 5)) * .005, lean: -.05,
    arms: lt > 1.4 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [-.7, -.35], mouth: 'o', browUp: 1, blink: blinkAt(t, [5.6]) },
  }));
  drawCat(ctx, 880, 1860, 132, { pose: 'sit', t, flip: -1, eyes: 'wide', mouth: 'o', look: [-.7, -.5], tilt: Math.sin(t * 6) * .07 });
  if (lt > 1.45 && lt < 4.1) bigText(ctx, 540, 320, 'loncat-loncat?!', clamp((lt - 1.45) / .55), '#ffd23a', 90);
  if (lt >= 4.1) {
    bigText(ctx, 540, 320, 'ganti segitiga?', clamp((lt - 4.1) / .55), '#7ee08a', 84);
    const think = clamp((lt - 4.25) / .6);
    thoughtBubble(ctx, 255, 560, 118, think);
    ctx.save(); ctx.globalAlpha = clamp(think * 2.5);
    drawWheel(ctx, 255, 560, 76, 'triangle', t * 1.6, '#a06a38');
    ctx.restore();
  }
} });
// 2 — Tao: roda kotak naik turun tiap sudut menghantam tanah
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 300);
  const rot = t * 2.3;
  drawStick(ctx, C(DARMAN, {
    x: 200, y: 1825, s: 640, lean: .05, headTilt: .12,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.7, -.35], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[1] + 3.6]) },
  }));
  drawCart(ctx, 585, GROUND, 'square', rot, .98, { load: 'sack' });
  impactBurst(ctx, 585 - 211, GROUND, (t * 1.46) % 1, '#ffb52e');
  impactBurst(ctx, 585 + 211, GROUND, (t * 1.46 + .5) % 1, '#ffb52e');
  drawStick(ctx, C(TAO, {
    x: 905, y: 1825, s: 640, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.58], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.7, -.35], mouth: 'grin', browUp: .8 },
  }));
  if (lt > 1.9) {
    const ay = 1010 + Math.sin(t * 4.6) * 42;
    drawArrow(ctx, 140, ay + 110, 140, ay - 75, '#e0392f', 22);
    drawArrow(ctx, 940, ay - 75, 940, ay + 110, '#2f8fd0', 22);
  }
  if (lt > .8 && lt < 3.3) fitLabel(ctx, 540, 330, 'roda kotak', clamp((lt - .8) / .55), '#ffb52e', 56);
  if (lt >= 2.0 && lt < 3.3) bigText(ctx, 540, 480, 'naik turun!', clamp((lt - 2.0) / .55), '#ffd23a', 88);
  if (lt >= 3.3) {
    fitLabel(ctx, 540, 330, 'tiap sudutnya', clamp((lt - 3.3) / .55), '#ffb52e', 54);
    bigText(ctx, 540, 480, 'menghantam tanah!', clamp((lt - 3.55) / .55), '#ff8a5c', 78);
  }
} });
// 3 — Pak Darman coba roda segitiga: tetap loncat
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 320);
  const rot = t * 2.5, bk = bounceK('triangle', rot);
  drawStick(ctx, C(DARMAN, {
    x: 205, y: 1825 - bk * 34, s: 665, lean: .16, headTilt: lt > 3.2 ? .14 : -.05,
    arms: { L: { ik: [.42, -.5], bend: -1 }, R: { ik: [.46, -.42], bend: -1 } },
    legs: { L: [.34, -.28], R: [.1, .12] },
    face: lt > 3.2
      ? { eyes: 'squint', look: [.6, -.3], mouth: 'teeth', browAng: .4 }
      : { eyes: 'happy', look: [.6, -.55], mouth: 'grin', browUp: 1 },
  }));
  drawCart(ctx, 590, GROUND, 'triangle', rot, .92, { load: 'fruit' });
  impactBurst(ctx, 590 - 198, GROUND, (t * 1.19) % 1);
  impactBurst(ctx, 590 + 198, GROUND, (t * 1.19 + .5) % 1);
  drawStick(ctx, C(TAO, {
    x: 915, y: 1825, s: 625, flip: -1, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.7, -.35], mouth: 'smirk', browUp: .6, blink: blinkAt(t, [S[2] + 2.2]) },
  }));
  drawCat(ctx, 875, 1860, 130, { pose: 'sit', t, flip: -1, eyes: 'wide', mouth: 'o', look: [-.7, -.5], tilt: Math.sin(t * 7) * .08 });
  if (lt > .35 && lt < 3.1) bigText(ctx, 540, 320, 'roda segitiga?', clamp((lt - .35) / .55), '#7ee08a', 86);
  if (lt >= 3.1) {
    bigText(ctx, 540, 320, 'tetap loncat!', clamp((lt - 3.1) / .55), '#ff8a5c', 90);
    fitLabel(ctx, 540, 472, 'sudutnya tetap menghantam', clamp((lt - 3.45) / .55), '#ffd23a', 50);
  }
} });
// 4 — SAINS 1: poros roda kotak & segitiga jaraknya ke tanah berubah-ubah
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .01);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 210);
  const gy = 1210, r = 168;
  line(ctx, 120, gy, 960, gy, 9, 'rgba(90,55,25,.6)');
  for (let x = 150; x < 960; x += 90) line(ctx, x, gy + 4, x - 26, gy + 34, 6, 'rgba(90,55,25,.4)');
  const rotS = t * 2.2, rotT = t * 2.2 + .8;
  const xs = 330, xt = 750;
  const ys = gy - axleH('square', r, rotS), yt = gy - axleH('triangle', r, rotT);
  axleTrace(ctx, 140, 520, gy - r * .86, 44, t, '#e0392f');
  axleTrace(ctx, 560, 940, gy - r * .78, 58, t + 1.4, '#f2762e');
  drawWheel(ctx, xs, ys, r, 'square', rotS, '#a06a38');
  drawWheel(ctx, xt, yt, r, 'triangle', rotT, '#a06a38');
  ctx.save(); ctx.setLineDash([12, 10]);
  line(ctx, xs, ys, xs, gy, 7, '#e0392f');
  line(ctx, xt, yt, xt, gy, 7, '#f2762e');
  ctx.restore();
  fitLabel(ctx, xs, 1290, 'kotak', clamp(lt / .6), '#ffb52e', 50);
  fitLabel(ctx, xt, 1290, 'segitiga', clamp(lt / .6), '#7ee08a', 50);
  if (lt > 1.6) fitLabel(ctx, 540, 330, 'lihat porosnya', clamp((lt - 1.6) / .55), '#ffd23a', 54);
  if (lt > 2.65) bigText(ctx, 540, 488, 'jaraknya berubah-ubah!', clamp((lt - 2.65) / .55), '#ff8a5c', 68, 850);
  else if (lt > .4) bigText(ctx, 540, 488, 'tetap naik turun', clamp((lt - .4) / .55), '#ffffff', 78);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1815, s: 545, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.7, -.55], mouth: 'smile', browUp: .6 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 895, y: 1815, s: 545, flip: -1, lean: -.05, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.6, -.6], mouth: 'o', browUp: 1 },
  }));
} });
// 5 — SAINS 2: roda bulat, semua titik tepi sama jauh dari poros
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .01);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 150);
  const cx = 540, cy = 955, r = 300;
  const rot = t * .9;
  drawWheel(ctx, cx, cy, r, 'circle', rot, '#c98a4b');
  const nShow = clamp((lt - .9) / .45, 0, 8);
  for (let i = 0; i < Math.floor(nShow); i++) {
    const a = rot + i / 8 * TAU;
    const ex = cx + Math.cos(a) * r, ey = cy + Math.sin(a) * r;
    line(ctx, cx, cy, ex, ey, 11, '#2f8fd0');
    circle(ctx, ex, ey, 17); fillStroke(ctx, '#ffd23a', 6);
  }
  circle(ctx, cx, cy, 30); fillStroke(ctx, '#e0392f', 7);
  fitLabel(ctx, cx + 215, cy - 8, 'poros', clamp((lt - 2.9) / .55), '#ff8a5c', 48);
  if (lt > .35 && lt < 2.4) fitLabel(ctx, 540, 330, 'roda bulat beda', clamp((lt - .35) / .55), '#7ee08a', 56);
  if (lt >= 1.15 && lt < 2.4) bigText(ctx, 540, 488, 'semua titik tepinya', clamp((lt - 1.15) / .55), '#ffffff', 74);
  if (lt >= 2.4) {
    fitLabel(ctx, 540, 330, 'dari poros di tengah', clamp((lt - 2.4) / .55), '#ffd23a', 52);
    bigText(ctx, 540, 488, 'sama jauh!', clamp((lt - 2.6) / .55), '#7ee08a', 92);
  }
  sparkle(ctx, 255, 700, 24, .8); sparkle(ctx, 835, 720, 22, .75);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1815, s: 545, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.55], mouth: 'grin', browUp: .8 },
  }));
} });
// 6 — SAINS 3: menggelinding, poros selalu sama tinggi, jejak lurus
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 340);
  const rot = t * 2.6;
  drawCart(ctx, 560, GROUND, 'circle', rot, 1.0, { load: 'fruit' });
  const axleY = GROUND - 145;
  axleTrace(ctx, 150, 930, axleY, 0, t, '#2f8fd0');
  for (const wx of [560 - 215, 560 + 215]) {
    ctx.save(); ctx.setLineDash([12, 10]);
    line(ctx, wx, axleY, wx, GROUND, 7, '#2f8fd0');
    ctx.restore();
    circle(ctx, wx, axleY, 15); fillStroke(ctx, '#e0392f', 5);
  }
  drawStick(ctx, C(TAO, {
    x: 905, y: 1825, s: 635, flip: -1, bob: Math.abs(Math.sin(t * 4.4)) * .005, lean: -.05,
    arms: { L: [2.45, .3], R: { ik: [.44, -.6], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.7, -.4], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[5] + 4.1]) },
  }));
  drawCat(ctx, 215, 1860, 135, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.7, -.45], tilt: Math.sin(t * 2) * .06 });
  if (lt > .55 && lt < 3.15) fitLabel(ctx, 540, 330, 'waktu menggelinding', clamp((lt - .55) / .55), '#bfe3ff', 54);
  if (lt >= 1.95 && lt < 3.15) bigText(ctx, 540, 480, 'poros sama tinggi!', clamp((lt - 1.95) / .55), '#7ee08a', 82);
  if (lt >= 3.15) {
    fitLabel(ctx, 540, 330, 'dari tanah', clamp((lt - 3.15) / .55), '#bfe3ff', 54);
    bigText(ctx, 540, 480, 'nggak naik, nggak turun', clamp((lt - 3.3) / .55), '#ffd23a', 72);
  }
} });
// 7 — Pak Darman paham: halus, nggak loncat kayak kodok
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 340);
  const rot = t * 2.6;
  drawStick(ctx, C(DARMAN, {
    x: 205, y: 1825, s: 665, lean: .14, headTilt: -.05,
    arms: { L: { ik: [.42, -.5], bend: -1 }, R: { ik: [.46, -.42], bend: -1 } },
    legs: { L: [.34, -.28], R: [.1, .12] },
    face: { eyes: 'happy', look: [.6, -.45], mouth: 'grin', browUp: 1 },
  }));
  drawCart(ctx, 590, GROUND, 'circle', rot, .92, { load: 'fruit' });
  drawStick(ctx, C(TAO, {
    x: 915, y: 1825, s: 620, flip: -1, bob: Math.abs(Math.sin(t * 4.6)) * .006, lean: -.05,
    arms: { L: [2.45, .3], R: [2.45, .3] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.6, -.45], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  if (lt > 2.55) drawFrog(ctx, 705, GROUND + 78, 1.12, (t * .85) % 1);
  drawCat(ctx, 168, 1875, 122, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.7, -.4], tilt: Math.sin(t * 2.1) * .06 });
  if (lt > .55 && lt < 2.7) bigText(ctx, 540, 320, 'jalan halus!', clamp((lt - .55) / .55), '#7ee08a', 90);
  if (lt >= 2.7) {
    fitLabel(ctx, 540, 330, 'nggak loncat-loncat', clamp((lt - 2.7) / .55), '#ffd23a', 54);
    bigText(ctx, 540, 480, 'kayak kodok!', clamp((lt - 3.8) / .55), '#4fbf5a', 88);
  }
} });
// 8 — putaran bulat terus nyambung, tanpa sudut menghantam
SHOTS.push({ start: S[7], end: S[8], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .01);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 150);
  const gy = 1245, r = 255, cx = 540, cy = gy - r;
  line(ctx, 130, gy, 950, gy, 9, 'rgba(90,55,25,.6)');
  for (let x = 160; x < 950; x += 90) line(ctx, x, gy + 4, x - 26, gy + 34, 6, 'rgba(90,55,25,.4)');
  axleTrace(ctx, 160, 920, cy, 0, t, '#2f8fd0');
  drawWheel(ctx, cx, cy, r, 'circle', t * 2.4, '#c98a4b');
  ctx.save(); ctx.lineCap = 'round';
  const a0 = t * 2.4 % TAU;
  ctx.beginPath(); ctx.arc(cx, cy, r + 58, a0, a0 + 4.4);
  ctx.lineWidth = 15; ctx.strokeStyle = '#3fa35b'; ctx.stroke();
  const ea = a0 + 4.4, ex = cx + Math.cos(ea) * (r + 58), ey = cy + Math.sin(ea) * (r + 58);
  const ta = ea + Math.PI / 2;
  path(ctx, [[ex + Math.cos(ta) * 44, ey + Math.sin(ta) * 44],
    [ex + Math.cos(ea) * 30, ey + Math.sin(ea) * 30],
    [ex - Math.cos(ea) * 30, ey - Math.sin(ea) * 30]]);
  fillStroke(ctx, '#3fa35b', 6);
  ctx.restore();
  if (lt > 3.15) {
    drawWheel(ctx, 235, 640, 62, 'square', .4, '#a06a38');
    line(ctx, 185, 590, 285, 690, 13, '#e0392f');
    line(ctx, 285, 590, 185, 690, 13, '#e0392f');
  }
  if (lt > .6 && lt < 3.15) fitLabel(ctx, 540, 330, 'bentuk bulat', clamp((lt - .6) / .55), '#7ee08a', 56);
  if (lt >= 1.7 && lt < 3.15) bigText(ctx, 540, 488, 'putarannya terus nyambung', clamp((lt - 1.7) / .55), '#ffd23a', 62, 850);
  if (lt >= 3.15) {
    fitLabel(ctx, 540, 330, 'tanpa sudut', clamp((lt - 3.15) / .55), '#ffb52e', 56);
    bigText(ctx, 540, 488, 'yang menghantam!', clamp((lt - 3.55) / .55), '#7ee08a', 80);
  }
  drawStick(ctx, C(TAO, {
    x: 185, y: 1815, s: 545, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.55], mouth: 'grin', browUp: .8 },
  }));
} });
// 9 — PUNCHLINE: sepeda roda kotak, pantat Pak Darman korbannya
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 360);
  const square = lt > 1.75;
  const shape = square ? 'square' : 'circle';
  const rot = t * 2.7;
  const bike = drawBike(ctx, 520, GROUND, shape, rot, .95);
  const bk = square ? bounceK('square', rot) : 0;
  drawStick(ctx, C(DARMAN, {
    x: 445, y: bike.seat[1] + 248 - bk * 44, s: 600, lean: .1 + bk * .05, headTilt: square ? .1 : -.04,
    arms: { L: { ik: [.52, -.52], bend: -1 }, R: { ik: [.56, -.46], bend: -1 } },
    legs: { L: [.42, -.5], R: [.05, .28] },
    face: square
      ? { eyes: 'squint', look: [.6, -.3], mouth: 'teeth', browAng: .45 }
      : { eyes: 'happy', look: [.6, -.45], mouth: 'grin', browUp: .9 },
    blush: lt > 2.7,
  }));
  if (square) {
    impactBurst(ctx, 520 - 233, GROUND, (t * 1.72) % 1, '#ffb52e');
    impactBurst(ctx, 520 + 233, GROUND, (t * 1.72 + .5) % 1, '#ffb52e');
    sweat(ctx, 330, 1010, 30, .95);
  }
  drawStick(ctx, C(TAO, {
    x: 920, y: 1825, s: 610, flip: -1, bob: Math.abs(Math.sin(t * (lt > 3.9 ? 6.5 : 3))) * .007, lean: -.06,
    arms: lt > 3.9 ? { L: [2.45, .3], R: [2.45, .3] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.65, -.5], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawCat(ctx, 205, 1860, 130, { pose: 'sit', t, eyes: square ? 'wide' : 'open', mouth: square ? 'o' : 'smile', look: [.7, -.55], tilt: Math.sin(t * 5) * .06 });
  if (lt > .4 && lt < 1.75) bigText(ctx, 540, 320, 'roda sepeda bulat', clamp((lt - .4) / .55), '#7ee08a', 80);
  if (lt >= 1.75 && lt < 3.9) bigText(ctx, 540, 320, 'kalau kotak...', clamp((lt - 1.75) / .55), '#ffb52e', 86);
  if (lt >= 3.9) {
    bigText(ctx, 540, 320, 'pantat saya korbannya!', clamp((lt - 3.9) / .55), '#ffd23a', 76);
    sparkle(ctx, 250, 700, 24, .85); sparkle(ctx, 845, 660, 22, .8);
  }
} });
// 10 — CTA: roda bentuk apa paling lucu di sepeda?
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawRoad(ctx, GROUND, t, 300);
  drawBike(ctx, 540, GROUND, 'circle', t * 2.2, .9);
  drawStick(ctx, C(DARMAN, {
    x: 215, y: 1825, s: 645, bob: Math.abs(Math.sin(t * 4.6)) * .006, lean: .05,
    arms: { L: [2.5, .3], R: { ik: [.38, -.72], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: { eyes: 'happy', look: [.5, -.5], mouth: 'grin', browUp: .9 },
  }));
  drawStick(ctx, C(TAO, {
    x: 870, y: 1825, s: 635, flip: -1, bob: Math.abs(Math.sin(t * 4.6 + 1.2)) * .006, lean: -.05,
    arms: { L: [2.5, .3], R: { ik: [.38, -.72], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.5, -.5], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[9] + 6.2]) },
    blush: true,
  }));
  drawCat(ctx, 540, 1875, 140, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.7], tilt: Math.sin(t * 2.1) * .06 });
  const pop = easeOut(clamp((lt - .7) / .7));
  if (pop > 0) {
    ctx.save(); ctx.globalAlpha = pop;
    for (const [ix, iy] of [[300, 700], [540, 640], [780, 700]]) {
      circle(ctx, ix, iy, 104 * pop); fillStroke(ctx, 'rgba(255,255,255,.88)', 6);
    }
    drawWheel(ctx, 300, 700, 78 * pop, 'square', t * 1.8, '#a06a38');
    drawWheel(ctx, 540, 640, 84 * pop, 'triangle', t * 1.8, '#a06a38');
    drawWheel(ctx, 780, 700, 78 * pop, 'circle', t * 1.8, '#c98a4b');
    ctx.restore();
    floatQ(ctx, 540, 845, 72, t);
  }
  sparkle(ctx, 215, 560, 22, .8); sparkle(ctx, 870, 540, 22, .75);
  if (lt > .75) bigText(ctx, 540, 330, 'roda apa paling lucu?', clamp((lt - .75) / .55), '#ffd23a', 80);
  if (lt > 3.7) fitLabel(ctx, 540, 492, 'tulis di komentar!', clamp((lt - 3.7) / .55), '#7ee08a', 58);
} });
