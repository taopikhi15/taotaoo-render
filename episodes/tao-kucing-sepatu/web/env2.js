// ---------- kampung environment & props (Tao vs Pak Darman) ----------
function kampungBG(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#45a8ec', '#d8f3e2', -300, 1050);
  applyCam(ctx, cam, .1); drawSun(ctx, 905, 215, 78, t, .95);
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 170 + t * 5, 250, 105, 1); drawCloud(ctx, 720 + t * 4, 150, 80, 2);
  drawCloud(ctx, 1080 + t * 5, 430, 62, 3, .9); drawCloud(ctx, -90 + t * 4, 520, 72, 4, .9);
  applyCam(ctx, cam, .45);
  // bukit jauh
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 760, 420, 980); ctx.quadraticCurveTo(820, 800, 1250, 960);
  ctx.quadraticCurveTo(1550, 850, 1800, 1020); ctx.lineTo(1800, 1200); ctx.lineTo(-700, 1200); ctx.closePath();
  ctx.fillStyle = '#7cc47a'; ctx.fill();
  applyCam(ctx, cam, 1);
  // tanah / halaman rumput
  const gy = o.groundY || 1240;
  const g = ctx.createLinearGradient(0, gy, 0, 2400);
  g.addColorStop(0, '#69b854'); g.addColorStop(.35, '#57a047'); g.addColorStop(1, '#3f7d36');
  ctx.fillStyle = g; ctx.fillRect(-900, gy, 2900, 1500);
  // petak tanah di depan teras
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 640, 210, 0, 0, TAU); ctx.fillStyle = '#c9a068'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 640, 210, 0, 0, TAU); ctx.strokeStyle = 'rgba(120,80,40,.35)'; ctx.lineWidth = 6; ctx.stroke();
  const R = rng(31);
  ctx.strokeStyle = 'rgba(30,90,35,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 90; i++) {
    const x = -500 + R() * 2100, y = gy + 30 + R() * 950, s = .5 + (y - gy) / 700;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 18 * s, x + 10 * s, y - 26 * s);
    ctx.moveTo(x + 8 * s, y); ctx.quadraticCurveTo(x + 8 * s, y - 14 * s, x + 16 * s, y - 20 * s); ctx.stroke();
  }
  drawHouse(ctx, -60, gy + 40, 1.05, t);
  drawBambooFence(ctx, 760, gy + 30, 820, 250);
  drawBanana(ctx, 1010, gy + 60, 1.15, t);
  drawPalm(ctx, 1180, gy + 20, 1.0, t);
}
function drawHouse(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  // dinding kayu
  rrect(ctx, 0, -430, 560, 430, 8); fillStroke(ctx, '#b97e46', 6);
  ctx.save(); rrect(ctx, 0, -430, 560, 430, 8); ctx.clip();
  ctx.strokeStyle = 'rgba(90,50,20,.45)'; ctx.lineWidth = 4;
  for (let y = -380; y < 0; y += 52) line(ctx, 0, y, 560, y, 4, 'rgba(90,50,20,.45)');
  ctx.fillStyle = 'rgba(255,230,190,.16)'; ctx.fillRect(0, -430, 150, 430);
  ctx.fillStyle = 'rgba(60,25,5,.22)'; ctx.fillRect(430, -430, 130, 430);
  ctx.restore();
  // jendela + pintu
  rrect(ctx, 70, -350, 150, 180, 6); fillStroke(ctx, '#8a5428', 6);
  rrect(ctx, 86, -334, 118, 148, 4); fillStroke(ctx, '#bfe6f2', 4);
  line(ctx, 145, -334, 145, -186, 5, '#8a5428'); line(ctx, 86, -260, 204, -260, 5, '#8a5428');
  ctx.fillStyle = 'rgba(255,255,255,.55)'; path(ctx, [[96, -330], [140, -330], [108, -200], [90, -200]]); ctx.fill();
  rrect(ctx, 330, -360, 150, 360, 6); fillStroke(ctx, '#7c4a24', 6);
  rrect(ctx, 348, -342, 114, 140, 4); fillStroke(ctx, '#8f5a2e', 4);
  rrect(ctx, 348, -180, 114, 150, 4); fillStroke(ctx, '#8f5a2e', 4);
  circle(ctx, 452, -190, 10); fillStroke(ctx, '#e8c04a', 4);
  // teras: lantai semen + tiang
  path(ctx, [[-70, 0], [640, 0], [700, 74], [-110, 74]]); fillStroke(ctx, '#cbb9a0', 6);
  ctx.fillStyle = 'rgba(90,70,50,.25)'; ctx.fillRect(-110, 58, 810, 16);
  for (const px of [10, 540]) { rrect(ctx, px, -430, 34, 430, 6); fillStroke(ctx, '#8a5428', 5); }
  // atap genteng merah
  const roof = () => { ctx.beginPath(); ctx.moveTo(-110, -420); ctx.lineTo(150, -640); ctx.lineTo(500, -640); ctx.lineTo(680, -420); ctx.closePath(); };
  roof(); ctx.fillStyle = '#c44a30'; ctx.fill();
  ctx.save(); roof(); ctx.clip();
  for (let r = 0; r < 6; r++) {
    const y = -640 + r * 40;
    for (let cx = -120; cx < 700; cx += 56) {
      ctx.beginPath(); ctx.arc(cx + (r % 2) * 28, y + 38, 27, Math.PI, 0);
      ctx.fillStyle = r % 2 ? '#b23e28' : '#cf5638'; ctx.fill();
      ctx.strokeStyle = 'rgba(90,25,15,.5)'; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255,220,180,.18)'; path(ctx, [[-110, -420], [150, -640], [300, -640], [120, -420]]); ctx.fill();
  ctx.restore(); roof(); fillStroke(ctx, null, 7);
  rrect(ctx, 140, -662, 370, 34, 14); fillStroke(ctx, '#a83a26', 6);
  ctx.restore();
}
function drawBambooFence(ctx, x, base, w, h) {
  for (let bx = x; bx < x + w; bx += 44) {
    const hh = h + Math.sin(bx * .7) * 14;
    rrect(ctx, bx, base - hh, 30, hh, 10); fillStroke(ctx, '#c8a45e', 4);
    ctx.fillStyle = 'rgba(120,85,35,.5)';
    for (let y = base - hh + 52; y < base - 20; y += 62) ctx.fillRect(bx + 2, y, 26, 6);
    ctx.fillStyle = 'rgba(255,240,200,.35)'; ctx.fillRect(bx + 5, base - hh + 8, 7, hh - 16);
  }
  rrect(ctx, x - 14, base - h * .72, w + 28, 20, 8); fillStroke(ctx, '#a8823f', 4);
  rrect(ctx, x - 14, base - h * .3, w + 28, 20, 8); fillStroke(ctx, '#a8823f', 4);
}
function drawBanana(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  rrect(ctx, -16, -330, 32, 330, 12); fillStroke(ctx, '#7fae4e', 5);
  for (let i = 0; i < 6; i++) {
    const a = -2.6 + i * .52 + Math.sin(t * 1.3 + i) * .03;
    ctx.save(); ctx.translate(0, -330); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(150, -46, 300, 26);
    ctx.quadraticCurveTo(150, 34, 0, 16); ctx.closePath();
    fillStroke(ctx, i % 2 ? '#4da34a' : '#63bb52', 5);
    line(ctx, 4, 6, 292, 26, 4, 'rgba(25,80,30,.5)');
    ctx.restore();
  }
  ctx.restore();
}
function drawPalm(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(6, -320, 66, -560); ctx.lineTo(98, -552);
  ctx.quadraticCurveTo(44, -310, 22, 0); ctx.closePath(); fillStroke(ctx, '#a97a4c', 5);
  ctx.strokeStyle = 'rgba(90,55,25,.55)'; ctx.lineWidth = 4;
  for (let i = 1; i < 9; i++) { const y = -i * 62, xx = 4 + i * 7; line(ctx, xx - 14, y, xx + 20, y - 8, 4, 'rgba(90,55,25,.55)'); }
  for (let i = 0; i < 7; i++) {
    const a = -2.9 + i * .5 + Math.sin(t * 1.1 + i * 1.7) * .035;
    ctx.save(); ctx.translate(82, -556); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(170, -60, 330, 60);
    ctx.quadraticCurveTo(170, 6, 0, 14); ctx.closePath(); fillStroke(ctx, i % 2 ? '#3f9a44' : '#55b04e', 5);
    ctx.restore();
  }
  for (const [cx, cy] of [[58, -528], [96, -520], [78, -500]]) { circle(ctx, cx, cy, 24); fillStroke(ctx, '#7a9a3a', 4); }
  ctx.restore();
}
// ---------- props ----------
function drawBlock(ctx, x, y, w, h) {
  path(ctx, [[x - w / 2, y], [x - w / 2 + 34, y - h], [x + w / 2 + 34, y - h], [x + w / 2, y]]); fillStroke(ctx, '#a06a38', 6);
  rrect(ctx, x - w / 2, y - h, w, h, 6); fillStroke(ctx, '#bd8348', 6);
  ctx.save(); rrect(ctx, x - w / 2, y - h, w, h, 6); ctx.clip();
  ctx.strokeStyle = 'rgba(110,65,28,.55)'; ctx.lineWidth = 4;
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h + i * h / 5); ctx.quadraticCurveTo(x, y - h + i * h / 5 + 8, x + w / 2, y - h + i * h / 5); ctx.stroke(); }
  ellipse(ctx, x - w * .22, y - h * .45, 34, 20); ctx.stroke();
  ellipse(ctx, x - w * .22, y - h * .45, 18, 10); ctx.stroke();
  ctx.fillStyle = 'rgba(60,30,8,.2)'; ctx.fillRect(x + w * .22, y - h, w, h);
  ctx.restore();
  path(ctx, [[x - w / 2, y - h], [x - w / 2 + 34, y - h - 30], [x + w / 2 + 34, y - h - 30], [x + w / 2, y - h]]); fillStroke(ctx, '#d09a5c', 6);
}
function drawPlank(ctx, x, y, w, h, o = {}) {
  // papan horizontal, (x,y) = tengah permukaan atas. o.split 0..1 belah dua, o.nailX posisi paku
  const split = o.split || 0, ang = o.ang || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const half = (side) => {
    ctx.save();
    ctx.translate(side * split * 46, split * 26);
    ctx.rotate(side * split * .16);
    const x0 = side < 0 ? -w / 2 : 0, x1 = side < 0 ? 0 : w / 2;
    const jag = split > 0 ? 14 : 0;
    ctx.beginPath();
    ctx.moveTo(x0, 0); ctx.lineTo(side < 0 ? -jag * .4 : jag * .4, 0);
    if (split > 0) { ctx.lineTo(side * jag, h * .35); ctx.lineTo(side * -jag * .3, h * .65); ctx.lineTo(side * jag * .5, h); }
    else ctx.lineTo(0, h);
    ctx.lineTo(x1, h); ctx.lineTo(x1, 0); ctx.closePath();
    ctx.fillStyle = '#e0aa66'; ctx.fill();
    ctx.save(); ctx.clip();
    ctx.strokeStyle = 'rgba(150,95,45,.6)'; ctx.lineWidth = 4;
    for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-w / 2, i * h / 4); ctx.quadraticCurveTo(0, i * h / 4 + 6, w / 2, i * h / 4); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,235,200,.35)'; ctx.fillRect(-w / 2, 0, w, 12);
    ctx.fillStyle = 'rgba(90,50,18,.22)'; ctx.fillRect(-w / 2, h - 16, w, 16);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(x0, 0); ctx.lineTo(side < 0 ? -jag * .4 : jag * .4, 0);
    if (split > 0) { ctx.lineTo(side * jag, h * .35); ctx.lineTo(side * -jag * .3, h * .65); ctx.lineTo(side * jag * .5, h); }
    else ctx.lineTo(0, h);
    ctx.lineTo(x1, h); ctx.lineTo(x1, 0); ctx.closePath();
    ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.restore();
  };
  half(-1); half(1);
  ctx.restore();
}
function drawNail(ctx, x, y, len, o = {}) {
  // (x,y) = kepala paku; ujung ke bawah (o.up = ujung ke atas). o.sharp 0..1, o.ang rotasi
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.ang || 0);
  const dir = o.up ? -1 : 1, wdt = o.w || 17, sharp = o.sharp == null ? 1 : o.sharp;
  const tipLen = len * .34 * sharp;
  ctx.beginPath();
  ctx.moveTo(-wdt / 2, 0); ctx.lineTo(wdt / 2, 0);
  ctx.lineTo(wdt / 2, dir * (len - tipLen));
  if (sharp > .05) ctx.lineTo(0, dir * len);
  ctx.lineTo(-wdt / 2, dir * (len - tipLen));
  ctx.closePath();
  ctx.fillStyle = '#9aa3ae'; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-wdt / 2, Math.min(0, dir * len), wdt * .34, len);
  ctx.fillStyle = 'rgba(40,45,60,.3)'; ctx.fillRect(wdt * .18, Math.min(0, dir * len), wdt, len); ctx.restore();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  // kepala paku
  rrect(ctx, -wdt * 1.05, dir > 0 ? -13 : 0, wdt * 2.1, 13, 4); fillStroke(ctx, '#7d8794', 4);
  ctx.restore();
}
function drawHammer(ctx, x, y, ang, s = 1) {
  // (x,y) = titik genggam; kepala di ujung atas gagang, ang = rotasi ayun
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  rrect(ctx, -13, -215, 26, 225, 11); fillStroke(ctx, '#c98d4e', 5);
  ctx.fillStyle = 'rgba(255,235,200,.4)'; ctx.fillRect(-9, -210, 7, 210);
  // kepala palu + cakar
  ctx.beginPath();
  ctx.moveTo(-58, -268); ctx.lineTo(34, -268); ctx.quadraticCurveTo(78, -262, 92, -228);
  ctx.quadraticCurveTo(66, -238, 40, -232); ctx.lineTo(34, -206); ctx.lineTo(-58, -206);
  ctx.closePath(); fillStroke(ctx, '#5d6672', 6);
  rrect(ctx, -78, -272, 26, 70, 7); fillStroke(ctx, '#78828e', 6);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-56, -264, 86, 12);
  ctx.restore();
}
function drawNailBox(ctx, x, y, s = 1, label = 'PAKU') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // paku-paku nongol
  for (let i = 0; i < 7; i++) drawNail(ctx, -72 + i * 24, -118 - (i % 3) * 14, 62, { up: true, sharp: 1, w: 11, ang: (i - 3) * .09 });
  path(ctx, [[-105, -95], [105, -95], [88, 0], [-88, 0]]); fillStroke(ctx, '#c23b2e', 6);
  ctx.save(); path(ctx, [[-105, -95], [105, -95], [88, 0], [-88, 0]]); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-105, -95, 60, 95);
  ctx.fillStyle = 'rgba(60,5,5,.25)'; ctx.fillRect(45, -95, 60, 95); ctx.restore();
  rrect(ctx, -112, -108, 224, 24, 7); fillStroke(ctx, '#9c2a20', 5);
  if (label) text(ctx, label, 0, -42, 40, '#fff', INK, 7);
  ctx.restore();
}
function drawArrow(ctx, x1, y1, x2, y2, col = '#e0392f', wdt = 17) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  ctx.save(); ctx.lineCap = 'round';
  line(ctx, x1, y1, x2 - Math.cos(a) * 30, y2 - Math.sin(a) * 30, wdt, col);
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(a - .48) * 52, y2 - Math.sin(a - .48) * 52);
  ctx.lineTo(x2 - Math.cos(a + .48) * 52, y2 - Math.sin(a + .48) * 52);
  ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
function drawConcrete(ctx, x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -110, -90, 220, 180, 10); fillStroke(ctx, '#b9bcc0', 7);
  const R = rng(9); ctx.fillStyle = 'rgba(90,95,105,.5)';
  for (let i = 0; i < 26; i++) { circle(ctx, -95 + R() * 190, -75 + R() * 150, 3 + R() * 6); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-110, -90, 220, 26);
  ctx.fillStyle = 'rgba(40,45,55,.22)'; ctx.fillRect(55, -90, 55, 180);
  ctx.restore();
}
// cross-section serat kayu: mode 'sharp' (baji) / 'blunt' (potong ke bawah), prog 0..1 kedalaman paku
function crossSection(ctx, t, mode, prog, o = {}) {
  drawSky(ctx, '#2e5f7a', '#7fb8c9', -300, 700);
  const px = 90, py = 430, pw = 900, ph = 1080;
  // panel kayu
  rrect(ctx, px, py, pw, ph, 26); ctx.fillStyle = '#e8b878'; ctx.fill();
  ctx.save(); rrect(ctx, px, py, pw, ph, 26); ctx.clip();
  const cx = 540, nailTop = py - 330 + prog * 560, tipY = nailTop + 470;
  const crack = mode === 'sharp' ? clamp((prog - .55) / .45) : 0;
  // serat vertikal
  for (let i = 0; i < 25; i++) {
    const fx = px + 36 + i * (pw - 72) / 24;
    const dist = Math.abs(fx - cx);
    ctx.beginPath();
    for (let yy = py; yy <= py + ph; yy += 36) {
      let xx = fx + Math.sin(yy * .012 + i * 1.7) * 5;
      if (yy < tipY + 130) {
        const infl = clamp(1 - dist / 330) * clamp((tipY + 130 - yy) / 260);
        if (mode === 'sharp') xx += Math.sign(fx - cx || 1) * infl * (26 + crack * 95) * prog;
        else if (dist < 42 && yy > tipY - 60) xx = cx + Math.sign(fx - cx || 1) * 46; // terpotong rata
      }
      yy === py ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
    }
    ctx.strokeStyle = i % 3 ? 'rgba(160,100,45,.55)' : 'rgba(130,75,30,.75)';
    ctx.lineWidth = i % 3 ? 5 : 8; ctx.stroke();
  }
  // celah robek (sharp)
  if (crack > 0) {
    ctx.beginPath();
    const cw = 26 + crack * 120;
    ctx.moveTo(cx - 14, py); ctx.lineTo(cx - cw, py + ph * .62); ctx.lineTo(cx - 20, py + ph);
    ctx.lineTo(cx + 20, py + ph); ctx.lineTo(cx + cw, py + ph * .62); ctx.lineTo(cx + 14, py);
    ctx.closePath(); ctx.fillStyle = '#5e3a1c'; ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  }
  // jalur potong rata (blunt)
  if (mode === 'blunt' && prog > .08) {
    rrect(ctx, cx - 27, py, 54, Math.max(0, tipY - py), 6);
    ctx.fillStyle = '#8a5a2c'; ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,240,210,.25)'; ctx.fillRect(px, py, pw, 30);
  ctx.restore();
  rrect(ctx, px, py, pw, ph, 26); fillStroke(ctx, null, 9);
  // paku besar
  drawNail(ctx, cx, nailTop, 470, { sharp: mode === 'sharp' ? 1 : 0, w: 54 });
  // panah penjelasan
  const aa = clamp((prog - .3) / .3);
  if (aa > 0) {
    ctx.save(); ctx.globalAlpha = aa;
    if (mode === 'sharp') {
      const off = Math.sin(t * 5) * 12;
      drawArrow(ctx, cx - 120, tipY - 190, cx - 330 - off, tipY - 190, '#e0392f', 20);
      drawArrow(ctx, cx + 120, tipY - 190, cx + 330 + off, tipY - 190, '#e0392f', 20);
    } else {
      const off = Math.sin(t * 5) * 12;
      drawArrow(ctx, cx - 190, tipY - 330, cx - 190, tipY - 90 + off, '#2f9e4f', 20);
      drawArrow(ctx, cx + 190, tipY - 330, cx + 190, tipY - 90 + off, '#2f9e4f', 20);
    }
    ctx.restore();
  }
  // label
  const lab = mode === 'sharp' ? 'PAKU TAJAM' : 'PAKU TUMPUL';
  const pop = 1 + Math.sin(Math.min(t * 3, Math.PI)) * .04;
  ctx.save(); ctx.translate(540, 300); ctx.scale(pop, pop);
  rrect(ctx, -250, -58, 500, 116, 30); fillStroke(ctx, mode === 'sharp' ? '#e0392f' : '#2f9e4f', 7);
  text(ctx, lab, 0, 4, 62, '#fff', INK, 9);
  ctx.restore();
  if (mode === 'blunt' && prog > .92) {
    const k = clamp((prog - .92) / .08);
    circle(ctx, 880, 1560, 74 * backOut(k)); fillStroke(ctx, '#2f9e4f', 7);
    ctx.beginPath(); ctx.moveTo(880 - 38, 1560); ctx.lineTo(880 - 10, 1590); ctx.lineTo(880 + 42, 1524);
    ctx.lineWidth = 17; ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  }
  if (mode === 'sharp' && crack > .85) {
    const k = clamp((crack - .85) / .15);
    ctx.save(); ctx.translate(540, 1600); ctx.rotate(-.05); ctx.scale(backOut(k), backOut(k));
    text(ctx, 'KRAK!', 0, 0, 120, '#ffd23a', INK, 16);
    ctx.restore();
  }
}
function tokText(ctx, x, y, str, k, col = '#ffd23a', size = 92) {
  if (k <= 0 || k >= 1) return;
  ctx.save(); ctx.translate(x, y - k * 60); ctx.rotate(-.06);
  ctx.globalAlpha = k < .15 ? k / .15 : 1 - clamp((k - .6) / .4);
  const sc = .6 + .55 * backOut(clamp(k * 2.2));
  ctx.scale(sc, sc);
  text(ctx, str, 0, 0, size, col, INK, 15);
  ctx.restore();
}
