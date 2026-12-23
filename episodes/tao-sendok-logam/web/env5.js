// ---------- props episode gelembung sabun pelangi ----------
// gelembung iridescent: pita warna pelangi berputar pelan (interferensi selaput)
// o: {alpha, thin (0..1 bagian atas menipis/memudar), wobble}
function drawBubble(ctx, x, y, r, t, o = {}) {
  const a = o.alpha == null ? 1 : o.alpha;
  if (a <= 0 || r < 4) return;
  const wob = o.wobble == null ? 1 : o.wobble;
  const rx = r * (1 + Math.sin(t * 3.1) * .022 * wob), ry = r * (1 - Math.sin(t * 3.1) * .022 * wob);
  ctx.save(); ctx.globalAlpha = a;
  // bayangan lembut di bawah (hanya bila o.shadowY diberi)
  if (o.shadowY) { ellipse(ctx, x, o.shadowY, rx * .72, rx * .13); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill(); }
  ctx.save();
  ellipse(ctx, x, y, rx, ry); ctx.clip();
  // dasar transparan kebiruan
  const g = ctx.createRadialGradient(x - rx * .35, y - ry * .4, rx * .1, x, y, rx * 1.15);
  g.addColorStop(0, 'rgba(255,255,255,.34)');
  g.addColorStop(.55, 'rgba(190,230,255,.10)');
  g.addColorStop(1, 'rgba(150,200,255,.20)');
  ctx.fillStyle = g; ctx.fillRect(x - rx, y - ry, rx * 2, ry * 2);
  // pita pelangi: busur-busur hue bergeser mengikuti waktu (tebal selaput berubah)
  ctx.lineCap = 'round';
  const bands = 7;
  for (let i = 0; i < bands; i++) {
    const hue = (t * 36 + i * 52) % 360;
    const rr = rx * (.34 + i * .105);
    const a0 = t * .35 + i * .85, a1 = a0 + 2.5 + (i % 3) * .5;
    ctx.beginPath(); ctx.ellipse(x, y, rr, rr * ry / rx, 0, a0, a1);
    ctx.lineWidth = rx * .085;
    ctx.strokeStyle = `hsla(${hue},95%,68%,${o.bandAlpha == null ? .5 : o.bandAlpha})`;
    ctx.stroke();
  }
  // kilau utama + kilau kecil
  ctx.save(); ctx.translate(x - rx * .42, y - ry * .46); ctx.rotate(-.6);
  ellipse(ctx, 0, 0, rx * .30, rx * .13); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); ctx.restore();
  circle(ctx, x + rx * .48, y + ry * .52, rx * .07); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  circle(ctx, x - rx * .58, y + ry * .30, rx * .045); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
  // bagian atas menipis: warna memudar jadi pucat keperakan
  if (o.thin > 0) {
    const tg = ctx.createLinearGradient(0, y - ry, 0, y - ry * .1);
    tg.addColorStop(0, `rgba(235,242,248,${.82 * o.thin})`);
    tg.addColorStop(1, 'rgba(235,242,248,0)');
    ctx.fillStyle = tg; ctx.fillRect(x - rx, y - ry, rx * 2, ry * 1.05);
  }
  ctx.restore();
  // rim
  ellipse(ctx, x, y, rx, ry); ctx.lineWidth = Math.max(3, r * .022);
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
  ellipse(ctx, x, y, rx + 2, ry + 2); ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(70,110,160,.45)'; ctx.stroke();
  ctx.restore();
}
// ledakan pop: cincin + tetesan radial, k 0..1
function drawPop(ctx, x, y, r, k, seed = 5) {
  if (k <= 0 || k >= 1) return;
  const R = rng(seed);
  ctx.save(); ctx.globalAlpha = 1 - k;
  ctx.beginPath(); ctx.arc(x, y, r * (.35 + k * .95), 0, TAU);
  ctx.lineWidth = 7 * (1 - k) + 2; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke();
  for (let i = 0; i < 16; i++) {
    const ang = i / 16 * TAU + R() * .3;
    const d = r * (.45 + k * (0.75 + R() * .55));
    const dx = x + Math.cos(ang) * d, dy = y + Math.sin(ang) * d + k * k * 46;
    const dr = (5 + R() * 9) * (1 - k * .55);
    circle(ctx, dx, dy, dr); ctx.fillStyle = `hsla(${(i * 47) % 360},90%,72%,.9)`; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(70,110,160,.6)'; ctx.stroke();
  }
  // garis kejut
  ctx.strokeStyle = '#ffd23a'; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const ang = i / 8 * TAU + .4;
    const d0 = r * (.55 + k * .5), d1 = d0 + 34 * (1 - k);
    line(ctx, x + Math.cos(ang) * d0, y + Math.sin(ang) * d0, x + Math.cos(ang) * d1, y + Math.sin(ang) * d1, 8, '#ffd23a');
  }
  ctx.restore();
}
// baskom cuci plastik + busa sabun + baju; (x,y)=tengah dasar
function drawBasin(ctx, x, y, s, t, o = {}) {
  const w = s, h = s * .52;
  ellipse(ctx, x, y + 14, w * .56, 20); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y - h);
    ctx.quadraticCurveTo(x - w * .46, y - h * .25, x - w * .34, y);
    ctx.lineTo(x + w * .34, y);
    ctx.quadraticCurveTo(x + w * .46, y - h * .25, x + w / 2, y - h);
    ctx.closePath();
  };
  body(); ctx.fillStyle = o.col || '#e0392f'; ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(x - w * .48, y - h, w * .2, h);
  ctx.fillStyle = 'rgba(60,5,20,.22)'; ctx.fillRect(x + w * .24, y - h, w * .3, h);
  // garis-garis baskom
  ctx.strokeStyle = 'rgba(0,0,0,.16)'; ctx.lineWidth = 5;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath(); ctx.ellipse(x, y - h + i * h * .24, w * (.5 - i * .035), h * .16, 0, .15 * Math.PI, .85 * Math.PI); ctx.stroke();
  }
  ctx.restore();
  body(); fillStroke(ctx, null, 7);
  // bibir baskom
  ellipse(ctx, x, y - h, w / 2, h * .17); fillStroke(ctx, o.rim || '#ff6a5a', 7);
  // air sabun + busa
  ellipse(ctx, x, y - h, w * .455, h * .145); ctx.fillStyle = '#bfe9f7'; ctx.fill();
  const R = rng(23);
  for (let i = 0; i < 26; i++) {
    const fx = x + (R() - .5) * w * .82;
    const fy = y - h + (R() - .5) * h * .2 - 4 - Math.sin(t * 2 + i * 1.7) * 2.5;
    const fr = 12 + R() * 30;
    circle(ctx, fx, fy, fr); ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,180,220,.55)'; ctx.stroke();
    circle(ctx, fx - fr * .3, fy - fr * .3, fr * .28); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
  }
  // baju basah menjuntai di bibir
  if (o.cloth !== false) {
    ctx.save(); ctx.translate(x - w * .30, y - h - 6); ctx.rotate(.06 + Math.sin(t * 1.6) * .02);
    const cl = () => {
      ctx.beginPath(); ctx.moveTo(-58, 0); ctx.quadraticCurveTo(0, -26, 58, 0);
      ctx.lineTo(48, 118); ctx.quadraticCurveTo(24, 100, 6, 122); ctx.quadraticCurveTo(-22, 102, -44, 120);
      ctx.closePath();
    };
    cl(); fillStroke(ctx, '#2f9e8f', 6);
    ctx.save(); cl(); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-58, 26, 116, 16); ctx.fillRect(-58, 66, 116, 16);
    ctx.fillStyle = 'rgba(0,60,50,.2)'; ctx.fillRect(22, -26, 40, 150);
    ctx.restore(); cl(); fillStroke(ctx, null, 6);
    ctx.restore();
  }
  return { topY: y - h };
}
// sumur kampung sederhana di latar kanan/kiri; (x,y)=tengah dasar
function drawWell(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 12, 190, 24); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  // dinding sumur bata
  const wall = () => { ctx.beginPath(); ctx.moveTo(-160, -190); ctx.lineTo(-138, 0); ctx.lineTo(138, 0); ctx.lineTo(160, -190); ctx.closePath(); };
  wall(); ctx.fillStyle = '#b9b3a8'; ctx.fill();
  ctx.save(); wall(); ctx.clip();
  for (let r = 0; r < 5; r++) for (let cix = -3; cix < 4; cix++) {
    rrect(ctx, cix * 92 + (r % 2) * 46 - 44, -190 + r * 40, 86, 34, 5);
    ctx.fillStyle = (r + cix) % 2 ? '#c9c2b4' : '#a89f8e'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(80,70,55,.5)'; ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-160, -190, 70, 190);
  ctx.fillStyle = 'rgba(40,35,25,.2)'; ctx.fillRect(90, -190, 80, 190);
  ctx.restore(); wall(); fillStroke(ctx, null, 7);
  ellipse(ctx, 0, -190, 160, 34); fillStroke(ctx, '#8f8674', 7);
  ellipse(ctx, 0, -190, 128, 25); ctx.fillStyle = '#17323e'; ctx.fill();
  ellipse(ctx, -30, -196, 52, 9); ctx.fillStyle = 'rgba(140,220,245,.5)'; ctx.fill();
  // tiang + katrol + tali + ember
  for (const sd of [-1, 1]) { rrect(ctx, sd * 150 - 13, -520, 26, 340, 9); fillStroke(ctx, '#8a5a2e', 6); }
  rrect(ctx, -185, -548, 370, 30, 13); fillStroke(ctx, '#a06a38', 6);
  circle(ctx, 0, -500, 34); fillStroke(ctx, '#5d6672', 6);
  circle(ctx, 0, -500, 12); fillStroke(ctx, '#e8c04a', 4);
  const sway = Math.sin(t * 1.4) * 8;
  line(ctx, 0, -500, sway, -318, 6, '#6b4a26');
  ctx.save(); ctx.translate(sway, -318);
  path(ctx, [[-52, 0], [52, 0], [40, 78], [-40, 78]]); fillStroke(ctx, '#2f63c9', 6);
  ellipse(ctx, 0, 0, 52, 12); fillStroke(ctx, '#bfe6f8', 5);
  ctx.restore();
  ctx.restore();
}
// panel sains (cross-section): latar gelap kontras
function sciencePanel(ctx, t, hue = 200, dark = false) {
  drawSky(ctx, '#173a52', '#2e6b8a', -300, 900);
  const R = rng(41);
  ctx.save();
  for (let i = 0; i < 40; i++) { // partikel latar pelan
    const px = R() * 1080, py = (R() * 1920 + t * (14 + R() * 22)) % 1920;
    circle(ctx, px, py, 3 + R() * 6); ctx.fillStyle = `hsla(${hue},80%,82%,.20)`; ctx.fill();
  }
  ctx.restore();
  rrect(ctx, 70, 420, 940, 1010, 34);
  const g = ctx.createLinearGradient(0, 420, 0, 1430);
  if (dark) { g.addColorStop(0, '#2e6284'); g.addColorStop(1, '#173a52'); }
  else { g.addColorStop(0, '#eaf7fd'); g.addColorStop(1, '#c4e6f5'); }
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); rrect(ctx, 70, 420, 940, 1010, 34); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(70, 420, 940, 90);
  ctx.restore();
  rrect(ctx, 70, 420, 940, 1010, 34); fillStroke(ctx, null, 9);
}
// molekul air: bola biru + dua bola putih kecil
function waterMol(ctx, x, y, r, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  circle(ctx, -r * .72, -r * .62, r * .46); fillStroke(ctx, '#ffffff', 4);
  circle(ctx, r * .72, -r * .62, r * .46); fillStroke(ctx, '#ffffff', 4);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#2f8fd0', 5);
  circle(ctx, -r * .32, -r * .34, r * .3); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
}
// molekul sabun (surfaktan): kepala oranye suka air + ekor zigzag takut air
function soapMol(ctx, x, y, r, ang = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); ctx.moveTo(0, r * .5);
  const seg = 4, len = r * 2.3;
  for (let i = 1; i <= seg; i++) ctx.lineTo((i % 2 ? 1 : -1) * r * .34, r * .5 + len * i / seg);
  ctx.lineWidth = r * .34; ctx.strokeStyle = '#f2b52a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.lineWidth = r * .13; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
  circle(ctx, 0, 0, r); fillStroke(ctx, '#f2762e', 5);
  circle(ctx, -r * .32, -r * .34, r * .3); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  ctx.restore();
}
// tongkat lingkaran kawat peniup gelembung; (x,y)=tengah lingkaran, ang arah gagang
function drawWand(ctx, x, y, r, ang = .8) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  rrect(ctx, -9, r * .7, 18, r * 1.7, 8); fillStroke(ctx, '#e0392f', 5);
  ctx.restore();
  circle(ctx, x, y, r); ctx.lineWidth = 11; ctx.strokeStyle = '#7d8794'; ctx.stroke();
  circle(ctx, x, y, r); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
}
// tetes air kecil beterbangan (tangan basah / cipratan)
function droplets(ctx, x, y, n, t, spread = 90, seed = 7) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) {
    const k = (t * .9 + R()) % 1;
    const dx = x + (R() - .5) * spread * 2, dy = y - k * 70 + R() * 30;
    sweat(ctx, dx, dy, 11 + R() * 9, (1 - k) * .9);
  }
}
