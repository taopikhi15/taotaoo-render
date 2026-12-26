// ---------- Taotaoo: Tas Sekolah yang Penuh Cerita (KONTROL ±58 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 58.0, 60fps (lib.js)
// Kemasan: Darman remehkan tas -> Tao buktikan tiap benda bercerita -> daftar utang.
const S = [0.15, 6.0, 12.0, 20.0, 27.0, 34.0, 42.0, 48.0, 54.2];
const TOTAL = 58.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const TEMAN = { cols: ['#3fa35b', '#3fa35b'], hat: 'hair', skin: '#e8b07d', belt: false, shorts: '#2a3f8f' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const SHOTS = [];
// 1 HOOK tas terbuka sendiri, benda-benda melompat keluar, Darman melongo
SHOTS.push({ start: 0, end: 6.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03);
  terasBG(ctx, t, cam);
  drawTable(ctx, 540, 1245, 880);
  const open = clamp(lt / .55);
  drawSchoolBag(ctx, 540, 1085, 1.18, open, t);
  const items = [
    (x, y, k) => drawPencil(ctx, x, y, .92 * k, -.7 + Math.sin(t * 5) * .16),
    (x, y, k) => drawMarble(ctx, x, y, 1.05 * k, t),
    (x, y, k) => drawDryLeaf(ctx, x, y, .95 * k, .5 + Math.sin(t * 4) * .2),
    (x, y, k) => drawLetter(ctx, x, y, .52 * k, -.14 + Math.sin(t * 3.4) * .07),
  ];
  const targets = [[300, 760], [470, 620], [650, 640], [800, 790]];
  items.forEach((draw, i) => {
    const k = clamp((lt - .12 - i * .3) / .8);
    if (k <= 0) return;
    const e = backOut(k);
    const x = lerp(540, targets[i][0], easeOut(k));
    const y = lerp(960, targets[i][1], easeOut(k)) - Math.sin(k * Math.PI) * 130 + Math.sin(t * 3 + i * 1.6) * 11;
    draw(x, y, Math.max(e, .01));
  });
  drawStick(ctx, C(DARMAN, {
    x: 900, y: 1805, s: 615, flip: -1, bob: Math.sin(t * 2.6) * .006, lean: -.06, headTilt: .06,
    arms: { L: [1.75, .3], R: [1.75, .3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.75, -.6], mouth: 'o', browUp: 1.2 },
  }));
  drawStick(ctx, C(TAO, {
    x: 205, y: 1805, s: 610, bob: Math.sin(t * 2.8) * .006, lean: .06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.6, -.6], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.55], mouth: 'grin', browUp: 1 },
  }));
  fitText(ctx, 'CUMA BUKU?!', 540, 320, 96, '#ffd23a', 800, clamp((lt - .8) / .45) * clamp((5.6 - lt) / .4));
} });
// 2 Tao menyusun benda-benda rapi di meja warung
SHOTS.push({ start: 6.0, end: 12.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01);
  terasBG(ctx, t, cam);
  drawTable(ctx, 560, 1265, 900);
  drawSchoolBag(ctx, 235, 1120, .92, 1, t);
  const settle = clamp(lt / 2.6);
  const spots = [[470, 1145], [620, 1160], [760, 1145], [905, 1095]];
  const starts = [[300, 760], [470, 620], [650, 640], [800, 790]];
  const draws = [
    (x, y) => drawPencil(ctx, x, y, .78, -.18),
    (x, y) => drawMarble(ctx, x, y, .92, t),
    (x, y) => drawDryLeaf(ctx, x, y, .8, .35),
    (x, y) => drawLetter(ctx, x, y, .44, -.05),
  ];
  draws.forEach((draw, i) => {
    const k = clamp(settle * 1.5 - i * .16), e = easeOut(k);
    draw(lerp(starts[i][0], spots[i][0], e), lerp(starts[i][1], spots[i][1], e) - Math.sin(k * Math.PI) * 60);
  });
  drawStick(ctx, C(TAO, {
    x: 300, y: 1805, s: 625, bob: Math.sin(t * 2.8) * .007, lean: .09,
    arms: { L: { ik: [.5, -.45], bend: -1 }, R: { ik: [.66, -.55 + Math.sin(t * 3.4) * .07], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.3], mouth: 'grin', browUp: .95, blink: blinkAt(t, [9.4]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 925, y: 1805, s: 595, flip: -1, bob: Math.sin(t * 2.3) * .005, lean: -.05,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, -.35], mouth: 'flat', browUp: .5 },
  }));
  if (lt > 2.4) labelTag(ctx, 660, 700, 'tiap benda ada ceritanya', clamp((lt - 2.4) / .5) * clamp((5.6 - lt) / .4), '#ffd23a', 54);
} });
// 3 pensil pendek membesar, bayangan Tao ujian deg-degan
SHOTS.push({ start: 12.0, end: 20.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .008, 990);
  terasBG(ctx, t, cam);
  // gelembung kenangan ujian
  ctx.save(); ctx.globalAlpha = .92;
  ellipse(ctx, 540, 760, 430, 360); fillStroke(ctx, 'rgba(255,246,220,.94)', 8, 'rgba(200,160,90,.8)');
  ctx.restore();
  drawTable(ctx, 540, 1010, 620);
  // kertas ujian + Tao kecil menulis gemetar
  rrect(ctx, 560, 905, 250, 105, 8); fillStroke(ctx, '#fffaf0', 6);
  ctx.strokeStyle = 'rgba(90,80,70,.65)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(588, 932 + i * 27); ctx.lineTo(588 + 165 - i * 34, 932 + i * 27); ctx.stroke(); }
  drawStick(ctx, C(TAO, {
    x: 420, y: 1090, s: 520, shadow: false, bob: Math.sin(t * 13) * .008, lean: .14, headTilt: -.1,
    arms: { L: { ik: [.42, -.4], bend: -1 }, R: { ik: [.62, -.34 + Math.sin(t * 13) * .03], bend: -1 } },
    legs: { L: [.3, -.5], R: [.3, -.5] },
    face: { eyes: 'wide', look: [.7, .55], mouth: 'o', browUp: 1.15, browAng: .3 },
  }));
  sweat(ctx, 560, 620, 34, .95); sweat(ctx, 315, 650, 29, .85);
  // pensil pendek besar di depan
  drawPencil(ctx, 540, 1505, 1.55, -.16 + Math.sin(t * 2.6) * .03);
  labelTag(ctx, 540, 1170, 'pensil pendek ujian', clamp(lt / .5), '#ffd23a', 56);
  if (lt > 3.6) labelTag(ctx, 770, 560, 'deg-degan!', clamp((lt - 3.6) / .45) * clamp((7.5 - lt) / .4), '#ffb03a', 58);
} });
// 4 kelereng berkilau, bayangan teman memberi hadiah
SHOTS.push({ start: 20.0, end: 27.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04, 990);
  terasBG(ctx, t, cam);
  ctx.save(); ctx.globalAlpha = .92;
  ellipse(ctx, 540, 730, 445, 365); fillStroke(ctx, 'rgba(230,248,255,.94)', 8, 'rgba(110,180,220,.8)');
  ctx.restore();
  const give = clamp((lt - 1.2) / 2.2);
  drawStick(ctx, C(TEMAN, {
    x: 330, y: 1085, s: 545, shadow: false, bob: Math.sin(t * 3) * .007, lean: .09,
    arms: { L: [.42, -.25], R: { ik: [.68, -.55], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.25], mouth: 'grin', browUp: .95 },
    blush: true,
  }));
  drawStick(ctx, C(TAO, {
    x: 760, y: 1085, s: 545, flip: -1, shadow: false, bob: Math.abs(Math.sin(t * 4.4)) * .01, lean: -.07,
    arms: { L: { ik: [-.6, -.52], bend: 1 }, R: { ik: [-.5, -.68], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.8, -.3], mouth: 'grin', browUp: 1 },
  }));
  drawMarble(ctx, lerp(505, 625, easeOut(give)), 790 - Math.sin(give * Math.PI) * 55, .95, t);
  // kelereng besar di depan
  drawMarble(ctx, 540, 1535, 1.55, t);
  labelTag(ctx, 540, 1165, 'hadiah dari teman', clamp(lt / .5), '#ffd23a', 56);
} });
// 5 daun kering penanda halaman buku cerita favorit
SHOTS.push({ start: 27.0, end: 34.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04, 990);
  terasBG(ctx, t, cam);
  drawOpenBook(ctx, 540, 1030, 1.55);
  const sway = Math.sin(t * 1.9) * .06;
  drawDryLeaf(ctx, 700, 965 + Math.sin(t * 1.9) * 9, 1.25, .42 + sway);
  // halaman bergambar berkilau
  for (let i = 0; i < 5; i++) sparkle(ctx, 300 + i * 58, 880 + (i % 2) * 70, 16, .8);
  drawStick(ctx, C(TAO, {
    x: 215, y: 1805, s: 600, bob: Math.sin(t * 2.6) * .006, lean: .07,
    arms: { L: POSE.hips.arms.L, R: { ik: [.62, -.58], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.45], mouth: 'smile', browUp: .9, blink: blinkAt(t, [30.6]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1805, s: 590, flip: -1, bob: Math.sin(t * 2.2) * .005, lean: -.05,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, -.45], mouth: 'smile', browUp: .6 },
  }));
  labelTag(ctx, 540, 590, 'penanda cerita favorit', clamp(lt / .5), '#ffd23a', 56);
} });
// 6 surat guru dibuka besar, Tao memeluk suratnya
SHOTS.push({ start: 34.0, end: 42.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04, 990);
  terasBG(ctx, t, cam);
  const hug = clamp((lt - 4.4) / 1.4);
  if (hug < 1) {
    ctx.save(); ctx.globalAlpha = 1 - hug * .85;
    drawLetter(ctx, 560, 850, 1.28, -.05 + Math.sin(t * 2.2) * .02);
    ctx.restore();
  }
  drawStick(ctx, C(TAO, {
    x: lerp(230, 430, easeOut(hug)), y: 1805, s: 625, bob: Math.sin(t * 2.7) * .007, lean: .06,
    arms: hug > .3
      ? { L: { ik: [.4, -.42], bend: -1 }, R: { ik: [.52, -.6], bend: -1 } }
      : { L: POSE.hips.arms.L, R: { ik: [.6, -.62], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.65, -.4], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  if (hug > .25) drawLetter(ctx, 640, 1330, .62, -.1);
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1805, s: 595, flip: -1, bob: Math.sin(t * 2.2) * .005, lean: -.05, headTilt: .05,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.75, -.4], mouth: 'smile', browUp: .8 },
  }));
  for (let i = 0; i < 4; i++) sparkle(ctx, 330 + i * 150, 480 + (i % 2) * 60, 17, .85);
  if (lt > 5) labelTag(ctx, 620, 1010, 'disimpan terus', clamp((lt - 5) / .5), '#ffd23a', 54);
} });
// 7 Darman terharu mengusap mata
SHOTS.push({ start: 42.0, end: 48.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06, 1000);
  terasBG(ctx, t, cam);
  drawTable(ctx, 420, 1285, 700);
  drawSchoolBag(ctx, 300, 1145, .9, 1, t);
  drawPencil(ctx, 520, 1195, .7, -.15);
  drawMarble(ctx, 655, 1205, .85, t);
  drawDryLeaf(ctx, 770, 1185, .72, .35);
  drawStick(ctx, C(DARMAN, {
    x: 800, y: 1805, s: 645, flip: -1, bob: Math.sin(t * 2.1) * .006, lean: -.06, headTilt: .07,
    arms: { L: { ik: [-.34, -.94 + Math.sin(t * 3.4) * .04], bend: 1 }, R: { ik: [-.45, -.45], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.6, -.2], mouth: 'smile', browUp: .9 },
    blush: true,
  }));
  // air mata haru kecil
  for (let i = 0; i < 2; i++) {
    const ph = (t * .8 + i * .5) % 1;
    ellipse(ctx, 742 + i * 62, 1245 + ph * 90, 10, 15);
    ctx.save(); ctx.globalAlpha = .85 * (1 - ph); ctx.fillStyle = '#9fd8f2'; ctx.fill(); ctx.restore();
  }
  drawStick(ctx, C(TAO, {
    x: 250, y: 1805, s: 615, bob: Math.sin(t * 2.7) * .006, lean: .05,
    arms: { L: POSE.hips.arms.L, R: [.48, -.32] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.25], mouth: 'smile', browUp: .9 },
  }));
  labelTag(ctx, 620, 560, 'kenangannya gede ya', clamp((lt - .8) / .5), '#ffd23a', 56);
} });
// 8 PUNCHLINE tas belanja warung: daftar utang sekilas, langsung ditutup malu
SHOTS.push({ start: 48.0, end: 54.2, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  terasBG(ctx, t, cam);
  drawTable(ctx, 480, 1290, 760);
  const peek = kf(lt, [[0, 0], [1.5, 0], [2.3, 1], [3.9, 1], [4.5, 0], [6.2, 0]]);
  drawShoppingBag(ctx, 640, 1120, 1.15, peek);
  if (peek > .05) {
    ctx.save(); ctx.globalAlpha = clamp(peek * 1.6);
    drawDebtList(ctx, 640, lerp(1080, 800, easeOut(peek)), .95, .12);
    ctx.restore();
  }
  drawStick(ctx, C(DARMAN, {
    x: 895, y: 1805, s: 625, flip: -1,
    bob: peek > .5 && peek < 1 ? Math.abs(Math.sin(t * 10)) * .014 : Math.sin(t * 2.5) * .006,
    lean: -.1, headTilt: .08,
    arms: peek > .05
      ? { L: { ik: [-.62, -.6], bend: 1 }, R: { ik: [-.55, -.42], bend: 1 } }
      : { L: { ik: [-.58, -.45], bend: 1 }, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: peek > .05 ? 'wide' : 'happy', look: [-.65, -.35], mouth: peek > .05 ? 'o' : 'smile', browUp: 1.1 },
    blush: true,
  }));
  if (peek > .6) sweat(ctx, 1010, 1280, 34, .95);
  drawStick(ctx, C(TAO, {
    x: 235, y: 1805, s: 610, bob: Math.abs(Math.sin(t * 4.2)) * .009, lean: .05,
    arms: { L: POSE.hips.arms.L, R: [.5, -.35] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.4], mouth: 'grin', browUp: 1 },
  }));
  drawSchoolBag(ctx, 300, 1155, .88, .6, t);
  if (lt > 4.7) labelTag(ctx, 640, 620, 'rahasia warung!', clamp((lt - 4.7) / .45), '#ffb03a', 58);
} });
// 9 CTA Tao merapikan tas ke kamera, Darman memeluk tas belanja
SHOTS.push({ start: 54.2, end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  terasBG(ctx, t, cam);
  drawTable(ctx, 540, 1295, 860);
  drawSchoolBag(ctx, 430, 1135, 1.02, clamp(1 - lt / 1.8), t);
  const put = clamp(lt / 1.8);
  if (put < 1) {
    drawPencil(ctx, lerp(640, 430, easeOut(put)), lerp(1050, 960, easeOut(put)) - Math.sin(put * Math.PI) * 70, .72, -.4);
    drawMarble(ctx, lerp(760, 470, easeOut(clamp(put * 1.2 - .2))), lerp(1120, 970, easeOut(clamp(put * 1.2 - .2))), .8, t);
  }
  drawShoppingBag(ctx, 790, 1145, 1.0, 0);
  drawStick(ctx, C(TAO, {
    x: 275, y: 1805, s: 640, bob: Math.abs(Math.sin(t * 3.4)) * .009, lean: .04,
    arms: { L: [.4, -.2], R: [2.5 + Math.sin(t * 9) * .38, .28] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [0, -.1], mouth: 'grin', browUp: 1 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1805, s: 620, flip: -1, bob: Math.sin(t * 2.4) * .006, lean: -.08,
    arms: { L: { ik: [-.6, -.42], bend: 1 }, R: { ik: [-.48, -.62], bend: 1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.5, -.25], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  fitText(ctx, 'BENDA PALING BERKESAN?', 540, 320, 80, '#ffd23a', 920, clamp(lt / .45));
} });
