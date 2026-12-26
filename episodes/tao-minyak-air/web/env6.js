// ---------- episode air laut asin: pantai, sungai, batuan, penguapan, jam pasir, ember ----------
function beachBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d9f4fb', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 890, 220, 80, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 180 + t * 5, 250, 100, 1); drawCloud(ctx, 700 + t * 4, 150, 76, 2);
  drawCloud(ctx, -90 + t * 4, 500, 66, 4, .9);
  applyCam(ctx, cam, 1);
  // laut di belakang
  const horizon = o.horizon || 1080;
  drawSea(ctx, horizon, t, 1500);
  // pasir depan
  const gy = o.groundY || 1420;
  const g = ctx.createLinearGradient(0, gy, 0, 2300);
  g.addColorStop(0, '#f4dc9e'); g.addColorStop(1, '#e3b96e');
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(-900, gy + 90); ctx.quadraticCurveTo(540, gy - 70, 2000, gy + 60);
  ctx.lineTo(2000, 2400); ctx.lineTo(-900, 2400); ctx.closePath(); ctx.fill();
  // buih ombak di garis pasir
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const y = gy + 6 + i * 34 + Math.sin(t * 1.6 + i) * 7;
    ctx.beginPath(); ctx.moveTo(-200 + (i % 2) * 160, y);
    ctx.quadraticCurveTo(420, y - 44, 900, y); ctx.quadraticCurveTo(1220, y + 26, 1400, y - 8); ctx.stroke();
  }
  const R = rng(23); ctx.fillStyle = 'rgba(170,120,50,.5)';
  for (let i = 0; i < 70; i++) { circle(ctx, -300 + R() * 1700, gy + 120 + R() * 700, 3 + R() * 5); ctx.fill(); }
  // kerang kecil
  for (const [sx, sy] of [[180, 1830], [920, 1900], [640, 1980]]) {
    ctx.beginPath(); ctx.arc(sx, sy, 30, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f7c8c8', 5);
    for (let i = -2; i <= 2; i++) line(ctx, sx, sy, sx + i * 13, sy - 26, 3, 'rgba(180,90,90,.6)');
  }
}
function drawSaltJar(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -62, -78, 124, 156, 20); fillStroke(ctx, 'rgba(210,240,250,.75)', 7);
  ctx.save(); rrect(ctx, -62, -78, 124, 156, 20); ctx.clip();
  ctx.fillStyle = '#ffffff'; ctx.fillRect(-62, -6, 124, 90);
  ctx.fillStyle = 'rgba(190,210,225,.6)';
  const R = rng(8); for (let i = 0; i < 26; i++) { circle(ctx, -52 + R() * 104, 2 + R() * 72, 3.5); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-48, -70, 20, 140);
  ctx.restore();
  rrect(ctx, -70, -112, 140, 40, 12); fillStroke(ctx, '#d8312b', 7);
  text(ctx, 'GARAM', 0, 38, 34, INK, INK, 0);
  ctx.restore();
}
function drawGlassWater(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[-52, -84], [52, -84], [40, 84], [-40, 84]]);
  fillStroke(ctx, 'rgba(210,240,250,.6)', 7);
  ctx.save(); path(ctx, [[-52, -84], [52, -84], [40, 84], [-40, 84]]); ctx.clip();
  ctx.fillStyle = 'rgba(40,160,210,.75)'; ctx.fillRect(-56, -26, 112, 116);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-40, -80, 15, 160);
  ctx.restore();
  ctx.restore();
}
function drawSpit(ctx, x, y, t, k) {
  if (k <= 0) return;
  const R = rng(15);
  for (let i = 0; i < 16; i++) {
    const a = -.5 + R() * .9, d = k * (90 + R() * 260);
    const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .55 + k * k * 150;
    ellipse(ctx, px, py, 11 - k * 4, 15 - k * 5, a); fillStroke(ctx, '#8fd8ff', 3);
  }
}
function drawMountainRiver(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d9f4fb', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15); drawCloud(ctx, 300 + t * 5, 240, 96, 1); drawCloud(ctx, 780 + t * 4, 420, 70, 3, .9);
  applyCam(ctx, cam, 1);
  // gunung kiri
  path(ctx, [[-260, 1420], [180, 520], [620, 1420]]); fillStroke(ctx, '#5d8a5a', 8);
  ctx.save(); path(ctx, [[-260, 1420], [180, 520], [620, 1420]]); ctx.clip();
  ctx.fillStyle = 'rgba(30,70,40,.28)'; ctx.fillRect(180, 500, 460, 940);
  ctx.restore();
  path(ctx, [[92, 700], [180, 520], [272, 700], [224, 660], [180, 700], [136, 660]]); fillStroke(ctx, '#ffffff', 6);
  // bukit kanan + laut jauh
  ctx.beginPath(); ctx.moveTo(420, 1420); ctx.quadraticCurveTo(760, 1080, 1150, 1240); ctx.lineTo(1400, 1420); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  drawSea(ctx, 1330, t, 1560);
  // sungai berkelok gunung -> laut
  const river = () => { ctx.beginPath(); ctx.moveTo(215, 760);
    ctx.bezierCurveTo(330, 980, 180, 1120, 380, 1260);
    ctx.bezierCurveTo(560, 1390, 700, 1360, 880, 1430); };
  ctx.lineCap = 'round';
  river(); ctx.lineWidth = 92; ctx.strokeStyle = INK; ctx.stroke();
  river(); ctx.lineWidth = 78; ctx.strokeStyle = '#2fa8d8'; ctx.stroke();
  river(); ctx.lineWidth = 34; ctx.strokeStyle = '#7fd3e0'; ctx.stroke();
  // titik garam putih ikut aliran
  for (let i = 0; i < 14; i++) {
    const p = ((t * .09 + i / 14) % 1);
    const x = 215 + p * 665 + Math.sin(p * 9.5) * 95 * (1 - p * .4);
    const y = 760 + p * 660 + Math.cos(p * 7) * 26;
    circle(ctx, x, y, 8); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(30,90,130,.7)'; ctx.stroke();
  }
  // tanah depan
  ctx.fillStyle = '#69b854'; ctx.fillRect(-900, 1560, 2900, 900);
  ctx.beginPath(); ctx.ellipse(540, 1620, 900, 90, 0, 0, TAU); ctx.fillStyle = '#7cc47a'; ctx.fill();
}
function drawBigRock(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const rock = () => { ctx.beginPath(); ctx.moveTo(-330, 260); ctx.lineTo(-300, -60); ctx.quadraticCurveTo(-280, -260, -60, -300);
    ctx.quadraticCurveTo(190, -330, 300, -130); ctx.quadraticCurveTo(360, 60, 320, 260); ctx.closePath(); };
  rock(); fillStroke(ctx, '#9a8f85', 9);
  ctx.save(); rock(); ctx.clip();
  ctx.fillStyle = 'rgba(60,50,45,.3)'; ctx.fillRect(110, -340, 270, 620);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ellipse(ctx, -150, -190, 150, 70, -.4); ctx.fill();
  // retakan kikisan
  ctx.strokeStyle = 'rgba(70,60,55,.65)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const [x1, y1, x2, y2] of [[-190, -160, -90, -40], [-90, -40, -150, 90], [40, -220, 90, -90], [90, -90, 30, 40], [190, -120, 150, 20]]) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  // kristal garam putih di permukaan batuan
  const R = rng(31);
  for (let i = 0; i < 15; i++) {
    const px = -280 + R() * 560, py = -260 + R() * 480;
    star5(ctx, px, py, 10 + R() * 8, R() * 3, '#ffffff');
  }
  ctx.restore(); rock(); fillStroke(ctx, null, 9);
  ctx.restore();
}
function drawStream(ctx, t, yBase) {
  // aliran air di kaki batuan ke kanan, titik garam larut ikut
  ctx.fillStyle = '#2fa8d8'; ctx.fillRect(-200, yBase, 1500, 240);
  ctx.fillStyle = '#7fd3e0'; ctx.fillRect(-200, yBase, 1500, 46);
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const x = ((i * 260 + t * 190) % 1500) - 200;
    ctx.beginPath(); ctx.moveTo(x, yBase + 90 + (i % 3) * 44); ctx.quadraticCurveTo(x + 60, yBase + 74 + (i % 3) * 44, x + 130, yBase + 90 + (i % 3) * 44); ctx.stroke();
  }
  for (let i = 0; i < 18; i++) {
    const x = ((i * 137 + t * 230) % 1400) - 160;
    const y = yBase + 40 + (i * 53) % 170;
    circle(ctx, x, y, 8); ctx.fillStyle = '#fff'; ctx.fill();
  }
}
function drawSaltCrystal(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[0, -46], [34, -12], [22, 40], [-22, 40], [-34, -12]]);
  fillStroke(ctx, '#ffffff', 6);
  path(ctx, [[0, -46], [0, 40], [-22, 40], [-34, -12]]); ctx.fillStyle = 'rgba(170,205,230,.55)'; ctx.fill();
  line(ctx, 0, -46, 34, -12, 4, 'rgba(120,160,190,.7)'); line(ctx, -34, -12, 34, -12, 4, 'rgba(120,160,190,.7)');
  ctx.restore();
}
function drawHourglass(ctx, x, y, s, t, prog) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // tiang + tutup kayu
  rrect(ctx, -215, -430, 430, 56, 20); fillStroke(ctx, '#8a5428', 8);
  rrect(ctx, -215, 374, 430, 56, 20); fillStroke(ctx, '#8a5428', 8);
  for (const dx of [-188, 188]) rrect(ctx, dx - 22, -430, 44, 860, 16), fillStroke(ctx, '#a06a38', 7);
  // kaca
  const glass = () => { ctx.beginPath(); ctx.moveTo(-165, -374); ctx.quadraticCurveTo(-165, -120, -26, -14);
    ctx.quadraticCurveTo(-8, 0, -26, 14); ctx.quadraticCurveTo(-165, 120, -165, 374);
    ctx.lineTo(165, 374); ctx.quadraticCurveTo(165, 120, 26, 14);
    ctx.quadraticCurveTo(8, 0, 26, -14); ctx.quadraticCurveTo(165, -120, 165, -374); ctx.closePath(); };
  glass(); fillStroke(ctx, 'rgba(210,240,250,.4)', 8);
  ctx.save(); glass(); ctx.clip();
  // pasir atas menyusut, bawah menumpuk
  const topY = -374 + prog * 300;
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath(); ctx.moveTo(-165, topY); ctx.quadraticCurveTo(0, topY + 90, 165, topY);
  ctx.quadraticCurveTo(90, -90, 0, -8); ctx.quadraticCurveTo(-90, -90, -165, topY); ctx.closePath(); ctx.fill();
  const botH = 40 + prog * 260;
  ctx.beginPath(); ctx.moveTo(-165, 374); ctx.quadraticCurveTo(0, 374 - botH * 1.5, 165, 374); ctx.closePath(); ctx.fill();
  // aliran pasir tengah
  ctx.fillRect(-5, -10, 10, 374 - botH * .72);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-140, -360, 34, 700);
  ctx.restore(); glass(); fillStroke(ctx, null, 8);
  ctx.restore();
}
function drawEmber(ctx, x, y, s, saltK = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, -60, 118, Math.PI * 1.08, Math.PI * 1.92);
  ctx.lineWidth = 13; ctx.strokeStyle = '#6b7280'; ctx.stroke();
  path(ctx, [[-128, -70], [128, -70], [102, 150], [-102, 150]]);
  fillStroke(ctx, '#e0392f', 8);
  ctx.save(); path(ctx, [[-128, -70], [128, -70], [102, 150], [-102, 150]]); ctx.clip();
  ctx.fillStyle = 'rgba(90,0,20,.25)'; ctx.fillRect(46, -80, 90, 240);
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-108, -70, 34, 220);
  ctx.restore();
  if (saltK > 0) {
    ctx.beginPath(); ctx.ellipse(0, -72, 122 * saltK, 40 * saltK, 0, Math.PI, 0);
    ctx.quadraticCurveTo(0, -118 * saltK, -122 * saltK, -72); ctx.closePath();
    fillStroke(ctx, '#ffffff', 6);
    drawSaltCrystal(ctx, -52, -104, .55, .3); drawSaltCrystal(ctx, 44, -96, .45, -.4);
  }
  ctx.restore();
}
