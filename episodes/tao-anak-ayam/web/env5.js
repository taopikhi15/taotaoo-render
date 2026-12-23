// ---------- episode anak ayam: parit kampung pagi hari ----------
// Desain terkunci: anak ayam kuning pucat, jambul 3 helai, paruh+kaki oranye;
// induk putih krem, jengger+wattle merah, ekor coklat muda, sayap krem.
// Geografi tetap: tepi kiri x<430, parit 430-650, tepi kanan x>650,
// papan jembatan y=1648 dari x=300 ke x=780. Tidak ada kendaraan.
const CHICK = { body: '#ffd93b', bodyD: '#f2b52a', cream: '#fff3b0', beak: '#f28c28' };
const HEN = { body: '#fff6e8', bodyD: '#ecd9bd', tail: '#c98d5a', comb: '#e0392f', beak: '#f28c28' };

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

function paritBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#45a8ec', '#d8f3e2', -300, 1100);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 170 + ((t * 6) % 60), 250, 105, 1);
  drawCloud(ctx, 700 + ((t * 5) % 50), 150, 80, 2);
  drawCloud(ctx, 1080, 430, 62, 3, .9);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 760, 420, 980); ctx.quadraticCurveTo(820, 800, 1250, 960);
  ctx.quadraticCurveTo(1550, 850, 1800, 1020); ctx.lineTo(1800, 1220); ctx.lineTo(-700, 1220); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  applyCam(ctx, cam, 1);
  const gy = 1210;
  const g = ctx.createLinearGradient(0, gy, 0, 2400);
  g.addColorStop(0, '#69b854'); g.addColorStop(.35, '#57a047'); g.addColorStop(1, '#3f7d36');
  ctx.fillStyle = g; ctx.fillRect(-900, gy, 2900, 1500);
  drawHouse(ctx, -255, gy + 60, .92, t);
  drawBambooFence(ctx, 820, gy + 40, 760, 210);
  drawBanana(ctx, 1030, gy + 70, 1.05, t);
  // pohon mangga besar kiri (kanopi mengisi langit, buah kuning)
  ctx.save(); ctx.translate(58, gy + 55); ctx.rotate(Math.sin(t * 1.1) * .01);
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(-14, -260, -44, -410);
  ctx.lineTo(30, -410); ctx.quadraticCurveTo(22, -250, 34, 0); ctx.closePath();
  fillStroke(ctx, '#7a4a28', 6);
  for (const [cx, cy, r, col] of [[-95, -520, 150, '#3f8a3a'], [55, -585, 175, '#4da34a'], [185, -495, 135, '#3f8a3a'], [40, -455, 150, '#57b04e'], [-60, -640, 120, '#57b04e']]) {
    circle(ctx, cx + Math.sin(t * 1.3 + cx) * 5, cy, r); fillStroke(ctx, col, 6);
  }
  const Rm = rng(17);
  for (let i = 0; i < 14; i++) {
    const mx = -130 + Rm() * 330, my = -660 + Rm() * 240;
    ellipse(ctx, mx, my, 17, 23, .3); fillStroke(ctx, '#ffb03a', 4);
  }
  ctx.restore();
  // rumpun bambu kanan menjulang
  for (let i = 0; i < 5; i++) {
    const bx = 955 + i * 42, bh = 560 + (i % 3) * 90;
    rrect(ctx, bx, gy + 55 - bh, 24, bh, 9); fillStroke(ctx, '#7fae4e', 4);
    ctx.fillStyle = 'rgba(50,90,35,.55)';
    for (let y = gy + 55 - bh + 70; y < gy + 30; y += 86) ctx.fillRect(bx + 2, y, 20, 6);
    for (let j = 0; j < 4; j++) {
      const ly = gy + 55 - bh + 30 + j * 78;
      ctx.save(); ctx.translate(bx + 12, ly); ctx.rotate((j % 2 ? -.55 : .55) + Math.sin(t * 1.6 + i + j) * .06);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(72, -22, 132, 8);
      ctx.quadraticCurveTo(66, 16, 0, 9); ctx.closePath();
      fillStroke(ctx, j % 2 ? '#4da34a' : '#63bb52', 4);
      ctx.restore();
    }
  }
  // burung kecil melintas
  ctx.strokeStyle = 'rgba(34,28,34,.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const bx = 330 + i * 130 + Math.sin(t * .7 + i * 2) * 26, by = 560 + i * 62 + Math.cos(t * 1.1 + i) * 14;
    const flap = Math.sin(t * 7 + i * 2.2) * 13;
    ctx.beginPath();
    ctx.moveTo(bx - 30, by - flap); ctx.quadraticCurveTo(bx - 8, by + 7, bx, by);
    ctx.quadraticCurveTo(bx + 8, by + 7, bx + 30, by - flap); ctx.stroke();
  }
  for (const side of [-1, 1]) {
    ctx.beginPath();
    if (side < 0) { ctx.moveTo(-500, 1580); ctx.quadraticCurveTo(60, 1600, 430, 1635); ctx.lineTo(430, 1810); ctx.quadraticCurveTo(40, 1900, -500, 1980); }
    else { ctx.moveTo(1580, 1580); ctx.quadraticCurveTo(1020, 1600, 650, 1635); ctx.lineTo(650, 1810); ctx.quadraticCurveTo(1040, 1900, 1580, 1980); }
    ctx.closePath(); ctx.fillStyle = '#c9a068'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(120,80,40,.35)'; ctx.stroke();
  }
  const bank = () => { ctx.beginPath(); ctx.moveTo(430, 1210); ctx.lineTo(650, 1210); ctx.lineTo(735, 2050); ctx.lineTo(345, 2050); ctx.closePath(); };
  bank(); ctx.fillStyle = '#8a5a34'; ctx.fill();
  const water = () => { ctx.beginPath(); ctx.moveTo(462, 1210); ctx.lineTo(618, 1210); ctx.lineTo(692, 2050); ctx.lineTo(388, 2050); ctx.closePath(); };
  const wg = ctx.createLinearGradient(0, 1210, 0, 2050);
  wg.addColorStop(0, '#7fd3e0'); wg.addColorStop(.5, '#2fa8c8'); wg.addColorStop(1, '#0d7fa6');
  water(); ctx.fillStyle = wg; ctx.fill();
  ctx.save(); water(); ctx.clip();
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const lane = i % 4, xx = 478 + lane * 42 + Math.sin(i * 7.3) * 10;
    const yy = 1210 + ((i * 173 + t * 150) % 860);
    const spread = (yy - 1210) / 840 * 46;
    ctx.beginPath(); ctx.moveTo(xx - spread * .4, yy);
    ctx.quadraticCurveTo(xx + 16, yy + 26, xx - spread * .2, yy + 58);
    ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const yy = 1240 + ((i * 260 + t * 62) % 780);
    const xx = 510 + Math.sin(i * 3.1 + t * .8) * 42 + (yy - 1240) * .03;
    ellipse(ctx, xx, yy, 22, 11, .5 + Math.sin(t + i) * .3); fillStroke(ctx, '#4da34a', 3);
  }
  ctx.restore();
  water(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(20,70,90,.5)'; ctx.stroke();
  const R = rng(41);
  for (let i = 0; i < 22; i++) {
    const yy = 1260 + R() * 720, k = (yy - 1210) / 840;
    const lx = 438 - k * 78 + R() * 22, rx = 642 + k * 78 - R() * 22;
    for (const xx of [lx, rx]) {
      ellipse(ctx, xx + (R() - .5) * 26, yy, 15 + R() * 18, 10 + R() * 10, R() * .6);
      fillStroke(ctx, i % 2 ? '#a8a29a' : '#8f8a82', 4);
    }
  }
  ctx.strokeStyle = 'rgba(30,90,35,.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const left = R() < .5;
    const x = left ? -420 + R() * 800 : 700 + R() * 800;
    const y = gy + 40 + R() * 880, s = .5 + (y - gy) / 700;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 20 * s, x + 12 * s, y - 30 * s);
    ctx.moveTo(x + 9 * s, y); ctx.quadraticCurveTo(x + 9 * s, y - 16 * s, x + 18 * s, y - 23 * s); ctx.stroke();
  }
  const Rf = rng(9);
  for (let i = 0; i < 14; i++) {
    const x = (Rf() < .5 ? 30 + Rf() * 340 : 710 + Rf() * 340), y = 1400 + Rf() * 430;
    for (let p = 0; p < 5; p++) { circle(ctx, x + Math.cos(p * TAU / 5) * 9, y + Math.sin(p * TAU / 5) * 9, 8); ctx.fillStyle = i % 2 ? '#ffb7d5' : '#fff'; ctx.fill(); }
    circle(ctx, x, y, 6); ctx.fillStyle = '#ffd23a'; ctx.fill();
  }
}

function drawPlankBridge(ctx, x0, x1, y, bounce = 0) {
  for (const xx of [x0 + 26, x1 - 26]) {
    ellipse(ctx, xx, y + 58, 74, 40); fillStroke(ctx, '#8f8a82', 6);
    ellipse(ctx, xx - 16, y + 42, 34, 16, -.3); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  }
  const midY = y + bounce;
  const shape = () => {
    ctx.beginPath(); ctx.moveTo(x0, y);
    ctx.quadraticCurveTo((x0 + x1) / 2, midY + 8, x1, y);
    ctx.lineTo(x1, y + 38); ctx.quadraticCurveTo((x0 + x1) / 2, midY + 46, x0, y + 38);
    ctx.closePath();
  };
  shape(); ctx.fillStyle = '#e0aa66'; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  ctx.strokeStyle = 'rgba(150,95,45,.6)'; ctx.lineWidth = 4;
  for (let i = 1; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(x0, y + i * 13);
    ctx.quadraticCurveTo((x0 + x1) / 2, midY + i * 13 + 6, x1, y + i * 13); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,235,200,.4)'; ctx.fillRect(x0, y, x1 - x0, 10);
  ctx.fillStyle = 'rgba(90,50,18,.22)'; ctx.fillRect(x0, y + 26, x1 - x0, 20);
  for (const xx of [x0 + 30, x1 - 30]) { circle(ctx, xx, y + 19, 7); fillStroke(ctx, '#7d8794', 3); }
  ctx.restore();
  shape(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
}

function drawChick(ctx, x, y, s, o = {}) {
  const t = o.t || 0, flip = o.flip || 1, mood = o.mood || 'happy';
  const tremble = mood === 'scared' ? Math.sin(t * 26) * s * .018 : 0;
  const hop = o.hop || 0;
  ctx.save(); ctx.translate(x + tremble, y - hop);
  ellipse(ctx, 0, s * .03, s * .42, s * .09); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ctx.scale(flip, 1);
  const step = o.step || 0;
  const liftL = Math.max(0, Math.sin(step * TAU)) * s * .13;
  const liftR = Math.max(0, Math.sin(step * TAU + Math.PI)) * s * .13;
  const bob = o.walk ? Math.abs(Math.sin(step * TAU)) * s * .05 : Math.sin(t * 3.2) * s * .015;
  ctx.translate(0, -bob);
  for (const [dx, lift] of [[-s * .14, liftL], [s * .16, liftR]]) {
    line(ctx, dx, -s * .3, dx + s * .03, -lift, s * .055, CHICK.beak);
    for (const a of [-.5, 0, .5]) line(ctx, dx + s * .03, -lift, dx + s * .03 + Math.cos(a) * s * .13, -lift + Math.sin(a) * s * .05, s * .04, CHICK.beak);
  }
  for (const [dx, dy, r] of [[-.42, -.62, .17], [-.48, -.5, .14], [-.38, -.76, .13]]) {
    circle(ctx, dx * s, dy * s, r * s); fillStroke(ctx, CHICK.bodyD, s * .045);
  }
  ellipse(ctx, 0, -s * .55, s * .46, s * .42, -.12); fillStroke(ctx, CHICK.body, s * .055);
  ellipse(ctx, s * .13, -s * .42, s * .27, s * .24, -.2); ctx.fillStyle = CHICK.cream; ctx.fill();
  const flap = (o.flap || 0) * Math.sin(t * 16) * .5;
  ctx.save(); ctx.translate(-s * .08, -s * .68); ctx.rotate(-.35 - flap);
  ellipse(ctx, -s * .1, s * .12, s * .24, s * .15, .7); fillStroke(ctx, CHICK.bodyD, s * .045);
  ctx.restore();
  const hx = s * .3, hy = -s * .98, hr = s * .34;
  circle(ctx, hx, hy, hr); fillStroke(ctx, CHICK.body, s * .055);
  ctx.lineCap = 'round';
  for (const a of [-.55, 0, .55]) {
    ctx.beginPath(); ctx.moveTo(hx + Math.sin(a) * hr * .5, hy - hr * .88);
    ctx.quadraticCurveTo(hx + Math.sin(a) * hr * 1.05, hy - hr * 1.32, hx + Math.sin(a) * hr * 1.25, hy - hr * 1.12);
    ctx.lineWidth = s * .07; ctx.strokeStyle = CHICK.bodyD; ctx.stroke();
  }
  const open = o.beakOpen ? s * .09 : s * .015;
  path(ctx, [[hx + hr * .72, hy - s * .02], [hx + hr * 1.42, hy + s * .05 - open], [hx + hr * .7, hy + s * .1]]);
  fillStroke(ctx, CHICK.beak, s * .04);
  path(ctx, [[hx + hr * .7, hy + s * .1], [hx + hr * 1.3, hy + s * .12 + open], [hx + hr * .66, hy + s * .18]]);
  fillStroke(ctx, '#d96f14', s * .04);
  const look = o.look || [.5, 0];
  const ex = hx + hr * .28, ey = hy - hr * .12;
  if (mood === 'happy' && o.eyesHappy) {
    ctx.beginPath(); ctx.arc(ex, ey + s * .03, s * .1, Math.PI * 1.08, Math.PI * 1.92);
    ctx.lineWidth = s * .05; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  } else {
    ellipse(ctx, ex, ey, s * .115, s * .135); fillStroke(ctx, '#fff', s * .04);
    circle(ctx, ex + look[0] * s * .045, ey + look[1] * s * .045, s * .058); ctx.fillStyle = INK; ctx.fill();
    circle(ctx, ex + look[0] * s * .045 - s * .02, ey + look[1] * s * .045 - s * .02, s * .02); ctx.fillStyle = '#fff'; ctx.fill();
  }
  ctx.lineWidth = s * .045; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  ctx.beginPath();
  if (mood === 'scared') { ctx.moveTo(ex - s * .13, ey - s * .24); ctx.quadraticCurveTo(ex, ey - s * .33, ex + s * .13, ey - s * .2); }
  else if (mood === 'determined') { ctx.moveTo(ex - s * .13, ey - s * .18); ctx.lineTo(ex + s * .13, ey - s * .26); }
  else { ctx.moveTo(ex - s * .12, ey - s * .22); ctx.quadraticCurveTo(ex, ey - s * .3, ex + s * .12, ey - s * .22); }
  ctx.stroke();
  ellipse(ctx, hx + hr * .05, hy + hr * .42, s * .1, s * .06); ctx.fillStyle = 'rgba(240,120,120,.5)'; ctx.fill();
  if (mood === 'scared') sweat(ctx, hx - hr * .95, hy - hr * .5, s * .13, .9);
  ctx.restore();
}

function drawHen(ctx, x, y, s, o = {}) {
  const t = o.t || 0, flip = o.flip || 1, mood = o.mood || 'calm';
  ctx.save(); ctx.translate(x, y);
  ellipse(ctx, 0, s * .03, s * .5, s * .1); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  ctx.scale(flip, 1);
  const step = o.step || 0;
  const liftL = Math.max(0, Math.sin(step * TAU)) * s * .1;
  const liftR = Math.max(0, Math.sin(step * TAU + Math.PI)) * s * .1;
  const bob = o.walk ? Math.abs(Math.sin(step * TAU)) * s * .035 : Math.sin(t * 2.6) * s * .012;
  ctx.translate(0, -bob);
  for (const [dx, lift] of [[-s * .16, liftL], [s * .18, liftR]]) {
    line(ctx, dx, -s * .32, dx + s * .03, -lift, s * .05, HEN.beak);
    for (const a of [-.5, 0, .5]) line(ctx, dx + s * .03, -lift, dx + s * .03 + Math.cos(a) * s * .15, -lift + Math.sin(a) * s * .055, s * .038, HEN.beak);
  }
  for (let i = 0; i < 4; i++) {
    ctx.save(); ctx.translate(-s * .42, -s * .72); ctx.rotate(-.75 + i * .3 + Math.sin(t * 2.4 + i) * .03);
    ellipse(ctx, -s * .2, 0, s * .3, s * .11, 0); fillStroke(ctx, i % 2 ? HEN.tail : '#b97e46', s * .04);
    ctx.restore();
  }
  ellipse(ctx, 0, -s * .58, s * .55, s * .44, -.18); fillStroke(ctx, HEN.body, s * .05);
  ellipse(ctx, s * .16, -s * .46, s * .34, s * .27, -.2); ctx.fillStyle = '#fffdf6'; ctx.fill();
  const wo = o.wingOpen || 0;
  ctx.save(); ctx.translate(-s * .02, -s * .8); ctx.rotate(lerp(.32, -.62, wo) + Math.sin(t * 3) * .03 * wo);
  const wing = () => { ctx.beginPath(); ctx.moveTo(s * .08, -s * .02);
    ctx.quadraticCurveTo(-s * .3, -s * .04, -s * .42, s * .3);
    ctx.quadraticCurveTo(-s * .2, s * .42, s * .06, s * .34);
    ctx.quadraticCurveTo(s * .14, s * .14, s * .08, -s * .02); ctx.closePath(); };
  wing(); fillStroke(ctx, HEN.bodyD, s * .045);
  ctx.strokeStyle = 'rgba(160,120,70,.55)'; ctx.lineWidth = s * .03; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(s * .02 - i * s * .05, s * .08 + i * s * .02);
    ctx.quadraticCurveTo(-s * .16 - i * s * .05, s * .14 + i * s * .03, -s * .3 - i * s * .03, s * .3);
    ctx.stroke();
  }
  ctx.restore();
  const hx = s * .48, hy = -s * 1.12, hr = s * .27;
  ctx.beginPath(); ctx.moveTo(s * .28, -s * .78); ctx.quadraticCurveTo(s * .42, -s * 1.0, hx - hr * .4, hy + hr * .5);
  ctx.lineTo(hx + hr * .55, hy + hr * .75); ctx.quadraticCurveTo(s * .52, -s * .72, s * .44, -s * .6); ctx.closePath();
  fillStroke(ctx, HEN.body, s * .045);
  circle(ctx, hx, hy, hr); fillStroke(ctx, HEN.body, s * .05);
  for (const [dx, dy, r] of [[-.45, -.92, .34], [0, -1.08, .4], [.45, -.9, .32]]) {
    circle(ctx, hx + dx * hr, hy + dy * hr, r * hr); fillStroke(ctx, HEN.comb, s * .04);
  }
  ellipse(ctx, hx + hr * .42, hy + hr * .78, hr * .26, hr * .42, .2); fillStroke(ctx, HEN.comb, s * .035);
  const open = o.beakOpen ? s * .06 : s * .01;
  path(ctx, [[hx + hr * .78, hy - s * .01], [hx + hr * 1.55, hy + s * .05 - open], [hx + hr * .74, hy + s * .09]]);
  fillStroke(ctx, HEN.beak, s * .038);
  path(ctx, [[hx + hr * .74, hy + s * .09], [hx + hr * 1.42, hy + s * .11 + open], [hx + hr * .7, hy + s * .16]]);
  fillStroke(ctx, '#d96f14', s * .038);
  const look = o.look || [.4, .2];
  const ex = hx + hr * .3, ey = hy - hr * .14;
  if (mood === 'happy' && o.eyesHappy) {
    ctx.beginPath(); ctx.arc(ex, ey + s * .025, s * .085, Math.PI * 1.08, Math.PI * 1.92);
    ctx.lineWidth = s * .045; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  } else {
    ellipse(ctx, ex, ey, s * .095, s * .11); fillStroke(ctx, '#fff', s * .038);
    circle(ctx, ex + look[0] * s * .04, ey + look[1] * s * .04, s * .05); ctx.fillStyle = INK; ctx.fill();
    circle(ctx, ex + look[0] * s * .04 - s * .018, ey + look[1] * s * .04 - s * .018, s * .018); ctx.fillStyle = '#fff'; ctx.fill();
  }
  ctx.lineWidth = s * .035; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  for (const a of [-.9, -.45, 0]) {
    ctx.beginPath(); ctx.moveTo(ex + Math.cos(a - 1.2) * s * .1, ey + Math.sin(a - 1.2) * s * .11);
    ctx.lineTo(ex + Math.cos(a - 1.2) * s * .16, ey + Math.sin(a - 1.2) * s * .17); ctx.stroke();
  }
  ellipse(ctx, hx - hr * .05, hy + hr * .4, s * .085, s * .05); ctx.fillStyle = 'rgba(240,120,120,.45)'; ctx.fill();
  ctx.restore();
}

function drawHeart(ctx, x, y, s, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, s * .85);
  ctx.bezierCurveTo(-s * 1.25, -s * .05, -s * .72, -s * 1.05, 0, -s * .38);
  ctx.bezierCurveTo(s * .72, -s * 1.05, s * 1.25, -s * .05, 0, s * .85);
  ctx.closePath(); fillStroke(ctx, '#ff6b9d', s * .14);
  ellipse(ctx, -s * .34, -s * .42, s * .22, s * .13, -.6); ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
  ctx.restore();
}
