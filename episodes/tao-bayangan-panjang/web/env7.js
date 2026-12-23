// ---------- props episode bayangan panjang (Tao vs Pak Darman) ----------
// halaman kampung dengan posisi matahari bebas: pagi rendah, siang tinggi, sore rendah
function yardBG(ctx, t, cam, o = {}) {
  const sky = o.sky || ['#45a8ec', '#d8f3e2'];
  applyCam(ctx, cam, .08); drawSky(ctx, sky[0], sky[1], -300, 1150);
  applyCam(ctx, cam, .1);
  if (o.sun) drawSun(ctx, o.sun[0], o.sun[1], o.sunR || 74, t, o.sunPower == null ? .95 : o.sunPower);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 180 + t * 5, 240, 100, 1, .95); drawCloud(ctx, 760 + t * 4, 150, 76, 2, .95);
  drawCloud(ctx, 1090 + t * 5, 450, 60, 3, .85); drawCloud(ctx, -80 + t * 4, 540, 68, 4, .85);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 760, 420, 980); ctx.quadraticCurveTo(820, 800, 1250, 960);
  ctx.quadraticCurveTo(1550, 850, 1800, 1020); ctx.lineTo(1800, 1200); ctx.lineTo(-700, 1200); ctx.closePath();
  ctx.fillStyle = o.hill || '#7cc47a'; ctx.fill();
  applyCam(ctx, cam, 1);
  const gy = o.groundY || 1240;
  const g = ctx.createLinearGradient(0, gy, 0, 2400);
  const gr = o.grass || ['#69b854', '#57a047', '#3f7d36'];
  g.addColorStop(0, gr[0]); g.addColorStop(.35, gr[1]); g.addColorStop(1, gr[2]);
  ctx.fillStyle = g; ctx.fillRect(-900, gy, 2900, 1500);
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 660, 215, 0, 0, TAU); ctx.fillStyle = o.dirt || '#c9a068'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 660, 215, 0, 0, TAU); ctx.strokeStyle = 'rgba(120,80,40,.35)'; ctx.lineWidth = 6; ctx.stroke();
  const R = rng(31);
  ctx.strokeStyle = 'rgba(30,90,35,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x = -500 + R() * 2100, y = gy + 30 + R() * 950, s = .5 + (y - gy) / 700;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 18 * s, x + 10 * s, y - 26 * s);
    ctx.moveTo(x + 8 * s, y); ctx.quadraticCurveTo(x + 8 * s, y - 14 * s, x + 16 * s, y - 20 * s); ctx.stroke();
  }
  if (o.house !== false) drawHouse(ctx, -60, gy + 40, 1.05, t);
  drawBambooFence(ctx, 760, gy + 30, 820, 250);
  drawBanana(ctx, 1010, gy + 60, 1.15, t);
  drawPalm(ctx, 1180, gy + 20, 1.0, t);
  if (o.tint) darkness(ctx, o.tint, o.tintCol || '#2a1408');
}
// bayangan orang memanjang di tanah: dari kaki (x,y) ke ujung (tx,ty)
function longShadow(ctx, x, y, tx, ty, w = 92, a = .42) {
  const dx = tx - x, dy = ty - y, len = Math.hypot(dx, dy) || 1;
  const px = -dy / len, py = dx / len;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#26324e';
  // badan bayangan meruncing ke ujung
  ctx.beginPath();
  ctx.moveTo(x + px * w * .5, y + py * w * .5);
  ctx.quadraticCurveTo(x + dx * .55 + px * w * .34, y + dy * .55 + py * w * .34, tx + px * w * .2, ty + py * w * .2);
  ctx.lineTo(tx - px * w * .2, ty - py * w * .2);
  ctx.quadraticCurveTo(x + dx * .55 - px * w * .34, y + dy * .55 - py * w * .34, x - px * w * .5, y - py * w * .5);
  ctx.closePath(); ctx.fill();
  // kepala bayangan di ujung + lengan kecil
  ellipse(ctx, tx, ty, w * .42, w * .26, Math.atan2(dy, dx)); ctx.fill();
  ctx.strokeStyle = '#26324e'; ctx.lineCap = 'round';
  ctx.lineWidth = w * .16;
  ctx.beginPath(); ctx.moveTo(x + dx * .68, y + dy * .68);
  ctx.lineTo(x + dx * .68 + px * w * .85 + dx / len * w * .3, y + dy * .68 + py * w * .85 + dy / len * w * .3); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + dx * .68, y + dy * .68);
  ctx.lineTo(x + dx * .68 - px * w * .85 + dx / len * w * .3, y + dy * .68 - py * w * .85 + dy / len * w * .3); ctx.stroke();
  ctx.restore();
}
// garis cahaya putus-putus dari matahari lewat kepala sampai ujung bayangan
function lightRay(ctx, x0, y0, x1, y1, t, col = 'rgba(255,214,64,.95)', wdt = 9) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.lineCap = 'round';
  ctx.setLineDash([26, 20]); ctx.lineDashOffset = -t * 130;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  // panah kecil di ujung
  const a = Math.atan2(y1 - y0, x1 - x0);
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - Math.cos(a - .42) * 34, y1 - Math.sin(a - .42) * 34);
  ctx.lineTo(x1 - Math.cos(a + .42) * 34, y1 - Math.sin(a + .42) * 34);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
// segitiga cahaya: kepala - kaki - ujung bayangan
function lightTriangle(ctx, hx, hy, fx, fy, tx, ty, t, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k);
  path(ctx, [[hx, hy], [fx, fy], [tx, ty]]);
  ctx.fillStyle = 'rgba(255,214,64,.20)'; ctx.fill();
  ctx.strokeStyle = '#f2a81d'; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  ctx.setLineDash([24, 16]); ctx.lineDashOffset = -t * 90;
  ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.lineTo(fx, fy); ctx.stroke();
  ctx.setLineDash([]);
  line(ctx, hx, hy, fx, fy, 7, 'rgba(242,168,29,.75)');
  for (const [x, y] of [[hx, hy], [fx, fy], [tx, ty]]) { circle(ctx, x, y, 15); fillStroke(ctx, '#ffd23a', 6); }
  ctx.restore();
}
// busur perjalanan matahari pagi-siang-sore + ikon matahari kecil
function sunArc(ctx, t, prog = -1) {
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 7; ctx.setLineDash([18, 16]);
  ctx.lineDashOffset = -t * 60;
  ctx.beginPath(); ctx.arc(540, 1080, 620, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  ctx.setLineDash([]);
  const spots = [[150, 880], [540, 460], [930, 880]];
  spots.forEach(([x, y], i) => {
    const on = prog < 0 || Math.abs(prog - i) < .5;
    ctx.globalAlpha = on ? 1 : .45;
    drawSun(ctx, x, y, 52, t, .8);
  });
  ctx.restore();
}
// jam dinding sederhana penanda pagi/siang/sore (h = jam)
function clockBadge(ctx, x, y, h, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); const sc = .6 + .4 * backOut(clamp(k)); ctx.scale(sc, sc);
  circle(ctx, 0, 0, 74); fillStroke(ctx, '#ffffff', 8);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(ctx, Math.sin(a) * 56, -Math.cos(a) * 56, Math.sin(a) * 66, -Math.cos(a) * 66, 5, INK);
  }
  const ha = (h % 12) / 12 * TAU;
  line(ctx, 0, 0, Math.sin(ha) * 38, -Math.cos(ha) * 38, 10, INK);
  line(ctx, 0, 0, 0, -54, 7, '#e0392f');
  circle(ctx, 0, 0, 9); fillStroke(ctx, '#e0392f', 4);
  ctx.restore();
}
// zzz melayang (bayangan dikira capek/tidur)
function zzzFloat(ctx, x, y, t, s = 54) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const k = (t * .4 + i / 3) % 1;
    ctx.globalAlpha = .9 * (1 - k * .65);
    text(ctx, 'z', x + k * 70, y - k * 95, s * (.7 + k * .6), '#bfe3ff', INK, 7);
  }
  ctx.restore();
}
