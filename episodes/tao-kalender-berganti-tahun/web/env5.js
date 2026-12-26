// ---------- episode lampu jalan: tikungan kampung senja -> malam ----------
// Desain lampu terkunci: tiang besi hijau tua, kepala membulat seperti topi,
// mata besar di bohlam, cahaya kuning hangat. Takut = kedip + gemetar;
// berani = cahaya stabil, lingkaran terang melebar.
const LAMP = { pole: '#1f4d3a', poleD: '#173a2c', bulb: '#ffe9a8', bulbDim: '#d9c48f', cap: '#265c46' };

// teks besar yang dijamin tidak overflow: ukur lebar asli, kecilkan bila perlu
function fitText(ctx, str, x, y, size, col = '#ffd23a', maxW = 900, k = 1) {
  if (k <= 0) return;
  ctx.save();
  ctx.font = `700 ${size}px Poppins`;
  const w = ctx.measureText(str).width;
  const fit = Math.min(1, maxW / Math.max(w, 1));
  const pop = .7 + .3 * backOut(clamp(k));
  ctx.translate(x, y); ctx.scale(fit * pop, fit * pop); ctx.rotate(-.02);
  ctx.globalAlpha = clamp(k * 2);
  text(ctx, str, 0, 0, size, col, INK, Math.max(8, size * .16));
  ctx.restore();
}

// dusk: 0 = matahari tenggelam jingga, 1 = malam biru gelap berbintang
function tikunganBG(ctx, t, cam, o = {}) {
  const d = clamp(o.dusk != null ? o.dusk : 1);
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1250);
  g.addColorStop(0, mix('#4a5aa8', '#0e1a3d', d));
  g.addColorStop(.55, mix('#c65f7e', '#1d2f5e', d));
  g.addColorStop(1, mix('#ffc46b', '#33507e', d));
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1700);
  // bintang muncul bertahap
  const sa = clamp(d * 1.5 - .3);
  if (sa > 0) {
    const R = rng(77);
    for (let i = 0; i < 90; i++) {
      const x = -500 + R() * 2100, y = -200 + R() * 780, r = 1.6 + R() * 3;
      const tw = .55 + .45 * Math.sin(t * (1.5 + R() * 2) + i * 1.7);
      ctx.save(); ctx.globalAlpha = sa * tw; circle(ctx, x, y, r);
      ctx.fillStyle = '#fff7d6'; ctx.fill(); ctx.restore();
    }
  }
  // matahari tenggelam di kiri, bulan sabit naik di kanan
  if (d < .85) {
    ctx.save(); ctx.globalAlpha = 1 - d * 1.1;
    const sx = 628, sy = 782 + d * 230;
    const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 300);
    sg.addColorStop(0, 'rgba(255,190,90,.85)'); sg.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = sg; ctx.fillRect(sx - 320, sy - 320, 640, 640);
    circle(ctx, sx, sy, 84); ctx.fillStyle = '#ffdf8a'; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(160,70,30,.6)'; ctx.stroke();
    ctx.restore();
  }
  if (d > .25) {
    ctx.save(); ctx.globalAlpha = clamp((d - .25) * 1.6);
    circle(ctx, 905, 215, 58); ctx.fillStyle = '#f7e8b0'; ctx.fill();
    circle(ctx, 935, 198, 50); ctx.fillStyle = mix('#c65f7e', '#16264d', d); ctx.fill();
    ctx.restore();
  }
  drawCloud(ctx, 240 + Math.sin(t * .25) * 16, 330, 92, 5, .38);
  drawCloud(ctx, 720 + Math.sin(t * .2 + 2) * 18, 470, 66, 6, .3);
  applyCam(ctx, cam, .45);
  // bukit + rumah-rumah kecil jendela menyala
  ctx.beginPath(); ctx.moveTo(-700, 1120);
  ctx.quadraticCurveTo(-100, 830, 420, 1020); ctx.quadraticCurveTo(820, 860, 1250, 1000);
  ctx.quadraticCurveTo(1550, 900, 1800, 1060); ctx.lineTo(1800, 1250); ctx.lineTo(-700, 1250); ctx.closePath();
  ctx.fillStyle = mix('#4a7a52', '#1d3a34', d); ctx.fill();
  const house = (x, base, s, seed) => {
    ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
    rrect(ctx, -110, -150, 220, 150, 6); fillStroke(ctx, mix('#7a5638', '#3d2c3a', d), 5);
    path(ctx, [[-140, -145], [0, -235], [140, -145]]); fillStroke(ctx, mix('#8f3a28', '#2c2030', d), 5);
    const R = rng(seed);
    for (const wx of [-72, 28]) {
      rrect(ctx, wx, -112, 46, 56, 4);
      ctx.fillStyle = `rgba(255,205,110,${.25 + d * .75})`; ctx.fill();
      ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(20,12,20,.8)'; ctx.stroke();
      if (R() > .4) { ctx.fillStyle = 'rgba(90,40,30,.55)'; ctx.fillRect(wx, -112, 12, 56); }
    }
    ctx.restore();
  };
  house(-190, 1190, 1.05, 3); house(1150, 1170, 1.2, 8); house(1480, 1210, .9, 13);
  applyCam(ctx, cam, 1);
  // tanah rumput malam
  const gy = 1240;
  const gg = ctx.createLinearGradient(0, gy, 0, 2400);
  gg.addColorStop(0, mix('#4d8a44', '#234d33', d));
  gg.addColorStop(1, mix('#356b31', '#16301f', d));
  ctx.fillStyle = gg; ctx.fillRect(-900, gy, 2900, 1500);
  // jalan tanah tikungan (dari kanan jauh melengkung ke kiri depan)
  ctx.beginPath();
  ctx.moveTo(1500, 1260);
  ctx.quadraticCurveTo(900, 1330, 760, 1560);
  ctx.quadraticCurveTo(620, 1790, 60, 2050);
  ctx.lineTo(-500, 2050);
  ctx.quadraticCurveTo(240, 1760, 420, 1500);
  ctx.quadraticCurveTo(560, 1300, 1050, 1235);
  ctx.closePath();
  ctx.fillStyle = mix('#c9a068', '#6e5a44', d); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(60,40,20,.4)'; ctx.stroke();
  // kerikil + rumput
  const R = rng(31);
  ctx.strokeStyle = `rgba(20,60,30,${.5 - d * .2})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = -500 + R() * 2100, y = gy + 30 + R() * 900, s = .5 + (y - gy) / 700;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 18 * s, x + 10 * s, y - 26 * s); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,240,210,.35)';
  for (let i = 0; i < 26; i++) { ellipse(ctx, 100 + R() * 1100, 1330 + R() * 620, 7 + R() * 12, 4 + R() * 5); ctx.fill(); }
  // pagar bambu jauh kanan
  drawBambooFence(ctx, 1020, 1285, 640, 190);
  // kunang-kunang saat malam
  if (d > .45) {
    const Rf = rng(55);
    for (let i = 0; i < 14; i++) {
      const bx = Rf() * 1150, by = 1050 + Rf() * 620;
      const x = bx + Math.sin(t * .7 + i * 2.3) * 42, y = by + Math.cos(t * .9 + i * 1.6) * 26;
      const a = clamp((d - .45) * 2) * (.35 + .65 * Math.abs(Math.sin(t * 1.3 + i * 2.1)));
      ctx.save(); ctx.globalAlpha = a;
      const fg = ctx.createRadialGradient(x, y, 1, x, y, 26);
      fg.addColorStop(0, 'rgba(220,255,150,.95)'); fg.addColorStop(1, 'rgba(220,255,150,0)');
      ctx.fillStyle = fg; ctx.fillRect(x - 28, y - 28, 56, 56);
      circle(ctx, x, y, 4); ctx.fillStyle = '#eaffb0'; ctx.fill(); ctx.restore();
    }
  }
}

// pohon mangga besar (sumber bayangan bergerak); x = pangkal batang
function drawMangoTree(ctx, x, base, s, t, dusk = 1) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  const sway = Math.sin(t * 1.1) * .012;
  ctx.rotate(sway);
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-18, -300, -52, -470);
  ctx.lineTo(38, -470); ctx.quadraticCurveTo(26, -280, 40, 0); ctx.closePath();
  fillStroke(ctx, mix('#6e4a2c', '#33241e', dusk), 6);
  for (const [bx, by, ang] of [[-30, -430, -.7], [10, -455, .15], [34, -420, .75]]) {
    ctx.save(); ctx.translate(bx, by); ctx.rotate(ang + Math.sin(t * 1.3 + bx) * .02);
    rrect(ctx, -13, -190, 26, 200, 11); fillStroke(ctx, mix('#6e4a2c', '#33241e', dusk), 5); ctx.restore();
  }
  const blobs = [[-190, -600, 150], [-40, -690, 175], [130, -620, 155], [-110, -520, 130], [60, -510, 135], [0, -600, 150]];
  for (const [cx, cy, r] of blobs) {
    circle(ctx, cx + Math.sin(t * 1.2 + cx) * 5, cy, r);
    fillStroke(ctx, mix('#3f7d36', '#173d28', dusk), 6);
  }
  for (const [cx, cy, r] of blobs) {
    circle(ctx, cx - r * .3, cy - r * .35, r * .45);
    ctx.fillStyle = `rgba(190,255,170,${.16 - dusk * .08})`; ctx.fill();
  }
  // buah mangga menggantung
  for (const [mx, my] of [[-210, -500], [-70, -455], [90, -470], [190, -545], [10, -420]]) {
    line(ctx, mx, my - 34, mx, my - 8, 4, 'rgba(30,60,30,.8)');
    ellipse(ctx, mx, my + 14, 21, 27, .2); fillStroke(ctx, mix('#f2b52a', '#8a6a2a', dusk), 4);
  }
  ctx.restore();
}

// bayangan pohon di tanah yang bergerak kena angin (jelas bukan hantu:
// bentuknya daun + ranting, bergerak seirama tiupan)
function drawTreeShadow(ctx, x, y, s, t, alpha = .4) {
  ctx.save(); ctx.translate(x + Math.sin(t * 1.1) * 26, y); ctx.scale(s, s * .42);
  ctx.globalAlpha = alpha; ctx.fillStyle = '#0d1526';
  const blobs = [[-190, -60, 130], [-30, -110, 155], [140, -70, 135], [-90, 30, 115], [80, 40, 120]];
  ctx.beginPath();
  for (const [cx, cy, r] of blobs) {
    const wob = Math.sin(t * 1.7 + cx * .05) * 14;
    ctx.moveTo(cx + wob + r, cy); ctx.arc(cx + wob, cy, r, 0, TAU);
  }
  ctx.fill();
  ctx.restore();
}

// pos ronda bambu: platform + atap + tiang; (x,y) = tengah platform atas
function drawPosRonda(ctx, x, y, s = 1, dusk = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // tiang belakang
  for (const px of [-255, 255]) { rrect(ctx, px - 17, -560, 34, 560, 8); fillStroke(ctx, mix('#a97a4c', '#5c4630', dusk), 5); }
  // dinding bambu belakang rendah
  ctx.save(); ctx.globalAlpha = .9;
  for (let bx = -265; bx < 265; bx += 40) { rrect(ctx, bx, -300, 28, 300, 8); fillStroke(ctx, mix('#c8a45e', '#6e5a38', dusk), 4); }
  ctx.restore();
  // atap genteng
  const roof = () => { ctx.beginPath(); ctx.moveTo(-340, -545); ctx.lineTo(-150, -720); ctx.lineTo(150, -720); ctx.lineTo(340, -545); ctx.closePath(); };
  roof(); ctx.fillStyle = mix('#c44a30', '#5e2a30', dusk); ctx.fill();
  ctx.save(); roof(); ctx.clip();
  for (let r = 0; r < 5; r++) for (let cx = -350; cx < 360; cx += 58) {
    ctx.beginPath(); ctx.arc(cx + (r % 2) * 29, -700 + r * 38, 28, Math.PI, 0);
    ctx.fillStyle = r % 2 ? 'rgba(0,0,0,.16)' : 'rgba(255,220,180,.13)'; ctx.fill();
  }
  ctx.restore(); roof(); fillStroke(ctx, null, 7);
  rrect(ctx, -165, -742, 330, 30, 13); fillStroke(ctx, mix('#a83a26', '#4c2228', dusk), 6);
  // papan nama pos
  rrect(ctx, -108, 60, 216, 56, 10); fillStroke(ctx, '#f2e3c2', 5);
  text(ctx, 'POS RONDA', 0, 89, 38, '#5a3a1e', INK, 0);
  // platform bambu
  rrect(ctx, -300, 0, 600, 52, 12); fillStroke(ctx, mix('#c8a45e', '#7a6238', dusk), 6);
  for (let bx = -285; bx < 300; bx += 46) line(ctx, bx, 4, bx, 48, 5, 'rgba(90,60,25,.45)');
  for (const px of [-262, 262]) { rrect(ctx, px - 20, 48, 40, 130, 8); fillStroke(ctx, mix('#a97a4c', '#5c4630', dusk), 5); }
  ctx.restore();
}

// lingkaran cahaya lampu: kerucut + genangan terang di tanah
function drawLampGlow(ctx, x, headY, baseY, intensity, radius) {
  if (intensity <= .02) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const cone = ctx.createLinearGradient(0, headY, 0, baseY);
  cone.addColorStop(0, `rgba(255,214,110,${.34 * intensity})`);
  cone.addColorStop(1, `rgba(255,190,80,${.05 * intensity})`);
  ctx.beginPath(); ctx.moveTo(x - 60, headY + 40); ctx.lineTo(x + 60, headY + 40);
  ctx.lineTo(x + radius, baseY + 30); ctx.lineTo(x - radius, baseY + 30); ctx.closePath();
  ctx.fillStyle = cone; ctx.fill();
  const halo = ctx.createRadialGradient(x, headY, 20, x, headY, radius * 1.15);
  halo.addColorStop(0, `rgba(255,226,150,${.55 * intensity})`);
  halo.addColorStop(.45, `rgba(255,205,100,${.22 * intensity})`);
  halo.addColorStop(1, 'rgba(255,190,80,0)');
  ctx.fillStyle = halo; ctx.fillRect(x - radius * 1.2, headY - radius * 1.2, radius * 2.4, radius * 2.4);
  ctx.restore();
  ctx.save();
  const pool = ctx.createRadialGradient(x, baseY + 18, 20, x, baseY + 18, radius);
  pool.addColorStop(0, `rgba(255,222,140,${.5 * intensity})`);
  pool.addColorStop(1, 'rgba(255,200,90,0)');
  ctx.translate(x, baseY + 18); ctx.scale(1, .3); ctx.translate(-x, -(baseY + 18));
  ctx.fillStyle = pool; ctx.beginPath(); ctx.arc(x, baseY + 18, radius, 0, TAU); ctx.fill();
  ctx.restore();
}

// lampu jalan tokoh utama. o: {glow 0..1, mood 'scared'|'sad'|'brave'|'happy',
// look [x,y], shake amp px, armWave 0..1, blink}
function drawLamp(ctx, x, baseY, t, o = {}) {
  const glow = o.glow != null ? o.glow : 1;
  const mood = o.mood || 'happy';
  const shakeAmp = o.shake || 0;
  const sx = x + (shakeAmp ? Math.sin(t * 38) * shakeAmp + Math.sin(t * 23) * shakeAmp * .6 : 0);
  const headY = baseY - 1175, hr = 148;
  // bayangan kontak + alas
  ellipse(ctx, x, baseY + 14, 120, 24); ctx.fillStyle = 'rgba(10,10,25,.35)'; ctx.fill();
  path(ctx, [[x - 78, baseY + 8], [x - 48, baseY - 92], [x + 48, baseY - 92], [x + 78, baseY + 8]]);
  fillStroke(ctx, LAMP.poleD, 6);
  // tiang
  rrect(ctx, sx - 19, headY + 92, 38, baseY - headY - 150, 14); fillStroke(ctx, LAMP.pole, 6);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(sx - 12, headY + 110, 9, baseY - headY - 190);
  for (const ry of [baseY - 300, baseY - 640]) { rrect(ctx, sx - 27, ry, 54, 26, 9); fillStroke(ctx, LAMP.cap, 5); }
  // lengan kecil (gemetar saat takut, melambai pelan saat berani)
  const armY = baseY - 760;
  for (const sd of [-1, 1]) {
    const tremble = shakeAmp ? Math.sin(t * 34 + sd * 2) * .09 : 0;
    const wave = (o.armWave || 0) * Math.sin(t * 3.2 + sd) * .22;
    const lift = mood === 'scared' ? -.55 : mood === 'brave' || mood === 'happy' ? -.25 : .1;
    const ex = sx + sd * 118, ey = armY + 92 + lift * 120;
    const hx2 = ex + sd * 66, hy2 = ey - 58 + wave * 90 + tremble * 120;
    ctx.beginPath(); ctx.moveTo(sx + sd * 14, armY);
    ctx.quadraticCurveTo(ex, ey + 26, hx2, hy2);
    ctx.lineWidth = 17; ctx.strokeStyle = LAMP.pole; ctx.lineCap = 'round'; ctx.stroke();
    ctx.lineWidth = 17; ctx.strokeStyle = 'rgba(0,0,0,0)'; ctx.stroke();
    circle(ctx, hx2, hy2, 19); fillStroke(ctx, LAMP.pole, 5);
  }
  // leher + bohlam
  rrect(ctx, sx - 34, headY + hr - 26, 68, 74, 12); fillStroke(ctx, LAMP.cap, 6);
  const tilt = (mood === 'scared' ? Math.sin(t * 9) * .03 : Math.sin(t * 1.4) * .015) + (o.tilt || 0);
  ctx.save(); ctx.translate(sx, headY); ctx.rotate(tilt); ctx.translate(-sx, -headY);
  circle(ctx, sx, headY, hr);
  ctx.fillStyle = mix(LAMP.bulbDim, LAMP.bulb, clamp(glow)); ctx.fill();
  ctx.save(); circle(ctx, sx, headY, hr); ctx.clip();
  const bg2 = ctx.createRadialGradient(sx - 40, headY - 50, 20, sx, headY, hr * 1.25);
  bg2.addColorStop(0, `rgba(255,255,240,${.75 * glow})`);
  bg2.addColorStop(1, 'rgba(230,170,60,.28)');
  ctx.fillStyle = bg2; ctx.fillRect(sx - hr, headY - hr, hr * 2, hr * 2);
  ellipse(ctx, sx - hr * .42, headY - hr * .48, hr * .3, hr * .16, -.5);
  ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
  ctx.restore();
  circle(ctx, sx, headY, hr); fillStroke(ctx, null, 8);
  // topi lampu
  path(ctx, [[sx - hr * 1.22, headY - hr * .52], [sx - hr * .55, headY - hr * 1.28],
             [sx + hr * .55, headY - hr * 1.28], [sx + hr * 1.22, headY - hr * .52],
             [sx + hr * .7, headY - hr * .34], [sx - hr * .7, headY - hr * .34]]);
  fillStroke(ctx, LAMP.cap, 7);
  circle(ctx, sx, headY - hr * 1.34, 24); fillStroke(ctx, LAMP.poleD, 5);
  ctx.fillStyle = 'rgba(255,255,255,.2)';
  path(ctx, [[sx - hr * 1.05, headY - hr * .55], [sx - hr * .5, headY - hr * 1.18], [sx - hr * .18, headY - hr * 1.18], [sx - hr * .55, headY - hr * .5]]);
  ctx.fill();
  // wajah di bohlam
  const look = o.look || [0, 0];
  const blink = o.blink ? 1 : 0;
  for (const sd of [-1, 1]) {
    const ex = sx + sd * 52, ey = headY - 6;
    const er = mood === 'scared' ? 34 : 30;
    ellipse(ctx, ex, ey, er, er * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    if (!blink) {
      const px = ex + look[0] * 13, py = ey + look[1] * 13;
      circle(ctx, px, py, mood === 'scared' ? 10 : 13); ctx.fillStyle = INK; ctx.fill();
      circle(ctx, px - 4, py - 4, 4); ctx.fillStyle = '#fff'; ctx.fill();
    }
    // alis: miring takut / naik berani
    ctx.save(); ctx.translate(ex, ey - er - 20);
    ctx.rotate(sd * (mood === 'scared' ? -.42 : mood === 'sad' ? -.2 : .1));
    ctx.beginPath(); ctx.moveTo(-26, 4); ctx.quadraticCurveTo(0, -9, 26, 4);
    ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
  }
  // pipi
  ctx.save(); ctx.globalAlpha = mood === 'happy' || mood === 'brave' ? .55 : .25;
  ellipse(ctx, sx - 88, headY + 52, 27, 16); ellipse(ctx, sx + 88, headY + 52, 27, 16);
  ctx.fillStyle = '#ff9d7a'; ctx.fill(); ctx.restore();
  // mulut
  ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (mood === 'scared') { ellipse(ctx, sx, headY + 66, 17, 22); fillStroke(ctx, '#5a1e24', 6); }
  else if (mood === 'sad') { ctx.beginPath(); ctx.arc(sx, headY + 92, 30, Math.PI + .65, -.65); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(sx, headY + 38, 38, .45, Math.PI - .45); ctx.stroke(); }
  ctx.restore();
  if (mood === 'scared') {
    sweat(ctx, sx - hr - 26, headY - 30 + Math.sin(t * 7) * 8, 24, .9);
    sweat(ctx, sx + hr + 22, headY + 6 + Math.cos(t * 8) * 8, 19, .8);
  }
  return { headY, hr };
}

// kantong belanja di tangan Tao
function drawBag(ctx, x, y, s = 1, swing = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(swing); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 6, 34, Math.PI, 0); ctx.lineWidth = 9; ctx.strokeStyle = '#8a5a2a'; ctx.stroke();
  path(ctx, [[-58, 0], [58, 0], [48, 118], [-48, 118]]); fillStroke(ctx, '#e8dcc0', 6);
  ctx.fillStyle = 'rgba(120,80,40,.18)'; ctx.fillRect(14, 2, 40, 114);
  // sayuran menyembul
  ellipse(ctx, -24, -12, 24, 17, -.5); fillStroke(ctx, '#4da34a', 4);
  ellipse(ctx, 16, -18, 26, 18, .4); fillStroke(ctx, '#63bb52', 4);
  circle(ctx, 34, -6, 15); fillStroke(ctx, '#e0392f', 4);
  ctx.restore();
}

// senter Pak Darman + berkas cahaya (on 0..1)
function drawSenter(ctx, x, y, ang, on, len = 430) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  if (on > .03) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const bg3 = ctx.createLinearGradient(40, 0, len, 0);
    bg3.addColorStop(0, `rgba(255,240,180,${.55 * on})`);
    bg3.addColorStop(1, 'rgba(255,230,160,0)');
    ctx.beginPath(); ctx.moveTo(38, -14); ctx.lineTo(len, -105); ctx.lineTo(len, 105); ctx.lineTo(38, 14); ctx.closePath();
    ctx.fillStyle = bg3; ctx.fill(); ctx.restore();
  }
  rrect(ctx, -58, -21, 82, 42, 12); fillStroke(ctx, '#c0392b', 6);
  path(ctx, [[24, -30], [52, -20], [52, 20], [24, 30]]); fillStroke(ctx, '#7a7f8a', 5);
  ellipse(ctx, 52, 0, 9, 20); fillStroke(ctx, on > .03 ? '#fff3b0' : '#9aa0ab', 4);
  ctx.restore();
}

// Z ngorok membesar
function drawSnore(ctx, x, y, t, big = 1) {
  for (let i = 0; i < 3; i++) {
    const k = ((t * .42 + i / 3) % 1);
    ctx.save(); ctx.globalAlpha = .92 * (1 - k * .55);
    ctx.translate(x + k * 95 * big, y - k * 165 * big); ctx.rotate(k * .35);
    text(ctx, 'Z', 0, 0, (44 + k * 62) * big, '#bfe3ff', INK, 9);
    ctx.restore();
  }
}
