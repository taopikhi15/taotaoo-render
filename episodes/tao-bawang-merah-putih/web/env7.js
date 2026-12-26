// ---------- episode Bawang Merah Bawang Putih mini: labu dongeng ----------
// Labu terkunci: oranye bergaris, tangkai hijau. Kecil vs gede kontras jelas.
function drawPumpkin(ctx, x, y, s, o = {}) {
  const crack = o.crack || 0, glow = o.glow || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 118, 165, 28); ctx.fillStyle = 'rgba(40,20,30,.24)'; ctx.fill();
  if (glow > 0) {
    const g = ctx.createRadialGradient(0, -20, 10, 0, -20, 300);
    g.addColorStop(0, `rgba(255,220,90,${.75 * glow})`); g.addColorStop(1, 'rgba(255,220,90,0)');
    ctx.fillStyle = g; ctx.fillRect(-310, -330, 620, 620);
  }
  const body = () => { ctx.beginPath(); ctx.ellipse(0, 0, 168, 128, 0, 0, TAU); };
  body(); fillStroke(ctx, '#f07f1e', 9);
  ctx.save(); body(); ctx.clip();
  ctx.strokeStyle = 'rgba(160,70,10,.55)'; ctx.lineWidth = 7;
  for (const a of [-120, -72, -30, 30, 72, 120]) {
    ctx.beginPath(); ctx.moveTo(a * .35, -126); ctx.quadraticCurveTo(a * 1.25, 0, a * .35, 126); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(-170, -128, 340, 52);
  ctx.fillStyle = 'rgba(120,40,0,.18)'; ctx.fillRect(80, -128, 100, 260);
  ctx.restore(); body(); fillStroke(ctx, null, 9);
  // tangkai + daun
  ctx.beginPath(); ctx.moveTo(-16, -118); ctx.quadraticCurveTo(-6, -168, 30, -182);
  ctx.lineWidth = 26; ctx.strokeStyle = '#3f7d36'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-16, -118); ctx.quadraticCurveTo(-6, -168, 30, -182);
  ctx.lineWidth = 26; ctx.strokeStyle = INK; ctx.globalAlpha = 0; ctx.stroke(); ctx.globalAlpha = 1;
  ellipse(ctx, 74, -148, 52, 24, -.45); fillStroke(ctx, '#4da34a', 6);
  if (crack > 0) {
    ctx.save(); ctx.globalAlpha = clamp(crack);
    ctx.beginPath();
    ctx.moveTo(-70, -60); ctx.lineTo(-28, -18); ctx.lineTo(-58, 22); ctx.lineTo(-6, 58); ctx.lineTo(-30, 96);
    ctx.lineWidth = 13; ctx.strokeStyle = '#fff3b0'; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = '#8a4a10'; ctx.stroke();
    ctx.restore();
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU + .4;
      sparkle(ctx, Math.cos(a) * 190, Math.sin(a) * 140 - 10, 20 + (i % 3) * 7, crack);
    }
  }
  ctx.restore();
}
function drawJewels(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const gems = [['#ff5a7a', -95, 26], ['#3ec6e0', -34, -6], ['#ffd23a', 30, 20], ['#9b6bff', 92, 30], ['#5ad97a', 0, 52]];
  for (const [col, gx, gy] of gems) {
    ctx.save(); ctx.translate(gx, gy + Math.sin(t * 3 + gx) * 5); ctx.rotate(.2);
    path(ctx, [[0, -42], [34, -8], [0, 46], [-34, -8]]); fillStroke(ctx, col, 6);
    path(ctx, [[0, -42], [34, -8], [-34, -8]]); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
    line(ctx, -34, -8, 34, -8, 4, 'rgba(255,255,255,.7)');
    ctx.restore();
  }
  for (const [cx, cy] of [[-70, 66], [6, 78], [76, 68], [-8, 40]]) {
    circle(ctx, cx, cy, 25); fillStroke(ctx, '#f2c230', 6);
    circle(ctx, cx, cy, 15); ctx.lineWidth = 4; ctx.strokeStyle = '#b8860b'; ctx.stroke();
    text(ctx, 'Rp', cx, cy + 2, 21, '#8a5f00', null, 0);
  }
  for (let i = 0; i < 7; i++) sparkle(ctx, -130 + i * 44, -70 + (i % 3) * 34, 17, .9);
  ctx.restore();
}
// lebah kartun imut, tanpa sengat menakutkan
function drawBee(ctx, x, y, s, t, flip = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 11 + x) * 9); ctx.scale(flip * s, s);
  const flap = Math.sin(t * 42 + x) * .55;
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 12, -30); ctx.rotate(sd * (-.6 + flap * sd));
    ellipse(ctx, sd * 30, -12, 36, 17, sd * -.4); fillStroke(ctx, 'rgba(210,240,255,.85)', 4); ctx.restore();
  }
  ellipse(ctx, 0, 0, 52, 40); fillStroke(ctx, '#ffd23a', 6);
  ctx.save(); ellipse(ctx, 0, 0, 52, 40); ctx.clip();
  ctx.fillStyle = '#33302e';
  ctx.fillRect(-34, -44, 17, 88); ctx.fillRect(2, -44, 17, 88);
  ctx.restore(); ellipse(ctx, 0, 0, 52, 40); fillStroke(ctx, null, 6);
  circle(ctx, 34, -8, 9); fillStroke(ctx, '#fff', 4);
  circle(ctx, 37, -8, 4.5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(40, 8, 9, .4, 2.3); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, 22, 8, 8, 5.5); ctx.fillStyle = 'rgba(240,110,110,.55)'; ctx.fill();
  ctx.restore();
}
// ular kartun imut hijau, lidah kecil, tanpa taring
function drawSnakeCartoon(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-120, 44);
  ctx.quadraticCurveTo(-60, 44 + Math.sin(t * 5) * 10, -34, 6);
  ctx.quadraticCurveTo(-12, -30, 26, -22 + Math.sin(t * 5 + 1) * 8);
  ctx.quadraticCurveTo(64, -14, 78, -58);
  ctx.lineWidth = 52; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-120, 44);
  ctx.quadraticCurveTo(-60, 44 + Math.sin(t * 5) * 10, -34, 6);
  ctx.quadraticCurveTo(-12, -30, 26, -22 + Math.sin(t * 5 + 1) * 8);
  ctx.quadraticCurveTo(64, -14, 78, -58);
  ctx.lineWidth = 42; ctx.strokeStyle = '#1f9d74'; ctx.stroke();
  ctx.lineWidth = 13; ctx.strokeStyle = '#ffd23a'; ctx.setLineDash([16, 22]);
  ctx.beginPath(); ctx.moveTo(-116, 40); ctx.quadraticCurveTo(-58, 38, -32, 2); ctx.quadraticCurveTo(-10, -28, 28, -20); ctx.stroke();
  ctx.setLineDash([]);
  ellipse(ctx, -96, 46, 52, 22); fillStroke(ctx, '#178a63', 6);
  ellipse(ctx, -30, 50, 46, 20); fillStroke(ctx, '#1f9d74', 6);
  // kepala
  circle(ctx, 86, -72, 38); fillStroke(ctx, '#1f9d74', 6);
  ellipse(ctx, 106, -56, 26, 18); fillStroke(ctx, '#a8e08a', 5);
  for (const ex of [72, 100]) {
    circle(ctx, ex, -88, 10.5); fillStroke(ctx, '#fff', 4);
    circle(ctx, ex + 3, -88, 5); ctx.fillStyle = INK; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(104, -60, 12, .3, 2.1); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  const tongue = .6 + .4 * Math.sin(t * 7);
  line(ctx, 128, -52, 128 + 26 * tongue, -46, 6, '#ff5a7a');
  line(ctx, 128 + 26 * tongue, -46, 140 + 26 * tongue, -56, 5, '#ff5a7a');
  line(ctx, 128 + 26 * tongue, -46, 142 + 26 * tongue, -38, 5, '#ff5a7a');
  ellipse(ctx, 66, -58, 10, 7); ctx.fillStyle = 'rgba(240,110,110,.5)'; ctx.fill();
  ctx.restore();
}
// bingkai gelembung cerita dongeng
function storyBubble(ctx, t, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k);
  const R = rng(61); ctx.fillStyle = 'rgba(255,240,200,.9)';
  for (let i = 0; i < 30; i++) {
    const x = 40 + R() * 1000, y = 180 + R() * 1380, r = 6 + R() * 16;
    const yy = y - ((t * 36 + i * 53) % 160);
    circle(ctx, x, yy, r); ctx.globalAlpha = clamp(k) * .5; ctx.fill();
    circle(ctx, x - r * .3, yy - r * .3, r * .32); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.fill();
    ctx.fillStyle = 'rgba(255,240,200,.9)';
  }
  ctx.restore();
}
function drawKerudung(ctx, x, y, s, col = '#7a4bc4') {
  // (x,y) pusat kepala tokoh s; kerudung nenek dengan lubang wajah (evenodd)
  const hr = .19 * s;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, -hr * .1, hr * 1.16, Math.PI * .92, Math.PI * 2.08);
  ctx.quadraticCurveTo(hr * 1.22, hr * .8, hr * .66, hr * 1.34);
  ctx.lineTo(-hr * .66, hr * 1.34);
  ctx.quadraticCurveTo(-hr * 1.22, hr * .8, -hr * 1.13, -hr * .24);
  ctx.closePath();
  ctx.ellipse(0, hr * .02, hr * .8, hr * .94, 0, 0, TAU, true);
  ctx.fillStyle = col; ctx.fill('evenodd');
  ctx.beginPath();
  ctx.arc(0, -hr * .1, hr * 1.16, Math.PI * .92, Math.PI * 2.08);
  ctx.quadraticCurveTo(hr * 1.22, hr * .8, hr * .66, hr * 1.34);
  ctx.lineTo(-hr * .66, hr * 1.34);
  ctx.quadraticCurveTo(-hr * 1.22, hr * .8, -hr * 1.13, -hr * .24);
  ctx.closePath();
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, hr * .02, hr * .8, hr * .94, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.stroke();
  ctx.restore();
}
