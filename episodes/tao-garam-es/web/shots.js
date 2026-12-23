// ---------- Taotaoo: Kenapa Garam Bikin Es Lebih Dingin? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: perih banget 1.34 | cepat dingin 3.51 | taburi garam 6.03
// jauh lebih dingin 7.72 | panas di lidah 11.76 | titik beku 16.68
// meleleh di bawah nol 18.20 | menyerap panas 22.19 | endotermik 24.91
// panas kaleng terserap 26.55 | di bawah nol Celcius 30.67 | perih 34.02
// lama-lama 35.90 | jangan 37.81 | sebentar saja lepas 39.03
// bukan pemanas 44.80 | menyedot panas 47.67 | komentar 52.33
const S = [0.15, 5.422, 10.315, 15.707, 21.092, 26.548, 33.093, 37.814, 43.653, 49.768];
const TOTAL = 55.438;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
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
// 1 — HOOK: tangan Pak Darman perih di baskom es garam, kaleng cepat dingin
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const shiver = clamp((lt - .7) / .5);
  const jit = Math.sin(t * 42) * 4.5 * shiver;
  drawStick(ctx, C(DARMAN, {
    x: 268 + jit, y: 1760, s: 630, bob: Math.sin(t * 30) * .004 * shiver,
    lean: .1 + Math.sin(t * 26) * .02 * shiver, headTilt: -.08,
    arms: { L: { ik: [-.3, -.45], bend: 1 }, R: { ik: [.42, -.52], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt < 1.3
      ? { eyes: 'wide', look: [.7, -.45], mouth: 'o', browUp: 1 }
      : { eyes: 'squint', look: [.7, -.4], mouth: 'teeth', browAng: .4 },
  }));
  const wow = clamp((lt - 2.2) / .5);
  drawStick(ctx, C(TAO, {
    x: 835, y: 1760, s: 610, flip: -1, bob: Math.abs(Math.sin(t * 4.2)) * .006 * wow, lean: -.05,
    arms: wow > .4 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [-.7, -.45], mouth: 'o', browUp: 1, blink: blinkAt(t, [4.4]) },
  }));
  drawTable(ctx, 540, 1672, 780);
  drawIceBasin(ctx, 545, 1675, 530, t, { salt: true, snow: true });
  if (shiver > 0) {
    coldLines(ctx, 470, 1330, t, 6, 92);
    drawSnow(ctx, 395, 1215, 25, shiver, t * 1.4);
    drawSnow(ctx, 700, 1195, 21, shiver * .9, -t * 1.1);
  }
  if (lt > 1.2) bigText(ctx, 540, 320, 'perih banget?!', clamp((lt - 1.2) / .55), '#bfe9ff', 90);
  if (lt > 3.35) fitLabel(ctx, 540, 478, 'kalengnya cepat dingin!', clamp((lt - 3.35) / .55), '#ffd23a', 52);
} });
// 2 — Tao: karena ditaburi garam, campurannya jauh lebih dingin dari es biasa
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 245, y: 1760, s: 620, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: .1,
    arms: { L: { ik: [-.34, -.92], bend: 1 }, R: [.3, -.12] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.75, -.4], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[1] + 3.6]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1760, s: 625, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.08, headTilt: -.05,
    arms: { L: POSE.hips.arms.L, R: { ik: [.44, -.86], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.7, -.35], mouth: 'grin', browUp: .8 },
  }));
  drawTable(ctx, 540, 1672, 780);
  drawIceBasin(ctx, 530, 1675, 515, t, { salt: lt > .7, snow: true });
  const pour = clamp((lt - .45) / .5);
  if (pour > 0) {
    ctx.save(); ctx.globalAlpha = clamp(pour * 2);
    drawSaltBag(ctx, 668, 1045, .92, -.85 + Math.sin(t * 7) * .05, t);
    saltFall(ctx, 600, 1135, t, 150, 215, 36);
    ctx.restore();
  }
  if (lt > .8) fitLabel(ctx, 540, 330, 'ditaburi garam', clamp((lt - .8) / .55), '#ffd23a', 56);
  if (lt > 2.55) bigText(ctx, 540, 492, 'jauh lebih dingin!', clamp((lt - 2.55) / .55), '#bfe9ff', 80);
} });
// 3 — KONFLIK: Pak Darman kira garam itu panas, kok es tambah dingin?
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 320, y: 1760, s: 635, bob: Math.sin(t * 2.8) * .005, lean: Math.sin(t * 1.8) * .035, headTilt: .13,
    arms: { L: { ik: [-.38, -.6], bend: 1 }, R: { ik: [.38, -.72], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: lt > 2.6
      ? { eyes: 'wide', look: [.6, -.55], mouth: 'o', browUp: 1.2 }
      : { eyes: 'squint', look: [.65, -.4], mouth: 'flat', browAng: .3 },
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1760, s: 605, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.05,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.65, -.4], mouth: 'smirk', browUp: .6, blink: blinkAt(t, [S[2] + 4.3]) },
  }));
  drawTable(ctx, 540, 1672, 760);
  drawIceBasin(ctx, 575, 1675, 455, t, { salt: true, canX: 40 });
  drawSaltBag(ctx, 372, 1468, .62, .1, t);
  const think = clamp((lt - .9) / .6);
  if (think > 0 && lt < 2.75) {
    thoughtBubble(ctx, 292, 545, 128, think);
    ctx.save(); ctx.globalAlpha = clamp(think * 2.5);
    drawFlame(ctx, 292, 555, 84, t, .35);
    ctx.restore();
  }
  floatQ(ctx, 655, 1020, 82, t);
  floatQ(ctx, 770, 1090, 62, t + 1.4, '#bfe3ff');
  drawCat(ctx, 700, 1850, 142, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.6], tilt: Math.sin(t * 1.9) * .09 });
  if (lt > 1.35 && lt < 2.75) fitLabel(ctx, 540, 330, 'garam terasa panas?', clamp((lt - 1.35) / .55), '#ffb52e', 54);
  if (lt >= 2.75) bigText(ctx, 540, 345, 'kok tambah dingin?!', clamp((lt - 2.75) / .55), '#bfe9ff', 82);
} });
// 4 — SAINS 1: garam menurunkan titik beku, es meleleh di bawah 0°C
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 205);
  drawIceCube(ctx, 300, 1010, 270, -.12, clamp(lt / 6) * .25);
  drawIceCube(ctx, 780, 1010, 270, .14, clamp((lt - 1.8) / 3) * .8);
  if (lt > .8) saltFall(ctx, 780, 700, t, 190, 190, 30);
  const drop = ease(clamp((lt - 1.9) / 1.7));
  const tempR = Math.round(lerp(0, -8, drop));
  drawThermo(ctx, 300, 760, .95, 0, '#2f8fd0');
  drawThermo(ctx, 780, 760, .95, tempR, '#2f8fd0');
  if (drop > 0) {
    ctx.save(); ctx.globalAlpha = clamp(drop * 2);
    drawArrow(ctx, 540, 720, 540, 900, '#2f8fd0', 22);
    ctx.restore();
  }
  fitLabel(ctx, 300, 1225, 'es biasa', clamp(lt / .55), '#bfe3ff', 50);
  fitLabel(ctx, 780, 1225, 'es + garam', clamp(lt / .55), '#ffd23a', 50);
  if (lt > .9 && lt < 3.1) fitLabel(ctx, 540, 330, 'titik beku turun', clamp((lt - .9) / .55), '#ffd23a', 56);
  if (lt >= 3.1) bigText(ctx, 540, 345, 'meleleh di bawah 0°C!', clamp((lt - 3.1) / .55), '#bfe9ff', 76);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.7, -.5], mouth: 'smile', browUp: .6 },
  }));
} });
// 5 — SAINS 2: es meleleh menyerap panas sekitar (endotermik)
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 195, true);
  const melt = clamp((lt - .8) / 3.4);
  ellipse(ctx, 540, 1215, 190 + melt * 150, 42 + melt * 22);
  ctx.fillStyle = 'rgba(140,210,250,.85)'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke();
  drawIceCube(ctx, 540, 940, 360, Math.sin(t * 1.4) * .03, melt * .85);
  if (melt > .15) droplets(ctx, 540, 1130, 7, t, 150, 11);
  const suck = clamp((lt - 1.0) / .6);
  if (suck > 0) {
    ctx.save(); ctx.globalAlpha = suck;
    for (const [ax, ay] of [[215, 760], [865, 760], [250, 1130], [830, 1130], [540, 585]]) {
      absorbArrow(ctx, 540, 940, Math.atan2(ay - 940, ax - 540), Math.hypot(ax - 540, ay - 940) * .82, t + ax * .01);
    }
    drawFlame(ctx, 215, 735, 52, t, .5);
    drawFlame(ctx, 865, 735, 52, t + 2, .5);
    ctx.restore();
  }
  if (lt > .9 && lt < 3.55) fitLabel(ctx, 540, 330, 'es menyerap panas', clamp((lt - .9) / .55), '#ffb52e', 56);
  if (lt >= 3.55) {
    fitLabel(ctx, 540, 330, 'proses', clamp((lt - 3.55) / .5), '#ffd23a', 50);
    bigText(ctx, 540, 478, 'endotermik!', clamp((lt - 3.75) / .55), '#ffd23a', 92);
  }
  drawStick(ctx, C(TAO, {
    x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.55], mouth: 'grin', browUp: .8 },
  }));
} });
// 6 — panas kaleng terserap, minuman cepat dingin, air garam di bawah 0°C
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .013);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 240, y: 1760, s: 615, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: -.05,
    arms: { L: POSE.hips.arms.L, R: { ik: [.42, -.55], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 2.4
      ? { eyes: 'wide', look: [.65, -.55], mouth: 'o', browUp: 1.1 }
      : { eyes: 'normal', look: [.7, -.45], mouth: 'smile', browUp: .6 },
  }));
  drawStick(ctx, C(TAO, {
    x: 850, y: 1760, s: 610, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.44, -.6], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.65, -.5], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[5] + 5.4]) },
  }));
  drawTable(ctx, 540, 1672, 780);
  drawIceBasin(ctx, 545, 1675, 530, t, { salt: true, snow: true, melt: .35 });
  const flow = clamp(lt / .6);
  ctx.save(); ctx.globalAlpha = flow;
  heatFlow(ctx, 545, 400, 1150, t, .8, 5, 120);
  heatFlow(ctx, 545, 690, 1150, t + .5, .8, 5, 120);
  ctx.restore();
  const tPop = easeOut(clamp((lt - 3.6) / .5));
  if (tPop > 0) {
    ctx.save(); ctx.translate(815, 1010); ctx.scale(tPop, tPop); ctx.translate(-815, -1010);
    drawThermo(ctx, 815, 1010, .85, -8, '#2f8fd0');
    ctx.restore();
  }
  if (lt > .55 && lt < 3.0) fitLabel(ctx, 540, 330, 'panas kaleng terserap', clamp((lt - .55) / .55), '#ffb52e', 54);
  if (lt >= 2.0 && lt < 3.6) bigText(ctx, 540, 482, 'minuman cepat dingin!', clamp((lt - 2.0) / .55), '#7ee08a', 76);
  if (lt >= 3.6) {
    fitLabel(ctx, 470, 330, 'air garamnya bisa', clamp((lt - 3.6) / .55), '#ffd23a', 54);
    bigText(ctx, 470, 482, 'di bawah 0°C!', clamp((lt - 3.95) / .55), '#bfe9ff', 88);
  }
} });
// 7 — Pak Darman: pantes perih! boleh dipegang lama-lama, dong?
SHOTS.push({ start: S[6], end: S[7], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const reach = ease(clamp((lt - 1.7) / .8));
  drawStick(ctx, C(DARMAN, {
    x: 300, y: 1760, s: 635, bob: Math.sin(t * 2.8) * .004, lean: .08, headTilt: -.06,
    arms: { L: [.3, -.12], R: { ik: [lerp(.36, .5, reach), lerp(-.6, -.5, reach)], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: lt > 1.7
      ? { eyes: 'normal', look: [.7, -.45], mouth: 'smirk', browUp: .8 }
      : { eyes: 'squint', look: [.65, -.4], mouth: 'teeth', browAng: .35 },
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1760, s: 610, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.05,
    headTilt: lt > 2.2 ? Math.sin(t * 7) * .09 : 0,
    arms: lt > 2.2 ? { L: [2.2, .2], R: [2.2, .2] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt > 2.2
      ? { eyes: 'wide', look: [-.65, -.45], mouth: 'flat', browAng: .4 }
      : { eyes: 'normal', look: [-.65, -.4], mouth: 'smile', browUp: .5 },
  }));
  drawTable(ctx, 540, 1672, 760);
  drawIceBasin(ctx, 555, 1675, 495, t, { salt: true, melt: .4 });
  coldLines(ctx, 480, 1345, t, 5, 82);
  const clockK = clamp((lt - 2.0) / .55);
  if (clockK > 0) {
    ctx.save(); ctx.globalAlpha = clamp(clockK * 2);
    const sc = .6 + .4 * backOut(clockK);
    ctx.translate(300, 560); ctx.scale(sc, sc); ctx.translate(-300, -560);
    drawClock(ctx, 300, 560, 105, t, 1);
    ctx.restore();
  }
  floatQ(ctx, 690, 1015, 76, t);
  if (lt > .75 && lt < 2.5) bigText(ctx, 540, 330, 'pantes perih!', clamp((lt - .75) / .55), '#ffb52e', 84);
  if (lt >= 2.5) bigText(ctx, 540, 345, 'boleh lama-lama?', clamp((lt - 2.5) / .55), '#ffd23a', 84);
} });
// 8 — AMAN: jangan pegang lama, sebentar saja lalu lepas
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const pull = ease(clamp((lt - 1.55) / .75));
  drawStick(ctx, C(DARMAN, {
    x: lerp(320, 272, pull), y: 1760, s: 630, bob: Math.sin(t * 2.8) * .004,
    lean: lerp(.09, -.04, pull), headTilt: .06,
    arms: pull > .5
      ? { L: { ik: [-.3, -.48], bend: 1 }, R: { ik: [.3, -.78], bend: -1 } }
      : { L: [.3, -.12], R: { ik: [.48, -.52], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: pull > .5
      ? { eyes: 'happy', look: [.6, -.45], mouth: 'smile', browUp: .7 }
      : { eyes: 'wide', look: [.65, -.45], mouth: 'o', browUp: 1.1 },
  }));
  drawStick(ctx, C(TAO, {
    x: 840, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.06,
    arms: lt < 2.3 ? { L: [2.3, .15], R: POSE.hips.arms.R } : { L: POSE.hips.arms.L, R: { ik: [.44, -.6], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt < 2.3
      ? { eyes: 'normal', look: [-.65, -.4], mouth: 'flat', browAng: .35 }
      : { eyes: 'happy', look: [-.65, -.45], mouth: 'grin', browUp: .8 },
  }));
  drawTable(ctx, 540, 1672, 760);
  drawIceBasin(ctx, 565, 1675, 480, t, { salt: true, melt: .45 });
  if (lt < 2.3) drawMark(ctx, 700, 1010, 62, false, clamp(lt / .5));
  else drawMark(ctx, 700, 1010, 62, true, clamp((lt - 2.3) / .5));
  drawCat(ctx, 690, 1852, 140, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.55, -.6], tilt: Math.sin(t * 2) * .06 });
  if (lt > .35 && lt < 2.3) bigText(ctx, 540, 335, 'jangan lama-lama!', clamp((lt - .35) / .55), '#ff8a6a', 82);
  if (lt >= 2.3) {
    fitLabel(ctx, 540, 330, 'pegang sebentar saja', clamp((lt - 2.3) / .55), '#7ee08a', 54);
    bigText(ctx, 540, 482, 'lalu lepas!', clamp((lt - 2.75) / .55), '#7ee08a', 90);
  }
} });
// 9 — PUNCHLINE: garam bukan pemanas, dia memaksa es meleleh sambil menyedot panas
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const SUCK = 4.02;
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const sheep = clamp((lt - SUCK - .35) / .7);
  drawStick(ctx, C(DARMAN, {
    x: 285, y: 1770, s: 640, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: sheep * .1,
    arms: { L: sheep > .4 ? { ik: [-.3, -.42], bend: 1 } : [.3, -.12], R: { ik: [.4, -.68], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: sheep > .4
      ? { eyes: 'happy', look: [.45, -.45], mouth: 'smirk', browUp: .7 }
      : lt > 2.1
        ? { eyes: 'wide', look: [.65, -.55], mouth: 'o', browUp: 1.2 }
        : { eyes: 'normal', look: [.6, -.45], mouth: 'flat', browUp: .8 },
    blush: sheep > .4,
  }));
  drawStick(ctx, C(TAO, {
    x: 850, y: 1760, s: 605, flip: -1, bob: Math.abs(Math.sin(t * (lt > SUCK ? 6.5 : 3))) * .007, lean: -.06,
    arms: lt > SUCK ? { L: [2.45, .3], R: [2.45, .3] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.19, -.05], R: [.19, -.05] },
    face: { eyes: 'happy', look: [-.6, -.5], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawTable(ctx, 540, 1672, 760);
  drawIceBasin(ctx, 555, 1675, 500, t, { salt: true, melt: clamp(lt / 6) * .6, snow: true });
  for (let i = 0; i < 3; i++) {
    const runK = clamp((lt - 2.35 - i * .38) / 1.25);
    if (runK <= 0) continue;
    const e = ease(runK);
    const fx = lerp(555 + (i - 1) * 95, 555 + (i - 1) * 150, e);
    const fy = lerp(1135, 1365, e) - Math.sin(e * Math.PI) * 36;
    drawFlame(ctx, fx, fy, 56 - i * 7, t + i * 1.7, runK < 1 ? 1 : .2);
  }
  drawCat(ctx, 205, 1852, 142, { pose: 'sit', t, eyes: lt > SUCK ? 'wide' : 'open', mouth: lt > SUCK ? 'o' : 'smile', look: [.7, -.6], tilt: Math.sin(t * 1.9) * .05 });
  if (lt > 1.05 && lt < SUCK) fitLabel(ctx, 540, 335, 'garamnya bukan pemanas', clamp((lt - 1.05) / .55), '#bfe3ff', 52);
  if (lt >= SUCK) {
    sparkle(ctx, 390, 1085, 24, .9); sparkle(ctx, 720, 1085, 20, .8);
    bigText(ctx, 540, 345, 'menyedot panas!', clamp((lt - SUCK) / .55), '#ffb52e', 88);
  }
} });
// 10 — CTA: pernah coba es plus garam di rumah?
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 272, y: 1770, s: 640, bob: Math.abs(Math.sin(t * 4.6)) * .006, lean: .05,
    arms: { L: [2.5, .3], R: { ik: [.38, -.78], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.5, -.5], mouth: 'grin', browUp: .9 },
  }));
  drawStick(ctx, C(TAO, {
    x: 815, y: 1770, s: 630, flip: -1, bob: Math.abs(Math.sin(t * 4.6 + 1.2)) * .006, lean: -.05,
    arms: { L: [2.5, .3], R: { ik: [.38, -.78], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.5, -.5], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[9] + 4.9]) },
    blush: true,
  }));
  drawTable(ctx, 540, 1672, 760);
  drawIceBasin(ctx, 545, 1675, 485, t, { salt: true, snow: true, melt: .3 });
  drawSaltBag(ctx, 368, 1468, .62, -.08, t);
  drawCat(ctx, 540, 1860, 148, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.7], tilt: Math.sin(t * 2.1) * .06 });
  sparkle(ctx, 235, 745, 24, .8); sparkle(ctx, 855, 715, 22, .75); sparkle(ctx, 540, 640, 20, .7);
  if (lt > .75) bigText(ctx, 540, 335, 'pernah coba di rumah?', clamp((lt - .75) / .55), '#ffd23a', 80);
  if (lt > 2.5) fitLabel(ctx, 540, 492, 'tulis di komentar!', clamp((lt - 2.5) / .55), '#7ee08a', 58);
} });
