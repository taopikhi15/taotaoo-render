// ---------- Taotaoo: Hadiah Kecil untuk Tetangga Sebelah ----------
// S = start tiap line VO (audio/timing.json), TOTAL 55.0 dtk, 60fps (lib.js)
// Geografi tetap: rumah Tao kiri, rumah Bu Lastri kanan, gerbang tengah,
// pot melati kanan (x 925). Tokoh tetap tidak berubah antaradegan.
const S = [0.15, 4.2, 8.4, 13.6, 17.8, 21.8, 27.0, 32.8, 39.6, 45.0, 50.4];
const TOTAL = 55.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
// Bu Lastri: ibu tua tetangga sebelah, sanggul abu, kacamata bulat, daster ungu
const BU = { cols: ['#7a4bc4', '#7a4bc4'], hat: 'greybun', skin: '#e0a878', belt: false, dress: '#7a4bc4', glasses: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const BASE = 1795, POT_X = 925;
const walkLegs = (t, sp = 5.2, amp = .3) => ({
  L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12],
});
const standLegs = { L: [.18, -.05], R: [.18, -.05] };
function scene(ctx, t, cam, gateOpen = 0, potMode = 'layu') {
  duaRumahBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawGateFence(ctx, t, gateOpen);
  drawPot(ctx, POT_X, 1765, 1.05, potMode, t);
}
function tao(ctx, t, o = {}) {
  drawStick(ctx, C(TAO, {
    x: o.x != null ? o.x : 330, y: BASE, s: o.s || 650,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.6) * .004,
    lean: o.lean != null ? o.lean : .03, headTilt: o.headTilt || 0,
    squash: o.squash, flip: o.flip,
    arms: o.arms || { L: { ik: [.16, -.36], bend: 1 }, R: { ik: [.34, -.38], bend: -1 } },
    legs: o.legs || standLegs,
    face: o.face || { eyes: 'normal', look: [.6, .2], mouth: 'flat', browUp: .5 },
    blush: o.blush,
  }));
}
function bu(ctx, t, o = {}) {
  drawStick(ctx, C(BU, {
    x: o.x != null ? o.x : 800, y: BASE, s: o.s || 600, flip: o.flip,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.2) * .003,
    lean: o.lean != null ? o.lean : -.04, headTilt: o.headTilt || 0,
    arms: o.arms || { L: [.35, -.2], R: [.35, -.2] },
    legs: o.legs || standLegs,
    face: o.face || { eyes: 'happy', look: [-.5, .2], mouth: 'smile', browUp: .6 },
    blush: o.blush,
  }));
}
function darman(ctx, t, o = {}) {
  drawStick(ctx, C(DARMAN, {
    x: o.x != null ? o.x : 750, y: BASE, s: o.s || 650, flip: o.flip != null ? o.flip : -1,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.4) * .004,
    lean: o.lean != null ? o.lean : -.03, headTilt: o.headTilt || 0,
    arms: o.arms || { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: o.legs || standLegs,
    face: o.face || { eyes: 'normal', look: [.6, .1], mouth: 'flat', browUp: .4 },
    blush: o.blush,
  }));
}

const SHOTS = [];
// 1 — HOOK: Tao gemetar memegang sekuntum melati di depan gerbang
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .018);
  scene(ctx, t, cam, 0, 'layu');
  const tremble = Math.sin(t * 16) * 3;
  tao(ctx, t, {
    x: 335, lean: .06, headTilt: .12,
    face: { eyes: 'wide', look: [.75, .65], mouth: 'o', browUp: 1, blink: blinkAt(t, [2.6]) },
  });
  drawMelati(ctx, 335 + 221 + tremble, BASE - 247 - 88, 36, .18 + Math.sin(t * 16) * .03, .25);
  sweat(ctx, 335 - 128, BASE - 560 + Math.sin(t * 7) * 7, 25, .95);
  sweat(ctx, 335 + 138, BASE - 520 + Math.cos(t * 8) * 7, 19, .8);
  drawCat(ctx, 715, BASE, 155, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [-.7, -.35] });
  const k = clamp((lt - .4) / .5) * clamp((3.85 - lt) / .4);
  fitText(ctx, 'CUMA SATU', 540, 272, 104, '#ffd23a', 800, k);
  fitText(ctx, 'BUNGA?!', 540, 398, 104, '#fff', 800, k);
} });
// 2 — Bu Lastri menyiram pot kosong, Tao mengintip dari gerbang
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  scene(ctx, t, cam, 0, 'layu');
  tao(ctx, t, {
    x: 252, lean: .1, headTilt: -.08,
    arms: { L: { ik: [.14, -.3], bend: 1 }, R: { ik: [.3, -.32], bend: -1 } },
    face: { eyes: 'wide', look: [.9, .3], mouth: 'flat', browUp: .9 },
  });
  drawMelati(ctx, 252 + 195, BASE - 208 - 80, 32, .22, .3);
  const pour = clamp((lt - .5) / .6) * clamp((3.7 - lt) / .5);
  bu(ctx, t, {
    x: 668, lean: .07, headTilt: .14,
    arms: { L: [.35, -.2], R: { ik: [.44, -.3], bend: -1 } },
    face: { eyes: 'normal', look: [.85, .7], mouth: 'frown', browUp: .3, blink: blinkAt(t, [S[1] + 2.2]) },
  });
  drawWateringCan(ctx, 868, 1552 + Math.sin(t * 2.2) * 4, .88, -.32 * pour, pour, t);
  if (lt > 1.0 && lt < 3.9) labelTag(ctx, 540, 838, 'pagi, Melati...', clamp((lt - 1.0) / .5) * clamp((3.9 - lt) / .4), '#ffd23a', 52);
} });
// 3 — Tao bercerita ke Pak Darman: pot itu sudah lama layu
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .013);
  scene(ctx, t, cam, 0, 'layu');
  drawWateringCan(ctx, 812, 1748, .8, 0, 0, t);
  tao(ctx, t, {
    x: 318, lean: .05,
    arms: { L: { ik: [.16, -.36], bend: 1 }, R: { ik: [.58, -.52], bend: -1 } },
    face: { eyes: 'normal', look: [.85, .15], mouth: 'flat', browUp: .8 },
  });
  drawMelati(ctx, 318 + 104, BASE - 234 - 84, 33, .1, .2);
  darman(ctx, t, {
    x: 712, headTilt: -.1,
    face: { eyes: 'half', look: [.7, .3], mouth: 'smirk', browUp: .3, blink: blinkAt(t, [S[2] + 3.1]) },
  });
  if (lt > 2.4) labelTag(ctx, 540, 838, 'potnya sudah layu', clamp((lt - 2.4) / .5), '#bfe3ff', 50);
} });
// 4 — Pak Darman meledek, Tao mengkerut, bunga ikut menunduk
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .014);
  scene(ctx, t, cam, 0, 'layu');
  const shrink = clamp(lt / 1.6);
  tao(ctx, t, {
    x: 322, lean: .1 * shrink, headTilt: .2 * shrink, squash: 1 - .055 * shrink,
    bob: Math.sin(t * 3) * .003,
    face: { eyes: 'wide', look: [.55, .8], mouth: 'frown', browUp: .9 },
  });
  drawMelati(ctx, 322 + 221, BASE - 247 - 78 + shrink * 26, 34, .3 + shrink * .35, .3 + shrink * .65);
  const laugh = Math.abs(Math.sin(t * 7)) * .011;
  darman(ctx, t, {
    x: 728, bob: laugh, lean: -.09, headTilt: -.16,
    arms: { L: { ik: [-.34, -.44], bend: 1 }, R: { ik: [.34, -.44], bend: -1 } },
    face: { eyes: 'happy', look: [.65, .2], mouth: 'grin', browUp: 1 },
  });
  if (lt > .8 && lt < 3.8) labelTag(ctx, 540, 838, 'satu bunga doang?', clamp((lt - .8) / .45) * clamp((3.8 - lt) / .4), '#ffb03a', 52);
} });
// 5 — Tao ragu, Miko mendorongnya maju ke gerbang
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  scene(ctx, t, cam, clamp((lt - 3.1) / .8) * .55, 'layu');
  const push = clamp((lt - 2.25) / 1.35);
  const tx = lerp(338, 448, easeOut(push));
  tao(ctx, t, {
    x: tx, lean: .04 + push * .07, headTilt: .14 - push * .18,
    bob: push > 0 && push < 1 ? Math.abs(Math.sin(t * 6.4)) * .008 : Math.sin(t * 2.6) * .004,
    legs: push > 0 && push < 1 ? walkLegs(t, 6.4, .3) : standLegs,
    face: push < .5
      ? { eyes: 'normal', look: [.5, .75], mouth: 'frown', browUp: .8 }
      : { eyes: 'wide', look: [.85, .1], mouth: 'o', browUp: 1 },
  });
  drawMelati(ctx, tx + 221, BASE - 247 - 86, 35, .16 - push * .1, .45 - push * .4);
  darman(ctx, t, {
    x: 800, headTilt: .08,
    face: { eyes: 'normal', look: [.75, .2], mouth: 'flat', browUp: .5, blink: blinkAt(t, [S[4] + 1.6]) },
  });
  const mk = clamp(lt / 1.5);
  const mx = lerp(110, tx - 215, easeOut(mk));
  drawCat(ctx, mx, BASE, 140, {
    pose: mk < 1 || (push > 0 && push < 1) ? 'walk' : 'stand', t,
    eyes: 'open', mouth: 'smile', look: [.8, -.3],
  });
  if (lt > .7 && lt < 3.3) labelTag(ctx, 540, 838, 'cuma ini yang kupunya', clamp((lt - .7) / .5) * clamp((3.3 - lt) / .4), '#ffd23a', 46);
} });
// 6 — gerbang membuka, Tao menyerahkan melati ke Bu Lastri
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  scene(ctx, t, cam, clamp(lt / .9), 'layu');
  const give = clamp((lt - 1.5) / 1.5);
  tao(ctx, t, {
    x: 342, lean: .05 + give * .04, blush: true,
    arms: { L: { ik: [.16, -.36], bend: 1 }, R: { ik: [lerp(.34, .46, give), lerp(-.38, -.46, give)], bend: -1 } },
    face: { eyes: 'happy', look: [.85, .25], mouth: 'smile', browUp: .9 },
  });
  const bx = lerp(968, 862, easeOut(clamp(lt / 1.6)));
  const walking = lt < 1.6;
  bu(ctx, t, {
    x: bx, flip: -1, lean: -.03,
    bob: walking ? Math.abs(Math.sin(t * 5.2)) * .007 : Math.sin(t * 2.2) * .003,
    legs: walking ? walkLegs(t, 5.2, .27) : standLegs,
    arms: { L: [.35, -.2], R: { ik: [lerp(.3, .47, give), lerp(-.3, -.46, give)], bend: -1 } },
    face: give < .6
      ? { eyes: 'wide', look: [.85, .35], mouth: 'o', browUp: 1 }
      : { eyes: 'happy', look: [.8, .4], mouth: 'smile', browUp: .9 },
    blush: give > .6,
  });
  const fx = lerp(342 + 221, 612, give), fy = lerp(BASE - 333, BASE - 372, give) + Math.sin(t * 2.6) * 4;
  drawMelati(ctx, fx, fy, 37, lerp(.14, -.05, give), .08);
  if (give > .75) {
    drawHeart(ctx, 612, BASE - 520 + Math.sin(t * 2.8) * 8, 30, clamp((give - .75) / .25), '#ff6b8a');
    sparkle(ctx, 540, BASE - 455, 26, .9); sparkle(ctx, 692, BASE - 470, 20, .8);
  }
  drawCat(ctx, 168, BASE, 152, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [.7, -.4] });
  if (lt > 3.1) labelTag(ctx, 540, 838, 'ini buat Ibu', clamp((lt - 3.1) / .5), '#ffd23a', 52);
} });
// 7 — Bu Lastri mencium melati, matanya berbinar
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .012, 1040);
  scene(ctx, t, cam, 1, 'layu');
  tao(ctx, t, {
    x: 268, blush: true,
    arms: { L: { ik: [-.3, -.34], bend: 1 }, R: { ik: [.3, -.34], bend: -1 } },
    face: { eyes: 'happy', look: [.85, -.1], mouth: 'smile', browUp: .9, blink: blinkAt(t, [S[6] + 3.4]) },
  });
  const sniff = Math.sin(t * 3.1) * .012;
  bu(ctx, t, {
    x: 748, s: 640, flip: -1, lean: -.02, headTilt: .1, bob: sniff, blush: true,
    arms: { L: { ik: [.04, -.42], bend: -1 }, R: { ik: [.17, -.6], bend: -1 } },
    face: { eyes: 'happy', look: [.55, .45], mouth: 'smile', browUp: .9 },
  });
  drawMelati(ctx, 748 - 112, BASE - 468 + Math.sin(t * 3.1) * 5, 40, -.22, 0);
  for (let i = 0; i < 5; i++) {
    const px = 560 + i * 62, py = 1010 + Math.sin(t * 2 + i * 1.7) * 30 - clamp(lt / 5) * 60;
    sparkle(ctx, px, py, 17 + 6 * Math.sin(t * 3 + i), .75);
  }
  drawHeart(ctx, 600, 1085 + Math.sin(t * 2.6) * 9, 27, clamp((lt - 1.2) / .8), '#ff6b8a');
  drawHeart(ctx, 892, 1035 + Math.cos(t * 2.3) * 9, 22, clamp((lt - 2.0) / .8), '#ff9ec4');
  drawCat(ctx, 500, BASE, 150, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [.6, -.5] });
  if (lt > 2.6) labelTag(ctx, 540, 838, 'wangi melati...', clamp((lt - 2.6) / .5), '#ffd23a', 52);
} });
// 8 — kenangan: dulu tiap pagi ada yang memetikkan melati untuknya
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .011);
  scene(ctx, t, cam, 1, 'layu');
  tao(ctx, t, {
    x: 282, lean: .04, headTilt: -.06, blush: true,
    arms: { L: { ik: [-.3, -.32], bend: 1 }, R: { ik: [.3, -.32], bend: -1 } },
    face: { eyes: 'normal', look: [.85, -.25], mouth: 'smile', browUp: .8, blink: blinkAt(t, [S[7] + 2.8]) },
  });
  bu(ctx, t, {
    x: 756, flip: -1, lean: -.02, headTilt: .08, blush: true,
    arms: { L: { ik: [.02, -.4], bend: -1 }, R: { ik: [.13, -.48], bend: -1 } },
    face: { eyes: 'happy', look: [.6, .3], mouth: 'smile', browUp: .8 },
  });
  drawMelati(ctx, 702, BASE - 395, 38, -.18, 0);
  drawMemoryBubble(ctx, 768, 618, 148, clamp((lt - .7) / .8), t);
  // kelopak melati melayang pelan
  const R = rng(23);
  for (let i = 0; i < 9; i++) {
    const bx = 240 + R() * 640, by = 900 + R() * 420, sp = 26 + R() * 34;
    const x = bx + Math.sin(t * 1.1 + i * 2.2) * 34, y = by - ((t * sp + i * 90) % 360);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 1.4 + i);
    ellipse(ctx, 0, 0, 15, 8); fillStroke(ctx, '#ffffff', 3);
    ctx.restore();
  }
  drawCat(ctx, 492, BASE, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.65, -.55] });
  if (lt > 4.2) labelTag(ctx, 500, 928, 'hari ini kamu ingat', clamp((lt - 4.2) / .5), '#ffd23a', 50);
} });
// 9 — moral: melati ditanam di pot, rumpunnya mekar bersinar
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .013);
  const bloom = lt > 2.15;
  scene(ctx, t, cam, 1, bloom ? 'mekar' : 'layu');
  tao(ctx, t, {
    x: 318, blush: true,
    arms: { L: { ik: [-.32, -.4], bend: 1 }, R: { ik: [.42, -.5], bend: -1 } },
    face: { eyes: 'happy', look: [.8, .1], mouth: 'grin', browUp: 1 },
  });
  const plant = clamp((lt - .6) / 1.5);
  bu(ctx, t, {
    x: lerp(730, 712, plant), flip: -1, lean: lerp(-.02, .1, plant) - clamp((lt - 2.4) / .8) * .12,
    headTilt: .12 - clamp((lt - 2.4) / .8) * .16, blush: true,
    arms: plant < 1
      ? { L: { ik: [.22, -.4], bend: -1 }, R: { ik: [lerp(.3, -.52, plant), lerp(-.44, -.3, plant)], bend: -1 } }
      : { L: [2.35 + Math.sin(t * 6) * .16, .3], R: [.4, -.25] },
    face: { eyes: 'happy', look: [.4, .55], mouth: 'grin', browUp: 1 },
  });
  if (!bloom) drawMelati(ctx, lerp(730 - 158, POT_X - 12, easeOut(plant)), lerp(BASE - 398, 1608, easeOut(plant)), 37, -.15, 0);
  if (bloom) {
    const bk = clamp((lt - 2.15) / .7);
    for (let i = 0; i < 6; i++) sparkle(ctx, POT_X - 130 + i * 52, 1420 + Math.sin(t * 2.6 + i * 1.9) * 26, 19, .85);
    drawHeart(ctx, POT_X - 60, 1335 + Math.sin(t * 2.7) * 8, 26, bk, '#ff6b8a');
    drawHeart(ctx, POT_X + 74, 1385 + Math.cos(t * 2.4) * 8, 21, bk, '#ff9ec4');
  }
  drawCat(ctx, 518, BASE, 156, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [.75, -.5] });
  const k = clamp((lt - 2.7) / .55);
  if (k > 0) {
    fitText(ctx, 'KECIL BUAT KITA,', 540, 268, 88, '#ffd23a', 800, k);
    fitText(ctx, 'BESAR BUAT ORANG LAIN', 540, 382, 80, '#fff', 800, k);
  }
} });
// 10 — punchline: Pak Darman datang membawa buket daun pisang raksasa
SHOTS.push({ start: S[9], end: S[10], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  scene(ctx, t, cam, 1, 'mekar');
  const dk = clamp(lt / 1.5), dx = lerp(80, 232, easeOut(dk));
  drawLeafBouquet(ctx, dx - 82, BASE - 425 + (dk < 1 ? Math.abs(Math.sin(t * 5.4)) * 10 : Math.sin(t * 2.4) * 5), .98, Math.sin(t * 2.2) * .045);
  darman(ctx, t, {
    x: dx, flip: 1, lean: .05, headTilt: -.1,
    bob: dk < 1 ? Math.abs(Math.sin(t * 5.4)) * .009 : Math.sin(t * 2.6) * .005,
    legs: dk < 1 ? walkLegs(t, 5.4, .3) : standLegs,
    arms: { L: { ik: [-.13, -.5], bend: 1 }, R: { ik: [.28, -.44], bend: -1 } },
    face: { eyes: 'happy', look: [.65, -.2], mouth: 'grin', browUp: 1 },
  });
  tao(ctx, t, {
    x: 472, s: 620, lean: -.05, headTilt: -.14,
    arms: { L: [2.3 + Math.sin(t * 7) * .2, .3], R: { ik: [.34, -.4], bend: -1 } },
    face: { eyes: 'wide', look: [-.85, -.45], mouth: 'o', browUp: 1 },
  });
  const laugh = Math.abs(Math.sin(t * 7.4)) * .011;
  bu(ctx, t, {
    x: 838, flip: -1, bob: laugh, lean: -.06, headTilt: -.12, blush: true,
    arms: { L: { ik: [-.32, -.42], bend: 1 }, R: { ik: [.32, -.42], bend: -1 } },
    face: { eyes: 'happy', look: [.8, -.3], mouth: 'grin', browUp: 1 },
  });
  drawCat(ctx, 652, BASE, 148, { pose: 'stand', t, eyes: 'wide', mouth: 'o', look: [-.8, -.6] });
  if (lt > 1.7 && lt < 4.9) labelTag(ctx, 540, 838, 'buket daun pisang!', clamp((lt - 1.7) / .45) * clamp((4.9 - lt) / .4), '#ffb03a', 52);
} });
// 11 — CTA: semua melambai, pot melati mekar di samping Bu Lastri
SHOTS.push({ start: S[10], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .016);
  scene(ctx, t, cam, 1, 'mekar');
  drawLeafBouquet(ctx, 240 - 82, BASE - 425 + Math.sin(t * 2.4) * 5, .98, Math.sin(t * 2.2) * .045);
  darman(ctx, t, {
    x: 240, flip: 1, lean: .04, blush: true,
    arms: { L: { ik: [-.13, -.5], bend: 1 }, R: [2.45 + Math.sin(t * 7.5) * .28, .3] },
    face: { eyes: 'happy', look: [.3, -.2], mouth: 'grin', browUp: 1 },
  });
  tao(ctx, t, {
    x: 478, s: 630, blush: true, bob: Math.abs(Math.sin(t * 5.6)) * .007,
    arms: { L: { ik: [-.34, -.42], bend: 1 }, R: { ik: [.46 + Math.sin(t * 8) * .07, -.92], bend: -1 } },
    face: { eyes: 'happy', look: [.25, -.3], mouth: 'grin', browUp: 1 },
  });
  bu(ctx, t, {
    x: 812, flip: -1, blush: true,
    arms: { L: [2.4 + Math.sin(t * 7 + 1) * .26, .3], R: { ik: [.3, -.44], bend: -1 } },
    face: { eyes: 'happy', look: [.45, -.2], mouth: 'grin', browUp: 1 },
  });
  drawMelati(ctx, 812 - 92, BASE - 428, 36, -.16, 0);
  drawCat(ctx, 648, BASE, 152, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [.2, -.6] });
  drawHeart(ctx, 540, 1005 + Math.sin(t * 2.7) * 9, 28, clamp((lt - .6) / .7), '#ff6b8a');
  const cta = clamp((lt - .55) / .55);
  if (cta > 0) {
    fitText(ctx, 'Follow Taotaoo', 540, 282, 86, '#fff', 800, cta);
    fitText(ctx, 'buat cerita berikutnya!', 540, 394, 62, '#ffd23a', 800, cta);
  }
} });
