// ---------- episode hadiah tetangga: dua rumah, gerbang, melati ----------
// Geografi tetap: rumah Tao kiri, rumah Bu Lastri kanan, gerbang bambu tengah,
// pot melati di halaman kanan. Pagi cerah sepanjang episode.

// teks besar anti-overflow: ukur lebar asli, kecilkan agar muat maxW
// setelah pop backOut maksimum (~1.03x) DAN zoom kamera shot (<=1.12x
// di sekitar pusat 540,1010; teks di x=540 aman, maxW dibatasi 800
// sehingga tepi terburuk 540+-400*1.03*1.12 = 79..1001, masih di frame
// dengan margin; label dipusatkan dan pendek).
function fitText(ctx, str, x, y, size, col = '#ffd23a', maxW = 800, k = 1) {
  if (k <= 0) return;
  ctx.save();
  ctx.font = `700 ${size}px Poppins`;
  const w = ctx.measureText(str).width;
  const fit = Math.min(1, (maxW / 1.06) / Math.max(w, 1));
  const pop = .7 + .3 * backOut(clamp(k));
  ctx.translate(x, y); ctx.scale(fit * pop, fit * pop); ctx.rotate(-.02);
  ctx.globalAlpha = clamp(k * 2);
  text(ctx, str, 0, 0, size, col, INK, Math.max(8, size * .16));
  ctx.restore();
}

// rumah tetangga kanan: dinding krem, atap biru, jendela + pintu + teras
function drawNeighborHouse(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  rrect(ctx, 0, -420, 520, 420, 8); fillStroke(ctx, '#f0dfbc', 6);
  ctx.save(); rrect(ctx, 0, -420, 520, 420, 8); ctx.clip();
  ctx.strokeStyle = 'rgba(150,110,60,.35)'; ctx.lineWidth = 4;
  for (let y = -368; y < 0; y += 52) line(ctx, 0, y, 520, y, 4, 'rgba(150,110,60,.35)');
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ctx.fillRect(0, -420, 130, 420);
  ctx.fillStyle = 'rgba(90,60,20,.18)'; ctx.fillRect(400, -420, 120, 420);
  ctx.restore();
  // jendela kiri + tirai bunga
  rrect(ctx, 56, -348, 148, 176, 6); fillStroke(ctx, '#7a5a34', 6);
  rrect(ctx, 72, -332, 116, 144, 4); fillStroke(ctx, '#bfe6f2', 4);
  line(ctx, 130, -332, 130, -188, 5, '#7a5a34'); line(ctx, 72, -260, 188, -260, 5, '#7a5a34');
  ctx.fillStyle = 'rgba(201,79,124,.55)'; ctx.fillRect(72, -332, 30, 144); ctx.fillRect(158, -332, 30, 144);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; path(ctx, [[108, -328], [140, -328], [116, -196], [98, -196]]); ctx.fill();
  // pintu kanan
  rrect(ctx, 312, -356, 146, 356, 6); fillStroke(ctx, '#6a4a8c', 6);
  rrect(ctx, 330, -338, 110, 136, 4); fillStroke(ctx, '#7d5aa3', 4);
  rrect(ctx, 330, -178, 110, 148, 4); fillStroke(ctx, '#7d5aa3', 4);
  circle(ctx, 332, -186, 10); fillStroke(ctx, '#e8c04a', 4);
  // teras semen + tiang
  path(ctx, [[-56, 0], [580, 0], [638, 70], [-102, 70]]); fillStroke(ctx, '#d8c6a8', 6);
  ctx.fillStyle = 'rgba(90,70,50,.22)'; ctx.fillRect(-102, 54, 740, 16);
  for (const px of [6, 486]) { rrect(ctx, px, -420, 32, 420, 6); fillStroke(ctx, '#7a5a34', 5); }
  // atap genteng biru
  const roof = () => { ctx.beginPath(); ctx.moveTo(-96, -412); ctx.lineTo(140, -626); ctx.lineTo(470, -626); ctx.lineTo(624, -412); ctx.closePath(); };
  roof(); ctx.fillStyle = '#3a6ea8'; ctx.fill();
  ctx.save(); roof(); ctx.clip();
  for (let r = 0; r < 6; r++) {
    const y = -626 + r * 40;
    for (let cx = -110; cx < 640; cx += 56) {
      ctx.beginPath(); ctx.arc(cx + (r % 2) * 28, y + 38, 27, Math.PI, 0);
      ctx.fillStyle = r % 2 ? '#326294' : '#447cb8'; ctx.fill();
      ctx.strokeStyle = 'rgba(20,40,80,.5)'; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255,255,255,.16)'; path(ctx, [[-96, -412], [140, -626], [280, -626], [110, -412]]); ctx.fill();
  ctx.restore(); roof(); fillStroke(ctx, null, 7);
  rrect(ctx, 130, -648, 350, 34, 14); fillStroke(ctx, '#2c5684', 6);
  ctx.restore();
}

// latar dua rumah pagi: Tao kiri, Bu Lastri kanan, halaman + jalan tanah tengah
function duaRumahBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#45a8ec', '#e6f7df', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 170 + Math.sin(t * .3) * 18, 250, 100, 1);
  drawCloud(ctx, 700 + Math.sin(t * .24 + 2) * 16, 150, 76, 2);
  drawCloud(ctx, -80 + Math.sin(t * .28) * 14, 520, 68, 4, .9);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 760, 420, 980); ctx.quadraticCurveTo(820, 800, 1250, 960);
  ctx.quadraticCurveTo(1550, 850, 1800, 1020); ctx.lineTo(1800, 1200); ctx.lineTo(-700, 1200); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  applyCam(ctx, cam, 1);
  const gy = 1240;
  const g = ctx.createLinearGradient(0, gy, 0, 2400);
  g.addColorStop(0, '#69b854'); g.addColorStop(.35, '#57a047'); g.addColorStop(1, '#3f7d36');
  ctx.fillStyle = g; ctx.fillRect(-900, gy, 2900, 1500);
  // petak tanah halaman + jalan setapak ke gerbang tengah
  ctx.beginPath(); ctx.ellipse(560, gy + 450, 680, 220, 0, 0, TAU); ctx.fillStyle = '#c9a068'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(560, gy + 450, 680, 220, 0, 0, TAU); ctx.strokeStyle = 'rgba(120,80,40,.35)'; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(470, gy + 30); ctx.lineTo(620, gy + 30); ctx.lineTo(760, 2050); ctx.lineTo(300, 2050); ctx.closePath();
  ctx.fillStyle = 'rgba(222,190,140,.85)'; ctx.fill();
  ctx.strokeStyle = 'rgba(120,80,40,.3)'; ctx.lineWidth = 5; ctx.stroke();
  const R = rng(31);
  ctx.strokeStyle = 'rgba(30,90,35,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 80; i++) {
    const x = -500 + R() * 2100, y = gy + 30 + R() * 950, s = .5 + (y - gy) / 700;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 18 * s, x + 10 * s, y - 26 * s);
    ctx.moveTo(x + 8 * s, y); ctx.quadraticCurveTo(x + 8 * s, y - 14 * s, x + 16 * s, y - 20 * s); ctx.stroke();
  }
  // bunga-bunga kecil di rumput
  const Rf = rng(47);
  for (let i = 0; i < 26; i++) {
    const x = -200 + Rf() * 1500, y = gy + 90 + Rf() * 760, r = 6 + Rf() * 7;
    circle(ctx, x, y, r); ctx.fillStyle = ['#ffd23a', '#ff9ec4', '#ffffff'][i % 3]; ctx.fill();
    circle(ctx, x, y, r * .4); ctx.fillStyle = '#e8871e'; ctx.fill();
  }
  drawHouse(ctx, -110, gy + 40, .98, t);
  drawNeighborHouse(ctx, 648, gy + 40, .98, t);
}

// pagar bambu dua sisi + gerbang tengah yang bisa membuka (openK 0..1)
// pagar di y dasar 1430, gerbang x 470..640
function drawGateFence(ctx, t, openK = 0) {
  drawBambooFence(ctx, -260, 1445, 700, 215);
  drawBambooFence(ctx, 660, 1445, 700, 215);
  // tiang gerbang
  for (const px of [452, 640]) { rrect(ctx, px, 1218, 30, 232, 9); fillStroke(ctx, '#8a5428', 5); }
  // daun gerbang berayun membuka ke kanan (skala x menyusut + miring)
  ctx.save();
  ctx.translate(482, 1445);
  const sq = 1 - openK * .78;
  ctx.scale(sq, 1); ctx.rotate(-openK * .06);
  for (let bx = 0; bx < 150; bx += 38) {
    rrect(ctx, bx, -205 + Math.sin(bx * .7) * 8, 27, 205, 9); fillStroke(ctx, '#d8b46e', 4);
    ctx.fillStyle = 'rgba(120,85,35,.5)';
    for (let y = -150; y < -20; y += 58) ctx.fillRect(bx + 2, y, 23, 6);
  }
  rrect(ctx, -8, -168, 168, 18, 8); fillStroke(ctx, '#a8823f', 4);
  rrect(ctx, -8, -72, 168, 18, 8); fillStroke(ctx, '#a8823f', 4);
  circle(ctx, 138, -118, 11); fillStroke(ctx, '#8a5428', 4);
  ctx.restore();
}

// sekuntum melati: tangkai hijau, daun, kelopak putih, tengah kuning.
// (x,y) = pusat bunga, s = radius bunga px, rot = kemiringan tangkai
function drawMelati(ctx, x, y, s = 34, rot = 0, droop = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  // tangkai ke bawah
  ctx.beginPath(); ctx.moveTo(0, s * .4);
  ctx.quadraticCurveTo(s * (.3 + droop * 1.2), s * 1.6, s * (.15 + droop * 2.2), s * 3.1);
  ctx.lineWidth = Math.max(4, s * .16); ctx.strokeStyle = droop > .5 ? '#8a7a3a' : '#3f8a3a'; ctx.lineCap = 'round'; ctx.stroke();
  // daun
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * s * .18, s * (1.5 + (sd > 0 ? .5 : 0))); ctx.rotate(sd * (.8 + droop * .5));
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(s * .9, -s * .42, s * 1.55, 0);
    ctx.quadraticCurveTo(s * .9, s * .42, 0, 0); ctx.closePath();
    fillStroke(ctx, droop > .5 ? '#a8944e' : '#4da34a', Math.max(3, s * .1));
    ctx.restore();
  }
  // kelopak putih 6
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU - Math.PI / 2;
    ctx.save(); ctx.rotate(a); ctx.translate(0, -s * .62);
    ellipse(ctx, 0, 0, s * .34, s * .62);
    fillStroke(ctx, droop > .5 ? '#e8ddc0' : '#ffffff', Math.max(3, s * .1));
    ctx.restore();
  }
  circle(ctx, 0, 0, s * .34); fillStroke(ctx, '#ffd23a', Math.max(3, s * .1));
  circle(ctx, -s * .1, -s * .1, s * .1); ctx.fillStyle = '#fff3b0'; ctx.fill();
  ctx.restore();
}

// pot terakota; mode: 'layu' tangkai kering menunduk | 'kosong' tanah saja |
// 'mekar' rumpun melati segar. (x,y) = dasar pot, s = skala (lebar ~190*s)
function drawPot(ctx, x, y, s = 1, mode = 'layu', t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 105, 18); ctx.fillStyle = 'rgba(40,20,30,.24)'; ctx.fill();
  if (mode === 'layu') {
    // tangkai kering menunduk + daun cokelat
    ctx.beginPath(); ctx.moveTo(0, -128);
    ctx.quadraticCurveTo(30, -248, 92, -272); ctx.quadraticCurveTo(138, -288, 146, -214);
    ctx.lineWidth = 9; ctx.strokeStyle = '#8a6a34'; ctx.lineCap = 'round'; ctx.stroke();
    for (const [lx, ly, lr] of [[48, -256, .7], [104, -276, 1.15], [144, -218, 1.7], [10, -222, -.5]]) {
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(lr);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(34, -15, 58, 0);
      ctx.quadraticCurveTo(34, 15, 0, 0); ctx.closePath(); fillStroke(ctx, '#b08a42', 4);
      ctx.restore();
    }
  } else if (mode === 'mekar') {
    const sway = Math.sin(t * 1.8) * 4;
    for (const [fx, fy, fs] of [[-58, -215, 30], [0, -258, 36], [58, -218, 30], [-28, -178, 24], [34, -182, 24]]) {
      drawMelati(ctx, fx + sway * (fy / -220), fy, fs, (fx / 300), 0);
    }
  }
  // badan pot
  const body = () => { ctx.beginPath(); ctx.moveTo(-88, -118); ctx.lineTo(88, -118); ctx.lineTo(66, 0); ctx.lineTo(-66, 0); ctx.closePath(); };
  body(); fillStroke(ctx, '#c25e3a', 6);
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,220,190,.28)'; ctx.fillRect(-88, -118, 44, 118);
  ctx.fillStyle = 'rgba(80,30,10,.25)'; ctx.fillRect(38, -118, 60, 118);
  ctx.strokeStyle = 'rgba(120,50,25,.5)'; ctx.lineWidth = 4;
  line(ctx, -84, -72, 84, -72, 4, 'rgba(120,50,25,.5)');
  ctx.restore();
  rrect(ctx, -98, -140, 196, 34, 10); fillStroke(ctx, '#a84e2e', 6);
  ellipse(ctx, 0, -138, 82, 13); fillStroke(ctx, '#5a3a22', 4);
  ctx.restore();
}

// gembor siram hijau; (x,y) = tengah badan, tilt = kemiringan menuang,
// pour 0..1 = aliran air dari corong ke bawah
function drawWateringCan(ctx, x, y, s = 1, tilt = 0, pour = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  if (pour > 0) {
    ctx.save(); ctx.globalAlpha = .85 * pour; ctx.strokeStyle = '#8fd0f5'; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const off = (i - 2) * 13, wob = Math.sin(t * 22 + i * 2.1) * 5;
      ctx.lineWidth = 5 - Math.abs(i - 2);
      ctx.beginPath(); ctx.moveTo(-118 + off * .4, 34);
      ctx.quadraticCurveTo(-140 + off, 110, -132 + off + wob, 196); ctx.stroke();
    }
    ctx.restore();
  }
  // corong kiri
  path(ctx, [[-38, -6], [-112, 22], [-104, 48], [-34, 34]]); fillStroke(ctx, '#3f9a6a', 5);
  ellipse(ctx, -110, 35, 15, 17, .5); fillStroke(ctx, '#2f7a52', 5);
  // badan
  rrect(ctx, -52, -52, 112, 104, 16); fillStroke(ctx, '#4db37e', 6);
  ctx.save(); rrect(ctx, -52, -52, 112, 104, 16); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-52, -52, 34, 104);
  ctx.fillStyle = 'rgba(15,60,35,.25)'; ctx.fillRect(28, -52, 40, 104);
  ctx.restore();
  ellipse(ctx, 4, -52, 34, 11); fillStroke(ctx, '#2f7a52', 5);
  // gagang atas + belakang
  ctx.beginPath(); ctx.arc(4, -52, 40, Math.PI, 0); ctx.lineWidth = 11; ctx.strokeStyle = '#2f7a52'; ctx.stroke();
  ctx.beginPath(); ctx.arc(62, 0, 34, -1.25, 1.25); ctx.lineWidth = 11; ctx.stroke();
  ctx.restore();
}

// hati kecil melayang
function drawHeart(ctx, x, y, s, alpha = 1, col = '#ff6b8a') {
  if (alpha <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(alpha);
  ctx.beginPath();
  ctx.moveTo(0, .55);
  ctx.bezierCurveTo(-1.15, -.25, -.62, -1.05, 0, -.45);
  ctx.bezierCurveTo(.62, -1.05, 1.15, -.25, 0, .55);
  ctx.closePath(); fillStroke(ctx, col, .12);
  ellipse(ctx, -.34, -.42, .16, .1, -.5); ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
  ctx.restore();
}

// buket daun pisang raksasa Pak Darman; (x,y) = titik genggam tangkai
function drawLeafBouquet(ctx, x, y, s = 1, sway = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(sway); ctx.scale(s, s);
  const leaf = (ang, len, col) => {
    ctx.save(); ctx.rotate(ang);
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-len * .2, -len * .55, 0, -len);
    ctx.quadraticCurveTo(len * .2, -len * .55, 0, 0); ctx.closePath();
    fillStroke(ctx, col, 6);
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(4, -len * .5, 0, -len + 12);
    ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(25,80,30,.55)'; ctx.stroke();
    ctx.restore();
  };
  leaf(-.72, 330, '#3f9a44'); leaf(-.38, 385, '#55b04e'); leaf(0, 420, '#63bb52');
  leaf(.38, 385, '#4da34a'); leaf(.72, 330, '#3f9a44');
  // tangkai + pita merah
  path(ctx, [[-26, -6], [26, -6], [13, 96], [-13, 96]]); fillStroke(ctx, '#7fae4e', 5);
  path(ctx, [[0, 26], [-52, 2], [-46, 52]]); fillStroke(ctx, '#e0392f', 5);
  path(ctx, [[0, 26], [52, 2], [46, 52]]); fillStroke(ctx, '#e0392f', 5);
  circle(ctx, 0, 27, 15); fillStroke(ctx, '#b02820', 5);
  ctx.restore();
}

// gelembung kenangan lembut: melati + hati di dalam lingkaran krem
function drawMemoryBubble(ctx, x, y, r, k, t) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k);
  const pop = .7 + .3 * backOut(clamp(k));
  ctx.translate(x, y); ctx.scale(pop, pop);
  circle(ctx, 0, 0, r); fillStroke(ctx, 'rgba(255,246,222,.94)', 7, 'rgba(160,110,60,.8)');
  ctx.save(); circle(ctx, 0, 0, r - 6); ctx.clip();
  ctx.fillStyle = 'rgba(255,214,150,.5)'; ctx.fillRect(-r, r * .35, r * 2, r);
  drawMelati(ctx, -r * .34, -r * .18, r * .3, -.14, 0);
  drawMelati(ctx, r * .3, -r * .3, r * .24, .16, 0);
  drawHeart(ctx, r * .08, r * .34 + Math.sin(t * 2.4) * 5, r * .3, .95);
  ctx.restore();
  // ekor gelembung
  circle(ctx, -r * .72, r * .86, r * .17); fillStroke(ctx, 'rgba(255,246,222,.94)', 5, 'rgba(160,110,60,.8)');
  circle(ctx, -r * 1.0, r * 1.14, r * .1); fillStroke(ctx, 'rgba(255,246,222,.94)', 4, 'rgba(160,110,60,.8)');
  ctx.restore();
}
