// ---------- Taotaoo: Anak Ayam yang Berani Menyeberang ----------
// S = start tiap line VO (audio/timing.json), TOTAL 54.5 dtk, 60fps (lib.js)
// Aman: parit kampung tenang, tidak ada kendaraan, tidak ada lompat nekat;
// solusi jembatan papan + langkah kecil. Geografi tetap di env5.js.
const S = [0.15, 4.6, 9.6, 14.0, 19.4, 24.6, 29.6, 35.2, 41.6, 47.4];
const TOTAL = 54.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const PLANK_Y = 1648, BANK_Y = 1745;
const walkLegs = (t, sp = 5.2, amp = .3) => ({
  L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12],
});
function scene(ctx, t, cam) { paritBG(ctx, t, cam); applyCam(ctx, cam, 1); }

const SHOTS = [];
// 1 — HOOK: anak ayam gemetar tepi kiri, induk menunggu tepi kanan
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  scene(ctx, t, cam);
  drawHen(ctx, 855, BANK_Y, 262, { t, flip: -1, mood: 'calm', look: [-.7, .45], wingOpen: .35, beakOpen: lt > 2.6 });
  drawChick(ctx, 330, BANK_Y, 195, { t, flip: 1, mood: 'scared', look: [.8, .35], flap: .7, beakOpen: lt > .3 && lt < 2.7 });
  if (lt > 1.0) labelTag(ctx, 330, 1470, 'ciap... ciap!', clamp((lt - 1.0) / .45), '#ffd23a', 50);
  const k = clamp((lt - .45) / .5) * clamp((4.15 - lt) / .45);
  fitText(ctx, 'ANAK AYAM TAKUT', 480, 285, 96, '#ffd23a', 800, k);
  fitText(ctx, 'MENYEBERANG?!', 480, 405, 96, '#fff', 760, k);
} });
// 2 — induk menenangkan, melarang lompat, sayap terbuka menyambut
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .016, 1040);
  scene(ctx, t, cam);
  const wo = clamp(lt / 1.2);
  drawHen(ctx, 845, BANK_Y, 268, { t, flip: -1, mood: 'calm', look: [-.75, .4], wingOpen: .3 + wo * .7, beakOpen: lt < 3.5 });
  drawChick(ctx, 335, BANK_Y, 195, { t, flip: 1, mood: lt > 3.4 ? 'determined' : 'scared', look: [.8, -.15], flap: lt < 3.4 ? .5 : .15 });
  drawHeart(ctx, 700, 1330 + Math.sin(t * 2.6) * 12, 30, clamp((lt - 1.4) / .6));
  drawHeart(ctx, 648, 1415 + Math.cos(t * 2.2) * 10, 21, clamp((lt - 2.0) / .6) * .9);
  if (lt > 3.0) labelTag(ctx, 540, 800, 'jangan lompat, ya', clamp((lt - 3.0) / .5), '#ffb7d5', 52);
} });
// 3 — Tao masuk dari kiri, jongkok menyapa anak ayam
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  scene(ctx, t, cam);
  drawHen(ctx, 855, BANK_Y, 262, { t, flip: -1, mood: 'calm', look: [-.7, .4], wingOpen: .55 });
  const wk = clamp(lt / 1.25), tx = lerp(-60, 185, easeOut(wk)), walking = wk < 1;
  drawStick(ctx, C(TAO, {
    x: tx, y: 1795, s: 625, bob: walking ? Math.abs(Math.sin(t * 6)) * .008 : Math.sin(t * 2.6) * .004,
    lean: walking ? .06 : .17, headTilt: walking ? 0 : .16,
    arms: walking
      ? { L: [.4 + Math.sin(t * 6) * .25, -.2], R: [.4 - Math.sin(t * 6) * .25, -.2] }
      : { L: { ik: [-.28, -.3], bend: 1 }, R: { ik: [.5, -.28], bend: -1 } },
    legs: walking ? walkLegs(t, 6, .34) : { L: [.32, -.5], R: [.32, -.5] },
    face: walking
      ? { eyes: 'normal', look: [.7, .3], mouth: 'flat', browUp: .5 }
      : { eyes: 'wide', look: [.8, .65], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[2] + 3.3]) },
  }));
  drawChick(ctx, 365, BANK_Y, 195, { t, flip: -1, mood: 'scared', look: [-.5, -.5], flap: .45, beakOpen: lt > 2.4 && lt < 3.0 });
  if (lt > 2.2) labelTag(ctx, 430, 820, 'gemetar...', clamp((lt - 2.2) / .5), '#ffd23a', 52);
} });
// 4 — anak ayam menjelaskan: kaki kecil, air jalan terus (daun hanyut)
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.08 + lt * .014, 1060);
  scene(ctx, t, cam);
  drawHen(ctx, 860, BANK_Y, 260, { t, flip: -1, mood: 'calm', look: [-.75, .45], wingOpen: .6 });
  drawStick(ctx, C(TAO, {
    x: 175, y: 1795, s: 615, bob: Math.sin(t * 2.6) * .004, lean: .17, headTilt: .16,
    arms: { L: { ik: [-.28, -.3], bend: 1 }, R: { ik: [.5, -.28], bend: -1 } },
    legs: { L: [.32, -.5], R: [.32, -.5] },
    face: { eyes: 'normal', look: [.85, .6], mouth: 'flat', browUp: .7 },
  }));
  const pecking = Math.max(0, Math.sin(lt * 2.2)) * clamp((lt - 2.2) / .8);
  drawChick(ctx, 368, BANK_Y, 200, { t, flip: 1, mood: 'scared', look: [.75, .6], flap: .55, beakOpen: lt < 3.8, hop: pecking * 6 });
  if (lt > 1.2 && lt < 3.4) labelTag(ctx, 405, 830, 'kakiku kecil...', clamp((lt - 1.2) / .45) * clamp((3.4 - lt) / .4), '#ffd23a', 50);
  if (lt > 3.5) labelTag(ctx, 540, 800, 'airnya jalan terus', clamp((lt - 3.5) / .45), '#bfe3ff', 50);
} });
// 5 — Pak Darman datang membawa papan di bahu
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  scene(ctx, t, cam);
  drawHen(ctx, 860, BANK_Y, 260, { t, flip: -1, mood: 'calm', look: [-.75, .35], wingOpen: .5 });
  const wk = clamp(lt / 1.9), dx = lerp(-90, 252, easeOut(wk)), walking = wk < 1;
  // papan di bahu, miring mengikuti langkah
  drawPlank(ctx, dx + 95, 1195 + (walking ? Math.abs(Math.sin(t * 5)) * 10 : 0), 560, 42, { ang: -.1 + Math.sin(t * 5) * .02 });
  drawStick(ctx, C(DARMAN, {
    x: dx, y: 1800, s: 635, bob: walking ? Math.abs(Math.sin(t * 5)) * .008 : Math.sin(t * 2.4) * .004,
    lean: walking ? .07 : .04, headTilt: -.08,
    arms: { L: { ik: [-.42, -.95], bend: 1 }, R: { ik: [.42, -.95], bend: -1 } },
    legs: walking ? walkLegs(t, 5, .3) : { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.75, .35], mouth: walking ? 'flat' : 'grin', browUp: .7 },
  }));
  drawStick(ctx, C(TAO, {
    x: 68, y: 1835, s: 520, bob: Math.sin(t * 2.8) * .004, lean: .08, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.55, -.6], bend: -1 } },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'happy', look: [.8, -.2], mouth: 'grin', browUp: .9 },
  }));
  drawChick(ctx, 375, BANK_Y, 195, { t, flip: -1, mood: lt > 3.2 ? 'determined' : 'scared', look: [-.6, -.6], flap: .5 });
  if (lt > 2.6) labelTag(ctx, 470, 795, 'jembatan papan!', clamp((lt - 2.6) / .5), '#ffd23a', 54);
} });
// 6 — papan dipasang, Tao memegang ujung kiri, Darman menahan batu tumpuan
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016, 1040);
  scene(ctx, t, cam);
  const drop = easeOut(clamp(lt / 1.15));
  const py = lerp(PLANK_Y - 190, PLANK_Y, drop);
  drawHen(ctx, 860, BANK_Y, 285, { t, flip: -1, mood: 'calm', look: [-.75, .4], wingOpen: .7 });
  drawPlankBridge(ctx, 300, 780, py, drop < 1 ? 0 : Math.sin((lt - 1.15) * 9) * 5 * Math.exp(-(lt - 1.15) * 2.2));
  drawStick(ctx, C(DARMAN, {
    x: 128, y: 1805, s: 595, bob: Math.sin(t * 2.4) * .004, lean: .2, headTilt: .14,
    arms: { L: { ik: [-.25, -.25], bend: 1 }, R: { ik: [.55, -.22], bend: -1 } },
    legs: { L: [.34, -.55], R: [.34, -.55] },
    face: { eyes: 'normal', look: [.85, .55], mouth: 'grin', browUp: .8 },
  }));
  drawStick(ctx, C(TAO, {
    x: 248, y: 1815, s: 560, bob: Math.sin(t * 2.6) * .004, lean: .22, headTilt: .18,
    arms: { L: { ik: [-.2, -.2], bend: 1 }, R: { ik: [.42, -.18], bend: -1 } },
    legs: { L: [.36, -.6], R: [.36, -.6] },
    face: { eyes: 'happy', look: [.6, .45], mouth: 'smile', browUp: .9 },
    blush: true,
  }));
  const cx = lerp(330, 355, clamp((lt - 2.4) / 1.6));
  drawChick(ctx, cx, BANK_Y, 195, { t, flip: 1, mood: 'determined', look: [.8, .3], flap: .25, walk: lt > 2.4, step: lt * .9 });
  if (lt > 1.5) labelTag(ctx, 520, 800, 'papannya kokoh', clamp((lt - 1.5) / .5), '#ffd23a', 52);
} });
// 7 — induk menyemangati, anak ayam naik ke ujung papan: langkah pertama
SHOTS.push({ start: S[6], end: 34.2, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.07 + lt * .016, 1060);
  scene(ctx, t, cam);
  drawPlankBridge(ctx, 300, 780, PLANK_Y, Math.sin(t * 3) * 2);
  drawHen(ctx, 855, BANK_Y, 266, { t, flip: -1, mood: 'calm', look: [-.8, .4], wingOpen: 1, beakOpen: lt < 3.4 });
  drawStick(ctx, C(TAO, {
    x: 215, y: 1810, s: 590, bob: Math.sin(t * 2.6) * .004, lean: .18, headTilt: .14,
    arms: { L: { ik: [-.25, -.25], bend: 1 }, R: { ik: [.5, -.3], bend: -1 } },
    legs: { L: [.34, -.55], R: [.34, -.55] },
    face: { eyes: 'happy', look: [.85, .5], mouth: 'smile', browUp: .9 },
    blush: true,
  }));
  drawStick(ctx, C(DARMAN, {
    x: 102, y: 1825, s: 530, bob: Math.sin(t * 2.4) * .004, lean: .06, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'normal', look: [.85, .4], mouth: 'smile', browUp: .7 },
  }));
  const k = clamp((lt - 2.9) / 1.3);
  const cx = lerp(355, 425, easeOut(k)), cy = lerp(BANK_Y, PLANK_Y, easeOut(k));
  drawChick(ctx, cx, cy, 195, { t, flip: 1, mood: 'determined', look: [.8, .25], flap: .6, walk: k > 0 && k < 1, step: lt * 1.1, hop: Math.sin(k * Math.PI) * 14 });
  if (lt > 1.0 && lt < 3.2) labelTag(ctx, 545, 800, 'satu langkah kecil dulu', clamp((lt - 1.0) / .45) * clamp((3.2 - lt) / .4), '#ffb7d5', 48);
  if (k >= 1) labelTag(ctx, 430, 1455, 'langkah pertama!', clamp((lt - 4.2) / .4), '#ffd23a', 48);
} });
// 8 — menyeberang pelan 1-2-3, sampai, dipeluk sayap induk
SHOTS.push({ start: 34.2, end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .012, 1050);
  scene(ctx, t, cam);
  const cx = kf(lt, [[0, 425], [1.7, 500], [2.6, 585], [3.5, 670], [4.6, 745], [7.4, 745]]);
  const sag = Math.sin(clamp((cx - 300) / 480) * Math.PI) * 9;
  drawPlankBridge(ctx, 300, 780, PLANK_Y, sag * .55);
  const arrived = lt > 4.6;
  drawHen(ctx, 858, BANK_Y, 268, { t, flip: -1, mood: 'happy', eyesHappy: arrived, look: [-.8, .45], wingOpen: 1, beakOpen: arrived && lt < 5.6 });
  drawStick(ctx, C(TAO, {
    x: 205, y: 1810, s: 590, bob: Math.sin(t * 2.6) * .004, lean: .15, headTilt: .1,
    arms: arrived
      ? { L: [2.4 + Math.sin(t * 8) * .25, .3], R: [2.4 - Math.sin(t * 8) * .25, .3] }
      : { L: { ik: [-.25, -.25], bend: 1 }, R: { ik: [.5, -.3], bend: -1 } },
    legs: { L: [.3, -.45], R: [.3, -.45] },
    face: { eyes: 'happy', look: [.85, .45], mouth: arrived ? 'grin' : 'smile', browUp: .95 },
    blush: true,
  }));
  drawStick(ctx, C(DARMAN, {
    x: 100, y: 1825, s: 530, bob: arrived ? Math.abs(Math.sin(t * 6)) * .01 : Math.sin(t * 2.4) * .004, lean: .06,
    arms: arrived
      ? { L: [2.3 + Math.sin(t * 7) * .2, .3], R: [2.3 - Math.sin(t * 7) * .2, .3] }
      : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'happy', look: [.85, .4], mouth: 'grin', browUp: .9 },
  }));
  const cy = arrived ? lerp(PLANK_Y, BANK_Y - 6, clamp((lt - 4.6) / .5)) : PLANK_Y + sag * .55;
  drawChick(ctx, cx, cy, 198, {
    t, flip: 1, mood: arrived ? 'happy' : 'determined', eyesHappy: arrived,
    look: [.8, .2], flap: arrived ? .9 : .55, walk: !arrived, step: lt * 1.05,
    beakOpen: lt > 1.0 && lt < 5.2, hop: arrived ? Math.abs(Math.sin((lt - 4.6) * 6)) * 16 * Math.exp(-(lt - 4.6) * 1.4) : 0,
  });
  const counts = [['1', 1.15], ['2', 2.05], ['3', 2.95]];
  for (const [num, at] of counts) {
    if (lt >= at && lt < at + 1.0) fitText(ctx, num, 540, 820, 92, '#ffd23a', 200, clamp((lt - at) / .3) * clamp((at + 1.0 - lt) / .25));
  }
  if (arrived) {
    drawHeart(ctx, 790, 1305 + Math.sin(t * 3) * 12, 34, clamp((lt - 4.8) / .5));
    drawHeart(ctx, 715, 1395 + Math.cos(t * 2.6) * 10, 24, clamp((lt - 5.2) / .5));
    sparkle(ctx, 660, 1240, 26, .8); sparkle(ctx, 905, 1180, 22, .7);
    if (lt > 5.4) labelTag(ctx, 610, 800, 'aku sampai!', clamp((lt - 5.4) / .45), '#ffd23a', 56);
  }
} });
// 9 — kalimat kunci Pak Darman, anak ayam aman di bawah sayap induk, Miko nonton
SHOTS.push({ start: S[8], end: S[9], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  scene(ctx, t, cam);
  drawPlankBridge(ctx, 300, 780, PLANK_Y, Math.sin(t * 2.6) * 2);
  drawHen(ctx, 855, BANK_Y, 268, { t, flip: -1, mood: 'happy', eyesHappy: true, look: [-.6, .5], wingOpen: .85 });
  drawChick(ctx, 735, BANK_Y - 4, 198, { t, flip: 1, mood: 'happy', eyesHappy: true, look: [-.4, -.3], flap: .3, hop: Math.abs(Math.sin(t * 3.4)) * 8 });
  drawHeart(ctx, 795, 1310 + Math.sin(t * 2.8) * 11, 30, .95);
  drawStick(ctx, C(DARMAN, {
    x: 185, y: 1805, s: 625, bob: Math.sin(t * 2.4) * .004, lean: .05, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.62, -.72], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.8, .25], mouth: 'grin', browUp: .85 },
  }));
  drawStick(ctx, C(TAO, {
    x: 330, y: 1820, s: 555, bob: Math.sin(t * 2.6) * .004, lean: .07, headTilt: -.08,
    arms: { L: { ik: [-.3, -.35], bend: 1 }, R: { ik: [.3, -.35], bend: -1 } },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'happy', look: [.8, .3], mouth: 'smile', browUp: .9 },
    blush: true,
  }));
  drawCat(ctx, 95, 1815, 118, { pose: 'sit', t, flip: 1, eyes: 'open', mouth: 'smile', look: [.7, -.2] });
  if (lt > 3.3) fitText(ctx, 'langkah kecil, bukan lompat nekat', 520, 790, 58, '#ffd23a', 830, clamp((lt - 3.3) / .55));
} });
// 10 — punchline: anak ayam bolak-balik papan ngajak balapan, CTA
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .018);
  scene(ctx, t, cam);
  const runK = clamp(lt / 3.1);
  const phase = (lt * .62) % 2;
  const goingRight = phase < 1;
  const rx = goingRight ? lerp(360, 725, phase) : lerp(725, 360, phase - 1);
  const sag = Math.sin(clamp((rx - 300) / 480) * Math.PI) * 8;
  drawPlankBridge(ctx, 300, 780, PLANK_Y, runK < 1 ? sag * .6 : Math.sin(t * 3) * 2);
  drawHen(ctx, 868, BANK_Y, 262, { t, flip: -1, mood: 'happy', eyesHappy: lt > 2.2, look: [-.75, .45], wingOpen: .8, beakOpen: lt > 1.4 && lt < 2.0 });
  const laugh = Math.abs(Math.sin(t * 7.5)) * .011;
  drawStick(ctx, C(TAO, {
    x: 205, y: 1810, s: 600, bob: laugh, lean: .1, headTilt: -.12,
    arms: { L: { ik: [-.34, -.42], bend: 1 }, R: { ik: [.34, -.42], bend: -1 } },
    legs: { L: [.22, -.08], R: [.22, -.08] },
    face: { eyes: 'happy', look: [.7, .35], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  drawStick(ctx, C(DARMAN, {
    x: 82, y: 1830, s: 535, bob: Math.sin(t * 2.2) * .005, lean: -.05, headTilt: Math.sin(t * 3.2) * .14,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: lt > 1.2 ? 'spiral' : 'wide', look: [.8, .4], mouth: 'o', browUp: 1 },
  }));
  drawCat(ctx, 300, 1835, 105, { pose: 'sit', t, flip: 1, eyes: 'open', mouth: 'smile', look: [.7, -.3] });
  if (runK < 1) {
    ctx.save(); ctx.globalAlpha = .55; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const yy = PLANK_Y - 120 + i * 42, dir = goingRight ? -1 : 1;
      line(ctx, rx + dir * 105, yy, rx + dir * (175 + i * 26), yy, 9, '#ffffff');
    }
    ctx.restore();
    drawChick(ctx, rx, PLANK_Y + sag * .6, 198, {
      t, flip: goingRight ? 1 : -1, mood: 'happy', look: [.8, 0], flap: 1,
      walk: true, step: lt * 2.6, beakOpen: true, hop: Math.abs(Math.sin(lt * 13)) * 15,
    });
  } else {
    drawChick(ctx, 735, BANK_Y - 4, 198, { t, flip: -1, mood: 'happy', eyesHappy: true, look: [-.6, -.2], flap: .8, beakOpen: lt < 3.9, hop: Math.abs(Math.sin(t * 5)) * 13 });
    drawHeart(ctx, 800, 1305 + Math.sin(t * 3) * 11, 30, .95);
  }
  if (lt > 1.5 && lt < 3.4) fitText(ctx, 'ngajak balapan!', 500, 800, 62, '#ffb03a', 720, clamp((lt - 1.5) / .45) * clamp((3.4 - lt) / .4));
  const cta = clamp((lt - 3.55) / .55);
  if (cta > 0) {
    fitText(ctx, 'Follow Taotaoo', 490, 300, 84, '#fff', 760, cta);
    fitText(ctx, 'buat cerita berikutnya!', 490, 402, 60, '#ffd23a', 780, cta);
  }
} });
