// ---------- episode Kancil dan Jembatan Bambu: sungai dongeng ----------
// Desain terkunci antaradegan:
// Kancil: badan cokelat #b5793f, perut krem, telinga panjang dalam pink,
//   moncong putih, hidung hitam, mata besar, kaki ramping berkuku hitam,
//   ekor pendek berujung putih. TANPA kalung (kalung merah hanya Miko).
// Buaya: punggung hijau #3f8f4f bersisik gelap, perut/rahang krem, moncong
//   panjang bergigi putih, mata menonjol di atas kepala, ekor bergerigi.
// Geografi tetap: tepi kiri (Kancil mulai) x~260 y~980, tepi kanan (seberang)
//   x~860 y~880, jembatan bambu melengkung rapuh di antaranya, sungai di bawah.
//   Barisan buaya di bawah jembatan, diagonal naik ke kanan.
const KANCIL = { fur: '#b5793f', furD: '#96602c', cream: '#fff0d8', pink: '#f2a7a0', nose: '#2a1c14' };
const BUAYA = { skin: '#3f8f4f', skinD: '#2c6b39', belly: '#e8e3b0', tooth: '#fffdf2' };

function sungaiBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d8f3e2', -300, 900);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 170 + t * 5, 250, 105, 1); drawCloud(ctx, 720 + t * 4, 150, 80, 2);
  drawCloud(ctx, 1080 + t * 5, 430, 62, 3, .9); drawCloud(ctx, -90 + t * 4, 520, 72, 4, .9);
  applyCam(ctx, cam, .45);
  // bukit + hutan jauh
  ctx.beginPath(); ctx.moveTo(-700, 900);
  ctx.quadraticCurveTo(-100, 600, 420, 800); ctx.quadraticCurveTo(820, 620, 1250, 790);
  ctx.quadraticCurveTo(1550, 680, 1800, 860); ctx.lineTo(1800, 1020); ctx.lineTo(-700, 1020); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  const R = rng(41);
  for (let i = 0; i < 26; i++) {
    const x = -500 + R() * 2100, y = 700 + R() * 150, r = 42 + R() * 55;
    circle(ctx, x, y, r); ctx.fillStyle = i % 2 ? '#4da34a' : '#5cb85a'; ctx.fill();
  }
  applyCam(ctx, cam, 1);
  // air sungai: pita diagonal tepi kiri rendah -> kanan tinggi
  const wg = ctx.createLinearGradient(0, 820, 0, 1650);
  wg.addColorStop(0, '#4fc3d9'); wg.addColorStop(.45, '#1f9db8'); wg.addColorStop(1, '#0d7fa6');
  ctx.beginPath();
  ctx.moveTo(-700, 1080); ctx.quadraticCurveTo(300, 960, 900, 880);
  ctx.lineTo(1800, 800); ctx.lineTo(1800, 1750);
  ctx.quadraticCurveTo(700, 1880, -700, 1980); ctx.closePath();
  ctx.fillStyle = wg; ctx.fill();
  // riak arus
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 34; i++) {
    const seed = rng(100 + i);
    const bx = -300 + seed() * 1700, by = 950 + seed() * 560, len = 55 + seed() * 95;
    const x = bx + Math.sin(t * 1.4 + i * 1.7) * 16, y = by + Math.sin(t * 2 + i) * 5;
    ctx.strokeStyle = `rgba(255,255,255,${.16 + .14 * Math.sin(t * 2.2 + i * 2.3)})`;
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len / 2, y - 9, x + len, y); ctx.stroke();
  }
  ctx.restore();
  // tepi kiri: gundukan rumput tempat Kancil mulai
  ctx.beginPath();
  ctx.moveTo(-700, 1920); ctx.lineTo(-700, 1030);
  ctx.quadraticCurveTo(-80, 930, 250, 965); ctx.quadraticCurveTo(365, 990, 352, 1150);
  ctx.quadraticCurveTo(310, 1420, 220, 1680); ctx.quadraticCurveTo(110, 1840, -700, 1920);
  ctx.closePath();
  const lg = ctx.createLinearGradient(0, 930, 0, 1920);
  lg.addColorStop(0, '#69b854'); lg.addColorStop(.5, '#57a047'); lg.addColorStop(1, '#3f7d36');
  ctx.fillStyle = lg; ctx.fill();
  // tepi kanan: seberang, lebih tinggi
  ctx.beginPath();
  ctx.moveTo(1800, 1920); ctx.lineTo(1800, 820);
  ctx.quadraticCurveTo(1250, 790, 920, 845); ctx.quadraticCurveTo(765, 880, 792, 1045);
  ctx.quadraticCurveTo(815, 1320, 925, 1580); ctx.quadraticCurveTo(1060, 1810, 1800, 1920);
  ctx.closePath(); ctx.fillStyle = lg; ctx.fill();
  // tanah cokelat di bibir air
  ctx.strokeStyle = 'rgba(160,110,60,.55)'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-120, 985); ctx.quadraticCurveTo(250, 965, 348, 1145); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(788, 1040); ctx.quadraticCurveTo(790, 885, 1080, 830); ctx.stroke();
  // rumput kecil di kedua tepi
  const R2 = rng(63);
  ctx.strokeStyle = 'rgba(30,90,35,.55)'; ctx.lineWidth = 4;
  for (let i = 0; i < 70; i++) {
    const left = i % 2 === 0;
    const x = left ? -250 + R2() * 560 : 760 + R2() * 560;
    const y = left ? 980 + R2() * 760 : 860 + R2() * 760;
    const s = .6 + R2() * .8;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 20 * s, x + 12 * s, y - 28 * s);
    ctx.moveTo(x + 9 * s, y); ctx.quadraticCurveTo(x + 10 * s, y - 16 * s, x + 19 * s, y - 22 * s); ctx.stroke();
  }
  drawBanana(ctx, 60, 1010, 1.0, t);
  drawPalm(ctx, 1130, 900, .95, t);
  drawBambuRumpun(ctx, 150, 1020, .9, t);
  drawBambuRumpun(ctx, 1010, 900, .8, t);
  // teratai + bunga di air bawah
  drawLily(ctx, 470, 1430, 1, t); drawLily(ctx, 650, 1505, .8, t + 2); drawLily(ctx, 300, 1520, .7, t + 4);
  // tepi foreground bawah: menutup dasar frame, sungai berakhir di belakangnya
  ctx.beginPath(); ctx.ellipse(540, 2010, 820, 330, 0, Math.PI, TAU); ctx.closePath();
  const fg = ctx.createLinearGradient(0, 1680, 0, 2010);
  fg.addColorStop(0, '#5cab4b'); fg.addColorStop(1, '#35702e');
  ctx.fillStyle = fg; ctx.fill();
  ctx.strokeStyle = 'rgba(160,110,60,.5)'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.ellipse(540, 2010, 820, 330, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  // alang-alang foreground pojok bawah
  drawReeds(ctx, 55, 1900, 1.15, t); drawReeds(ctx, 1035, 1900, 1.05, t + 3);
}
function drawBambuRumpun(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  for (let i = -2; i <= 2; i++) {
    const bx = i * 34, h = 330 + (2 - Math.abs(i)) * 55, sway = Math.sin(t * 1.3 + i * 1.4) * 7;
    ctx.save(); ctx.translate(bx, 0); ctx.rotate(sway / h);
    rrect(ctx, -13, -h, 26, h, 11); fillStroke(ctx, i % 2 ? '#7fae4e' : '#93c25e', 5);
    ctx.fillStyle = 'rgba(60,100,35,.55)';
    for (let y = -h + 58; y < -24; y += 66) ctx.fillRect(-13, y, 26, 7);
    ctx.fillStyle = 'rgba(255,255,230,.35)'; ctx.fillRect(-8, -h + 8, 6, h - 18);
    for (let j = 0; j < 4; j++) {
      const a = -2.5 + j * .55 + Math.sin(t * 1.6 + i + j) * .05;
      ctx.save(); ctx.translate(0, -h + 14 + j * 26); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(78, -20, 142, 16);
      ctx.quadraticCurveTo(74, 18, 0, 9); ctx.closePath();
      fillStroke(ctx, j % 2 ? '#4da34a' : '#63bb52', 4); ctx.restore();
    }
    ctx.restore();
  }
  ctx.restore();
}
function drawReeds(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const bx = (i - 3) * 26, h = 250 + (i % 3) * 70, sway = Math.sin(t * 1.5 + i * 1.8) * 14;
    ctx.strokeStyle = i % 2 ? '#3f7d36' : '#57a047'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(bx, 0); ctx.quadraticCurveTo(bx + sway * .4, -h * .6, bx + sway, -h); ctx.stroke();
    if (i % 2 === 0) { rrect(ctx, bx + sway - 9, -h - 58, 18, 64, 9); fillStroke(ctx, '#8a5a2e', 4); }
  }
  ctx.restore();
}
function drawLily(ctx, x, y, s, t) {
  const bob = Math.sin(t * 1.8 + x) * 4;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  ellipse(ctx, 0, 10, 78, 20); ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 0, 72, 24, 0, .35, TAU - .35); ctx.lineTo(0, 0); ctx.closePath();
  fillStroke(ctx, '#3f9a44', 5);
  ctx.strokeStyle = 'rgba(20,80,30,.5)'; ctx.lineWidth = 4;
  for (const a of [-.7, -.25, .25, .7]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 62, Math.sin(a) * 20); ctx.stroke(); }
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * .5;
    ellipse(ctx, Math.cos(a) * 17, -14 + Math.sin(a) * 8, 13, 20, a + Math.PI / 2);
    fillStroke(ctx, '#f7a8c4', 4);
  }
  circle(ctx, 0, -14, 9); fillStroke(ctx, '#ffd23a', 4);
  ctx.restore();
}
function drawRipple(ctx, x, y, r, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#eaffff'; ctx.lineWidth = 6;
  ellipse(ctx, x, y, r, r * .3); ctx.stroke();
  ctx.globalAlpha = a * .6; ellipse(ctx, x, y, r * .62, r * .19); ctx.stroke();
  ctx.restore();
}
// jembatan bambu rapuh: dek melengkung turun, tiang miring, tali kendur,
// satu bilah tengah retak menggantung. o: {sag, crack 0..1, shake}
function drawJembatanBambu(ctx, t, o = {}) {
  const sag = o.sag != null ? o.sag : 78, crack = o.crack || 0;
  const sh = (o.shake || 0) * Math.sin(t * 26);
  const x0 = 245, y0 = 907, x1 = 855, y1 = 807;
  const deckY = k => lerp(y0, y1, k) + Math.sin(k * Math.PI) * sag + sh * Math.sin(k * Math.PI);
  const deckX = k => lerp(x0, x1, k);
  // tiang penyangga miring masuk air
  for (const k of [.12, .38, .64, .88]) {
    const x = deckX(k), y = deckY(k), tilt = (k - .5) * 46 + (k === .38 ? -18 : 10);
    line(ctx, x, y, x + tilt, y + 265, 30, '#a8823f');
    line(ctx, x - 7, y, x + tilt - 7, y + 265, 9, 'rgba(255,240,200,.4)');
    drawRipple(ctx, x + tilt, y + 262, 52 + 10 * Math.sin(t * 2.4 + k * 9), .5);
  }
  // dek: bilah bambu melintang mengikuti lengkung
  const n = 15;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1), x = deckX(k), y = deckY(k);
    const ang = Math.atan2(deckY(Math.min(1, k + .03)) - deckY(Math.max(0, k - .03)), deckX(Math.min(1, k + .03)) - deckX(Math.max(0, k - .03)));
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    if (i === 7 && crack > 0) { ctx.translate(0, crack * 26); ctx.rotate(crack * .5); }
    rrect(ctx, -24, -13, 48, 26, 11);
    fillStroke(ctx, i % 2 ? '#c8a45e' : '#d9b96e', 5);
    ctx.fillStyle = 'rgba(120,85,35,.55)'; ctx.fillRect(-3, -13, 6, 26);
    ctx.fillStyle = 'rgba(255,240,200,.4)'; ctx.fillRect(-24, -11, 48, 6);
    if (i === 7) { // retakan zigzag di bilah tengah
      ctx.strokeStyle = '#5e3d16'; ctx.lineWidth = 5; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(-16, -12); ctx.lineTo(-5, -2); ctx.lineTo(3, -9); ctx.lineTo(13, 3); ctx.lineTo(19, 12); ctx.stroke();
    }
    ctx.restore();
  }
  // dua batang bambu panjang di bawah dek
  for (const dy of [20, 38]) {
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const k = i / 24; const x = deckX(k), y = deckY(k) + dy; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = dy === 20 ? '#a8823f' : '#8f6f33'; ctx.lineWidth = 17; ctx.lineCap = 'round'; ctx.stroke();
  }
  // tiang + tali pegangan kendur (satu sisi, sebagian putus di tengah)
  const posts = [.02, .26, .5, .74, .98];
  for (const k of posts) {
    const x = deckX(k), y = deckY(k);
    line(ctx, x, y, x - 6, y - 128, 17, '#a8823f');
    circle(ctx, x - 6, y - 132, 12); fillStroke(ctx, '#c8a45e', 4);
  }
  ctx.strokeStyle = '#7c5a28'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < posts.length - 1; i++) {
    const a = posts[i], b = posts[i + 1];
    const ax = deckX(a) - 6, ay = deckY(a) - 126, bx = deckX(b) - 6, by = deckY(b) - 126;
    ctx.beginPath(); ctx.moveTo(ax, ay);
    if (i === 1 && crack > .3) { // tali putus menggantung
      ctx.quadraticCurveTo((ax + bx) / 2 - 30, ay + 95, (ax + bx) / 2 - 8, ay + 128);
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by);
      ctx.quadraticCurveTo((ax + bx) / 2 + 44, by + 80, (ax + bx) / 2 + 22, by + 112);
    } else {
      ctx.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + 52, bx, by);
    }
    ctx.stroke();
  }
  // papan peringatan menggantung di bawah dek, selalu terbaca
  ctx.save(); ctx.translate(462, deckY(.36) + 58); ctx.rotate(-.05 + Math.sin(t * 1.7) * .02);
  line(ctx, -58, -34, -72, -86, 7, '#7c5a28'); line(ctx, 58, -34, 72, -86, 7, '#7c5a28');
  rrect(ctx, -88, -38, 176, 76, 12); fillStroke(ctx, '#e8c04a', 6);
  text(ctx, 'RAPUH!', 0, 2, 46, '#8a2a1a', INK, 0);
  ctx.restore();
}
function drawKancil(ctx, x, y, s, o = {}) {
  const t = o.t || 0, flip = o.flip || 1, pose = o.pose || 'stand';
  const hop = pose === 'hop' ? Math.abs(Math.sin(t * 7)) * .16 : 0;
  const bob = pose === 'walk' ? Math.abs(Math.sin(t * 8)) * .035 : Math.sin(t * 2.6) * .012;
  ctx.save(); ctx.translate(x, y);
  if (o.shadow !== false) { ellipse(ctx, 0, s * .03, s * .55, s * .09); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); }
  ctx.scale(flip, 1); ctx.translate(0, -s * (hop + bob));
  ctx.rotate(pose === 'hop' ? -.1 : (o.lean || 0));
  const lw = s * .045;
  // ekor pendek ujung putih
  ctx.save(); ctx.translate(-s * .5, -s * .52); ctx.rotate(-.7 + Math.sin(t * 5) * .14);
  ellipse(ctx, -s * .1, 0, s * .16, s * .09, -.4); fillStroke(ctx, KANCIL.furD, lw);
  ellipse(ctx, -s * .22, -s * .05, s * .09, s * .07, -.4); fillStroke(ctx, '#fff', lw * .8);
  ctx.restore();
  // kaki ramping berkuku hitam
  const step = pose === 'walk' ? Math.sin(t * 8) : pose === 'hop' ? .8 : 0;
  for (const [dx, ph, back] of [[-.34, 0, 1], [-.16, Math.PI, 1], [.3, Math.PI, 0], [.46, 0, 0]]) {
    const sw = step * Math.cos(ph) * s * .13;
    const lift = pose === 'hop' ? s * .1 : Math.max(0, Math.sin(t * 8 + ph)) * (pose === 'walk' ? s * .05 : 0);
    line(ctx, dx * s, -s * .34, dx * s + sw, -lift - s * .03, s * .085, back ? KANCIL.furD : KANCIL.fur);
    ellipse(ctx, dx * s + sw + s * .035, -lift - s * .015, s * .065, s * .04); fillStroke(ctx, KANCIL.nose, lw * .7);
  }
  // badan + perut krem + bintik punggung
  ellipse(ctx, 0, -s * .48, s * .49, s * .33, -.06); fillStroke(ctx, KANCIL.fur, lw);
  ellipse(ctx, s * .08, -s * .34, s * .38, s * .2, -.05); ctx.fillStyle = KANCIL.cream; ctx.fill();
  ctx.fillStyle = 'rgba(120,72,30,.35)';
  for (const [bx, by] of [[-.28, -.6], [.02, -.68]]) { ellipse(ctx, bx * s, by * s, s * .05, s * .03, -.3); ctx.fill(); }
  // kepala
  const hx = s * .5, hy = -s * .78, hr = s * .275;
  const droop = o.earDroop || 0;
  for (const [ex, rot, back] of [[-.12, -.95, 1], [.1, -.58, 0]]) {
    ctx.save(); ctx.translate(hx + ex * s, hy - hr * .7);
    ctx.rotate(rot + droop * (back ? .8 : 1.0) + Math.sin(t * 3.2 + ex * 9) * .05);
    ellipse(ctx, 0, -s * .15, s * .085, s * .17); fillStroke(ctx, back ? KANCIL.furD : KANCIL.fur, lw);
    ellipse(ctx, 0, -s * .15, s * .042, s * .115); ctx.fillStyle = KANCIL.pink; ctx.fill();
    ctx.restore();
  }
  circle(ctx, hx, hy, hr); fillStroke(ctx, KANCIL.fur, lw);
  ellipse(ctx, hx + hr * .42, hy + hr * .38, hr * .58, hr * .42); fillStroke(ctx, KANCIL.cream, lw * .8);
  ellipse(ctx, hx + hr * .92, hy + hr * .18, hr * .17, hr * .13); fillStroke(ctx, KANCIL.nose, lw * .7);
  circle(ctx, hx + hr * .86, hy + hr * .12, hr * .05); ctx.fillStyle = '#fff'; ctx.fill();
  // mata besar
  const look = o.look || [.5, 0], eyes = o.eyes || 'open';
  const ex = hx + hr * .28, ey = hy - hr * .18;
  if (eyes === 'closed' || eyes === 'happy') {
    ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(ex, ey + hr * .08, hr * .2, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  } else {
    ellipse(ctx, ex, ey, hr * .21, hr * (eyes === 'wide' ? .3 : .26)); fillStroke(ctx, '#fff', lw * .8);
    circle(ctx, ex + look[0] * hr * .09, ey + look[1] * hr * .12, hr * .115); ctx.fillStyle = INK; ctx.fill();
    circle(ctx, ex + look[0] * hr * .09 + hr * .04, ey + look[1] * hr * .12 - hr * .05, hr * .04); ctx.fillStyle = '#fff'; ctx.fill();
    if (o.browUp) { ctx.strokeStyle = INK; ctx.lineWidth = lw * .9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ex - hr * .22, ey - hr * (.42 + o.browUp * .14));
      ctx.quadraticCurveTo(ex, ey - hr * (.56 + o.browUp * .14), ex + hr * .24, ey - hr * (.4 + o.browUp * .14)); ctx.stroke(); }
  }
  // mulut
  const mouth = o.mouth || 'smile', mx = hx + hr * .55, my = hy + hr * .58;
  ctx.strokeStyle = INK; ctx.lineWidth = lw * .9; ctx.lineCap = 'round';
  if (mouth === 'o') { ellipse(ctx, mx, my, hr * .13, hr * .17); fillStroke(ctx, '#7c3a2a', lw * .7); }
  else if (mouth === 'grin') { ctx.beginPath(); ctx.arc(mx - hr * .08, my - hr * .12, hr * .26, .15, Math.PI * .75); ctx.stroke();
    rrect(ctx, mx - hr * .02, my + hr * .02, hr * .17, hr * .2, hr * .04); fillStroke(ctx, '#fff', lw * .7); }
  else if (mouth === 'flat') { ctx.beginPath(); ctx.moveTo(mx - hr * .16, my); ctx.lineTo(mx + hr * .2, my); ctx.stroke(); }
  else { ctx.beginPath(); ctx.arc(mx - hr * .1, my - hr * .14, hr * .24, .2, Math.PI * .7); ctx.stroke(); }
  if (o.blush) { ellipse(ctx, hx - hr * .28, hy + hr * .34, hr * .2, hr * .12); ctx.fillStyle = 'rgba(247,140,140,.55)'; ctx.fill(); }
  ctx.restore();
}
// buaya di air: x,y = tengah garis air, s = skala panjang badan (~230)
// o: {flip, open 0..1 rahang, eyes, look, sink, t, grin}
function drawBuaya(ctx, x, y, s, o = {}) {
  const t = o.t || 0, flip = o.flip || 1, open = o.open || 0;
  const bob = Math.sin(t * 1.9 + x * .01) * s * .035;
  ctx.save(); ctx.translate(x, y + bob + (o.sink || 0) * s); ctx.scale(flip, 1);
  drawRipple(ctx, 0, s * .16, s * .78, .55);
  const lw = s * .04;
  // ekor bergerigi menjauh ke kiri, bergoyang
  ctx.save(); ctx.translate(-s * .52, -s * .05); ctx.rotate(Math.sin(t * 2.3 + x) * .07);
  ctx.beginPath(); ctx.moveTo(0, -s * .17);
  ctx.quadraticCurveTo(-s * .55, -s * .2, -s * .98, s * .02);
  ctx.quadraticCurveTo(-s * .55, s * .14, 0, s * .16); ctx.closePath();
  fillStroke(ctx, BUAYA.skinD, lw);
  for (let i = 0; i < 4; i++) {
    const tx = -s * (.18 + i * .2), ty = -s * (.17 - i * .035);
    path(ctx, [[tx - s * .07, ty], [tx, ty - s * .13], [tx + s * .07, ty]]); fillStroke(ctx, BUAYA.skinD, lw * .8);
  }
  ctx.restore();
  // kaki pendek mengayuh
  for (const [dx, ph] of [[-.3, 0], [.34, Math.PI]]) {
    const sw = Math.sin(t * 3.4 + ph + x) * s * .06;
    ellipse(ctx, dx * s + sw, s * .17, s * .17, s * .09, .35); fillStroke(ctx, BUAYA.skinD, lw * .85);
    for (let c = 0; c < 3; c++) { circle(ctx, dx * s + sw + s * (.13 + c * .05), s * .22 + c * s * .015, s * .028); ctx.fillStyle = BUAYA.tooth; ctx.fill(); }
  }
  // badan + perut krem + sisik punggung
  ellipse(ctx, 0, -s * .06, s * .62, s * .34); fillStroke(ctx, BUAYA.skin, lw);
  ellipse(ctx, s * .08, s * .13, s * .37, s * .115); ctx.fillStyle = BUAYA.belly; ctx.fill();
  for (let i = 0; i < 5; i++) {
    const tx = -s * .42 + i * s * .2, ty = -s * .3 + Math.abs(i - 2) * s * .028;
    path(ctx, [[tx - s * .075, ty + s * .06], [tx, ty - s * .11], [tx + s * .075, ty + s * .06]]);
    fillStroke(ctx, BUAYA.skinD, lw * .8);
  }
  ctx.fillStyle = 'rgba(20,70,35,.35)';
  for (const [bx, by] of [[-.28, -.14], [-.02, -.2], [.24, -.13], [-.14, .0], [.12, -.02]]) {
    ellipse(ctx, bx * s, by * s, s * .07, s * .045); ctx.fill();
  }
  // kepala + moncong panjang
  const hx = s * .58, hy = -s * .2;
  // rahang bawah (membuka ke bawah)
  ctx.save(); ctx.translate(hx, hy + s * .1); ctx.rotate(open * .42);
  ctx.beginPath(); ctx.moveTo(-s * .12, -s * .04);
  ctx.quadraticCurveTo(s * .42, -s * .05, s * .66, s * .03);
  ctx.quadraticCurveTo(s * .4, s * .17, -s * .08, s * .14); ctx.closePath();
  fillStroke(ctx, BUAYA.belly, lw * .9);
  for (let i = 0; i < 5; i++) { // gigi bawah menunjuk ke atas
    const tx = s * (.08 + i * .12);
    path(ctx, [[tx - s * .035, s * .01], [tx, -s * .075], [tx + s * .035, s * .01]]);
    fillStroke(ctx, BUAYA.tooth, lw * .55);
  }
  ctx.restore();
  // kepala atas + moncong
  ctx.beginPath(); ctx.moveTo(hx - s * .24, hy + s * .12);
  ctx.quadraticCurveTo(hx - s * .26, hy - s * .3, hx + s * .08, hy - s * .32);
  ctx.quadraticCurveTo(hx + s * .52, hy - s * .3, hx + s * .7, hy - s * .1);
  ctx.quadraticCurveTo(hx + s * .72, hy + s * .05, hx + s * .5, hy + s * .08);
  ctx.lineTo(hx - s * .1, hy + s * .14); ctx.closePath();
  fillStroke(ctx, BUAYA.skin, lw);
  for (let i = 0; i < 6; i++) { // gigi atas menunjuk ke bawah
    const tx = hx + s * (.02 + i * .115);
    path(ctx, [[tx - s * .038, hy + s * .08], [tx, hy + s * (i % 2 ? .2 : .24)], [tx + s * .038, hy + s * .08]]);
    fillStroke(ctx, BUAYA.tooth, lw * .55);
  }
  // lubang hidung
  circle(ctx, hx + s * .58, hy - s * .17, s * .04); ctx.fillStyle = BUAYA.skinD; ctx.fill();
  circle(ctx, hx + s * .44, hy - s * .2, s * .033); ctx.fillStyle = BUAYA.skinD; ctx.fill();
  // mata menonjol
  const look = o.look || [.4, 0], eyes = o.eyes || 'normal';
  for (const [ex, back] of [[hx - s * .1, 1], [hx + s * .13, 0]]) {
    const ey = hy - s * .34;
    circle(ctx, ex, ey, s * .13); fillStroke(ctx, back ? BUAYA.skinD : BUAYA.skin, lw * .85);
    if (eyes === 'happy' || eyes === 'closed') {
      ctx.strokeStyle = INK; ctx.lineWidth = lw; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(ex, ey + s * .03, s * .07, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
    } else if (eyes === 'dizzy') {
      ctx.strokeStyle = INK; ctx.lineWidth = lw * .9; ctx.lineCap = 'round';
      line(ctx, ex - s * .06, ey - s * .06, ex + s * .06, ey + s * .06, lw * .9);
      line(ctx, ex + s * .06, ey - s * .06, ex - s * .06, ey + s * .06, lw * .9);
    } else {
      circle(ctx, ex, ey, s * .085); fillStroke(ctx, '#fff', lw * .7);
      circle(ctx, ex + look[0] * s * .035, ey + look[1] * s * .04, s * .042); ctx.fillStyle = INK; ctx.fill();
      circle(ctx, ex + look[0] * s * .035 + s * .015, ey + look[1] * s * .04 - s * .018, s * .015); ctx.fillStyle = '#fff'; ctx.fill();
    }
  }
  if (o.blush) { ellipse(ctx, hx - s * .05, hy + s * .02, s * .09, s * .055); ctx.fillStyle = 'rgba(247,140,140,.5)'; ctx.fill(); }
  ctx.restore();
}
function drawIdeaBulb(ctx, x, y, s, k, t) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); const sc = (.6 + .4 * backOut(clamp(k))) * s; ctx.scale(sc, sc);
  ctx.globalAlpha = clamp(k * 2);
  const g = ctx.createRadialGradient(0, 0, 8, 0, 0, 95);
  g.addColorStop(0, 'rgba(255,240,160,.85)'); g.addColorStop(1, 'rgba(255,240,160,0)');
  ctx.fillStyle = g; ctx.fillRect(-95, -95, 190, 190);
  circle(ctx, 0, -8, 42); fillStroke(ctx, '#ffe14d', 7);
  rrect(ctx, -17, 28, 34, 26, 7); fillStroke(ctx, '#9aa3ad', 6);
  line(ctx, -17, 40, 17, 40, 5, '#6b7280');
  ctx.strokeStyle = '#b8860b'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-15, 24); ctx.lineTo(-8, -2); ctx.lineTo(0, 14); ctx.lineTo(8, -2); ctx.lineTo(15, 24); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + t * .6;
    line(ctx, Math.cos(a) * 58, -8 + Math.sin(a) * 58, Math.cos(a) * 76, -8 + Math.sin(a) * 76, 8, '#ffd23a');
  }
  ctx.restore();
}
