// ---------- Taotaoo: Kenapa Kembang Api Berwarna-warni? (KONTROL ±58 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 58 dtk, 60fps (lib.js)
const S = [0.15, 5.0, 12.0, 20.0, 32.0, 42.0, 49.0, 53.8];
const TOTAL = 58.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const FLOOR = 1745;
const SALTS = [
  { name: 'stronsium', col: '#ff4040', warna: 'MERAH' },
  { name: 'barium', col: '#3fe06a', warna: 'HIJAU' },
  { name: 'natrium', col: '#ffd23a', warna: 'KUNING' },
  { name: 'tembaga', col: '#3fa9ff', warna: 'BIRU' },
];
function skyShow(ctx, t, scale = 1) {
  // ledakan merah-hijau-biru bergantian memenuhi langit
  const bursts = [
    [300, 430, 320, '#ff4040', 0], [760, 350, 350, '#3fe06a', .55],
    [540, 660, 380, '#3fa9ff', 1.1], [190, 760, 240, '#ffd23a', 3.4],
    [900, 700, 260, '#ff7ad9', 4.5], [480, 300, 250, '#ff8c3a', 5.6],
  ];
  for (const [x, y, r, col, off] of bursts) {
    const k = ((t + off) % 6.8) / 2.6;
    if (k < 1) drawFirework(ctx, x, y, r * scale, col, k, Math.floor(x));
    // roket naik sebelum meledak
    const rk = ((t + off) % 6.8);
    if (rk > 6.15) {
      const p = (rk - 6.15) / .65;
      const ry = lerp(1230, y, easeOut(p));
      line(ctx, x + Math.sin(t * 30) * 4, ry + 55, x, ry, 6, '#ffe9a8');
      circle(ctx, x, ry, 8); ctx.fillStyle = '#fff'; ctx.fill();
    }
  }
}

const SHOTS = [];
// 1 — HOOK tes mute: langit meledak merah-hijau-biru, Pak Darman tutup telinga
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .018);
  nightSkyBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  skyShow(ctx, t + .95, 1.22);
  const sh = shake(t, 3.4, 1.7, 3);
  drawStick(ctx, C(DARMAN, {
    x: 620 + sh[0], y: FLOOR, s: 700, lean: -.04, headTilt: .08,
    arms: { L: { ik: [-.2, -.78], bend: 1 }, R: { ik: [.2, -.78], bend: -1 } },
    legs: { L: [.22, -.1], R: [.22, -.1] },
    face: { eyes: 'wide', look: [0, -.85], mouth: 'o', browUp: 1.2 },
  }));
  drawStick(ctx, C(TAO, {
    x: 245, y: FLOOR, s: 630, lean: .05, headTilt: -.14,
    arms: { L: [.35, -.2], R: { ik: [.32, -.68], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.6, -.85], mouth: 'grin', browUp: 1 },
  }));
  const k = clamp((lt - .5) / .45) * clamp((4.6 - lt) / .4);
  fitText(ctx, 'LANGIT DICAT?!', 540, 1015, 100, '#ffd23a', 900, k);
} });
// 2 — Pak Darman menunjuk langit: pasti ditembak cat warna-warni (kaleng cat dicoret)
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  nightSkyBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  skyShow(ctx, t, .8);
  drawStick(ctx, C(DARMAN, {
    x: 700, y: FLOOR, s: 690, lean: -.05, headTilt: .1,
    arms: { L: { ik: [-.34, -.8], bend: 1 }, R: [.4, -.25] },
    legs: { L: [.2, -.08], R: [.2, -.08] },
    face: { eyes: 'wide', look: [-.7, -.8], mouth: 'o', browUp: 1.1 },
  }));
  drawStick(ctx, C(TAO, {
    x: 255, y: FLOOR, s: 640, lean: .03, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.75, -.55], mouth: 'smirk', browUp: .6, blink: blinkAt(t, [S[1] + 3.8]) },
  }));
  // gelembung pikiran kaleng cat, lalu dicoret merah
  const bk = clamp((lt - 1.1) / .5);
  if (bk > 0) {
    ctx.save(); ctx.globalAlpha = bk;
    for (const [bx, by, br] of [[468, 1035, 26], [420, 965, 40], [372, 878, 58]]) {
      circle(ctx, bx, by, br); fillStroke(ctx, 'rgba(255,255,255,.94)', 6);
    }
    circle(ctx, 330, 700, 168); fillStroke(ctx, 'rgba(255,255,255,.96)', 8);
    drawPaintCan(ctx, 285, 700, 150, '#e0392f', clamp((lt - 4.3) / .5));
    drawPaintCan(ctx, 415, 730, 108, '#3fa9ff', clamp((lt - 4.55) / .5));
    ctx.restore();
  }
  if (lt > 4.9) labelTag(ctx, 540, 1065, 'bukan cat!', clamp((lt - 4.9) / .45), '#ffd23a', 56);
} });
// 3 — papan demo aman: empat wadah garam logam berlabel
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01);
  nightSkyBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  // papan demo
  rrect(ctx, 70, 300, 940, 700, 30); fillStroke(ctx, '#5a4632', 9);
  rrect(ctx, 94, 324, 892, 652, 22); fillStroke(ctx, '#2c3550', 5);
  text(ctx, 'PAPAN DEMO', 540, 398, 58, '#ffe9b0', INK, 0);
  text(ctx, 'garam logam + panas', 540, 466, 44, '#bfe3ff', INK, 0);
  SALTS.forEach((slt, i) => {
    const jx = 222 + i * 212;
    const pop = backOut(clamp((lt - .5 - i * .45) / .5));
    ctx.save(); ctx.translate(jx, 790); ctx.scale(pop, pop); ctx.translate(-jx, -790);
    drawFlameJar(ctx, jx, 790, 118, slt.name, slt.col, .34 + Math.sin(t * 6 + i * 2) * .08, t);
    ctx.restore();
  });
  drawStick(ctx, C(TAO, {
    x: 250, y: FLOOR, s: 650, lean: .06, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.36, -.68], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'smile', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 830, y: FLOOR, s: 670, lean: -.04, headTilt: .1,
    arms: { L: { ik: [-.3, -.62], bend: 1 }, R: [.38, -.2] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'wide', look: [-.8, -.6], mouth: 'o', browUp: 1, blink: blinkAt(t, [S[2] + 5.2]) },
  }));
  if (lt > 4.6) labelTag(ctx, 540, 1095, 'bukan dibuat sendiri ya', clamp((lt - 4.6) / .5), '#fff3cf', 46);
} });
// 4 — empat nyala warna bergantian, beat per warna
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .006);
  nightSkyBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  rrect(ctx, 70, 280, 940, 730, 30); fillStroke(ctx, '#5a4632', 9);
  rrect(ctx, 94, 304, 892, 682, 22); fillStroke(ctx, '#232c46', 5);
  const active = Math.min(3, Math.floor(lt / 3));
  const local = lt - active * 3;
  SALTS.forEach((slt, i) => {
    const jx = 222 + i * 212;
    const on = i === active;
    const sc = on ? 1.28 + Math.sin(local * 5) * .03 : .88;
    ctx.save();
    if (!on) ctx.globalAlpha = .55;
    ctx.translate(jx, 800); ctx.scale(sc, sc); ctx.translate(-jx, -800);
    drawFlameJar(ctx, jx, 800, 118, slt.name, slt.col, on ? clamp(local / .55) * 1.15 : .22, t);
    ctx.restore();
    if (on) {
      // ledakan mini warna yang sama di atas nyala
      const k = (local % 1.5) / 1.5;
      drawFirework(ctx, jx, 430, 165, slt.col, k, 40 + i);
    }
  });
  const slt = SALTS[active];
  const lk = clamp(local / .4) * clamp((3 - local) / .35);
  fitText(ctx, `${slt.name.toUpperCase()} = ${slt.warna}`, 540, 1085, 76, slt.col, 920, lk);
  drawStick(ctx, C(TAO, {
    x: 205, y: FLOOR, s: 600, lean: .05, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.36, -.66], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'smile', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 880, y: FLOOR, s: 620, lean: -.04, headTilt: .1,
    arms: { L: [.4, -.3], R: [.4, -.3] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'wide', look: [-.7, -.65], mouth: 'o', browUp: 1 },
  }));
} });
// 5 — atom bersemangat kena panas, lalu melepas cahaya khasnya
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01);
  spaceBG(ctx, t, cam);
  const excite = clamp(lt / 3.6) * clamp((8.6 - lt) / 1.2);
  const release = Math.max(
    clamp((lt - 4.2) / .7) * clamp((6.4 - lt) / .8),
    clamp((lt - 7.0) / .7) * clamp((9.4 - lt) / .8));
  // gelombang panas dari bawah
  for (let i = 0; i < 5; i++) {
    const hx = 330 + i * 105;
    ctx.save(); ctx.globalAlpha = .5 * clamp(lt / 2) * clamp((8.8 - lt) / 1.4);
    ctx.strokeStyle = '#ff8c3a'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath();
    for (let p = 0; p <= 10; p++) {
      const py = 1180 - p * 34, px = hx + Math.sin(t * 7 + p * 1.1 + i) * 22;
      p ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke(); ctx.restore();
  }
  drawAtom(ctx, 540, 620, 245, t, excite, release, '#ffd23a');
  if (lt < 4.4) labelTag(ctx, 540, 1045, 'kena panas: bersemangat!', clamp((lt - .8) / .5), '#ffd23a', 52);
  else labelTag(ctx, 540, 1045, 'tenang lagi: melepas cahaya', clamp((lt - 4.4) / .5), '#bfe3ff', 52);
  drawStick(ctx, C(TAO, {
    x: 220, y: FLOOR, s: 620, lean: .05, headTilt: -.14,
    arms: { L: POSE.hips.arms.L, R: { ik: [.36, -.7], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.75, -.8], mouth: 'smile', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 862, y: FLOOR, s: 640, lean: -.04, headTilt: .12,
    arms: { L: { ik: [-.3, -.66], bend: 1 }, R: [.4, -.25] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'wide', look: [-.75, -.8], mouth: 'o', browUp: 1 },
  }));
} });
// 6 — nonton dari jauh di teras, garis aman
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  nightSkyBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  skyShow(ctx, t + 2.6, .62);
  // garis aman putus-putus + label jarak
  ctx.save(); ctx.setLineDash([26, 18]); ctx.lineWidth = 9; ctx.strokeStyle = '#3fe06a';
  ctx.beginPath(); ctx.moveTo(40, 1092); ctx.lineTo(1040, 1092); ctx.stroke(); ctx.restore();
  labelTag(ctx, 540, 1008, 'nonton dari jauh saja', clamp((lt - .7) / .5), '#bfe8b0', 52);
  // pagar teras
  rrect(ctx, -60, 1565, 1200, 34, 12); fillStroke(ctx, '#7c4a24', 7);
  for (let i = 0; i < 9; i++) rrect(ctx, 30 + i * 128, 1565, 30, 240, 10), fillStroke(ctx, '#8a5428', 5);
  drawStick(ctx, C(TAO, {
    x: 345, y: FLOOR, s: 660, lean: .04, headTilt: -.16,
    arms: { L: [.42, -.45], R: { ik: [.34, -.72], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.55, -.85], mouth: 'grin', browUp: 1 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 745, y: FLOOR, s: 680, lean: -.03, headTilt: .12,
    arms: { L: { ik: [-.32, -.7], bend: 1 }, R: [.4, -.3] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'happy', look: [-.4, -.85], mouth: 'grin', browUp: 1, blink: blinkAt(t, [S[5] + 4.2]) },
  }));
} });
// 7 — PUNCHLINE: tembakkan warna sarungku; biru paling susah menyala
SHOTS.push({ start: S[6], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .01);
  nightSkyBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  skyShow(ctx, t, .5);
  // kembang api biru kecil yang susah menyala: letup-letup pendek
  const sput = (lt % 1.4);
  if (lt > 1.2) {
    const k = sput / 1.18;
    if (k < 1) drawFirework(ctx, 540, 520, 150 + Math.sin(lt * 9) * 22, '#3fa9ff', k, 99);
    if (sput > 1.2 && sput < 1.38) {
      ctx.save(); ctx.globalAlpha = .85;
      puff(ctx, 540, 520, 52, t, 'rgba(200,210,225,.9)', 6, .8);
      ctx.restore();
    }
  }
  const showSarung = lt > .6;
  drawStick(ctx, C(DARMAN, {
    x: 720, y: FLOOR, s: 710, lean: showSarung ? -.1 : -.03, headTilt: .08,
    bob: showSarung ? Math.abs(Math.sin(t * 5)) * .008 : 0,
    arms: showSarung
      ? { L: { ik: [-.24, -.3], bend: 1 }, R: { ik: [.24, -.3], bend: -1 } }
      : { L: { ik: [-.34, -.72], bend: 1 }, R: [.4, -.3] },
    legs: showSarung ? { L: [.34, -.28], R: [.14, -.04] } : { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'happy', look: [-.6, -.4], mouth: 'grin', browUp: 1.1 },
  }));
  if (showSarung) {
    drawArrow(ctx, 545, 1268, 640, 1395, '#3fa9ff', 15);
    labelTag(ctx, 352, 1228, 'warna sarungku!', clamp((lt - .9) / .45), '#bfe3ff', 48);
  }
  drawStick(ctx, C(TAO, {
    x: 255, y: FLOOR, s: 650, lean: .04, bob: lt > 5.4 ? Math.abs(Math.sin(t * 8)) * .012 : Math.sin(t * 2.6) * .004,
    arms: lt > 4.8
      ? { L: [.95, -.5], R: [.95, -.5] }
      : { L: POSE.hips.arms.L, R: [.42, -.3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 5.4
      ? { eyes: 'happy', look: [.8, -.4], mouth: 'grin', browUp: 1 }
      : { eyes: 'normal', look: [.8, -.5], mouth: 'smile', browUp: .8 },
  }));
  const k = clamp((lt - 5.5) / .45);
  if (k > 0) fitText(ctx, 'BIRU PALING SUSAH!', 540, 985, 88, '#7ac2ff', 920, k);
  if (lt > 7.4) labelTag(ctx, 540, 1090, 'warna favoritmu apa?', clamp((lt - 7.4) / .45), '#fff3cf', 46);
} });
