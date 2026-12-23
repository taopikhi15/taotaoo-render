// ---------- Taotaoo: Kancil dan Jembatan Bambu (dongeng mini) ----------
// Adaptasi bebas dongeng rakyat, bukan klaim versi akurat.
// S = start tiap line VO (audio/timing.json), TOTAL 56 dtk, 60fps (lib.js)
const S = [0.15, 3.4, 8.8, 13.2, 17.8, 22.2, 26.6, 31.8, 37.2, 40.6, 45.4, 52.2];
const TOTAL = 56.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const seatedLegs = { L: [.95, -1.75], R: [.95, -1.75] };
// barisan buaya tetap: [x, y garis air], skala sama biar desain konsisten
const ROW = [[285, 1270], [425, 1244], [565, 1218], [705, 1192], [838, 1166]];
const BUAYA_S = 152, KANCIL_S = 235;
function scene(ctx, t, cam, bridge = {}) {
  sungaiBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawJembatanBambu(ctx, t, bridge);
}
function rowBuaya(ctx, t, o = {}) {
  ROW.forEach(([x, y], i) => {
    drawBuaya(ctx, x, y, BUAYA_S, {
      t: t + i * 1.3, open: o.open || 0, eyes: o.eyes || 'normal',
      look: o.look || [.4, -.4], sink: o.sinkIdx === i ? .09 : 0,
      blush: o.blushIdx === i,
    });
  });
}
// bingkai pendengar: Tao + Pak Darman + Miko duduk di tepi sungai foreground,
// dongeng (jembatan/buaya/Kancil) tetap terlihat di belakang mereka.
function frameBank(ctx) {
  ctx.beginPath(); ctx.ellipse(540, 1925, 760, 290, 0, Math.PI, TAU); ctx.closePath();
  const g = ctx.createLinearGradient(0, 1635, 0, 1925);
  g.addColorStop(0, '#69b854'); g.addColorStop(1, '#3f7d36');
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = 'rgba(30,90,35,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  const R = rng(87);
  for (let i = 0; i < 36; i++) {
    const x = 40 + R() * 1000, y = 1740 + R() * 150, s = .7 + R() * .7;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 20 * s, x + 12 * s, y - 28 * s); ctx.stroke();
  }
  // tikar duduk
  ctx.save(); ctx.translate(540, 1752);
  path(ctx, [[-430, 26], [-360, -34], [360, -34], [430, 26]]); fillStroke(ctx, '#d9b96e', 6);
  ctx.save(); path(ctx, [[-430, 26], [-360, -34], [360, -34], [430, 26]]); ctx.clip();
  for (let i = -5; i <= 5; i++) { ctx.fillStyle = i % 2 ? 'rgba(160,60,40,.35)' : 'rgba(60,120,70,.3)'; ctx.fillRect(i * 78 - 20, -40, 40, 74); }
  ctx.restore(); ctx.restore();
}
function listeners(ctx, t, o = {}) {
  frameBank(ctx);
  drawStick(ctx, C(TAO, {
    x: 285, y: 1736, s: 575, bob: o.taoBob != null ? o.taoBob : Math.sin(t * 2.6) * .004,
    lean: o.taoLean != null ? o.taoLean : .05, headTilt: o.taoTilt || 0,
    arms: o.taoArms || { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.3, -.3], bend: -1 } },
    legs: seatedLegs,
    face: o.taoFace || { eyes: 'happy', look: [.7, -.3], mouth: 'smile', browUp: .8 },
    blush: true,
  }));
  drawStick(ctx, C(DARMAN, {
    x: 772, y: 1736, s: 575, bob: o.darBob != null ? o.darBob : Math.sin(t * 2.2 + 1) * .004,
    lean: o.darLean != null ? o.darLean : -.05, headTilt: o.darTilt || 0,
    arms: o.darArms || { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.3, -.3], bend: -1 } },
    legs: seatedLegs,
    face: o.darFace || { eyes: 'happy', look: [-.6, -.2], mouth: 'smile', browUp: .7 },
  }));
  drawCat(ctx, 532, 1748, 148, {
    pose: 'sit', t, eyes: o.mikoEyes || 'open', mouth: 'smile',
    look: o.mikoLook || [.4, -.5], earPerk: o.mikoPerk,
  });
}

const SHOTS = [];
// 1 — HOOK bingkai: Tao minta dongeng, judul besar, sungai + jembatan di belakang
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .02);
  scene(ctx, t, cam, { sag: 78 });
  drawBuaya(ctx, 610, 1185, 140, { t, sink: .34, eyes: 'normal', look: [-.7, -.5] });
  drawKancil(ctx, 218, 1002, 205, { t, eyes: 'wide', look: [.8, .2], mouth: 'o', earDroop: .35 });
  listeners(ctx, t, {
    taoBob: Math.abs(Math.sin(t * 6)) * .012, taoLean: .1, taoTilt: -.12,
    taoArms: { L: [2.5 + Math.sin(t * 7) * .22, .3], R: [2.5 - Math.sin(t * 7) * .22, .3] },
    taoFace: { eyes: 'wide', look: [.85, -.45], mouth: 'grin', browUp: 1 },
    darFace: { eyes: 'happy', look: [-.75, -.3], mouth: 'grin', browUp: .9 },
    mikoLook: [-.5, -.8], mikoPerk: true,
  });
  const k = clamp((lt - .35) / .5) * clamp((3.15 - lt) / .4);
  fitText(ctx, 'KANCIL DAN', 500, 292, 102, '#ffd23a', 780, k);
  fitText(ctx, 'JEMBATAN BAMBU', 500, 414, 102, '#fff', 860, k);
} });
// 2 — narasi Darman: Kancil masuk tepi kiri, menatap jembatan rapuh + papan RAPUH
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016);
  scene(ctx, t, cam, { sag: 78 + Math.sin(t * 2.1) * 5 });
  const wk = clamp(lt / 2.2), kx = lerp(-60, 218, easeOut(wk));
  drawKancil(ctx, kx, 1006, KANCIL_S, {
    t, pose: wk < 1 ? 'walk' : 'stand', eyes: wk < 1 ? 'open' : 'wide',
    look: [.85, .15], mouth: wk < 1 ? 'smile' : 'o', earDroop: wk < 1 ? 0 : .45, browUp: .8,
  });
  if (lt > 3.1) labelTag(ctx, 545, 712, 'jembatan bambunya rapuh!', clamp((lt - 3.1) / .5), '#ffd23a', 50);
} });
// 3 — Kancil coba injak ujung jembatan: krak, bilah retak, mundur ketakutan
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.08 + lt * .014, 1040);
  const test = clamp(lt / 1.5) * clamp((3.4 - lt) / .8);
  scene(ctx, t, cam, { sag: 78 + test * 26, crack: clamp((lt - 1.15) / .7), shake: test * 2.6 });
  const kx = lt < 1.5 ? lerp(218, 330, easeOut(clamp(lt / 1.5)))
    : lt < 2.5 ? 330 : lerp(330, 218, easeOut(clamp((lt - 2.5) / .9)));
  const ky = lt < 1.5 ? lerp(1006, 922, clamp(lt / 1.5)) : lt < 2.5 ? 922 + test * 14 : lerp(936, 1006, clamp((lt - 2.5) / .9));
  drawKancil(ctx, kx, ky, KANCIL_S, {
    t, pose: lt > 2.5 && lt < 3.4 ? 'hop' : 'stand',
    eyes: lt > 1.1 ? 'wide' : 'open', look: [.7, .55],
    mouth: lt > 1.1 ? 'o' : 'flat', earDroop: lt > 1.1 ? .8 : .3, browUp: 1,
  });
  if (lt > 1.15 && lt < 3.3) {
    fitText(ctx, 'KRAK!', 455, 790, 84, '#ffb03a', 420, clamp((lt - 1.15) / .3) * clamp((3.3 - lt) / .35));
    for (let i = 0; i < 5; i++) {
      const a = -.4 - i * .45, d = 60 + clamp((lt - 1.15) / .6) * 90;
      line(ctx, 552 + Math.cos(a) * d * .5, 1005 + Math.sin(a) * d * .5,
        552 + Math.cos(a) * d, 1005 + Math.sin(a) * d, 7, '#8a5a2e');
    }
  }
  if (lt > 3.55) labelTag(ctx, 430, 742, 'terus lewat mana?', clamp((lt - 3.55) / .45), '#ffd23a', 52);
} });
// 4 — Buaya muncul dari air, senyum lebar nawarin lewat air
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .016, 1050);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  drawKancil(ctx, 218, 1006, KANCIL_S, {
    t, eyes: 'wide', look: [.9, .35], mouth: 'o', earDroop: .65, browUp: 1,
  });
  const rise = easeOut(clamp(lt / 1.1));
  drawBuaya(ctx, 625, lerp(1265, 1132, rise), 192, {
    t, open: .25 + .45 * Math.max(0, Math.sin(t * 3.2)) * clamp(lt / 1.4),
    eyes: 'happy', look: [-.85, -.35], sink: (1 - rise) * .3,
  });
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + t * .8;
    circle(ctx, 625 + Math.cos(a) * (150 + Math.sin(t * 4 + i) * 22), 1205 + Math.sin(a) * 34, 9 + (i % 3) * 4);
    ctx.fillStyle = 'rgba(234,255,255,.85)'; ctx.fill();
  }
  if (lt > 2.2) labelTag(ctx, 615, 705, 'airnya dangkal kok...', clamp((lt - 2.2) / .5), '#ffd23a', 52);
} });
// 5 — Kancil dapat ide: lampu menyala, senyum cerdik, Buaya bingung
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .014, 1040);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  const idea = clamp((lt - .55) / .5);
  drawKancil(ctx, 218, 1006, KANCIL_S, {
    t, pose: idea > .4 && lt < 2.1 ? 'hop' : 'stand',
    eyes: 'happy', look: [.9, -.1], mouth: 'grin', earDroop: 0, browUp: 1, blush: true,
  });
  drawIdeaBulb(ctx, 478, 662, 1, idea * clamp((3.9 - lt) / .5), t);
  if (idea > .5) sparkle(ctx, 392, 712, 26, .9);
  drawBuaya(ctx, 625, 1132, 192, {
    t, open: .12, eyes: lt > 2.6 ? 'wide' : 'normal', look: [-.9, -.55],
  });
  if (lt > 2.7) fitText(ctx, '?', 760, 800, 96, '#ffd23a', 160, clamp((lt - 2.7) / .4));
  if (lt > 3.2) labelTag(ctx, 470, 700, 'temanmu ada berapa?', clamp((lt - 3.2) / .45), '#ffd23a', 50);
} });
// 6 — Buaya manggil teman: empat buaya lain nongol bergantian, semua bingung
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .014);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  drawKancil(ctx, 218, 1006, KANCIL_S, {
    t, eyes: 'happy', look: [.9, .2], mouth: 'grin', browUp: .9, blush: true,
  });
  const scattered = [[345, 1323], [500, 1273], [705, 1293], [855, 1233]];
  scattered.forEach(([x, y], i) => {
    const k = easeOut(clamp((lt - .55 - i * .42) / .65));
    if (k <= 0) return;
    drawBuaya(ctx, x, lerp(y + 95, y, k), 138, {
      t: t + i * 1.7, open: .08, eyes: 'wide', look: [-.6, -.6], sink: (1 - k) * .35,
    });
  });
  drawBuaya(ctx, 625, 1118, 178, {
    t, open: .2 + .35 * Math.max(0, Math.sin(t * 3.6)), eyes: 'happy', look: [-.7, -.5],
  });
  if (lt > 1.1 && lt < 2.6) fitText(ctx, 'BANYAK!', 640, 730, 80, '#ffd23a', 520, clamp((lt - 1.1) / .35) * clamp((2.6 - lt) / .4));
  if (lt > 3.3) labelTag(ctx, 560, 712, 'eh, buat apa?', clamp((lt - 3.3) / .45), '#bfe3ff', 52);
} });
// 7 — buaya berbaris rapi di bawah jembatan, Kancil mengatur dari tepi
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  const from = [[345, 1323], [500, 1273], [625, 1118], [705, 1293], [855, 1233]];
  const move = easeOut(clamp(lt / 2.3));
  ROW.forEach(([x, y], i) => {
    drawBuaya(ctx, lerp(from[i][0], x, move), lerp(from[i][1], y, move), lerp(140, BUAYA_S, move), {
      t: t + i * 1.3, open: 0, eyes: move < 1 ? 'wide' : 'normal', look: [-.55, -.65],
    });
  });
  drawKancil(ctx, 218, 1006, KANCIL_S, {
    t, pose: lt > 2.5 && lt < 3.6 ? 'hop' : 'stand',
    eyes: 'happy', look: [.9, .3], mouth: 'grin', browUp: 1, blush: true,
  });
  if (lt > 2.45) labelTag(ctx, 585, 672, 'berbaris yang rapi ya!', clamp((lt - 2.45) / .5), '#ffd23a', 52);
  if (lt > 3.9) {
    ROW.forEach(([x, y], i) => sparkle(ctx, x + 40, y - 105, 20, .55 + .4 * Math.sin(t * 3 + i * 1.6)));
  }
} });
// 8 — Kancil menyeberang di punggung buaya sambil menghitung 1-5, lalu lompat ke darat
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  // titik pijakan: tepi kiri -> 5 punggung -> tepi kanan
  const steps = [[218, 1006], ...ROW.map(([x, y]) => [x + 8, y - 58]), [915, 888]];
  const hopAt = [0, .55, 1.25, 1.95, 2.65, 3.35]; // sinkron kata hitungan (words.js line 7)
  let seg = 0;
  while (seg < hopAt.length - 1 && lt >= hopAt[seg + 1]) seg++;
  const hk = clamp((lt - hopAt[seg]) / .45);
  const hopping = lt >= hopAt[seg] && hk < 1;
  const from = steps[seg], to = steps[seg + 1];
  const kx = hopping ? lerp(from[0], to[0], easeOut(hk)) : (lt < hopAt[0] ? from[0] : to[0]);
  const ky = hopping ? lerp(from[1], to[1], hk) - Math.sin(hk * Math.PI) * 50 : (lt < hopAt[0] ? from[1] : to[1]);
  const landed = lt < hopAt[0] ? 0 : Math.min(5, seg + (hk >= 1 ? 1 : 0));
  rowBuaya(ctx, t, { eyes: 'normal', look: [.15, -.95], sinkIdx: landed >= 1 && landed <= 5 && !hopping ? landed - 1 : -1 });
  drawKancil(ctx, kx, ky, KANCIL_S, {
    t, pose: hopping ? 'hop' : 'stand', eyes: 'happy',
    look: [.6, .45], mouth: 'grin', browUp: .9, blush: true,
  });
  // angka hitungan muncul tiap mendarat di punggung
  for (let i = 0; i < 5; i++) {
    const at = hopAt[i] + .45;
    if (lt < at) continue;
    const [bx, by] = ROW[i];
    const k = clamp((lt - at) / .35);
    burst(ctx, bx + 8, by - 288, 58, 9, '#ffd23a', i + 3);
    fitText(ctx, String(i + 1), bx + 8, by - 288, 72, '#fff', 120, k);
  }
  if (lt > 3.4) labelTag(ctx, 820, 700, 'makasih ya, Buaya!', clamp((lt - 3.4) / .45), '#ffd23a', 50);
} });
// 9 — Buaya sadar ketipu: mata melotot, Kancil aman melambai di seberang
SHOTS.push({ start: S[8], end: S[9], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  rowBuaya(ctx, t, { eyes: lt > .7 ? 'dizzy' : 'wide', look: [.9, -.7], open: .3 });
  drawKancil(ctx, 915, 888, KANCIL_S, {
    t, pose: Math.sin(t * 5) > .35 ? 'hop' : 'stand',
    eyes: 'happy', look: [-.75, .25], mouth: 'grin', browUp: 1, blush: true, flip: -1,
  });
  if (lt > .55) {
    fitText(ctx, 'LOH?!', 520, 712, 92, '#ffb03a', 460, clamp((lt - .55) / .35));
    for (let i = 0; i < 5; i++) {
      const [bx, by] = ROW[i];
      fitText(ctx, '?', bx + 66, by - 165 + Math.sin(t * 4 + i * 1.8) * 8, 58, '#ffd23a', 100, clamp((lt - .8 - i * .12) / .35));
    }
  }
} });
// 10 — bingkai lagi: Pak Darman menyampaikan moral, Tao mengangguk, Miko menyimak
SHOTS.push({ start: S[9], end: S[10], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  rowBuaya(ctx, t, { eyes: 'normal', look: [.7, -.6] });
  drawKancil(ctx, 915, 888, 205, { t, eyes: 'happy', look: [-.7, .3], mouth: 'smile', flip: -1, blush: true });
  const nod = Math.sin(t * 3.4) * .06;
  listeners(ctx, t, {
    taoTilt: nod, taoLean: .07,
    taoFace: { eyes: 'happy', look: [.85, -.4], mouth: 'smile', browUp: .9 },
    darLean: -.09, darTilt: -.06,
    darArms: { L: { ik: [-.55, -.62], bend: 1 }, R: [2.35 + Math.sin(t * 3.2) * .14, .3] },
    darFace: { eyes: 'normal', look: [-.55, -.35], mouth: 'smile', browUp: .8, blink: blinkAt(t, [S[9] + 2.2]) },
    mikoLook: [.65, -.85], mikoPerk: true,
  });
  if (lt > 2.9) fitText(ctx, 'akal jalan, langkah hati-hati', 500, 330, 58, '#ffd23a', 820, clamp((lt - 2.9) / .55));
} });
// 11 — punchline: Pak Darman garuk kepala soal utang warung, Tao tertawa
SHOTS.push({ start: S[10], end: S[11], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  rowBuaya(ctx, t, { eyes: 'happy', look: [.5, -.5], blushIdx: 2 });
  drawKancil(ctx, 915, 888, 205, { t, eyes: 'happy', look: [-.7, .3], mouth: 'grin', flip: -1, blush: true });
  const sheepish = clamp((lt - 3.9) / .7);
  listeners(ctx, t, {
    taoBob: lt > 4.4 ? Math.abs(Math.sin(t * 7.5)) * .013 : Math.sin(t * 2.6) * .004,
    taoLean: lt > 4.4 ? .12 : .06, taoTilt: lt > 4.4 ? -.13 : 0,
    taoArms: lt > 4.4
      ? { L: { ik: [-.34, -.42], bend: 1 }, R: { ik: [.34, -.42], bend: -1 } }
      : { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.3, -.3], bend: -1 } },
    taoFace: lt > 4.4
      ? { eyes: 'happy', mouth: 'grin', browUp: 1 }
      : { eyes: 'wide', look: [.85, -.4], mouth: 'o', browUp: 1 },
    darLean: -.05 + sheepish * .07, darTilt: sheepish * .16,
    darArms: sheepish > .4
      ? { L: { ik: [-.3, -.3], bend: 1 }, R: { ik: [.34, -1.02], bend: -1 } }
      : { L: { ik: [-.5, -.5], bend: 1 }, R: { ik: [.5, -.5], bend: -1 } },
    darFace: sheepish > .4
      ? { eyes: 'happy', look: [-.4, .35], mouth: 'grin', browUp: .6 }
      : { eyes: 'normal', look: [-.55, -.3], mouth: 'smile', browUp: .7 },
    mikoEyes: lt > 4.6 ? 'closed' : 'open', mikoLook: [.6, -.7],
  });
  if (lt > 4.35) labelTag(ctx, 545, 742, 'ngitung utang warung...', clamp((lt - 4.35) / .5), '#ffb03a', 52);
} });
// 12 — CTA: semua melambai, Kancil + buaya ikut senang di belakang
SHOTS.push({ start: S[11], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .018);
  scene(ctx, t, cam, { sag: 80, crack: .55 });
  rowBuaya(ctx, t, { eyes: 'happy', look: [.3, -.7], open: .15 });
  drawKancil(ctx, 915, 888, 215, {
    t, pose: Math.sin(t * 5.5) > .3 ? 'hop' : 'stand',
    eyes: 'happy', look: [-.6, .2], mouth: 'grin', flip: -1, blush: true,
  });
  listeners(ctx, t, {
    taoBob: Math.abs(Math.sin(t * 6.5)) * .01, taoLean: .08, taoTilt: -.1,
    taoArms: { L: [2.5 + Math.sin(t * 8) * .3, .3], R: { ik: [.42, -.4], bend: -1 } },
    taoFace: { eyes: 'happy', look: [.3, -.6], mouth: 'grin', browUp: 1 },
    darArms: { L: { ik: [-.42, -.4], bend: 1 }, R: [2.5 - Math.sin(t * 8 + 1) * .3, .3] },
    darFace: { eyes: 'happy', look: [-.3, -.6], mouth: 'grin', browUp: .95 },
    mikoLook: [.2, -.9], mikoPerk: true,
  });
  const cta = clamp((lt - .25) / .55);
  fitText(ctx, 'Follow Taotaoo', 500, 300, 86, '#fff', 780, cta);
  fitText(ctx, 'buat dongeng berikutnya!', 500, 404, 62, '#ffd23a', 820, cta);
  for (let i = 0; i < 6; i++) {
    sparkle(ctx, 150 + i * 155, 560 + Math.sin(t * 2.8 + i * 1.9) * 36, 24, .5 + .45 * Math.sin(t * 3 + i));
  }
} });
