// ---------- props batch tahun baru: warung, kalender, kembang api, orbit ----------
// Dipakai bersama episode tao-tahun-baru-warung / tao-kembang-api-warna /
// tao-kalender-berganti-tahun. Tokoh tetap dari chars.js (Tao/Pak Darman/Miko).

// interior warung pagi hangat: dinding kayu, rak toples, jendela, lampu gantung
function warungBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, -200, 0, 1500);
  g.addColorStop(0, '#f2d8a7'); g.addColorStop(.6, '#e8bd82'); g.addColorStop(1, '#d9a566');
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1900);
  ctx.strokeStyle = 'rgba(140,90,40,.35)'; ctx.lineWidth = 5;
  for (let y = 60; y < 1450; y += 92) line(ctx, -900, y, 2000, y, 5, 'rgba(140,90,40,.30)');
  // jendela kiri: cahaya pagi + matahari terbit (o.sunK 0..1)
  const sunK = o.sunK != null ? o.sunK : .7;
  rrect(ctx, -150, 300, 400, 520, 14); fillStroke(ctx, '#8a5428', 10);
  const wg = ctx.createLinearGradient(0, 320, 0, 820);
  wg.addColorStop(0, mix('#7fb6e8', '#ffd98a', sunK * .5)); wg.addColorStop(1, mix('#cfeafb', '#fff3cf', sunK));
  ctx.fillStyle = wg; ctx.fillRect(-128, 322, 356, 476);
  ctx.save(); ctx.beginPath(); ctx.rect(-128, 322, 356, 476); ctx.clip();
  drawSun(ctx, 50, lerp(800, 470, sunK), 74, t, .95);
  drawCloud(ctx, -40 + Math.sin(t * .4) * 10, 420, 52, 3, .9);
  ctx.beginPath(); ctx.moveTo(-200, 800); ctx.quadraticCurveTo(40, 660, 300, 800); ctx.closePath();
  ctx.fillStyle = '#69b854'; ctx.fill();
  ctx.restore();
  line(ctx, 50, 322, 50, 798, 8, '#8a5428'); line(ctx, -128, 560, 228, 560, 8, '#8a5428');
  // rak toples kanan atas
  for (const ry of [430, 640]) {
    rrect(ctx, 660, ry, 560, 26, 8); fillStroke(ctx, '#8a5428', 6);
    const cols = ['#e0392f', '#f2b52a', '#3fa35b', '#2f63c9', '#e8707a'];
    for (let i = 0; i < 5; i++) {
      const jx = 712 + i * 108, jh = 92 + (i % 3) * 22;
      rrect(ctx, jx - 38, ry - jh, 76, jh, 14); fillStroke(ctx, 'rgba(220,240,250,.85)', 5);
      ctx.fillStyle = cols[(i + (ry > 500 ? 2 : 0)) % 5];
      ctx.fillRect(jx - 30, ry - jh * .62, 60, jh * .62 - 6);
      rrect(ctx, jx - 30, ry - jh - 18, 60, 20, 7); fillStroke(ctx, '#a83a26', 4);
    }
  }
  // papan nama warung
  ctx.save(); ctx.translate(540, 205); ctx.rotate(Math.sin(t * 1.1) * .012);
  rrect(ctx, -330, -62, 660, 124, 22); fillStroke(ctx, '#7c4a24', 8);
  rrect(ctx, -312, -46, 624, 92, 16); fillStroke(ctx, '#a06a38', 4);
  text(ctx, 'WARUNG PAK DARMAN', 0, 4, 54, '#ffe9b0', INK, 0);
  ctx.restore();
  // lampu gantung
  line(ctx, 880, -100, 880, 215, 6, INK);
  ctx.beginPath(); ctx.moveTo(800, 300); ctx.quadraticCurveTo(880, 205, 960, 300); ctx.closePath();
  fillStroke(ctx, '#2a7a8c', 7);
  circle(ctx, 880, 308, 30); fillStroke(ctx, '#ffe9a8', 5);
  // lantai
  const fg = ctx.createLinearGradient(0, 1480, 0, 2200);
  fg.addColorStop(0, '#c9a068'); fg.addColorStop(1, '#9a743f');
  ctx.fillStyle = fg; ctx.fillRect(-900, 1480, 2900, 900);
  ctx.strokeStyle = 'rgba(110,75,35,.45)'; ctx.lineWidth = 5;
  for (let i = -4; i < 9; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 230, 1480); ctx.lineTo(540 + i * 360, 2200); ctx.stroke(); }
  line(ctx, -900, 1480, 2000, 1480, 9, '#8a6f47');
  ellipse(ctx, 540, 1810, 620, 120); ctx.fillStyle = 'rgba(160,60,40,.35)'; ctx.fill();
  ellipse(ctx, 540, 1810, 520, 92); ctx.fillStyle = 'rgba(220,120,60,.30)'; ctx.fill();
}

// kalender dinding: halaman besar + flipK 0..1 halaman lama terlepas ke kiri
function drawCalendar(ctx, x, y, w, page, o = {}) {
  const h = w * 1.18, flipK = o.flipK || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0);
  // bayangan + tumpukan halaman belakang
  rrect(ctx, -w / 2 + 14, -h / 2 + 18, w, h, 18); ctx.fillStyle = 'rgba(60,35,10,.28)'; ctx.fill();
  rrect(ctx, -w / 2 + 8, -h / 2 + 8, w, h, 18); fillStroke(ctx, '#e8e0cc', 6);
  // halaman yang sedang tampil (di bawah halaman yang terlepas)
  const drawPage = (pg, alpha) => {
    ctx.save(); ctx.globalAlpha = alpha;
    rrect(ctx, -w / 2, -h / 2, w, h, 18); fillStroke(ctx, '#fffdf4', 7);
    ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 18); ctx.clip();
    ctx.fillStyle = pg.col || '#e0392f'; ctx.fillRect(-w / 2, -h / 2, w, h * .2);
    ctx.fillStyle = 'rgba(0,0,0,.10)'; ctx.fillRect(w * .18, -h / 2, w * .32, h);
    // kotak-kotak tanggal kecil di bawah
    ctx.strokeStyle = 'rgba(90,90,110,.35)'; ctx.lineWidth = 3;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) {
      ctx.strokeRect(-w * .42 + c * w * .12, h * .16 + r * h * .1, w * .1, h * .085);
    }
    ctx.restore();
    text(ctx, pg.top || '', 0, -h * .4, w * .105, '#fff', INK, 0);
    text(ctx, pg.big, 0, -h * .02, w * .42, pg.col || '#e0392f', INK, 0);
    text(ctx, pg.sub || '', 0, h * .1, w * .115, INK, INK, 0);
    // ring spiral atas
    for (let i = 0; i < 7; i++) {
      const rx = -w * .39 + i * w * .13;
      ctx.beginPath(); ctx.arc(rx, -h / 2 - 4, w * .032, 0, TAU);
      ctx.lineWidth = 6; ctx.strokeStyle = '#5a5a66'; ctx.stroke();
    }
    ctx.restore();
  };
  drawPage(page, 1);
  if (o.oldPage && flipK > 0 && flipK < 1) {
    // halaman lama melayang terlepas: geser kiri-atas, miring, memudar
    ctx.save();
    ctx.translate(-flipK * w * 1.15, -flipK * h * .34 + Math.sin(flipK * Math.PI) * -30);
    ctx.rotate(-flipK * .55);
    ctx.scale(1 - flipK * .18, 1);
    drawPage(o.oldPage, 1 - flipK * .55);
    ctx.restore();
  }
  ctx.restore();
}

// halaman kalender beterbangan (kecil, ada angka)
function drawPageFly(ctx, x, y, s, rot, label, col = '#e0392f') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s / 2, -s * .6, s, s * 1.2, 10); fillStroke(ctx, '#fffdf4', 5);
  ctx.fillStyle = col; ctx.fillRect(-s / 2 + 4, -s * .6 + 4, s - 8, s * .3);
  text(ctx, label, 0, s * .12, s * .52, col, INK, 0);
  ctx.restore();
}

// jam dinding berdetak normal
function drawWallClock(ctx, x, y, r, t) {
  circle(ctx, x + 8, y + 12, r); ctx.fillStyle = 'rgba(60,35,10,.25)'; ctx.fill();
  circle(ctx, x, y, r); fillStroke(ctx, '#fffdf4', 9);
  circle(ctx, x, y, r); ctx.lineWidth = r * .1; ctx.strokeStyle = '#a83a26'; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(ctx, x + Math.sin(a) * r * .8, y - Math.cos(a) * r * .8,
         x + Math.sin(a) * r * .92, y - Math.cos(a) * r * .92, i % 3 ? 4 : 8, INK);
  }
  const sec = (t % 60) / 60 * TAU, min = ((t / 60 + 7) % 60) / 60 * TAU, hr = ((t / 3600 + 6.1) % 12) / 12 * TAU;
  line(ctx, x, y, x + Math.sin(hr) * r * .48, y - Math.cos(hr) * r * .48, 13, INK);
  line(ctx, x, y, x + Math.sin(min) * r * .72, y - Math.cos(min) * r * .72, 9, INK);
  line(ctx, x, y, x + Math.sin(sec) * r * .82, y - Math.cos(sec) * r * .82, 4, '#e0392f');
  circle(ctx, x, y, 11); fillStroke(ctx, '#e0392f', 4);
}

// celengan ayam tanah liat
function drawCelengan(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 26) * 2); ctx.rotate(Math.sin(t * 22) * .02);
  ellipse(ctx, 0, s * .52, s * .95, s * .16); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  // ekor
  ctx.beginPath(); ctx.moveTo(-s * .72, -s * .18);
  ctx.quadraticCurveTo(-s * 1.15, -s * .75, -s * .82, -s * .95);
  ctx.quadraticCurveTo(-s * .62, -s * .55, -s * .45, -s * .42); ctx.closePath();
  fillStroke(ctx, '#d9763a', 6);
  // badan
  ellipse(ctx, 0, 0, s * .85, s * .62); fillStroke(ctx, '#e88a45', 7);
  ellipse(ctx, s * .18, s * .22, s * .55, s * .34); ctx.fillStyle = '#f6c177'; ctx.fill();
  // sayap
  ellipse(ctx, -s * .12, -s * .05, s * .42, s * .3, -.35); fillStroke(ctx, '#d9763a', 5);
  // lubang koin
  rrect(ctx, -s * .3, -s * .68, s * .6, s * .13, s * .06); fillStroke(ctx, '#7c3f16', 4);
  // kepala + paruh + jengger
  circle(ctx, s * .78, -s * .52, s * .4); fillStroke(ctx, '#e88a45', 7);
  for (let i = 0; i < 3; i++) { circle(ctx, s * (.6 + i * .18), -s * .92, s * .15); fillStroke(ctx, '#e0392f', 5); }
  path(ctx, [[s * 1.08, -s * .58], [s * 1.42, -s * .44], [s * 1.06, -s * .32]]); fillStroke(ctx, '#f2b52a', 5);
  circle(ctx, s * .86, -s * .6, s * .07); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, s * .83, -s * .63, s * .025); ctx.fillStyle = '#fff'; ctx.fill();
  ellipse(ctx, s * .95, -s * .38, s * .13, s * .09); ctx.fillStyle = 'rgba(240,120,120,.5)'; ctx.fill();
  // kaki
  for (const dx of [-.35, .35]) { line(ctx, s * dx, s * .55, s * dx, s * .78, 8, '#c96a2e'); }
  ctx.restore();
}

// koin cokelat bungkus emas, bite 0..1 gigitan di kanan atas
function drawCoinChoc(ctx, x, y, r, bite = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ellipse(ctx, 6, r * .92, r * .95, r * .2); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  circle(ctx, 0, 0, r); fillStroke(ctx, '#f2c230', 7);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  ctx.strokeStyle = 'rgba(160,110,10,.55)'; ctx.lineWidth = 5;
  for (let i = -3; i <= 3; i++) { line(ctx, i * r * .3, -r, i * r * .3 + r * .3, r, 4, 'rgba(160,110,10,.4)'); }
  circle(ctx, 0, 0, r * .78); ctx.lineWidth = 6; ctx.strokeStyle = '#c9931a'; ctx.stroke();
  ctx.restore();
  text(ctx, 'Rp', 0, 2, r * .72, '#a8740a', INK, 0);
  if (bite > 0) {
    // gigitan: lingkaran warna latar menimpa + cokelat terlihat
    const bx = r * .82, by = -r * .62, br = r * .52 * bite;
    circle(ctx, bx, by, br); ctx.fillStyle = '#6b3a1e'; ctx.fill();
    circle(ctx, bx + br * .34, by - br * .3, br * .82); ctx.fillStyle = '#e8bd82'; ctx.fill();
    ctx.beginPath(); ctx.arc(bx, by, br, Math.PI * .55, Math.PI * 1.45);
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.restore();
}

// langit malam + atap rumah siluet (teras nonton kembang api)
function nightSkyBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1300);
  g.addColorStop(0, '#0d1836'); g.addColorStop(.65, '#1d3260'); g.addColorStop(1, '#33507e');
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1800);
  const R = rng(77); ctx.fillStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 110; i++) {
    const x = -500 + R() * 2100, y = -200 + R() * 950, tw = .5 + .5 * Math.sin(t * 3 + i * 1.7);
    ctx.globalAlpha = .35 + .65 * tw; circle(ctx, x, y, 2 + R() * 3.2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  circle(ctx, 905, 215, 58); fillStroke(ctx, '#f7e8b0', 5);
  circle(ctx, 935, 198, 50); ctx.fillStyle = '#14244a'; ctx.fill();
  applyCam(ctx, cam, .5);
  // atap-atap jauh
  ctx.fillStyle = '#1a2c4e';
  for (const [hx, hw, hh] of [[-500, 520, 300], [60, 460, 240], [560, 540, 320], [1140, 520, 260]]) {
    ctx.beginPath(); ctx.moveTo(hx, 1250); ctx.lineTo(hx, 1250 - hh);
    ctx.lineTo(hx + hw / 2, 1250 - hh - 150); ctx.lineTo(hx + hw, 1250 - hh);
    ctx.lineTo(hx + hw, 1250); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,205,110,.85)';
    for (let i = 0; i < 4; i++) ctx.fillRect(hx + 60 + i * (hw - 140) / 3, 1250 - hh + 60 + (i % 2) * 70, 34, 44);
    ctx.fillStyle = '#1a2c4e';
  }
  applyCam(ctx, cam, 1);
  const fg = ctx.createLinearGradient(0, 1240, 0, 2200);
  fg.addColorStop(0, '#4c5a72'); fg.addColorStop(1, '#2e3850');
  ctx.fillStyle = fg; ctx.fillRect(-900, 1240, 2900, 1000);
  ctx.strokeStyle = 'rgba(15,20,40,.5)'; ctx.lineWidth = 5;
  for (let i = -4; i < 9; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 230, 1240); ctx.lineTo(540 + i * 360, 2200); ctx.stroke(); }
  line(ctx, -900, 1240, 2000, 1240, 8, '#232f47');
}

// ledakan kembang api: k 0..1 umur ledakan
function drawFirework(ctx, x, y, r, col, k, seed = 1) {
  if (k <= 0 || k >= 1) return;
  const R = rng(seed * 131 + 7);
  const easeK = 1 - Math.pow(1 - k, 2.2);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // kilau inti
  const coreA = clamp(1 - k * 2.4);
  if (coreA > 0) {
    const cg = ctx.createRadialGradient(x, y, 0, x, y, r * .55);
    cg.addColorStop(0, col); cg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = coreA * .8; ctx.fillStyle = cg;
    circle(ctx, x, y, r * .55); ctx.fill();
  }
  const n = 56;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + R() * .12;
    const sp = .72 + R() * .4;
    const d = r * sp * easeK;
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d + k * k * r * .34;
    const trail = r * .22 * (1 - k * .55);
    ctx.globalAlpha = clamp(1.15 - k * 1.25) * (.65 + R() * .35);
    ctx.strokeStyle = col; ctx.lineCap = 'round';
    ctx.lineWidth = 9.5 - k * 4.5;
    ctx.beginPath();
    ctx.moveTo(px - Math.cos(a) * trail, py - Math.sin(a) * trail - k * 14);
    ctx.lineTo(px, py); ctx.stroke();
    ctx.fillStyle = '#fff';
    circle(ctx, px, py, 3.4 - k * 1.6); ctx.fill();
  }
  ctx.restore();
}

// kaleng cat kartun (bayangan salah paham Pak Darman)
function drawPaintCan(ctx, x, y, s, col, cross = 0) {
  ctx.save(); ctx.translate(x, y);
  rrect(ctx, -s * .5, -s * .62, s, s * 1.24, 16); fillStroke(ctx, '#cfd6dd', 7);
  ctx.fillStyle = col; ctx.fillRect(-s * .5 + 6, -s * .1, s - 12, s * .72 - 6);
  ellipse(ctx, 0, -s * .62, s * .5, s * .14); fillStroke(ctx, col, 6);
  // tetes cat
  ctx.beginPath(); ctx.moveTo(-s * .3, -s * .5); ctx.quadraticCurveTo(-s * .22, -s * .05, -s * .3, s * .12);
  ctx.quadraticCurveTo(-s * .4, -s * .05, -s * .38, -s * .5); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  text(ctx, 'CAT', 0, s * .28, s * .34, '#fff', INK, 0);
  if (cross > 0) {
    ctx.save(); ctx.globalAlpha = cross;
    line(ctx, -s * .72, -s * .85, s * .72, s * .85, 26, '#e0392f');
    line(ctx, s * .72, -s * .85, -s * .72, s * .85, 26, '#e0392f');
    ctx.restore();
  }
  ctx.restore();
}

// wadah garam logam di papan demo + nyala warna khas (BUKAN tutorial: tanpa takaran)
function drawFlameJar(ctx, x, y, s, label, col, flameK, t) {
  ctx.save(); ctx.translate(x, y);
  // nyala di atas wadah
  if (flameK > 0) {
    const fh = s * 1.15 * flameK * (1 + Math.sin(t * 17 + x) * .09);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const fg = ctx.createRadialGradient(0, -s * .55 - fh * .4, 4, 0, -s * .55 - fh * .4, s * 1.05);
    fg.addColorStop(0, col); fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = .55 * flameK; ctx.fillStyle = fg;
    circle(ctx, 0, -s * .55 - fh * .4, s * 1.05); ctx.fill();
    ctx.restore();
    for (const [wdt, colF, hh] of [[.5, col, 1], [.32, '#fff3cf', .66]]) {
      ctx.beginPath();
      ctx.moveTo(-s * wdt, -s * .52);
      ctx.quadraticCurveTo(-s * wdt * .9, -s * .52 - fh * hh * .55, Math.sin(t * 13 + x) * s * .08, -s * .52 - fh * hh);
      ctx.quadraticCurveTo(s * wdt * .9, -s * .52 - fh * hh * .55, s * wdt, -s * .52);
      ctx.closePath(); ctx.globalAlpha = .92; fillStroke(ctx, colF, 4); ctx.globalAlpha = 1;
    }
    // percik kecil
    const R = rng(Math.floor(x));
    for (let i = 0; i < 7; i++) {
      const ph = (t * .9 + R()) % 1;
      ctx.globalAlpha = (1 - ph) * flameK; ctx.fillStyle = col;
      circle(ctx, (R() - .5) * s * .9, -s * .6 - ph * fh * 1.15, 4.5 - ph * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // wadah kaca + garam
  path(ctx, [[-s * .46, -s * .55], [s * .46, -s * .55], [s * .36, s * .42], [-s * .36, s * .42]]);
  fillStroke(ctx, 'rgba(215,238,250,.8)', 6);
  ctx.save();
  path(ctx, [[-s * .46, -s * .55], [s * .46, -s * .55], [s * .36, s * .42], [-s * .36, s * .42]]); ctx.clip();
  ctx.fillStyle = '#f4ead2'; ctx.fillRect(-s * .5, s * .02, s, s * .45);
  ctx.fillStyle = col; ctx.globalAlpha = .35 + flameK * .5;
  ctx.fillRect(-s * .5, s * .02, s, s * .45); ctx.globalAlpha = 1;
  ctx.restore();
  ellipse(ctx, 0, -s * .55, s * .46, s * .1); fillStroke(ctx, 'rgba(190,225,245,.9)', 5);
  // label nama
  rrect(ctx, -s * .78, s * .52, s * 1.56, s * .42, s * .18); fillStroke(ctx, '#fffdf4', 5);
  text(ctx, label, 0, s * .74, s * .245, INK, INK, 0);
  ctx.restore();
}

// atom kartun: inti + elektron; excite 0..1 getaran; release 0..1 pancaran cahaya
function drawAtom(ctx, x, y, r, t, excite = 0, release = 0, col = '#ffd23a') {
  ctx.save(); ctx.translate(x + Math.sin(t * 31) * 7 * excite, y + Math.cos(t * 27) * 7 * excite);
  if (release > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, r * (1.3 + release * 1.1));
    rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = release * .75; ctx.fillStyle = rg;
    circle(ctx, 0, 0, r * (1.3 + release * 1.1)); ctx.fill();
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU + t * .6;
      const d0 = r * (1.05 + release * .5), d1 = d0 + r * .5 * release;
      line(ctx, Math.cos(a) * d0, Math.sin(a) * d0, Math.cos(a) * d1, Math.sin(a) * d1, 9, col);
    }
    ctx.restore();
  }
  // orbit elips
  for (let i = 0; i < 3; i++) {
    ctx.save(); ctx.rotate(i * Math.PI / 3 + t * .35);
    ctx.beginPath(); ctx.ellipse(0, 0, r, r * .38, 0, 0, TAU);
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(160,210,255,.75)'; ctx.stroke();
    const ea = t * (2.2 + excite * 3.4) + i * 2.1;
    const ex = Math.cos(ea) * r, ey = Math.sin(ea) * r * .38;
    circle(ctx, ex, ey, r * .11); fillStroke(ctx, '#4db2f0', 4);
    circle(ctx, ex - r * .035, ey - r * .035, r * .035); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
  }
  // inti
  const nr = r * .34 * (1 + Math.sin(t * 9) * .05 * (1 + excite));
  circle(ctx, 0, 0, nr); fillStroke(ctx, '#e0392f', 6);
  for (const [dx, dy, c] of [[-.13, -.1, '#f27059'], [.14, -.06, '#f2b52a'], [-.05, .14, '#f2b52a'], [.1, .13, '#f27059']]) {
    circle(ctx, dx * r, dy * r, r * .13); fillStroke(ctx, c, 4);
  }
  ctx.restore();
}

// globe di dudukan
function drawGlobe(ctx, x, y, r, rot) {
  ctx.save(); ctx.translate(x, y);
  // dudukan
  path(ctx, [[-r * .55, r * 1.28], [r * .55, r * 1.28], [r * .34, r * 1.02], [-r * .34, r * 1.02]]);
  fillStroke(ctx, '#7c4a24', 6);
  ctx.beginPath(); ctx.arc(0, 0, r * 1.08, Math.PI * .62, Math.PI * 1.72);
  ctx.lineWidth = 13; ctx.strokeStyle = '#c9931a'; ctx.stroke();
  line(ctx, Math.cos(Math.PI * .62) * r * 1.08, Math.sin(Math.PI * .62) * r * 1.08, 0, r * 1.05, 12, '#c9931a');
  ctx.save(); ctx.rotate(.41);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#3f9fd8', 7);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  // benua bergeser mengikuti rotasi
  const R = rng(42);
  for (let i = 0; i < 9; i++) {
    const bx = ((R() * 2.6 + rot) % 2.6 - 1.3) * r, by = (R() * 1.5 - .75) * r, br = r * (.16 + R() * .2);
    ellipse(ctx, bx, by, br, br * .68, R()); fillStroke(ctx, '#5cb85c', 4);
    ellipse(ctx, bx + br * .5, by + br * .3, br * .55, br * .4, 0); ctx.fillStyle = '#4aa84e'; ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(0, 0, r * Math.abs(Math.cos(i * .5)), r, 0, 0, TAU); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * .34, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(10,30,70,.22)'; ctx.fillRect(r * .35, -r, r, r * 2);
  ctx.restore();
  circle(ctx, 0, 0, r); fillStroke(ctx, null, 7);
  ctx.restore();
  ctx.restore();
}

// Bumi kartun (luar angkasa)
function drawEarth(ctx, x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y);
  const glow = ctx.createRadialGradient(0, 0, r * .8, 0, 0, r * 1.45);
  glow.addColorStop(0, 'rgba(90,180,255,.5)'); glow.addColorStop(1, 'rgba(90,180,255,0)');
  ctx.fillStyle = glow; circle(ctx, 0, 0, r * 1.45); ctx.fill();
  circle(ctx, 0, 0, r); fillStroke(ctx, '#3f9fd8', 6);
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  const R = rng(9);
  for (let i = 0; i < 7; i++) {
    const bx = ((R() * 2.4 + rot) % 2.4 - 1.2) * r, by = (R() * 1.4 - .7) * r, br = r * (.2 + R() * .22);
    ellipse(ctx, bx, by, br, br * .66, R() * 2); fillStroke(ctx, '#5cb85c', 4);
  }
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 5; i++) {
    const cx = ((R() * 2.4 + rot * 1.3) % 2.4 - 1.2) * r, cy = (R() * 1.5 - .75) * r;
    ellipse(ctx, cx, cy, r * .3, r * .1, 0); ctx.fill();
  }
  ellipse(ctx, 0, -r * .94, r * .5, r * .2); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.fillStyle = 'rgba(8,20,60,.30)'; ctx.fillRect(r * .3, -r, r, r * 2);
  ctx.restore();
  circle(ctx, 0, 0, r); fillStroke(ctx, null, 6);
  ctx.restore();
}

// Matahari kartun tersenyum
function drawSunBall(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(0, 0, r * .6, 0, 0, r * 2.1);
  g.addColorStop(0, 'rgba(255,200,60,.75)'); g.addColorStop(1, 'rgba(255,160,0,0)');
  ctx.fillStyle = g; circle(ctx, 0, 0, r * 2.1); ctx.fill();
  ctx.restore();
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + t * .14;
    const d0 = r * 1.14, d1 = r * (1.42 + Math.sin(t * 3 + i * 1.7) * .09);
    line(ctx, Math.cos(a) * d0, Math.sin(a) * d0, Math.cos(a) * d1, Math.sin(a) * d1, r * .13, '#f2a52a');
  }
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ffd23a', 7);
  circle(ctx, -r * .3, -r * .12, r * .1); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, r * .3, -r * .12, r * .1); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(0, r * .08, r * .36, .45, Math.PI - .45);
  ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, -r * .52, r * .18, r * .16, r * .1); ctx.fillStyle = 'rgba(240,130,60,.55)'; ctx.fill();
  ellipse(ctx, r * .52, r * .18, r * .16, r * .1); ctx.fillStyle = 'rgba(240,130,60,.55)'; ctx.fill();
  ctx.restore();
}

// latar luar angkasa kartun
function spaceBG(ctx, t, cam) {
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1500);
  g.addColorStop(0, '#0a1230'); g.addColorStop(1, '#1d2c58');
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 2600);
  const R = rng(123);
  for (let i = 0; i < 150; i++) {
    const x = -600 + R() * 2300, y = -300 + R() * 2200;
    ctx.globalAlpha = .3 + .7 * Math.abs(Math.sin(t * 2.4 + i * 2.3));
    ctx.fillStyle = '#fff'; circle(ctx, x, y, 1.8 + R() * 3.4); ctx.fill();
    if (i % 17 === 0) sparkle(ctx, x, y, 15 + R() * 12, .8);
  }
  ctx.globalAlpha = 1;
  applyCam(ctx, cam, 1);
}

// gelas penampung sisa 1/4 hari
function drawQuarterGlass(ctx, x, y, s, fillK, label) {
  ctx.save(); ctx.translate(x, y);
  path(ctx, [[-s * .42, -s * .62], [s * .42, -s * .62], [s * .34, s * .55], [-s * .34, s * .55]]);
  fillStroke(ctx, 'rgba(215,238,250,.75)', 6);
  if (fillK > 0) {
    ctx.save();
    path(ctx, [[-s * .42, -s * .62], [s * .42, -s * .62], [s * .34, s * .55], [-s * .34, s * .55]]); ctx.clip();
    const top = lerp(s * .55, -s * .5, clamp(fillK));
    ctx.fillStyle = '#f2a52a'; ctx.fillRect(-s * .5, top, s, s * .6);
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-s * .5, top, s, 7);
    ctx.restore();
  }
  // garis takaran seperempat
  for (let i = 1; i <= 3; i++) {
    const ly = lerp(s * .55, -s * .5, i / 4);
    line(ctx, s * .18, ly, s * .38, ly, 4, 'rgba(40,60,90,.6)');
  }
  if (label) text(ctx, label, 0, s * .82, s * .3, '#fff', INK, 7);
  ctx.restore();
}

// bendera START
function drawFlagStart(ctx, x, y, s, wave = 0) {
  ctx.save(); ctx.translate(x, y);
  line(ctx, 0, 0, 0, -s * 1.7, 11, '#8a5428');
  circle(ctx, 0, -s * 1.74, 13); fillStroke(ctx, '#f2c230', 4);
  const w = Math.sin(wave * 6) * s * .07;
  ctx.beginPath();
  ctx.moveTo(0, -s * 1.68);
  ctx.quadraticCurveTo(s * .55, -s * 1.78 + w, s * 1.12, -s * 1.58 + w * 1.6);
  ctx.quadraticCurveTo(s * .55, -s * 1.34 + w, 0, -s * 1.24);
  ctx.closePath(); fillStroke(ctx, '#e0392f', 6);
  text(ctx, 'START', s * .52, -s * 1.47 + w * .8, s * .27, '#fff', INK, 0);
  ctx.restore();
}

// kue ulang tahun + lilin (flameK; confused = lilin miring + tanda tanya)
function drawCake(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y);
  ellipse(ctx, 0, s * .34, s * .95, s * .16); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ellipse(ctx, 0, s * .26, s * .92, s * .2); fillStroke(ctx, '#dfe7ee', 6);
  rrect(ctx, -s * .72, -s * .34, s * 1.44, s * .6, 18); fillStroke(ctx, '#e8707a', 7);
  ctx.save(); rrect(ctx, -s * .72, -s * .34, s * 1.44, s * .6, 18); ctx.clip();
  ctx.fillStyle = '#fff3e0';
  for (let i = 0; i < 7; i++) { circle(ctx, -s * .62 + i * s * .21, -s * .3, s * .11); ctx.fill(); }
  ctx.fillStyle = 'rgba(120,30,50,.22)'; ctx.fillRect(s * .3, -s * .4, s * .45, s * .7);
  ctx.restore();
  rrect(ctx, -s * .52, -s * .78, s * 1.04, s * .46, 16); fillStroke(ctx, '#f6c177', 7);
  ctx.save(); rrect(ctx, -s * .52, -s * .78, s * 1.04, s * .46, 16); ctx.clip();
  ctx.fillStyle = '#fff3e0';
  for (let i = 0; i < 5; i++) { circle(ctx, -s * .42 + i * s * .21, -s * .74, s * .1); ctx.fill(); }
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    circle(ctx, -s * .45 + i * s * .18, -s * .86, s * .07); fillStroke(ctx, '#e0392f', 4);
  }
  // lilin
  const tilt = o.confused ? Math.sin(t * 7) * .16 : 0;
  ctx.save(); ctx.translate(0, -s * .8); ctx.rotate(tilt);
  rrect(ctx, -s * .07, -s * .52, s * .14, s * .52, 6); fillStroke(ctx, '#4db2f0', 5);
  ctx.save(); rrect(ctx, -s * .07, -s * .52, s * .14, s * .52, 6); ctx.clip();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = s * .045;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-s * .1, -s * .5 + i * s * .14); ctx.lineTo(s * .1, -s * .42 + i * s * .14); ctx.stroke(); }
  ctx.restore();
  const fk = o.flameK != null ? o.flameK : 1;
  if (fk > 0) {
    const fh = s * .34 * fk * (1 + Math.sin(t * 15) * .1);
    ctx.beginPath();
    ctx.moveTo(-s * .09, -s * .54);
    ctx.quadraticCurveTo(-s * .1, -s * .54 - fh * .6, Math.sin(t * 11) * s * .03, -s * .54 - fh);
    ctx.quadraticCurveTo(s * .1, -s * .54 - fh * .6, s * .09, -s * .54);
    ctx.closePath(); fillStroke(ctx, '#f2a52a', 4);
    ellipse(ctx, 0, -s * .6, s * .045, fh * .3); ctx.fillStyle = '#fff3cf'; ctx.fill();
  } else if (o.smoke) {
    ctx.strokeStyle = 'rgba(120,120,135,.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -s * .56);
    ctx.quadraticCurveTo(s * .16, -s * .78, -s * .05, -s * 1.0);
    ctx.quadraticCurveTo(-s * .2, -s * 1.16, s * .02, -s * 1.34); ctx.stroke();
  }
  ctx.restore();
  if (o.confused) {
    const bob = Math.sin(t * 5) * 8;
    text(ctx, '?', -s * .55, -s * 1.45 + bob, s * .5, '#ffd23a', INK, 10);
    text(ctx, '?', s * .6, -s * 1.3 - bob, s * .4, '#4db2f0', INK, 9);
  }
  ctx.restore();
}
