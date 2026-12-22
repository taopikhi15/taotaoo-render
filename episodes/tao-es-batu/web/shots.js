// ---------- Tao vs Pak Darman: kenapa es batu mengapung? ----------
// S = start tiap line VO (dari audio/timing.json), TOTAL = durasi vo.wav
const S = [0.15, 4.077, 9.406, 14.113, 21.021, 27.938, 31.01, 37.584, 41.61, 48.052];
const TOTAL = 55.965;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };

const SHOTS = [];
// 1 — HOOK: gelas es teh, Pak Darman menunjuk curiga
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .03);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 500, 1570, 920);
  drawGlass(ctx, 420, 1520, 640, { t, tea: .84 });
  drawStick(ctx, C(DARMAN, {
    x: 830, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 3) * .004, lean: -.05,
    arms: { L: POSE.hips.arms.L, R: { ik: [-.52, -.58], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'smug', look: [-.8, .25], mouth: 'smirk', browAng: -.3, browOne: -1, blink: blinkAt(t, [1.6]) },
  }));
  if (lt > .5) tokText(ctx, 420, 560, 'ngambang?!', (lt - .5) / 1.2, '#ffd23a', 104);
  if (lt > 1.9) { sweat(ctx, 980, 1180, 30, .9); }
} });
// 2 — batu tenggelam vs es mengapung
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .018);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 640, 1580, 980);
  // gelas batu (kiri): batu jatuh lalu tenggelam
  const drop = clamp((lt - .55) / .5);
  drawGlass(ctx, 600, 1540, 470, { t, tea: .8, teaCol: '#7ec8ee', teaDark: '#3a8ac2', straw: false, ices: [], stone: drop >= 1, dew: false });
  if (drop < 1) drawStone(ctx, 600, lerp(760, 1400, drop * drop), 130, drop * 1.2);
  if (drop >= 1 && lt < 2.2) {
    const k = (lt - 1.05) / .8;
    ctx.save(); ctx.globalAlpha = clamp(1 - k);
    ellipse(ctx, 600, 1175, 60 + k * 90, 16 + k * 18); ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.restore();
    tokText(ctx, 600, 1010, 'plung!', k, '#7ec8ee', 76);
  }
  labelTag(ctx, 600, 880, 'batu', clamp((lt - 1.1) / .4), '#d8d3c8', 50);
  // gelas es (kanan): es mengapung
  drawGlass(ctx, 920, 1540, 470, { t, tea: .8, teaCol: '#7ec8ee', teaDark: '#3a8ac2', straw: false, dew: false });
  labelTag(ctx, 920, 880, 'es', clamp((lt - 1.5) / .4), '#bfe9ff', 50);
  if (lt > 1.5 && lt < 2.7) tokText(ctx, 920, 1010, 'plip!', (lt - 1.5) / .9, '#bfe9ff', 72);
  drawStick(ctx, C(TAO, {
    x: 265, y: 1760, s: 620, bob: Math.sin(t * 2.8) * .004, lean: .04,
    arms: { L: POSE.hips.arms.L, R: { ik: [.5, -.6], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, .2], mouth: 'smile', browUp: .5, blink: blinkAt(t, [S[1] + 2.2]) },
  }));
} });
// 3 — Pak Darman mengintip gelasnya, curiga ada pelampung
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .02);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 520, 1580, 900);
  drawGlass(ctx, 470, 1530, 600, { t, tea: .85 });
  const lean = clamp(lt / .8);
  drawStick(ctx, C(DARMAN, {
    x: lerp(900, 835, easeOut(lean)), y: 1760, s: 660, flip: -1,
    bob: Math.sin(t * 3.2) * .004, lean: lerp(0, -.14, lean), headTilt: lerp(0, .22, lean),
    arms: { L: [.3, -.2], R: { ik: [-.42, -.34], bend: 1 } },
    legs: { L: [.2, -.05], R: [.14, -.05] },
    face: { eyes: 'squint', look: [-.85, .35], mouth: 'flat', browAng: .3, blink: blinkAt(t, [S[2] + 1.8]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 190, y: 1760, s: 560, bob: Math.sin(t * 2.6) * .004,
    arms: { L: [.55, -.9], R: [.55, -.9] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'half', look: [.8, 0], mouth: 'smirk', browOne: 1 },
  }));
  if (lt > 1.2) tokText(ctx, 660, 640, 'pelampung?!', (lt - 1.2) / 1.2, '#fff', 88);
  if (lt > 2.2) sweat(ctx, 985, 1150, 30, .9);
} });
// 4 — cross-section molekul: cair rapat -> kristal renggang
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 2);
  const cam = { x: 540 + hh[0], y: 1010 + hh[1], z: 1.0 + lt * .012, r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const freeze = kf(lt, [[0, 0], [2.2, 0], [6.4, 1], [99, 1]]);
  drawMolecules(ctx, t, freeze, { x: 540, y: 900, w: 880, h: 1020 });
  labelTag(ctx, 540, 300, freeze < .5 ? 'air cair: rapat' : 'es: kristal renggang',
    clamp(Math.min(lt / .5, freeze < .5 ? 1 : (freeze - .5) / .3 + .2)), freeze < .5 ? '#bfe9ff' : '#ffd23a', 52);
  if (freeze > .75) labelTag(ctx, 540, 1490, 'ada ruang kosong!', clamp((freeze - .75) / .25), '#ffb03a', 56);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1790, s: 520, bob: Math.sin(t * 2.8) * .004,
    arms: { L: POSE.hips.arms.L, R: { ik: [.48, -.78], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.7, -.3], mouth: 'smile', browUp: .6 },
  }));
} });
// 5 — timbangan volume sama: sisi air turun
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  labelTag(ctx, 540, 330, 'volume sama', clamp(lt / .5), '#ffd23a', 58);
  const tilt = kf(lt, [[0, 0], [1.6, 0], [3.2, 1], [99, 1]]) + Math.sin(t * 2.4) * .03 * clamp((lt - 3.2) / 1.5);
  drawScale(ctx, 540, 1560, 640, clamp(tilt, -1, 1), t);
  if (lt > 3.4) tokText(ctx, 300, 700, 'lebih ringan!', (lt - 3.4) / 1.2, '#bfe9ff', 76);
  drawStick(ctx, C(TAO, {
    x: 200, y: 1780, s: 560, bob: Math.sin(t * 2.8) * .004,
    arms: { L: POSE.hips.arms.L, R: { ik: [.5, -.72], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.7, -.2], mouth: 'smile', browUp: .6, blink: blinkAt(t, [S[4] + 4.4]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 945, y: 1780, s: 560, flip: -1, bob: Math.sin(t * 2.6) * .004, headTilt: .08,
    arms: { L: [.35, -.15], R: [.35, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 3.2
      ? { eyes: 'wide', look: [-.6, -.2], mouth: 'o', browUp: 1 }
      : { eyes: 'smug', look: [-.7, -.1], mouth: 'smirk', browAng: -.25 },
  }));
} });
// 6 — Pak Darman menyentuh ujung es
SHOTS.push({ start: S[5], end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .02);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 500, 1580, 920);
  const poke = Math.max(0, Math.sin(clamp((lt - .7) / 1.6) * Math.PI));
  drawGlass(ctx, 450, 1530, 620, { t, tea: .84, bob: 1 + poke * 2.2 });
  drawStick(ctx, C(DARMAN, {
    x: 845, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 3) * .004, lean: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [-.55, -.66 + poke * .05], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.8, .3], mouth: 'o', browUp: .9, blink: blinkAt(t, [S[5] + 2.4]) },
  }));
  if (lt > .75 && lt < 2.1) tokText(ctx, 450, 600, 'nongol!', (lt - .75) / .9, '#ffd23a', 92);
} });
// 7 — diagram ±90% di bawah permukaan
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const prog = kf(lt, [[0, 0], [1.8, 0], [3.4, 1], [99, 1]]);
  drawDiagram90(ctx, 410, 880, 360, prog, t);
  drawStick(ctx, C(TAO, {
    x: 215, y: 1780, s: 560, bob: Math.sin(t * 2.8) * .004,
    arms: { L: POSE.hips.arms.L, R: { ik: [.5, -.7], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.7, -.25], mouth: 'smile', browUp: .6, blink: blinkAt(t, [S[6] + 3.8]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1780, s: 580, flip: -1, bob: Math.sin(t * 2.6) * .004, headTilt: .1,
    arms: { L: [.35, -.15], R: { ik: [-.4, -.42], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.7, -.1], mouth: 'o', browUp: 1 },
  }));
} });
// 8 — Pak Darman waswas: gelasnya luber dong?
SHOTS.push({ start: S[7], end: S[8], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .02);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 520, 1580, 920);
  drawGlass(ctx, 480, 1530, 620, { t, tea: .95 });
  drawStick(ctx, C(DARMAN, {
    x: 850, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 3.4) * .005, lean: -.04,
    arms: { L: [.5, -1.5], R: { ik: [-.48, -.5], bend: 1 } },
    legs: { L: [.18, -.05], R: [.14, -.05] },
    face: { eyes: 'wide', look: [-.8, .3], mouth: 'o', browAng: .35, browUp: .7 },
  }));
  sweat(ctx, 975, 1160, 32, .95);
  if (lt > 1.0) sweat(ctx, 730, 1120, 26, .85);
  drawStick(ctx, C(TAO, {
    x: 195, y: 1760, s: 560, bob: Math.sin(t * 2.6) * .004,
    arms: POSE.hips.arms,
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'half', look: [.8, .1], mouth: 'smirk', browOne: 1 },
  }));
  if (lt > .9) tokText(ctx, 480, 580, 'luber dong?!', (lt - .9) / 1.1, '#ff8a5a', 92);
} });
// 9 — es mencair, permukaan tetap
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 520, 1580, 920);
  const melt = kf(lt, [[0, 0], [1.2, 0], [5.6, 1], [99, 1]]);
  const g = drawGlass(ctx, 480, 1530, 620, { t, tea: .88, melt });
  // garis penanda permukaan awal: tetap di tempat yang sama
  ctx.save(); ctx.setLineDash([26, 18]); ctx.lineWidth = 8; ctx.strokeStyle = '#ff9d2e';
  ctx.beginPath(); ctx.moveTo(150, g.surfY); ctx.lineTo(810, g.surfY); ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  labelTag(ctx, 480, 560, melt > .85 ? 'permukaan tetap!' : 'esnya mencair...',
    clamp(Math.min(lt / .5, melt > .85 ? (melt - .85) / .15 : 1)), melt > .85 ? '#7ee08a' : '#bfe9ff', 54);
  drawStick(ctx, C(DARMAN, {
    x: 855, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 2.8) * .004, headTilt: .06,
    arms: { L: [.35, -.15], R: { ik: [-.42, -.44], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: melt > .8
      ? { eyes: 'wide', look: [-.7, .2], mouth: 'o', browUp: 1 }
      : { eyes: 'squint', look: [-.8, .3], mouth: 'flat', browAng: .25 },
  }));
  drawStick(ctx, C(TAO, {
    x: 195, y: 1760, s: 560, bob: Math.sin(t * 2.8) * .004,
    arms: { L: POSE.hips.arms.L, R: { ik: [.5, -.62], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, .15], mouth: 'smile', browUp: .6, blink: blinkAt(t, [S[8] + 4.2]) },
  }));
} });
// 10 — punchline: tambahin esnya, biar pintarnya nambah + CTA
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .02);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 540, 1580, 980);
  const offer = clamp((lt - .4) / .9);
  const glassX = lerp(700, 585, easeOut(offer));
  drawGlass(ctx, glassX, 1530, 540, { t, tea: .86, melt: .35 });
  drawBucket(ctx, 175, 1560, 280, t);
  // es tambahan meluncur dari ember ke gelas
  const toss = clamp((lt - 3.4) / .7);
  if (toss > 0 && toss < 1) {
    const px = lerp(270, glassX - 30, toss), py = lerp(1280, 1010, toss) - Math.sin(toss * Math.PI) * 190;
    drawIceCube(ctx, px, py, 105, toss * 2.4);
  }
  if (lt > 4.1 && lt < 5.3) {
    const k = (lt - 4.1) / .8;
    ctx.save(); ctx.globalAlpha = clamp(1 - k);
    ellipse(ctx, glassX, 1075, 50 + k * 80, 14 + k * 16); ctx.lineWidth = 7; ctx.strokeStyle = '#fff'; ctx.stroke();
    ctx.restore();
    tokText(ctx, glassX, 900, 'plip!', k, '#bfe9ff', 80);
  }
  drawStick(ctx, C(DARMAN, {
    x: 855, y: 1760, s: 640, flip: -1, bob: Math.sin(t * 3) * .004, lean: lerp(0, -.07, offer),
    arms: offer > 0
      ? { L: { ik: [-.5, -.48], bend: -1 }, R: { ik: [-.52, -.4], bend: -1 } }
      : { L: [.35, -.15], R: [.35, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.6, .1], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[9] + 2.6]) },
  }));
  const win = clamp((lt - 4.3) / .6);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1760 - win * Math.abs(Math.sin(t * 7)) * 30, s: 620,
    bob: Math.sin(t * 3) * .004, lean: -.03,
    arms: win > 0 ? { L: [2.4, .3], R: [2.65, .15] } : { L: [.4, -.4], R: { ik: [.48, -.66], bend: -1 } },
    legs: { L: [.2, -.08], R: [.2, -.08] },
    face: win > 0
      ? { eyes: 'happy', mouth: 'grin', browUp: .8 }
      : { eyes: 'normal', look: [.8, .1], mouth: 'smirk', browOne: 1 },
  }));
  if (win > 0) {
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + t * .8;
      sparkle(ctx, 540 + Math.cos(a) * 340, 760 + Math.sin(a) * 220, 30 + (i % 3) * 10, win);
    }
  }
  const cta = clamp((TOTAL - t) < 2.2 ? (lt - (TOTAL - S[9] - 2.2)) / .5 : 0);
  if (cta > 0) {
    ctx.save(); ctx.globalAlpha = clamp(cta);
    text(ctx, 'Follow Taotaoo', 540, 300, 84, '#ffd23a', INK, 14);
    text(ctx, 'buat trik kampung berikutnya!', 540, 392, 52, '#fff', INK, 11);
    ctx.restore();
  }
} });
