// ---------- Taotaoo: Lampu Jalan yang Takut Gelap ----------
// S = start tiap line VO (audio/timing.json), TOTAL 56.5 dtk, 60fps (lib.js)
const S = [0.15, 4.8, 10.0, 17.4, 24.0, 31.6, 37.6, 43.4, 50.2];
const TOTAL = 56.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const IBU = { cols: ['#c94f7c', '#c94f7c'], hat: 'bun', skin: '#e0a878', belt: false, dress: '#c94f7c' };
const ANAK = { cols: ['#2f9e8f', '#2f9e8f'], hat: 'hair', skin: '#eab27e', belt: false, shorts: '#2a3f8f' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
// geografi tetap: pos ronda kiri, lampu kanan, pohon mangga kiri belakang
const LAMP_X = 820, BASE = 1785, HEAD_Y = BASE - 1175;
const POS_X = 320, POS_Y = 1625;
const flicker = (t, amt = .35) => clamp(.88 - amt * Math.max(0, Math.sin(t * 19) * Math.sin(t * 7.7 + 1)), .3, 1);
const steady = t => .96 + .04 * Math.sin(t * 2.2);
const seatedLegs = { L: [.95, -1.75], R: [.95, -1.75] };
const walkLegs = (t, sp = 5.2, amp = .3) => ({
  L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12],
});
function scene(ctx, t, cam, dusk, glow, radius) {
  tikunganBG(ctx, t, cam, { dusk });
  applyCam(ctx, cam, 1);
  drawMangoTree(ctx, 95, 1305, 1.02, t, dusk);
  drawPosRonda(ctx, POS_X, POS_Y, 1, dusk);
  drawLampGlow(ctx, LAMP_X, HEAD_Y, BASE, glow, radius);
}
function taoSeated(ctx, t, o = {}) {
  drawStick(ctx, C(TAO, {
    x: 300, y: POS_Y + 12, s: 580, bob: o.bob != null ? o.bob : Math.sin(t * 2.4) * .004,
    lean: o.lean != null ? o.lean : .04, headTilt: o.headTilt || 0,
    arms: o.arms || { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.3, -.3], bend: -1 } },
    legs: seatedLegs,
    face: o.face || { eyes: 'happy', look: [.7, -.3], mouth: 'smile', browUp: .7 },
    blush: o.blush,
  }));
}

const SHOTS = [];
// 1 — HOOK senja: lampu berkedip gemetar menatap gelap yang datang
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .022);
  const glow = flicker(t, .42);
  scene(ctx, t, cam, lerp(.12, .45, clamp(lt / 4.8)), glow, 360);
  drawTreeShadow(ctx, 430, 1660, .85, t, .22);
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'scared', shake: 3.2, look: [Math.sin(t * 1.8) * .8, .25] });
  const k = clamp((lt - .45) / .5) * clamp((4.45 - lt) / .45);
  fitText(ctx, 'LAMPU TAKUT', 480, 285, 104, '#ffd23a', 760, k);
  fitText(ctx, 'GELAP?!', 480, 408, 104, '#fff', 640, k);
} });
// 2 — Tao lewat bawa kantong belanja, berhenti menatap lampu
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  const glow = flicker(t, .36);
  scene(ctx, t, cam, lerp(.45, .62, clamp(lt / 5.2)), glow, 370);
  drawTreeShadow(ctx, 450, 1670, .9, t, .3);
  const walkK = clamp(lt / 1.15), tx = lerp(105, 262, easeOut(walkK));
  const walking = walkK < 1;
  drawStick(ctx, C(TAO, {
    x: tx, y: 1790, s: 660, bob: walking ? Math.abs(Math.sin(t * 6)) * .008 : Math.sin(t * 2.6) * .004,
    lean: walking ? .06 : .03, headTilt: walking ? 0 : -.14,
    arms: walking
      ? { L: [.4 + Math.sin(t * 6) * .25, -.2], R: [.45, -.55] }
      : { L: POSE.hips.arms.L, R: { ik: [.42, -.34], bend: -1 } },
    legs: walking ? walkLegs(t, 6, .34) : { L: [.18, -.05], R: [.18, -.05] },
    face: walking
      ? { eyes: 'normal', look: [.6, -.2], mouth: 'flat', browUp: .4 }
      : { eyes: 'wide', look: [.85, -.65], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[1] + 3.4]) },
  }));
  drawBag(ctx, tx + 128, 1478 + (walking ? Math.sin(t * 6) * 9 : Math.sin(t * 2.2) * 4), 1, Math.sin(t * 3) * .07);
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'scared', shake: 2.6, look: [-.85, .55] });
  if (lt > 2.7) labelTag(ctx, 455, 790, 'masa takut gelap?', clamp((lt - 2.7) / .5), '#ffd23a', 52);
} });
// 3 — bayangan pohon mangga bergerak kena angin, lampu makin berkedip
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.1 + lt * .014, 1080);
  const glow = flicker(t, .5);
  scene(ctx, t, cam, lerp(.62, .78, clamp(lt / 7.4)), glow, 380);
  drawTreeShadow(ctx, 500, 1695, 1.3, t, .56);
  const R = rng(9);
  for (let i = 0; i < 12; i++) {
    const bx = R() * 1200, by = 700 + R() * 800, sp = 90 + R() * 130;
    const x = ((bx + t * sp) % 1250) - 80, y = by + Math.sin(t * 2.4 + i * 2) * 34;
    ellipse(ctx, x, y, 17, 9, t * 2 + i); fillStroke(ctx, '#3f7d36', 3);
  }
  const startle = clamp((lt - 3.6) / .4) * clamp((6.4 - lt) / .6);
  drawStick(ctx, C(TAO, {
    x: 252, y: 1792, s: 640, bob: Math.sin(t * 3) * .004, lean: .02 - startle * .05, headTilt: -.1,
    arms: startle > .4
      ? { L: [1.9, .3], R: { ik: [.42, -.34], bend: -1 } }
      : { L: POSE.hips.arms.L, R: { ik: [.42, -.34], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.5, .55], mouth: 'o', browUp: .9 },
  }));
  drawBag(ctx, 382, 1492 + Math.sin(t * 2.2) * 4, .95, Math.sin(t * 3) * .06);
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'scared', shake: 4.2, look: [-.45, .8] });
  if (lt > .8 && lt < 3.2) fitText(ctx, 'krik... krik...', 330, 1010, 58, '#bfe3ff', 560, clamp((lt - .8) / .5) * clamp((3.2 - lt) / .4));
  if (lt > 4.1) labelTag(ctx, 470, 800, 'bayangan pohon mangga', clamp((lt - 4.1) / .5), '#bfe3ff', 47);
} });
// 4 — ibu + anak melewati lingkaran cahaya dengan tenang
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  const braveK = clamp((lt - 2.6) / 1.6);
  const glow = lerp(flicker(t, .3), steady(t), braveK);
  scene(ctx, t, cam, lerp(.78, .88, clamp(lt / 6.6)), glow, lerp(385, 485, braveK));
  drawTreeShadow(ctx, 430, 1675, .95, t, .34);
  drawStick(ctx, C(TAO, {
    x: 248, y: 1792, s: 640, bob: Math.sin(t * 2.6) * .004, lean: .06, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.62, -.58], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.85, .1], mouth: 'smile', browUp: .8 },
    blush: true,
  }));
  drawBag(ctx, 372, 1505, .9, .04);
  const wk = clamp((lt - .35) / 5.9);
  const ix = lerp(1240, 150, wk), ax = ix - 205;
  const wave = ix < 980 && ix > 620;
  drawStick(ctx, C(IBU, {
    x: ix, y: 1795, s: 650, flip: -1, bob: Math.abs(Math.sin(t * 5.4)) * .007, lean: -.03,
    arms: { L: [.45, -.5], R: [.4 + Math.sin(t * 5.4) * .22, -.2] },
    legs: walkLegs(t, 5.4, .28),
    face: { eyes: 'happy', look: [-.5, -.35], mouth: 'smile', browUp: .7 },
  }));
  drawBag(ctx, ix - 150, 1495 + Math.sin(t * 5.4) * 8, .92, Math.sin(t * 2.8) * .07);
  drawStick(ctx, C(ANAK, {
    x: ax, y: 1795, s: 425, flip: -1, bob: Math.abs(Math.sin(t * 6.4)) * .01, lean: -.04,
    arms: wave ? { L: [2.45 + Math.sin(t * 9) * .3, .25], R: [.4, -.2] } : { L: [.4, -.2], R: [.4 - Math.sin(t * 6.4) * .25, -.2] },
    legs: walkLegs(t, 6.4, .36),
    face: { eyes: 'happy', look: [-.4, -.7], mouth: 'grin', browUp: .9 },
  }));
  drawLamp(ctx, LAMP_X, BASE, t, {
    glow, mood: braveK > .5 ? 'brave' : 'sad', shake: (1 - braveK) * 2.2,
    look: [clamp((ix - LAMP_X) / 420, -1, 1), .75], armWave: braveK * .5,
  });
  if (lt > 4.3) labelTag(ctx, 500, 800, 'berani karena cahayamu', clamp((lt - 4.3) / .5), '#ffd23a', 48);
} });
// 5 — Tao duduk di pos ronda, Miko datang tidur di lingkaran cahaya
SHOTS.push({ start: S[4], end: 27.4, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  const glow = steady(t);
  scene(ctx, t, cam, .9, glow, 495);
  drawBag(ctx, 138, POS_Y - 118, .88, .03);
  taoSeated(ctx, t, {
    arms: { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.55, -.42], bend: -1 } },
    face: { eyes: 'happy', look: [.8, .25], mouth: 'smile', browUp: .8 },
    blush: true,
  });
  const mk = clamp(lt / 1.7);
  if (mk < 1) {
    drawCat(ctx, lerp(1010, 555, easeOut(mk)), 1792, 160, { pose: 'walk', t, flip: -1, eyes: 'open', mouth: 'smile', look: [-.6, -.2] });
  } else {
    drawCat(ctx, 540, 1792, 165, { pose: 'sleep', t, eyes: 'closed', zzz: lt > 2.5 });
  }
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'brave', look: [-.35, .8], armWave: .4 });
  if (lt > 1.9) labelTag(ctx, 400, 772, 'ditemani malam ini', clamp((lt - 1.9) / .5), '#ffd23a', 50);
} });
// 6 — Tao menunjuk bintang, hitung satu dua tiga
SHOTS.push({ start: 27.4, end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .018, 980);
  const glow = steady(t);
  scene(ctx, t, cam, lerp(.93, 1, clamp(lt / 4.2)), glow, 515);
  drawBag(ctx, 138, POS_Y - 118, .88, .03);
  taoSeated(ctx, t, {
    lean: .02, headTilt: -.22,
    arms: { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.5, -1.0], bend: -1 } },
    face: { eyes: 'wide', look: [.55, -.85], mouth: 'grin', browUp: 1 },
  });
  drawCat(ctx, 540, 1792, 165, { pose: 'sleep', t, eyes: 'closed', zzz: true });
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'happy', look: [-.25, -.9], armWave: .5, tilt: -.05 });
  const stars = [[415, 320, '1', 1.0], [585, 225, '2', 1.9], [715, 345, '3', 2.8]];
  for (const [sx2, sy2, num, at] of stars) {
    if (lt < at) continue;
    const k = clamp((lt - at) / .45);
    sparkle(ctx, sx2, sy2, 30 + 12 * Math.sin(t * 3 + at * 4), .95);
    fitText(ctx, num, sx2 + 52, sy2 + 6, 66, '#ffe14d', 120, k);
  }
  const words6 = [['satu...', 1.0], ['dua...', 1.9], ['tiga!', 2.8]];
  for (const [w, at] of words6) {
    if (lt >= at && lt < at + .95) fitText(ctx, w, 430, 835, 62, '#bfe3ff', 520, clamp((lt - at) / .3) * clamp((at + .95 - lt) / .25));
  }
} });
// 7 — langit gelap berbintang, cahaya stabil, lingkaran terang melebar
SHOTS.push({ start: S[5], end: 36.8, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .02);
  const glow = steady(t);
  const radius = lerp(515, 575, clamp(lt / 3.4));
  scene(ctx, t, cam, 1, glow, radius);
  drawBag(ctx, 138, POS_Y - 118, .88, .03);
  taoSeated(ctx, t, {
    face: { eyes: 'happy', look: [.75, -.45], mouth: 'smile', browUp: .8 },
    blush: true,
  });
  drawCat(ctx, 540, 1792, 168, { pose: 'sleep', t, eyes: 'closed', zzz: true });
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'brave', look: [-.4, .45], armWave: .65, blink: blinkAt(t, [S[5] + 2.1]) });
  for (let i = 0; i < 5; i++) {
    sparkle(ctx, LAMP_X - 260 + i * 130, 430 + Math.sin(t * 2 + i * 1.9) * 42, 24, .55 + .4 * Math.sin(t * 2.6 + i));
  }
  if (lt > 3.0) labelTag(ctx, 495, 788, 'cahayaku nggak padam', clamp((lt - 3.0) / .5), '#ffd23a', 50);
} });
// 8 — Pak Darman pulang, senter mati, meraba menuju cahaya lampu
SHOTS.push({ start: 36.8, end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  const glow = steady(t);
  scene(ctx, t, cam, 1, glow, 575);
  drawBag(ctx, 138, POS_Y - 118, .88, .03);
  taoSeated(ctx, t, {
    arms: { L: { ik: [-.3, -.3], bend: 1 }, R: [2.3 + Math.sin(t * 6) * .18, .3] },
    face: { eyes: 'wide', look: [.9, .05], mouth: 'o', browUp: 1 },
  });
  drawCat(ctx, 540, 1792, 168, { pose: 'sleep', t, eyes: lt > 1 ? 'one' : 'closed', look: [.7, -.3], zzz: lt <= 1 });
  const dk = clamp((lt - .55) / 4.9);
  const dx = lerp(1265, 725, easeOut(dk));
  const senterOn = lt < .5 ? 1 : lt < .78 ? (Math.sin(t * 55) > 0 ? .85 : .08) : 0;
  const groping = lt > .85 && dk < 1;
  drawStick(ctx, C(DARMAN, {
    x: dx, y: 1792, s: 650, flip: -1, bob: dk < 1 ? Math.abs(Math.sin(t * 4.2)) * .007 : Math.sin(t * 2.4) * .004,
    lean: groping ? -.12 : -.03, headTilt: groping ? .12 : 0,
    arms: groping
      ? { L: { ik: [-.62, -.55 + Math.sin(t * 3.4) * .1], bend: 1 }, R: { ik: [-.55, -.72], bend: 1 } }
      : { L: { ik: [-.55, -.68], bend: 1 }, R: [.4 + Math.sin(t * 4.2) * .2, -.2] },
    legs: dk < 1 ? walkLegs(t, 4.2, .26) : { L: [.16, -.05], R: [.16, -.05] },
    face: lt < .8
      ? { eyes: 'normal', look: [-.7, .2], mouth: 'flat', browUp: .4 }
      : dk < 1
        ? { eyes: 'wide', look: [-.85, .35], mouth: 'o', browUp: 1 }
        : { eyes: 'happy', look: [-.6, -.55], mouth: 'grin', browUp: .9 },
  }));
  drawSenter(ctx, dx - 118, 1420 + (groping ? Math.sin(t * 3.4) * 14 : 0), Math.PI - .16, senterOn, 400);
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'happy', look: [.45, .7], armWave: .8 });
  if (lt > .95 && lt < 3.4) labelTag(ctx, 690, 862, 'senternya mati!', clamp((lt - .95) / .45) * clamp((3.4 - lt) / .4), '#ffb03a', 54);
  if (dk >= 1) labelTag(ctx, 560, 800, 'untung ada kamu, Lampu', clamp((lt - 5.5) / .5), '#ffd23a', 47);
} });
// 9 — Pak Darman duduk di pos dan ngorok; kalimat kunci lampu
SHOTS.push({ start: S[7], end: S[8], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  const glow = steady(t);
  scene(ctx, t, cam, 1, glow, 575);
  drawBag(ctx, 138, POS_Y - 118, .88, .03);
  taoSeated(ctx, t, {
    face: { eyes: 'happy', look: [.8, -.5], mouth: 'smile', browUp: .8 },
    blush: true,
  });
  const nod = Math.sin(t * 1.55) * .07;
  drawStick(ctx, C(DARMAN, {
    x: 540, y: POS_Y + 12, s: 580, bob: Math.sin(t * 1.55) * .005,
    lean: .1 + nod * .5, headTilt: .24 + nod,
    arms: { L: { ik: [-.3, -.28], bend: 1 }, R: { ik: [.3, -.28], bend: -1 } },
    legs: seatedLegs,
    face: { eyes: 'happy', mouth: 'o', browUp: .3 },
  }));
  if (lt > 1.1) drawSnore(ctx, 612, 1175, t, .8);
  drawCat(ctx, 540, 1792, 168, { pose: 'sleep', t, eyes: 'closed', zzz: true });
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'brave', look: [-.45, .5], armWave: .35, blink: blinkAt(t, [S[7] + 3.2]) });
  if (lt > 4.55) fitText(ctx, 'tetap menyala, walau takut', 500, 772, 60, '#ffd23a', 770, clamp((lt - 4.55) / .55));
} });
// 10 — punchline ngorok vs Miko tutup telinga, Tao tertawa, CTA
SHOTS.push({ start: S[8], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .018);
  const glow = .96 + .04 * Math.sin(t * 3.1);
  scene(ctx, t, cam, 1, glow, 585);
  drawBag(ctx, 138, POS_Y - 118, .88, .03);
  const laugh = Math.abs(Math.sin(t * 7.5)) * .012;
  taoSeated(ctx, t, {
    bob: laugh, lean: .1, headTilt: -.12,
    arms: { L: { ik: [-.34, -.42], bend: 1 }, R: { ik: [.34, -.42], bend: -1 } },
    face: { eyes: 'happy', mouth: 'grin', browUp: 1 },
    blush: true,
  });
  const nod = Math.sin(t * 1.9) * .1;
  drawStick(ctx, C(DARMAN, {
    x: 540, y: POS_Y + 12, s: 580, bob: Math.sin(t * 1.9) * .007,
    lean: .13 + nod * .5, headTilt: .3 + nod,
    arms: { L: { ik: [-.3, -.28], bend: 1 }, R: { ik: [.3, -.28], bend: -1 } },
    legs: seatedLegs,
    face: { eyes: 'happy', mouth: 'o', browUp: .3 },
  }));
  drawSnore(ctx, 618, 1165, t, 1.3);
  drawCat(ctx, 540, 1792, 168, { pose: 'sleep', t, eyes: 'closed', zzz: false });
  for (const [px, py, rot] of [[614, 1608, -.5], [720, 1618, .5]]) {
    ellipse(ctx, px, py + Math.sin(t * 7.5) * 3, 34, 22, rot); fillStroke(ctx, MIKO.fur, 6);
    ellipse(ctx, px, py + Math.sin(t * 7.5) * 3, 17, 11, rot); ctx.fillStyle = '#fff'; ctx.fill();
  }
  drawLamp(ctx, LAMP_X, BASE, t, { glow, mood: 'happy', look: [-.5, .55], armWave: 1, tilt: Math.sin(t * 5.5) * .03 });
  if (lt > 1.5 && lt < 3.6) fitText(ctx, 'kalah sama ngorok!', 480, 788, 60, '#ffb03a', 720, clamp((lt - 1.5) / .45) * clamp((3.6 - lt) / .4));
  const cta = clamp((lt - 3.45) / .55);
  if (cta > 0) {
    fitText(ctx, 'Follow Taotaoo', 490, 300, 84, '#fff', 760, cta);
    fitText(ctx, 'buat cerita berikutnya!', 490, 402, 60, '#ffd23a', 780, cta);
  }
} });
