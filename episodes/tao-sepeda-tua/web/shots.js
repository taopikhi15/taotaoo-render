// ---------- Taotaoo: Sepeda Tua yang Masih Setia ----------
// S = start tiap line VO (audio/timing.json), TOTAL 55.5 dtk, 60fps (lib.js)
const S = [0.15, 6.3, 10.7, 16.1, 21.3, 26.6, 30.7, 35.6, 40.4, 46.4];
const TOTAL = 55.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const walkLegs = (t, sp = 5.2, amp = .3) => ({
  L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12],
});
const runLegs = t => ({
  L: [.45 + Math.sin(t * 8.5) * .5, -.35 - Math.max(0, Math.cos(t * 8.5)) * .7],
  R: [.45 - Math.sin(t * 8.5) * .5, -.35 - Math.max(0, -Math.cos(t * 8.5)) * .7],
});
// kaki mengayuh pedal (fase mengikuti crank sepeda)
const pedalLegs = ph => ({
  L: [.62 + Math.sin(ph) * .34, -.85 + Math.cos(ph) * .38],
  R: [.62 + Math.sin(ph + Math.PI) * .34, -.85 + Math.cos(ph + Math.PI) * .38],
});
function halaman(ctx, t, cam, o = {}) {
  kampungBG(ctx, t, cam, { groundY: 1240 });
  applyCam(ctx, cam, 1);
  if (o.grey) greyWash(ctx, o.grey);
}
// Pak Darman duduk mengayuh di sadel sepeda (sepeda di cx, tanah gy, skala ss)
function darmanRiding(ctx, t, cx, gy, ss, o = {}) {
  const ph = o.crank || 0;
  drawStick(ctx, C(DARMAN, {
    x: cx - 118 * ss, y: gy - 178 * ss, s: 600 * ss,
    bob: Math.abs(Math.sin(ph)) * .008, lean: .1, headTilt: o.headTilt || 0,
    arms: { L: { ik: [.3, -.5], bend: -1 }, R: { ik: [.38, -.48], bend: -1 } },
    legs: pedalLegs(ph),
    face: o.face || { eyes: 'normal', look: [.7, .1], mouth: 'flat', browUp: .5 },
    shadow: false,
  }));
  drawSandal(ctx, cx - 118 * ss, gy - 178 * ss, 600 * ss);
}
function taoStanding(ctx, t, x, o = {}) {
  drawStick(ctx, C(TAO, {
    x, y: o.y || 1800, s: o.s || 640, flip: o.flip || 1,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.6) * .004,
    lean: o.lean != null ? o.lean : .03, headTilt: o.headTilt || 0,
    arms: o.arms || { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: o.legs || { L: [.18, -.05], R: [.18, -.05] },
    face: o.face || { eyes: 'normal', look: [.6, 0], mouth: 'smile', browUp: .6, blink: blinkAt(t, o.blinks || []) },
    blush: o.blush,
  }));
  if (!o.legs) drawCrocs(ctx, x, o.y || 1800, o.s || 640);
}
function darmanStanding(ctx, t, x, o = {}) {
  drawStick(ctx, C(DARMAN, {
    x, y: o.y || 1800, s: o.s || 650, flip: o.flip || 1,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.4) * .004,
    lean: o.lean != null ? o.lean : .02, headTilt: o.headTilt || 0,
    arms: o.arms || { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: o.legs || { L: [.16, -.05], R: [.16, -.05] },
    face: o.face || { eyes: 'normal', look: [.6, 0], mouth: 'flat', browUp: .5, blink: blinkAt(t, o.blinks || []) },
    blush: o.blush,
  }));
  if (!o.legs) drawSandal(ctx, x, o.y || 1800, o.s || 650);
}

const SHOTS = [];
// 1 — HOOK: Pak Darman menuntun sepeda tua berderit di halaman
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  halaman(ctx, t, cam);
  const walkK = clamp(lt / 3.4), cx = lerp(360, 565, easeOut(walkK));
  const moving = walkK < 1;
  const wr = moving ? lt * 2.6 : 3.4 * 2.6;
  darmanStanding(ctx, t, cx - 375, {
    bob: moving ? Math.abs(Math.sin(t * 5)) * .008 : Math.sin(t * 2.4) * .004,
    lean: .07,
    arms: { L: [.4 + Math.sin(t * 5) * .2, -.2], R: { ik: [.52, -.52], bend: -1 } },
    legs: moving ? walkLegs(t, 5, .3) : { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.7, .25], mouth: 'flat', browUp: .4 },
  });
  drawSepeda(ctx, cx, 1772, 1.08, {
    t, wheelRot: wr, crankRot: wr * 1.4, mood: lt > 4.2 ? 'grin' : 'proud',
    look: [.55, -.15], wobble: moving ? 4.5 : 1.6, blink: blinkAt(t, [2.2, 4.9]),
  });
  drawCat(ctx, 905, 1808, 150, { pose: 'sit', t, eyes: 'open', look: [-.7, -.3], tilt: Math.sin(t * 2.2) * .08 });
  if (lt > .5 && lt < 2.6) fitText(ctx, 'kriet... kriet...', 545, 800, 72, '#ffd23a', 700, clamp((lt - .5) / .45) * clamp((2.6 - lt) / .4));
  const k = clamp((lt - 2.9) / .5) * clamp((6.0 - lt) / .45);
  fitText(ctx, 'SEPEDA TUA', 500, 292, 102, '#ffd23a', 780, k);
  fitText(ctx, 'BERDERIT!', 500, 414, 102, '#fff', 700, k);
} });
// 2 — Tao usul ganti baru; gelembung impian sepeda baru mengkilap
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .018);
  halaman(ctx, t, cam);
  const enterK = clamp(lt / 1.0), tx = lerp(60, 215, easeOut(enterK));
  taoStanding(ctx, t, tx, {
    bob: enterK < 1 ? Math.abs(Math.sin(t * 7)) * .01 : Math.sin(t * 3) * .005,
    lean: .06, headTilt: -.08,
    arms: enterK < 1
      ? { L: [.45 + Math.sin(t * 7) * .35, -.25], R: [.45 - Math.sin(t * 7) * .35, -.25] }
      : { L: POSE.hips.arms.L, R: { ik: [.6, -.62], bend: -1 } },
    legs: enterK < 1 ? runLegs(t) : { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.8, -.35], mouth: 'grin', browUp: 1 },
  });
  drawSepeda(ctx, 520, 1772, 1.08, {
    t, mood: lt > 2.2 ? 'wow' : 'proud', look: [-.8, -.2], wobble: 1.2,
    blink: blinkAt(t, [S[1] + 1.6]),
  });
  darmanStanding(ctx, t, 912, {
    flip: -1, arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    face: { eyes: 'normal', look: [-.7, .1], mouth: 'flat', browUp: .3 },
  });
  const bk = clamp((lt - 1.5) / .6);
  if (bk > 0) {
    ctx.save(); ctx.globalAlpha = bk;
    const sc = .6 + .4 * backOut(bk);
    ctx.translate(430, 560); ctx.scale(sc, sc); ctx.translate(-430, -560);
    drawSepedaBaru(ctx, 430, 700, .92, t);
    ctx.restore();
    labelTag(ctx, 430, 205, 'sepeda baru, lebih cepat!', bk, '#ffd23a', 50);
  }
  drawCat(ctx, 150, 1812, 140, { pose: 'sit', t, eyes: 'open', look: [.5, -.7] });
} });
// 3 — Pak Darman mengelus sepeda; kenangan sejak muda
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .016, 1040);
  halaman(ctx, t, cam);
  drawSepeda(ctx, 575, 1772, 1.1, {
    t, mood: 'happyClosed', look: [-.5, -.2], wobble: .7,
  });
  darmanStanding(ctx, t, 285, {
    lean: .09, headTilt: -.1,
    arms: { L: [.35, -.2], R: { ik: [.58, -.6 + Math.sin(t * 2.6) * .05], bend: -1 } },
    face: { eyes: 'happy', look: [.75, .15], mouth: 'smile', browUp: .8 },
    blush: true,
  });
  // hati kenangan melayang dari sadel
  for (let i = 0; i < 4; i++) {
    const k = (lt * .32 + i / 4) % 1;
    ctx.save(); ctx.globalAlpha = (1 - k) * .9;
    const hx = 500 + Math.sin(t * 1.8 + i * 2.2) * 46, hy = 1250 - k * 330, hs = 20 + k * 16;
    ctx.translate(hx, hy); ctx.rotate(Math.sin(t * 2 + i) * .25);
    ctx.beginPath();
    ctx.moveTo(0, hs * .85);
    ctx.bezierCurveTo(-hs * 1.25, hs * .1, -hs * .62, -hs * .95, 0, -hs * .38);
    ctx.bezierCurveTo(hs * .62, -hs * .95, hs * 1.25, hs * .1, 0, hs * .85);
    fillStroke(ctx, '#f06a8a', 4);
    ctx.restore();
  }
  taoStanding(ctx, t, 938, {
    flip: -1, arms: { L: { ik: [-.34, -.4], bend: 1 }, R: POSE.hips.arms.R },
    face: { eyes: 'normal', look: [-.8, -.1], mouth: 'flat', browUp: .7, blink: blinkAt(t, [S[2] + 2.4]) },
  });
  if (lt > 1.2) labelTag(ctx, 540, 760, 'sejak saya muda', clamp((lt - 1.2) / .5), '#ffd23a', 54);
  drawCat(ctx, 182, 1812, 138, { pose: 'sleep', t, eyes: 'closed', zzz: lt > 2 });
} });
// 4 — sepeda sedih membayangkan pojok gudang; awan gelap datang
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .018, 1060);
  halaman(ctx, t, cam, { grey: clamp(lt / 5.2) * .16 });
  drawRainCloud(ctx, lerp(1250, 800, clamp(lt / 4.6)), 300, 150, t);
  drawRainCloud(ctx, lerp(1450, 1080, clamp(lt / 4.6)), 430, 105, t);
  taoStanding(ctx, t, 205, {
    arms: { L: [.32, -.15], R: { ik: [.4, -.34], bend: -1 } },
    face: { eyes: 'normal', look: [.8, .2], mouth: 'frown', browUp: .9, browAng: .35 },
  });
  darmanStanding(ctx, t, 925, {
    flip: -1, arms: { L: POSE.hips.arms.L, R: [.35, -.2] },
    face: { eyes: 'normal', look: [-.65, .3], mouth: 'frown', browUp: .8 },
  });
  const droop = clamp(lt / 1.6);
  drawSepeda(ctx, 505, 1778, 1.1, {
    t, mood: 'sad', look: [-.25, .8], wobble: .5 + droop * .6,
    blink: blinkAt(t, [S[3] + 1.9, S[3] + 3.8]),
  });
  if (lt > 2.4) labelTag(ctx, 540, 830, 'besi tua di pojok gudang...', clamp((lt - 2.4) / .5), '#bfe3ff', 50);
  drawCat(ctx, 150, 1812, 138, { pose: 'sit', t, eyes: 'open', look: [.6, -.4], tilt: -.14 });
} });
// 5 — motor mogok + hujan turun; Pak Darman panik harus ke pasar
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  halaman(ctx, t, cam, { grey: .3 });
  drawRainCloud(ctx, 420, 270, 165, t);
  drawRainCloud(ctx, 860, 360, 125, t);
  // sepeda tua menunggu di kiri belakang
  drawSepeda(ctx, 292, 1648, .68, { t, mood: lt > 3.4 ? 'brave' : 'wow', look: [.8, -.1], wobble: 1 });
  drawMotor(ctx, 740, 1788, .94, { t, smoke: true, mogok: lt > .7, lean: .015 });
  const panic = lt > .8;
  darmanStanding(ctx, t, 462, {
    bob: panic ? Math.abs(Math.sin(t * 9)) * .012 : Math.sin(t * 3) * .005,
    lean: -.04, headTilt: panic ? Math.sin(t * 7) * .09 : 0,
    arms: panic
      ? { L: [2.45 + Math.sin(t * 10) * .35, .3], R: [2.45 - Math.sin(t * 10) * .35, .3] }
      : { L: { ik: [.55, -.55], bend: -1 }, R: [.4, -.3] },
    legs: panic ? { L: [.3 + Math.sin(t * 9) * .22, -.1], R: [.3 - Math.sin(t * 9) * .22, -.1] } : { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.75, -.25], mouth: 'o', browUp: 1 },
  });
  if (panic) { sweat(ctx, 335, 1085, 30, .95); sweat(ctx, 527, 1065, 26, .9); }
  taoStanding(ctx, t, 108, {
    arms: { L: [.35, -.2], R: { ik: [.42, -.42], bend: -1 } },
    face: { eyes: 'wide', look: [.85, -.2], mouth: 'o', browUp: 1 },
  });
  drawPuddle(ctx, 700, 1838, 250, 36, t);
  drawPuddle(ctx, 300, 1862, 170, 28, t);
  drawRain(ctx, t, .62);
  if (lt > 2.6) labelTag(ctx, 560, 760, 'pasar buka jam 6!', clamp((lt - 2.6) / .5), '#ffb03a', 56);
  if (lt > 1.0 && lt < 2.8) fitText(ctx, 'MOGOK!', 740, 905, 84, '#ffb03a', 520, clamp((lt - 1.0) / .4) * clamp((2.8 - lt) / .4));
} });
// 6 — Tao membawa sepeda tua; Pak Darman naik, Miko masuk keranjang
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .018);
  halaman(ctx, t, cam, { grey: .26 });
  drawRainCloud(ctx, 500, 260, 155, t);
  drawMotor(ctx, 905, 1708, .6, { t, smoke: true, mogok: false, lean: .03 });
  const pushK = clamp(lt / 1.5), cx = lerp(215, 520, easeOut(pushK));
  const mountK = clamp((lt - 2.0) / 1.1);
  taoStanding(ctx, t, cx - 335, {
    bob: pushK < 1 ? Math.abs(Math.sin(t * 6.4)) * .009 : Math.sin(t * 3) * .005,
    lean: .1,
    arms: pushK < 1
      ? { L: { ik: [.5, -.55], bend: -1 }, R: { ik: [.56, -.6], bend: -1 } }
      : { L: [2.3 + Math.sin(t * 7) * .2, .3], R: { ik: [.5, -.55], bend: -1 } },
    legs: pushK < 1 ? walkLegs(t, 6.4, .34) : { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.8, -.15], mouth: 'grin', browUp: 1 },
  });
  const wr = pushK * 3.4;
  drawSepeda(ctx, cx, 1778, 1.06, {
    t, wheelRot: wr, crankRot: wr * 1.4, mood: 'brave', look: [.7, -.2],
    wobble: pushK < 1 ? 3.6 : 1.4, basketCat: mountK > .45, catEyes: 'wide',
    bellRing: lt > 3.3,
  });
  if (mountK < 1) {
    const dx = lerp(760, cx - 118 * 1.06, easeOut(mountK));
    const hop = Math.sin(mountK * Math.PI) * 120;
    darmanStanding(ctx, t, dx, {
      y: 1800 - hop - mountK * 150, flip: mountK < .25 ? -1 : 1,
      bob: 0, lean: .06,
      arms: { L: { ik: [.42, -.5], bend: -1 }, R: { ik: [.5, -.55], bend: -1 } },
      legs: mountK > .3 ? pedalLegs(1.2) : walkLegs(t, 6, .3),
      face: { eyes: 'wide', look: [.6, .2], mouth: 'o', browUp: 1 },
    });
  } else {
    darmanRiding(ctx, t, cx, 1778, 1.06, {
      crank: 1.2, face: { eyes: 'wide', look: [.75, .1], mouth: 'o', browUp: 1 },
    });
  }
  drawPuddle(ctx, 480, 1852, 230, 34, t);
  drawRain(ctx, t, .58);
  if (lt > 1.7) labelTag(ctx, 500, 765, 'naik sepeda tua!', clamp((lt - 1.7) / .5), '#ffd23a', 56);
} });
// 7 — kayuh menembus hujan menuju pasar; Tao lari menemani
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02, 1040);
  const speed = 330, off = lt * speed;
  jalanBG(ctx, t, cam, { offset: off, grey: 1 });
  applyCam(ctx, cam, 1);
  greyWash(ctx, .14);
  drawRainCloud(ctx, 430, 255, 160, t);
  drawRainCloud(ctx, 880, 345, 120, t);
  const cx = 565 + Math.sin(t * 2.1) * 14, gy = 1786, ss = 1.07;
  const wr = lt * 7.2, crank = lt * 9.5;
  taoStanding(ctx, t, 138, {
    y: 1812, s: 625, bob: Math.abs(Math.sin(t * 8.5)) * .013, lean: .14,
    arms: { L: [.55 + Math.sin(t * 8.5) * .45, -.5], R: [.55 - Math.sin(t * 8.5) * .45, -.5] },
    legs: runLegs(t),
    face: { eyes: 'wide', look: [.8, -.1], mouth: 'grin', browUp: 1 },
  });
  drawSepeda(ctx, cx, gy, ss, {
    t, wheelRot: wr, crankRot: crank, mood: 'brave', look: [.85, -.05],
    wobble: 3.2, basketCat: true, catEyes: 'wide',
  });
  darmanRiding(ctx, t, cx, gy, ss, {
    crank, face: { eyes: 'wide', look: [.8, .05], mouth: 'teeth', browUp: 1 },
  });
  drawWheelSplash(ctx, cx - 215 * ss, gy - 8, t, 1);
  drawWheelSplash(ctx, cx + 215 * ss, gy - 8, t + .4, .85);
  drawPuddle(ctx, 350, 1868, 200, 30, t);
  drawPuddle(ctx, 830, 1848, 170, 27, t);
  drawRain(ctx, t, .66);
  if (lt > .6 && lt < 2.7) fitText(ctx, 'kriet... kriet...', 545, 795, 68, '#bfe3ff', 700, clamp((lt - .6) / .45) * clamp((2.7 - lt) / .4));
  if (lt > 3.1) labelTag(ctx, 545, 795, 'nggak akan berhenti!', clamp((lt - 3.1) / .5), '#ffd23a', 56);
} });
// 8 — tiba di pasar tepat waktu; hujan reda, matahari muncul
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  const clearK = clamp(lt / 2.2);
  jalanBG(ctx, t, cam, { offset: 1600 + lt * 60 * (1 - clearK), grey: 1 - clearK });
  applyCam(ctx, cam, 1);
  if (clearK < 1) greyWash(ctx, .14 * (1 - clearK));
  drawPasar(ctx, 545, 1585, .92, t, { clock: true, clockK: clamp(.55 + lt / 3.4) });
  const arriveK = clamp(lt / 1.7), cx = lerp(160, 565, easeOut(arriveK));
  const gy = 1792, ss = 1.04;
  const wr = arriveK * 9, crank = arriveK * 12;
  taoStanding(ctx, t, Math.max(138, cx - 430), {
    y: 1812, s: 620, bob: arriveK < 1 ? Math.abs(Math.sin(t * 8.5)) * .012 : Math.abs(Math.sin(t * 6)) * .01,
    lean: .12,
    arms: arriveK < 1
      ? { L: [.55 + Math.sin(t * 8.5) * .45, -.5], R: [.55 - Math.sin(t * 8.5) * .45, -.5] }
      : { L: [2.5 + Math.sin(t * 8) * .3, .3], R: [2.5 - Math.sin(t * 8) * .3, .3] },
    legs: arriveK < 1 ? runLegs(t) : { L: [.22, -.08], R: [.22, -.08] },
    face: { eyes: 'happy', look: [.7, -.3], mouth: 'grin', browUp: 1 },
  });
  drawSepeda(ctx, cx, gy, ss, {
    t, wheelRot: wr, crankRot: crank, mood: arriveK >= 1 ? 'grin' : 'brave',
    look: [.6, -.35], wobble: arriveK < 1 ? 3 : 1, basketCat: true,
    catEyes: arriveK >= 1 ? 'happy' : 'wide', bellRing: lt > 2.0 && lt < 3.4,
  });
  if (arriveK < 1) {
    darmanRiding(ctx, t, cx, gy, ss, {
      crank, face: { eyes: 'wide', look: [.75, -.2], mouth: 'o', browUp: 1 },
    });
  } else {
    const downK = clamp((lt - 1.9) / .8);
    darmanStanding(ctx, t, lerp(cx - 118 * ss, cx - 212, easeOut(downK)), {
      y: lerp(gy - 178 * ss + 12, 1800, easeOut(downK)), s: 640,
      lean: .06, headTilt: -.08,
      arms: downK >= 1
        ? { L: [.35, -.2], R: { ik: [.56, -.58 + Math.sin(t * 2.6) * .05], bend: -1 } }
        : { L: { ik: [.4, -.5], bend: -1 }, R: { ik: [.48, -.55], bend: -1 } },
      legs: downK >= 1 ? { L: [.16, -.05], R: [.16, -.05] } : pedalLegs(crank),
      face: { eyes: 'happy', look: [.75, .1], mouth: 'grin', browUp: 1 },
      blush: true,
    });
  }
  if (clearK > .35) for (let i = 0; i < 4; i++) sparkle(ctx, 180 + i * 240, 420 + Math.sin(t * 2.6 + i * 2) * 36, 26, clearK);
  if (lt > 2.3) labelTag(ctx, 540, 735, 'tepat waktu!', clamp((lt - 2.3) / .5), '#ffd23a', 60);
  if (lt < 1.9) drawRain(ctx, t, .5 * (1 - clearK));
} });
// 9 — moral: Tao mengelap sepeda, Pak Darman pegang oli, sepeda bersinar
SHOTS.push({ start: S[8], end: S[9], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016, 1040);
  halaman(ctx, t, cam);
  const shineK = clamp((lt - 1.4) / 3.2);
  taoStanding(ctx, t, 238, {
    lean: .1, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.52, -.5 + Math.sin(t * 6) * .09], bend: -1 } },
    face: { eyes: 'happy', look: [.8, -.05], mouth: 'smile', browUp: .9 },
    blush: true,
  });
  drawSepeda(ctx, 590, 1776, 1.1, {
    t, mood: shineK > .5 ? 'grin' : 'happyClosed', look: [-.55, -.2],
    wobble: .6, shine: shineK > .35 ? 1 : 0, armWave: clamp((lt - 3.6) / .8) * .8,
  });
  drawLap(ctx, 512, 1428 + Math.sin(t * 6) * 34, .92, t);
  darmanStanding(ctx, t, 878, {
    flip: -1, lean: -.03,
    arms: { L: { ik: [-.42, -.52], bend: 1 }, R: POSE.hips.arms.R },
    face: { eyes: 'happy', look: [-.7, .1], mouth: 'smile', browUp: .9 },
    blush: true,
  });
  drawOli(ctx, 732, 1472 + Math.sin(t * 2.4) * 5, .9, -.14);
  drawCat(ctx, 845, 1814, 142, { pose: 'sleep', t, eyes: 'closed', zzz: lt > 2.4 });
  if (lt > 3.2) fitText(ctx, 'setia itu dirawat', 500, 770, 64, '#ffd23a', 800, clamp((lt - 3.2) / .55));
} });
// 10 — punchline kring kring + Miko kibas air + CTA
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .018);
  halaman(ctx, t, cam);
  const laugh = Math.abs(Math.sin(t * 7.5)) * .012;
  taoStanding(ctx, t, 205, {
    bob: laugh, lean: .09, headTilt: -.12,
    arms: { L: { ik: [-.34, -.42], bend: 1 }, R: { ik: [.34, -.42], bend: -1 } },
    face: { eyes: 'happy', mouth: 'grin', browUp: 1 },
    blush: true,
  });
  drawSepeda(ctx, 545, 1776, 1.1, {
    t, mood: 'grin', look: [-.4, -.25], wobble: 1.1, shine: 1,
    armWave: .9, bellRing: lt > 3.9,
  });
  darmanStanding(ctx, t, 862, {
    flip: -1, bob: Math.abs(Math.sin(t * 5.2)) * .009, lean: -.05,
    arms: lt > 3.9
      ? { L: { ik: [-.55, -.78 + Math.sin(t * 13) * .05], bend: 1 }, R: POSE.hips.arms.R }
      : { L: { ik: [-.45, -.55], bend: 1 }, R: { ik: [-.3, -.4], bend: 1 } },
    face: { eyes: 'happy', look: [-.65, -.1], mouth: 'grin', browUp: 1 },
    blush: true,
  });
  if (lt <= 3.9) drawOli(ctx, 752, 1458, .88, -.5 - Math.sin(t * 3) * .12);
  // tetes oli jatuh ke rantai
  if (lt > .8 && lt < 3.9) {
    const k = (t * 1.5) % 1;
    ctx.save(); ctx.globalAlpha = 1 - k * .5;
    ctx.beginPath(); ctx.moveTo(705, 1330 + k * 190);
    ctx.quadraticCurveTo(721, 1362 + k * 190, 705, 1384 + k * 190);
    ctx.quadraticCurveTo(689, 1362 + k * 190, 705, 1330 + k * 190);
    fillStroke(ctx, '#e8b64a', 4);
    ctx.restore();
  }
  // Miko mengibaskan sisa air hujan
  const shakeK = clamp((lt - 4.4) / .5) * clamp((7.2 - lt) / .6);
  drawCat(ctx, 828, 1814, 142, {
    pose: 'stand', t, flip: -1, eyes: shakeK > 0 ? 'happy' : 'open',
    mouth: 'smile', look: [-.6, -.3], tilt: Math.sin(t * 16) * .14 * shakeK,
  });
  if (shakeK > 0) drawSplash(ctx, 828, 1620, 150, t, shakeK);
  if (lt > 4.1 && lt < 6.4) fitText(ctx, 'kring, kring!', 520, 790, 76, '#ffd23a', 720, clamp((lt - 4.1) / .45) * clamp((6.4 - lt) / .4));
  const cta = clamp((lt - 6.2) / .55);
  if (cta > 0) {
    fitText(ctx, 'Follow Taotaoo', 500, 300, 84, '#fff', 760, cta);
    fitText(ctx, 'buat cerita berikutnya!', 500, 402, 60, '#ffd23a', 780, cta);
  }
} });
