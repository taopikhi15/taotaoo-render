// ---------- props episode sendok logam (Tao vs Pak Darman) ----------
// teks besar anti-overflow: ukur dulu, kecilkan bila melebihi maxW, zoom+pop via k
function fitSize(ctx, str, size, maxW) {
  ctx.font = `700 ${size}px Poppins`;
  const w = ctx.measureText(str).width;
  return w > maxW ? size * maxW / w : size;
}
function bigText(ctx, x, y, str, k, col = '#ffd23a', size = 84, maxW = 940) {
  if (k <= 0) return;
  const kk = clamp(k);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.035);
  ctx.globalAlpha = clamp(kk * 3);
  const sc = .55 + .45 * backOut(kk);
  ctx.scale(sc, sc);
  const fs = fitSize(ctx, str, size, maxW);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
  text(ctx, str, 0, 0, fs, col, INK, Math.max(10, fs * .17));
  ctx.shadowColor = 'transparent';
  text(ctx, str, 0, 0, fs, col, INK, 0);
  ctx.restore();
}
// labelTag yang dijamin muat lebar layar
function fitLabel(ctx, x, y, str, k = 1, col = '#ffd23a', size = 54) {
  labelTag(ctx, x, y, str, k, col, fitSize(ctx, str, size, 860));
}
// sendok: mangkuk di ujung atas lokal (0,-len*.34), gagang ke bawah
function drawSpoon(ctx, x, y, len, ang, kind = 'metal', o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const bw = len * .17, bh = len * .23, by = -len * .34, hw = len * .052;
  // gagang
  const handle = () => { ctx.beginPath(); ctx.roundRect(-hw, by + bh * .45, hw * 2, len * .82, hw); };
  if (kind === 'metal') {
    const g = ctx.createLinearGradient(-hw, 0, hw, 0);
    g.addColorStop(0, '#8fa3b5'); g.addColorStop(.38, '#e8f1f8'); g.addColorStop(.62, '#b9c9d8'); g.addColorStop(1, '#7d93a8');
    handle(); ctx.fillStyle = g; ctx.fill(); handle(); fillStroke(ctx, null, Math.max(4, len * .012));
    // mangkuk
    const bg = ctx.createRadialGradient(-bw * .35, by - bh * .4, bw * .15, 0, by, bw * 1.5);
    bg.addColorStop(0, '#f4f9fd'); bg.addColorStop(.55, '#c3d4e4'); bg.addColorStop(1, '#8499ad');
    ellipse(ctx, 0, by, bw, bh); ctx.fillStyle = bg; ctx.fill();
    ellipse(ctx, 0, by, bw, bh); fillStroke(ctx, null, Math.max(4, len * .012));
    ellipse(ctx, 0, by + bh * .06, bw * .68, bh * .72); ctx.fillStyle = 'rgba(110,135,160,.55)'; ctx.fill();
    ellipse(ctx, -bw * .3, by - bh * .34, bw * .3, bh * .2, -.5); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill();
    line(ctx, -hw * .35, by + bh * .7, -hw * .35, len * .42, Math.max(3, len * .014), 'rgba(255,255,255,.85)');
    if (o.shine !== false) sparkle(ctx, bw * .75, by - bh * .7, len * .055, .9);
  } else {
    handle(); fillStroke(ctx, '#b97e46', Math.max(4, len * .012));
    ctx.save(); handle(); ctx.clip();
    ctx.strokeStyle = 'rgba(110,64,28,.55)'; ctx.lineWidth = Math.max(2.5, len * .008);
    for (const gx of [-.45, 0, .45]) {
      ctx.beginPath(); ctx.moveTo(gx * hw, by + bh * .5);
      ctx.quadraticCurveTo(gx * hw + len * .02, len * .1, gx * hw, len * .46); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(70,38,14,.22)'; ctx.fillRect(hw * .25, by, hw, len);
    ctx.restore();
    ellipse(ctx, 0, by, bw, bh); fillStroke(ctx, '#c98d4e', Math.max(4, len * .012));
    ellipse(ctx, 0, by + bh * .06, bw * .66, bh * .7); ctx.fillStyle = '#9a6535'; ctx.fill();
    ctx.save(); ellipse(ctx, 0, by + bh * .06, bw * .66, bh * .7); ctx.clip();
    ctx.strokeStyle = 'rgba(80,46,18,.6)'; ctx.lineWidth = Math.max(2.5, len * .008);
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(0, by + bh * .06, bw * .66 * Math.abs(i) / 2.4 + 4, bh * .7 * Math.abs(i) / 2.4 + 4, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
    ellipse(ctx, -bw * .32, by - bh * .36, bw * .26, bh * .16, -.5); ctx.fillStyle = 'rgba(255,230,190,.5)'; ctx.fill();
  }
  ctx.restore();
}
// kepingan salju kartun
function drawSnow(ctx, x, y, r, a = 1, rot = 0) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3, dx = Math.cos(ang), dy = Math.sin(ang);
    line(ctx, 0, 0, dx * r, dy * r, r * .17, '#bfe9ff');
    line(ctx, dx * r * .55, dy * r * .55, dx * r * .55 + Math.cos(ang + .8) * r * .34, dy * r * .55 + Math.sin(ang + .8) * r * .34, r * .13, '#bfe9ff');
    line(ctx, dx * r * .55, dy * r * .55, dx * r * .55 + Math.cos(ang - .8) * r * .34, dy * r * .55 + Math.sin(ang - .8) * r * .34, r * .13, '#bfe9ff');
  }
  circle(ctx, 0, 0, r * .16); ctx.fillStyle = '#eaf7ff'; ctx.fill();
  ctx.restore();
}
// termometer + angka suhu
function drawThermo(ctx, x, y, s, temp, col = '#e0392f') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -17, -150, 34, 215, 17); fillStroke(ctx, '#f4f9fd', 6);
  const lvl = clamp((temp + 20) / 65); // skala -20..45, mendukung di bawah 0°C
  ctx.save(); rrect(ctx, -17, -150, 34, 215, 17); ctx.clip();
  ctx.fillStyle = col; ctx.fillRect(-17, 65 - lvl * 195, 34, 215);
  ctx.restore();
  for (let i = 0; i < 6; i++) line(ctx, 4, -128 + i * 36, 15, -128 + i * 36, 4, 'rgba(34,28,34,.55)');
  circle(ctx, 0, 82, 34); fillStroke(ctx, col, 6);
  ellipse(ctx, -11, 70, 10, 6, -.6); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  ctx.restore();
  // angka di pil
  const str = temp + '°C';
  ctx.save(); ctx.translate(x + 88 * s, y - 118 * s);
  ctx.font = `700 ${52 * s}px Poppins`;
  const w = ctx.measureText(str).width + 44 * s;
  rrect(ctx, -w / 2, -40 * s, w, 80 * s, 40 * s); fillStroke(ctx, '#ffffff', 6);
  text(ctx, str, 0, 3 * s, 52 * s, INK, INK, 0);
  ctx.restore();
}
// laci dapur terbuka berisi sendok
function drawDrawer(ctx, x, y, w, t) {
  const h = w * .34;
  // sendok mengintip dari dalam laci
  drawSpoon(ctx, x - w * .23, y - h * .4, w * .46, -.55, 'metal');
  drawSpoon(ctx, x + w * .01, y - h * .48, w * .48, .08, 'wood');
  drawSpoon(ctx, x + w * .25, y - h * .38, w * .46, .55, 'metal');
  // badan laci
  rrect(ctx, x - w / 2, y - h / 2, w, h, 18); fillStroke(ctx, '#a06a38', 8);
  rrect(ctx, x - w / 2 + 22, y - h / 2 + 20, w - 44, h - 40, 12); fillStroke(ctx, '#bd8348', 5);
  ctx.save(); rrect(ctx, x - w / 2, y - h / 2, w, h, 18); ctx.clip();
  ctx.fillStyle = 'rgba(60,30,8,.25)'; ctx.fillRect(x - w / 2, y + h * .18, w, h);
  ctx.restore();
  // gagang laci
  rrect(ctx, x - w * .13, y - 13, w * .26, 26, 13); fillStroke(ctx, '#e8c04a', 5);
  ellipse(ctx, x, y + h / 2 + 22, w * .48, 18); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill();
}
// kulkas kecil (gelembung pikiran hook)
function drawFridge(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -62, -110, 124, 220, 16); fillStroke(ctx, '#cfe6f2', 7);
  line(ctx, -62, -34, 62, -34, 6);
  rrect(ctx, 38, -88, 11, 42, 5); fillStroke(ctx, '#7d93a8', 4);
  rrect(ctx, 38, -16, 11, 56, 5); fillStroke(ctx, '#7d93a8', 4);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-48, -96, 26, 192);
  drawSnow(ctx, -22, -70, 17, .95, t * .6);
  drawSnow(ctx, -26, 34, 13, .8, -t * .5);
  ctx.restore();
}
// gelembung pikiran
function thoughtBubble(ctx, x, y, r, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 2.5);
  const sc = .6 + .4 * backOut(clamp(k));
  ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y);
  for (const [bx, by, br] of [[x - r * .95, y + r * .72, r * .16], [x - r * .68, y + r * .5, r * .24]]) {
    circle(ctx, bx, by, br); fillStroke(ctx, '#ffffff', 6);
  }
  ctx.beginPath();
  const bumps = 9;
  for (let i = 0; i <= bumps; i++) {
    const a = i / bumps * TAU, rr = r * (1 + .09 * Math.sin(a * 3 + 1));
    const px = x + Math.cos(a) * rr * 1.12, py = y + Math.sin(a) * rr * .92;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); fillStroke(ctx, '#ffffff', 7);
  ctx.restore();
}
// blok kulit tangan (cross-section): permukaan bergelombang + label dalam
function skinBlock(ctx, x, y, w, h, label) {
  const shape = () => {
    ctx.beginPath(); ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + 26);
    for (let i = 0; i <= 6; i++) ctx.quadraticCurveTo(x + w * (i + .5) / 6, y - 8 + (i % 2) * 22, x + w * (i + 1) / 6, y + 16);
    ctx.lineTo(x + w, y + h); ctx.closePath();
  };
  shape(); ctx.fillStyle = '#e8a878'; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  ctx.fillStyle = '#f2c49b'; ctx.fillRect(x, y, w, 52);
  ctx.fillStyle = 'rgba(150,80,40,.28)'; ctx.fillRect(x + w * .72, y, w * .3, h);
  // garis sidik jari samar
  ctx.strokeStyle = 'rgba(150,80,40,.4)'; ctx.lineWidth = 4;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(x + w * .42, y + h * .52, 26 + i * 24, .3, Math.PI - .5); ctx.stroke(); }
  ctx.restore();
  shape(); fillStroke(ctx, null, 8);
  if (label) { const fs = fitSize(ctx, label, 46, w - 56); ctx.font = `700 ${fs}px Poppins`;
    const lw2 = ctx.measureText(label).width + 40;
    rrect(ctx, x + w / 2 - lw2 / 2, y + h - 44 - fs * .72, lw2, fs * 1.44, fs * .5); fillStroke(ctx, 'rgba(255,255,255,.92)', 5);
    text(ctx, label, x + w / 2, y + h - 40, fs, '#7a3c14', '#fff', 0); }
}
// blok logam (cross-section): kisi atom + elektron bergerak cepat
function metalBlock(ctx, x, y, w, h, t, label) {
  const shape = () => { ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); };
  const g = ctx.createLinearGradient(x, y, x + w, y);
  g.addColorStop(0, '#aebfd2'); g.addColorStop(.5, '#d7e4f0'); g.addColorStop(1, '#93a9bf');
  shape(); ctx.fillStyle = g; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  const cols = 5, rows = 6;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const ax = x + w * (i + .5) / cols, ay = y + h * (j + .5) / rows;
    const jig = Math.sin(t * 9 + i * 2.3 + j * 1.7) * 3;
    circle(ctx, ax + jig, ay + Math.cos(t * 8 + j * 2.1) * 3, 21);
    fillStroke(ctx, '#5f7d99', 4);
    circle(ctx, ax + jig - 7, ay - 7, 6); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill();
  }
  // elektron melesat antar atom
  for (let i = 0; i < 9; i++) {
    const sp = .55 + (i % 3) * .22, ph = (t * sp + i * .37) % 1;
    const ex = x + 24 + ph * (w - 48);
    const ey = y + h * ((i * .618) % .86 + .07) + Math.sin(t * 12 + i * 3) * 9;
    circle(ctx, ex, ey, 8); ctx.fillStyle = '#ffd23a'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    line(ctx, ex - 34, ey, ex - 11, ey, 5, 'rgba(255,180,40,.75)');
  }
  ctx.restore();
  shape(); fillStroke(ctx, null, 8);
  if (label) { const fs = fitSize(ctx, label, 46, w - 56); ctx.font = `700 ${fs}px Poppins`;
    const lw2 = ctx.measureText(label).width + 40;
    rrect(ctx, x + w / 2 - lw2 / 2, y + h - 44 - fs * .72, lw2, fs * 1.44, fs * .5); fillStroke(ctx, 'rgba(255,255,255,.92)', 5);
    text(ctx, label, x + w / 2, y + h - 40, fs, '#33506b', '#fff', 0); }
}
// blok kayu (cross-section): serat + panas tersendat lambat
function woodBlock(ctx, x, y, w, h, t, label) {
  const shape = () => { ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); };
  shape(); ctx.fillStyle = '#c98d4e'; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  ctx.strokeStyle = 'rgba(110,64,28,.55)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const gx = x + w * (i + .5) / 7;
    ctx.beginPath(); ctx.moveTo(gx, y - 10);
    ctx.bezierCurveTo(gx + 26, y + h * .3, gx - 26, y + h * .62, gx + 8, y + h + 10);
    ctx.stroke();
  }
  // mata kayu
  for (const [kx, ky] of [[x + w * .3, y + h * .34], [x + w * .72, y + h * .62]]) {
    for (let r = 30; r > 6; r -= 8) { ellipse(ctx, kx, ky, r, r * .72); ctx.strokeStyle = 'rgba(90,50,20,.6)'; ctx.lineWidth = 4; ctx.stroke(); }
  }
  ctx.fillStyle = 'rgba(70,38,14,.2)'; ctx.fillRect(x + w * .76, y, w * .24, h);
  ctx.restore();
  shape(); fillStroke(ctx, null, 8);
  if (label) { const fs = fitSize(ctx, label, 46, w - 56); ctx.font = `700 ${fs}px Poppins`;
    const lw2 = ctx.measureText(label).width + 40;
    rrect(ctx, x + w / 2 - lw2 / 2, y + h - 44 - fs * .72, lw2, fs * 1.44, fs * .5); fillStroke(ctx, 'rgba(255,255,255,.92)', 5);
    text(ctx, label, x + w / 2, y + h - 40, fs, '#6b3d14', '#fff', 0); }
}
// aliran titik panas: dari (x0,y) ke (x1,y), speed = putaran/detik
function heatFlow(ctx, x0, x1, y, t, speed, n = 6, spread = 130, col = '#f2762e') {
  for (let i = 0; i < n; i++) {
    const ph = (t * speed + i / n) % 1;
    const px = lerp(x0, x1, ph);
    const py = y + Math.sin(i * 2.4 + ph * 6) * spread * .5 + ((i * 67) % spread) - spread / 2;
    const a = Math.sin(ph * Math.PI);
    circle(ctx, px, py, 13 + a * 7);
    ctx.save(); ctx.globalAlpha = .25 + a * .75; ctx.fillStyle = col; ctx.fill();
    ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    if (speed > .5) line(ctx, px - 40, py, px - 18, py, 6, 'rgba(242,118,46,.65)');
  }
}
// api kecil berkaki (panas yang "dirampok")
function drawFlame(ctx, x, y, s, t, run = 1) {
  ctx.save(); ctx.translate(x, y);
  const wob = Math.sin(t * 16 + x) * .08 * run;
  // kaki lari
  ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    const ph = Math.sin(t * 22 + (sd > 0 ? Math.PI : 0)) * run;
    line(ctx, sd * s * .22, s * .52, sd * s * .22 + ph * s * .34, s * .86, s * .13, INK);
    ellipse(ctx, sd * s * .22 + ph * s * .4, s * .88, s * .17, s * .09); ctx.fillStyle = INK; ctx.fill();
  }
  ctx.rotate(wob);
  const flame = (sc, col) => {
    ctx.beginPath();
    ctx.moveTo(0, -s * sc);
    ctx.quadraticCurveTo(s * .62 * sc, -s * .25 * sc, s * .5 * sc, s * .3 * sc);
    ctx.quadraticCurveTo(s * .38 * sc, s * .66 * sc, 0, s * .66 * sc);
    ctx.quadraticCurveTo(-s * .38 * sc, s * .66 * sc, -s * .5 * sc, s * .3 * sc);
    ctx.quadraticCurveTo(-s * .62 * sc, -s * .25 * sc, 0, -s * sc);
    fillStroke(ctx, col, Math.max(3, s * .07));
  };
  flame(1, '#f2762e'); flame(.62, '#ffb52e'); flame(.34, '#ffe98a');
  // mata panik
  for (const sd of [-1, 1]) { circle(ctx, sd * s * .17, s * .08, s * .1); ctx.fillStyle = '#fff'; ctx.fill(); circle(ctx, sd * s * .17 + s * .04, s * .08, s * .05); ctx.fillStyle = INK; ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, s * .34, s * .11, 0, TAU); ctx.fillStyle = '#7a2630'; ctx.fill();
  ctx.restore();
}
// tanda tanya melayang
function floatQ(ctx, x, y, s, t, col = '#ffd23a') {
  const bob = Math.sin(t * 3.2 + x * .01) * 10;
  ctx.save(); ctx.translate(x, y + bob); ctx.rotate(Math.sin(t * 2.4 + x) * .1);
  text(ctx, '?', 0, 0, s, col, INK, s * .18);
  ctx.restore();
}
