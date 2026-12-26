// ---------- Taotaoo: Bawang Merah Bawang Putih mini (EKSPERIMEN ±40 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 40.0, 60fps (lib.js)
// Kemasan: Darman yakin labu gede terbaik -> dongeng mini -> punchline tukar labu.
const S = [0.15, 5.0, 10.0, 17.0, 25.0, 31.0, 36.6];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const PUTIH = { cols: ['#ffffff', '#ffffff'], hat: 'bun', skin: '#eec39a', belt: false, dress: '#ffffff' };
const MERAH = { cols: ['#d8312b', '#d8312b'], hat: 'bun', skin: '#e8b07d', belt: false, dress: '#d8312b' };
const NENEK = { cols: ['#7a4bc4', '#7a4bc4'], hat: 'none', skin: '#e0a878', belt: false, dress: '#7a4bc4' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const SHOTS = [];
// 1 HOOK dua labu raksasa, satu retak bercahaya, Darman memeluk yang terbesar
SHOTS.push({ start: 0, end: 5.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03);
  dongengBG(ctx, t, cam);
  drawPumpkin(ctx, 330, 1120, .78, { crack: clamp(lt / 1.2), glow: .55 + Math.sin(t * 3) * .18 });
  drawPumpkin(ctx, 745, 1085, 1.18, {});
  drawStick(ctx, C(DARMAN, {
    x: 880, y: 1805, s: 620, flip: -1, bob: Math.sin(t * 2.6) * .006, lean: -.13, headTilt: .06,
    arms: { L: { ik: [-.62, -.42], bend: 1 }, R: { ik: [-.5, -.68], bend: 1 } },
    legs: { L: [.2, -.06], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.7, -.25], mouth: 'grin', browUp: 1 },
  }));
  labelTag(ctx, 330, 790, 'labu kecil', clamp(lt / .5), '#ffd23a', 52);
  labelTag(ctx, 720, 700, 'LABU GEDE!', clamp((lt - .5) / .5), '#ffb03a', 60);
} });
// 2 Tao menunjuk labu kecil, gelembung cerita terbuka
SHOTS.push({ start: 5.0, end: 10.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  dongengBG(ctx, t, cam);
  drawPumpkin(ctx, 745, 1100, .72, { crack: 1, glow: .7 + Math.sin(t * 3.4) * .2 });
  storyBubble(ctx, t, clamp((lt - 1.4) / 1.6));
  drawStick(ctx, C(TAO, {
    x: 270, y: 1805, s: 630, bob: Math.sin(t * 2.8) * .006, lean: .07, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.68, -.62], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.85, -.35], mouth: 'grin', browUp: 1, blink: blinkAt(t, [7.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1805, s: 600, flip: -1, bob: Math.sin(t * 2.4) * .005, lean: -.05,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, -.4], mouth: 'flat', browUp: .4, browAng: -.25 },
  }));
  if (lt > 1.8) fitText(ctx, 'DONGENG DULU...', 540, 330, 84, '#ffd23a', 860, clamp((lt - 1.8) / .5) * clamp((4.7 - lt) / .4));
} });
// 3 Bawang Putih bantu nenek, labu kecil berisi perhiasan berkilau
SHOTS.push({ start: 10.0, end: 17.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  dongengBG(ctx, t, cam);
  storyBubble(ctx, t, .8);
  const open = clamp((lt - 3.6) / 1.3);
  // nenek berkerudung memberi labu
  drawStick(ctx, C(NENEK, {
    x: 230, y: 1805, s: 590, bob: Math.sin(t * 2.2) * .005, lean: .08, headTilt: -.05,
    arms: { L: { ik: [.52, -.5], bend: -1 }, R: { ik: [.6, -.38], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.1], mouth: 'smile', browUp: .8 },
    blush: true,
  }));
  drawKerudung(ctx, 230, 1805 - .765 * 590, 590);
  drawStick(ctx, C(PUTIH, {
    x: 855, y: 1805, s: 605, flip: -1, bob: Math.sin(t * 2.9) * .007, lean: -.07,
    arms: open > .3
      ? { L: [2.35 + Math.sin(t * 7) * .25, .3], R: [2.35 - Math.sin(t * 7) * .25, .3] }
      : { L: { ik: [-.5, -.48], bend: 1 }, R: { ik: [-.58, -.36], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: open > .3 ? 'happy' : 'wide', look: [-.75, -.3], mouth: open > .3 ? 'grin' : 'smile', browUp: 1 },
    blush: true,
  }));
  drawPumpkin(ctx, 545, 1160, .8, { crack: open, glow: open });
  if (open > .25) {
    ctx.save(); ctx.globalAlpha = clamp((open - .25) / .5);
    drawJewels(ctx, 545, 880 - open * 60, .95, t);
    ctx.restore();
  }
  if (lt > 4.4) labelTag(ctx, 545, 590, 'perhiasan berkilau!', clamp((lt - 4.4) / .5), '#ffd23a', 58);
  else labelTag(ctx, 545, 620, 'baik hati bantu nenek', clamp(lt / .5) * clamp((3.8 - lt) / .4), '#ffffff', 52);
} });
// 4 Bawang Merah labu terbesar: lebah + ular kartun, lari-lari lucu
SHOTS.push({ start: 17.0, end: 25.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  dongengBG(ctx, t, cam);
  storyBubble(ctx, t, .7);
  const open = clamp((lt - 2.9) / 1.1);
  drawPumpkin(ctx, 400, 1130, 1.22, { crack: open * .7, glow: open * .25 });
  const run = clamp((lt - 3.6) / .8);
  const mx = 800 + (run > 0 ? Math.sin(t * 6.5) * 46 : 0);
  drawStick(ctx, C(MERAH, {
    x: mx, y: 1805, s: 610, flip: -1,
    bob: run > 0 ? Math.abs(Math.sin(t * 10)) * .02 : Math.sin(t * 2.8) * .006,
    lean: run > 0 ? -.14 + Math.sin(t * 10) * .05 : -.07,
    arms: run > 0
      ? { L: [2.2 + Math.sin(t * 13) * .65, .35], R: [2.2 - Math.sin(t * 13) * .65, .35] }
      : { L: { ik: [-.55, -.55], bend: 1 }, R: POSE.hips.arms.R },
    legs: run > 0
      ? { L: [.3 + Math.sin(t * 10) * .42, -.15], R: [.3 - Math.sin(t * 10) * .42, -.15] }
      : { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: run > 0 ? 'wide' : 'smug', look: [-.8, -.3], mouth: run > 0 ? 'o' : 'smirk', browUp: run > 0 ? 1.2 : .5 },
    blush: true,
  }));
  if (open > .2) {
    const k = clamp((open - .2) / .6);
    drawSnakeCartoon(ctx, 600, 1075 - k * 30, 1.3 * k + .01, t);
    drawBee(ctx, 300 + Math.sin(t * 2.7) * 70, 700 + Math.cos(t * 3.4) * 42, .95, t, 1);
    drawBee(ctx, 560 + Math.cos(t * 3.1) * 76, 640 + Math.sin(t * 2.9) * 46, .8, t + 2, -1);
    drawBee(ctx, 660 + Math.sin(t * 3.8 + 1) * 60, 790 + Math.cos(t * 3) * 38, .7, t + 4, -1);
  }
  if (lt > 4) labelTag(ctx, 560, 420, 'lebah + ular kartun!', clamp((lt - 4) / .5) * clamp((7.6 - lt) / .4), '#ffb03a', 58);
  else if (lt > .6) labelTag(ctx, 470, 640, 'milih paling gede...', clamp((lt - .6) / .5) * clamp((3.2 - lt) / .4), '#ffffff', 54);
} });
// 5 gelembung menutup, Tao menegaskan, Darman terdiam memeluk labu besar
SHOTS.push({ start: 25.0, end: 31.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03);
  dongengBG(ctx, t, cam);
  storyBubble(ctx, t, clamp(1 - lt / 1.8));
  drawPumpkin(ctx, 700, 1110, 1.02, {});
  drawPumpkin(ctx, 400, 1180, .55, { crack: 1, glow: .5 });
  drawStick(ctx, C(TAO, {
    x: 240, y: 1805, s: 625, bob: Math.sin(t * 2.7) * .006, lean: .06,
    arms: { L: [.42, -.25], R: { ik: [.55, -.82], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.75, -.25], mouth: 'smile', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1805, s: 615, flip: -1, bob: Math.sin(t * 1.8) * .004, lean: -.1, headTilt: .1,
    arms: { L: { ik: [-.6, -.4], bend: 1 }, R: { ik: [-.48, -.62], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.6, .35], mouth: 'flat', browUp: .7 },
  }));
  if (lt > 1.6) fitText(ctx, 'NGGAK SERAKAH = MENANG', 540, 330, 76, '#ffd23a', 900, clamp((lt - 1.6) / .5) * clamp((5.7 - lt) / .4));
} });
// 6 PUNCHLINE Darman buru-buru tukar labu besar -> kecil, pura-pura santai
SHOTS.push({ start: 31.0, end: 36.6, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  dongengBG(ctx, t, cam);
  const swap = clamp((lt - .7) / 1.7), e = easeOut(swap);
  // labu besar digeser menjauh ke kiri, labu kecil ditarik ke pelukan Darman
  drawPumpkin(ctx, lerp(690, 300, e), lerp(1105, 1170, e), lerp(1.05, .92, e), {});
  drawPumpkin(ctx, lerp(430, 745, e), lerp(1175, 1125, e), lerp(.55, .72, e), { crack: 1, glow: .55 + Math.sin(t * 3) * .15 });
  if (swap > 0 && swap < 1) {
    ctx.save(); ctx.globalAlpha = .5;
    for (let i = 0; i < 5; i++) puff(ctx, 480 + i * 60, 1245, 26 + i * 7, t, '#e8dcc0', i + 3, .6);
    ctx.restore();
  }
  drawStick(ctx, C(DARMAN, {
    x: 890, y: 1805, s: 620, flip: -1,
    bob: swap > 0 && swap < 1 ? Math.abs(Math.sin(t * 11)) * .016 : Math.sin(t * 2.5) * .006,
    lean: lerp(-.12, -.06, e), headTilt: .05,
    arms: { L: { ik: [-.62, -.42], bend: 1 }, R: { ik: [-.5, -.66], bend: 1 } },
    legs: swap > 0 && swap < 1
      ? { L: [.3 + Math.sin(t * 11) * .3, -.12], R: [.3 - Math.sin(t * 11) * .3, -.12] }
      : { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: swap >= 1 ? 'happy' : 'wide', look: [-.7, -.3], mouth: swap >= 1 ? 'grin' : 'o', browUp: 1 },
  }));
  drawStick(ctx, C(TAO, {
    x: 215, y: 1805, s: 605, bob: Math.abs(Math.sin(t * 4.2)) * .009, lean: .05,
    arms: { L: POSE.hips.arms.L, R: [.5, -.35] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.3], mouth: 'grin', browUp: 1 },
  }));
  if (lt > 2.7) labelTag(ctx, 720, 740, 'dari tadi maunya ini!', clamp((lt - 2.7) / .45), '#ffd23a', 54);
} });
// 7 CTA Tao ke kamera, Darman memeluk labu kecil bangga
SHOTS.push({ start: 36.6, end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  dongengBG(ctx, t, cam);
  drawPumpkin(ctx, 735, 1125, .78, { crack: 1, glow: .65 + Math.sin(t * 3.2) * .18 });
  drawPumpkin(ctx, 300, 1195, .8, {});
  drawStick(ctx, C(TAO, {
    x: 295, y: 1805, s: 640, bob: Math.abs(Math.sin(t * 3.4)) * .009, lean: .04,
    arms: { L: [.4, -.2], R: [2.5 + Math.sin(t * 9) * .38, .28] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [0, -.1], mouth: 'grin', browUp: 1 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 895, y: 1805, s: 625, flip: -1, bob: Math.sin(t * 2.5) * .007, lean: -.07,
    arms: { L: { ik: [-.62, -.42], bend: 1 }, R: { ik: [-.5, -.66], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.4, -.2], mouth: 'grin', browUp: .9 },
  }));
  fitText(ctx, 'LABU KECIL ATAU GEDE?', 540, 320, 82, '#ffd23a', 900, clamp(lt / .45));
} });
