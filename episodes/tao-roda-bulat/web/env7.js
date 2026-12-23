// ---------- props episode roda bulat: roda kotak/segitiga/bulat, gerobak, sepeda ----------
// r = jarak poros ke sudut/tepi terjauh. axleH = tinggi poros dari tanah saat
// roda menyentuh tanah pada rotasi rot (kotak/segitiga berubah, bulat tetap r).
function wheelPts(shape, r, rot) {
  const n = shape === 'square' ? 4 : shape === 'triangle' ? 3 : 0;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = rot + i / n * TAU + (shape === 'square' ? Math.PI / 4 : -Math.PI / 2);
    pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  return pts;
}
function axleH(shape, r, rot) {
  if (shape === 'circle') return r;
  return Math.max(...wheelPts(shape, r, rot).map(p => p[1]));
}
function drawWheel(ctx, x, y, r, shape, rot, col = '#8a5a2b', o = {}) {
  ctx.save(); ctx.translate(x, y);
  const tire = o.tire || '#3a3438';
  if (shape === 'circle') {
    circle(ctx, 0, 0, r); fillStroke(ctx, col, Math.max(7, r * .07));
    circle(ctx, 0, 0, r); ctx.lineWidth = r * .16; ctx.strokeStyle = tire; ctx.stroke();
    circle(ctx, 0, 0, r * .78); ctx.lineWidth = r * .05; ctx.strokeStyle = 'rgba(255,244,214,.85)'; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = rot + i / 6 * TAU;
      line(ctx, 0, 0, Math.cos(a) * r * .8, Math.sin(a) * r * .8, Math.max(6, r * .055), '#f3e3bd');
    }
  } else {
    const pts = wheelPts(shape, r, rot);
    path(ctx, pts); fillStroke(ctx, col, Math.max(7, r * .07));
    path(ctx, pts); ctx.lineWidth = r * .15; ctx.strokeStyle = tire; ctx.lineJoin = 'round'; ctx.stroke();
    const inner = pts.map(p => [p[0] * .72, p[1] * .72]);
    path(ctx, inner); ctx.lineWidth = r * .045; ctx.strokeStyle = 'rgba(255,244,214,.8)'; ctx.stroke();
    for (const p of pts) line(ctx, 0, 0, p[0] * .82, p[1] * .82, Math.max(6, r * .055), '#f3e3bd');
  }
  // poros
  circle(ctx, 0, 0, Math.max(13, r * .14)); fillStroke(ctx, '#e0392f', Math.max(5, r * .04));
  circle(ctx, 0, 0, Math.max(5, r * .05)); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
// jalan tanah di groundY, garis putus bergerak (kecepatan px/detik, arah ke kiri)
function drawRoad(ctx, groundY, t, speed = 260) {
  ctx.save();
  const g = ctx.createLinearGradient(0, groundY - 26, 0, groundY + 240);
  g.addColorStop(0, '#d9b078'); g.addColorStop(1, '#b98a52');
  ctx.fillStyle = g; ctx.fillRect(-300, groundY - 14, 1680, 300);
  line(ctx, -300, groundY, 1380, groundY, 8, 'rgba(90,55,25,.55)');
  ctx.fillStyle = 'rgba(255,246,220,.75)';
  const off = (t * speed) % 190;
  for (let x = -260 - off; x < 1400; x += 190) { rrect(ctx, x, groundY + 78, 104, 17, 8); ctx.fill(); }
  const R = rng(77);
  ctx.fillStyle = 'rgba(120,80,40,.35)';
  for (let i = 0; i < 26; i++) { const x = -200 + R() * 1500, y = groundY + 26 + R() * 170; ellipse(ctx, x, y, 9 + R() * 15, 5 + R() * 6); ctx.fill(); }
  ctx.restore();
}
// gerobak 2 roda tampak samping; cx tengah, groundY tanah, s skala (1 = lebar ~620)
// o: {tilt, load:'sack'|'fruit'|null, handle:true}
function drawCart(ctx, cx, groundY, shape, rot, s = 1, o = {}) {
  const r = 145 * s, dx = 215 * s;
  const h1 = axleH(shape, r, rot), h2 = axleH(shape, r, rot + (o.phase || 0));
  const y1 = groundY - h1, y2 = groundY - h2;
  const bedY = groundY - 435 * s - (h1 + h2) / 2 + r * .92;
  const tilt = o.tilt != null ? o.tilt : clamp((h2 - h1) / (dx * 2), -.16, .16);
  ctx.save();
  ellipse(ctx, cx, groundY + 16 * s, 330 * s, 30 * s); ctx.fillStyle = 'rgba(40,20,30,.20)'; ctx.fill();
  // gagang dorong kiri
  if (o.handle !== false) {
    line(ctx, cx - 285 * s, bedY + 30 * s, cx - 405 * s, bedY + 18 * s, 17 * s, '#7a4a22');
    line(ctx, cx - 285 * s, bedY + 78 * s, cx - 398 * s, bedY + 62 * s, 13 * s, '#8a5a2b');
    circle(ctx, cx - 405 * s, bedY + 18 * s, 15 * s); fillStroke(ctx, '#5d3a1a', 5 * s);
  }
  // penyangga poros
  line(ctx, cx - dx, bedY + 95 * s, cx - dx, y1, 15 * s, '#6b4423');
  line(ctx, cx + dx, bedY + 95 * s, cx + dx, y2, 15 * s, '#6b4423');
  drawWheel(ctx, cx - dx, y1, r, shape, rot, '#a06a38');
  drawWheel(ctx, cx + dx, y2, r, shape, rot + (o.phase || 0), '#a06a38');
  // bak gerobak
  ctx.save(); ctx.translate(cx, bedY); ctx.rotate(tilt);
  const bw = 620 * s, bh = 150 * s;
  const bed = () => { ctx.beginPath(); ctx.moveTo(-bw / 2, -bh); ctx.lineTo(bw / 2, -bh); ctx.lineTo(bw / 2 - 42 * s, 55 * s); ctx.lineTo(-bw / 2 + 42 * s, 55 * s); ctx.closePath(); };
  bed(); fillStroke(ctx, '#c98a4b', 8 * s);
  ctx.save(); bed(); ctx.clip();
  for (let i = 0; i < 4; i++) line(ctx, -bw / 2, -bh + 38 * s + i * 42 * s, bw / 2, -bh + 38 * s + i * 42 * s, 5 * s, 'rgba(90,50,20,.45)');
  for (let i = -3; i <= 3; i++) line(ctx, i * 88 * s, -bh, i * 80 * s, 60 * s, 6 * s, 'rgba(90,50,20,.35)');
  ctx.fillStyle = 'rgba(255,230,190,.18)'; ctx.fillRect(-bw / 2, -bh, bw * .3, bh + 60 * s);
  ctx.restore(); bed(); fillStroke(ctx, null, 8 * s);
  rrect(ctx, -bw / 2 - 12 * s, -bh - 26 * s, bw + 24 * s, 34 * s, 14 * s); fillStroke(ctx, '#8a5a2b', 7 * s);
  // muatan
  if (o.load === 'fruit') {
    const cols = ['#f2762e', '#e0392f', '#ffd23a', '#7ee08a', '#f2762e', '#e0392f', '#ffd23a'];
    cols.forEach((c, i) => {
      const fx = (-225 + i * 75) * s, fy = (-bh - 58 - (i % 2) * 34) * s;
      circle(ctx, fx, fy, 40 * s); fillStroke(ctx, c, 6 * s);
      line(ctx, fx, fy - 38 * s, fx + 8 * s, fy - 56 * s, 6 * s, '#3f7d36');
    });
  } else if (o.load !== null) {
    for (const [sx, sy, c] of [[-180, -bh - 62, '#e8dcc0'], [0, -bh - 78, '#dcc9a0'], [180, -bh - 62, '#e8dcc0']]) {
      ellipse(ctx, sx * s, sy * s, 105 * s, 72 * s); fillStroke(ctx, c, 7 * s);
      path(ctx, [[sx * s - 26 * s, sy * s - 66 * s], [sx * s + 26 * s, sy * s - 66 * s], [sx * s, sy * s - 96 * s]]); fillStroke(ctx, '#c9b183', 6 * s);
      line(ctx, sx * s - 60 * s, sy * s - 6 * s, sx * s + 60 * s, sy * s - 6 * s, 5 * s, 'rgba(120,90,50,.5)');
    }
  }
  ctx.restore();
  ctx.restore();
  return { bedY, y1, y2, r, tilt };
}
// sepeda tampak samping, roda shape; kembalikan posisi sadel & setang
function drawBike(ctx, cx, groundY, shape, rot, s = 1) {
  const r = 132 * s, dx = 245 * s;
  const y1 = groundY - axleH(shape, r, rot), y2 = groundY - axleH(shape, r, rot + .7);
  const x1 = cx - dx, x2 = cx + dx;
  const seat = [cx - 95 * s, groundY - 430 * s - (axleH(shape, r, rot) - r * .8) * .55];
  const head = [cx + 185 * s, groundY - 445 * s - (axleH(shape, r, rot + .7) - r * .8) * .55];
  const crank = [cx + 5 * s, groundY - 225 * s];
  ctx.save();
  ellipse(ctx, cx, groundY + 14 * s, 350 * s, 28 * s); ctx.fillStyle = 'rgba(40,20,30,.20)'; ctx.fill();
  drawWheel(ctx, x1, y1, r, shape, rot, '#a06a38', { tire: '#2c2c30' });
  drawWheel(ctx, x2, y2, r, shape, rot + .7, '#a06a38', { tire: '#2c2c30' });
  const fr = '#e0392f';
  line(ctx, x1, y1, seat[0], seat[1] + 26 * s, 15 * s, fr);
  line(ctx, x1, y1, crank[0], crank[1], 13 * s, fr);
  line(ctx, seat[0], seat[1] + 26 * s, crank[0], crank[1], 15 * s, fr);
  line(ctx, seat[0] + 14 * s, seat[1] + 20 * s, head[0], head[1] + 30 * s, 16 * s, fr);
  line(ctx, crank[0], crank[1], head[0], head[1] + 34 * s, 15 * s, fr);
  line(ctx, head[0], head[1], x2, y2, 13 * s, '#8a929c');
  // sadel + setang + pedal
  ellipse(ctx, seat[0], seat[1], 62 * s, 20 * s); fillStroke(ctx, '#5d3a1a', 6 * s);
  line(ctx, head[0], head[1] + 26 * s, head[0] + 8 * s, head[1] - 38 * s, 12 * s, '#8a929c');
  ctx.beginPath(); ctx.arc(head[0] + 34 * s, head[1] - 44 * s, 34 * s, Math.PI * .9, Math.PI * 1.95);
  ctx.lineWidth = 12 * s; ctx.strokeStyle = '#3a3438'; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, crank[0], crank[1], 27 * s); fillStroke(ctx, '#c9d2da', 6 * s);
  const pa = rot * 1.4;
  line(ctx, crank[0] - Math.cos(pa) * 58 * s, crank[1] - Math.sin(pa) * 58 * s, crank[0] + Math.cos(pa) * 58 * s, crank[1] + Math.sin(pa) * 58 * s, 10 * s, '#3a3438');
  ctx.restore();
  return { seat, head, crank, y1, y2, r };
}
// ledakan benturan sudut ke tanah
function impactBurst(ctx, x, y, k, col = '#ffd23a') {
  if (k <= 0 || k >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - k; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    const d0 = 18 + k * 46, d1 = d0 + 40 * (1 - k * .5);
    line(ctx, x + Math.cos(a) * d0, y + Math.sin(a) * d0 * .7, x + Math.cos(a) * d1, y + Math.sin(a) * d1 * .7, 9, col);
  }
  for (let i = 0; i < 6; i++) {
    const a = Math.PI + (i / 5) * Math.PI, d = 30 + k * 95;
    circle(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * .55 - k * 26, 7 * (1 - k) + 3);
    ctx.fillStyle = '#c9a068'; ctx.fill();
  }
  ctx.restore();
}
// kodok kecil melompat (pembanding loncat-loncat)
function drawFrog(ctx, x, y, s, hop) {
  const sq = 1 - Math.sin(clamp(hop) * Math.PI) * .18;
  ctx.save(); ctx.translate(x, y - Math.sin(clamp(hop) * Math.PI) * 95 * s); ctx.scale(s, s * sq);
  ellipse(ctx, 0, 0, 74, 52); fillStroke(ctx, '#4fbf5a', 7);
  ellipse(ctx, 6, 18, 46, 30); ctx.fillStyle = '#e6f7c8'; ctx.fill();
  for (const dx of [-38, 38]) {
    circle(ctx, dx, -48, 22); fillStroke(ctx, '#4fbf5a', 6);
    circle(ctx, dx, -48, 12); ctx.fillStyle = '#fff'; ctx.fill();
    circle(ctx, dx + 3, -48, 6); ctx.fillStyle = INK; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(4, -6, 34, .25, Math.PI - .6); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, -66, 38, 30, 15, -.4); fillStroke(ctx, '#3fa34d', 6);
  ellipse(ctx, 70, 38, 30, 15, .4); fillStroke(ctx, '#3fa34d', 6);
  ctx.restore();
}
// garis jejak tinggi poros: wavy (kotak/segitiga) atau lurus (bulat)
function axleTrace(ctx, x0, x1, y, amp, t, col, label) {
  ctx.save(); ctx.lineCap = 'round';
  ctx.setLineDash([16, 13]); ctx.lineWidth = 8; ctx.strokeStyle = col;
  ctx.beginPath();
  for (let x = x0; x <= x1; x += 14) {
    const yy = y + Math.sin((x - x0) / 92 + t * 3.2) * amp;
    if (x === x0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke(); ctx.setLineDash([]);
  if (label) fitLabel(ctx, (x0 + x1) / 2, y - amp - 62, label, 1, col, 46);
  ctx.restore();
}
