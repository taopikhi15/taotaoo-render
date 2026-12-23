// ---------- Taotaoo: Kenapa Sendok Logam Terasa Dingin? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: dingin banget 1.52 | kulkas 3.43 | sama persis 7.11 | kayak es 12.90
// suhu ruang 18.47 | konduktor 22.98 | cepat lari 25.44 | terasa dingin 29.91
// isolator 37.98 | bergerak lambat 39.62 | dirampok 48.53 | komentar 53.62
const S = [0.15, 4.983, 10.381, 16.684, 22.313, 27.816, 33.559, 37.319, 44.077, 50.307];
const TOTAL = 56.716;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
// garis dingin biru bergetar di sekitar titik
function coldLines(ctx, x, y, t, n = 5, r = 95) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const a = i / n * TAU + Math.sin(t * 7 + i) * .15;
    const rr = r + Math.sin(t * 11 + i * 2.2) * 12;
    line(ctx, x + Math.cos(a) * rr * .72, y + Math.sin(a) * rr * .72,
      x + Math.cos(a) * rr, y + Math.sin(a) * rr, 9, 'rgba(120,200,255,.85)');
  }
  ctx.restore();
}

const SHOTS = [];
// 1 — HOOK: Pak Darman pegang sendok logam, menggigil, mengira dari kulkas
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const shiver = clamp((lt - .8) / .5);
  const jit = Math.sin(t * 42) * 4.5 * shiver;
  drawStick(ctx, C(DARMAN, {
    x: 300 + jit, y: 1760, s: 640, bob: Math.sin(t * 30) * .004 * shiver,
    lean: .08 + Math.sin(t * 26) * .02 * shiver, headTilt: -.08,
    arms: { L: { ik: [-.3, -.45], bend: 1 }, R: { ik: [.34, -.78], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt < 1.4
      ? { eyes: 'wide', look: [.7, -.6], mouth: 'o', browUp: 1 }
      : { eyes: 'squint', look: [.7, -.5], mouth: 'teeth', browAng: .35 },
  }));
  const wow = clamp((lt - 1.5) / .5);
  drawStick(ctx, C(TAO, {
    x: 815, y: 1760, s: 620, flip: -1, bob: Math.abs(Math.sin(t * 4.2)) * .006 * wow, lean: -.05,
    arms: wow > .4 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [-.7, -.6], mouth: 'o', browUp: 1, blink: blinkAt(t, [3.9]) },
  }));
  drawTable(ctx, 540, 1610, 720);
  // sendok logam di tangan Pak Darman + salju kecil
  drawSpoon(ctx, 525 + jit, 1245, 390, .5, 'metal');
  if (shiver > 0) {
    coldLines(ctx, 600, 1115, t, 6, 105);
    drawSnow(ctx, 505, 1035, 26, shiver, t * 1.4);
    drawSnow(ctx, 690, 1180, 20, shiver * .9, -t * 1.1);
    drawSnow(ctx, 455, 1205, 17, shiver * .8, t);
  }
  if (lt > 1.45) bigText(ctx, 540, 315, 'dingin banget?!', clamp((lt - 1.45) / .55), '#bfe9ff', 88);
  // gelembung pikiran: kulkas?
  const think = clamp((lt - 2.45) / .6);
  if (think > 0) {
    thoughtBubble(ctx, 275, 488, 122, think);
    ctx.save(); ctx.globalAlpha = clamp(think * 2.5);
    drawFridge(ctx, 275, 494, .9, t);
    ctx.restore();
  }
} });
// 2 — Tao: sendoknya dari laci yang sama, suhunya sama persis
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 255, y: 1760, s: 630, bob: Math.sin(t * 2.8) * .004, lean: .05, headTilt: .12,
    arms: { L: { ik: [-.34, -.92], bend: 1 }, R: [.3, -.12] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.75, -.35], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[1] + 3.4]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 820, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.06, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.58], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.7, -.3], mouth: 'grin', browUp: .8 },
  }));
  drawTable(ctx, 540, 1630, 780);
  const pop = easeOut(clamp(lt / .7));
  ctx.save(); ctx.translate(540, 1470); ctx.scale(.7 + .3 * pop, .7 + .3 * pop); ctx.translate(-540, -1470);
  drawDrawer(ctx, 540, 1470, 560, t);
  ctx.restore();
  if (lt > 1.25) fitLabel(ctx, 540, 330, 'dari laci yang sama', clamp((lt - 1.25) / .55), '#ffd23a', 54);
  if (lt > 2.1) bigText(ctx, 540, 495, 'suhunya sama!', clamp((lt - 2.1) / .55), '#7ee08a', 82);
} });
// 3 — KONFLIK: sentuh sendok kayu biasa aja, sendok logam kayak es
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const TOUCH = 2.86; // kata "es!"
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const move = ease(clamp((lt - 1.85) / .65));
  const jump = lt > TOUCH ? Math.sin(clamp((lt - TOUCH) / .55) * Math.PI) : 0;
  const shiver = clamp((lt - TOUCH) / .4) * (1 - clamp((lt - TOUCH - 1.6) / .8));
  drawStick(ctx, C(DARMAN, {
    x: lerp(235, 335, move) + Math.sin(t * 40) * 4 * shiver, y: 1760 - jump * 44, s: 610,
    lean: lerp(.1, -.08, clamp((lt - TOUCH) / .5)), headTilt: lt > TOUCH ? .12 : -.04,
    arms: lt > TOUCH + .15
      ? { L: [2.5, .35], R: [2.5, .35] }
      : { L: [.3, -.1], R: { ik: [lerp(.45, .5, move), lerp(-.55, -.6, move)], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt > TOUCH
      ? { eyes: 'wide', look: [.6, -.5], mouth: 'o', browUp: 1.2 }
      : lt > 1.85
        ? { eyes: 'squint', look: [.8, -.45], mouth: 'flat', browAng: .3 }
        : { eyes: 'normal', look: [.7, -.4], mouth: 'smirk', browUp: .5 },
  }));
  drawStick(ctx, C(TAO, {
    x: 885, y: 1760, s: 575, flip: -1, bob: Math.sin(t * (lt > TOUCH ? 6 : 2.6)) * .006, lean: -.05,
    arms: lt > TOUCH ? { L: POSE.hips.arms.L, R: POSE.hips.arms.R } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt > TOUCH
      ? { eyes: 'happy', mouth: 'grin', browUp: .9 }
      : { eyes: 'normal', look: [-.7, -.4], mouth: 'smile', browUp: .5 },
    blush: lt > TOUCH,
  }));
  drawTable(ctx, 540, 1630, 800);
  drawSpoon(ctx, 452, 1405, 405, -.34, 'wood');
  drawSpoon(ctx, 688, 1405, 405, .34, 'metal');
  if (lt < 1.85) sparkle(ctx, 452, 1235, 20, .5 + Math.sin(t * 5) * .3);
  if (lt > TOUCH) {
    coldLines(ctx, 758, 1245, t, 7, 115);
    drawSnow(ctx, 665, 1135, 27, shiver, t * 1.5);
    drawSnow(ctx, 815, 1290, 21, shiver, -t * 1.2);
    if (lt < TOUCH + 2.2) sweat(ctx, 265, 1210, 28, .95);
  }
  if (lt > .35) {
    fitLabel(ctx, 452, 1065, 'kayu', clamp((lt - .35) / .5), '#e8b878', 48);
    fitLabel(ctx, 688, 1065, 'logam', clamp((lt - .35) / .5), '#bfe3ff', 48);
  }
  if (lt > TOUCH) bigText(ctx, 540, 345, 'kayak es?!', clamp((lt - TOUCH) / .55), '#bfe9ff', 92);
  else if (lt > .9 && lt < 1.85) bigText(ctx, 540, 345, 'biasa aja...', clamp((lt - .9) / .5), '#ffffff', 72);
} });
// 4 — diukur: dua-duanya suhu ruang sama, yang beda cara panas bergerak
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 235, y: 1760, s: 610, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: lt > 2 ? -.06 : .1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.42, -.52], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 2
      ? { eyes: 'wide', look: [.65, -.6], mouth: 'o', browUp: 1.1 }
      : { eyes: 'squint', look: [.7, -.5], mouth: 'flat', browAng: .25 },
  }));
  drawStick(ctx, C(TAO, {
    x: 885, y: 1760, s: 575, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.06,
    arms: { L: [.3, -.12], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.65, -.55], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[3] + 4.2]) },
  }));
  drawTable(ctx, 540, 1630, 800);
  drawSpoon(ctx, 452, 1420, 395, -.34, 'wood');
  drawSpoon(ctx, 688, 1420, 395, .34, 'metal');
  // termometer naik ke angka yang sama persis
  const rise = ease(clamp((lt - .7) / 1.25));
  const temp = Math.round(lerp(21, 28, rise));
  const tPop = easeOut(clamp((lt - .55) / .5));
  ctx.save(); ctx.translate(452, 1015); ctx.scale(tPop, tPop); ctx.translate(-452, -1015);
  drawThermo(ctx, 452, 1015, .92, temp);
  ctx.restore();
  ctx.save(); ctx.translate(688, 1015); ctx.scale(tPop, tPop); ctx.translate(-688, -1015);
  drawThermo(ctx, 688, 1015, .92, temp);
  ctx.restore();
  if (rise > .95) { sparkle(ctx, 362, 845, 22, .85); sparkle(ctx, 812, 845, 22, .85); }
  if (lt > 1.85) bigText(ctx, 540, 330, 'suhu ruang sama!', clamp((lt - 1.85) / .55), '#7ee08a', 80);
  if (lt > 3.45) fitLabel(ctx, 540, 478, 'yang beda: gerak panasnya', clamp((lt - 3.45) / .55), '#ffd23a', 50);
} });
// 5 — CROSS-SECTION logam: konduktor, panas kulit lari cepat masuk
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 210);
  skinBlock(ctx, 110, 575, 295, 625, 'kulit tangan');
  metalBlock(ctx, 675, 575, 295, 625, t, 'logam');
  // aliran panas cepat kulit -> logam
  const flow = clamp((lt - 1.1) / .6);
  if (flow > 0) {
    ctx.save(); ctx.globalAlpha = flow;
    heatFlow(ctx, 425, 655, 800, t, .85, 7, 210);
    heatFlow(ctx, 425, 655, 1010, t + .4, .95, 6, 170);
    const pulse = .8 + Math.sin(t * 6) * .2;
    ctx.globalAlpha = flow * pulse;
    drawArrow(ctx, 445, 905, 640, 905, '#e0392f', 21);
    ctx.restore();
  }
  if (lt > .55) fitLabel(ctx, 540, 325, 'logam = konduktor', clamp((lt - .55) / .55), '#ffd23a', 56);
  if (lt > 2.85) bigText(ctx, 540, 478, 'panas lari cepat!', clamp((lt - 2.85) / .55), '#ffb52e', 78);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.7, -.5], mouth: 'smile', browUp: .6 },
  }));
} });
// 6 — kulit kehilangan panas cepat = terasa dingin, bukan sendoknya
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012, 960);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 200, true);
  skinBlock(ctx, 100, 640, 265, 560, 'kulit');
  drawSpoon(ctx, 700, 920, 660, .68, 'metal');
  const flow = clamp(lt / .6);
  ctx.save(); ctx.globalAlpha = flow;
  heatFlow(ctx, 385, 545, 880, t, .9, 7, 200);
  drawArrow(ctx, 400, 1010, 540, 1010, '#f2762e', 18);
  ctx.restore();
  // salju makin banyak di kulit yang kehilangan panas
  const cold = clamp((lt - 1.2) / 1.6);
  if (cold > 0) {
    drawSnow(ctx, 180, 585, 30, cold, t * 1.3);
    drawSnow(ctx, 300, 640, 22, cold * .9, -t);
    drawSnow(ctx, 235, 520, 18, cold * .8, t * .8);
    coldLines(ctx, 232, 760, t, 5, 120);
  }
  // suhu kulit turun
  const skinTemp = Math.round(lerp(34, 30, clamp(lt / 3.2)));
  drawThermo(ctx, 150, 588, .72, skinTemp, '#2f8fd0');
  if (lt > .55 && lt < 3.45) fitLabel(ctx, 625, 325, 'kulit kehilangan panas', clamp((lt - .55) / .55), '#ffb52e', 52);
  if (lt > 2.05 && lt < 3.45) bigText(ctx, 625, 478, 'jadi terasa dingin', clamp((lt - 2.05) / .55), '#bfe9ff', 76);
  if (lt >= 3.45) {
    fitLabel(ctx, 540, 325, 'bukan karena sendoknya', clamp((lt - 3.45) / .55), '#7ee08a', 52);
    bigText(ctx, 540, 478, 'lebih dingin!', clamp((lt - 3.7) / .55), '#ffffff', 80);
  }
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.55], mouth: 'grin', browUp: .8 },
  }));
} });
// 7 — Pak Darman bingung pegang sendok kayu, Miko ikut miring kepala
SHOTS.push({ start: S[6], end: S[7], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const shrug = clamp(lt / .8);
  drawStick(ctx, C(DARMAN, {
    x: 330, y: 1760, s: 640, bob: Math.sin(t * 2.8) * .005, lean: Math.sin(t * 1.8) * .04, headTilt: .14,
    arms: { L: [lerp(.3, 1.6, shrug), -.5], R: { ik: [.36, -.72], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.65, -.55], mouth: 'flat', browUp: 1, blink: blinkAt(t, [S[6] + 2.6]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 825, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.6, -.4], mouth: 'smirk', browUp: .6 },
  }));
  drawTable(ctx, 540, 1630, 760);
  drawSpoon(ctx, 580, 1275, 370, .45, 'wood');
  drawCat(ctx, 615, 1845, 148, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.6], tilt: Math.sin(t * 1.9) * .09 });
  floatQ(ctx, 205, 1075, 104, t);
  floatQ(ctx, 478, 1015, 80, t + 1.3, '#bfe3ff');
  floatQ(ctx, 645, 1018, 66, t + 2.1, '#7ee08a');
  if (lt > .95) fitLabel(ctx, 540, 335, 'sendok kayu: biasa aja', clamp((lt - .95) / .55), '#e8b878', 52);
} });
// 8 — CROSS-SECTION kayu: isolator, panas bergerak lambat, kulit tetap hangat
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 130);
  skinBlock(ctx, 110, 575, 295, 625, 'kulit tangan');
  woodBlock(ctx, 675, 575, 295, 625, t, 'kayu');
  // aliran panas lambat, tersendat di tengah
  const flow = clamp((lt - 1.1) / .6);
  if (flow > 0) {
    ctx.save(); ctx.globalAlpha = flow;
    heatFlow(ctx, 425, 640, 830, t, .1, 5, 190, '#f2a03e');
    heatFlow(ctx, 425, 620, 1030, t + 2, .08, 4, 150, '#f2a03e');
    drawArrow(ctx, 445, 930, 545, 930, 'rgba(160,106,56,.9)', 15);
    // palang "tersendat"
    line(ctx, 575, 880, 575, 980, 13, '#a06a38');
    line(ctx, 605, 895, 605, 965, 11, '#a06a38');
    ctx.restore();
  }
  // kulit tetap hangat: hati/kilau hangat kecil
  if (lt > 3.4) { sparkle(ctx, 200, 700, 24, .85); sparkle(ctx, 320, 790, 19, .7); }
  if (lt > .55) fitLabel(ctx, 540, 325, 'kayu = isolator', clamp((lt - .55) / .55), '#7ee08a', 56);
  if (lt > 2.25 && lt < 4.35) bigText(ctx, 540, 478, 'panas bergerak lambat', clamp((lt - 2.25) / .55), '#e8b878', 72);
  if (lt >= 4.35) fitLabel(ctx, 540, 478, 'kulit tetap hangat', clamp((lt - 4.35) / .55), '#ffd23a', 54);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.5], mouth: 'grin', browUp: .8 },
  }));
} });
// 9 — PUNCHLINE: panas tangan Pak Darman "dirampok" sendok logam
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const ROB = 4.45; // kata "dirampok!"
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const sheep = clamp((lt - ROB - .2) / .7);
  drawStick(ctx, C(DARMAN, {
    x: 400, y: 1770, s: 650, bob: Math.sin(t * 2.8) * .004, lean: .07, headTilt: sheep * .12,
    arms: { L: sheep > .4 ? { ik: [-.3, -.42], bend: 1 } : [.3, -.12], R: { ik: [.36, -.75], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: sheep > .4
      ? { eyes: 'happy', look: [.4, -.4], mouth: 'smirk', browUp: .7 }
      : lt > 2.9
        ? { eyes: 'wide', look: [.7, -.65], mouth: 'o', browUp: 1.2 }
        : { eyes: 'normal', look: [.65, -.55], mouth: 'flat', browUp: .8 },
    blush: sheep > .4,
  }));
  drawStick(ctx, C(TAO, {
    x: 850, y: 1760, s: 605, flip: -1, bob: Math.abs(Math.sin(t * (lt > ROB ? 6.5 : 3))) * .007, lean: -.06,
    arms: lt > ROB ? { L: [2.45, .3], R: [2.45, .3] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.19, -.05], R: [.19, -.05] },
    face: { eyes: 'happy', look: [-.6, -.5], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawTable(ctx, 540, 1640, 760);
  drawSpoon(ctx, 685, 1235, 405, .5, 'metal');
  drawCat(ctx, 215, 1845, 145, { pose: 'sit', t, eyes: lt > ROB ? 'wide' : 'open', mouth: lt > ROB ? 'o' : 'smile', look: [.7, -.6], tilt: Math.sin(t * 1.9) * .05 });
  // api kecil lari dari tangan ke mangkuk sendok
  const hand = [625, 1305], bowl = [782, 1095];
  for (let i = 0; i < 3; i++) {
    const runK = clamp((lt - 2.95 - i * .34) / 1.15);
    if (runK <= 0) continue;
    const e = ease(runK);
    const fx = lerp(hand[0] - i * 34, bowl[0] - i * 30, e);
    const fy = lerp(hand[1] + i * 16, bowl[1] + i * 26, e) - Math.sin(e * Math.PI) * 85;
    drawFlame(ctx, fx, fy, 60 - i * 8, t + i * 1.7, runK < 1 ? 1 : .25);
  }
  if (lt > ROB) {
    sparkle(ctx, 820, 1010, 26, .9); sparkle(ctx, 700, 980, 20, .75);
    bigText(ctx, 540, 345, 'panasnya dirampok!', clamp((lt - ROB) / .55), '#ffb52e', 80);
  } else if (lt > 1.0 && lt < 2.9) {
    fitLabel(ctx, 540, 345, 'bukan sendoknya yang dingin', clamp((lt - 1.0) / .55), '#bfe3ff', 48);
  }
} });
// 10 — CTA komentar: tim sendok logam atau sendok kayu?
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 300, y: 1770, s: 650, bob: Math.abs(Math.sin(t * 4.6)) * .006, lean: .05,
    arms: { L: [2.5, .3], R: { ik: [.36, -.8], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.5, -.5], mouth: 'grin', browUp: .9 },
  }));
  drawStick(ctx, C(TAO, {
    x: 790, y: 1770, s: 640, flip: -1, bob: Math.abs(Math.sin(t * 4.6 + 1.2)) * .006, lean: -.05,
    arms: { L: [2.5, .3], R: { ik: [.36, -.8], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.5, -.5], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[9] + 5.1]) },
    blush: true,
  }));
  drawTable(ctx, 540, 1640, 760);
  drawSpoon(ctx, 548, 1215, 395, .48, 'metal');
  drawSpoon(ctx, 545, 1215, 395, -.48, 'wood');
  drawCat(ctx, 540, 1855, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.7], tilt: Math.sin(t * 2.1) * .06 });
  sparkle(ctx, 240, 760, 24, .8); sparkle(ctx, 850, 720, 22, .75); sparkle(ctx, 540, 640, 20, .7);
  if (lt > .8) bigText(ctx, 540, 335, 'tim logam atau kayu?', clamp((lt - .8) / .55), '#ffd23a', 82);
  if (lt > 2.75) fitLabel(ctx, 540, 492, 'tulis di komentar!', clamp((lt - 2.75) / .55), '#7ee08a', 58);
} });
