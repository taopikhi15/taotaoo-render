// ---------- episode Kayu Mengapung Batu Tenggelam: ember besar, kayu, batu, cobek, kapal ----------
// Ember/kayu/batu sama antarshot. Tao buzzcut+lekbong+celana pendek hitam;
// Pak Darman kumis+singlet+sarung kotak biru/hijau. Miko drawCat env4.
function drawBigBucket(ctx, x, y, w, h, t, o = {}) {
  // y = dasar ember; air jernih tembus pandang supaya dasar terlihat
  const topY = y - h, waterY = o.waterY != null ? o.waterY : topY + h * .16;
  ellipse(ctx, x, y + 16, w * .55, 24); ctx.fillStyle = 'rgba(40,20,30,.25)'; ctx.fill();
  const body = () => { path(ctx, [[x - w / 2, topY], [x + w / 2, topY], [x + w * .4, y], [x - w * .4, y]]); };
  body(); fillStroke(ctx, 'rgba(90,170,225,.28)', 8);
  ctx.save(); body(); ctx.clip();
  // air
  const wg = ctx.createLinearGradient(0, waterY, 0, y);
  wg.addColorStop(0, 'rgba(110,200,245,.55)'); wg.addColorStop(1, 'rgba(30,110,190,.65)');
  ctx.fillStyle = wg; ctx.fillRect(x - w / 2, waterY, w, y - waterY);
  // gelembung naik
  const R = rng(19);
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  for (let i = 0; i < 16; i++) {
    const bx = x + (R() - .5) * w * .8;
    const by = y - ((R() + t * .12 * (0.5 + R())) % 1) * (y - waterY - 30) - 14;
    circle(ctx, bx, by, 3 + R() * 6); ctx.fill();
  }
  if (o.inside) o.inside(ctx, waterY);
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(x - w * .42, topY, w * .13, h);
  ctx.restore();
  body(); fillStroke(ctx, null, 8);
  // bibir ember + permukaan air bergelombang
  ellipse(ctx, x, topY, w / 2, h * .055); fillStroke(ctx, 'rgba(110,190,240,.4)', 8);
  ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const px = x - w * .46 + i / 24 * w * .92;
    const py = waterY + Math.sin(i * .9 + t * 4) * 5;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(220,245,255,.95)'; ctx.stroke();
  // gagang
  ctx.beginPath(); ctx.arc(x, topY + 6, w * .44, Math.PI * 1.12, Math.PI * 1.88);
  ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(122,127,138,.75)'; ctx.stroke();
  return { topY, waterY };
}
function drawLog(ctx, x, y, w, h, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -w / 2, -h / 2, w, h, h * .32); fillStroke(ctx, '#a06a38', 7);
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, h * .32); ctx.clip();
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + (i + .5) * h / 5);
    ctx.quadraticCurveTo(0, -h / 2 + (i + .5) * h / 5 + 12, w / 2, -h / 2 + (i + .5) * h / 5);
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(90,50,20,.55)'; ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,230,190,.25)'; ctx.fillRect(-w / 2, -h / 2, w, h * .3);
  ctx.fillStyle = 'rgba(60,25,5,.2)'; ctx.fillRect(-w / 2, h * .18, w, h * .32);
  ctx.restore();
  // ujung potongan: lingkaran tahun
  ellipse(ctx, w / 2 - 6, 0, h * .3, h * .46); fillStroke(ctx, '#d9b078', 6);
  ellipse(ctx, w / 2 - 6, 0, h * .19, h * .3); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(120,75,35,.7)'; ctx.stroke();
  ellipse(ctx, w / 2 - 6, 0, h * .09, h * .15); ctx.stroke();
  ctx.restore();
}
function drawRock(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[-70, 34], [-84, -8], [-46, -52], [8, -68], [62, -40], [82, 12], [52, 44], [-24, 52]]);
  fillStroke(ctx, '#8a8f99', 7);
  path(ctx, [[-46, -52], [8, -68], [30, -20], [-16, -6]]); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fill();
  path(ctx, [[30, -20], [62, -40], [82, 12], [52, 44], [10, 30]]); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fill();
  const R = rng(7); ctx.fillStyle = 'rgba(40,40,50,.35)';
  for (let i = 0; i < 12; i++) { circle(ctx, -55 + R() * 115, -45 + R() * 85, 3 + R() * 5); ctx.fill(); }
  ctx.restore();
}
function drawCobek(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-120, -34); ctx.quadraticCurveTo(-108, 44, 0, 52);
  ctx.quadraticCurveTo(108, 44, 120, -34); ctx.closePath(); fillStroke(ctx, '#6e7278', 7);
  ellipse(ctx, 0, -34, 120, 30); fillStroke(ctx, '#9aa0a8', 6);
  ellipse(ctx, 0, -34, 92, 21); fillStroke(ctx, '#565b62', 4);
  const R = rng(13); ctx.fillStyle = 'rgba(30,30,38,.4)';
  for (let i = 0; i < 16; i++) { circle(ctx, -100 + R() * 200, -22 + R() * 58, 3 + R() * 4); ctx.fill(); }
  // ulekan miring di dalam
  ctx.save(); ctx.translate(46, -52); ctx.rotate(.7);
  rrect(ctx, -20, -78, 40, 96, 19); fillStroke(ctx, '#7d828a', 6); ctx.restore();
  ctx.restore();
}
function splashDrops(ctx, x, y, k, col = '#bfe9ff') {
  if (k <= 0 || k >= 1) return;
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI * (.12 + .76 * i / 13);
    const d = easeOut(k) * (120 + (i % 4) * 42);
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .72 + k * k * 130;
    ellipse(ctx, px, py, 9, 14, a); ctx.fillStyle = col; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(30,110,190,.6)'; ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(x, y + 6, 40 + easeOut(k) * 150, 13 + easeOut(k) * 20, 0, 0, TAU);
  ctx.lineWidth = 6; ctx.strokeStyle = `rgba(220,245,255,${.9 * (1 - k)})`; ctx.stroke();
}
function densityPanel(ctx, x, y, w, h, kind, k, t) {
  // kind: kayu renggang / air sedang / batu rapat — titik-titik kepadatan
  const conf = {
    kayu: { bg: '#e8c9a0', dot: '#8a5a2e', cols: 4, rows: 4, r: 17, label: 'KAYU', sub: 'renggang' },
    air: { bg: '#a8dcf8', dot: '#1e7ac2', cols: 6, rows: 6, r: 14, label: 'AIR', sub: 'sedang' },
    batu: { bg: '#c9ccd4', dot: '#4a4f59', cols: 9, rows: 9, r: 13, label: 'BATU', sub: 'rapat banget' },
  }[kind];
  ctx.save(); ctx.translate(x, y); const sc = .7 + .3 * backOut(clamp(k)); ctx.scale(sc, sc);
  ctx.globalAlpha = clamp(k * 2);
  rrect(ctx, -w / 2, -h / 2, w, h, 36); fillStroke(ctx, conf.bg, 8);
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 36); ctx.clip();
  const R = rng(kind.length * 31);
  for (let rI = 0; rI < conf.rows; rI++) for (let cI = 0; cI < conf.cols; cI++) {
    const px = -w / 2 + (cI + .5) * w / conf.cols + (R() - .5) * 16 + Math.sin(t * 2 + rI + cI) * 4;
    const py = -h / 2 + 66 + (rI + .5) * (h - 150) / conf.rows + (R() - .5) * 14;
    circle(ctx, px, py, conf.r); fillStroke(ctx, conf.dot, 4);
    circle(ctx, px - conf.r * .3, py - conf.r * .3, conf.r * .28); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
  }
  if (kind === 'kayu') { // rongga udara kosong melingkar
    for (const [dx, dy] of [[-w * .28, -h * .05], [w * .24, h * .16], [w * .05, -h * .26]]) {
      circle(ctx, dx, dy, 34); fillStroke(ctx, 'rgba(255,255,255,.85)', 5);
      text(ctx, 'udara', dx, dy + 2, 25, '#8a5a2e', INK, 0);
    }
  }
  ctx.restore();
  text(ctx, conf.label, 0, -h / 2 + 44, 52, INK, INK, 0);
  labelTag(ctx, 0, h / 2 - 6, conf.sub, k, '#ffd23a', 42);
  ctx.restore();
}
function drawShip(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.1) * 12); ctx.scale(s, s); ctx.rotate(Math.sin(t * .9) * .015);
  // lambung besi besar, potongan rongga udara terlihat
  const hull = () => { ctx.beginPath(); ctx.moveTo(-430, -120); ctx.lineTo(430, -120); ctx.lineTo(330, 130); ctx.quadraticCurveTo(0, 190, -330, 130); ctx.closePath(); };
  hull(); fillStroke(ctx, '#3a5a8c', 9);
  ctx.save(); hull(); ctx.clip();
  ctx.fillStyle = '#c0392b'; ctx.fillRect(-450, 62, 900, 140);
  // rongga udara di dalam lambung
  for (const [cx, cy, rx, ry] of [[-240, -18, 120, 62], [0, -6, 140, 70], [245, -18, 120, 62]]) {
    ellipse(ctx, cx, cy, rx, ry); fillStroke(ctx, 'rgba(220,245,255,.92)', 6);
    text(ctx, 'UDARA', cx, cy + 2, 38, '#1e7ac2', INK, 0);
  }
  ctx.fillStyle = 'rgba(255,255,255,.16)'; ctx.fillRect(-430, -120, 150, 300);
  ctx.restore(); hull(); fillStroke(ctx, null, 9);
  // dek + kontainer + cerobong
  rrect(ctx, -450, -168, 900, 52, 12); fillStroke(ctx, '#2c4468', 7);
  const cols = ['#e8703a', '#2a9d5c', '#f2b52a', '#7a4bc4'];
  for (let i = 0; i < 4; i++) {
    rrect(ctx, -420 + i * 168, -300, 156, 132, 10); fillStroke(ctx, cols[i], 7);
    for (let j = 0; j < 4; j++) line(ctx, -396 + i * 168 + j * 36, -292, -396 + i * 168 + j * 36, -176, 5, 'rgba(0,0,0,.25)');
  }
  rrect(ctx, 268, -470, 130, 302, 12); fillStroke(ctx, '#f6f1e8', 7);
  for (let rI = 0; rI < 3; rI++) for (let cI = 0; cI < 3; cI++) {
    rrect(ctx, 288 + cI * 38, -448 + rI * 52, 28, 34, 5); fillStroke(ctx, '#8fd8ff', 3);
  }
  rrect(ctx, 300, -560, 66, 96, 10); fillStroke(ctx, '#c0392b', 6);
  for (let i = 0; i < 3; i++) {
    const k = (t * .35 + i / 3) % 1;
    puff(ctx, 333 + k * 90, -590 - k * 130, 26 + k * 44, t, '#f3efe6', i + 3, .55 * (1 - k));
  }
  ctx.restore();
}
function seaBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d8f3e2', -300, 1050);
  drawSun(ctx, 905, 215, 78, t, .95);
  drawCloud(ctx, 200 + Math.sin(t * .3) * 18, 260, 100, 1);
  drawCloud(ctx, 660 + Math.sin(t * .22) * 14, 160, 76, 2);
  applyCam(ctx, cam, .5);
  drawSea(ctx, 1080, t, 2600);
  applyCam(ctx, cam, 1);
}
