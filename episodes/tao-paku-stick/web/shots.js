// ---------- Tao vs Pak Darman: trik paku tumpul ----------
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
function swing(t, hits, rest = -.55) {
  let ang = rest + Math.sin(t * 2.2) * .05;
  for (const h of hits) {
    const d = t - h;
    if (d > -.42 && d < 0) ang = lerp(rest, -1.05, easeOut((d + .42) / .42));
    else if (d >= 0 && d < .09) ang = lerp(-1.05, .52, easeIn(d / .09));
    else if (d >= .09 && d < .55) ang = lerp(.52, rest, easeOut((d - .09) / .46));
  }
  return ang;
}
const hitPulse = (t, hits) => Math.max(0, ...hits.map(h => { const d = t - h; return d >= 0 && d < .5 ? 1 - d / .5 : 0; }));
function hammerArm(charX, feetY, s, nailX, nailY) {
  const gx = nailX - 74, gy = nailY + 237;
  return { grip: [gx, gy], ik: [(gx - charX) / s, (gy - feetY) / s] };
}

const SHOTS = [];
// 1 — HOOK: Tao memukul ujung tajam paku sampai tumpul
SHOTS.push({ start: 0, end: 6.26, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1010 + hh[1] - lt * 6, z: 1.02 + lt * .028, r: Math.sin(t * .5) * .005 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const hits = [1.3, 2.5, 3.7];
  const ang = swing(t, hits);
  const nailX = 700, blockTop = 1560;
  const sharp = 1 - clamp((t - 1.3) / 2.6) * .92;
  const sink = hitPulse(t, hits) * 7;
  drawBlock(ctx, 700, 1720, 430, 160);
  drawNail(ctx, nailX, blockTop - 118 + sink, 118, { up: true, sharp, w: 20 });
  const ha = hammerArm(400, 1740, 640, nailX - 6, blockTop - 128);
  drawStick(ctx, C(TAO, {
    x: 400, y: 1740, s: 640, bob: Math.sin(t * 3) * .004, lean: .06 + hitPulse(t, hits) * .05,
    arms: { L: { ik: [(nailX - 58 - 400) / 640, (blockTop - 60 - 1740) / 640], bend: 1 }, R: { ik: ha.ik, bend: -1 } },
    legs: { L: [.34, -.5], R: [.2, -.28] },
    face: { eyes: 'normal', look: [.75, .35], mouth: t > 4.4 ? 'smirk' : 'flat', browAng: .22, blink: blinkAt(t, [2.05, 5.1]) },
  }));
  drawHammer(ctx, ha.grip[0], ha.grip[1], ang, .98);
  for (const h of hits) {
    const k = (t - h) / .55;
    if (k > 0 && k < 1) { burst(ctx, nailX, blockTop - 130, 66 * (1 - k * .4), 9, '#ffd23a', 5); tokText(ctx, nailX + 30, blockTop - 250, 'TOK!', k); }
  }
  if (t > 4.5) sparkle(ctx, nailX + 64, blockTop - 150, 42 * clamp((t - 4.5) * 2), clamp((t - 4.5) * 2));
} });
// 2 — Pak Darman masuk mengejek
SHOTS.push({ start: 6.26, end: 12.97, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: 1.0 + lt * .016, r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawBlock(ctx, 300, 1720, 360, 140);
  drawNail(ctx, 300, 1484, 96, { up: true, sharp: .08, w: 18 });
  drawStick(ctx, C(TAO, {
    x: 300, y: 1740, s: 600, bob: Math.sin(t * 2.6) * .004,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'half', look: [.8, 0], mouth: 'smirk', browOne: 1, blink: blinkAt(t, [8.4, 11.2]) },
  }));
  const enter = clamp(lt / 1.5);
  const dx0 = lerp(1250, 790, easeOut(enter));
  ctx.save(); ctx.translate(dx0 - 60, 1465); ctx.rotate(-.32);
  drawPlank(ctx, 0, 0, 470, 62, {}); ctx.restore();
  const dx = lerp(1250, 790, easeOut(enter));
  const walking = enter < 1;
  const point = clamp((lt - 2.2) / .5);
  drawStick(ctx, C(DARMAN, {
    x: dx, y: 1740 - (walking ? Math.abs(Math.sin(t * 10)) * 16 : 0), s: 620, flip: -1,
    bob: Math.sin(t * 2.8) * .004, lean: walking ? -.07 : -.03,
    arms: walking ? walkArms(t, 10, .35) : { L: [.95, -2.15], R: { ik: [lerp(.3, .42, point), lerp(-.45, -.62, point)], bend: -1 } },
    legs: walking ? walkLegs(t, 10, .5) : { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'smug', look: [-.7, .1], mouth: lt > 5.6 ? 'grin' : 'smirk', browAng: -.28, browOne: -1, blink: blinkAt(t, [9.6]) },
  }));
  drawNailBox(ctx, dx + 215, 1560, .92);
  if (lt > 2.4 && lt < 4.6) tokText(ctx, 790, 1010, '?!', (lt - 2.4) / 1.1, '#fff', 84);
} });
// 3 — paku tajam Darman membelah papan: KRAK
SHOTS.push({ start: 12.97, end: 16.6, tr: 'cut', draw(ctx, lt, t) {
  const hits = [13.85, 14.95];
  const krak = clamp((t - 14.95) / .18);
  const sh = shake(t * 3, krak > 0 && t < 15.6 ? 13 : 3, 1, 4);
  const cam = { x: 540 + sh[0], y: 1030 + sh[1], z: 1.06 + lt * .02 + krak * .05, r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const plankY = 1540, nailX = 830;
  drawBlock(ctx, 540, 1740, 760, 200);
  drawPlank(ctx, 540, plankY, 820, 74, { split: easeOut(krak) });
  const depth = t < hits[0] ? 0 : t < hits[1] ? .4 : 1;
  const nailLen = 190, nailHeadY = plankY - nailLen + depth * 92 + hitPulse(t, hits) * 6;
  if (krak < .4) drawNail(ctx, nailX, nailHeadY, nailLen, { sharp: 1, w: 22 });
  else { ctx.save(); ctx.translate(nailX + 60, plankY + 40); ctx.rotate(1.25); drawNail(ctx, 0, -90, 170, { sharp: 1, w: 20 }); ctx.restore(); }
  const ang = t < 15.3 ? swing(t, hits) : lerp(.52, -.2, clamp((t - 15.3) / .6));
  const ha = hammerArm(430, 1760, 630, nailX - 4, plankY - nailLen + depth * 92 - 8);
  drawStick(ctx, C(DARMAN, {
    x: 430, y: 1760, s: 630, bob: Math.sin(t * 3) * .004, lean: .08 + hitPulse(t, hits) * .05 - krak * .06,
    arms: { L: [.4, -.3], R: { ik: ha.ik, bend: -1 } },
    legs: { L: [.24, -.08], R: [.14, -.04] },
    face: krak > .2
      ? { eyes: 'wide', look: [.6, .5], mouth: 'o', browUp: 1 }
      : { eyes: 'smug', look: [.8, .45], mouth: 'smirk', browAng: -.25, blink: blinkAt(t, [13.4]) },
  }));
  drawHammer(ctx, ha.grip[0], ha.grip[1], ang, .98);
  for (const h of [hits[0]]) {
    const k = (t - h) / .55;
    if (k > 0 && k < 1) tokText(ctx, nailX + 40, plankY - 330, 'TOK!', k, '#ffd23a', 84);
  }
  if (krak > 0) {
    burst(ctx, 540, plankY + 30, 130 * (1 - clamp((t - 14.95) / .8) * .5), 13, '#ffb03a', 7);
    tokText(ctx, 560, plankY - 300, 'KRAK!', (t - 14.95) / 1.15, '#ff5a3a', 128);
    puff(ctx, 380, plankY + 90, 80, t, '#e8dcc4', 3, clamp(1 - (t - 14.95) / 1.2));
    puff(ctx, 720, plankY + 90, 90, t, '#e8dcc4', 4, clamp(1 - (t - 14.95) / 1.2));
  }
} });
// 4 — wajah melongo Pak Darman
SHOTS.push({ start: 16.6, end: 17.9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 5);
  const cam = { x: 540 + hh[0], y: 980 + hh[1], z: 1.12 - lt * .03, r: Math.sin(t * 7) * .006 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawPlank(ctx, 300, 1680, 520, 66, { split: 1, ang: .1 });
  drawStick(ctx, C(DARMAN, {
    x: 600, y: 1980, s: 1180, bob: Math.sin(t * 9) * .003, headTilt: Math.sin(t * 6) * .025,
    arms: { L: [2.45, .35], R: [2.45, .35] }, legs: { L: [.2, -.08], R: [.2, -.08] },
    face: { eyes: 'wide', eyeR: .05, look: [Math.sin(t * 4) * .3, .25], mouth: 'o', browUp: 1 },
    shadow: false,
  }));
  sweat(ctx, 815, 1075 + lt * 90, 40, 1);
  sweat(ctx, 365, 1120 + lt * 70, 30, .9);
  tokText(ctx, 820, 760, '!!', lt / 1.0, '#fff', 110);
} });
// 5 — paku tumpul Tao masuk mulus, papan utuh
SHOTS.push({ start: 17.9, end: 23.12, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1020 + hh[1], z: 1.02 + lt * .018, r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  const hits = [18.35, 18.85, 19.35];
  const plankY = 1540, nailX = 700;
  drawBlock(ctx, 480, 1740, 700, 200);
  drawPlank(ctx, 480, plankY, 760, 74, { split: 0 });
  const depth = clamp((t - 18.35) / 1.15);
  const nailLen = 185;
  drawNail(ctx, nailX, plankY - nailLen + depth * (nailLen - 16) + hitPulse(t, hits) * 5, nailLen, { sharp: .06, w: 23 });
  const done = t > 19.6;
  const ang = swing(t, hits);
  const ha = hammerArm(360, 1760, 630, nailX - 4, plankY - nailLen + depth * (nailLen - 16) - 8);
  drawStick(ctx, C(TAO, {
    x: 360, y: 1760, s: 630, bob: Math.sin(t * 3.2) * .005 + (done ? Math.abs(Math.sin(t * 6)) * -.012 : 0),
    lean: .07 + hitPulse(t, hits) * .05,
    arms: done ? { L: [.35, -.15], R: [2.55, .25] } : { L: [.4, -.3], R: { ik: ha.ik, bend: -1 } },
    legs: { L: [.24, -.08], R: [.14, -.04] },
    face: done
      ? { eyes: 'happy', mouth: 'grin', browUp: .6 }
      : { eyes: 'normal', look: [.8, .45], mouth: 'flat', browAng: .2, blink: blinkAt(t, [18.6]) },
  }));
  if (!done) drawHammer(ctx, ha.grip[0], ha.grip[1], ang, .98);
  else drawHammer(ctx, 550, 1200, -2.5 + Math.sin(t * 6) * .12, .95);
  for (const h of hits) {
    const k = (t - h) / .5;
    if (k > 0 && k < 1) { burst(ctx, nailX, plankY - nailLen + depth * 150, 54, 8, '#ffd23a', 5); tokText(ctx, nailX + 46, plankY - 320, 'TOK!', k, '#ffd23a', 80); }
  }
  if (done) {
    sparkle(ctx, nailX + 90, plankY - 70, 46, clamp((t - 19.7) * 2));
    sparkle(ctx, 250, plankY - 60, 34, clamp((t - 20.1) * 2));
    const pk = backOut(clamp((t - 20.4) / .5));
    ctx.save(); ctx.translate(760, 880); ctx.scale(pk, pk);
    rrect(ctx, -240, -150, 480, 300, 26); fillStroke(ctx, 'rgba(255,252,244,.96)', 7);
    drawPlank(ctx, -108, -52, 205, 52, { split: 1 });
    drawPlank(ctx, 112, -52, 205, 52, { split: 0 });
    text(ctx, 'pecah', -108, 62, 44, '#c23b2e', null, 0);
    text(ctx, 'utuh', 112, 62, 44, '#2f9e4f', null, 0);
    ctx.restore();
  }
  drawStick(ctx, C(DARMAN, {
    x: 935, y: 1760, s: 540, flip: -1, bob: Math.sin(t * 8) * .003,
    arms: { L: [.5, -.4], R: [.5, -.4] }, legs: { L: [.14, -.04], R: [.14, -.04] },
    face: { eyes: 'wide', look: [Math.sin(t * 3.4) * .9, .3], mouth: 'o', browUp: 1 },
  }));
  if (done) sweat(ctx, 1055, 1290, 28, .9);
} });
// 6 — asal mulanya: zoom menembus serat kayu
SHOTS.push({ start: 23.12, end: 24.93, tr: 'cut', draw(ctx, lt, t) {
  const k = easeIn(clamp(lt / 1.7));
  const cam = { x: 540, y: lerp(1020, 1450, k), z: lerp(1.05, 3.4, k), r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawBlock(ctx, 480, 1740, 700, 200);
  drawPlank(ctx, 480, 1540, 760, 74, { split: 0 });
  drawNail(ctx, 700, 1524, 185, { sharp: .06, w: 23 });
  drawStick(ctx, C(TAO, {
    x: 320, y: 1760, s: 630, arms: { L: [.35, -.15], R: [2.5, .3] },
    face: { eyes: 'normal', look: [.4, -.2], mouth: 'smile', browOne: 1 },
  }));
  if (lt > 1.45) darkness(ctx, clamp((lt - 1.45) / .36), '#3a2412');
} });
// 7 — cross-section paku tajam = baji
SHOTS.push({ start: 24.93, end: 35.65, tr: 'cut', draw(ctx, lt, t) {
  const prog = kf(t, [[25.4, 0], [31.2, .72], [34.2, 1], [35.65, 1]]);
  crossSection(ctx, t, 'sharp', prog);
  if (t > 27.0 && t < 29.2) tokText(ctx, 540, 1690, 'kayak baji!', (t - 27.0) / 1.5, '#fff', 76);
} });
// 8 — cross-section paku tumpul memotong ke bawah
SHOTS.push({ start: 35.65, end: 46.07, tr: 'whip', draw(ctx, lt, t) {
  const prog = kf(t, [[36.3, 0], [42.2, .9], [44.2, 1], [46.07, 1]]);
  crossSection(ctx, t, 'blunt', prog);
  if (t > 39.2 && t < 41.4) tokText(ctx, 540, 1690, 'potong ke bawah!', (t - 39.2) / 1.5, '#fff', 72);
} });
// 9 — peringatan: bukan buat beton
SHOTS.push({ start: 46.07, end: 52.8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.04 + lt * .014, r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawBlock(ctx, 780, 1740, 430, 160);
  drawPlank(ctx, 780, 1560, 520, 64, { split: 0 });
  drawNail(ctx, 930, 1546, 170, { sharp: .06, w: 21 });
  const wag = Math.sin(t * 7) * .1;
  drawStick(ctx, C(TAO, {
    x: 400, y: 1780, s: 760, bob: Math.sin(t * 2.8) * .004, headTilt: Math.sin(t * 2) * .03,
    arms: { L: POSE.hips.arms.L, R: [2.62 + wag, .18] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.25, -.15], mouth: 'smile', browOne: 1, browUp: .5, blink: blinkAt(t, [47.6, 50.2]) },
  }));
  const bk = backOut(clamp((t - 51.3) / .45));
  if (bk > 0) {
    ctx.save(); ctx.translate(800, 900); ctx.scale(bk, bk);
    drawConcrete(ctx, 0, 0, 1.15);
    text(ctx, 'beton', 0, 168, 54, '#fff', INK, 9);
    line(ctx, -130, -118, 130, 118, 26, '#e0392f');
    line(ctx, 130, -118, -130, 118, 26, '#e0392f');
    ctx.restore();
  }
} });
// 10 — punchline: sekotak paku
SHOTS.push({ start: 52.8, end: 59.33, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1010 + hh[1], z: 1.0 + lt * .022, r: 0 };
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  drawPlank(ctx, 880, 1700, 460, 60, { split: 1, ang: .06 });
  const offer = clamp((t - 53.6) / .9);
  const win = clamp((t - 57.3) / .6);
  drawStick(ctx, C(DARMAN, {
    x: 760, y: 1760, s: 620, flip: -1, bob: Math.sin(t * 2.6) * .004,
    headTilt: lerp(.14, -.05, offer), lean: lerp(0, -.08, offer),
    arms: offer > 0
      ? { L: { ik: [lerp(.3, .52, offer), lerp(-.4, -.52, offer)], bend: -1 }, R: { ik: [lerp(.3, .52, offer), lerp(-.4, -.38, offer)], bend: -1 } }
      : { L: [.35, -.15], R: [.35, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: t < 54.2
      ? { eyes: 'half', look: [.6, .55], mouth: 'frown', browAng: -.3 }
      : { eyes: 'half', look: [-.7, .1], mouth: 'teeth', browAng: -.35, browUp: .6, blink: blinkAt(t, [55.8]) },
  }));
  drawNailBox(ctx, lerp(760, 585, easeOut(offer)), lerp(1600, 1470, easeOut(offer)), 1.05);
  if (t < 54.2) sweat(ctx, 910, 1240, 30, .85);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1760 - win * Math.abs(Math.sin(t * 7)) * 34, s: 640,
    bob: Math.sin(t * 3) * .004, lean: -.04,
    arms: win > 0 ? { L: [2.4, .3], R: [2.65, .15] } : { L: [.35, -.15], R: [.6, -.5] },
    legs: { L: [.22, -.1], R: [.22, -.1] },
    face: win > 0
      ? { eyes: 'happy', mouth: 'grin', browUp: .8 }
      : { eyes: 'normal', look: [.8, .1], mouth: 'smirk', browOne: 1, blink: blinkAt(t, [53.6, 56.4]) },
  }));
  drawHammer(ctx, 548, 1170 - win * 40, -2.45 + Math.sin(t * (win > 0 ? 7 : 2)) * .14, .98);
  if (win > 0) {
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05 + t * .8;
      sparkle(ctx, 540 + Math.cos(a) * 330, 820 + Math.sin(a) * 240, 30 + (i % 3) * 10, win);
    }
    tokText(ctx, 540, 620, 'siap!', (t - 57.5) / 1.4, '#ffd23a', 96);
  }
} });
