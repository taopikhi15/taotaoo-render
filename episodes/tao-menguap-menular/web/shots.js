// ---------- Taotaoo: Kenapa Kita Menguap Saat Teman Menguap? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: ngantuk 1.40 | ikut menguap 3.66 | lihat bapak menguap 8.07
// oksigen habis 12.46 | nggak sesederhana 20.42 | diduga otak 23.82
// empati cermin 28.94 | masih menelitinya 32.22 | lewat udara 36.72
// anjing simpanse 41.82 | miko ikut 45.59 | berantai 47.70 | komentar 52.13
const S = [0.9, 7.053, 11.708, 16.723, 22.719, 27.962, 34.378, 38.444, 44.151, 49.536];
const TOTAL = 55.305;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
// bukaan mulut menguap: naik-tahan-turun dalam durasi d mulai di st
const yawnK = (lt, st, d = 1.7) => {
  const p = clamp((lt - st) / d);
  if (p <= 0 || p >= 1) return 0;
  return Math.sin(Math.min(p * 1.15, 1) * Math.PI) ** .7;
};
const stretchArms = k => k > .25
  ? { L: [2.55, .25], R: [2.55, .25] }
  : { L: [.3, -.1], R: [.3, -.1] };

const SHOTS = [];
// 1 — HOOK: Pak Darman menguap besar, Tao yang segar ikut menguap
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dY = yawnK(lt, .05, 2.1);          // menguap Pak Darman frame 1
  const tY = yawnK(lt, 2.35, 2.0);         // Tao ikut menguap
  const surprised = clamp((lt - 3.1) / .5);
  drawStick(ctx, C(DARMAN, {
    x: 300, y: 1760, s: 640, bob: Math.sin(t * 2.6) * .004, lean: .06 - dY * .05,
    headTilt: -dY * .14 + surprised * .08,
    arms: dY > .25 ? stretchArms(dY)
      : surprised > .4 ? { L: [.3, -.1], R: { ik: [.46, -.6], bend: -1 } }
      : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: dY > .2
      ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : surprised > .4
        ? { eyes: 'wide', look: [.75, -.4], mouth: 'o', browUp: 1.2 }
        : { eyes: 'half', look: [.6, -.3], mouth: 'flat', browUp: .5 },
  }));
  yawnMouth(ctx, 300, 1760, 640, dY, true);
  if (dY > .3) { yawnRings(ctx, 300, 1335, t, dY); floatZ(ctx, 430, 1150, t, 3); }
  drawStick(ctx, C(TAO, {
    x: 810, y: 1760, s: 620, flip: -1, bob: Math.abs(Math.sin(t * 4.4)) * .006 * (1 - tY),
    lean: -.05 + tY * .05, headTilt: tY * .12,
    arms: tY > .25 ? stretchArms(tY) : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: tY > .2
      ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : lt > 4.6
        ? { eyes: 'wide', look: [-.7, -.4], mouth: 'o', browUp: 1 }
        : { eyes: 'normal', look: [-.75, -.45], mouth: 'grin', browUp: .8, blink: blinkAt(t, [1.6]) },
    blush: lt > 4.6,
  }));
  yawnMouth(ctx, 810, 1760, 620, tY, false);
  if (tY > .3) { yawnRings(ctx, 810, 1348, t, tY, 'rgba(255,210,120,'); floatZ(ctx, 660, 1160, t + 1, 2, '#ffe1a8'); }
  if (lt > 2.0 && lt < 4.4) chainArrow(ctx, 430, 1210, 690, 1210, 120, clamp((lt - 2.0) / .9));
  if (lt > .5 && lt < 2.3) fitLabel(ctx, 540, 330, 'pak darman menguap...', clamp((lt - .5) / .55), '#bfe3ff', 54);
  if (lt >= 3.35) bigText(ctx, 540, 345, 'kok ikut menguap?!', clamp((lt - 3.35) / .55), '#ffd23a', 84);
} });
// 2 — Tao: lihat Bapak menguap, mulut langsung pengin ikut (replay rantai)
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dY = yawnK(lt, 1.0, 1.8);
  const tY = yawnK(lt, 2.45, 1.9);
  drawStick(ctx, C(DARMAN, {
    x: 285, y: 1760, s: 630, bob: Math.sin(t * 2.6) * .004, lean: .05 - dY * .05, headTilt: -dY * .13,
    arms: dY > .25 ? stretchArms(dY) : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: dY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'normal', look: [.7, -.4], mouth: 'smirk', browUp: .7, blink: blinkAt(t, [S[1] + .5]) },
  }));
  yawnMouth(ctx, 285, 1760, 630, dY, true);
  if (dY > .3) yawnRings(ctx, 285, 1341, t, dY);
  drawStick(ctx, C(TAO, {
    x: 815, y: 1760, s: 630, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.05 + tY * .05, headTilt: tY * .12,
    arms: tY > .25 ? stretchArms(tY)
      : lt < 1.0 ? { L: POSE.hips.arms.L, R: { ik: [.44, -.58], bend: -1 } }
      : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: tY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'normal', look: [-.7, -.45], mouth: 'smile', browUp: .7 },
  }));
  yawnMouth(ctx, 815, 1760, 630, tY, false);
  if (tY > .3) { yawnRings(ctx, 815, 1341, t, tY, 'rgba(255,210,120,'); floatZ(ctx, 665, 1160, t, 2, '#ffe1a8'); }
  if (lt > 1.7) chainArrow(ctx, 415, 1205, 695, 1205, 125, clamp((lt - 1.7) / .9));
  if (lt > .45 && lt < 2.45) fitLabel(ctx, 540, 335, 'lihat bapak menguap...', clamp((lt - .45) / .55), '#bfe3ff', 54);
  if (lt >= 2.45) bigText(ctx, 540, 345, 'mulut pengin ikut!', clamp((lt - 2.45) / .55), '#ffd23a', 82);
} });
// 3 — teori Pak Darman: jangan-jangan oksigennya habis?
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  // gelembung O2 beterbangan menjauh / menyusut
  const flee = ease(clamp((lt - .8) / 2.6));
  o2Bubble(ctx, lerp(430, 150, flee), lerp(760, 560, flee), lerp(72, 40, flee), t);
  o2Bubble(ctx, lerp(590, 900, flee), lerp(660, 470, flee), lerp(58, 32, flee), t + 1);
  o2Bubble(ctx, lerp(520, 540, flee), lerp(880, 620, flee), lerp(46, 24, flee), t + 2, .9);
  const gasp = yawnK(lt, 2.5, 1.6);
  drawStick(ctx, C(DARMAN, {
    x: 320, y: 1760, s: 640, bob: Math.sin(t * 2.8) * .005, lean: .07, headTilt: -.1 - gasp * .08,
    arms: lt > 1.6 ? { L: [1.7, -.4], R: [1.7, -.4] } : { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: gasp > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .5 }
      : { eyes: 'wide', look: [.55, -.85], mouth: 'o', browUp: 1.2 },
  }));
  yawnMouth(ctx, 320, 1760, 640, gasp, true);
  drawStick(ctx, C(TAO, {
    x: 825, y: 1760, s: 615, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04, headTilt: Math.sin(t * 1.8) * .05,
    arms: { L: [1.55, -.5], R: [1.55, -.5] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.55, -.8], mouth: 'flat', browUp: 1, blink: blinkAt(t, [S[2] + 3.6]) },
  }));
  floatQ(ctx, 205, 1085, 96, t);
  floatQ(ctx, 905, 1060, 74, t + 1.4, '#bfe3ff');
  if (lt > 1.85) bigText(ctx, 540, 345, 'oksigennya habis?!', clamp((lt - 1.85) / .55), '#8fd8ff', 84);
  else if (lt > .5) fitLabel(ctx, 540, 345, 'jangan-jangan...', clamp((lt - .5) / .55), '#ffffff', 56);
} });
// 4 — Tao: dulu orang mengira begitu, tapi nggak sesederhana itu (O2 dicoret)
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const o2k = clamp(lt / .7);
  o2Bubble(ctx, 420, 745, 86, t, o2k);
  o2Bubble(ctx, 600, 690, 64, t + 1, o2k * .95);
  o2Bubble(ctx, 535, 855, 54, t + 2, o2k * .9);
  crossOut(ctx, 510, 760, 165, clamp((lt - 2.15) / .8));
  drawStick(ctx, C(DARMAN, {
    x: 255, y: 1760, s: 610, bob: Math.sin(t * 2.8) * .004, lean: .05, headTilt: lt > 2.2 ? .1 : -.05,
    arms: { L: POSE.hips.arms.L, R: [.3, -.12] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 2.2
      ? { eyes: 'wide', look: [.7, -.6], mouth: 'o', browUp: 1.1 }
      : { eyes: 'normal', look: [.7, -.55], mouth: 'flat', browUp: .8 },
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1760, s: 635, flip: -1, bob: Math.sin(t * 2.8) * .005, lean: -.06,
    arms: lt > 2.15
      ? { L: POSE.hips.arms.L, R: { ik: [.5, -.72], bend: -1 } }
      : { L: [.3, -.1], R: { ik: [.44, -.58], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.65, -.55], mouth: 'grin', browUp: .85 },
    blush: lt > 2.15,
  }));
  if (lt > .4 && lt < 2.9) fitLabel(ctx, 540, 335, 'dulu orang mengira begitu', clamp((lt - .4) / .55), '#ffffff', 52);
  if (lt >= 2.9) bigText(ctx, 540, 345, 'nggak sesederhana itu!', clamp((lt - 2.9) / .55), '#7ee08a', 78);
  if (lt > 3.6) fitLabel(ctx, 540, 488, 'bukan cuma soal oksigen', clamp((lt - 3.6) / .55), '#ffd23a', 50);
} });
// 5 — diduga terkait otak yang peka membaca dan meniru orang lain
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dY = yawnK(lt, .7, 1.9);
  const tY = yawnK(lt, 2.9, 1.9);
  drawStick(ctx, C(DARMAN, {
    x: 275, y: 1780, s: 600, bob: Math.sin(t * 2.6) * .004, lean: .05 - dY * .05, headTilt: -dY * .13,
    arms: dY > .25 ? stretchArms(dY) : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: dY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'normal', look: [.7, -.5], mouth: 'smile', browUp: .6 },
  }));
  yawnMouth(ctx, 275, 1780, 600, dY, true);
  drawStick(ctx, C(TAO, {
    x: 820, y: 1780, s: 600, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.05 + tY * .05, headTilt: tY * .12,
    arms: tY > .25 ? stretchArms(tY) : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: tY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'normal', look: [-.7, -.6], mouth: 'smile', browUp: .7, blink: blinkAt(t, [S[4] + 1.2]) },
  }));
  yawnMouth(ctx, 820, 1780, 600, tY, false);
  // otak di tengah atas: membaca -> meniru
  const brainPop = easeOut(clamp((lt - .55) / .7));
  ctx.save(); ctx.translate(540, 745); ctx.scale(brainPop, brainPop); ctx.translate(-540, -745);
  drawBrain(ctx, 540, 745, 205, t, clamp((lt - 1.2) / .8));
  ctx.restore();
  if (lt > 1.5) chainArrow(ctx, 385, 1180, 478, 900, 40, clamp((lt - 1.5) / .8), '#8fd8ff');
  if (lt > 2.5) chainArrow(ctx, 612, 900, 715, 1180, 40, clamp((lt - 2.5) / .8));
  if (lt > .9 && lt < 3.1) bigText(ctx, 540, 345, 'diduga dari otak', clamp((lt - .9) / .55), '#ffb3c6', 84);
  if (lt >= 3.1) {
    fitLabel(ctx, 540, 330, 'peka membaca orang lain', clamp((lt - 3.1) / .55), '#bfe3ff', 52);
    bigText(ctx, 540, 478, 'lalu ikut meniru', clamp((lt - 3.55) / .55), '#ffd23a', 80);
  }
} });
// 6 — dugaan empati + sistem cermin, tapi ilmuwan masih meneliti
SHOTS.push({ start: S[5], end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012, 970);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 320);
  const pop = easeOut(clamp(lt / .7));
  ctx.save(); ctx.translate(430, 905); ctx.scale(pop, pop); ctx.translate(-430, -905);
  drawBrain(ctx, 430, 905, 295, t, 1);
  ctx.restore();
  if (lt > .7) drawHeart(ctx, 878, 845, 112, t, clamp((lt - .7) / .6));
  if (lt > 1.15) chainArrow(ctx, 725, 855, 760, 850, 55, clamp((lt - 1.15) / .8), '#f2607e');
  // kaca pembesar memindai otak saat "ilmuwan masih meneliti"
  if (lt > 3.55) {
    const scan = clamp((lt - 3.55) / 1.6);
    drawMagnifier(ctx, lerp(320, 560, ease(scan)), 885 + Math.sin(t * 2.4) * 30, 138, t);
  }
  if (lt > .55 && lt < 3.55) {
    fitLabel(ctx, 540, 325, 'dugaan: empati', clamp((lt - .55) / .55), '#ffb3c6', 56);
    if (lt > 1.5) bigText(ctx, 540, 478, '+ sistem cermin?', clamp((lt - 1.5) / .55), '#ffd23a', 82);
  }
  if (lt >= 3.55) {
    fitLabel(ctx, 540, 325, 'tapi belum pasti', clamp((lt - 3.55) / .55), '#bfe3ff', 54);
    bigText(ctx, 540, 478, 'masih diteliti!', clamp((lt - 4.0) / .55), '#7ee08a', 86);
  }
  drawStick(ctx, C(TAO, {
    x: 190, y: 1815, s: 525, bob: Math.sin(t * 2.8) * .004, lean: .06,
    arms: { L: [.3, -.1], R: { ik: [.46, -.66], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.7, -.55], mouth: 'smile', browUp: .65 },
  }));
  drawCat(ctx, 905, 1855, 138, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.6], tilt: Math.sin(t * 1.9) * .06 });
} });
// 7 — Pak Darman: jadi bukan menularkan kantuk lewat udara?
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dY = yawnK(lt, .55, 1.7);
  drawStick(ctx, C(DARMAN, {
    x: 300, y: 1760, s: 640, bob: Math.sin(t * 2.6) * .004, lean: .08 - dY * .04, headTilt: -dY * .12,
    arms: dY > .25 ? stretchArms(dY) : { L: [1.55, -.5], R: [1.55, -.5] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: dY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'normal', look: [.7, -.45], mouth: 'flat', browUp: 1 },
  }));
  yawnMouth(ctx, 300, 1760, 640, dY, true);
  // hembusan udara kantuk meluncur ke Tao, lalu buyar
  for (let i = 0; i < 3; i++) {
    const p = clamp((lt - 1.15 - i * .4) / 1.5);
    if (p > 0 && p < 1) {
      puff(ctx, lerp(440, 735, ease(p)), 1305 - Math.sin(p * Math.PI) * 70 + i * 42,
        42 + p * 30, t + i, '#d8ecfa', 7 + i, .85 * (1 - p * .55));
    }
  }
  const shakeHead = lt > 2.4 ? Math.sin((lt - 2.4) * 9) * .07 * clamp(1 - (lt - 2.4) / 1.1) : 0;
  drawStick(ctx, C(TAO, {
    x: 825, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.04, headTilt: shakeHead,
    arms: lt > 2.4 ? { L: [2.2, .5], R: [.3, -.1] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: lt > 2.4
      ? { eyes: 'happy', mouth: 'grin', browUp: .8 }
      : { eyes: 'normal', look: [-.7, -.45], mouth: 'smirk', browUp: .7, blink: blinkAt(t, [S[6] + 1.8]) },
  }));
  floatQ(ctx, 215, 1075, 92, t);
  if (lt > 1.55) bigText(ctx, 540, 345, 'lewat udara?', clamp((lt - 1.55) / .55), '#8fd8ff', 88);
  else if (lt > .45) fitLabel(ctx, 540, 345, 'menularkan kantuk...', clamp((lt - .45) / .55), '#ffffff', 54);
} });
// 8 — kemungkinan besar bukan; anjing & simpanse juga dilaporkan ikut menguap
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dogIn = easeOut(clamp((lt - 2.05) / .65));
  const chimpIn = easeOut(clamp((lt - 3.15) / .65));
  const dogY = yawnK(lt, 3.15, 1.8);
  const chimpY = yawnK(lt, 3.95, 1.8);
  if (dogIn > 0) {
    ctx.save(); ctx.translate(335, 835); ctx.scale(dogIn, dogIn); ctx.translate(-335, -835);
    circle(ctx, 335, 835, 205); fillStroke(ctx, 'rgba(234,247,253,.92)', 9);
    drawDogHead(ctx, 335, 855, 138, dogY, t);
    ctx.restore();
    if (dogY > .3) floatZ(ctx, 455, 690, t, 2, '#ffe1a8');
    if (lt > 2.75) fitLabel(ctx, 335, 1125, 'anjing', clamp((lt - 2.75) / .5), '#e8b878', 52);
  }
  if (chimpIn > 0) {
    ctx.save(); ctx.translate(745, 835); ctx.scale(chimpIn, chimpIn); ctx.translate(-745, -835);
    circle(ctx, 745, 835, 205); fillStroke(ctx, 'rgba(234,247,253,.92)', 9);
    drawChimpHead(ctx, 745, 855, 132, chimpY, t);
    ctx.restore();
    if (chimpY > .3) floatZ(ctx, 865, 690, t + 1, 2, '#bfe3ff');
    if (lt > 3.8) fitLabel(ctx, 745, 1125, 'simpanse', clamp((lt - 3.8) / .5), '#c9a068', 52);
  }
  if (lt > 3.55 && lt < 5.3) chainArrow(ctx, 500, 760, 585, 760, 70, clamp((lt - 3.55) / .7));
  drawStick(ctx, C(TAO, {
    x: 300, y: 1790, s: 565, bob: Math.sin(t * 2.8) * .005, lean: .05,
    arms: lt > 2.0 ? { L: [.3, -.1], R: { ik: [.48, -.7], bend: -1 } } : { L: POSE.hips.arms.L, R: { ik: [.44, -.58], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.65, -.6], mouth: 'grin', browUp: .85 },
    blush: lt > 4.3,
  }));
  drawStick(ctx, C(DARMAN, {
    x: 815, y: 1790, s: 565, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04,
    arms: lt > 4.3 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 4.3
      ? { eyes: 'wide', look: [-.6, -.65], mouth: 'o', browUp: 1.15 }
      : { eyes: 'normal', look: [-.65, -.55], mouth: 'flat', browUp: .85 },
  }));
  if (lt > .45 && lt < 2.6) bigText(ctx, 540, 345, 'kemungkinan besar bukan', clamp((lt - .45) / .55), '#7ee08a', 74);
  if (lt >= 4.35) bigText(ctx, 540, 345, 'hewan juga bisa!', clamp((lt - 4.35) / .55), '#ffd23a', 86);
  else if (lt >= 2.6 && lt < 4.35) fitLabel(ctx, 540, 345, 'dilaporkan juga pada...', clamp((lt - 2.6) / .55), '#ffffff', 54);
} });
// 9 — PUNCHLINE: menguap berantai Pak Darman -> Tao -> Miko
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dY = yawnK(lt, .25, 1.9);
  const tY = yawnK(lt, 1.05, 1.9);
  const mY = yawnK(lt, 1.95, 2.0);
  drawStick(ctx, C(DARMAN, {
    x: 270, y: 1760, s: 635, bob: Math.sin(t * 2.6) * .004, lean: .06 - dY * .05, headTilt: -dY * .13,
    arms: dY > .25 ? stretchArms(dY)
      : lt > 2.6 ? { L: [.3, -.1], R: { ik: [.48, -.55], bend: -1 } }
      : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: dY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : lt > 2.6 ? { eyes: 'wide', look: [.75, -.35], mouth: 'o', browUp: 1.15 }
      : { eyes: 'normal', look: [.7, -.4], mouth: 'smirk', browUp: .7 },
  }));
  yawnMouth(ctx, 270, 1760, 635, dY, true);
  if (dY > .3) yawnRings(ctx, 270, 1338, t, dY);
  drawStick(ctx, C(TAO, {
    x: 800, y: 1760, s: 615, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.05 + tY * .05, headTilt: tY * .12,
    arms: tY > .25 ? stretchArms(tY)
      : lt > 3.4 ? { L: [2.45, .3], R: [2.45, .3] }
      : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: tY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : lt > 3.4 ? { eyes: 'happy', mouth: 'grin', browUp: .9 }
      : { eyes: 'normal', look: [-.7, -.45], mouth: 'smile', browUp: .7 },
    blush: lt > 3.4,
  }));
  yawnMouth(ctx, 800, 1760, 615, tY, false);
  if (tY > .3) yawnRings(ctx, 800, 1351, t, tY, 'rgba(255,210,120,');
  drawCat(ctx, 540, 1855, 155, {
    pose: 'sit', t, eyes: mY > .2 ? 'happy' : 'open', mouth: mY > .15 ? 'yawn' : 'smile',
    look: [0, -.6], tilt: mY * .1,
  });
  if (mY > .3) floatZ(ctx, 650, 1560, t, 3, '#ffb3c6');
  if (lt > .85 && lt < 3.2) chainArrow(ctx, 395, 1205, 675, 1205, 120, clamp((lt - .85) / .8));
  if (lt > 1.75 && lt < 3.6) chainArrow(ctx, 720, 1420, 625, 1560, 30, clamp((lt - 1.75) / .8), '#f2607e');
  if (lt > 1.55 && lt < 3.35) fitLabel(ctx, 540, 335, 'miko juga ikut!', clamp((lt - 1.55) / .55), '#ffb3c6', 58);
  if (lt >= 3.35) bigText(ctx, 540, 345, 'menguap berantai!', clamp((lt - 3.35) / .55), '#ffd23a', 86);
} });
// 10 — CTA: kamu ikut menguap pas nonton ini? Jujur di komentar!
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const dY = yawnK(lt, .45, 1.9);
  const tY = yawnK(lt, .75, 1.9);
  const mY = yawnK(lt, 1.15, 1.9);
  drawStick(ctx, C(DARMAN, {
    x: 300, y: 1770, s: 645, bob: Math.abs(Math.sin(t * 4.4)) * .005 * (1 - dY), lean: .05 - dY * .05, headTilt: -dY * .12,
    arms: dY > .25 ? stretchArms(dY) : { L: [2.5, .3], R: { ik: [.4, -.68], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: dY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'happy', look: [.45, -.5], mouth: 'grin', browUp: .9 },
  }));
  yawnMouth(ctx, 300, 1770, 645, dY, true);
  if (dY > .3) floatZ(ctx, 425, 1160, t, 2);
  drawStick(ctx, C(TAO, {
    x: 790, y: 1770, s: 635, flip: -1, bob: Math.abs(Math.sin(t * 4.4 + 1.2)) * .005 * (1 - tY), lean: -.05 + tY * .05, headTilt: tY * .12,
    arms: tY > .25 ? stretchArms(tY) : { L: [2.5, .3], R: { ik: [.4, -.68], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: tY > .2 ? { eyes: 'happy', mouth: 'flat', browUp: .4 }
      : { eyes: 'happy', look: [-.45, -.5], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[9] + 4.9]) },
    blush: true,
  }));
  yawnMouth(ctx, 790, 1770, 635, tY, false);
  if (tY > .3) floatZ(ctx, 655, 1160, t + 1, 2, '#ffe1a8');
  drawCat(ctx, 540, 1860, 152, {
    pose: 'sit', t, eyes: mY > .2 ? 'happy' : 'open', mouth: mY > .15 ? 'yawn' : 'smile',
    look: [0, -.7], tilt: Math.sin(t * 2.1) * .05,
  });
  sparkle(ctx, 235, 745, 23, .8); sparkle(ctx, 855, 715, 21, .75); sparkle(ctx, 540, 625, 19, .7);
  if (lt > .55) bigText(ctx, 540, 335, 'kamu ikut menguap?', clamp((lt - .55) / .55), '#ffd23a', 84);
  if (lt > 2.35) fitLabel(ctx, 540, 492, 'jujur di komentar!', clamp((lt - 2.35) / .55), '#7ee08a', 58);
} });
