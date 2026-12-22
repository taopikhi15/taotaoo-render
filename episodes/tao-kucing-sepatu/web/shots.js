// ---------- Taotaoo: Kucing yang Menjaga Sepatu Tuan ----------
// S = start tiap segmen (audio/timing.json; seg 3 & 4 caption tanpa dialog)
const S = [0.15, 5.6, 11.4, 15.2, 23.4, 31.6, 37.6, 43.6, 48.6];
const TOTAL = 57.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
// geografi tetap: bocoran+genangan x=430, sudut kering x=790
const LEAK_X = 430, DRY_X = 790, FLOOR = 1700;

const SHOTS = [];
// 1 — HOOK pagi: Tao celingukan, satu kaki sepatu satu kaki sandal
SHOTS.push({ start: 0, end: 3.4, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .03);
  terasBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X - 60, FLOOR + 26, 150, 34, t, false);
  const look = Math.sin(t * 2.6);
  drawStick(ctx, C(TAO, {
    x: 470, y: 1770, s: 640, bob: Math.abs(Math.sin(t * 5)) * .006, lean: look * .05, headTilt: look * .16,
    arms: { L: [1.15, -.5], R: [1.15, -.5] },
    legs: { L: [.2, -.06], R: [.2, -.06] },
    face: { eyes: 'wide', look: [look, .35], mouth: 'o', browUp: .9 },
  }));
  drawShoe(ctx, 575, 1782, 215, 1); // sepatu kanan terpakai
  ellipse(ctx, 362, 1786, 62, 20); fillStroke(ctx, '#3fa35b', 6); // sandal Crocs kiri
  circle(ctx, 340, 1778, 7); circle(ctx, 366, 1774, 7); circle(ctx, 390, 1778, 7);
  ctx.fillStyle = '#2c7a42'; ctx.fill();
  tokText(ctx, 540, 620, 'sepatu gua lagi?!', clamp(lt / 1.1), '#ffd23a', 88);
  text(ctx, '?', 790, 980 + Math.sin(t * 4) * 12, 110, '#fff', INK, 14);
  text(ctx, '?', 250, 900 + Math.cos(t * 4.4) * 12, 84, '#ffd23a', INK, 12);
} });
// 2 — kamera turun: Miko tidur melingkar di atas sepatu yang hilang, satu mata membuka
SHOTS.push({ start: 3.4, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.1 + lt * .05, 1150);
  terasBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawShoe(ctx, 495, 1745, 580, 1);
  const wake = clamp((lt - 1.1) / .5);
  drawCat(ctx, 545, 1648, 235, { pose: 'sleep', t, eyes: wake > .5 ? 'one' : 'closed', look: [0, -.4], zzz: wake < .5 });
  if (wake > 0 && wake < 1) tokText(ctx, 540, 830, 'Miko?!', wake, '#ffb03a', 104);
  labelTag(ctx, 540, 1010, 'tidur di atas sepatu', clamp((lt - .3) / .5), '#ffd23a', 52);
} });
// 3 — Tao menuduh; Miko menguap santai di atas sepatu
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  terasBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X - 90, FLOOR + 30, 140, 32, t, false);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1770, s: 640, bob: Math.sin(t * 3.4) * .005, lean: .07,
    arms: { L: POSE.hips.arms.L, R: { ik: [.58, -.62], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'squint', look: [.85, .3], mouth: 'flat', browAng: .45, blink: blinkAt(t, [S[1] + 2.4]) },
  }));
  drawShoe(ctx, DRY_X, 1735, 400, -1);
  const yawn = lt > 1.4 && lt < 3.1;
  drawCat(ctx, DRY_X - 10, 1685, 185, {
    pose: 'sit', t, flip: -1,
    eyes: yawn ? 'closed' : 'open', mouth: yawn ? 'yawn' : 'smile',
    look: [-.7, -.2], tilt: Math.sin(t * 1.8) * .05,
  });
  if (lt > 4.3) tokText(ctx, 700, 760, 'ngaku!', (lt - 4.3) / 1.1, '#ff8a5a', 96);
  if (yawn) tokText(ctx, DRY_X - 190, 1010, 'hoaaam...', (lt - 1.4) / 1.6, '#bfe3ff', 64);
} });
// 4 — flashback: malam hujan di teras, sepatu di tempat biasa
SHOTS.push({ start: S[2], end: S[3], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .02);
  terasBG(ctx, t, cam, { night: true });
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X, FLOOR + 30, 90 + lt * 26, 22 + lt * 6, t);
  drawShoe(ctx, LEAK_X - 95, FLOOR + 18, 300, 1, { wet: lt > 2.2 });
  drawShoe(ctx, LEAK_X + 105, FLOOR + 34, 300, 1, { wet: lt > 2.6 });
  drawCat(ctx, 860, FLOOR + 8, 150, { pose: 'sleep', t, eyes: 'closed', zzz: true });
  drawLeak(ctx, LEAK_X, 492, FLOOR + 22, t);
  drawRain(ctx, t, .8);
  labelTag(ctx, 540, 660, 'semalam...', clamp(lt / .6), '#bfe3ff', 64);
} });
// 5 — close-up bocoran: tik tik ke genangan tepat di tempat sepatu
SHOTS.push({ start: S[3], end: 19.8, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.22 + lt * .03, 1180);
  terasBG(ctx, t, cam, { night: true });
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X, FLOOR + 34, 265, 56, t);
  drawShoe(ctx, LEAK_X - 110, FLOOR + 16, 340, 1, { wet: true });
  drawShoe(ctx, LEAK_X + 125, FLOOR + 40, 340, 1, { wet: true });
  drawLeak(ctx, LEAK_X, 492, FLOOR + 26, t);
  drawRain(ctx, t, .85);
  tokText(ctx, 715, 900, 'tik... tik...', clamp((lt % 1.7) / 1.2), '#bfe3ff', 78);
  labelTag(ctx, 540, 700, 'bocor tepat di sepatu!', clamp((lt - .4) / .6), '#ffb03a', 54);
} });
// 6 — Miko terbangun, telinga bergerak, menatap genangan lalu sepatu
SHOTS.push({ start: 19.8, end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .025);
  terasBG(ctx, t, cam, { night: true });
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X, FLOOR + 34, 250, 52, t);
  drawShoe(ctx, LEAK_X - 105, FLOOR + 16, 320, 1, { wet: true });
  drawShoe(ctx, LEAK_X + 120, FLOOR + 38, 320, 1, { wet: true });
  drawLeak(ctx, LEAK_X, 492, FLOOR + 26, t);
  const stand = clamp((lt - 2.3) / .6);
  if (stand < 1) {
    drawCat(ctx, 845, FLOOR + 6, 175, {
      pose: 'sit', t, flip: -1, eyes: lt < .7 ? 'closed' : 'wide',
      mouth: lt > .7 && lt < 1.6 ? 'o' : 'smile', look: [-.85, .25],
      tilt: Math.sin(t * 9) * .04 * clamp(lt / .5), earPerk: 1,
    });
  } else {
    drawCat(ctx, 845 - stand * 60, FLOOR + 6, 175, { pose: 'stand', t, flip: -1, eyes: 'wide', look: [-.8, .3], earPerk: 1 });
  }
  drawRain(ctx, t, .8);
  if (lt > .75 && lt < 2.0) tokText(ctx, 845, 920, '!', (lt - .75) / 1.1, '#ffd23a', 120);
  if (lt > 1.7) labelTag(ctx, 700, 700, 'sepatunya basah!', clamp((lt - 1.7) / .6), '#bfe3ff', 52);
} });
// 7 — Miko menyeret sepatu pertama, badan miring keberatan
SHOTS.push({ start: S[4], end: 26.9, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .02);
  terasBG(ctx, t, cam, { night: true });
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X, FLOOR + 34, 245, 50, t);
  drawShoe(ctx, LEAK_X + 120, FLOOR + 38, 320, 1, { wet: true }); // sepatu kedua menunggu
  drawLeak(ctx, LEAK_X, 492, FLOOR + 26, t);
  const k = clamp(lt / 3.1), easeK = k * k * (3 - 2 * k);
  const cx = lerp(560, 800, easeK) + Math.sin(t * 5.2) * 7;
  dragTrail(ctx, [[LEAK_X - 60, FLOOR + 42], [560, FLOOR + 48], [cx - 90, FLOOR + 44]], 46);
  const shoeX = cx - 185, shoeY = FLOOR + 30 + Math.abs(Math.sin(t * 5.2)) * 10;
  drawShoe(ctx, shoeX, shoeY, 330, 1, { wet: true, rot: Math.sin(t * 5.2) * .07 });
  // tali sepatu ke mulut Miko
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(shoeX + 40, shoeY - 105);
  ctx.quadraticCurveTo(cx - 60, FLOOR - 190, cx + 168, FLOOR - 128); ctx.stroke(); ctx.restore();
  drawCat(ctx, cx, FLOOR + 8, 175, { pose: 'drag', t, eyes: 'wide', mouth: 'bite', look: [.6, .2] });
  drawRain(ctx, t, .8);
  if (lt > .5 && lt < 2.4) tokText(ctx, 560, 860, 'seret... seret...', (lt - .5) / 1.7, '#ffd23a', 72);
  sweat(ctx, cx + 215, FLOOR - 265, 26, .9);
} });
// 8 — sepatu kedua diseret, lalu Miko melingkar tidur menjaga keduanya
SHOTS.push({ start: 26.9, end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  terasBG(ctx, t, cam, { night: true });
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X, FLOOR + 34, 240, 50, t);
  drawLeak(ctx, LEAK_X, 492, FLOOR + 26, t);
  dragTrail(ctx, [[LEAK_X - 40, FLOOR + 44], [590, FLOOR + 52], [DRY_X - 120, FLOOR + 46]], 48);
  const dragK = clamp(lt / 2.6), easeK = dragK * dragK * (3 - 2 * dragK);
  if (dragK < 1) {
    drawShoe(ctx, DRY_X - 130, FLOOR + 26, 330, -1); // sepatu pertama sudah di sudut kering
    const cx = lerp(600, 815, easeK) + Math.sin(t * 5.6) * 7;
    const shoeX = cx - 185, shoeY = FLOOR + 34 + Math.abs(Math.sin(t * 5.6)) * 10;
    drawShoe(ctx, shoeX, shoeY, 330, 1, { wet: true, rot: Math.sin(t * 5.6) * .07 });
    ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(shoeX + 40, shoeY - 105);
    ctx.quadraticCurveTo(cx - 60, FLOOR - 190, cx + 168, FLOOR - 128); ctx.stroke(); ctx.restore();
    drawCat(ctx, cx, FLOOR + 8, 175, { pose: 'drag', t, eyes: 'wide', mouth: 'bite', look: [.6, .2] });
    sweat(ctx, cx + 215, FLOOR - 265, 26, .9);
  } else {
    // kedua sepatu kering di sudut, Miko tidur di atasnya menjaga
    drawShoe(ctx, DRY_X - 140, FLOOR + 30, 360, -1);
    drawShoe(ctx, DRY_X + 150, FLOOR + 46, 360, -1);
    const settle = clamp((lt - 2.6) / .8);
    drawCat(ctx, DRY_X, FLOOR - 52 + (1 - settle) * 30, 190, { pose: 'sleep', t, eyes: 'closed', zzz: lt > 4.2 });
    if (lt > 5.4) {
      for (let i = 0; i < 4; i++) sparkle(ctx, DRY_X - 240 + i * 150, 1010 + Math.sin(t * 2 + i * 1.7) * 26, 26, .8);
      labelTag(ctx, 540, 700, 'dijagain semalaman', clamp((lt - 5.4) / .7), '#ffd23a', 56);
    }
  }
  drawRain(ctx, t, .78);
} });
// 9 — pagi lagi: Tao mengikuti bekas seretan, ekspresi melunak
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .018);
  terasBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X - 40, FLOOR + 34, 185, 44, t, false);
  dragTrail(ctx, [[LEAK_X + 30, FLOOR + 46], [590, FLOOR + 54], [DRY_X - 130, FLOOR + 48]], 50);
  drawShoe(ctx, DRY_X - 140, FLOOR + 30, 360, -1);
  drawShoe(ctx, DRY_X + 150, FLOOR + 46, 360, -1);
  const soft = clamp((lt - 1.6) / 1.4);
  drawCat(ctx, DRY_X, FLOOR - 52, 190, { pose: 'sleep', t, eyes: soft > .6 ? 'one' : 'closed', look: [-.5, -.3], zzz: soft < .6 });
  drawStick(ctx, C(TAO, {
    x: 285, y: 1770, s: 640, bob: Math.sin(t * 2.6) * .004, lean: lerp(.06, .12, soft), headTilt: lerp(0, -.1, soft),
    arms: soft > .5
      ? { L: { ik: [.3, -.42], bend: 1 }, R: { ik: [.34, -.4], bend: -1 } }
      : { L: POSE.hips.arms.L, R: { ik: [.52, -.5], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: soft > .5
      ? { eyes: 'happy', mouth: 'smile', browUp: .7, blush: true }
      : { eyes: 'wide', look: [.8, .35], mouth: 'o', browUp: 1 },
    blush: soft > .5,
  }));
  if (lt > .7 && lt < 2.3) tokText(ctx, 430, 880, 'oh...', (lt - .7) / 1.4, '#bfe3ff', 96);
  if (soft > .55) labelTag(ctx, 620, 700, 'sepatunya kering!', clamp((soft - .55) / .45), '#7ee08a', 56);
} });
// 10 — makasih + ikan asin; Pak Darman lewat bawa payung, punchline + CTA
SHOTS.push({ start: S[7], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .012);
  terasBG(ctx, t, cam, {});
  applyCam(ctx, cam, 1);
  drawPuddle(ctx, LEAK_X - 120, FLOOR + 36, 190, 40, t, false);
  drawShoe(ctx, 600, FLOOR + 34, 340, -1);
  drawShoe(ctx, 790, FLOOR + 46, 340, -1);
  const darIn = clamp((lt - 4.3) / 1.1); // Pak Darman masuk ~t=47.9
  const eat = lt > 1.1;
  drawCat(ctx, 690, FLOOR + 2, 180, eat
    ? { pose: 'eat', t, flip: -1, eyes: 'happy', mouth: 'o' }
    : { pose: 'sit', t, flip: -1, eyes: 'happy', mouth: 'smile', look: [-.6, -.3] });
  if (eat) drawFish(ctx, 478, FLOOR + 26, 175, -.12);
  const pet = Math.sin(t * 3.2) * .035;
  drawStick(ctx, C(TAO, {
    x: 300, y: 1785, s: 600, bob: Math.sin(t * 2.8) * .004, lean: .16 + pet, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.62, -.38 + pet], bend: -1 } },
    legs: { L: [.3, -.5], R: [.16, -.05] },
    face: darIn > .6
      ? { eyes: 'happy', mouth: 'grin', browUp: .8 }
      : { eyes: 'happy', look: [.7, .3], mouth: 'smile', browUp: .7 },
    blush: true,
  }));
  if (lt > .8 && lt < 3.4) {
    ctx.save(); ctx.fillStyle = '#ff7d9c';
    for (let i = 0; i < 3; i++) {
      const k = ((t * .5 + i / 3) % 1), hx = 560 + i * 90, hy = 1180 - k * 190;
      ctx.globalAlpha = (1 - k) * .95;
      ctx.beginPath(); ctx.moveTo(hx, hy + 22);
      ctx.bezierCurveTo(hx - 34, hy - 8, hx - 16, hy - 34, hx, hy - 14);
      ctx.bezierCurveTo(hx + 16, hy - 34, hx + 34, hy - 8, hx, hy + 22); ctx.fill();
    }
    ctx.restore();
  }
  if (darIn > 0) {
    const dx = lerp(1230, 915, easeOut(darIn));
    drawUmbrella(ctx, dx - 60, 1010, 430, '#e0392f', -.14);
    drawStick(ctx, C(DARMAN, {
      x: dx, y: 1775, s: 630, flip: -1, bob: Math.abs(Math.sin(t * 4.6)) * .006 * (darIn < 1 ? 1 : .3),
      lean: -.04, headTilt: .07,
      arms: { L: [.35, -.15], R: { ik: [-.34, -.72], bend: 1 } },
      legs: darIn < 1
        ? { L: [.34 + Math.sin(t * 4.6) * .22, -.1], R: [.34 - Math.sin(t * 4.6) * .22, -.1] }
        : { L: [.16, -.05], R: [.16, -.05] },
      face: { eyes: 'happy', look: [-.7, .25], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[8] + 2.2]) },
    }));
    // tetesan sisa hujan dari payung
    for (let i = 0; i < 4; i++) {
      const k = ((t * .8 + i / 4) % 1);
      sweat(ctx, dx - 300 + i * 165, 1060 + k * 150, 15, (1 - k) * .8);
    }
  }
  const cta = clamp((TOTAL - t) < 3.4 ? (3.4 - (TOTAL - t)) / .6 : 0);
  if (cta > 0) {
    ctx.save(); ctx.globalAlpha = clamp(cta);
    text(ctx, 'Pernah ditolong hewanmu', 540, 290, 62, '#fff', INK, 12);
    text(ctx, 'diam-diam?', 540, 368, 62, '#ffd23a', INK, 12);
    text(ctx, 'Follow Taotaoo buat cerita berikutnya!', 540, 452, 46, '#fff', INK, 10);
    ctx.restore();
  }
} });
