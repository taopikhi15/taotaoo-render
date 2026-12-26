// ---------- Taotaoo: Kenapa Kayu Mengapung, Batu Tenggelam? KONTROL 58.5 dtk ----------
// S = start tiap line VO. Kemasan: Darman "berat pasti tenggelam" -> Tao membuktikan
// kepadatan -> punchline cobek batu tenggelam.
const S = [0.15, 6.0, 13.0, 20.0, 28.0, 36.0, 43.0, 50.0, 55.0];
const TOTAL = 58.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const SHOTS = [];
// ember baku: tengah, dasar 1740, lebar 620 tinggi 640, permukaan ~1200
const BX = 540, BY = 1740, BW = 620, BH = 640;
// 1 HOOK mute: batu besar tenggelam, kayu sebesar sama mengapung, Darman melongo
SHOTS.push({ start: 0, end: S[1], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .01);
  kampungBG(ctx, t, cam);
  const sink = easeIn(clamp((lt - .8) / 1.7));
  const rockY = lerp(1130, 1620, sink);
  drawBigBucket(ctx, BX, BY, BW, BH, t, { inside: (c, waterY) => {
    drawRock(c, BX - 150, rockY, 1.15, sink * .5);
    drawLog(c, BX + 140, waterY + 6 + Math.sin(t * 2.1) * 7, 300, 118, Math.sin(t * 1.7) * .045);
  } });
  splashDrops(ctx, BX - 150, 1215, clamp((lt - .8) / .9));
  labelTag(ctx, BX - 185, 980, 'batu tenggelam', clamp((lt - 2.2) / .4), '#c9ccd4', 50);
  labelTag(ctx, BX + 205, 980, 'kayu mengapung', clamp((lt - 3.1) / .4), '#ffd23a', 50);
  if (lt > 4.3) fitText(ctx, 'SAMA BESAR, BEDA NASIB?!', 540, 560, 72, '#fff', 920, clamp((lt - 4.3) / .5));
  drawStick(ctx, C(DARMAN, {
    x: 205, y: 1830, s: 630, lean: .07, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.58, -.7], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.85, .35], mouth: 'o', browUp: 1, blink: blinkAt(t, [4.9]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 890, y: 1830, s: 600, flip: -1, lean: -.05,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, .3], mouth: 'smirk', browUp: .6 },
  }));
} });
// 2 Tao mengangkat kayu besar berat keberatan, lalu mengapungkannya
SHOTS.push({ start: S[1], end: S[2], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01);
  kampungBG(ctx, t, cam);
  const drop = clamp((lt - 3.4) / 1.1);
  const logY = drop > 0 ? lerp(1010, 1212, easeIn(drop)) : 1010 + Math.sin(t * 7) * 6;
  const logX = drop > 0 ? lerp(430, BX + 60, ease(drop)) : 430;
  drawBigBucket(ctx, BX, BY, BW, BH, t, { inside: (c, waterY) => {
    drawRock(c, BX - 170, 1620, 1.0, .5);
    if (drop >= 1) drawLog(c, logX, waterY + 6 + Math.sin(t * 2.1) * 7, 330, 126, Math.sin(t * 1.7) * .04);
  } });
  if (drop < 1) drawLog(ctx, logX, logY, 380, 140, -.07 + Math.sin(t * 7) * .015 * (1 - drop));
  splashDrops(ctx, BX + 60, 1215, clamp((lt - 4.4) / .9));
  if (lt < 3.4) { sweat(ctx, 300, 1150, 34, clamp(lt * 2)); sweat(ctx, 585, 1100, 28, clamp((lt - .7) * 2)); }
  if (lt > 4.9) labelTag(ctx, BX + 60, 980, 'berat, tetap mengapung!', clamp((lt - 4.9) / .4), '#ffd23a', 54);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1830, s: 650, lean: drop > 0 ? .04 : .13, bob: drop > 0 ? 0 : Math.sin(t * 7) * .006,
    arms: drop > 0
      ? { L: [.4, -.3], R: { ik: [.6, -.75], bend: -1 } }
      : { L: { ik: [.18, -.78], bend: 1 }, R: { ik: [.66, -.82], bend: -1 } },
    legs: { L: [.22, -.08], R: [.22, -.08] },
    face: { eyes: drop > 0 ? 'happy' : 'squint', look: [.6, -.45], mouth: drop > 0 ? 'grin' : 'teeth', browUp: .5, browAng: drop > 0 ? 0 : .4 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 895, y: 1830, s: 610, flip: -1, lean: -.06,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.8, -.2], mouth: 'o', browUp: .9, blink: blinkAt(t, [S[1] + 5.6]) },
  }));
} });
// 3 close-up ember: batu kecil ringan langsung tenggelam
SHOTS.push({ start: S[2], end: S[3], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.07 + lt * .012, 1000);
  kampungBG(ctx, t, cam);
  const sink = easeIn(clamp((lt - 1.6) / 1.5));
  const rockY = lerp(980, 1630, sink);
  drawBigBucket(ctx, BX, BY, 700, 700, t, { inside: (c, waterY) => {
    drawLog(c, BX - 185, waterY + 4 + Math.sin(t * 2) * 6, 280, 108, .04);
    if (sink > 0) drawRock(c, BX + 165, rockY, .62, sink * .8);
  } });
  if (sink === 0) drawRock(ctx, BX + 165, rockY + Math.sin(t * 3) * 8, .62, .1);
  splashDrops(ctx, BX + 165, 1185, clamp((lt - 1.6) / .85));
  if (lt > 1.0 && lt < 1.7) labelTag(ctx, BX + 165, 800, 'batu kecil ringan', clamp((lt - 1.0) / .3), '#c9ccd4', 52);
  if (lt > 3.4) labelTag(ctx, BX + 165, 800, 'langsung tenggelam!', clamp((lt - 3.4) / .4), '#ffb03a', 54);
  drawStick(ctx, C(TAO, {
    x: 200, y: 1840, s: 580, lean: .06,
    arms: { L: [.3, -.15], R: { ik: [.66, -.92], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.85, -.3], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[2] + 4.8]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 900, y: 1840, s: 580, flip: -1, lean: -.06, headTilt: -.1,
    arms: { L: { ik: [.5, -.8], bend: -1 }, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.7, .4], mouth: 'o', browUp: 1 },
  }));
} });
// 4 visual titik kepadatan: kayu renggang, air sedang, batu rapat
SHOTS.push({ start: S[3], end: S[4], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .008, 990);
  kampungBG(ctx, t, cam);
  fitText(ctx, 'BUKAN CUMA BERAT', 540, 330, 82, '#fff', 900, clamp(lt / .5));
  if (lt > 2.4) fitText(ctx, 'KEPADATAN vs AIR', 540, 445, 82, '#ffd23a', 900, clamp((lt - 2.4) / .5));
  densityPanel(ctx, 215, 880, 300, 430, 'kayu', clamp((lt - .8) / .6), t);
  densityPanel(ctx, 540, 880, 300, 430, 'air', clamp((lt - 2.0) / .6), t);
  densityPanel(ctx, 865, 880, 300, 430, 'batu', clamp((lt - 3.2) / .6), t);
  if (lt > 4.6) {
    drawArrow(ctx, 330, 1150, 430, 1150, '#2a9d5c', 14);
    drawArrow(ctx, 760, 1150, 660, 1150, '#e0392f', 14);
    labelTag(ctx, 380, 1225, 'mengapung', clamp((lt - 4.6) / .4), '#7dd87d', 44);
    labelTag(ctx, 710, 1225, 'tenggelam', clamp((lt - 4.6) / .4), '#ffb03a', 44);
  }
  drawStick(ctx, C(TAO, {
    x: 240, y: 1840, s: 590, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.62, -.95], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.7, -.8], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[3] + 5.9]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 850, y: 1840, s: 590, flip: -1, lean: -.05,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.6, -.8], mouth: 'o', browUp: .9 },
  }));
} });
// 5 potongan kayu membesar: serat + rongga udara, teks "kebanyakan kayu ya"
SHOTS.push({ start: S[4], end: S[5], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016, 980);
  kampungBG(ctx, t, cam);
  const zoom = .85 + .3 * easeOut(clamp(lt / 3));
  ctx.save(); ctx.translate(540, 900); ctx.scale(zoom, zoom); ctx.translate(-540, -900);
  // potongan kayu raksasa
  rrect(ctx, 190, 560, 700, 620, 60); fillStroke(ctx, '#c98d4e', 10);
  ctx.save(); rrect(ctx, 190, 560, 700, 620, 60); ctx.clip();
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.moveTo(190, 600 + i * 68);
    ctx.quadraticCurveTo(540, 580 + i * 68 + Math.sin(i * 2.1) * 26, 890, 600 + i * 68);
    ctx.lineWidth = 13; ctx.strokeStyle = 'rgba(120,70,30,.65)'; ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,235,200,.28)'; ctx.fillRect(190, 560, 700, 150);
  ctx.restore();
  // rongga udara bermunculan
  const holes = [[360, 730, 62], [620, 680, 48], [760, 860, 70], [450, 960, 54], [660, 1040, 44]];
  holes.forEach(([hx, hy, hr], i) => {
    const pop = clamp((lt - .9 - i * .55) / .5);
    if (pop <= 0) return;
    circle(ctx, hx, hy, hr * backOut(pop)); fillStroke(ctx, 'rgba(255,252,240,.95)', 7);
    if (i < 3) text(ctx, 'udara', hx, hy + 2, 34, '#8a5a2e', INK, 0);
    sparkle(ctx, hx + hr, hy - hr, 20, pop * .8);
  });
  ctx.restore();
  labelTag(ctx, 540, 420, 'serat + rongga udara', clamp((lt - 1.6) / .4), '#ffd23a', 58);
  if (lt > 4.4) labelTag(ctx, 540, 1215, 'kebanyakan kayu ya', clamp((lt - 4.4) / .4), '#ffb03a', 56);
  drawStick(ctx, C(TAO, {
    x: 215, y: 1840, s: 560, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.6, -.9], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, -.7], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[4] + 6.1]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 875, y: 1840, s: 560, flip: -1, lean: -.05,
    arms: { L: { ik: [.52, -.82], bend: -1 }, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.7, -.7], mouth: 'o', browUp: .9 },
  }));
} });
// 6 potongan batu rapat membesar, lalu batu turun ke dasar ember
SHOTS.push({ start: S[5], end: S[6], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01, 990);
  kampungBG(ctx, t, cam);
  if (lt < 3.6) {
    const zoom = .85 + .3 * easeOut(clamp(lt / 2.6));
    ctx.save(); ctx.translate(540, 900); ctx.scale(zoom, zoom); ctx.translate(-540, -900);
    drawRock(ctx, 540, 900, 4.6, .06);
    // titik-titik sangat rapat di dalam batu
    ctx.save();
    path(ctx, [[540 - 70 * 4.6, 900 + 34 * 4.6], [540 - 84 * 4.6, 900 - 8 * 4.6], [540 - 46 * 4.6, 900 - 52 * 4.6],
      [540 + 8 * 4.6, 900 - 68 * 4.6], [540 + 62 * 4.6, 900 - 40 * 4.6], [540 + 82 * 4.6, 900 + 12 * 4.6],
      [540 + 52 * 4.6, 900 + 44 * 4.6], [540 - 24 * 4.6, 900 + 52 * 4.6]]);
    ctx.clip();
    const R = rng(29);
    for (let i = 0; i < 130; i++) {
      const px = 230 + R() * 620, py = 600 + R() * 600;
      circle(ctx, px, py, 15 + R() * 8); fillStroke(ctx, '#4a4f59', 4);
      circle(ctx, px - 5, py - 5, 4.5); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
    }
    ctx.restore();
    ctx.restore();
    labelTag(ctx, 540, 420, 'titiknya rapat banget', clamp((lt - 1.2) / .4), '#c9ccd4', 58);
  } else {
    const sink = easeIn(clamp((lt - 3.9) / 2.2));
    const rockY = lerp(1120, 1620, sink);
    drawBigBucket(ctx, BX, BY, BW, BH, t, { inside: (c, waterY) => {
      drawLog(c, BX - 180, waterY + 4 + Math.sin(t * 2) * 6, 270, 104, .04);
      drawRock(c, BX + 150, rockY, .95, sink * .6);
      // gelembung pelan mengikuti batu turun
      for (let i = 0; i < 6; i++) {
        const by = rockY - 60 - ((t * 90 + i * 55) % 260);
        if (by > waterY + 24) { circle(c, BX + 150 + Math.sin(i * 2.4 + t * 3) * 52, by, 7 + i % 3 * 3); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill(); }
      }
    } });
    splashDrops(ctx, BX + 150, 1215, clamp((lt - 3.9) / .85));
    if (lt > 5.6) labelTag(ctx, BX + 150, 980, 'turun ke dasar', clamp((lt - 5.6) / .4), '#ffb03a', 54);
  }
  drawStick(ctx, C(TAO, {
    x: 215, y: 1840, s: 560, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.6, -.9], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.8, -.6], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[5] + 5.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 875, y: 1840, s: 560, flip: -1, lean: -.05,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.7, -.6], mouth: 'o', browUp: .9 },
  }));
} });
// 7 kapal besi kartun mengapung, rongga udara lambung terlihat
SHOTS.push({ start: S[6], end: S[7], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .01, 1000);
  seaBG(ctx, t, cam);
  const sail = easeOut(clamp(lt / 2.2));
  drawShip(ctx, lerp(-260, 540, sail), 1170, .92, t);
  // garis permukaan air di lambung
  ctx.save(); ctx.setLineDash([30, 20]); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.9)';
  ctx.beginPath(); ctx.moveTo(60, 1245); ctx.lineTo(1020, 1245); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  if (lt > 2.4) labelTag(ctx, 540, 560, 'kapal besi ngapung!', clamp((lt - 2.4) / .4), '#ffd23a', 60);
  if (lt > 4.2) labelTag(ctx, 540, 700, 'lambungnya penuh udara', clamp((lt - 4.2) / .4), '#8fd8ff', 54);
  rrect(ctx, -40, 1842, 1160, 46, 10); fillStroke(ctx, '#8a5a2e', 6);
  for (let i = 0; i < 7; i++) line(ctx, 60 + i * 160, 1846, 60 + i * 160, 1884, 5, 'rgba(70,40,15,.5)');
  drawStick(ctx, C(TAO, {
    x: 220, y: 1850, s: 570, lean: .05,
    arms: { L: [.3, -.15], R: { ik: [.62, -.92], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin', browUp: .9, blink: blinkAt(t, [S[6] + 5.8]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 870, y: 1850, s: 570, flip: -1, lean: -.05,
    arms: { L: { ik: [.55, -.88], bend: -1 }, R: [.3, -.15] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.6, -.7], mouth: 'o', browUp: 1 },
  }));
} });
// 8 PUNCHLINE: cobek batu Darman langsung tenggelam, menatap Tao memelas
SHOTS.push({ start: S[7], end: S[8], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012);
  kampungBG(ctx, t, cam);
  const sink = easeIn(clamp((lt - 1.1) / 1.3));
  const cobY = lerp(1060, 1600, sink);
  drawBigBucket(ctx, BX, BY, BW, BH, t, { inside: (c, waterY) => {
    drawLog(c, BX - 185, waterY + 4 + Math.sin(t * 2) * 6, 260, 100, .04);
    drawRock(c, BX - 60, 1640, .8, .5);
    if (sink > 0) drawCobek(c, BX + 130, cobY, .92, sink * .35);
  } });
  if (sink === 0) drawCobek(ctx, BX + 130, cobY + Math.sin(t * 3) * 7, .92, -.06);
  splashDrops(ctx, BX + 130, 1215, clamp((lt - 1.1) / .9));
  if (lt > 2.6) labelTag(ctx, BX + 130, 960, 'cobeknya tenggelam!', clamp((lt - 2.6) / .4), '#ffb03a', 54);
  drawStick(ctx, C(DARMAN, {
    x: 875, y: 1830, s: 630, flip: -1, lean: -.1, headTilt: -.16,
    arms: lt < 1.1
      ? { L: { ik: [.62, -.8], bend: -1 }, R: { ik: [.5, -.62], bend: -1 } }
      : { L: { ik: [.58, -.66], bend: -1 }, R: { ik: [.58, -.66], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: lt < 2.4 ? 'wide' : 'normal', look: [-.75, lt < 2.4 ? .4 : -.1], mouth: lt < 2.4 ? 'o' : 'frown', browUp: .8, browAng: .35 },
  }));
  drawStick(ctx, C(TAO, {
    x: 205, y: 1830, s: 600, lean: .06,
    arms: POSE.hips.arms, legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.85, .2], mouth: 'grin', browUp: .7, blink: blinkAt(t, [S[7] + 4.1]) },
  }));
} });
// 9 CTA: Tao mengambil cobek sambil bertanya ke kamera, kayu masih mengapung
SHOTS.push({ start: S[8], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .014);
  kampungBG(ctx, t, cam);
  const lift = easeOut(clamp((lt - .8) / 1.6));
  const cobY = lerp(1600, 1030, lift);
  const cobX = lerp(BX + 130, 430, lift);
  drawBigBucket(ctx, BX, BY, BW, BH, t, { inside: (c, waterY) => {
    drawLog(c, BX - 150, waterY + 4 + Math.sin(t * 2.1) * 7, 290, 112, Math.sin(t * 1.7) * .04);
    drawRock(c, BX + 185, 1640, .8, .5);
    if (lift < .25) drawCobek(c, cobX, cobY, .92, .35 * (1 - lift));
  } });
  if (lift >= .25) {
    drawCobek(ctx, cobX, cobY, .92, -.08);
    for (let i = 0; i < 5; i++) {
      const dy = cobY + 60 + ((t * 160 + i * 47) % 150);
      ellipse(ctx, cobX - 70 + i * 36, dy, 7, 12); ctx.fillStyle = 'rgba(140,210,250,.9)'; ctx.fill();
    }
  }
  drawStick(ctx, C(TAO, {
    x: 255, y: 1830, s: 650, lean: .08, bob: Math.abs(Math.sin(t * 3)) * .006,
    arms: { L: POSE.hips.arms.L, R: { ik: [.58, -.92], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.35, -.35], mouth: 'grin', browUp: 1, blink: blinkAt(t, [S[8] + 2.6]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 870, y: 1830, s: 620, flip: -1, lean: -.05,
    arms: { L: [2.35 + Math.sin(t * 6) * .2, .3], R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.7, -.4], mouth: 'grin', browUp: .8 },
  }));
  drawCat(ctx, 720, 1860, 95, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [-.5, -.6] });
  if (lt > 1.3) labelTag(ctx, 560, 720, 'apa lagi yang bisa ngapung?', clamp((lt - 1.3) / .4), '#ffd23a', 54);
} });
