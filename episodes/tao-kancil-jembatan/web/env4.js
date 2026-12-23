// ---------- episode kucing: teras, Miko, sepatu, hujan ----------
// Miko terkunci: oren belang tipis, ekor panjang ujung putih, kalung kain merah tanpa lonceng.
const MIKO = { fur: '#f28c28', furD: '#d96f14', cream: '#fff3e0', collar: '#d8312b' };

function terasBG(ctx, t, cam, o = {}) {
  const night = !!o.night;
  applyCam(ctx, cam, .08);
  if (night) {
    const g = ctx.createLinearGradient(0, -300, 0, 1100);
    g.addColorStop(0, '#16264d'); g.addColorStop(1, '#33507e');
    ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1600);
    const R = rng(77); ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 70; i++) { const x = -500 + R() * 2100, y = -200 + R() * 700; circle(ctx, x, y, 2 + R() * 3); ctx.fill(); }
    // bulan sabit
    circle(ctx, 880, 200, 62); ctx.fillStyle = '#f7e8b0'; ctx.fill();
    circle(ctx, 912, 182, 54); ctx.fillStyle = '#1b2d57'; ctx.fill();
    drawCloud(ctx, 240 + Math.sin(t * .3) * 14, 300, 95, 5, .55);
    drawCloud(ctx, 700 + Math.sin(t * .24 + 2) * 16, 430, 72, 6, .45);
  } else {
    drawSky(ctx, '#4db2f0', '#e3f6df', -300, 1050);
    drawSun(ctx, 905, 215, 78, t, .95);
    drawCloud(ctx, 180 + t * 5, 250, 100, 1); drawCloud(ctx, 700 + t * 4, 150, 78, 2);
    drawCloud(ctx, -90 + t * 4, 520, 70, 4, .9);
  }
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 780, 420, 980); ctx.quadraticCurveTo(820, 820, 1250, 960);
  ctx.quadraticCurveTo(1550, 860, 1800, 1020); ctx.lineTo(1800, 1200); ctx.lineTo(-700, 1200); ctx.closePath();
  ctx.fillStyle = night ? '#2c5a44' : '#7cc47a'; ctx.fill();
  applyCam(ctx, cam, 1);
  // dinding rumah kiri + jendela
  const wall = night ? '#8a5a34' : '#b97e46';
  rrect(ctx, -260, 430, 620, 820, 8); fillStroke(ctx, wall, 7);
  ctx.save(); rrect(ctx, -260, 430, 620, 820, 8); ctx.clip();
  for (let y = 490; y < 1250; y += 58) line(ctx, -260, y, 360, y, 4, 'rgba(90,50,20,.45)');
  ctx.fillStyle = night ? 'rgba(10,10,40,.25)' : 'rgba(60,25,5,.16)'; ctx.fillRect(220, 430, 140, 820);
  ctx.restore();
  rrect(ctx, -120, 560, 230, 280, 8); fillStroke(ctx, '#8a5428', 7);
  rrect(ctx, -100, 580, 190, 240, 5); fillStroke(ctx, night ? '#ffd98a' : '#bfe6f2', 4);
  line(ctx, -5, 580, -5, 820, 6, '#8a5428'); line(ctx, -100, 700, 90, 700, 6, '#8a5428');
  if (night) { // siluet tirai + cahaya hangat tumpah ke teras
    ctx.fillStyle = 'rgba(160,60,40,.55)'; ctx.fillRect(-100, 580, 44, 240); ctx.fillRect(46, 580, 44, 240);
    const lg = ctx.createRadialGradient(0, 720, 60, 0, 720, 620);
    lg.addColorStop(0, 'rgba(255,205,110,.34)'); lg.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = lg; ctx.fillRect(-620, 100, 1300, 1300);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,.5)'; path(ctx, [[-88, 584], [-30, 584], [-70, 812], [-96, 812]]); ctx.fill();
  }
  // pintu kanan dinding
  rrect(ctx, 150, 620, 190, 630, 8); fillStroke(ctx, '#7c4a24', 7);
  rrect(ctx, 172, 648, 146, 190, 5); fillStroke(ctx, '#8f5a2e', 4);
  rrect(ctx, 172, 880, 146, 190, 5); fillStroke(ctx, '#8f5a2e', 4);
  circle(ctx, 312, 950, 11); fillStroke(ctx, '#e8c04a', 4);
  // lantai teras semen (y 1240 ke bawah) + garis ubin
  const fg = ctx.createLinearGradient(0, 1240, 0, 2100);
  if (night) { fg.addColorStop(0, '#8d8272'); fg.addColorStop(1, '#5f574c'); }
  else { fg.addColorStop(0, '#d8c6a8'); fg.addColorStop(1, '#b39a72'); }
  ctx.fillStyle = fg; ctx.fillRect(-900, 1240, 2900, 1000);
  ctx.strokeStyle = night ? 'rgba(40,34,28,.4)' : 'rgba(120,90,55,.4)'; ctx.lineWidth = 5;
  for (let i = -4; i < 9; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 210, 1240); ctx.lineTo(540 + i * 330, 2100); ctx.stroke(); }
  for (const y of [1400, 1620, 1900]) { ctx.beginPath(); ctx.moveTo(-900, y); ctx.lineTo(2000, y); ctx.stroke(); }
  line(ctx, -900, 1240, 2000, 1240, 8, night ? '#4a4238' : '#8a6f47');
  // halaman rumput kanan jauh + pagar bambu + pisang
  ctx.fillStyle = night ? '#2f6b3e' : '#69b854'; ctx.fillRect(760, 1080, 1300, 170);
  drawBambooFence(ctx, 800, 1252, 760, 230);
  drawBanana(ctx, 1030, 1270, 1.05, t);
  // tiang teras kanan
  rrect(ctx, 742, 470, 42, 800, 7); fillStroke(ctx, '#8a5428', 6);
  ctx.fillStyle = 'rgba(60,25,5,.25)'; ctx.fillRect(762, 470, 22, 800);
  // atap teras (overhang atas) + genteng
  const roof = () => { ctx.beginPath(); ctx.moveTo(-420, 470); ctx.lineTo(-60, 210); ctx.lineTo(760, 210); ctx.lineTo(1080, 470); ctx.closePath(); };
  roof(); ctx.fillStyle = night ? '#8f3524' : '#c44a30'; ctx.fill();
  ctx.save(); roof(); ctx.clip();
  for (let r = 0; r < 6; r++) {
    const y = 210 + r * 46;
    for (let cx = -440; cx < 1120; cx += 62) {
      ctx.beginPath(); ctx.arc(cx + (r % 2) * 31, y + 44, 30, Math.PI, 0);
      ctx.fillStyle = r % 2 ? (night ? '#7e2d1f' : '#b23e28') : (night ? '#9c3f2a' : '#cf5638'); ctx.fill();
      ctx.strokeStyle = 'rgba(90,25,15,.5)'; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  ctx.fillStyle = night ? 'rgba(10,10,50,.22)' : 'rgba(255,220,180,.16)';
  path(ctx, [[-420, 470], [-60, 210], [220, 210], [-120, 470]]); ctx.fill();
  ctx.restore(); roof(); fillStroke(ctx, null, 8);
  // lisplang bawah atap (titik bocor jatuh dari sini)
  rrect(ctx, -420, 452, 1500, 34, 10); fillStroke(ctx, night ? '#6e3f1e' : '#8a5428', 6);
  if (night) { ctx.fillStyle = 'rgba(8,10,40,.20)'; ctx.fillRect(-900, -400, 2900, 2800); }
}

function drawRain(ctx, t, alpha = .75, seed = 9) {
  const R = rng(seed);
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = '#bfe3ff'; ctx.lineCap = 'round';
  for (let i = 0; i < 130; i++) {
    const bx = -100 + R() * 1300, sp = 900 + R() * 500, off = R() * 2200;
    const y = ((off + t * sp) % 2300) - 250, x = bx + y * .07, len = 42 + R() * 40;
    ctx.lineWidth = 3 + R() * 2.5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * .07, y + len); ctx.stroke();
  }
  ctx.restore();
}
function drawPuddle(ctx, x, y, rx, ry, t, ripples = true) {
  ellipse(ctx, x, y, rx, ry); fillStroke(ctx, 'rgba(90,160,220,.82)', 5, 'rgba(40,90,150,.7)');
  ellipse(ctx, x - rx * .3, y - ry * .25, rx * .42, ry * .38); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill();
  if (ripples) for (let i = 0; i < 3; i++) {
    const k = ((t * .9 + i / 3) % 1);
    ctx.save(); ctx.globalAlpha = (1 - k) * .8;
    ellipse(ctx, x + (i - 1) * rx * .34, y + (i % 2) * 6 - 3, 12 + k * rx * .4, 4 + k * ry * .4);
    ctx.lineWidth = 4; ctx.strokeStyle = '#eaf6ff'; ctx.stroke(); ctx.restore();
  }
}
// tetesan bocor dari lisplang (yTop) ke genangan (yBot), tik... tik...
function drawLeak(ctx, x, yTop, yBot, t, period = .85) {
  // noda basah di lisplang
  ellipse(ctx, x, yTop - 6, 46, 15); ctx.fillStyle = 'rgba(50,35,25,.55)'; ctx.fill();
  for (let i = 0; i < 2; i++) {
    const k = ((t / period + i * .5) % 1);
    if (k < .28) { // tetes membesar menggantung
      const r = 9 + k / .28 * 16;
      ctx.beginPath(); ctx.moveTo(x, yTop); ctx.quadraticCurveTo(x + r, yTop + r * 1.1, x, yTop + r * 1.9);
      ctx.quadraticCurveTo(x - r, yTop + r * 1.1, x, yTop);
      fillStroke(ctx, '#8fd0f5', 3.5, 'rgba(40,90,150,.8)');
    } else if (k < .62) { // jatuh
      const f = (k - .28) / .34, y = lerp(yTop + 26, yBot - 8, f * f);
      ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.quadraticCurveTo(x + 17, y, x, y + 20);
      ctx.quadraticCurveTo(x - 17, y, x, y - 46);
      fillStroke(ctx, '#a8dcff', 5, 'rgba(30,80,150,.9)');
    } else if (k < .95) { // cipratan tik
      const f = (k - .62) / .33;
      ctx.save(); ctx.globalAlpha = 1 - f; ctx.strokeStyle = '#eaf6ff'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
      for (const a of [-.9, -.45, 0, .45, .9]) {
        const d = 14 + f * 46;
        ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * d * .55, yBot - Math.cos(a) * d * .8);
        ctx.lineTo(x + Math.sin(a) * d, yBot - Math.cos(a) * d * 1.25); ctx.stroke();
      }
      ellipse(ctx, x, yBot, 16 + f * 58, 5 + f * 15); ctx.stroke();
      ctx.restore();
    }
  }
}
// sepatu sneaker biru sol putih; s = panjang px; (x,y) = tengah sol
function drawShoe(ctx, x, y, s, flip = 1, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s / 300, s / 300); ctx.rotate(o.rot || 0);
  ellipse(ctx, 0, 6, 155, 20); ctx.fillStyle = 'rgba(40,20,30,.25)'; ctx.fill();
  // upper
  const up = () => {
    ctx.beginPath();
    ctx.moveTo(-148, 0); ctx.lineTo(-148, -72); ctx.quadraticCurveTo(-148, -104, -112, -106);
    ctx.quadraticCurveTo(-60, -108, -34, -84); ctx.quadraticCurveTo(6, -48, 74, -40);
    ctx.quadraticCurveTo(140, -34, 148, -6); ctx.lineTo(148, 0); ctx.closePath();
  };
  up(); fillStroke(ctx, o.col || '#2f63c9', 8);
  ctx.save(); up(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.85)';
  path(ctx, [[-148, -20], [148, -34], [148, -6], [-148, 4]]); ctx.fill(); // stripe
  ctx.fillStyle = 'rgba(20,20,60,.20)'; ctx.fillRect(60, -120, 100, 130);
  if (o.wet) { ctx.fillStyle = 'rgba(25,45,90,.45)'; ctx.fillRect(-160, -46, 320, 52); }
  ctx.restore();
  // kerah + lidah
  ctx.beginPath(); ctx.ellipse(-84, -100, 52, 20, -.12, 0, TAU); fillStroke(ctx, '#1e448f', 7);
  ctx.beginPath(); ctx.ellipse(-84, -100, 36, 12, -.12, 0, TAU); ctx.fillStyle = '#122c5e'; ctx.fill();
  // tali sepatu
  ctx.strokeStyle = '#fff'; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const lx = -44 + i * 30, ly = -82 + i * 13;
    line(ctx, lx, ly, lx + 34, ly + 16, 11, '#fff');
    line(ctx, lx + 34, ly - 2, lx, ly + 18, 11, '#e8eef7');
  }
  if (o.lace) { // tali menjuntai (buat digigit Miko)
    ctx.beginPath(); ctx.moveTo(-20, -86); ctx.quadraticCurveTo(-70, -130, -118, -118);
    ctx.lineWidth = 11; ctx.strokeStyle = '#fff'; ctx.stroke();
    circle(ctx, -118, -118, 9); ctx.fillStyle = '#fff'; ctx.fill();
  }
  // sol
  rrect(ctx, -156, -4, 312, 30, 13); fillStroke(ctx, o.wet ? '#c9d4e2' : '#f6f2ea', 8);
  ctx.fillStyle = '#e0392f'; ctx.fillRect(-156, 14, 312, 7);
  if (o.wet) for (let i = 0; i < 5; i++) { const dx = -110 + i * 55; ctx.beginPath(); ctx.moveTo(dx, 28); ctx.quadraticCurveTo(dx + 8, 44, dx, 52); ctx.quadraticCurveTo(dx - 8, 44, dx, 28); ctx.fillStyle = '#8fd0f5'; ctx.fill(); }
  ctx.restore();
}
function drawUmbrella(ctx, x, y, s, col = '#e0392f', tilt = -.12) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s / 300, s / 300);
  line(ctx, 0, -40, 0, 250, 13, '#4a2c1c');
  ctx.beginPath(); ctx.arc(0, 250, 34, 0, Math.PI); ctx.lineWidth = 13; ctx.strokeStyle = '#4a2c1c'; ctx.stroke();
  const can = () => {
    ctx.beginPath(); ctx.moveTo(-230, 0);
    ctx.quadraticCurveTo(-160, -150, 0, -168); ctx.quadraticCurveTo(160, -150, 230, 0);
    for (let i = 0; i < 5; i++) ctx.quadraticCurveTo(230 - (i + .5) * 92, -34, 230 - (i + 1) * 92, 0);
    ctx.closePath();
  };
  can(); fillStroke(ctx, col, 9);
  ctx.save(); can(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.30)'; path(ctx, [[-230, 0], [-120, -140], [-40, -160], [-90, 0]]); ctx.fill();
  ctx.fillStyle = 'rgba(60,0,20,.20)'; ctx.fillRect(90, -180, 150, 190);
  ctx.strokeStyle = 'rgba(90,15,15,.5)'; ctx.lineWidth = 5;
  for (const a of [-160, -80, 0, 80, 160]) { ctx.beginPath(); ctx.moveTo(0, -164); ctx.quadraticCurveTo(a * .7, -90, a * 1.42, -2); ctx.stroke(); }
  ctx.restore(); can(); fillStroke(ctx, null, 9);
  line(ctx, 0, -168, 0, -206, 11, '#4a2c1c'); circle(ctx, 0, -210, 11); fillStroke(ctx, '#e8c04a', 5);
  ctx.restore();
}
function drawFish(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 160, s / 160);
  ellipse(ctx, 0, 8, 82, 13); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  const body = () => { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-20, -34, 44, -14); ctx.quadraticCurveTo(74, -4, 74, 0); ctx.quadraticCurveTo(74, 4, 44, 14); ctx.quadraticCurveTo(-20, 34, -70, 0); ctx.closePath(); };
  body(); fillStroke(ctx, '#c9a86a', 7);
  path(ctx, [[-66, 0], [-104, -30], [-96, 0], [-104, 30]]); fillStroke(ctx, '#a9854c', 7);
  ctx.save(); body(); ctx.clip();
  ctx.strokeStyle = 'rgba(120,85,35,.6)'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-6 + i * 20, 0, 17, -.9, .9); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,240,200,.35)'; ctx.fillRect(-70, -34, 150, 16);
  ctx.restore();
  circle(ctx, 52, -6, 6.5); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(38, 2, 12, .6, 2.4); ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(120,85,35,.8)'; ctx.stroke();
  ctx.restore();
}
// bekas seretan basah di lantai
function dragTrail(ctx, pts, w = 54) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  ctx.lineWidth = w; ctx.strokeStyle = 'rgba(55,105,175,.5)'; ctx.stroke();
  ctx.lineWidth = w * .4; ctx.strokeStyle = 'rgba(190,225,255,.55)'; ctx.stroke();
  ctx.restore();
}

// ---------- MIKO ----------
// (x,y) = titik lantai di bawah badan; s = skala (panjang badan ~2.1*s)
// pose: sleep | sit | stand | walk | drag | eat ; eyes: closed|one|open|wide|happy ; mouth: smile|yawn|o|bite
function catStripes(ctx, cx, cy, rx, ry, n = 4) {
  ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU); ctx.clip();
  ctx.strokeStyle = MIKO.furD; ctx.lineWidth = ry * .16; ctx.lineCap = 'round'; ctx.globalAlpha = .75;
  for (let i = 0; i < n; i++) {
    const x = cx - rx * .62 + i * rx * .4;
    ctx.beginPath(); ctx.moveTo(x, cy - ry * 1.05);
    ctx.quadraticCurveTo(x + rx * .1, cy - ry * .45, x, cy - ry * .05); ctx.stroke();
  }
  ctx.restore();
}
function catTail(ctx, x, y, s, t, mode) {
  // ekor panjang oren ujung putih; mode: wrap (tidur melingkar) | up | sway | drag
  ctx.save(); ctx.lineCap = 'round';
  let pts;
  if (mode === 'wrap') pts = [[x - s * .95, y - s * .12], [x - s * 1.25, y + s * .1], [x - s * .5, y + s * .34], [x + s * .45, y + s * .3]];
  else if (mode === 'up') { const sw = Math.sin(t * 2.6) * s * .14; pts = [[x - s * .9, y - s * .55], [x - s * 1.3, y - s * 1.25], [x - s * 1.05 + sw, y - s * 1.95]]; }
  else if (mode === 'drag') { const sw = Math.sin(t * 7) * s * .1; pts = [[x - s * .95, y - s * .6], [x - s * 1.55, y - s * .95 + sw], [x - s * 1.85, y - s * .45 + sw]]; }
  else { const sw = Math.sin(t * 3.2) * s * .16; pts = [[x - s * .9, y - s * .5], [x - s * 1.45, y - s * .75], [x - s * 1.6 + sw, y - s * 1.3]]; }
  const draw = (col, w, frac0, frac1) => {
    ctx.beginPath();
    const P = [];
    for (let i = 0; i <= 20; i++) {
      const k = i / 20; let px, py;
      if (pts.length === 4) {
        const [a, b, c, d] = pts, u = 1 - k;
        px = u * u * u * a[0] + 3 * u * u * k * b[0] + 3 * u * k * k * c[0] + k * k * k * d[0];
        py = u * u * u * a[1] + 3 * u * u * k * b[1] + 3 * u * k * k * c[1] + k * k * k * d[1];
      } else {
        const [a, b, c] = pts, u = 1 - k;
        px = u * u * a[0] + 2 * u * k * b[0] + k * k * c[0];
        py = u * u * a[1] + 2 * u * k * b[1] + k * k * c[1];
      }
      P.push([px, py]);
    }
    const i0 = Math.floor(frac0 * 20), i1 = Math.ceil(frac1 * 20);
    ctx.moveTo(P[i0][0], P[i0][1]);
    for (let i = i0 + 1; i <= i1; i++) ctx.lineTo(P[i][0], P[i][1]);
    ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  };
  draw(INK, s * .30, 0, 1);
  draw(MIKO.fur, s * .21, 0, .78);
  draw('#ffffff', s * .21, .76, 1);
  // belang ekor
  draw(MIKO.furD, s * .21, .30, .37); draw(MIKO.furD, s * .21, .52, .59);
  ctx.restore();
}
function catHead(ctx, x, y, r, o = {}) {
  const eyes = o.eyes || 'open', mouth = o.mouth || 'smile', look = o.look || [0, 0];
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
  // telinga
  for (const sd of [-1, 1]) {
    const perk = (o.earPerk || 0) * sd * .12;
    path(ctx, [[sd * r * .78, -r * .55], [sd * r * .92, -r * 1.28], [sd * r * .18, -r * .88]]);
    fillStroke(ctx, MIKO.fur, r * .1);
    path(ctx, [[sd * r * .68, -r * .68], [sd * r * .78, -r * 1.08], [sd * r * .34, -r * .86]]);
    ctx.fillStyle = '#f6a8b8'; ctx.fill();
    if (perk) { /* telinga bergerak: garis gerak */ }
  }
  circle(ctx, 0, 0, r); fillStroke(ctx, MIKO.fur, r * .1);
  // belang dahi tipis
  ctx.save(); circle(ctx, 0, 0, r); ctx.clip();
  ctx.strokeStyle = MIKO.furD; ctx.lineWidth = r * .13; ctx.lineCap = 'round'; ctx.globalAlpha = .8;
  for (const dx of [-.34, 0, .34]) { ctx.beginPath(); ctx.moveTo(dx * r, -r * 1.02); ctx.lineTo(dx * r * .9, -r * .62); ctx.stroke(); }
  ctx.fillStyle = 'rgba(160,80,10,.18)'; ctx.fillRect(r * .45, -r, r, r * 2);
  ctx.restore();
  // moncong krem
  ellipse(ctx, 0, r * .42, r * .52, r * .38); ctx.fillStyle = MIKO.cream; ctx.fill();
  // mata
  for (const sd of [-1, 1]) {
    const ex = sd * r * .38, ey = -r * .12;
    const k = eyes === 'one' ? (sd > 0 ? 'open' : 'closed') : eyes;
    if (k === 'closed') {
      ctx.beginPath(); ctx.arc(ex, ey - r * .06, r * .17, .25, Math.PI - .25);
      ctx.lineWidth = r * .09; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    } else if (k === 'happy') {
      ctx.beginPath(); ctx.arc(ex, ey + r * .1, r * .18, Math.PI * 1.15, Math.PI * 1.85);
      ctx.lineWidth = r * .09; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    } else {
      const er = k === 'wide' ? r * .21 : r * .17;
      ellipse(ctx, ex, ey, er, er * 1.12); fillStroke(ctx, '#fff', r * .07);
      ellipse(ctx, ex + look[0] * er * .4, ey + look[1] * er * .4, er * .42, er * .78);
      ctx.fillStyle = INK; ctx.fill();
      circle(ctx, ex + look[0] * er * .4 - er * .16, ey - er * .3, er * .2); ctx.fillStyle = '#fff'; ctx.fill();
    }
  }
  // hidung + mulut
  path(ctx, [[-r * .11, r * .3], [r * .11, r * .3], [0, r * .44]]); fillStroke(ctx, '#e8707a', r * .05);
  ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (mouth === 'yawn') {
    ellipse(ctx, 0, r * .68, r * .3, r * .34); fillStroke(ctx, '#7a2630', r * .07);
    ellipse(ctx, 0, r * .82, r * .18, r * .13); ctx.fillStyle = '#e8707a'; ctx.fill();
  } else if (mouth === 'o') {
    ellipse(ctx, 0, r * .62, r * .13, r * .16); fillStroke(ctx, '#7a2630', r * .06);
  } else if (mouth === 'bite') {
    line(ctx, -r * .2, r * .6, r * .2, r * .6, r * .08);
    path(ctx, [[-r * .14, r * .6], [-r * .05, r * .6], [-r * .1, r * .74]]); ctx.fillStyle = '#fff'; ctx.fill();
    path(ctx, [[r * .05, r * .6], [r * .14, r * .6], [r * .1, r * .74]]); ctx.fillStyle = '#fff'; ctx.fill();
  } else {
    ctx.beginPath(); ctx.arc(-r * .14, r * .48, r * .15, .3, Math.PI * .85); ctx.stroke();
    ctx.beginPath(); ctx.arc(r * .14, r * .48, r * .15, Math.PI * .15, Math.PI - .3); ctx.stroke();
  }
  // kumis
  ctx.lineWidth = r * .045; ctx.strokeStyle = 'rgba(60,40,30,.75)';
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(sd * r * .42, r * (.34 + i * .13));
    ctx.quadraticCurveTo(sd * r * .95, r * (.26 + i * .17), sd * r * 1.3, r * (.2 + i * .22)); ctx.stroke();
  }
  ctx.restore();
}
function catCollar(ctx, x, y, r, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.beginPath(); ctx.arc(0, 0, r, .25, Math.PI - .25);
  ctx.lineWidth = r * .17; ctx.strokeStyle = MIKO.collar; ctx.lineCap = 'round'; ctx.stroke();
  ctx.restore();
}
function drawCat(ctx, x, y, s, o = {}) {
  const pose = o.pose || 'stand', t = o.t || 0, flip = o.flip || 1;
  const breathe = pose === 'sleep' ? Math.sin(t * 1.7) * .02 : 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(flip, 1);
  if (o.shadow !== false) { ellipse(ctx, 0, s * .06, s * 1.15, s * .17); ctx.fillStyle = 'rgba(40,20,30,.24)'; ctx.fill(); }
  ctx.scale(1, 1 + breathe);
  if (pose === 'sleep') {
    catTail(ctx, 0, -s * .1, s, t, 'wrap');
    ellipse(ctx, 0, -s * .42, s * 1.02, s * .52); fillStroke(ctx, MIKO.fur, s * .09);
    catStripes(ctx, -s * .1, -s * .42, s * 1.02, s * .52, 4);
    ellipse(ctx, s * .1, -s * .18, s * .72, s * .3); ctx.fillStyle = MIKO.cream; ctx.fill();
    // kaki depan menjulur
    rrect(ctx, s * .42, -s * .22, s * .62, s * .24, s * .12); fillStroke(ctx, MIKO.fur, s * .08);
    ellipse(ctx, s * 1.0, -s * .1, s * .15, s * .12); fillStroke(ctx, '#fff', s * .06);
    catHead(ctx, s * .78, -s * .62, s * .5, { eyes: o.eyes || 'closed', mouth: o.mouth || 'smile', tilt: .18, look: o.look });
    catCollar(ctx, s * .66, -s * .52, s * .34, .5);
    if (o.zzz) {
      ctx.save(); ctx.globalAlpha = .85;
      for (let i = 0; i < 3; i++) {
        const k = (t * .45 + i / 3) % 1;
        text(ctx, 'z', s * (1.05 + k * .5), -s * (1.0 + k * .75), s * (.34 + k * .3), '#bfe3ff', INK, 6);
        ctx.globalAlpha = .85 * (1 - k * .7);
      }
      ctx.restore();
    }
  } else if (pose === 'sit') {
    catTail(ctx, -s * .1, -s * .05, s, t, 'wrap');
    ellipse(ctx, 0, -s * .52, s * .62, s * .58); fillStroke(ctx, MIKO.fur, s * .09);
    catStripes(ctx, 0, -s * .52, s * .62, s * .58, 3);
    ellipse(ctx, s * .12, -s * .42, s * .36, s * .42); ctx.fillStyle = MIKO.cream; ctx.fill();
    for (const dx of [.18, .48]) { rrect(ctx, dx * s - s * .11, -s * .52, s * .22, s * .52, s * .1); fillStroke(ctx, MIKO.fur, s * .07); ellipse(ctx, dx * s + s * .04, -s * .02, s * .17, s * .1); fillStroke(ctx, '#fff', s * .06); }
    ellipse(ctx, -s * .42, -s * .1, s * .34, s * .2, -.3); fillStroke(ctx, MIKO.fur, s * .08);
    catHead(ctx, s * .22, -s * 1.32, s * .52, { eyes: o.eyes || 'open', mouth: o.mouth || 'smile', tilt: o.tilt || 0, look: o.look, earPerk: o.earPerk });
    catCollar(ctx, s * .22, -s * 1.06, s * .33, 0);
  } else { // stand / walk / drag / eat
    const drag = pose === 'drag', eat = pose === 'eat';
    const lean = drag ? -.16 : eat ? .1 : 0;
    const bob = pose === 'walk' ? Math.abs(Math.sin(t * 7)) * s * .05 : drag ? Math.abs(Math.sin(t * 5.2)) * s * .04 : 0;
    ctx.translate(0, -bob); ctx.rotate(lean);
    catTail(ctx, 0, -s * .55, s, t, drag ? 'drag' : pose === 'walk' ? 'up' : 'sway');
    // kaki belakang + depan (jalan: ayun)
    const step = pose === 'walk' || drag ? Math.sin(t * (drag ? 5.2 : 7)) : 0;
    for (const [dx, ph] of [[-.62, 0], [-.34, Math.PI], [.42, Math.PI], [.68, 0]]) {
      const sw = step * Math.cos(ph) * s * .2, lift = Math.max(0, Math.sin(t * (drag ? 5.2 : 7) + ph)) * s * .1;
      rrect(ctx, dx * s + sw - s * .1, -s * .52 - lift, s * .2, s * .52, s * .09);
      fillStroke(ctx, MIKO.fur, s * .07);
      ellipse(ctx, dx * s + sw + s * .05, -s * .03 - lift, s * .16, s * .09); fillStroke(ctx, '#fff', s * .06);
    }
    ellipse(ctx, 0, -s * .72, s * .98, s * .5); fillStroke(ctx, MIKO.fur, s * .09);
    catStripes(ctx, -.08 * s, -s * .72, s * .98, s * .5, 4);
    ellipse(ctx, s * .25, -s * .5, s * .6, s * .28); ctx.fillStyle = MIKO.cream; ctx.fill();
    const hy = drag ? -s * .78 : eat ? -s * .72 + Math.sin(t * 6) * s * .05 : -s * 1.12;
    const hx = drag ? s * 1.12 : eat ? s * 1.0 : s * .92;
    catHead(ctx, hx, hy, s * .5, {
      eyes: o.eyes || (drag ? 'wide' : 'open'), mouth: o.mouth || (drag ? 'bite' : 'smile'),
      tilt: drag ? .42 : eat ? .5 : (o.tilt || 0), look: o.look, earPerk: o.earPerk,
    });
    catCollar(ctx, hx - s * .24, hy + s * .3, s * .33, drag ? .7 : .35);
  }
  ctx.restore();
}
