// ---------- Taotaoo: Kenapa Bayangan Berubah Panjang? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: panjang banget 1.91 | raksasa 4.33 | posisi mataharinya 9.31
// pendek 13.09 | capek 14.73 | tegak lurus 20.62 | segitiga 22.83
// matahari rendah 29.17 | miring 31.10 | tertarik panjang 32.47
// panjang lagi 35.26 | bangun tidur 36.91 | memanjang lagi 43.06
// pindah-pindah tempat 48.83 | komentar 54.40
const S = [0.15, 5.995, 11.283, 16.921, 22.259, 28.396, 34.348, 38.98, 45.08, 51.067];
const TOTAL = 57.045;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const DAWN = { house: false, sky: ['#7fb2e8', '#ffe3b3'], grass: ['#74b95a', '#5da34b', '#457f39'], dirt: '#d3a86e' };
const NOON = { house: false, sky: ['#35a5ee', '#c9ecfb'] };
const DUSK = { house: false, sky: ['#5f7fc9', '#ffb26b'], hill: '#6da866', grass: ['#63a852', '#4f9042', '#386e31'], dirt: '#c08b58', tint: .1, tintCol: '#3a1c08' };
const SHOTS = [];
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .018);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240, sun: [140, 830], sunR: 80 }, DAWN));
  applyCam(ctx, cam, 1);
  const grow = ease(clamp((lt - .7) / 1.6));
  longShadow(ctx, 250, 1725, lerp(360, 590, grow), 1795, 84, .34);
  longShadow(ctx, 575, 1725, lerp(700, 1025, grow), 1740, 98, .46);
  longShadow(ctx, 880, 1790, lerp(940, 1045, grow), 1780, 46, .4);
  lightRay(ctx, 205, 865, 1015, 1800, t, 'rgba(255,214,64,.55)', 7);
  drawStick(ctx, C(DARMAN, { x: 250, y: 1725, s: 640, bob: Math.sin(t * 3) * .004, lean: .07, headTilt: -.06,
    arms: { L: [.3, -.12], R: { ik: [.48, -.42], bend: -1 } }, legs: { L: [.17, -.05], R: [.17, -.05] },
    face: lt > 1.8 ? { eyes: 'wide', look: [.75, .55], mouth: 'o', browUp: 1.2 } : { eyes: 'normal', look: [.75, .2], mouth: 'flat', browUp: .8 } }));
  drawStick(ctx, C(TAO, { x: 575, y: 1725, s: 640, flip: -1, bob: Math.abs(Math.sin(t * 4)) * .005, lean: -.05,
    arms: lt > 3.9 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: { ik: [.42, -.35], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.55, .65], mouth: lt > 3.9 ? 'grin' : 'o', browUp: 1, blink: blinkAt(t, [3.4]) } }));
  drawCat(ctx, 880, 1790, 140, { pose: 'sit', t, flip: -1, eyes: 'wide', mouth: 'o', look: [.6, .5], tilt: Math.sin(t * 2) * .06 });
  clockBadge(ctx, 925, 315, 7, clamp(lt / .6));
  if (lt > .55) fitLabel(ctx, 470, 320, 'pagi hari', clamp((lt - .55) / .55), '#ffd23a', 56);
  if (lt > 1.75) bigText(ctx, 540, 485, 'panjang banget?!', clamp((lt - 1.75) / .55), '#ffffff', 88);
  if (lt > 4.15) fitLabel(ctx, 540, 640, 'jadi raksasa?', clamp((lt - 4.15) / .55), '#ffb26b', 54);
} });
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240 }, NOON));
  applyCam(ctx, cam, 1);
  sunArc(ctx, t);
  fitLabel(ctx, 150, 1005, 'pagi', clamp(lt / .6), '#ffd23a', 46);
  fitLabel(ctx, 540, 585, 'siang', clamp((lt - .25) / .6), '#ffd23a', 46);
  fitLabel(ctx, 930, 1005, 'sore', clamp((lt - .5) / .6), '#ffb26b', 46);
  longShadow(ctx, 250, 1725, 545, 1790, 82, .32);
  longShadow(ctx, 560, 1725, 920, 1805, 94, .44);
  drawStick(ctx, C(DARMAN, { x: 250, y: 1725, s: 625, bob: Math.sin(t * 2.8) * .004, lean: .05, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: [.3, -.12] }, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.6, -.7], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[1] + 3.2]) } }));
  drawStick(ctx, C(TAO, { x: 560, y: 1725, s: 645, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.05,
    arms: lt > 3.1 ? { L: { ik: [-.42, -.95], bend: 1 }, R: { ik: [.42, -.95], bend: -1 } } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] }, face: { eyes: 'happy', look: [0, -.75], mouth: 'grin', browUp: .9 } }));
  drawCat(ctx, 880, 1790, 138, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.4, -.7], tilt: Math.sin(t * 1.9) * .07 });
  if (lt > 1.15 && lt < 3.1) bigText(ctx, 540, 300, 'badanku tetap!', clamp((lt - 1.15) / .55), '#7ee08a', 82);
  if (lt >= 3.1) bigText(ctx, 540, 300, 'mataharinya yang pindah', clamp((lt - 3.1) / .55), '#ffd23a', 76);
} });
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240, sun: [875, 285], sunR: 86 }, NOON));
  applyCam(ctx, cam, 1);
  const shrink = ease(clamp((lt - .8) / 1.5));
  longShadow(ctx, 300, 1725, lerp(620, 385, shrink), 1775, 82, .34);
  longShadow(ctx, 600, 1725, lerp(965, 700, shrink), 1690, 92, .44);
  drawStick(ctx, C(DARMAN, { x: 300, y: 1725, s: 640, bob: Math.sin(t * 2.8) * .004, lean: .08, headTilt: .12,
    arms: { L: [.3, -.12], R: { ik: [.46, -.3], bend: -1 } }, legs: { L: [.17, -.05], R: [.17, -.05] },
    face: lt > 2.3 ? { eyes: 'squint', look: [.7, .6], mouth: 'flat', browAng: .3 } : { eyes: 'wide', look: [.7, .55], mouth: 'o', browUp: 1.1 } }));
  drawStick(ctx, C(TAO, { x: 600, y: 1725, s: 640, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.4, .65], mouth: 'smirk', browUp: .7, blink: blinkAt(t, [S[2] + 4.1]) } }));
  drawCat(ctx, 865, 1790, 145, { pose: 'sleep', t, flip: -1, zzz: lt > 3.2 });
  clockBadge(ctx, 155, 320, 12, clamp(lt / .6));
  if (lt > .5) fitLabel(ctx, 540, 320, 'siang hari', clamp((lt - .5) / .55), '#ffd23a', 56);
  if (lt > 1.55 && lt < 3.35) bigText(ctx, 540, 490, 'pendek banget!', clamp((lt - 1.55) / .55), '#ffffff', 86);
  if (lt >= 3.35) { bigText(ctx, 540, 490, 'bayangannya capek?', clamp((lt - 3.35) / .55), '#bfe3ff', 80); zzzFloat(ctx, 655, 1690, t, 52); floatQ(ctx, 190, 1080, 92, t); }
} });
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240, sun: [540, 345], sunR: 88 }, NOON));
  applyCam(ctx, cam, 1);
  longShadow(ctx, 245, 1725, 330, 1770, 80, .32);
  longShadow(ctx, 540, 1725, 645, 1763, 92, .46);
  const rays = clamp((lt - 1.6) / .8);
  if (rays > 0) { ctx.save(); ctx.globalAlpha = rays;
    lightRay(ctx, 462, 455, 462, 1640, t, 'rgba(255,214,64,.8)', 8);
    lightRay(ctx, 540, 445, 540, 1280, t + .3, 'rgba(255,214,64,.95)', 9);
    lightRay(ctx, 618, 455, 618, 1640, t + .6, 'rgba(255,214,64,.8)', 8);
    ctx.strokeStyle = '#e0392f'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(540, 1635); ctx.lineTo(612, 1635); ctx.lineTo(612, 1725); ctx.stroke(); ctx.restore(); }
  drawStick(ctx, C(DARMAN, { x: 245, y: 1725, s: 620, bob: Math.sin(t * 2.8) * .004, lean: .05, headTilt: -.12,
    arms: { L: [.3, -.12], R: { ik: [.4, -.85], bend: -1 } }, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'squint', look: [.55, -.85], mouth: 'flat', browUp: .7 } }));
  drawStick(ctx, C(TAO, { x: 540, y: 1725, s: 650, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.03,
    arms: { L: { ik: [-.44, -.92], bend: 1 }, R: { ik: [.44, -.92], bend: -1 } }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [0, -.8], mouth: 'grin', browUp: .9 } }));
  drawCat(ctx, 855, 1790, 138, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.8], tilt: Math.sin(t * 2) * .06 });
  if (lt > .45 && lt < 3.3) fitLabel(ctx, 540, 610, 'matahari tinggi', clamp((lt - .45) / .55), '#ffd23a', 56);
  if (lt >= 3.3) bigText(ctx, 540, 625, 'hampir tegak lurus', clamp((lt - 3.3) / .55), '#ffffff', 80);
  if (lt > 2.2) fitLabel(ctx, 795, 1010, 'bayangan pendek', clamp((lt - 2.2) / .55), '#7ee08a', 44);
} });
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012, 960);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 45);
  ctx.save(); rrect(ctx, 70, 420, 940, 1010, 34); ctx.clip();
  ctx.fillStyle = '#c9a068'; ctx.fillRect(70, 1240, 940, 190);
  ctx.fillStyle = '#69b854'; ctx.fillRect(70, 1240, 940, 26); ctx.restore();
  const head = [365, 812], feet = [365, 1240], tip = [915, 1278];
  longShadow(ctx, feet[0], feet[1], tip[0], tip[1], 95, .55);
  drawSun(ctx, 165, 650, 58, t, .9);
  lightRay(ctx, 205, 680, tip[0], tip[1], t, 'rgba(255,190,40,.75)', 8);
  lightTriangle(ctx, head[0], head[1], feet[0], feet[1], tip[0], tip[1], t, clamp((lt - .35) / .8));
  drawStick(ctx, C(TAO, { x: 365, y: 1240, s: 560, bob: Math.sin(t * 2.8) * .004, lean: .03, shadow: false,
    arms: { L: [.3, -.1], R: { ik: [.46, -.55], bend: -1 } }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.7, .35], mouth: 'smile', browUp: .7 } }));
  if (lt > 1.15) fitLabel(ctx, 560, 790, 'kepala', clamp((lt - 1.15) / .5), '#ffd23a', 46);
  if (lt > 2.45) fitLabel(ctx, 245, 1145, 'kaki', clamp((lt - 2.45) / .5), '#7ee08a', 46);
  if (lt > 3.45) fitLabel(ctx, 790, 1135, 'ujung bayangan', clamp((lt - 3.45) / .5), '#ffb26b', 46);
  if (lt > .3) bigText(ctx, 540, 315, 'bayangkan segitiga', clamp((lt - .3) / .55), '#ffd23a', 82);
  drawStick(ctx, C(DARMAN, { x: 205, y: 1780, s: 520, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: -.08,
    arms: { L: [.3, -.12], R: { ik: [.42, -.7], bend: -1 } }, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.65, -.65], mouth: 'o', browUp: 1 } }));
  drawCat(ctx, 855, 1795, 135, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.7], tilt: Math.sin(t * 1.9) * .07 });
} });
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .015);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240, sun: [145, 770], sunR: 80 }, DAWN));
  applyCam(ctx, cam, 1);
  const head = [455, 1235], feet = [455, 1725];
  const stretch = ease(clamp((lt - 2.6) / 1.7));
  const tipX = lerp(720, 1005, stretch), tipY = 1808;
  longShadow(ctx, feet[0], feet[1], tipX, tipY, 96, .46);
  lightTriangle(ctx, head[0], head[1], feet[0], feet[1], tipX, tipY, t, clamp((lt - 1.5) / .8));
  lightRay(ctx, 200, 800, tipX, tipY, t, 'rgba(255,214,64,.85)', 9);
  drawStick(ctx, C(TAO, { x: 455, y: 1725, s: 645, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.04,
    arms: { L: { ik: [-.44, -.8], bend: 1 }, R: { ik: [.46, -.4], bend: -1 } }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.65, .45], mouth: 'grin', browUp: .9 } }));
  drawStick(ctx, C(DARMAN, { x: 875, y: 1725, s: 600, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.05, headTilt: .08,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.6, .55], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[5] + 4.6]) } }));
  drawCat(ctx, 700, 1795, 130, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [.5, .5], tilt: Math.sin(t * 2) * .06 });
  if (lt > .3 && lt < 2.35) fitLabel(ctx, 540, 330, 'pagi & sore: matahari rendah', clamp((lt - .3) / .55), '#ffd23a', 52);
  if (lt >= 2.35 && lt < 4.15) bigText(ctx, 540, 345, 'cahaya datang miring', clamp((lt - 2.35) / .55), '#ffffff', 80);
  if (lt >= 4.15) bigText(ctx, 540, 345, 'bayangan tertarik panjang', clamp((lt - 4.15) / .55), '#ffd23a', 76);
} });
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240, sun: [900, 780], sunR: 82 }, DUSK));
  applyCam(ctx, cam, 1);
  const grow = ease(clamp((lt - .6) / 1.6));
  longShadow(ctx, 625, 1725, lerp(430, 105, grow), 1808, 98, .47);
  longShadow(ctx, 300, 1725, lerp(215, 70, grow), 1787, 82, .34);
  lightRay(ctx, 890, 840, 115, 1805, t, 'rgba(255,190,90,.6)', 8);
  drawStick(ctx, C(DARMAN, { x: 300, y: 1725, s: 640, bob: Math.sin(t * 2.8) * .004, lean: .06, headTilt: .1,
    arms: { L: [.3, -.12], R: { ik: [.46, -.35], bend: -1 } }, legs: { L: [.17, -.05], R: [.17, -.05] },
    face: lt > 2.5 ? { eyes: 'squint', look: [.6, .55], mouth: 'flat', browAng: .25 } : { eyes: 'wide', look: [.65, .55], mouth: 'o', browUp: 1.1 } }));
  drawStick(ctx, C(TAO, { x: 625, y: 1725, s: 640, flip: -1, bob: Math.abs(Math.sin(t * 4.2)) * .005, lean: -.05,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.6, .55], mouth: 'grin', browUp: .8 } }));
  drawCat(ctx, 885, 1793, 140, { pose: 'stand', t, flip: -1, eyes: lt > 2.5 ? 'wide' : 'open', mouth: lt > 2.5 ? 'o' : 'smile', look: [-.7, .3] });
  clockBadge(ctx, 155, 320, 17, clamp(lt / .6));
  if (lt > .45) fitLabel(ctx, 560, 320, 'sore hari', clamp((lt - .45) / .55), '#ffb26b', 56);
  if (lt > 1.7 && lt < 2.6) bigText(ctx, 540, 490, 'panjang lagi?!', clamp((lt - 1.7) / .55), '#ffffff', 88);
  if (lt >= 2.6) { bigText(ctx, 540, 490, 'bangun tidur?', clamp((lt - 2.6) / .55), '#bfe3ff', 84); zzzFloat(ctx, 150, 1740, t, 50); floatQ(ctx, 800, 1085, 88, t, '#ffb26b'); }
} });
SHOTS.push({ start: S[7], end: S[8], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  const k = ease(clamp((lt - .5) / 3.9));
  const sun = [lerp(690, 905, k), lerp(420, 800, k)];
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240, sun, sunR: 82 }, DUSK));
  applyCam(ctx, cam, 1);
  const tip = [lerp(395, 95, k), lerp(1770, 1808, k)];
  longShadow(ctx, 520, 1725, tip[0], tip[1], 96, .46);
  lightRay(ctx, sun[0] - 45, sun[1] + 40, tip[0], tip[1], t, 'rgba(255,200,90,.75)', 8);
  drawStick(ctx, C(TAO, { x: 520, y: 1725, s: 645, flip: -1, bob: Math.sin(t * 2.8) * .004, lean: -.04,
    arms: { L: [.3, -.1], R: { ik: [.46, -.88], bend: -1 } }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.7, -.55], mouth: 'grin', browUp: .9 } }));
  drawStick(ctx, C(DARMAN, { x: 255, y: 1725, s: 620, bob: Math.sin(t * 2.8) * .004, lean: .05, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: [.3, -.12] }, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.75, -.6], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[7] + 4.8]) } }));
  drawCat(ctx, 825, 1793, 136, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.5, -.6], tilt: Math.sin(t * 2) * .06 });
  if (lt > .45 && lt < 3.35) bigText(ctx, 460, 330, 'matahari turun lagi', clamp((lt - .45) / .55), '#ffb26b', 80);
  if (lt >= 3.35) bigText(ctx, 540, 330, 'bayangan memanjang!', clamp((lt - 3.35) / .55), '#ffd23a', 82);
  if (lt > 2.2 && lt < 3.35) fitLabel(ctx, 460, 490, 'sudut cahayanya miring lagi', clamp((lt - 2.2) / .55), '#ffffff', 48);
} });
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const PUNCH = 3.75;
  const cam = camBase(t, 1.03 + lt * .015);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240 }, DUSK));
  applyCam(ctx, cam, 1);
  sunArc(ctx, t, lt > PUNCH ? Math.floor((t * 1.6) % 3) : -1);
  longShadow(ctx, 385, 1725, 95, 1740, 92, .44);
  longShadow(ctx, 745, 1725, 1015, 1805, 88, .4);
  const joy = clamp((lt - PUNCH) / .7);
  drawStick(ctx, C(DARMAN, { x: 385, y: 1725, s: 650, bob: Math.abs(Math.sin(t * (lt > PUNCH ? 6 : 2.8))) * .007, lean: .05,
    arms: lt > PUNCH ? { L: [2.5, .3], R: [2.5, .3] } : { L: [.3, -.12], R: { ik: [.4, -.7], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: lt > PUNCH ? { eyes: 'happy', mouth: 'grin', browUp: 1 } : lt > 1.6 ? { eyes: 'wide', look: [.6, -.6], mouth: 'o', browUp: 1.1 } : { eyes: 'normal', look: [.5, -.4], mouth: 'flat', browUp: .8 },
    blush: lt > PUNCH }));
  drawStick(ctx, C(TAO, { x: 745, y: 1725, s: 630, flip: -1, bob: Math.abs(Math.sin(t * (lt > PUNCH ? 6.5 : 3))) * .007, lean: -.05,
    arms: lt > PUNCH ? { L: [2.45, .3], R: [2.45, .3] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] }, face: { eyes: 'happy', look: [-.55, -.4], mouth: 'grin', browUp: .9 }, blush: true }));
  drawCat(ctx, 565, 1797, 142, { pose: 'sit', t, eyes: lt > PUNCH ? 'wide' : 'open', mouth: lt > PUNCH ? 'o' : 'smile', look: [0, -.7], tilt: Math.sin(t * 2.1) * .06 });
  if (joy > 0) { sparkle(ctx, 250, 760, 26, .9); sparkle(ctx, 830, 720, 24, .85); sparkle(ctx, 540, 640, 20, .8); }
  if (lt > .85 && lt < PUNCH) fitLabel(ctx, 540, 300, 'bukan bayangannya yang capek', clamp((lt - .85) / .55), '#bfe3ff', 50);
  if (lt >= PUNCH) bigText(ctx, 540, 305, 'mataharinya pindah-pindah!', clamp((lt - PUNCH) / .55), '#ffd23a', 76);
} });
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  yardBG(ctx, t, cam, Object.assign({ groundY: 1240 }, DAWN));
  applyCam(ctx, cam, 1);
  sunArc(ctx, t);
  fitLabel(ctx, 150, 1005, 'pagi', clamp(lt / .6), '#ffd23a', 46);
  fitLabel(ctx, 930, 1005, 'sore', clamp((lt - .3) / .6), '#ffb26b', 46);
  longShadow(ctx, 320, 1725, 640, 1797, 90, .42);
  longShadow(ctx, 755, 1725, 435, 1797, 90, .42);
  drawStick(ctx, C(DARMAN, { x: 320, y: 1725, s: 645, bob: Math.abs(Math.sin(t * 4.6)) * .006, lean: .05,
    arms: { L: [2.5 + Math.sin(t * 7) * .18, .3], R: [.3, -.12] }, legs: { L: [.17, -.05], R: [.17, -.05] },
    face: { eyes: 'happy', look: [.4, -.5], mouth: 'grin', browUp: .9 } }));
  drawStick(ctx, C(TAO, { x: 755, y: 1725, s: 645, flip: -1, bob: Math.abs(Math.sin(t * 4.6 + 1.2)) * .006, lean: -.05,
    arms: { L: [2.5 + Math.sin(t * 7 + 1) * .18, .3], R: [.3, -.12] }, legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.4, -.5], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[9] + 5.2]) }, blush: true }));
  drawCat(ctx, 540, 1800, 148, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.7], tilt: Math.sin(t * 2.1) * .06 });
  sparkle(ctx, 250, 700, 24, .8); sparkle(ctx, 840, 680, 22, .75);
  if (lt > .75) bigText(ctx, 540, 300, 'pagi atau sore?', clamp((lt - .75) / .55), '#ffd23a', 86);
  if (lt > 2.7) fitLabel(ctx, 540, 455, 'tulis di komentar!', clamp((lt - 2.7) / .55), '#7ee08a', 58);
} });
