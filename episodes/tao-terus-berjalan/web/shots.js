// ---------- Tao vs Pak Darman: seri psikologi ep.1 "Terus berjalan" ----------
// S = start tiap line VO (audio/timing.json). Shot /anthropic 4,4 dtk di-overlay
// lokal pada [SHOT, SHOT+4.4]; shot stick di jendela itu placeholder gelap.
const S = [0.15, 5.314, 8.523, 14.208, 16.799, 21.649, 25.95, 29.182];
const TOTAL = 35.427;
const SHOT = 16.549, SHOT_END = SHOT + 4.4;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const dusk = (ctx, a) => darkness(ctx, a, '#2a1e3a');

const SHOTS = [];
// 1 — HOOK: Tao pulang, bahu turun, capek
SHOTS.push({ start: 0, end: S[1], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .012);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const walk = clamp(lt / 2.2);
  drawStick(ctx, C(TAO, {
    x: lerp(180, 430, easeOut(walk)), y: 1760, s: 640,
    bob: Math.abs(Math.sin(t * 3.4)) * .006 * (1 - walk), lean: .10, headTilt: .16,
    arms: { L: [.18, -.05], R: [.18, -.05] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'half', look: [.3, .6], mouth: 'flat', browUp: .7, blink: blinkAt(t, [1.8, 3.6]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 845, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.2) * .003,
    arms: { L: [.3, -.15], R: [.3, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.7, .2], mouth: 'flat', blink: blinkAt(t, [2.4]) },
  }));
  if (lt > 1.4) tokText(ctx, 430, 600, 'capek...', (lt - 1.4) / 1.4, '#cfe3ff', 92);
  dusk(ctx, .10);
} });
// 2 — Pak Darman tenang: duduk dulu
SHOTS.push({ start: S[1], end: S[2], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.07 + lt * .01);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawTable(ctx, 560, 1620, 760);
  drawStick(ctx, C(TAO, {
    x: 360, y: 1760, s: 620, lean: .08, headTilt: .14,
    bob: Math.sin(t * 2.4) * .003,
    arms: { L: [.25, -.2], R: [.25, -.2] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'half', look: [.6, .4], mouth: 'flat', browUp: .6, blink: blinkAt(t, [S[1] + 1.2]) },
  }));
  const pat = Math.sin(clamp((lt - .7) / 1.4) * Math.PI);
  drawStick(ctx, C(DARMAN, {
    x: 790, y: 1760, s: 640, flip: -1, lean: -.04,
    bob: Math.sin(t * 2.2) * .003,
    arms: { L: [.3, -.15], R: { ik: [-.55, -.62 - pat * .10], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.7, .25], mouth: 'smile', blink: blinkAt(t, [S[1] + 2.0]) },
  }));
  dusk(ctx, .12);
} });
// 3 — orang lain kelihatan gampang, Tao merasa jalan di tempat
SHOTS.push({ start: S[2], end: S[3], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .014);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  for (let i = 0; i < 3; i++) {
    const x = ((lt * 260 + i * 420) % 1500) - 200;
    ctx.save(); ctx.globalAlpha = .5;
    drawStick(ctx, C(TAO, {
      x, y: 1400, s: 300, bob: Math.abs(Math.sin(t * 7 + i)) * .012, lean: .06,
      arms: { L: [.5, -.6], R: [.5, -.6] }, legs: { L: [.3, -.1], R: [.3, -.1] },
      face: { eyes: 'normal', look: [.8, 0], mouth: 'smile' },
    }));
    ctx.restore();
  }
  drawStick(ctx, C(TAO, {
    x: 400, y: 1780, s: 660, lean: .09, headTilt: .18,
    bob: Math.sin(t * 2.2) * .003,
    arms: { L: [.18, -.05], R: [.18, -.05] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'half', look: [.8, .1], mouth: 'flat', browUp: .8, blink: blinkAt(t, [S[2] + 2.2, S[2] + 4.4]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 830, y: 1780, s: 620, flip: -1,
    bob: Math.sin(t * 2.2) * .003,
    arms: { L: [.3, -.15], R: [.3, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.7, .2], mouth: 'flat', blink: blinkAt(t, [S[2] + 3.2]) },
  }));
  if (lt > 3.4) tokText(ctx, 400, 620, 'jalan di tempat...', (lt - 3.4) / 1.4, '#cfe3ff', 76);
  dusk(ctx, .14);
} });
// 4 — Pak Darman menunjuk horizon: lihat dulu ke sana
SHOTS.push({ start: S[3], end: SHOT, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .03);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(TAO, {
    x: 350, y: 1760, s: 620, lean: .05, headTilt: lerp(.16, -.04, clamp(lt / 1.6)),
    bob: Math.sin(t * 2.4) * .003,
    arms: { L: [.25, -.2], R: [.25, -.2] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.9, -.2], mouth: 'flat', browUp: .4, blink: blinkAt(t, [S[3] + 1.0]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 760, y: 1760, s: 640, flip: -1, lean: -.03,
    bob: Math.sin(t * 2.2) * .003,
    arms: { L: [.3, -.15], R: { ik: [-.85, -.95], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.9, -.3], mouth: 'smile', blink: blinkAt(t, [S[3] + 1.6]) },
  }));
  dusk(ctx, .12 + clamp(lt / 2.3) * .25);
} });
// 5 — placeholder jendela shot /anthropic (ditimpa overlay lokal)
SHOTS.push({ start: SHOT, end: SHOT_END, tr: 'cut', draw(ctx, lt, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1c2438'); g.addColorStop(.55, '#3a2c44'); g.addColorStop(1, '#14101e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
} });
// 6 — punchline hangat Pak Darman
SHOTS.push({ start: SHOT_END, end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.08 + lt * .01);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(DARMAN, {
    x: 720, y: 1760, s: 660, flip: -1, lean: -.04,
    bob: Math.sin(t * 2.4) * .004,
    arms: { L: [.3, -.15], R: { ik: [-.6, -.7], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, .2], mouth: 'smile', browUp: .3, blink: blinkAt(t, [SHOT_END + 1.4, SHOT_END + 3.4]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 330, y: 1760, s: 620, lean: lerp(.07, .02, clamp(lt / 2)), headTilt: lerp(.12, 0, clamp(lt / 2)),
    bob: Math.sin(t * 2.6) * .004,
    arms: { L: [.25, -.2], R: [.25, -.2] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, .1], mouth: 'smile', browUp: .3, blink: blinkAt(t, [SHOT_END + 2.2]) },
  }));
  if (lt > 2.6) tokText(ctx, 540, 600, 'berhenti yang jangan', (lt - 2.6) / 1.4, '#ffd9a0', 78);
  dusk(ctx, .10);
} });
// 7 — Tao: tetap jalan aja ya, Pak?
SHOTS.push({ start: S[6], end: S[7], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .012);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawStick(ctx, C(TAO, {
    x: 380, y: 1760, s: 640, lean: .02,
    bob: Math.abs(Math.sin(t * 3)) * .005,
    arms: { L: [.4, -.4], R: [.4, -.4] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'normal', look: [.8, 0], mouth: 'smile', browUp: .5, blink: blinkAt(t, [S[6] + 1.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 810, y: 1760, s: 630, flip: -1,
    bob: Math.sin(t * 2.4) * .004,
    arms: { L: [.3, -.15], R: [.3, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, .15], mouth: 'smile', blink: blinkAt(t, [S[6] + 2.0]) },
  }));
  dusk(ctx, .08);
} });
// 8 — CTA: berjalan pelan berdua ke kanan
SHOTS.push({ start: S[7], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .008);
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const step = Math.abs(Math.sin(t * 3.2)) * .008;
  drawStick(ctx, C(TAO, {
    x: 330 + lt * 26, y: 1760, s: 630, lean: .03, bob: step,
    arms: { L: [.35, -.35], R: [.35, -.35] },
    legs: { L: [.2, -.07], R: [.2, -.07] },
    face: { eyes: 'normal', look: [.7, 0], mouth: 'smile', blink: blinkAt(t, [S[7] + 1.6, S[7] + 4.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 640 + lt * 26, y: 1760, s: 640, lean: .02, bob: Math.abs(Math.sin(t * 3.2 + 1)) * .007,
    arms: { L: [.3, -.3], R: [.3, -.3] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'normal', look: [.6, .1], mouth: 'smile', blink: blinkAt(t, [S[7] + 2.6]) },
  }));
  if (lt > 3.2) tokText(ctx, 540, 560, 'fase dunia mana?', (lt - 3.2) / 1.6, '#ffd9a0', 84);
  dusk(ctx, .06);
} });
