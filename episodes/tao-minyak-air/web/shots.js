// ---------- Taotaoo: Kenapa Minyak Nggak Mau Nyampur Air? (EKSPERIMEN 40 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 40, 60fps (lib.js)
// Kemasan: Pak Darman ngocok botol tetap pisah -> Tao membuktikan lapis+pewarna -> punchline beda geng.
const S = [0.15, 4.6, 11.2, 18.0, 24.8, 31.6, 35.4];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const idleLegs = { L: [.16, -.05], R: [.16, -.05] };

const SHOTS = [];
// 1 — HOOK tes mute: Pak Darman ngocok botol minyak+air keras, ditaruh di meja, lapis pisah lagi
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .03, 1060);
  kampungBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1420, 980);
  const shaking = lt < 2.3;
  const shakeX = shaking ? Math.sin(lt * 26) * 26 : 0;
  const shakeR = shaking ? Math.sin(lt * 26 + 1) * .16 : 0;
  const sep = shaking ? .15 : clamp(.15 + (lt - 2.3) / 1.5 * .85);
  drawStick(ctx, C(DARMAN, {
    x: 320, y: 1760, s: 690, lean: shaking ? Math.sin(lt * 26) * .05 : -.04, headTilt: shaking ? .1 : -.14,
    arms: shaking
      ? { L: { ik: [.34, -.72], bend: -1 }, R: { ik: [.42, -.6], bend: -1 } }
      : { L: POSE.hips.arms.L, R: { ik: [.4, -.5], bend: -1 } },
    legs: idleLegs,
    face: shaking
      ? { eyes: 'squint', look: [.6, -.4], mouth: 'teeth', browAng: .6 }
      : { eyes: 'wide', look: [.65, -.25], mouth: 'o', browUp: .95 },
  }));
  if (shaking) drawOilBottle(ctx, 320 + 690 * .38 + shakeX, 1760 - 690 * .66 + 190, 430, { sep, rot: shakeR, t });
  else drawOilBottle(ctx, 585, 1420 - 52, 470, { sep, t });
  if (!shaking && sep > .8) burst(ctx, 585, 1010, 62, 9, '#ffd23a', 3);
  drawStick(ctx, C(TAO, {
    x: 865, y: 1770, s: 610, lean: .03, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.75, -.3], mouth: 'o', browUp: .85, blink: blinkAt(t, [3.4]) },
  }));
  const k = clamp((lt - .3) / .45) * clamp((4.3 - lt) / .4);
  fitText(ctx, 'PISAH LAGI?!', 540, 300, 112, '#ffd23a', 940, k);
} });
// 2 — Tao jelaskan: botol besar di meja, lapis minyak kuning di atas, air biru di bawah
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012, 1040);
  kampungBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1460, 1020);
  drawOilBottle(ctx, 540, 1460 - 52, 640, { sep: 1, t });
  drawStick(ctx, C(TAO, {
    x: 215, y: 1790, s: 600, lean: .04, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.62], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.75, -.45], mouth: 'grin', browUp: .6 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 880, y: 1800, s: 580, lean: -.02, headTilt: .14,
    arms: { L: { ik: [-.3, -.95], bend: 1 }, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'half', look: [-.6, -.4], mouth: 'o', browUp: .7, blink: blinkAt(t, [S[1] + 3.2]) },
  }));
  if (lt > 1.2) labelTag(ctx, 540, 430, 'minyak di atas', clamp((lt - 1.2) / .5), '#f7c948', 56);
  if (lt > 3.0) labelTag(ctx, 540, 1235, 'air di bawah', clamp((lt - 3.0) / .5), '#7ec8ee', 56);
} });
// 3 — molekul: butir air biru saling menarik rapat, butir minyak kuning menjauh ke atas
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .01, 1020);
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d9f4fb', -300, 1050);
  applyCam(ctx, cam, 1);
  rrect(ctx, 150, 360, 780, 980, 60); fillStroke(ctx, 'rgba(225,246,255,.92)', 8);
  ctx.save(); rrect(ctx, 150, 360, 780, 980, 60); ctx.clip();
  ctx.fillStyle = '#f7c948'; ctx.fillRect(150, 360, 780, 400);
  ctx.fillStyle = '#3f9be0'; ctx.fillRect(150, 760, 780, 580);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(150, 360, 200, 980);
  const R1 = rng(5);
  for (let i = 0; i < 12; i++) {
    const bx = 240 + R1() * 600, by = 450 + R1() * 240 + Math.sin(t * 2 + i * 2.4) * 12;
    circle(ctx, bx, by, 42); fillStroke(ctx, '#f2a81d', 6);
    circle(ctx, bx - 13, by - 13, 11); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  }
  const pts = [];
  const R2 = rng(9);
  for (let i = 0; i < 16; i++) {
    const bx = 260 + (i % 4) * 175 + (R2() - .5) * 50 + Math.sin(t * 2.4 + i * 1.7) * 9;
    const by = 870 + Math.floor(i / 4) * 125 + (R2() - .5) * 36 + Math.cos(t * 2.1 + i) * 8;
    pts.push([bx, by]);
  }
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
    const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
    if (d < 205) { ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke(); }
  }
  for (const [bx, by] of pts) {
    circle(ctx, bx, by, 40); fillStroke(ctx, '#2a7ab8', 6);
    circle(ctx, bx - 12, by - 12, 11); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  }
  ctx.restore();
  if (lt > 1.2) labelTag(ctx, 540, 300, 'air saling menarik', clamp((lt - 1.2) / .5), '#7ec8ee', 56);
  if (lt > 3.4) labelTag(ctx, 540, 1435, 'minyak menghindar', clamp((lt - 3.4) / .5), '#f7c948', 56);
} });
// 4 — didiamkan: butir minyak naik bergabung, lapis atas makin jelas
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012, 1040);
  kampungBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1460, 1020);
  const rise = clamp(lt / 5.2);
  drawOilBottle(ctx, 540, 1460 - 52, 660, { sep: clamp(.35 + rise * .65), rise, t });
  for (let i = 0; i < 3; i++) {
    const p = ((t * .3 + i / 3) % 1);
    ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI);
    drawArrow(ctx, 830, 1300 - p * 420, 830, 1210 - p * 420, '#f2a81d', 24);
    ctx.restore();
  }
  drawStick(ctx, C(TAO, {
    x: 210, y: 1790, s: 600, lean: .03, headTilt: -.12,
    arms: { L: POSE.hips.arms.L, R: { ik: [.44, -.78], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, -.6], mouth: 'smile', browUp: .7 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1800, s: 560, lean: -.02, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.55, -.55], mouth: 'o', browUp: .9, blink: blinkAt(t, [S[3] + 4.6]) },
  }));
  if (lt > 1.4) labelTag(ctx, 540, 400, 'minyak lebih ringan', clamp((lt - 1.4) / .5), '#f7c948', 54);
} });
// 5 — tetes pewarna air tenggelam melewati minyak, menyebar di lapis air
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012, 1040);
  kampungBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1480, 1020);
  const drop = clamp((lt - 1.1) / 3.6);
  drawOilBottle(ctx, 540, 1480 - 52, 680, { sep: 1, drop, t });
  drawPipette(ctx, 700, 640, 300, .55);
  drawStick(ctx, C(TAO, {
    x: 200, y: 1800, s: 590, lean: .04, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.5, -.85], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, -.5], mouth: 'grin', browUp: .6 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 895, y: 1810, s: 570, lean: -.03, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.6, -.45], mouth: 'o', browUp: 1 },
  }));
  if (lt > 2.2) labelTag(ctx, 540, 400, 'pewarna tenggelam!', clamp((lt - 2.2) / .5), '#ff8a7a', 56);
} });
// 6 — punchline: Pak Darman tuduh musuhan, Tao ketawa beda geng, Miko di meja
SHOTS.push({ start: S[5], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .01, 1040);
  kampungBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1460, 1020);
  drawOilBottle(ctx, 540, 1460 - 52, 520, { sep: 1, t });
  drawCat(ctx, 790, 1408, 105, { pose: 'sit', t, flip: -1 });
  const laughK = clamp((lt - 3.8) / .5);
  drawStick(ctx, C(DARMAN, {
    x: 250, y: 1780, s: 660, lean: -.03, headTilt: .08,
    arms: lt < 3.8
      ? { L: POSE.hips.arms.L, R: { ik: [.48, -.55], bend: -1 } }
      : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: idleLegs,
    face: lt < 3.8
      ? { eyes: 'squint', look: [.7, -.3], mouth: 'teeth', browAng: .5 }
      : { eyes: 'wide', look: [.8, -.2], mouth: 'o', browUp: 1 },
  }));
  drawStick(ctx, C(TAO, {
    x: 905, y: 1785, s: 600, bob: -Math.abs(Math.sin(lt * 7)) * .012 * laughK, lean: .04, headTilt: .12,
    arms: laughK > .4 ? { L: [.95, -2.1], R: [.95, -2.1] } : { L: POSE.hips.arms.L, R: { ik: [-.44, -.45], bend: 1 } },
    legs: idleLegs,
    face: laughK > .4
      ? { eyes: 'happy', look: [-.7, -.2], mouth: 'grin', browUp: .8 }
      : { eyes: 'half', look: [-.8, -.25], mouth: 'smirk', browAng: .2 },
  }));
  if (lt > 4.4) labelTag(ctx, 540, 430, 'cuma beda geng!', clamp((lt - 4.4) / .45), '#ffd23a', 60);
} });
