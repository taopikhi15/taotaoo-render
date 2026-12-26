// ---------- episode ikan kecil takut arus: sungai kampung ----------
// Ikan kecil terkunci: badan oranye-kuning mungil, sirip biru, mata besar.
// Arus mengalir ke KIRI (garis gerak putih), ikan berenang ke KANAN melawan arus.
function sungaiBG(ctx, t, cam, o = {}) {
  const calm = o.calm || 0; // 0 deras, 1 tenang
  applyCam(ctx, cam, .08); drawSky(ctx, '#4db2f0', '#e3f6df', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 180 + Math.sin(t * .3) * 18, 250, 100, 1);
  drawCloud(ctx, 720 + Math.sin(t * .22 + 2) * 16, 150, 78, 2);
  drawCloud(ctx, -80 + Math.sin(t * .26) * 14, 500, 68, 4, .9);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 780, 420, 960); ctx.quadraticCurveTo(820, 820, 1250, 960);
  ctx.quadraticCurveTo(1550, 870, 1800, 1020); ctx.lineTo(1800, 1250); ctx.lineTo(-700, 1250); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  const R = rng(41);
  for (let i = 0; i < 20; i++) {
    const x = -500 + R() * 2100, y = 830 + R() * 130, r = 38 + R() * 50;
    circle(ctx, x, y, r); ctx.fillStyle = i % 2 ? '#4da34a' : '#5cb85a'; ctx.fill();
  }
  applyCam(ctx, cam, 1);
  // tepi sungai atas (rumput) + sungai + tepi bawah
  ctx.fillStyle = '#69b455'; ctx.fillRect(-700, 1000, 2500, 130);
  const wg = ctx.createLinearGradient(0, 1120, 0, 1700);
  wg.addColorStop(0, mix('#3fb6d9', '#7fd8c9', calm)); wg.addColorStop(1, mix('#1478a8', '#2a9db8', calm));
  ctx.fillStyle = wg; ctx.fillRect(-700, 1120, 2500, 580);
  // garis arus putih bergerak ke kiri; makin tenang makin pelan & tipis
  const speed = lerp(620, 90, calm), alpha = lerp(.85, .35, calm);
  ctx.save(); ctx.lineCap = 'round';
  const Rf = rng(17);
  for (let i = 0; i < 26; i++) {
    const row = 1160 + Rf() * 480, len = 90 + Rf() * 170, off = Rf() * 2400;
    const x = 1700 - ((off + t * speed * (0.7 + Rf() * .6)) % 2400);
    ctx.globalAlpha = alpha * (.5 + Rf() * .5);
    ctx.strokeStyle = '#eaf9ff'; ctx.lineWidth = 7 + Rf() * 6;
    ctx.beginPath(); ctx.moveTo(x, row); ctx.quadraticCurveTo(x + len * .5, row - 12, x + len, row); ctx.stroke();
  }
  ctx.restore();
  // buih di permukaan
  const Rb = rng(23);
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  for (let i = 0; i < 22; i++) {
    const bx = 1600 - ((Rb() * 2300 + t * speed * .8) % 2300), by = 1150 + Rb() * 500;
    circle(ctx, bx, by, 5 + Rb() * 9); ctx.fill();
  }
  ctx.fillStyle = '#5da84e'; ctx.fillRect(-700, 1680, 2500, 500);
  const Rg = rng(31); ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = -300 + Rg() * 1700, y = 1720 + Rg() * 260;
    line(ctx, x, y, x - 7, y - 30 - Rg() * 18, 5, '#2f6e2c');
    line(ctx, x, y, x + 8, y - 24 - Rg() * 16, 5, '#3f8a38');
  }
  drawBanana(ctx, 90, 1120, .85, t); drawPalm(ctx, 1010, 1100, .75, t);
}
// ikan kecil: (x,y) pusat badan, s = panjang badan px, menghadap kanan
function drawSmallFish(ctx, x, y, s, t, o = {}) {
  const wig = Math.sin(t * (o.wig || 9)) * .16, rot = o.rot || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 200, s / 200);
  // ekor biru bergoyang
  ctx.save(); ctx.translate(-78, 0); ctx.rotate(wig);
  path(ctx, [[0, 0], [-58, -42], [-44, 0], [-58, 42]]); fillStroke(ctx, '#2f8fd0', 7); ctx.restore();
  const body = () => { ctx.beginPath(); ctx.moveTo(-82, 0); ctx.quadraticCurveTo(-30, -52, 48, -30); ctx.quadraticCurveTo(96, -12, 96, 0); ctx.quadraticCurveTo(96, 12, 48, 30); ctx.quadraticCurveTo(-30, 52, -82, 0); ctx.closePath(); };
  body(); fillStroke(ctx, '#ffb03a', 7);
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = '#ff8a3a'; ctx.fillRect(-84, 8, 190, 48);
  ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(-84, -52, 190, 24);
  ctx.strokeStyle = 'rgba(190,90,20,.55)'; ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-18 + i * 26, 0, 26, -.9, .9); ctx.stroke(); }
  ctx.restore();
  // sirip samping biru (tangan kecil pegangan)
  ctx.save(); ctx.translate(8, 16); ctx.rotate(o.fin != null ? o.fin : Math.sin(t * 9) * .5 - .3);
  ellipse(ctx, 22, 10, 30, 15, .5); fillStroke(ctx, '#2f8fd0', 6); ctx.restore();
  ctx.save(); ctx.translate(-6, -34); ctx.rotate(-.25 + Math.sin(t * 9 + 1) * .18);
  path(ctx, [[0, 0], [34, -26], [52, 2]]); fillStroke(ctx, '#2f8fd0', 6); ctx.restore();
  // mata besar + mulut
  circle(ctx, 58, -10, 15); fillStroke(ctx, '#fff', 5);
  circle(ctx, 62, -10, o.scared ? 5.5 : 7.5); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, 65, -14, 2.6); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  ctx.beginPath();
  if (o.scared) ctx.arc(84, 12, 7, 0, TAU);
  else if (o.happy) ctx.arc(76, 4, 13, .3, 2.2);
  else ctx.arc(80, 8, 9, .5, 2.4);
  ctx.stroke();
  ellipse(ctx, 40, 12, 11, 7); ctx.fillStyle = 'rgba(240,110,110,.5)'; ctx.fill();
  ctx.restore();
}
// daun hijau besar tempat pegangan; rot = goyangan
function drawLeaf(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const leaf = () => { ctx.beginPath(); ctx.moveTo(-150, 30); ctx.quadraticCurveTo(-60, -110, 130, -80); ctx.quadraticCurveTo(170, 20, 60, 70); ctx.quadraticCurveTo(-70, 105, -150, 30); ctx.closePath(); };
  leaf(); fillStroke(ctx, '#3fa35b', 8);
  ctx.save(); leaf(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-160, -120, 340, 60);
  ctx.fillStyle = 'rgba(10,60,25,.2)'; ctx.fillRect(-160, 34, 340, 80);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-145, 28); ctx.quadraticCurveTo(0, -18, 140, -72);
  ctx.lineWidth = 7; ctx.strokeStyle = '#256b38'; ctx.lineCap = 'round'; ctx.stroke();
  for (const [vx, vy] of [[-80, 2], [-20, -14], [42, -32], [96, -52]]) {
    line(ctx, vx, vy, vx + 26, vy + 34, 4.5, 'rgba(37,107,56,.7)');
    line(ctx, vx, vy, vx + 8, vy - 30, 4.5, 'rgba(37,107,56,.7)');
  }
  ctx.beginPath(); ctx.moveTo(-150, 30); ctx.quadraticCurveTo(-205, 55, -235, 105);
  ctx.lineWidth = 9; ctx.strokeStyle = '#256b38'; ctx.stroke();
  ctx.restore();
}
function drawRiverRock(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 62, 150, 26); ctx.fillStyle = 'rgba(20,60,90,.3)'; ctx.fill();
  const rock = () => { ctx.beginPath(); ctx.moveTo(-140, 60); ctx.quadraticCurveTo(-150, -50, -60, -88); ctx.quadraticCurveTo(30, -125, 105, -70); ctx.quadraticCurveTo(155, -20, 140, 60); ctx.closePath(); };
  rock(); fillStroke(ctx, '#8d97a3', 8);
  ctx.save(); rock(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-160, -130, 320, 52);
  ctx.fillStyle = 'rgba(30,40,55,.22)'; ctx.fillRect(40, -130, 130, 220);
  ctx.fillStyle = 'rgba(70,160,90,.5)';
  for (const [mx, my, mr] of [[-90, -52, 30], [-30, -84, 24], [58, -66, 20]]) { circle(ctx, mx, my, mr); ctx.fill(); }
  ctx.restore(); rock(); fillStroke(ctx, null, 8);
  ctx.restore();
}
// jembatan bambu melintang sungai; sway = goyangan px di tengah
function drawBambooBridge(ctx, t, sway = 0) {
  const deckY = x => 1235 - Math.sin((x + 100) / 1280 * Math.PI) * 95 + Math.sin((x + 100) / 1280 * Math.PI) * sway;
  // tiang penyangga ke air
  for (const px of [180, 540, 900]) {
    rrect(ctx, px - 20, deckY(px), 40, 470, 10); fillStroke(ctx, '#8a6a3a', 6);
    ellipse(ctx, px, deckY(px) + 462, 74, 16); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill();
  }
  // papan bambu
  for (let x = -90; x < 1180; x += 64) {
    ctx.save(); ctx.translate(x + 32, deckY(x + 32));
    ctx.rotate(Math.atan2(deckY(x + 64) - deckY(x), 64));
    rrect(ctx, -31, -16, 62, 32, 12); fillStroke(ctx, (x / 64) % 2 ? '#c9a86a' : '#d9bc7e', 5);
    line(ctx, -31, 0, 31, 0, 4, 'rgba(120,85,35,.5)');
    ctx.restore();
  }
  // pegangan tali bambu
  for (const px of [40, 300, 560, 820, 1060]) {
    line(ctx, px, deckY(px) - 8, px, deckY(px) - 185, 15, '#a9854c');
    circle(ctx, px, deckY(px) - 190, 13); fillStroke(ctx, '#c9a86a', 4);
  }
  ctx.beginPath();
  for (let x = 20; x <= 1080; x += 40) { const y = deckY(x) - 185 + Math.sin(x / 260 * Math.PI) * 16; x === 20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.lineWidth = 13; ctx.strokeStyle = '#8a6a3a'; ctx.lineCap = 'round'; ctx.stroke();
  return deckY;
}
function drawFoodDots(ctx, t) {
  const R = rng(53);
  for (let i = 0; i < 16; i++) {
    const x = 620 + R() * 420, y = 1180 + R() * 380 + Math.sin(t * 2 + i) * 7;
    circle(ctx, x, y, 9 + R() * 7); fillStroke(ctx, i % 3 ? '#7ed957' : '#ffd23a', 4);
  }
}
