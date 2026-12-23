// ---------- props episode garam bikin es lebih dingin ----------
// kaleng minuman: (x,y)=tengah dasar, w lebar, h tinggi
function drawCan(ctx, x, y, w, h, t = 0, o = {}) {
  const col = o.col || '#e0392f';
  ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot);
  ellipse(ctx, 0, 8, w * .55, 14); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const body = () => { ctx.beginPath(); ctx.roundRect(-w / 2, -h, w, h, w * .12); };
  const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
  g.addColorStop(0, col); g.addColorStop(.32, '#ff8a6a'); g.addColorStop(.55, col); g.addColorStop(1, '#9c1f1f');
  body(); ctx.fillStyle = g; ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(-w / 2, -h * .62, w, h * .3);
  ctx.fillStyle = '#ffd23a'; ctx.fillRect(-w / 2, -h * .62, w, h * .07); ctx.fillRect(-w / 2, -h * .39, w, h * .07);
  ctx.fillStyle = 'rgba(255,255,255,.38)'; ctx.fillRect(-w * .34, -h, w * .16, h);
  ctx.fillStyle = 'rgba(60,0,10,.22)'; ctx.fillRect(w * .28, -h, w * .22, h);
  // embun dingin
  const R = rng(31);
  ctx.fillStyle = 'rgba(220,245,255,.9)';
  for (let i = 0; i < 22; i++) { circle(ctx, (R() - .5) * w * .86, -R() * h * .92 - 8, 3 + R() * 6); ctx.fill(); }
  ctx.restore(); body(); fillStroke(ctx, null, 7);
  // tutup kaleng + tab
  ellipse(ctx, 0, -h, w / 2, w * .13); fillStroke(ctx, '#d7e4f0', 6);
  ellipse(ctx, 0, -h, w * .34, w * .085); ctx.fillStyle = '#aebfd2'; ctx.fill();
  rrect(ctx, -w * .09, -h - w * .045, w * .18, w * .09, w * .04); fillStroke(ctx, '#8fa3b5', 4);
  circle(ctx, 0, -h, w * .035); ctx.fillStyle = INK; ctx.fill();
  text(ctx, 'SODA', 0, -h * .47, w * .27, '#c92a20', '#fff', 0);
  ctx.restore();
  if (o.snow) { drawSnow(ctx, x - w * .62, y - h * .82, 22, .95, t * 1.3); drawSnow(ctx, x + w * .64, y - h * .55, 18, .9, -t); }
}
// kantong garam berlabel: (x,y)=tengah, s skala (~1 => 190x240)
function drawSaltBag(ctx, x, y, s = 1, rot = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const bag = () => {
    ctx.beginPath();
    ctx.moveTo(-82, -118); ctx.quadraticCurveTo(0, -138, 82, -118);
    ctx.lineTo(96, 92); ctx.quadraticCurveTo(96, 122, 62, 122);
    ctx.lineTo(-62, 122); ctx.quadraticCurveTo(-96, 122, -96, 92);
    ctx.closePath();
  };
  bag(); fillStroke(ctx, '#f6f1e8', 7);
  ctx.save(); bag(); ctx.clip();
  ctx.fillStyle = '#2f8fd0'; ctx.fillRect(-100, -122, 200, 52);
  ctx.fillStyle = '#ffd23a'; ctx.fillRect(-100, -70, 200, 14);
  ctx.fillStyle = 'rgba(40,80,120,.16)'; ctx.fillRect(42, -140, 60, 270);
  ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(-78, -60, 30, 180);
  // kristal garam kecil di badan kantong
  const R = rng(7);
  for (let i = 0; i < 16; i++) {
    const px = (R() - .5) * 150, py = 34 + R() * 72, pr = 5 + R() * 7;
    path(ctx, [[px, py - pr], [px + pr, py], [px, py + pr], [px - pr, py]]);
    ctx.fillStyle = 'rgba(150,200,235,.75)'; ctx.fill();
  }
  ctx.restore(); bag(); fillStroke(ctx, null, 7);
  // lipatan atas
  rrect(ctx, -84, -132, 168, 30, 12); fillStroke(ctx, '#2f63c9', 6);
  text(ctx, 'GARAM', 0, -18, 52, '#1d5f8a', '#fff', 0);
  drawSnow(ctx, 0, 58, 24, .9, t);
  ctx.restore();
}
// kristal garam jatuh dari (x,y) selebar spread, sejauh drop
function saltFall(ctx, x, y, t, spread = 120, drop = 230, n = 34) {
  const R = rng(53);
  ctx.save();
  for (let i = 0; i < n; i++) {
    const ph = (t * .85 + R()) % 1;
    const px = x + (R() - .5) * spread * (0.5 + ph) + Math.sin(t * 6 + i) * 5;
    const py = y + ph * drop;
    const pr = 5 + R() * 7;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * .95;
    path(ctx, [[px, py - pr], [px + pr, py], [px, py + pr], [px - pr, py]]);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(90,150,200,.8)'; ctx.stroke();
  }
  ctx.restore();
}
// uap dingin melengkung naik dari permukaan es
function coldVapor(ctx, x, y, t, w = 380, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const bx = x - w / 2 + (i + .5) * w / 5;
    const ph = (t * .45 + i * .23) % 1;
    const yy = y - ph * 150;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI) * .55;
    ctx.beginPath();
    ctx.moveTo(bx, yy);
    ctx.bezierCurveTo(bx - 26, yy - 34, bx + 26, yy - 62, bx + Math.sin(t * 2 + i * 2) * 12, yy - 96);
    ctx.lineWidth = 13; ctx.strokeStyle = '#dff4ff'; ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
  }
  ctx.restore();
}
// baskom es + garam + kaleng: (x,y)=tengah dasar baskom, w lebar
function drawIceBasin(ctx, x, y, w, t, o = {}) {
  const h = w * .46, topY = y - h;
  ellipse(ctx, x, y + 16, w * .56, 22); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  // kaleng nongol dari es (di belakang bibir depan)
  if (o.can !== false) drawCan(ctx, x + (o.canX || 0), topY + h * .34, w * .30, w * .52, t, { snow: o.snow });
  // es batu di permukaan
  const melt = o.melt || 0;
  const cubes = [[-.34, -.02, 150, -.2], [-.15, .05, 128, .24], [.3, .0, 146, .18], [.16, .07, 116, -.28], [-.02, .1, 104, .08]];
  for (const [fx, fy, cs, rot] of cubes) {
    if (o.can !== false && Math.abs(fx) < .12) continue;
    drawIceCube(ctx, x + fx * w, topY + fy * h, cs * (w / 600), rot + Math.sin(t * 1.7 + fx * 9) * .025, melt);
  }
  // taburan garam di permukaan es
  if (o.salt) {
    const R = rng(19);
    for (let i = 0; i < 42; i++) {
      const px = x + (R() - .5) * w * .86, py = topY + (R() - .5) * h * .16 + 6, pr = 4 + R() * 6;
      path(ctx, [[px, py - pr], [px + pr, py], [px, py + pr], [px - pr, py]]);
      ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(90,150,200,.7)'; ctx.stroke();
    }
  }
  // badan baskom
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(x - w / 2, topY);
    ctx.quadraticCurveTo(x - w * .47, y - h * .28, x - w * .35, y);
    ctx.lineTo(x + w * .35, y);
    ctx.quadraticCurveTo(x + w * .47, y - h * .28, x + w / 2, topY);
    ctx.closePath();
  };
  body(); ctx.fillStyle = o.col || '#2f8fd0'; ctx.fill();
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.24)'; ctx.fillRect(x - w * .48, topY, w * .18, h);
  ctx.fillStyle = 'rgba(5,35,70,.24)'; ctx.fillRect(x + w * .26, topY, w * .26, h);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 6;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath(); ctx.ellipse(x, topY + i * h * .26, w * (.5 - i * .04), h * .15, 0, .12 * Math.PI, .88 * Math.PI); ctx.stroke();
  }
  // embun di dinding baskom
  const R2 = rng(29); ctx.fillStyle = 'rgba(225,246,255,.85)';
  for (let i = 0; i < 18; i++) { circle(ctx, x + (R2() - .5) * w * .8, topY + 26 + R2() * (h - 50), 3 + R2() * 5); ctx.fill(); }
  ctx.restore(); body(); fillStroke(ctx, null, 8);
  // bibir baskom
  ellipse(ctx, x, topY, w / 2, h * .16); fillStroke(ctx, o.rim || '#7fd3f7', 8);
  ellipse(ctx, x, topY, w * .455, h * .125); ctx.fillStyle = 'rgba(205,238,252,.95)'; ctx.fill();
  // es depan bibir (menimpa sedikit, terasa penuh)
  drawIceCube(ctx, x - w * .3, topY + 14, 104 * (w / 600), -.16, melt);
  drawIceCube(ctx, x + w * .31, topY + 16, 96 * (w / 600), .22, melt);
  if (o.vapor !== false) coldVapor(ctx, x, topY - 26, t, w * .72, o.vaporA == null ? 1 : o.vaporA);
  return { topY };
}
// jam dinding kecil buat "lama-lama?"
function drawClock(ctx, x, y, r, t, spin = 1) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r); fillStroke(ctx, '#ffffff', 9);
  circle(ctx, 0, 0, r * .86); ctx.fillStyle = '#fff7e0'; ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    line(ctx, Math.cos(a) * r * .72, Math.sin(a) * r * .72, Math.cos(a) * r * .84, Math.sin(a) * r * .84, 6, INK);
  }
  const ma = -Math.PI / 2 + t * 2.6 * spin, ha = -Math.PI / 2 + t * .45 * spin + .8;
  line(ctx, 0, 0, Math.cos(ha) * r * .48, Math.sin(ha) * r * .48, 13, INK);
  line(ctx, 0, 0, Math.cos(ma) * r * .72, Math.sin(ma) * r * .72, 9, '#e0392f');
  circle(ctx, 0, 0, r * .09); fillStroke(ctx, '#e8c04a', 5);
  ctx.restore();
}
// tanda centang hijau / silang merah dalam lingkaran
function drawMark(ctx, x, y, r, ok = true, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); const sc = .5 + .5 * backOut(clamp(k)); ctx.scale(sc, sc);
  circle(ctx, 0, 0, r); fillStroke(ctx, ok ? '#3fa35b' : '#e0392f', 8);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (ok) {
    ctx.beginPath(); ctx.moveTo(-r * .48, r * .02); ctx.lineTo(-r * .14, r * .4); ctx.lineTo(r * .52, -r * .42);
    ctx.lineWidth = r * .26; ctx.strokeStyle = '#fff'; ctx.stroke();
  } else {
    line(ctx, -r * .4, -r * .4, r * .4, r * .4, r * .26, '#fff');
    line(ctx, r * .4, -r * .4, -r * .4, r * .4, r * .26, '#fff');
  }
  ctx.restore();
}
// panah melengkung masuk (panas terserap ke es)
function absorbArrow(ctx, x, y, ang, len, t, col = '#f2762e') {
  const bob = Math.sin(t * 5 + ang * 3) * 8;
  const x1 = x + Math.cos(ang) * (len + bob), y1 = y + Math.sin(ang) * (len + bob);
  const x2 = x + Math.cos(ang) * len * .34, y2 = y + Math.sin(ang) * len * .34;
  drawArrow(ctx, x1, y1, x2, y2, col, 17);
}
