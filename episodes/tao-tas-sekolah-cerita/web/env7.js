// ---------- episode tas sekolah penuh cerita: tas, benda kenangan ----------
// Tas Tao terkunci: biru tua, kantong oranye, tali cokelat. Tas belanja Pak
// Darman: anyaman hijau. Benda: pensil pendek kuning, kelereng biru, daun
// kering cokelat, surat putih amplop krem.
function drawSchoolBag(ctx, x, y, s, open = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 128, 170, 28); ctx.fillStyle = 'rgba(40,20,30,.24)'; ctx.fill();
  // tali bahu belakang
  ctx.beginPath(); ctx.moveTo(-108, -96); ctx.quadraticCurveTo(-168, 10, -104, 108);
  ctx.lineWidth = 30; ctx.strokeStyle = '#6b4226'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(108, -96); ctx.quadraticCurveTo(168, 10, 104, 108);
  ctx.stroke();
  const body = () => { ctx.beginPath(); ctx.roundRect(-142, -128, 284, 256, [58, 58, 34, 34]); };
  body(); fillStroke(ctx, '#2a4f9e', 9);
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.20)'; ctx.fillRect(-142, -128, 284, 56);
  ctx.fillStyle = 'rgba(8,20,60,.22)'; ctx.fillRect(72, -128, 76, 256);
  ctx.restore();
  // mulut tas terbuka (gelap) di atas
  if (open > 0) {
    ctx.save(); ctx.globalAlpha = clamp(open);
    ellipse(ctx, 0, -122, 118 * open + 20, 34 * open + 6); fillStroke(ctx, '#16264d', 7);
    ctx.restore();
  }
  // tutup flap terangkat saat open
  ctx.save(); ctx.translate(0, -118); ctx.rotate(-open * .85);
  const flap = () => { ctx.beginPath(); ctx.roundRect(-142, -34, 284, 118, [52, 52, 26, 26]); };
  flap(); fillStroke(ctx, '#3563bd', 8);
  ctx.save(); flap(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-142, -34, 284, 34);
  ctx.restore();
  rrect(ctx, -34, 52, 68, 40, 10); fillStroke(ctx, '#f2c230', 6);
  ctx.restore();
  // kantong depan oranye + bintang
  rrect(ctx, -88, 18, 176, 104, 24); fillStroke(ctx, '#f07f1e', 7);
  star5(ctx, 0, 68, 30, Math.sin(t * 2) * .08, '#ffd23a');
  line(ctx, -88, 44, 88, 44, 6, 'rgba(140,60,5,.55)');
  body(); fillStroke(ctx, null, 9);
  ctx.restore();
}
function drawPencil(ctx, x, y, s, rot = -.5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -150, -27, 238, 54, 8); fillStroke(ctx, '#f2b52a', 7);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-150, -27, 238, 17);
  ctx.fillStyle = 'rgba(140,80,0,.25)'; ctx.fillRect(-150, 12, 238, 15);
  path(ctx, [[88, -27], [168, 0], [88, 27]]); fillStroke(ctx, '#f0d7ae', 7);
  path(ctx, [[136, -11], [168, 0], [136, 11]]); fillStroke(ctx, '#33302e', 5);
  rrect(ctx, -186, -27, 38, 54, 8); fillStroke(ctx, '#ff9db0', 7); // penghapus
  rrect(ctx, -152, -27, 14, 54, 4); fillStroke(ctx, '#c9ccd2', 5);
  ctx.restore();
}
function drawMarble(ctx, x, y, s, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 58, 62, 15); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  circle(ctx, 0, 0, 64); fillStroke(ctx, '#3ec6e0', 7);
  ctx.save(); circle(ctx, 0, 0, 64); ctx.clip();
  ctx.beginPath(); ctx.moveTo(-64, 26);
  ctx.quadraticCurveTo(-20, -34 + Math.sin(t * 2.4) * 7, 22, 10);
  ctx.quadraticCurveTo(48, 38, 70, 6); ctx.lineTo(70, 70); ctx.lineTo(-64, 70); ctx.closePath();
  ctx.fillStyle = '#2a6fd0'; ctx.fill();
  ctx.beginPath(); ctx.arc(8, -6, 34, .4, 2.6); ctx.lineWidth = 15; ctx.strokeStyle = '#ffd23a'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-14, 12, 22, 2.8, 5.2); ctx.lineWidth = 11; ctx.strokeStyle = '#ff5a7a'; ctx.stroke();
  ctx.restore();
  circle(ctx, 0, 0, 64); fillStroke(ctx, null, 7);
  ellipse(ctx, -24, -30, 20, 12, -.6); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  sparkle(ctx, 52, -48, 18, .95);
  ctx.restore();
}
function drawDryLeaf(ctx, x, y, s, rot = .4) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const leaf = () => { ctx.beginPath(); ctx.moveTo(-130, 42); ctx.quadraticCurveTo(-70, -96, 118, -76); ctx.quadraticCurveTo(152, 18, 48, 66); ctx.quadraticCurveTo(-62, 96, -130, 42); ctx.closePath(); };
  leaf(); fillStroke(ctx, '#c98a3a', 8);
  ctx.save(); leaf(); ctx.clip();
  ctx.fillStyle = 'rgba(255,230,180,.4)'; ctx.fillRect(-140, -100, 300, 52);
  ctx.fillStyle = 'rgba(110,60,10,.28)'; ctx.fillRect(-140, 30, 300, 76);
  const R = rng(83); ctx.fillStyle = 'rgba(110,60,10,.4)';
  for (let i = 0; i < 12; i++) { circle(ctx, -110 + R() * 240, -70 + R() * 130, 5 + R() * 10); ctx.fill(); }
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-126, 40); ctx.quadraticCurveTo(0, -16, 126, -68);
  ctx.lineWidth = 7; ctx.strokeStyle = '#8a5a20'; ctx.lineCap = 'round'; ctx.stroke();
  for (const [vx, vy] of [[-70, 4], [-8, -14], [54, -34]]) {
    line(ctx, vx, vy, vx + 24, vy + 32, 4.5, 'rgba(138,90,32,.75)');
    line(ctx, vx, vy, vx + 6, vy - 28, 4.5, 'rgba(138,90,32,.75)');
  }
  ctx.beginPath(); ctx.moveTo(-130, 42); ctx.quadraticCurveTo(-182, 66, -206, 112);
  ctx.lineWidth = 9; ctx.strokeStyle = '#8a5a20'; ctx.stroke();
  ctx.restore();
}
function drawOpenBook(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 96, 270, 30); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const cover = () => { ctx.beginPath(); ctx.moveTo(-268, -84); ctx.quadraticCurveTo(-130, -122, 0, -88); ctx.quadraticCurveTo(130, -122, 268, -84); ctx.lineTo(268, 82); ctx.quadraticCurveTo(130, 44, 0, 80); ctx.quadraticCurveTo(-130, 44, -268, 82); ctx.closePath(); };
  cover(); fillStroke(ctx, '#c94f4f', 8);
  for (const sd of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -78); ctx.quadraticCurveTo(sd * 128, -112, sd * 246, -76);
    ctx.lineTo(sd * 246, 66); ctx.quadraticCurveTo(sd * 128, 32, 0, 66); ctx.closePath();
    fillStroke(ctx, '#fffaf0', 6);
  }
  line(ctx, 0, -78, 0, 66, 6, 'rgba(140,110,70,.6)');
  // gambar cerita di halaman kiri: matahari + rumah kecil; teks garis kanan
  circle(ctx, -168, -34, 27); fillStroke(ctx, '#ffd23a', 5);
  rrect(ctx, -112, -8, 72, 52, 5); fillStroke(ctx, '#f0d7ae', 5);
  path(ctx, [[-122, -8], [-76, -48], [-30, -8]]); fillStroke(ctx, '#c44a30', 5);
  ctx.strokeStyle = 'rgba(90,80,70,.65)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(42, -44 + i * 30);
    ctx.lineTo(42 + 150 - (i % 2) * 44, -44 + i * 30); ctx.stroke();
  }
  ctx.restore();
}
function drawLetter(ctx, x, y, s, rot = -.06) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -190, -240, 380, 480, 14); fillStroke(ctx, '#fffaf0', 8);
  ctx.save(); rrect(ctx, -190, -240, 380, 480, 14); ctx.clip();
  ctx.fillStyle = 'rgba(240,200,130,.25)'; ctx.fillRect(-190, 150, 380, 90);
  ctx.restore();
  text(ctx, 'terima kasih', 0, -128, 50, '#c94f4f', null, 0);
  text(ctx, 'sudah rajin!', 0, -48, 50, '#c94f4f', null, 0);
  ctx.strokeStyle = 'rgba(90,80,70,.6)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-138, 36 + i * 44);
    ctx.lineTo(138 - (i % 2) * 70, 36 + i * 44); ctx.stroke();
  }
  // tanda tangan + stempel bintang guru
  ctx.beginPath(); ctx.moveTo(48, 196); ctx.quadraticCurveTo(96, 150, 122, 192); ctx.quadraticCurveTo(142, 220, 168, 186);
  ctx.lineWidth = 7; ctx.strokeStyle = '#2a4f9e'; ctx.stroke();
  star5(ctx, -122, 178, 38, .2, '#ffd23a');
  circle(ctx, -122, 178, 52); ctx.lineWidth = 5; ctx.strokeStyle = '#e0392f'; ctx.stroke();
  ctx.restore();
}
function drawShoppingBag(ctx, x, y, s, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 132, 168, 28); ctx.fillStyle = 'rgba(40,20,30,.24)'; ctx.fill();
  // pegangan
  ctx.beginPath(); ctx.moveTo(-82, -108); ctx.quadraticCurveTo(0, -218, 82, -108);
  ctx.lineWidth = 20; ctx.strokeStyle = '#8a6a3a'; ctx.lineCap = 'round'; ctx.stroke();
  const body = () => { ctx.beginPath(); ctx.moveTo(-150, -112); ctx.lineTo(150, -112); ctx.lineTo(126, 128); ctx.quadraticCurveTo(0, 150, -126, 128); ctx.closePath(); };
  body(); fillStroke(ctx, '#57a04e', 9);
  ctx.save(); body(); ctx.clip();
  for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.16)' : 'rgba(20,80,30,.18)'; ctx.fillRect(-160, -112 + i * 38, 320, 18); }
  for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(20,80,30,.14)'; ctx.fillRect(-150 + i * 40, -120, 18, 280); }
  ctx.restore();
  if (open > 0) {
    ctx.save(); ctx.globalAlpha = clamp(open);
    ellipse(ctx, 0, -110, 132, 30); fillStroke(ctx, '#1e4020', 7);
    ctx.restore();
  }
  body(); fillStroke(ctx, null, 9);
  text(ctx, 'WARUNG', 0, 30, 52, '#fff', INK, 7);
  ctx.restore();
}
// kertas daftar utang: coretan garis saja, TANPA nama terbaca
function drawDebtList(ctx, x, y, s, rot = .1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -118, -168, 236, 336, 12); fillStroke(ctx, '#fff6dd', 7);
  text(ctx, 'UTANG', 0, -112, 52, '#c0392b', null, 0);
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const yy = -56 + i * 40;
    ctx.strokeStyle = 'rgba(70,60,50,.75)'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-88, yy);
    ctx.bezierCurveTo(-50, yy - 13, -26, yy + 12, 8, yy - 4); ctx.stroke();
    ctx.strokeStyle = '#c0392b';
    ctx.beginPath(); ctx.moveTo(42, yy); ctx.lineTo(88 - (i % 3) * 14, yy); ctx.stroke();
  }
  ctx.restore();
}
