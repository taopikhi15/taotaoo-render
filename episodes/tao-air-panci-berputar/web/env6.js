// ---------- episode air panci berputar: dapur, panci mendidih, cutaway konveksi, globe, mie ----------
// Keamanan dapur: tangan jauh dari uap, tidak menyentuh air mendidih.
function kitchenBG(ctx, t, cam) {
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1400);
  g.addColorStop(0, '#f7e3c2'); g.addColorStop(1, '#eecfa0');
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1900);
  applyCam(ctx, cam, .3);
  // ubin dinding dapur
  ctx.strokeStyle = 'rgba(190,150,100,.45)'; ctx.lineWidth = 5;
  for (let x = -600; x < 1800; x += 150) line(ctx, x, -200, x, 1250, 5, 'rgba(190,150,100,.4)');
  for (let y = -100; y < 1300; y += 150) line(ctx, -700, y, 1900, y, 5, 'rgba(190,150,100,.4)');
  // jendela + tirai
  rrect(ctx, 700, 190, 300, 360, 14); fillStroke(ctx, '#8a5428', 9);
  rrect(ctx, 722, 212, 256, 316, 8); fillStroke(ctx, '#bfe6f2', 5);
  line(ctx, 850, 212, 850, 528, 7, '#8a5428'); line(ctx, 722, 370, 978, 370, 7, '#8a5428');
  drawSun(ctx, 905, 300, 44, t, .8);
  drawCloud(ctx, 790, 300, 52, 2, .95);
  path(ctx, [[700, 190], [790, 190], [765, 470], [700, 520]]); fillStroke(ctx, '#e0392f', 6);
  path(ctx, [[1000, 190], [910, 190], [935, 470], [1000, 520]]); fillStroke(ctx, '#e0392f', 6);
  // rak + toples bumbu kiri
  rrect(ctx, -80, 560, 430, 30, 10); fillStroke(ctx, '#8a5428', 7);
  for (const [jx, col] of [[10, '#e8a33a'], [130, '#c0392b'], [250, '#f2e3b8']]) {
    rrect(ctx, jx, 440, 92, 122, 14); fillStroke(ctx, 'rgba(220,240,245,.8)', 6);
    ctx.save(); rrect(ctx, jx, 440, 92, 122, 14); ctx.clip();
    ctx.fillStyle = col; ctx.fillRect(jx, 492, 92, 76); ctx.restore();
    rrect(ctx, jx - 6, 414, 104, 32, 10); fillStroke(ctx, '#7c4a24', 6);
  }
  applyCam(ctx, cam, 1);
  // meja dapur / lantai
  const fg = ctx.createLinearGradient(0, 1460, 0, 2300);
  fg.addColorStop(0, '#c98f5a'); fg.addColorStop(1, '#a06a38');
  ctx.fillStyle = fg; ctx.fillRect(-900, 1460, 2900, 1000);
  ctx.strokeStyle = 'rgba(110,70,35,.5)'; ctx.lineWidth = 6;
  for (const y of [1580, 1760, 1980]) line(ctx, -900, y, 2000, y, 6, 'rgba(110,70,35,.45)');
  line(ctx, -900, 1460, 2000, 1460, 10, '#8a5428');
}
function drawStove(ctx, x, y, s, t, flameK = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -265, 0, 530, 120, 18); fillStroke(ctx, '#3a3f47', 8);
  rrect(ctx, -265, 0, 530, 34, 14); fillStroke(ctx, '#565d68', 6);
  ellipse(ctx, 0, 6, 215, 30); fillStroke(ctx, '#22262c', 7);
  ellipse(ctx, 0, 4, 140, 20); ctx.fillStyle = '#11141a'; ctx.fill();
  for (const dx of [-150, 150]) { circle(ctx, dx, 76, 27); fillStroke(ctx, '#c8ccd4', 6); line(ctx, dx, 76, dx + 16, 60, 7, '#3a3f47'); }
  if (flameK > 0) {
    for (let i = -3; i <= 3; i++) {
      const fx = i * 52, fh = (86 - Math.abs(i) * 11) * flameK * (1 + Math.sin(t * 13 + i * 2.2) * .16);
      ctx.beginPath(); ctx.moveTo(fx - 27, 2);
      ctx.quadraticCurveTo(fx - 8, -fh * .55, fx + Math.sin(t * 11 + i) * 9, -fh);
      ctx.quadraticCurveTo(fx + 14, -fh * .5, fx + 27, 2); ctx.closePath();
      fillStroke(ctx, '#ff8c2e', 4);
      ctx.beginPath(); ctx.moveTo(fx - 14, 0);
      ctx.quadraticCurveTo(fx, -fh * .5, fx + 5, -fh * .62);
      ctx.quadraticCurveTo(fx + 13, -fh * .3, fx + 14, 0); ctx.closePath();
      ctx.fillStyle = '#ffd23a'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(fx - 7, 0); ctx.quadraticCurveTo(fx, -fh * .3, fx + 7, 0); ctx.closePath();
      ctx.fillStyle = '#4db2f0'; ctx.fill();
    }
  }
  ctx.restore();
}
function drawPot(ctx, x, y, s, t, o = {}) {
  // y = dasar panci; badan baja, air mendidih berputar, gelembung + uap
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const wob = Math.sin(t * 17) * 2.2 * (o.boil != null ? o.boil : 1);
  ctx.translate(wob, 0);
  // pegangan samping
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * 300, -215, 52, sd > 0 ? -1.2 : Math.PI - 1.9, sd > 0 ? 1.2 : Math.PI + 1.9, sd < 0);
    ctx.lineWidth = 30; ctx.strokeStyle = '#3a3f47'; ctx.stroke();
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  }
  const body = () => { ctx.beginPath(); ctx.moveTo(-295, -330); ctx.lineTo(295, -330);
    ctx.quadraticCurveTo(300, -90, 240, -18); ctx.quadraticCurveTo(0, 22, -240, -18);
    ctx.quadraticCurveTo(-300, -90, -295, -330); ctx.closePath(); };
  body(); fillStroke(ctx, '#aeb6c2', 9);
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-268, -330, 74, 360);
  ctx.fillStyle = 'rgba(60,70,90,.32)'; ctx.fillRect(150, -330, 160, 360);
  ctx.fillStyle = 'rgba(255,120,40,.18)'; ctx.fillRect(-300, -92, 600, 110);
  ctx.restore(); body(); fillStroke(ctx, null, 9);
  // permukaan air berputar (pusaran)
  ellipse(ctx, 0, -330, 295, 62); fillStroke(ctx, '#2fa8d8', 8);
  ctx.save(); ellipse(ctx, 0, -330, 295, 62); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const r = 60 + i * 58, a0 = t * (2.6 - i * .35) + i * 1.7;
    ctx.lineWidth = 13 - i * 2;
    ctx.beginPath(); ctx.ellipse(0, -330, r, r * .21, 0, a0, a0 + 2.1); ctx.stroke();
  }
  ctx.restore();
  // gelembung beterbangan
  const R = rng(19);
  for (let i = 0; i < 16; i++) {
    const bx = -250 + R() * 500, ph = (t * (.5 + R() * .5) + R()) % 1;
    const by = -345 - ph * 190, br = 9 + R() * 17 * (0.5 + ph);
    ctx.save(); ctx.globalAlpha = 1 - ph * .65;
    circle(ctx, bx + Math.sin(t * 6 + i) * 12, by, br);
    fillStroke(ctx, 'rgba(190,235,255,.75)', 4);
    circle(ctx, bx - br * .3, by - br * .3, br * .28); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
  }
  // uap
  for (let i = 0; i < 4; i++) {
    const sx = -170 + i * 115, ph = (t * .34 + i * .27) % 1;
    ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI) * .5;
    puff(ctx, sx + Math.sin(t * 2.4 + i * 2) * 26, -430 - ph * 260, 62 + ph * 55, t, '#ffffff', 20 + i, .8);
    ctx.restore();
  }
  ctx.restore();
}
function drawPotCutaway(ctx, x, y, s, t, o = {}) {
  // potongan samping: air bawah panas merah, panah konveksi, gelembung uap naik
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-300, -560); ctx.lineTo(300, -560);
    ctx.quadraticCurveTo(305, -180, 245, -30); ctx.quadraticCurveTo(0, 14, -245, -30);
    ctx.quadraticCurveTo(-305, -180, -300, -560); ctx.closePath(); };
  body(); fillStroke(ctx, '#aeb6c2', 10);
  ctx.save(); body(); ctx.clip();
  // air: gradasi dingin atas -> panas bawah
  const wg = ctx.createLinearGradient(0, -560, 0, 0);
  wg.addColorStop(0, '#3d9fd8'); wg.addColorStop(.55, '#7a7fd0'); wg.addColorStop(1, '#e0392f');
  ctx.fillStyle = wg; ctx.fillRect(-310, -560, 620, 580);
  if (o.heatGlow) {
    const hg = ctx.createRadialGradient(0, -30, 40, 0, -30, 380);
    hg.addColorStop(0, `rgba(255,190,60,${.65 * o.heatGlow})`); hg.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = hg; ctx.fillRect(-310, -560, 620, 580);
  }
  // gelembung uap naik di tengah
  const R = rng(27);
  for (let i = 0; i < 22; i++) {
    const ph = (t * (.24 + R() * .2) + R()) % 1;
    const bx = (R() - .5) * 300 + Math.sin(t * 5 + i * 2.4) * 16;
    const by = -40 - ph * 480, br = 8 + ph * 20;
    ctx.save(); ctx.globalAlpha = .35 + ph * .55;
    circle(ctx, bx, by, br); fillStroke(ctx, 'rgba(230,248,255,.8)', 3.5);
    ctx.restore();
  }
  ctx.restore();
  // permukaan air
  ellipse(ctx, 0, -560, 300, 46); fillStroke(ctx, '#2fa8d8', 8);
  ctx.save(); ellipse(ctx, 0, -560, 300, 46); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineCap = 'round'; ctx.lineWidth = 10;
  for (let i = 0; i < 3; i++) {
    const a0 = t * 2.4 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(0, -560, 90 + i * 72, (90 + i * 72) * .16, 0, a0, a0 + 2); ctx.stroke();
  }
  ctx.restore(); body(); fillStroke(ctx, null, 10);
  // panah konveksi
  if (o.redUp) {
    for (const dx of [-72, 72]) {
      const bob = Math.sin(t * 4 + dx) * 14;
      drawArrow(ctx, dx, -120 + bob, dx, -430 + bob, '#ff4a2e', 34);
    }
    labelTag(ctx, 0, -300, 'panas naik', o.redUp, '#ffd23a', 52);
  }
  if (o.blueDown) {
    for (const dx of [-215, 215]) {
      const bob = Math.cos(t * 4 + dx) * 14;
      drawArrow(ctx, dx, -440 + bob, dx, -150 + bob, '#2f63c9', 34);
    }
    // panah melengkung atas-bawah menyambung putaran
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 17; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, -285, 215, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -285, 215, Math.PI * .18, Math.PI * .82); ctx.stroke();
    labelTag(ctx, 0, -300, 'dingin turun', o.blueDown, '#bfe3ff', 52);
  }
  ctx.restore();
}
function drawGlobe(ctx, x, y, s, t, spin = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // dudukan
  path(ctx, [[-95, 215], [95, 215], [58, 150], [-58, 150]]); fillStroke(ctx, '#8a5428', 7);
  line(ctx, 0, 150, 0, 118, 17, '#6b7280');
  ctx.save(); ctx.rotate(.32);
  circle(ctx, 0, 0, 165); fillStroke(ctx, '#3d9fd8', 8);
  ctx.save(); circle(ctx, 0, 0, 165); ctx.clip();
  const off = (t * 60 * spin) % 330;
  ctx.fillStyle = '#4da34a';
  for (let rep = -1; rep <= 1; rep++) {
    for (const [cx, cy, rx, ry] of [[-80, -70, 62, 44], [30, -20, 74, 56], [-30, 80, 52, 40], [105, 70, 44, 34]]) {
      ellipse(ctx, cx + rep * 330 + off - 165, cy, rx, ry, .4); ctx.fill();
    }
  }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ellipse(ctx, -62, -88, 74, 34, -.5); ctx.fill();
  ctx.fillStyle = 'rgba(20,50,110,.25)'; ctx.fillRect(80, -175, 95, 350);
  ctx.restore();
  ctx.strokeStyle = 'rgba(30,80,140,.55)'; ctx.lineWidth = 4;
  for (const ry of [-105, -35, 35, 105]) { ctx.beginPath(); ctx.ellipse(0, ry, Math.sqrt(165 * 165 - ry * ry), 20, 0, 0, TAU); ctx.stroke(); }
  circle(ctx, 0, 0, 165); fillStroke(ctx, null, 8);
  // poros miring
  line(ctx, 0, -205, 0, 205, 11, '#6b7280');
  ctx.restore();
  ctx.restore();
}
function drawSpoonBig(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -17, -40, 34, 330, 16); fillStroke(ctx, '#c8ccd4', 7);
  ellipse(ctx, 0, -118, 74, 96); fillStroke(ctx, '#d7dce4', 8);
  ellipse(ctx, 0, -118, 52, 74); ctx.fillStyle = '#aeb6c2'; ctx.fill();
  ellipse(ctx, -18, -150, 20, 38, -.3); ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
  ctx.restore();
}
function drawNoodlePack(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -105, -82, 210, 164, 16); fillStroke(ctx, '#e0392f', 8);
  ctx.save(); rrect(ctx, -105, -82, 210, 164, 16); ctx.clip();
  ctx.fillStyle = '#ffd23a'; ctx.fillRect(-105, -82, 210, 52);
  ctx.fillStyle = 'rgba(90,0,20,.25)'; ctx.fillRect(52, -82, 60, 164);
  ctx.restore();
  text(ctx, 'MIE', 0, -55, 44, INK, INK, 0);
  // gambar mie di mangkuk
  ctx.beginPath(); ctx.arc(0, 26, 56, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#2f63c9', 6);
  ctx.strokeStyle = '#f7d774'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-44 + i * 8, 22);
    ctx.quadraticCurveTo(-20 + i * 14, -28 - (i % 2) * 14, 8 + i * 11, 20); ctx.stroke();
  }
  ctx.restore();
}
