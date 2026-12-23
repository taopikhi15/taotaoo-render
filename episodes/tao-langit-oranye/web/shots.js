// ---------- Taotaoo: Kenapa Langit Sore Oranye? ----------
// S = start tiap line VO (audio/timing.json)
// kata kunci: oranye semua 3.73 | ngantuk 7.97 | tetap sama 12.02 | perjalanan 13.94
// campuran 17.19 | atmosfer 25.55 | panjang 27.05 | tersebar 30.45 | oranye 35.99
// biru? 41.56 | pendek 43.58 | segala arah 45.01 | ketinggalan 52.31 | komentar 57.47
const S = [0.15, 5.244, 9.964, 15.981, 21.556, 28.271, 33.865, 39.239, 42.703, 48.355, 54.553];
const TOTAL = 59.588;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
// presenter Tao kecil di panel sains (pola episode sendok logam)
const presenter = (ctx, t, happy = false) => drawStick(ctx, C(TAO, {
  x: 185, y: 1805, s: 540, bob: Math.sin(t * 2.8) * .004, lean: .06,
  arms: { L: [.3, -.1], R: { ik: [.44, -.62], bend: -1 } },
  legs: { L: [.18, -.05], R: [.18, -.05] },
  face: happy
    ? { eyes: 'happy', look: [.7, -.55], mouth: 'grin', browUp: .8 }
    : { eyes: 'normal', look: [.7, -.5], mouth: 'smile', browUp: .6 },
}));

const SHOTS = [];
// 1 — HOOK sore: langit oranye besar, Pak Darman menunjuk kaget
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  sunsetBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const wow = clamp((lt - .7) / .5);
  drawStick(ctx, C(DARMAN, {
    x: 295, y: 1760, s: 645, bob: Math.abs(Math.sin(t * 5)) * .006 * wow, lean: .07, headTilt: -.1,
    arms: { L: [.3, -.12], R: { ik: [.42, -.8], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: { eyes: 'wide', look: [.75, -.65], mouth: 'o', browUp: 1.2 },
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1760, s: 620, flip: -1, bob: Math.abs(Math.sin(t * 4.4 + 1)) * .006 * wow, lean: -.05, headTilt: .08,
    arms: wow > .4 ? { L: [2.45, .3], R: [2.45, .3] } : { L: [.3, -.1], R: [.3, -.1] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [-.55, -.7], mouth: 'o', browUp: 1.1, blink: blinkAt(t, [4.5]) },
  }));
  drawCat(ctx, 560, 1850, 148, { pose: 'sit', t, eyes: 'wide', mouth: 'o', look: [.5, -.8], tilt: Math.sin(t * 1.9) * .06 });
  sparkle(ctx, 700, 830, 26, .8); sparkle(ctx, 905, 960, 20, .7); sparkle(ctx, 480, 900, 18, .65);
  if (lt > .55 && lt < 3.3) fitLabel(ctx, 540, 330, 'langit sore ini...', clamp((lt - .55) / .55), '#ffd9a0', 54);
  if (lt > 3.35) bigText(ctx, 540, 345, 'oranye semua?!', clamp((lt - 3.35) / .55), '#ffb347', 92);
} });
// 2 — Pak Darman mengira matahari capek/ngantuk mau tidur
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  sunsetBG(ctx, t, cam, { groundY: 1240, sunX: 760, sunY: 950, sunR: 145 });
  applyCam(ctx, cam, 1);
  const yawn = clamp((lt - 1.9) / .6) * (1 - clamp((lt - 3.9) / .6));
  drawStick(ctx, C(DARMAN, {
    x: 330, y: 1760, s: 645, bob: Math.sin(t * 2.6) * .005, lean: .06 + yawn * .05, headTilt: .1 + yawn * .12,
    arms: { L: [.3, -.12], R: { ik: [.3, -.62 - yawn * .14], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: yawn > .35
      ? { eyes: 'squint', look: [.4, -.3], mouth: 'o', browUp: .4 }
      : { eyes: 'normal', look: [.7, -.55], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[1] + 1.2]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 840, y: 1760, s: 615, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04, headTilt: -.12,
    arms: { L: [lerp(.3, 1.55, clamp(lt / .8)), -.5], R: [lerp(.3, 1.55, clamp(lt / .8)), -.5] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.65, -.45], mouth: 'smirk', browUp: .8 },
  }));
  drawCat(ctx, 600, 1855, 142, { pose: 'sleep', t, eyes: 'closed', mouth: 'smile', zzz: true });
  // gelembung pikiran: matahari ngantuk
  const think = clamp((lt - .75) / .6);
  if (think > 0) {
    thoughtBubble(ctx, 272, 565, 132, think);
    ctx.save(); ctx.globalAlpha = clamp(think * 2.5);
    sunFace(ctx, 262, 572, 80, t, 'sleepy');
    ctx.restore();
  }
  if (lt > 1.15 && lt < 2.5) fitLabel(ctx, 700, 345, 'mataharinya capek?', clamp((lt - 1.15) / .55), '#ffd9a0', 52);
  if (lt > 2.55) bigText(ctx, 680, 345, 'udah ngantuk?!', clamp((lt - 2.55) / .55), '#bfe3ff', 84);
} });
// 3 — Tao: mataharinya tetap sama, yang berubah perjalanan cahayanya
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  sunsetBG(ctx, t, cam, { groundY: 1240, sunX: 775, sunY: 960, sunR: 138 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 270, y: 1760, s: 630, bob: Math.sin(t * 2.8) * .004, lean: .05, headTilt: .12,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.75, -.4], mouth: 'flat', browUp: .9, blink: blinkAt(t, [S[2] + 4.6]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 805, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.06, headTilt: -.05,
    arms: { L: [.3, -.1], R: { ik: [.46, -.72], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.65, -.45], mouth: 'grin', browUp: .8 },
    blush: lt < 1.2,
  }));
  drawCat(ctx, 545, 1855, 142, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.6, -.6], tilt: Math.sin(t * 1.9) * .07 });
  // matahari segar + berkas cahaya melengkung ke mata
  const pop = easeOut(clamp((lt - 1.15) / .6));
  if (pop > 0) {
    ctx.save(); ctx.translate(235, 495); ctx.scale(pop, pop); ctx.translate(-235, -495);
    sunFace(ctx, 235, 495, 98, t, 'awake');
    ctx.restore();
    const ray = clamp((lt - 3.55) / .9);
    if (ray > 0) {
      ctx.save(); ctx.globalAlpha = ray;
      ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.setLineDash([4, 30]);
      ctx.lineDashOffset = -t * 190;
      ctx.beginPath(); ctx.moveTo(338, 538);
      ctx.quadraticCurveTo(620, 690, 752, 1078);
      ctx.stroke(); ctx.setLineDash([]);
      ctx.restore();
      sparkle(ctx, 610, 760, 22, ray * .9);
    }
  }
  if (lt > 1.95 && lt < 3.85) fitLabel(ctx, 620, 345, 'mataharinya tetap sama', clamp((lt - 1.95) / .55), '#7ee08a', 52);
  if (lt > 3.9) bigText(ctx, 540, 345, 'perjalanan cahayanya!', clamp((lt - 3.9) / .55), '#ffd23a', 78);
} });
// 4 — cahaya matahari = campuran banyak warna (spektrum prisma)
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 275);
  spectrumFan(ctx, t, clamp(lt / 3.4));
  if (lt > .45 && lt < 1.6) fitLabel(ctx, 540, 325, 'cahaya matahari itu...', clamp((lt - .45) / .55), '#ffd9a0', 54);
  if (lt > 1.65) bigText(ctx, 540, 330, 'campuran banyak warna!', clamp((lt - 1.65) / .55), '#ffd23a', 76);
  presenter(ctx, t);
} });
// 5 — CROSS-SECTION sore: matahari rendah, cahaya menempuh atmosfer jauh lebih panjang
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 265, true);
  atmoSore(ctx, t, clamp(lt / 4.6), 'path');
  if (lt > .55 && lt < 3.8) fitLabel(ctx, 540, 325, 'sore: matahari rendah', clamp((lt - .55) / .55), '#ffb347', 54);
  if (lt > 3.85 && lt < 5.3) fitLabel(ctx, 540, 325, 'lapisan udara = atmosfer', clamp((lt - 3.85) / .55), '#bfe3ff', 54);
  if (lt > 5.35) bigText(ctx, 540, 330, 'jalannya panjang!', clamp((lt - 5.35) / .55), '#ffd23a', 84);
  presenter(ctx, t);
} });
// 6 — biru tersebar ke mana-mana (hamburan Rayleigh), hampir habis di jalan
SHOTS.push({ start: S[5], end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 255, true);
  atmoSore(ctx, t, clamp(lt / 3.2), 'scatter');
  if (lt > .6 && lt < 2.0) fitLabel(ctx, 540, 325, 'di perjalanan panjang itu...', clamp((lt - .6) / .55), '#ffd9a0', 52);
  if (lt > 2.05) bigText(ctx, 540, 330, 'biru tersebar!', clamp((lt - 2.05) / .55), '#7ec8ff', 88);
  if (lt > 3.15 && lt < 4.45) fitLabel(ctx, 540, 478, 'hamburan Rayleigh', clamp((lt - 3.15) / .55), '#bfe3ff', 54);
  if (lt > 4.5) fitLabel(ctx, 540, 478, 'hampir habis di jalan', clamp((lt - 4.5) / .55), '#ffd23a', 54);
  presenter(ctx, t);
} });
// 7 — yang sampai ke mata tinggal oranye + merah: langit sore oranye
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .018);
  sunsetBG(ctx, t, cam, { groundY: 1240, sunX: 630, sunY: 905, sunR: 185 });
  applyCam(ctx, cam, 1);
  // berkas oranye dari matahari ke arah tokoh
  const ray = clamp((lt - .5) / .8);
  if (ray > 0) {
    ctx.save(); ctx.globalAlpha = ray * .22; ctx.globalCompositeOperation = 'lighter';
    for (const [tx, ty] of [[300, 1180], [790, 1180], [545, 1560]]) {
      const g = ctx.createLinearGradient(630, 905, tx, ty);
      g.addColorStop(0, 'rgba(255,170,70,.85)'); g.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.strokeStyle = g; ctx.lineWidth = 22; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(630, 905); ctx.lineTo(tx, ty); ctx.stroke();
    }
    ctx.restore();
  }
  const wow = clamp((lt - 1.9) / .6);
  drawStick(ctx, C(DARMAN, {
    x: 290, y: 1760, s: 645, bob: Math.abs(Math.sin(t * (lt > 2 ? 6 : 3))) * .007, lean: .06, headTilt: -.08,
    arms: lt > 2 ? { L: [2.5, .3], R: [2.5, .3] } : { L: [.3, -.12], R: { ik: [.42, -.75], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: { eyes: 'happy', look: [.55, -.65], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  drawStick(ctx, C(TAO, {
    x: 800, y: 1760, s: 630, flip: -1, bob: Math.abs(Math.sin(t * (lt > 2 ? 6.4 : 3) + 1)) * .007, lean: -.05, headTilt: .06,
    arms: lt > 2 ? { L: [2.5, .3], R: [2.5, .3] } : { L: [.3, -.1], R: { ik: [.44, -.7], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.5, -.65], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawCat(ctx, 545, 1855, 148, { pose: 'sit', t, eyes: lt > 2 ? 'wide' : 'open', mouth: lt > 2 ? 'o' : 'smile', look: [0, -.85], tilt: Math.sin(t * 2) * .05 });
  sparkle(ctx, 350, 820, 24, .85); sparkle(ctx, 735, 800, 22, .8); sparkle(ctx, 540, 700, 20, .75);
  if (lt > .55 && lt < 2.0) fitLabel(ctx, 540, 330, 'yang sampai ke mata kita...', clamp((lt - .55) / .55), '#ffd9a0', 52);
  if (lt > 2.05) bigText(ctx, 540, 345, 'tinggal oranye!', clamp((lt - 2.05) / .55), '#ffb347', 92);
  if (lt > 3.6) fitLabel(ctx, 540, 500, 'oranye + merah', clamp((lt - 3.6) / .55), '#ff9a6a', 56);
} });
// 8 — Pak Darman: terus kenapa siang langitnya biru? (kontras siang)
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const shrug = clamp(lt / .8);
  drawStick(ctx, C(DARMAN, {
    x: 330, y: 1760, s: 645, bob: Math.sin(t * 2.8) * .005, lean: Math.sin(t * 1.8) * .04, headTilt: .14,
    arms: { L: [lerp(.3, 1.6, shrug), -.5], R: [lerp(.3, 1.6, shrug), -.5] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.65, -.55], mouth: 'flat', browUp: 1, blink: blinkAt(t, [S[7] + 2.7]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 825, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.6) * .004, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [-.6, -.4], mouth: 'smirk', browUp: .6 },
  }));
  drawCat(ctx, 580, 1855, 142, { pose: 'sit', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.6], tilt: Math.sin(t * 1.9) * .09 });
  floatQ(ctx, 210, 1065, 104, t);
  floatQ(ctx, 480, 1005, 80, t + 1.3, '#2f8fd0');
  floatQ(ctx, 645, 1010, 66, t + 2.1, '#7ee08a');
  if (lt > 1.55) bigText(ctx, 540, 345, 'siang kok biru?', clamp((lt - 1.55) / .55), '#2f8fd0', 90);
} });
// 9 — CROSS-SECTION siang: jalan pendek, biru tersebar segala arah = langit biru
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.01 + lt * .012);
  applyCam(ctx, cam, 1);
  sciencePanel(ctx, t, 205);
  atmoSiang(ctx, t, clamp(lt / 3.0));
  if (lt > .75 && lt < 2.2) fitLabel(ctx, 540, 325, 'siang: jalannya pendek', clamp((lt - .75) / .55), '#2f8fd0', 54);
  if (lt > 2.25) bigText(ctx, 540, 330, 'biru ke segala arah!', clamp((lt - 2.25) / .55), '#2f8fd0', 80);
  if (lt > 3.75) fitLabel(ctx, 540, 478, 'langit kelihatan biru', clamp((lt - 3.75) / .55), '#bfe3ff', 54);
  presenter(ctx, t, lt > 3.75);
} });
// 10 — PUNCHLINE: bukan mataharinya ngantuk, birunya ketinggalan di jalan
SHOTS.push({ start: S[9], end: S[10], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .015);
  sunsetBG(ctx, t, cam, { groundY: 1240, sunX: 780, sunY: 965, sunR: 140 });
  applyCam(ctx, cam, 1);
  const sheep = clamp((lt - 3.95) / .7);
  drawStick(ctx, C(DARMAN, {
    x: 385, y: 1770, s: 650, bob: Math.sin(t * 2.8) * .004, lean: .07, headTilt: sheep * .12,
    arms: { L: sheep > .4 ? { ik: [-.3, -.42], bend: 1 } : [.3, -.12], R: { ik: [.36, -.72], bend: -1 } },
    legs: { L: [.17, -.05], R: [.17, -.05] },
    face: sheep > .4
      ? { eyes: 'happy', look: [.4, -.4], mouth: 'smirk', browUp: .7 }
      : lt > 2.1
        ? { eyes: 'wide', look: [.7, -.6], mouth: 'o', browUp: 1.2 }
        : { eyes: 'normal', look: [.65, -.5], mouth: 'flat', browUp: .8 },
    blush: sheep > .4,
  }));
  drawStick(ctx, C(TAO, {
    x: 845, y: 1760, s: 610, flip: -1, bob: Math.abs(Math.sin(t * (lt > 3.95 ? 6.5 : 3))) * .007, lean: -.06,
    arms: lt > 3.95 ? { L: [2.45, .3], R: [2.45, .3] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.19, -.05], R: [.19, -.05] },
    face: { eyes: 'happy', look: [-.6, -.5], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawCat(ctx, 640, 1855, 145, { pose: 'sit', t, eyes: lt > 3.95 ? 'wide' : 'open', mouth: lt > 3.95 ? 'o' : 'smile', look: [-.7, -.55], tilt: Math.sin(t * 1.9) * .05 });
  // titik biru ketinggalan bawa koper, melambai dari jalan
  const inK = clamp((lt - 3.3) / .8);
  if (inK > 0) {
    ctx.save(); ctx.globalAlpha = inK;
    blueStraggler(ctx, 178, 1595, 105, t, 1);
    blueStraggler(ctx, 292, 1705, 80, t, 2);
    ctx.restore();
  }
  if (lt > 2.15 && lt < 3.9) fitLabel(ctx, 540, 345, 'bukan mataharinya yang ngantuk', clamp((lt - 2.15) / .55), '#bfe3ff', 50);
  if (lt > 3.95) {
    sparkle(ctx, 180, 1420, 24, .9); sparkle(ctx, 320, 1500, 19, .75);
    bigText(ctx, 540, 345, 'birunya ketinggalan!', clamp((lt - 3.95) / .55), '#7ec8ff', 84);
  }
} });
// 11 — CTA komentar: langit soremu warna apa?
SHOTS.push({ start: S[10], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  sunsetBG(ctx, t, cam, { groundY: 1240, sunX: 630, sunY: 915, sunR: 175 });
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
    face: { eyes: 'happy', look: [-.5, -.5], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[10] + 4.4]) },
    blush: true,
  }));
  drawCat(ctx, 540, 1855, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.7], tilt: Math.sin(t * 2.1) * .06 });
  blueStraggler(ctx, 118, 1645, 78, t, 3);
  sparkle(ctx, 240, 760, 24, .8); sparkle(ctx, 850, 720, 22, .75); sparkle(ctx, 540, 640, 20, .7);
  if (lt > 1.45) bigText(ctx, 540, 335, 'langit soremu warna apa?', clamp((lt - 1.45) / .55), '#ffd23a', 78);
  if (lt > 2.85) fitLabel(ctx, 540, 492, 'tulis di komentar!', clamp((lt - 2.85) / .55), '#7ee08a', 58);
} });
