// ---------- Taotaoo: Payung yang Ingin Terbang ----------
// S = start tiap line VO (audio/timing.json), TOTAL 55.5 dtk, 60fps (lib.js)
const S = [0.15, 7.8, 12.2, 18.1, 22.6, 27.7, 33.1, 37.2, 42.5, 47.7];
const TOTAL = 55.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const GY = 1792; // tanah
const walkLegs = (t, sp = 5.2, amp = .3) => ({
  L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12],
});
const standLegs = { L: [.18, -.05], R: [.18, -.05] };
function scene(ctx, t, cam) { kampungBG(ctx, t, cam, {}); applyCam(ctx, cam, 1); }
function tao(ctx, t, x, o = {}) {
  drawStick(ctx, C(TAO, {
    x, y: o.y || GY, s: o.s || 640, flip: o.flip || 1,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.6) * .004,
    lean: o.lean || 0, headTilt: o.headTilt || 0,
    arms: o.arms || { L: [.3, -.12], R: [.3, -.12] },
    legs: o.legs || standLegs,
    face: o.face || { eyes: 'normal', look: [.6, -.2], mouth: 'smile', browUp: .6, blink: blinkAt(t, o.blinks || []) },
  }));
  if (!o.legs && !o.noShoes) drawCrocs(ctx, x, (o.y || GY) + 2, o.s || 640);
}
function darman(ctx, t, x, o = {}) {
  drawStick(ctx, C(DARMAN, {
    x, y: o.y || GY, s: o.s || 650, flip: o.flip || 1,
    bob: o.bob != null ? o.bob : Math.sin(t * 2.3 + 1) * .004,
    lean: o.lean || 0, headTilt: o.headTilt || 0,
    arms: o.arms || { L: [.3, -.12], R: [.3, -.12] },
    legs: o.legs || standLegs,
    face: o.face || { eyes: 'normal', look: [-.6, -.2], mouth: 'flat', browUp: .4, blink: blinkAt(t, o.blinks || []) },
  }));
  if (!o.legs && !o.noShoes) drawSandal(ctx, x, (o.y || GY) + 2, o.s || 650);
}
// payung berdiri di tanah (gagang menyentuh GY)
const payungTanah = (ctx, x, s, o = {}) =>
  drawPayung(ctx, x, GY - s * 1.92, s, C({ shaft: 1.75 }, o));

const SHOTS = [];
// 1 — HOOK: payung membuka-menutup-membuka, lalu menatap layangan di langit
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  scene(ctx, t, cam);
  const kx = lerp(1250, 885, easeOut(clamp(lt / 3.4))), ky = 360 + Math.sin(t * 1.6) * 26;
  drawBenang(ctx, kx, ky + 120, 1120, 1500, t, 130);
  drawLayangan(ctx, kx, ky, 92, t, -.12);
  const open = kf(lt, [[0, .3], [1.1, .3], [1.9, 1], [2.7, .32], [3.6, 1], [7.8, 1]]);
  const dream = clamp((lt - 3.9) / .8);
  payungTanah(ctx, 640, 285, {
    open, tilt: -.05 + dream * .07 + Math.sin(t * 2) * .012,
    mood: dream > .5 ? 'dreamy' : 'sad', look: [.75, -.8],
    armWave: .15 + dream * .75, armL: .2, blink: blinkAt(t, [2.2]),
  });
  drawCat(ctx, 300, GY, 155, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.7, -.6], tilt: -.12 });
  const k = clamp((lt - 4.7) / .5) * clamp((7.45 - lt) / .4);
  fitText(ctx, 'PAYUNG INGIN', 415, 265, 100, '#ffd23a', 740, k);
  fitText(ctx, 'TERBANG!', 415, 388, 112, '#fff', 640, k);
} });
// 2 — Tao masuk, kaget: payung Pak Darman mau terbang?
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  scene(ctx, t, cam);
  drawLayangan(ctx, 855 + Math.sin(t * 1.4) * 20, 330 + Math.sin(t * 1.7) * 24, 84, t, -.1);
  const tx = lerp(-140, 295, easeOut(clamp(lt / 1.5)));
  const walking = lt < 1.5;
  tao(ctx, t, tx, {
    bob: walking ? Math.abs(Math.sin(t * 6)) * .008 : Math.sin(t * 2.6) * .004,
    legs: walking ? walkLegs(t, 6, .34) : standLegs, noShoes: walking,
    arms: walking ? { L: [.45 + Math.sin(t * 6) * .3, -.2], R: [.45 - Math.sin(t * 6) * .3, -.2] }
      : { L: POSE.hips.arms.L, R: { ik: [.6, -.72], bend: -1 } },
    face: { eyes: 'wide', look: [.85, -.45], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[1] + 3.2]) },
    headTilt: -.08,
  });
  payungTanah(ctx, 725, 278, {
    open: 1, tilt: .04 + Math.sin(t * 2.2) * .014, mood: 'happy',
    look: [-.8, .15], armWave: .55 + Math.sin(t * 5) * .18, armL: .3,
  });
  drawCat(ctx, 500, GY, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.5, -.7] });
} });
// 3 — Payung curhat: layangan bebas, dia menunggu hujan di pojok teras
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.07 + lt * .008, 960);
  scene(ctx, t, cam);
  drawWind(ctx, t, .45);
  const kx = 770 + Math.sin(t * 1.3) * 46, ky = 400 + Math.sin(t * 1.8) * 34;
  drawBenang(ctx, kx, ky + 130, 1180, 1550, t, 150);
  drawLayangan(ctx, kx, ky, 105, t, -.14);
  sparkle(ctx, 560, 560, 30, clamp(Math.sin(t * 2.4)) * .8);
  sparkle(ctx, 880, 640, 22, clamp(Math.sin(t * 2.4 + 2)) * .8);
  tao(ctx, t, 215, {
    s: 600, arms: { L: [.32, -.15], R: [.32, -.15] },
    face: { eyes: 'normal', look: [.8, -.55], mouth: 'flat', browUp: .8 },
    headTilt: -.1,
  });
  const sad = clamp((lt - 2.6) / .7);
  payungTanah(ctx, 600, 318, {
    open: 1 - sad * .22, tilt: .06 - sad * .1 + Math.sin(t * 1.9) * .012,
    mood: sad > .5 ? 'sad' : 'dreamy', look: [.7, -.85 + sad * .9],
    armWave: .8 - sad * .62, armL: .25,
  });
  drawCat(ctx, 930, GY, 148, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [-.4, -.8], tilt: .1 });
} });
// 4 — Pak Darman datang mencari payungnya; payung sembunyi di belakang Tao
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  scene(ctx, t, cam);
  const dx = lerp(1240, 810, easeOut(clamp(lt / 1.6)));
  const walking = lt < 1.6;
  // payung mengintip dari belakang Tao
  payungTanah(ctx, 505, 262, {
    open: .82, tilt: -.14 + Math.sin(t * 3.1) * .02, mood: 'worried',
    look: [.85, .1], armWave: .12, armL: .12,
  });
  tao(ctx, t, 320, {
    arms: { L: [.55, -.5], R: [.55, -.5] }, lean: .03,
    face: { eyes: 'wide', look: [.8, -.1], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[3] + 2.6]) },
  });
  darman(ctx, t, dx, {
    flip: -1, bob: walking ? Math.abs(Math.sin(t * 5)) * .008 : Math.sin(t * 2.3) * .004,
    legs: walking ? walkLegs(t, 5, .32) : standLegs, noShoes: walking,
    arms: walking ? { L: [.45 + Math.sin(t * 5) * .3, -.2], R: [.45 - Math.sin(t * 5) * .3, -.2] }
      : { L: POSE.hips.arms.L, R: { ik: [.42, -.98], bend: -1 } },
    face: { eyes: 'normal', look: [.75, .05], mouth: 'flat', browUp: .3, browAng: .5 },
    lean: -.03,
  });
  drawCat(ctx, 640, GY, 145, { pose: 'stand', t, flip: 1, eyes: 'wide', mouth: 'smile', look: [.7, -.3], earPerk: 1 });
} });
// 5 — Tao mengikat benang; Pak Darman mengawasi cemas, angin mulai datang
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05);
  scene(ctx, t, cam);
  drawWind(ctx, t, clamp((lt - 3.4) / 1.4) * .8);
  const px = 660, ps = 282, prim = GY - ps * 1.92;
  payungTanah(ctx, px, ps, {
    open: 1, tilt: .05 + Math.sin(t * 3.4) * .03, mood: 'grin',
    look: [-.5, .3], armWave: .9, armL: .85,
  });
  // benang dari gulungan Tao ke gagang payung
  const handX = 452, handY = 1420;
  drawBenang(ctx, handX, handY, px - 46, prim + ps * 1.6, t, 46);
  tao(ctx, t, 335, {
    lean: .09, headTilt: .08,
    arms: { L: { ik: [.34, -.3], bend: 1 }, R: { ik: [.42, -.42], bend: -1 } },
    face: { eyes: 'happy', look: [.75, .35], mouth: 'smile', browUp: .8 },
  });
  drawSpool(ctx, handX, handY, 66, Math.sin(t * 4) * .14);
  darman(ctx, t, 880, {
    flip: -1,
    arms: { L: { ik: [.2, -.4], bend: -1 }, R: { ik: [-.2, -.4], bend: 1 } },
    face: { eyes: 'normal', look: [.7, .15], mouth: 'flat', browUp: .9, browAng: .35, blink: blinkAt(t, [S[4] + 3.6]) },
    lean: -.04,
  });
  drawCat(ctx, 150, GY, 148, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.8, -.5] });
} });
// 6 — Angin kencang! Payung terangkat terbang, Tao memegang benang
SHOTS.push({ start: S[5], end: 30.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03, 980);
  scene(ctx, t, cam);
  drawWind(ctx, t, 1);
  const lift = easeOut(clamp((lt - .35) / 1.9));
  const px = lerp(660, 655, lift) + Math.sin(t * 3.2) * 16 * lift;
  const prim = lerp(GY - 282 * 1.92, 700, lift) + Math.sin(t * 4.1) * 13 * lift;
  const ps = lerp(282, 302, lift);
  const handX = 470, handY = 1335;
  drawBenang(ctx, handX, handY, px - 52, prim + ps * 1.42, t, 70);
  tao(ctx, t, 330, {
    lean: -.06 - lift * .05, headTilt: -.16,
    arms: { L: { ik: [.3, -.55], bend: 1 }, R: { ik: [.46, -.78], bend: -1 } },
    face: { eyes: 'wide', look: [.7, -.85], mouth: 'grin', browUp: 1 },
  });
  drawSpool(ctx, handX, handY, 66, -.3);
  darman(ctx, t, 880, {
    flip: -1, lean: -.07, headTilt: -.14,
    arms: { L: [.4, -.2], R: { ik: [.5, -.95], bend: -1 } },
    face: { eyes: 'wide', look: [.6, -.85], mouth: 'o', browUp: 1 },
  });
  drawPayung(ctx, px, prim, ps, {
    open: 1, tilt: .16 + Math.sin(t * 3.6) * .07, mood: lift < .4 ? 'wow' : 'grin',
    look: [-.4, .55], armWave: .82, armL: .82, flap: Math.sin(t * 9) * .03 * lift,
  });
  const mk = clamp(lt / 1.1);
  drawCat(ctx, lerp(150, 520, easeOut(mk)), GY - Math.sin(mk * Math.PI) * 120, 150,
    { pose: 'stand', t, eyes: 'wide', mouth: 'smile', look: [.6, -.8], earPerk: 1, shadow: mk >= 1 });
} });
// 7 — Melayang tinggi seperti layangan, semua melambai dari bawah
SHOTS.push({ start: 30.4, end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0, 940);
  scene(ctx, t, cam);
  drawWind(ctx, t, .75);
  const px = 555 + Math.sin(t * 1.7) * 55, prim = 520 + Math.sin(t * 2.3) * 42;
  drawLayangan(ctx, 945 + Math.sin(t * 1.5) * 20, 395 + Math.sin(t * 1.9) * 30, 88, t, -.12);
  drawBenang(ctx, 452, 1360, px - 54, prim + 300 * 1.42, t, 110);
  tao(ctx, t, 320, {
    s: 615, headTilt: -.18,
    arms: { L: { ik: [.3, -.6], bend: 1 }, R: [2.45 + Math.sin(t * 8) * .28, .3] },
    face: { eyes: 'happy', look: [.55, -.9], mouth: 'grin', browUp: 1 },
  });
  drawSpool(ctx, 452, 1360, 62, -.3);
  darman(ctx, t, 820, {
    s: 625, flip: -1, headTilt: -.16,
    arms: { L: [.35, -.2], R: [2.35 + Math.sin(t * 7 + 1) * .24, .3] },
    face: { eyes: 'happy', look: [.5, -.9], mouth: 'smile', browUp: .9 },
  });
  drawPayung(ctx, px, prim, 300, {
    open: 1, tilt: .14 + Math.sin(t * 2.8) * .09, mood: 'grin',
    look: [.55, -.25], armWave: .85, armL: .8, flap: Math.sin(t * 8) * .035,
  });
  sparkle(ctx, 300, 480, 26, clamp(Math.sin(t * 2.6)) * .85);
  sparkle(ctx, 820, 700, 20, clamp(Math.sin(t * 2.6 + 2.2)) * .85);
  drawCat(ctx, 575, GY, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.95], tilt: -.14 });
} });
// 8 — Awan gelap, hujan turun; Pak Darman kehujanan, payung menatap dari atas
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03, 980);
  scene(ctx, t, cam);
  const gk = clamp(lt / 1.2);
  greyWash(ctx, .34 * gk);
  drawRainCloud(ctx, lerp(-320, 300, easeOut(gk)), 300, 215, t);
  drawRainCloud(ctx, lerp(1400, 820, easeOut(gk)), 215, 185, t + 2);
  drawPuddle(ctx, 330, 1845, 190, 30, t);
  drawPuddle(ctx, 800, 1875, 230, 34, t + 1);
  const px = 735 + Math.sin(t * 1.6) * 40, prim = 600 + Math.sin(t * 2.1) * 30;
  drawBenang(ctx, 452, 1360, px - 50, prim + 285 * 1.42, t, 100);
  tao(ctx, t, 320, {
    s: 615, headTilt: -.12, lean: .04,
    arms: { L: { ik: [.3, -.6], bend: 1 }, R: { ik: [.42, -.72], bend: -1 } },
    face: { eyes: 'wide', look: [.75, -.6], mouth: 'o', browUp: 1 },
  });
  drawSpool(ctx, 452, 1360, 62, -.3);
  const shiver = Math.sin(t * 26) * .012 * gk;
  darman(ctx, t, 700, {
    s: 640, flip: -1, lean: shiver, headTilt: .1,
    arms: { L: { ik: [.3, -.92], bend: -1 }, R: { ik: [-.3, -.92], bend: 1 } },
    face: { eyes: 'normal', look: [.55, -.8], mouth: 'frown', browUp: 1, browAng: .4 },
  });
  drawPayung(ctx, px, prim, 285, {
    open: 1, tilt: .1 + Math.sin(t * 2.6) * .06,
    mood: lt > 1.6 ? 'worried' : 'happy', look: [-.15, .9],
    armWave: .5, armL: .5, flap: Math.sin(t * 8) * .025,
  });
  drawCat(ctx, 505, GY, 146, { pose: 'sit', t, eyes: 'wide', mouth: 'flat', look: [.5, -.7], earPerk: 1 });
  drawRain(ctx, t, .8 * gk);
} });
// 9 — Payung memilih pulang: menukik turun ke arah tuannya
SHOTS.push({ start: S[7], end: 39.9, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04, 980);
  scene(ctx, t, cam);
  greyWash(ctx, .34);
  drawRainCloud(ctx, 300, 300, 215, t);
  drawRainCloud(ctx, 820, 215, 185, t + 2);
  drawPuddle(ctx, 330, 1845, 190, 30, t);
  drawPuddle(ctx, 800, 1875, 230, 34, t + 1);
  const dive = easeOut(clamp((lt - 1.15) / 1.45));
  const px = lerp(735, 585, dive), prim = lerp(600, 905, dive) + Math.sin(t * 3) * 12 * (1 - dive);
  const ps = lerp(285, 395, dive);
  // garis gerak menukik
  if (dive > .05 && dive < .98) {
    ctx.save(); ctx.globalAlpha = .5; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(px + 190 + i * 42, prim - 250 - i * 30);
      ctx.quadraticCurveTo(px + 110 + i * 42, prim - 130 - i * 26, px + 60 + i * 42, prim - 40);
      ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
    }
    ctx.restore();
  }
  drawBenang(ctx, 452, 1360, px - 60, prim + ps * 1.42, t, 80);
  tao(ctx, t, 320, {
    s: 615, headTilt: -.1,
    arms: { L: { ik: [.3, -.6], bend: 1 }, R: { ik: [.42, -.72], bend: -1 } },
    face: { eyes: 'wide', look: [.7, -.7 + dive * .5], mouth: 'o', browUp: 1 },
  });
  drawSpool(ctx, 452, 1360, 62, -.3);
  darman(ctx, t, 700, {
    s: 640, flip: -1, lean: Math.sin(t * 26) * .01 * (1 - dive), headTilt: -.08,
    arms: dive > .6
      ? { L: [.4, -.25], R: { ik: [.45, -.85], bend: -1 } }
      : { L: { ik: [.3, -.92], bend: -1 }, R: { ik: [-.3, -.92], bend: 1 } },
    face: { eyes: 'wide', look: [.4, -.85], mouth: dive > .6 ? 'smile' : 'frown', browUp: 1 },
  });
  drawPayung(ctx, px, prim, ps, {
    open: 1, tilt: lerp(.1, -.22, dive) + Math.sin(t * 3) * .04,
    mood: dive > .25 ? 'brave' : 'worried', look: [-.2, .85],
    armWave: .85, armL: .85, flap: Math.sin(t * 10) * .03,
  });
  drawCat(ctx, 505, GY, 146, { pose: 'sit', t, eyes: 'wide', mouth: 'smile', look: [.4, -.8], earPerk: 1 });
  drawRain(ctx, t, .8);
} });
// 10 — Mendarat membuka lebar melindungi Pak Darman; hujan memantul di kanopi
SHOTS.push({ start: 39.9, end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05, 990);
  scene(ctx, t, cam);
  greyWash(ctx, .3);
  drawRainCloud(ctx, 300, 300, 215, t);
  drawRainCloud(ctx, 820, 215, 185, t + 2);
  drawPuddle(ctx, 330, 1845, 200, 30, t);
  drawPuddle(ctx, 810, 1875, 240, 34, t + 1);
  const settle = Math.sin(clamp(lt / .7) * Math.PI) * 16;
  tao(ctx, t, 305, {
    s: 620, arms: { L: [.35, -.2], R: { ik: [.5, -.6], bend: -1 } },
    face: { eyes: 'happy', look: [.8, -.5], mouth: 'grin', browUp: .9 },
  });
  darman(ctx, t, 665, {
    s: 645, flip: -1, headTilt: -.06,
    arms: { L: [.38, -.2], R: { ik: [.34, -.88], bend: -1 } },
    face: { eyes: 'happy', look: [.35, -.8], mouth: 'smile', browUp: .9 },
  });
  drawPayung(ctx, 565, 985 - settle, 425, {
    open: 1, tilt: -.03 + Math.sin(t * 2.2) * .015, mood: 'happyClosed',
    look: [0, .4], armWave: -.5, armL: -.5, flap: Math.sin(t * 7) * .012,
  });
  drawSplash(ctx, 565, 985 - settle, 425, t, 1);
  drawCat(ctx, 470, GY, 148, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [.3, -.6] });
  drawRain(ctx, t, .72);
} });
// 11 — Moral Tao: semua berteduh di bawah payung, hujan mereda
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .006, 990);
  scene(ctx, t, cam);
  greyWash(ctx, .3 - clamp(lt / 4.5) * .14);
  drawRainCloud(ctx, 300 - lt * 26, 300, 205, t);
  drawRainCloud(ctx, 820 + lt * 30, 215, 175, t + 2);
  drawPuddle(ctx, 330, 1845, 200, 30, t);
  drawPuddle(ctx, 810, 1875, 240, 34, t + 1);
  tao(ctx, t, 300, {
    s: 625, lean: .03,
    arms: { L: { ik: [-.42, -.62], bend: 1 }, R: { ik: [.52, -.66], bend: -1 } },
    face: { eyes: 'happy', look: [.55, -.25], mouth: 'smile', browUp: .85, blink: blinkAt(t, [S[8] + 2.8]) },
  });
  darman(ctx, t, 680, {
    s: 645, flip: -1,
    arms: { L: [.36, -.2], R: { ik: [.34, -.88], bend: -1 } },
    face: { eyes: 'happy', look: [.3, -.7], mouth: 'smile', browUp: .8 },
  });
  drawPayung(ctx, 560, 980 + Math.sin(t * 1.8) * 7, 428, {
    open: 1, tilt: -.02 + Math.sin(t * 1.8) * .014, mood: 'happy',
    look: [-.3, .55], armWave: -.5, armL: -.5, blink: blinkAt(t, [S[8] + 3.9]),
  });
  drawSplash(ctx, 560, 980, 428, t, .8);
  drawCat(ctx, 478, GY, 150, { pose: 'sleep', t, eyes: 'closed', zzz: lt > 2.2 });
  drawRain(ctx, t, .66 - clamp(lt / 4.5) * .3);
  const k = clamp((lt - 3.55) / .5) * clamp((5.05 - lt) / .35);
  fitText(ctx, 'PULANG JUGA', 540, 300, 92, '#ffd23a', 820, k);
  fitText(ctx, 'BERANI', 540, 408, 104, '#fff', 620, k);
} });
// 12 — Punchline: hujan berhenti, Pak Darman menepuk payung, CTA
SHOTS.push({ start: S[9], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04, 990);
  scene(ctx, t, cam);
  const clear = clamp(lt / 2.2);
  greyWash(ctx, .16 * (1 - clear));
  drawRainCloud(ctx, 300 - lt * 130, 300, 195, t);
  drawRainCloud(ctx, 820 + lt * 140, 215, 165, t + 2);
  drawPuddle(ctx, 330, 1845, 195, 29, t, lt < 2);
  drawPuddle(ctx, 810, 1875, 235, 33, t + 1, lt < 2);
  drawLayangan(ctx, 952 + Math.sin(t * 1.4) * 14, 520 + Math.sin(t * 1.7) * 22, 80, t, -.1);
  tao(ctx, t, 295, {
    s: 625, arms: { L: [.35, -.2], R: [.35, -.2] },
    face: { eyes: 'happy', look: [.75, -.45], mouth: 'grin', browUp: .9 },
  });
  const pat = lt > 1.2 ? Math.abs(Math.sin(t * 4.4)) * .16 : 0;
  darman(ctx, t, 685, {
    s: 645, flip: -1, headTilt: -.08,
    arms: { L: [.36, -.2], R: { ik: [.3, -.92 - pat], bend: -1 } },
    face: { eyes: 'happy', look: [.3, -.75], mouth: 'grin', browUp: .9 },
  });
  drawPayung(ctx, 560, 975 + Math.sin(t * 2) * 8 - pat * 26, 425, {
    open: 1, tilt: -.02 + Math.sin(t * 2) * .016, mood: 'grin',
    look: [.25, .5], armWave: .55 + Math.sin(t * 6) * .14, armL: -.5,
  });
  // Miko mengibaskan air
  const shakeK = clamp((lt - 2.6) / .4) * clamp((4.6 - lt) / .5);
  drawCat(ctx, 478, GY, 150, {
    pose: 'stand', t, eyes: shakeK > .4 ? 'closed' : 'open', mouth: 'smile',
    look: [.4, -.4], tilt: Math.sin(t * 22) * .14 * shakeK,
  });
  if (shakeK > 0) {
    const R = rng(33);
    ctx.save(); ctx.strokeStyle = '#bfe3ff'; ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const a = R() * TAU, d = 90 + ((t * 260 + R() * 160) % 150);
      const px = 478 + Math.cos(a) * d, py = GY - 120 + Math.sin(a) * d * .55;
      ctx.globalAlpha = shakeK * .85; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * 20, py + Math.sin(a) * 12); ctx.stroke();
    }
    ctx.restore();
  }
  if (lt < 1.6) drawRain(ctx, t, .36 * (1 - lt / 1.6));
  const k = clamp((lt - 4.9) / .5);
  fitText(ctx, 'FOLLOW', 540, 285, 96, '#ffd23a', 700, k);
  fitText(ctx, 'TAOTAOo!', 540, 398, 108, '#fff', 760, k);
} });
