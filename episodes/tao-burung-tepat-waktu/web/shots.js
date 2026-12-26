// ---------- Taotaoo: Burung yang Belajar Tepat Waktu. EKSPERIMEN 40.0 dtk ----------
// S = start tiap line VO. Kemasan: Darman menantang -> Tao membuktikan burung
// ikut matahari+bunyi pagi -> punchline Darman telat buka warung.
const S = [0.15, 5.0, 10.0, 17.0, 24.0, 30.0, 36.0];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const SHOTS = [];
// 1 HOOK mute: burung mungil keberatan membawa jam weker raksasa, Darman menunjuk tertawa
SHOTS.push({ start: 0, end: S[1], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  kampungBG(ctx, t, cam);
  const wob = Math.sin(t * 5.2) * .07;
  const bx = 470 + Math.sin(t * 1.1) * 26, by = 1180 + Math.abs(Math.sin(t * 5.2)) * -14;
  // jam raksasa lebih besar dari badan burung, digendong miring
  drawAlarmClock(ctx, bx + 70, by - 235, 165, t, { tilt: -.16 + wob, hour: 6, min: 0, ring: lt > 3.4 ? clamp((lt - 3.4) * 2) : 0 });
  drawBird(ctx, bx, by + 150, 1.6, { t, tilt: wob * 1.4, sad: .45, look: [.6, -.6], wing: -2.4 + Math.sin(t * 5.2) * .25, wing2: -2.2 - Math.sin(t * 5.2) * .25, beakOpen: .4 });
  sweat(ctx, bx - 130, by - 60, 34, clamp(lt * 2));
  sweat(ctx, bx + 215, by - 300, 28, clamp((lt - .8) * 2));
  if (lt > 2.6) labelTag(ctx, 470, 620, 'burung pakai jam?!', clamp((lt - 2.6) / .4), '#ffd23a', 60);
  drawStick(ctx, C(DARMAN, {
    x: 855, y: 1820, s: 640, flip: -1, lean: -.08, bob: Math.abs(Math.sin(t * 6)) * .01,
    arms: { L: { ik: [.62, -.72], bend: -1 }, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.85, -.35], mouth: 'grin', browUp: 1 },
  }));
  drawStick(ctx, C(TAO, {
    x: 200, y: 1820, s: 600, lean: .05,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.85, -.4], mouth: 'smile', browUp: .5, blink: blinkAt(t, [3.1]) },
  }));
} });
// 2 Tao menunjuk burung capek menunduk, jam diletakkan di tanah
SHOTS.push({ start: S[1], end: S[2], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .01);
  kampungBG(ctx, t, cam);
  drawAlarmClock(ctx, 760, 1640, 120, t, { tilt: .1, hour: 9, min: 35 });
  labelTag(ctx, 760, 1410, 'telat lagi...', clamp((lt - 1.8) / .4), '#ffd23a', 50);
  const droop = .55 + Math.sin(t * 1.6) * .06;
  drawBird(ctx, 520, 1660, 1.5, { t, sad: .85, tilt: .04, look: [.3, .8], wing: .75 });
  sweat(ctx, 400, 1420, 30, .9);
  drawStick(ctx, C(TAO, {
    x: 235, y: 1820, s: 640, lean: .07, headTilt: .08,
    arms: { L: [.3, -.15], R: { ik: [.62, -.6], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'normal', look: [.85, .25], mouth: 'flat', browUp: .4, browAng: .3, blink: blinkAt(t, [S[1] + 3.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 890, y: 1830, s: 590, flip: -1, lean: -.04,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, .3], mouth: 'smirk', browUp: .4 },
  }));
  if (lt > 3.1) labelTag(ctx, 520, 1180, 'cacingnya habis', clamp((lt - 3.1) / .4), '#ffb03a', 54);
} });
// 3 kilas balik: matahari tinggi, ranting favorit ditempati, cacing habis
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .01, 990);
  kampungBG(ctx, t, cam);
  drawSun(ctx, 540, 300, 105, t, 1.15);
  labelTag(ctx, 540, 490, 'kesiangan!', clamp(lt / .5), '#ffb03a', 58);
  drawTree(ctx, 310, 1760, .92, t);
  // burung lain sudah menempati ranting favorit (kanan atas pohon)
  drawBird(ctx, 330 + 300 * 1.05, 1760 - 500 * 1.05, .95, { t, proud: 1, look: [-.6, .4], wing: .3 });
  drawBird(ctx, 330 + 150 * 1.05, 1760 - 512 * 1.05, .8, { t: t + 2, flip: -1, look: [.5, .3], wing: .35 });
  // burung kecil datang terlambat terbang dari kanan, lalu mendarat kecewa
  const flyK = clamp(lt / 2.6);
  const bx = lerp(1080, 800, easeOut(flyK)), by = lerp(760, 1180, easeOut(flyK)) + Math.sin(t * 9) * 12 * (1 - flyK);
  drawBird(ctx, bx, by, 1.15, { t, flip: -1, fly: flyK < 1, flap: flyK < 1 ? 1 : 0, sad: flyK, tilt: -.1 + flyK * .25, look: [-.7, -.2], wing: flyK < 1 ? undefined : .7 });
  if (lt > 3.2) {
    labelTag(ctx, 800, 980, 'tempatku diambil...', clamp((lt - 3.2) / .4), '#ffd23a', 52);
    // piring tanah kosong: cacing habis
    ellipse(ctx, 800, 1600, 110, 30); fillStroke(ctx, '#c9a068', 6);
    text(ctx, 'cacing habis', 800, 1685, 42, '#fff', INK, 8);
  }
  drawStick(ctx, C(TAO, {
    x: 185, y: 1840, s: 540, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.58, -.85], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'flat', browUp: .4, blink: blinkAt(t, [S[2] + 4.4]) },
  }));
  // sepia kilas balik
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = 'rgba(190,130,50,.16)'; ctx.fillRect(0, 0, W, H); ctx.restore();
} });
// 4 matahari terbit + ayam berkokok, burung bangun semangat
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012, 1000);
  const k = clamp(lt / 5.2);
  dawnBG(ctx, t, cam, k);
  drawTree(ctx, 300, 1780, .95, t);
  const wake = clamp((lt - 1.6) / 1.2);
  const bx = 300 + 290 * .95, by = 1780 - 500 * .95;
  if (wake < 1) {
    drawBird(ctx, bx, by, 1.05, { t, eyes: wake < .5 ? 'closed' : 'open', sad: .3 * (1 - wake), tilt: .12 * (1 - wake), look: [.5, -.4], wing: .55 - wake * .3 });
    if (wake < .6) drawSnore(ctx, bx + 90, by - 170, t, .8);
  } else {
    const flyK = clamp((lt - 3.4) / 2.4);
    drawBird(ctx, bx + flyK * 330, by - Math.sin(flyK * Math.PI) * 190 - flyK * 60, 1.1,
      { t, fly: flyK > 0 && flyK < 1, flap: flyK > 0 && flyK < 1 ? 1 : 0, proud: flyK >= 1 ? 1 : 0, look: [.7, -.3], beakOpen: .5, wing: flyK === 0 ? -2.2 : undefined });
  }
  const crow = clamp((lt - .9) / .6) * clamp((4.6 - lt) / .8);
  drawRooster(ctx, 775, 1720, 1.65, t, Math.max(crow, 0));
  if (crow > .4) labelTag(ctx, 790, 1380, 'kukuruyuk!', clamp((lt - 1.2) / .4), '#ffd23a', 56);
  if (lt > 4.2) labelTag(ctx, 540, 620, 'ikut matahari terbit', clamp((lt - 4.2) / .4), '#ffd23a', 56);
  drawStick(ctx, C(TAO, {
    x: 200, y: 1840, s: 550, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.58, -.95], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.7], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[3] + 5.6]) },
  }));
} });
// 5 datang paling awal, cacing segar, bertengger bangga
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012, 990);
  kampungBG(ctx, t, cam);
  drawTree(ctx, 360, 1780, 1.05, t);
  const arrive = clamp(lt / 1.8);
  const bx = lerp(1150, 360 + 300 * 1.05, easeOut(arrive));
  const by = lerp(700, 1780 - 500 * 1.05, easeOut(arrive)) + Math.sin(t * 9) * 10 * (1 - arrive);
  drawBird(ctx, bx, by, 1.2, { t, flip: arrive < 1 ? -1 : 1, fly: arrive < 1, flap: arrive < 1 ? 1 : 0, proud: arrive >= 1 ? 1 : 0, look: [.4, .3], wing: arrive >= 1 ? .25 : undefined, beakOpen: arrive >= 1 ? .35 : 0 });
  if (arrive >= 1) {
    sparkle(ctx, bx + 120, by - 210, 28, .9); sparkle(ctx, bx - 130, by - 150, 22, .7);
    labelTag(ctx, bx, by - 300, 'paling awal!', clamp((lt - 2) / .4), '#ffd23a', 58);
  }
  // cacing segar di tanah bawah ranting + burung lain baru datang jauh
  drawWorm(ctx, 700, 1660, 1.15, t);
  labelTag(ctx, 700, 1520, 'sarapan segar', clamp((lt - 2.8) / .4), '#ffb03a', 52);
  const late = clamp((lt - 3.6) / 2);
  if (late > 0) drawBird(ctx, lerp(1180, 940, easeOut(late)), 820 + Math.sin(t * 9) * 12, .85, { t: t + 3, flip: -1, fly: 1, flap: 1, sad: .6, look: [-.6, .5] });
  drawStick(ctx, C(TAO, {
    x: 205, y: 1830, s: 580, lean: .05, bob: Math.abs(Math.sin(t * 3.4)) * .007,
    arms: { L: POSE.hips.arms.L, R: { ik: [.6, -.9], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[4] + 4.6]) },
  }));
  drawCat(ctx, 430, 1860, 95, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.6, -.7] });
} });
// 6 PUNCHLINE: warung baru dibuka terlambat, burung menunggu menunjuk jam
SHOTS.push({ start: S[5], end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  kampungBG(ctx, t, cam);
  const openK = clamp((lt - 1.4) / 1.6);
  drawWarungDay(ctx, 570, 1570, .88, t, ease(openK));
  // burung sudah menunggu di depan warung sambil menunjuk jam weker
  drawAlarmClock(ctx, 300, 1620, 105, t, { tilt: -.06, hour: 8, min: 15, ring: lt > 2.8 && lt < 4.2 ? .8 : 0 });
  drawBird(ctx, 505, 1665, 1.35, { t, proud: 1, look: [.75, -.45], wing: -2.5 + Math.sin(t * 6) * .18, beakOpen: .45 });
  labelTag(ctx, 430, 1240, 'sudah kutungguin!', clamp((lt - .7) / .4), '#ffd23a', 54);
  // Darman buru-buru keluar pintu warung
  const dx = lerp(700, 855, easeOut(clamp((lt - 1.8) / 1.4)));
  drawStick(ctx, C(DARMAN, {
    x: dx, y: 1820, s: 630, flip: -1, lean: -.12, bob: Math.abs(Math.sin(t * 8)) * .012,
    arms: lt < 3.4
      ? { L: [.55 + Math.sin(t * 8) * .5, -.6], R: [.55 - Math.sin(t * 8) * .5, -.6] }
      : { L: [2.3, .35], R: [2.3, .35] },
    legs: { L: [.3 + Math.sin(t * 8) * .28, -.1], R: [.3 - Math.sin(t * 8) * .28, -.1] },
    face: { eyes: 'wide', look: [-.8, -.2], mouth: lt < 3.4 ? 'o' : 'grin', browUp: 1 },
  }));
  sweat(ctx, dx - 110, 1230, 32, clamp(lt - 1.6));
  if (lt > 3.6) labelTag(ctx, 790, 1080, 'saya yang telat!', clamp((lt - 3.6) / .4), '#ffb03a', 56);
  drawStick(ctx, C(TAO, {
    x: 175, y: 1830, s: 560, lean: .06,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.85, -.3], mouth: 'grin', browUp: .8, blink: blinkAt(t, [S[5] + 4.8]) },
  }));
} });
// 7 CTA: Tao ke kamera, burung melambai, Darman buru-buru membuka warung
SHOTS.push({ start: S[6], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .014);
  kampungBG(ctx, t, cam);
  drawWarungDay(ctx, 760, 1540, .66, t, 1);
  drawStick(ctx, C(DARMAN, {
    x: 880, y: 1810, s: 590, flip: -1, lean: -.1, bob: Math.abs(Math.sin(t * 7)) * .01,
    arms: { L: { ik: [.6, -.85], bend: -1 }, R: [.5 + Math.sin(t * 7) * .4, -.5] },
    legs: { L: [.28 + Math.sin(t * 7) * .24, -.1], R: [.28 - Math.sin(t * 7) * .24, -.1] },
    face: { eyes: 'wide', look: [-.5, -.5], mouth: 'grin', browUp: .9 },
  }));
  drawStick(ctx, C(TAO, {
    x: 300, y: 1820, s: 650, lean: .05, bob: Math.abs(Math.sin(t * 3.2)) * .008,
    arms: { L: POSE.hips.arms.L, R: [2.45 + Math.sin(t * 7) * .28, .25] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.2, -.2], mouth: 'grin', browUp: 1, blink: blinkAt(t, [S[6] + 2.4]) },
  }));
  drawBird(ctx, 575, 1680, 1.3, { t, proud: 1, look: [-.3, -.5], wing: -2.6 + Math.sin(t * 8) * .4, beakOpen: .4 });
  drawAlarmClock(ctx, 575, 1855, 62, t, { hour: 6, min: 0 });
  if (lt > 1.1) labelTag(ctx, 430, 980, 'tim pagi atau mepet?', clamp((lt - 1.1) / .4), '#ffd23a', 56);
} });
