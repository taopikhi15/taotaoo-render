// ---------- Taotaoo: Kenapa Air Laut Asin? (EKSPERIMEN 40 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 40, 60fps (lib.js)
// Kemasan: Pak Darman salah paham garam ditumpah -> Tao membuktikan sungai+uap -> punchline ember.
const S = [0.15, 4.2, 11.0, 19.0, 27.0, 33.0, 36.2];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const idleLegs = { L: [.16, -.05], R: [.16, -.05] };

const SHOTS = [];
// 1 — HOOK tes mute: Pak Darman cicip air laut lalu meludah kaget, Tao pegang toples garam
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .03, 1060);
  beachBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const spitK = clamp((lt - 1.15) / .8);
  const recoil = clamp((lt - 1.15) / .35) * (1 - clamp((lt - 2.6) / 1.2) * .5);
  drawStick(ctx, C(DARMAN, {
    x: 335, y: 1735, s: 700, lean: -.1 * recoil, headTilt: -.16 * recoil,
    arms: { L: { ik: [-.36, -.3], bend: 1 }, R: { ik: [.3, -.66 + recoil * .3], bend: -1 } }, legs: idleLegs,
    face: lt < 1.15
      ? { eyes: 'half', look: [.5, .4], mouth: 'o', browUp: .3 }
      : { eyes: 'squint', look: [.7, .2], mouth: 'teeth', browAng: .55 },
  }));
  drawGlassWater(ctx, 335 + 700 * .3, 1735 - 700 * (.66 - recoil * .3) - 30, .95, -.5 * recoil);
  drawSpit(ctx, 450, 1735 - 700 * .72, t, spitK);
  if (spitK > .2) burst(ctx, 520, 1150, 66, 9, '#ffd23a', 3);
  drawStick(ctx, C(TAO, {
    x: 845, y: 1745, s: 620, lean: .03, headTilt: .1,
    arms: { L: { ik: [-.3, -.44], bend: 1 }, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.8, -.1], mouth: 'o', browUp: .9 },
  }));
  drawSaltJar(ctx, 845 - 620 * .3, 1745 - 620 * .44 - 26, .92, -.08);
  const k = clamp((lt - .3) / .45) * clamp((3.8 - lt) / .4);
  fitText(ctx, 'GARAM SEKARUNG?!', 540, 300, 104, '#ffd23a', 940, k);
} });
// 2 — sungai dari gunung mengalir ke laut, titik garam ikut
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .012, 1040);
  drawMountainRiver(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(TAO, {
    x: 255, y: 1790, s: 600, lean: .04, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.45, -.55], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.75, -.45], mouth: 'grin', browUp: .6 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 865, y: 1800, s: 580, lean: -.02, headTilt: .12,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.6, -.5], mouth: 'o', browUp: .8, blink: blinkAt(t, [S[1] + 4.4]) },
  }));
  if (lt > 1.2) labelTag(ctx, 540, 520, 'sungai membawanya', clamp((lt - 1.2) / .5), '#ffd23a', 56);
} });
// 3 — batuan terkikis air sungai, garam mineral larut ikut aliran
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012, 1060);
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d9f4fb', -300, 1050);
  applyCam(ctx, cam, .15); drawCloud(ctx, 220 + t * 5, 260, 92, 1); drawCloud(ctx, 800 + t * 4, 180, 72, 2);
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#69b854'; ctx.fillRect(-900, 1180, 2900, 500);
  drawBanana(ctx, 985, 1300, 1.0, t);
  drawBigRock(ctx, 470, 1080, 1.12, t);
  drawStream(ctx, t, 1400);
  // serpihan garam lepas dari batuan jatuh ke aliran
  for (let i = 0; i < 10; i++) {
    const p = ((t * .32 + i / 10) % 1);
    const x = 300 + (i * 67) % 420 + p * 130, y = 900 + p * 520;
    star5(ctx, x, y, 15, t * 2 + i, '#ffffff');
  }
  drawStick(ctx, C(TAO, {
    x: 905, y: 1335, s: 540, lean: .03, headTilt: -.1,
    arms: { L: { ik: [-.45, -.5], bend: 1 }, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'happy', look: [-.75, -.2], mouth: 'smile', browUp: .6 },
  }));
  if (lt > 1.4) labelTag(ctx, 470, 560, 'garam mineral larut', clamp((lt - 1.4) / .5), '#ffd23a', 54);
} });
// 4 — air laut menguap jadi awan/hujan, kristal garam tertinggal di laut
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .01, 1020);
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d9f4fb', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 855, 300, 105, t, 1);
  applyCam(ctx, cam, 1);
  // awan hujan kiri
  drawCloud(ctx, 300, 430, 130, 5);
  ctx.strokeStyle = 'rgba(90,170,230,.85)'; ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const bx = 150 + (i * 53) % 320, off = (i * 97) % 620;
    const y = 540 + ((off + t * 620) % 620);
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bx, y); ctx.lineTo(bx - 12, y + 44); ctx.stroke();
  }
  // panah uap naik dari laut ke awan
  for (let i = 0; i < 4; i++) {
    const p = ((t * .22 + i / 4) % 1);
    const x = 640 + i * 95 + Math.sin(t * 2 + i * 2) * 16, y = 1330 - p * 760;
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI) * .9;
    drawArrow(ctx, x, y + 70, x - 60, y - 60, '#ff8c2e', 22);
    ctx.restore();
  }
  drawSea(ctx, 1330, t, 2100);
  // kristal garam tertinggal berkilau di laut
  for (let i = 0; i < 9; i++) {
    const x = 130 + (i * 113) % 860, y = 1440 + (i * 71) % 300 + Math.sin(t * 2.2 + i) * 9;
    drawSaltCrystal(ctx, x, y, .62 + (i % 3) * .16, Math.sin(t + i) * .25);
    if (i % 3 === 0) sparkle(ctx, x + 52, y - 46, 20, .8);
  }
  if (lt > 1.2) labelTag(ctx, 540, 1010, 'garamnya tertinggal', clamp((lt - 1.2) / .5), '#ffd23a', 56);
} });
// 5 — jam pasir raksasa: terkumpul sangat lama
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012, 1040);
  beachBG(ctx, t, cam, { horizon: 1160, groundY: 1500 });
  applyCam(ctx, cam, 1);
  drawHourglass(ctx, 540, 900, 1.02, t, clamp(lt / 5.6));
  for (let i = 0; i < 7; i++) {
    const x = 190 + (i * 131) % 720, y = 1420 + (i * 59) % 190 + Math.sin(t * 2 + i) * 8;
    drawSaltCrystal(ctx, x, y, .55, Math.sin(t + i) * .2);
  }
  drawStick(ctx, C(TAO, {
    x: 215, y: 1810, s: 560, lean: .02, headTilt: -.18,
    arms: { L: POSE.hips.arms.L, R: { ik: [.42, -.7], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.55, -.85], mouth: 'smile', browUp: .8 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 875, y: 1815, s: 560, lean: -.02, headTilt: -.14,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.45, -.85], mouth: 'o', browUp: .9 },
  }));
  if (lt > 1.0) labelTag(ctx, 540, 330, 'sangat lama...', clamp((lt - 1.0) / .5), '#ffd23a', 58);
} });
// 6 — punchline: usaha garam dari ember vs jutaan tahun
SHOTS.push({ start: S[5], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .01, 1040);
  beachBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  const lift = easeOut(clamp(lt / .9));
  drawStick(ctx, C(DARMAN, {
    x: 400, y: 1745, s: 690, lean: -.03, headTilt: -.08,
    arms: { L: { ik: [-.34, -.4 - lift * .22], bend: 1 }, R: POSE.hips.arms.R }, legs: idleLegs,
    face: lt < 3.2
      ? { eyes: 'smug', look: [.4, -.3], mouth: 'grin', browUp: .6 }
      : { eyes: 'wide', look: [.8, -.2], mouth: 'o', browUp: 1 },
  }));
  drawEmber(ctx, 400 - 690 * .34, 1745 - 690 * (.4 + lift * .22) + 60, 1.0, 1);
  const laughK = clamp((lt - 3.2) / .5);
  drawStick(ctx, C(TAO, {
    x: 820, y: 1755, s: 620, bob: -Math.abs(Math.sin(lt * 7)) * .012 * laughK, lean: .04, headTilt: .12,
    arms: laughK > .4 ? { L: [.95, -2.1], R: [.95, -2.1] } : { L: POSE.hips.arms.L, R: { ik: [-.44, -.45], bend: 1 } },
    legs: idleLegs,
    face: laughK > .4
      ? { eyes: 'happy', look: [-.7, -.2], mouth: 'grin', browUp: .8 }
      : { eyes: 'half', look: [-.8, -.25], mouth: 'smirk', browAng: .2 },
  }));
  if (lt > 3.6) labelTag(ctx, 540, 480, 'jutaan tahun, Pak!', clamp((lt - 3.6) / .45), '#ffd23a', 60);
} });
