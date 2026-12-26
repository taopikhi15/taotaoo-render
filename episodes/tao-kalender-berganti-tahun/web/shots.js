// ---------- Taotaoo: Kenapa Kalender Berganti Tahun? (KONTROL ±58 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 58 dtk, 60fps (lib.js)
const S = [0.15, 5.0, 12.0, 22.0, 33.0, 44.0, 50.0];
const TOTAL = 58.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const FLOOR = 1745;
// orbit Bumi mengelilingi Matahari: prog 0..1 satu putaran, mulai di kanan
function orbitScene(ctx, t, prog, o = {}) {
  const cx = 540, cy = o.cy || 618, rx = o.rx || 395, ry = o.ry || 338;
  // garis orbit
  ctx.save(); ctx.setLineDash([18, 15]); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(160,210,255,.65)';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.stroke(); ctx.restore();
  // jejak putaran yang sudah dilewati menyala
  if (prog > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 15; ctx.strokeStyle = 'rgba(255,210,58,.9)'; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, -Math.PI / 2, -Math.PI / 2 + clamp(prog) * TAU); ctx.stroke();
    ctx.restore();
  }
  drawSunBall(ctx, cx, cy, o.sunR || 138, t);
  const a = -Math.PI / 2 + prog * TAU;
  const ex = cx + Math.cos(a) * rx, ey = cy + Math.sin(a) * ry;
  // penanda bulan-bulan di orbit
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];
  months.forEach((m, i) => {
    const ma = -Math.PI / 2 + i / 12 * TAU;
    const mx = cx + Math.cos(ma) * (rx + 52), my = cy + Math.sin(ma) * (ry + 48);
    const passed = prog * 12 >= i;
    text(ctx, m, mx, my, 37, passed ? '#ffd23a' : 'rgba(200,225,255,.75)', INK, 6);
  });
  drawEarth(ctx, ex, ey, o.earthR || 74, prog * 6);
  return [ex, ey];
}
function presenters(ctx, t, o = {}) {
  drawStick(ctx, C(TAO, {
    x: 218, y: FLOOR, s: 625, lean: .05, headTilt: -.12,
    arms: { L: POSE.hips.arms.L, R: { ik: [.36, -.7], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.75, -.75], mouth: 'smile', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 868, y: FLOOR, s: 645, lean: -.04, headTilt: .12,
    arms: o.darmanArms || { L: { ik: [-.3, -.64], bend: 1 }, R: [.4, -.25] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: o.darmanFace || { eyes: 'wide', look: [-.75, -.75], mouth: 'o', browUp: 1 },
  }));
}

const SHOTS = [];
// 1 — HOOK tes mute: Tao memutar globe, halaman kalender beterbangan, Pak Darman bingung
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .02);
  warungBG(ctx, t, cam, { sunK: .8 });
  applyCam(ctx, cam, 1);
  drawGlobe(ctx, 470, 640, 265, t * .55);
  // halaman beterbangan mengelilingi globe
  const labels = [['31', '#2f63c9'], ['1', '#e0392f'], ['15', '#3fa35b'], ['28', '#f2a52a'], ['7', '#7a4bc4']];
  labels.forEach(([lb, col], i) => {
    const a = t * 1.5 + i / labels.length * TAU;
    const px = 470 + Math.cos(a) * 400, py = 640 + Math.sin(a) * 330;
    const sc = .75 + .35 * Math.sin(a);
    drawPageFly(ctx, px, py, 105 * sc, Math.sin(t * 3 + i * 2) * .5, lb, col);
  });
  drawStick(ctx, C(TAO, {
    x: 215, y: FLOOR, s: 650, lean: .06, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.38, -.66], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.6], mouth: 'grin', browUp: .9 },
  }));
  const sh = shake(t, 2.6, 1.5, 5);
  drawStick(ctx, C(DARMAN, {
    x: 852 + sh[0], y: FLOOR, s: 675, lean: -.05, headTilt: .14,
    arms: { L: { ik: [-.22, -.44], bend: 1 }, R: { ik: [.22, -.44], bend: -1 } },
    legs: { L: [.2, -.08], R: [.2, -.08] },
    face: { eyes: 'wide', look: [-.8, -.65], mouth: 'o', browUp: 1.15 },
  }));
  drawCalendar(ctx, 862 + sh[0], 1428, 192, { top: 'DESEMBER', big: '31', sub: 'HABIS?', col: '#2f63c9' }, { rot: Math.sin(t * 6) * .04 });
  const k = clamp((lt - .5) / .45) * clamp((4.6 - lt) / .4);
  fitText(ctx, 'TAHUN GANTI KENAPA?', 540, 1035, 88, '#ffd23a', 940, k);
} });
// 2 — Bumi mulai jalan mengelilingi Matahari
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  spaceBG(ctx, t, cam);
  const prog = ease(clamp(lt / 6.4)) * .42;
  orbitScene(ctx, t, prog, {});
  labelTag(ctx, 540, 1088, 'Bumi mengelilingi Matahari', clamp((lt - .9) / .5), '#bfe3ff', 50);
  presenters(ctx, t);
} });
// 3 — satu putaran penuh = satu tahun
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .008);
  spaceBG(ctx, t, cam);
  const prog = .42 + ease(clamp((lt - .4) / 7.6)) * .58;
  const [ex, ey] = orbitScene(ctx, t, prog, {});
  if (prog > .985) {
    burst(ctx, ex, ey, 150 * backOut(clamp((lt - 8.1) / .5)), 11, '#ffd23a', 7, .6);
    const k = clamp((lt - 8.2) / .45);
    fitText(ctx, '1 PUTARAN = 1 TAHUN', 540, 1092, 82, '#ffd23a', 940, k);
  } else {
    labelTag(ctx, 540, 1088, 'satu putaran penuh...', clamp((lt - .8) / .5), '#bfe3ff', 52);
  }
  presenters(ctx, t, {
    darmanFace: prog > .985
      ? { eyes: 'happy', look: [-.7, -.7], mouth: 'grin', browUp: 1 }
      : { eyes: 'wide', look: [-.75, -.75], mouth: 'o', browUp: 1 },
  });
} });
// 4 — 365 seperempat hari: kalender menghitung cepat, sisa 1/4 menetes ke gelas
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .008);
  warungBG(ctx, t, cam, { sunK: .9 });
  applyCam(ctx, cam, 1);
  // kalender menghitung hari cepat
  const day = Math.min(365, Math.floor(clamp((lt - .6) / 6.2) * 365));
  const months = ['JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI', 'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'];
  const mi = Math.min(11, Math.floor(day / 30.4));
  drawCalendar(ctx, 318, 625, 400, {
    top: months[mi], big: String((day % 30) + 1), sub: `hari ke-${day}`, col: '#2f63c9',
  }, { rot: Math.sin(t * 9) * .012 * clamp((lt - .6) / 6.2) * clamp((7.4 - lt) / .6) });
  // gelas sisa seperempat hari terisi pelan + tetesan
  const fillK = clamp((lt - 6.4) / 3.2) * .25;
  drawQuarterGlass(ctx, 800, 700, 300, fillK, 'sisa ¼ hari');
  if (lt > 6.2 && lt < 9.8) {
    const ph = (t * 1.15) % 1;
    sweat(ctx, 800, lerp(330, 560, ph), 30, 1 - ph * .5);
  }
  drawArrow(ctx, 565, 625, 665, 625, '#e0392f', 16);
  const k = clamp((lt - 3.4) / .5);
  fitText(ctx, '365¼ HARI', 540, 1065, 104, '#ffd23a', 760, k);
  presenters(ctx, t);
} });
// 5 — empat sisa 1/4 dikumpulkan jadi 29 Februari
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .008);
  warungBG(ctx, t, cam, { sunK: .95 });
  applyCam(ctx, cam, 1);
  const popK = clamp((lt - 6.2) / .55);
  if (popK < 1) {
    // empat gelas 1/4 terisi bergantian, label tahun 1-4
    for (let i = 0; i < 4; i++) {
      const gx = 195 + i * 232;
      const fk = clamp((lt - .6 - i * 1.25) / .9) * .25;
      const bob = Math.sin(t * 3 + i * 1.6) * 6;
      drawQuarterGlass(ctx, gx, 620 + bob, 215, fk, `tahun ${i + 1}`);
      if (fk > 0 && fk < .25) sweat(ctx, gx, 400 + bob, 24, .9);
      text(ctx, '¼', gx, 455 + bob, 64, '#e0392f', INK, 8);
      if (i < 3) text(ctx, '+', gx + 116, 620, 64, INK, INK, 0);
    }
    labelTag(ctx, 540, 1015, '¼ + ¼ + ¼ + ¼ = 1 hari ekstra', clamp((lt - 2.2) / .5), '#fff3cf', 50);
  } else {
    // 29 Februari melompat keluar
    const sc = backOut(popK);
    ctx.save(); ctx.translate(540, 640); ctx.scale(sc, sc); ctx.translate(-540, -640);
    burst(ctx, 540, 640, 385, 13, 'rgba(255,210,58,.9)', 11, .74);
    drawCalendar(ctx, 540, 640, 470, { top: 'FEBRUARI', big: '29', sub: '29 FEBRUARI', col: '#3fa35b' }, { rot: Math.sin(t * 4) * .02 });
    ctx.restore();
    fitText(ctx, 'TAHUN KABISAT!', 540, 1065, 92, '#7ae08a', 860, clamp((lt - 6.9) / .45));
    const R = rng(17);
    for (let i = 0; i < 22; i++) {
      const cx = R() * 1080, cy = ((R() * 1300 + t * (60 + R() * 55)) % 1400) - 40;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 2.4 + i);
      ctx.fillStyle = ['#e0392f', '#f2b52a', '#3fa35b', '#4db2f0'][i % 4];
      ctx.globalAlpha = .85; ctx.fillRect(-11, -5, 22, 10); ctx.restore();
    }
  }
  presenters(ctx, t, {
    darmanFace: popK >= 1
      ? { eyes: 'happy', look: [-.7, -.65], mouth: 'grin', browUp: 1 }
      : { eyes: 'wide', look: [-.75, -.7], mouth: 'o', browUp: 1 },
  });
} });
// 6 — 1 Januari kesepakatan awal hitungan: bendera START di lingkaran orbit
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012);
  spaceBG(ctx, t, cam);
  const [ex, ey] = orbitScene(ctx, t, 0, { cy: 600, ry: 322 });
  // bendera START ditancap di titik 1 Januari (atas orbit, posisi Bumi)
  const fk = backOut(clamp((lt - .7) / .55));
  ctx.save(); ctx.translate(ex + 105, ey + 150); ctx.scale(fk, fk); ctx.translate(-(ex + 105), -(ey + 150));
  drawFlagStart(ctx, ex + 105, ey + 150, 125, t);
  ctx.restore();
  labelTag(ctx, 540, 1078, '1 Januari = awal hitungan', clamp((lt - 1.5) / .5), '#ffd23a', 54);
  presenters(ctx, t, {
    darmanFace: { eyes: 'normal', look: [-.7, -.7], mouth: 'smile', browUp: .8, blink: blinkAt(t, [S[5] + 3.4]) },
  });
} });
// 7 — PUNCHLINE: ulang tahun tiap kabisat saja biar awet muda
SHOTS.push({ start: S[6], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .01);
  warungBG(ctx, t, cam, { sunK: 1 });
  applyCam(ctx, cam, 1);
  drawCalendar(ctx, 300, 545, 300, { top: 'FEBRUARI', big: '29', sub: 'KABISAT', col: '#3fa35b' }, {});
  drawTable(ctx, 590, 1510, 820);
  const blowK = clamp((lt - 3.1) / .45);
  drawCake(ctx, 590, 1408, 215, t, {
    flameK: 1 - blowK, smoke: blowK >= 1, confused: lt > 4.3,
  });
  // hembusan tiup Pak Darman
  if (lt > 2.7 && lt < 3.7) {
    ctx.save(); ctx.globalAlpha = .75;
    ctx.strokeStyle = '#bfe3ff'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(790, 1135 + i * 34);
      ctx.quadraticCurveTo(700, 1115 + i * 40, 618, 1148 + i * 26);
      ctx.stroke();
    }
    ctx.restore();
  }
  drawStick(ctx, C(TAO, {
    x: 238, y: FLOOR, s: 650, lean: .05, bob: lt > 4.6 ? Math.abs(Math.sin(t * 8)) * .012 : Math.sin(t * 2.6) * .004,
    arms: lt > 4.6
      ? { L: [.8, -.4], R: { ik: [.34, -.55], bend: -1 } }
      : { L: POSE.hips.arms.L, R: [.42, -.3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 4.6
      ? { eyes: 'happy', look: [.8, -.3], mouth: 'grin', browUp: 1 }
      : { eyes: 'normal', look: [.8, -.4], mouth: 'smile', browUp: .8 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 862, y: FLOOR, s: 690, lean: lt > 2.6 && lt < 3.8 ? -.17 : -.05,
    headTilt: lt > 2.6 && lt < 3.8 ? .2 : .06,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: lt > 2.6 && lt < 3.8
      ? { eyes: 'squint', look: [-.8, -.2], mouth: 'o', browUp: .7 }
      : { eyes: 'happy', look: [-.75, -.3], mouth: 'grin', browUp: 1.05 },
  }));
  const k = clamp((lt - 4.7) / .45);
  if (k > 0) fitText(ctx, 'AWET MUDA?!', 540, 985, 96, '#ffd23a', 820, k);
  if (lt > 6.5) labelTag(ctx, 540, 1090, 'ulang tahunmu tanggal berapa?', clamp((lt - 6.5) / .45), '#fff3cf', 46);
} });
