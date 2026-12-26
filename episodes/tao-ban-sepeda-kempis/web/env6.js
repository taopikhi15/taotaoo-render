// ---------- episode Timun Mas versi 45 detik: dongeng kilat ----------
// Desain terkunci antaradegan:
// Timun Mas: kebaya/dress hijau zamrud #1f9d74, sanggul hitam aksen merah,
//   kulit sawo matang terang, blush. Ibu: dress pink #c94f7c, sanggul sama.
// Raksasa: JAUH lebih besar (s~1050 vs 620), bandana ungu titik emas,
//   baju ungu #6b4a8f, celana pendek gelap, kulit cokelat, grin lebar.
// Tao/Pak Darman baku (buzzcut+lekbong+celana pendek / kumis+singlet+sarung).
// Geografi: rumah ibu kiri, jalan tanah tengah, rintangan tumbuh di tengah,
// Timun selalu lari ke kanan, raksasa mengejar dari kiri. Lumpur terasi di
// kanan-bawah shot akhir; tenggelam perlahan ramah anak (dadah, tanpa gore).
const TIMUN_COL = { dress: '#1f9d74', skin: '#e8b07d' };
const RAKSASA_COL = { cols: ['#6b4a8f', '#6b4a8f'], skin: '#c98a5a', bandana: '#7a2e8f' };

function dongengBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#3ea6ee', '#d8f3e2', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 170 + Math.sin(t * .3) * 18, 250, 105, 1);
  drawCloud(ctx, 720 + Math.sin(t * .22 + 2) * 16, 150, 80, 2);
  drawCloud(ctx, 1080, 430, 62, 3, .9); drawCloud(ctx, -90, 520, 72, 4, .9);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 760, 420, 980); ctx.quadraticCurveTo(820, 800, 1250, 960);
  ctx.quadraticCurveTo(1550, 850, 1800, 1020); ctx.lineTo(1800, 1250); ctx.lineTo(-700, 1250); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  const R = rng(41);
  for (let i = 0; i < 22; i++) {
    const x = -500 + R() * 2100, y = 800 + R() * 150, r = 40 + R() * 52;
    circle(ctx, x, y, r); ctx.fillStyle = i % 2 ? '#4da34a' : '#5cb85a'; ctx.fill();
  }
  applyCam(ctx, cam, 1);
  // tanah + jalan tanah melengkung
  const g = ctx.createLinearGradient(0, 1150, 0, 2100);
  g.addColorStop(0, '#69b455'); g.addColorStop(1, '#3f7d36');
  ctx.fillStyle = g; ctx.fillRect(-700, 1180, 2500, 1000);
  ctx.beginPath();
  ctx.moveTo(-700, 1900); ctx.quadraticCurveTo(300, 1620, 800, 1560);
  ctx.quadraticCurveTo(1300, 1510, 1800, 1580); ctx.lineTo(1800, 2050);
  ctx.quadraticCurveTo(700, 1900, -700, 2150); ctx.closePath();
  ctx.fillStyle = '#d9b878'; ctx.fill();
  ctx.save(); ctx.clip();
  const R2 = rng(9);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, -400 + R2() * 2000, 1520 + R2() * 520, 22 + R2() * 38, 8 + R2() * 10);
    ctx.fillStyle = i % 2 ? 'rgba(160,120,60,.35)' : 'rgba(255,240,200,.35)'; ctx.fill();
  }
  ctx.restore();
  // rumput + bunga kecil
  const R3 = rng(23);
  for (let i = 0; i < 60; i++) {
    const x = -300 + R3() * 1700, y = 1260 + R3() * 620;
    line(ctx, x, y, x - 7, y - 26 - R3() * 18, 5, '#2f6e2c');
    line(ctx, x, y, x + 8, y - 22 - R3() * 16, 5, '#3f8a38');
    if (i % 6 === 0) { circle(ctx, x + 4, y - 34, 9); fillStroke(ctx, ['#ff7aa8', '#ffd23a', '#fff'][i % 3], 3); }
  }
  if (o.house !== false) drawHouse(ctx, -120, 1560, .92, t);
  drawBanana(ctx, 1010, 1500, .95, t);
  drawPalm(ctx, 70, 1450, .8, t);
}

// timun emas besar; open 0=utuh 1=terbelah dua, bayi mungil di tengah
function drawGoldenCucumber(ctx, x, y, s, open, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const glow = ctx.createRadialGradient(0, -60, 10, 0, -60, 330);
  glow.addColorStop(0, 'rgba(255,215,80,.75)'); glow.addColorStop(1, 'rgba(255,215,80,0)');
  ctx.fillStyle = glow; ctx.fillRect(-340, -400, 680, 680);
  for (const sd of [-1, 1]) {
    ctx.save();
    ctx.translate(sd * open * 120, open * 26); ctx.rotate(sd * open * .55);
    ctx.beginPath();
    ctx.ellipse(0, 0, 105, 215, sd * .12, 0, TAU);
    // potong separuh vertikal supaya terbelah
    ctx.save(); ctx.clip(); ctx.fillStyle = '#f2b52a'; ctx.fillRect(sd < 0 ? -220 : 0, -240, 220, 480);
    ctx.fillStyle = '#ffd84a'; ctx.fillRect(sd < 0 ? -70 : 0, -240, 70, 480);
    ctx.fillStyle = 'rgba(180,110,10,.35)'; ctx.fillRect(sd < 0 ? -220 : 150, -240, 70, 480);
    // garis timun
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.ellipse(i * 34, 0, 15, 200, 0, 0, TAU);
      ctx.strokeStyle = 'rgba(190,120,10,.5)'; ctx.lineWidth = 7; ctx.stroke();
    }
    // biji emas
    const R = rng(sd < 0 ? 5 : 6);
    for (let i = 0; i < 14; i++) {
      ellipse(ctx, sd * (18 + R() * 62), -160 + R() * 320, 10, 16, R());
      ctx.fillStyle = '#fff0b0'; ctx.fill();
    }
    ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, 0, 105, 215, sd * .12, 0, TAU);
    ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke();
    // tangkai daun
    if (sd > 0) {
      ctx.beginPath(); ctx.moveTo(0, -212); ctx.quadraticCurveTo(46, -268, 96, -252);
      ctx.quadraticCurveTo(52, -218, 8, -196); ctx.closePath(); fillStroke(ctx, '#3f9a44', 6);
      line(ctx, 0, -210, 18, -252, 11, '#2f6e2c');
    }
    ctx.restore();
  }
  if (open > .35) {
    const k = clamp((open - .35) / .65);
    ctx.save(); ctx.globalAlpha = k; ctx.translate(0, -30 - k * 40 + Math.sin(t * 2.4) * 6);
    // selimut bayi
    ctx.beginPath(); ctx.moveTo(-78, 92); ctx.quadraticCurveTo(0, 130, 78, 92);
    ctx.quadraticCurveTo(66, 6, 0, -6); ctx.quadraticCurveTo(-66, 6, -78, 92); ctx.closePath();
    fillStroke(ctx, '#ff9eb8', 7);
    circle(ctx, 0, -52, 62); fillStroke(ctx, '#f2c49b', 7);
    ctx.beginPath(); ctx.arc(0, -78, 34, Math.PI, TAU); ctx.fillStyle = '#241d20'; ctx.fill();
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.arc(sd * 24, -48, 13, Math.PI * 1.1, Math.PI * 1.9);
      ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
      ellipse(ctx, sd * 40, -28, 13, 8); ctx.fillStyle = 'rgba(240,120,120,.55)'; ctx.fill();
    }
    ctx.beginPath(); ctx.arc(0, -30, 16, .4, Math.PI - .4); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 7; i++) {
    const a = t * 1.4 + i * .9;
    sparkle(ctx, Math.cos(a) * 215, -70 + Math.sin(a * 1.3) * 170, 22 + 8 * Math.sin(t * 3 + i), .9);
  }
  ctx.restore();
}

// ikon bekal: kind biji|jarum|garam|terasi
function drawBekal(ctx, x, y, kind, s, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2.6 + x) * 5); ctx.scale(s, s);
  circle(ctx, 0, 0, 92); fillStroke(ctx, 'rgba(255,255,255,.92)', 7);
  if (kind === 'biji') {
    ctx.beginPath(); ctx.moveTo(-52, 58); ctx.quadraticCurveTo(-66, -18, -24, -44);
    ctx.lineTo(24, -44); ctx.quadraticCurveTo(66, -18, 52, 58); ctx.quadraticCurveTo(0, 78, -52, 58); ctx.closePath();
    fillStroke(ctx, '#8a5a2a', 6);
    rrect(ctx, -30, -62, 60, 24, 10); fillStroke(ctx, '#6b421e', 5);
    const R = rng(3);
    for (let i = 0; i < 9; i++) { ellipse(ctx, -34 + R() * 68, -18 + R() * 58, 10, 15, R() * 2); fillStroke(ctx, '#f6e3a1', 3); }
  } else if (kind === 'jarum') {
    ctx.save(); ctx.rotate(-.7);
    ctx.beginPath(); ctx.moveTo(-78, 0); ctx.quadraticCurveTo(30, -13, 82, 0);
    ctx.quadraticCurveTo(30, 13, -78, 0); ctx.closePath(); fillStroke(ctx, '#c9d4dc', 5);
    ellipse(ctx, -56, 0, 17, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-52, -38); ctx.quadraticCurveTo(0, -86, 58, -30);
    ctx.lineWidth = 6; ctx.strokeStyle = '#e0392f'; ctx.lineCap = 'round'; ctx.stroke();
  } else if (kind === 'garam') {
    ctx.beginPath(); ctx.moveTo(-58, 56); ctx.quadraticCurveTo(0, -64, 58, 56); ctx.closePath();
    fillStroke(ctx, '#ffffff', 6);
    const R = rng(8);
    for (let i = 0; i < 16; i++) { circle(ctx, -36 + R() * 72, 42 - R() * 66, 4 + R() * 4); ctx.fillStyle = '#bfe3f2'; ctx.fill(); }
    sparkle(ctx, 30, -34, 18, .95); sparkle(ctx, -34, 6, 13, .8);
  } else { // terasi
    rrect(ctx, -58, -42, 116, 92, 14); fillStroke(ctx, '#7a3b22', 6);
    ctx.save(); rrect(ctx, -58, -42, 116, 92, 14); ctx.clip();
    ctx.fillStyle = '#93502e'; ctx.fillRect(-58, -42, 116, 30);
    ctx.fillStyle = 'rgba(40,15,5,.3)'; ctx.fillRect(22, -42, 36, 92);
    const R = rng(12);
    for (let i = 0; i < 18; i++) { circle(ctx, -48 + R() * 96, -32 + R() * 72, 3 + R() * 5); ctx.fillStyle = 'rgba(255,190,140,.5)'; ctx.fill(); }
    ctx.restore();
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(-30 + i * 30, -58);
      ctx.quadraticCurveTo(-44 + i * 30, -84, -28 + i * 30, -104);
      ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(150,90,50,.65)'; ctx.lineCap = 'round'; ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCucumberOne(ctx, x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 34, 92); fillStroke(ctx, '#2f9e44', 6);
  ctx.save(); ellipse(ctx, 0, 0, 34, 92); ctx.clip();
  ctx.fillStyle = '#57c465'; ctx.fillRect(-34, -92, 26, 184);
  ctx.fillStyle = 'rgba(15,80,30,.35)'; ctx.fillRect(14, -92, 20, 184);
  for (let i = -1; i <= 1; i++) line(ctx, i * 16, -86, i * 16, 86, 5, 'rgba(20,100,40,.55)');
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -90); ctx.quadraticCurveTo(24, -122, 52, -112);
  ctx.quadraticCurveTo(26, -88, 4, -78); ctx.closePath(); fillStroke(ctx, '#3f9a44', 5);
  ctx.restore();
}

// ladang timun tumbuh (grow 0..1) di tengah jalan
function drawCucumberField(ctx, t, grow) {
  if (grow <= 0) return;
  const R = rng(31);
  for (let i = 0; i < 15; i++) {
    const x = 250 + R() * 560, base = 1690 + R() * 130;
    const h = (190 + R() * 260) * clamp(grow * 1.4 - R() * .35);
    if (h < 12) continue;
    ctx.beginPath(); ctx.moveTo(x, base);
    ctx.quadraticCurveTo(x + Math.sin(t * 1.6 + i) * 22, base - h * .55, x + Math.sin(i * 2.1) * 30, base - h);
    ctx.lineWidth = 11; ctx.strokeStyle = '#2f7d36'; ctx.lineCap = 'round'; ctx.stroke();
    for (let j = 0; j < 3; j++) {
      const ly = base - h * (.35 + j * .28), sd = j % 2 ? 1 : -1;
      ctx.save(); ctx.translate(x + sd * 16, ly); ctx.rotate(sd * .7 + Math.sin(t * 2 + i + j) * .08);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(58, -34, 104, 0);
      ctx.quadraticCurveTo(58, 30, 0, 12); ctx.closePath(); fillStroke(ctx, j % 2 ? '#4da34a' : '#63bb52', 5);
      ctx.restore();
    }
    if (grow > .45) drawCucumberOne(ctx, x + 44, base - h * .62, .85, .35 + Math.sin(t * 1.8 + i) * .06);
    if (grow > .7 && i % 2 === 0) drawCucumberOne(ctx, x - 48, base - h * .38, .7, -.4);
  }
}

// hutan bambu lebat (grow 0..1)
function drawBambooForest(ctx, t, grow) {
  if (grow <= 0) return;
  const R = rng(47);
  for (let i = 0; i < 17; i++) {
    const x = 210 + i * 42 + R() * 22, base = 1760 + (i % 3) * 42;
    const h = (620 + R() * 420) * clamp(grow * 1.35 - R() * .3);
    if (h < 20) continue;
    const sway = Math.sin(t * 1.3 + i * 1.4) * 9 * (h / 900);
    ctx.save(); ctx.translate(x, base); ctx.rotate(sway / Math.max(h, 1));
    rrect(ctx, -17, -h, 34, h, 14); fillStroke(ctx, i % 2 ? '#3f9a44' : '#57b34e', 5);
    ctx.save(); rrect(ctx, -17, -h, 34, h, 14); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,220,.35)'; ctx.fillRect(-17, -h, 10, h);
    ctx.fillStyle = 'rgba(15,70,25,.3)'; ctx.fillRect(7, -h, 10, h);
    ctx.restore();
    for (let y = -h + 110; y < -40; y += 128) line(ctx, -17, y, 17, y, 7, 'rgba(25,90,35,.65)');
    for (let j = 0; j < 4; j++) {
      const ly = -h + 40 + j * h * .2, sd = j % 2 ? 1 : -1;
      ctx.save(); ctx.translate(sd * 14, ly); ctx.rotate(sd * .85);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(74, -26, 132, 8);
      ctx.quadraticCurveTo(70, 26, 0, 14); ctx.closePath(); fillStroke(ctx, '#4da34a', 4);
      ctx.restore();
    }
    ctx.restore();
  }
}

// danau garam (grow 0..1): air biru-putih + kristal
function drawSaltLake(ctx, t, grow) {
  if (grow <= 0) return;
  const w = 760 * clamp(grow), cx = 520;
  ctx.save();
  ellipse(ctx, cx, 1715, w / 2 + 40, 128); fillStroke(ctx, '#eaf6fb', 7);
  ellipse(ctx, cx, 1702, w / 2, 112);
  const g = ctx.createLinearGradient(0, 1590, 0, 1820);
  g.addColorStop(0, '#7fd3e0'); g.addColorStop(1, '#18a3c0');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ellipse(ctx, cx, 1702, w / 2, 112); ctx.clip();
  for (let i = 0; i < 7; i++) {
    const y = 1640 + i * 26, off = Math.sin(t * 1.7 + i * 1.8) * 26;
    ctx.beginPath();
    for (let x = cx - w / 2; x <= cx + w / 2; x += 36) {
      const yy = y + Math.sin((x + off) * .03 + t * 2.4) * 6;
      x === cx - w / 2 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
    }
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.stroke();
  }
  ctx.restore();
  const R = rng(15);
  for (let i = 0; i < 12; i++) {
    const x = cx - w / 2 + R() * w, y = 1618 + R() * 150;
    if (grow > .5) sparkle(ctx, x, y, 15 + R() * 12, .85);
  }
  ctx.restore();
}

// lumpur terasi mendidih (grow 0..1), gelembung cokelat ramah
function drawTerasiMud(ctx, t, grow) {
  if (grow <= 0) return;
  const w = 700 * clamp(grow), cx = 610;
  ellipse(ctx, cx, 1745, w / 2 + 46, 132); fillStroke(ctx, '#5a2c16', 7);
  ellipse(ctx, cx, 1730, w / 2, 116);
  const g = ctx.createRadialGradient(cx - 90, 1680, 40, cx, 1730, w / 2);
  g.addColorStop(0, '#a85a30'); g.addColorStop(.6, '#7a3b22'); g.addColorStop(1, '#54260f');
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ellipse(ctx, cx, 1730, w / 2, 116); ctx.clip();
  const R = rng(19);
  for (let i = 0; i < 20; i++) {
    const bx = cx - w / 2 + 40 + R() * (w - 80), by = 1660 + R() * 140;
    const ph = (t * .55 + R()) % 1, r = 12 + ph * 34;
    ctx.save(); ctx.globalAlpha = .85 - ph * .5;
    circle(ctx, bx, by - ph * 16, r); fillStroke(ctx, '#93502e', 4);
    ellipse(ctx, bx - r * .32, by - ph * 16 - r * .35, r * .3, r * .17, -.5);
    ctx.fillStyle = 'rgba(255,210,170,.75)'; ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  // uap bau terasi (garis bergelombang, bukan asap seram)
  for (let i = 0; i < 4; i++) {
    const x = cx - 210 + i * 140;
    ctx.beginPath(); ctx.moveTo(x, 1608);
    ctx.quadraticCurveTo(x - 30, 1548 + Math.sin(t * 2 + i) * 10, x, 1492);
    ctx.quadraticCurveTo(x + 30, 1442, x, 1392);
    ctx.lineWidth = 9; ctx.strokeStyle = 'rgba(160,95,55,.55)'; ctx.lineCap = 'round'; ctx.stroke();
  }
}
