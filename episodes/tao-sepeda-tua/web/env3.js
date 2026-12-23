// ---------- props episode es batu mengapung ----------
function drawTable(ctx, x, y, w = 900) {
  // meja warung kayu: papan atas + kaki
  path(ctx, [[x - w / 2, y], [x - w / 2 + 46, y - 54], [x + w / 2 + 46, y - 54], [x + w / 2, y]]);
  fillStroke(ctx, '#c98d4e', 7);
  rrect(ctx, x - w / 2, y, w, 44, 8); fillStroke(ctx, '#a06a38', 7);
  ctx.save(); rrect(ctx, x - w / 2, y, w, 44, 8); ctx.clip();
  ctx.strokeStyle = 'rgba(90,50,20,.4)'; ctx.lineWidth = 4;
  for (let gx = x - w / 2 + 70; gx < x + w / 2; gx += 110) line(ctx, gx, y, gx - 18, y + 44, 4, 'rgba(90,50,20,.4)');
  ctx.restore();
  for (const sd of [-1, 1]) {
    path(ctx, [[x + sd * (w / 2 - 90), y + 44], [x + sd * (w / 2 - 40), y + 44], [x + sd * (w / 2 - 16), y + 300], [x + sd * (w / 2 - 96), y + 300]]);
    fillStroke(ctx, '#8a5428', 6);
  }
  // bayangan kontak di tanah
  ellipse(ctx, x, y + 308, w * .52, 30); ctx.fillStyle = 'rgba(40,20,30,.18)'; ctx.fill();
}
function drawIceCube(ctx, x, y, s, rot = 0, melt = 0) {
  const k = 1 - melt * .55;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const d = s * .22; // offset muka belakang (pseudo-3D)
  // muka samping
  path(ctx, [[s / 2, -s / 2], [s / 2 + d, -s / 2 - d], [s / 2 + d, s / 2 - d], [s / 2, s / 2]]);
  fillStroke(ctx, 'rgba(140,205,240,.92)', 6);
  // muka atas
  path(ctx, [[-s / 2, -s / 2], [-s / 2 + d, -s / 2 - d], [s / 2 + d, -s / 2 - d], [s / 2, -s / 2]]);
  fillStroke(ctx, 'rgba(225,246,255,.96)', 6);
  // muka depan
  rrect(ctx, -s / 2, -s / 2, s, s, s * .14); fillStroke(ctx, 'rgba(185,228,252,.94)', 7);
  ctx.save(); rrect(ctx, -s / 2, -s / 2, s, s, s * .14); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.65)';
  path(ctx, [[-s * .42, -s * .42], [-s * .08, -s * .42], [-s * .34, s * .3], [-s * .46, s * .1]]); ctx.fill();
  ctx.fillStyle = 'rgba(90,160,215,.35)'; ctx.fillRect(s * .18, -s / 2, s * .34, s);
  // gelembung kecil di dalam es
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  for (const [bx, by, br] of [[-.18, .12, .045], [.08, -.2, .035], [.22, .24, .05], [-.3, -.26, .03]]) {
    circle(ctx, bx * s, by * s, br * s); ctx.fill();
  }
  ctx.restore();
  ctx.restore();
}
function drawStone(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath();
  const pts = [[-.5, .18], [-.38, -.28], [-.05, -.46], [.34, -.34], [.52, .02], [.36, .34], [-.08, .46], [-.42, .36]];
  pts.forEach(([px, py], i) => i ? ctx.lineTo(px * s, py * s) : ctx.moveTo(px * s, py * s));
  ctx.closePath(); fillStroke(ctx, '#8d8a94', 7);
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ellipse(ctx, -s * .16, -s * .24, s * .3, s * .15, -.4); ctx.fill();
  ctx.fillStyle = 'rgba(30,25,40,.22)'; ctx.fillRect(s * .14, -s / 2, s * .42, s);
  ctx.strokeStyle = 'rgba(50,45,60,.5)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-s * .3, s * .1); ctx.lineTo(-s * .02, -s * .08); ctx.lineTo(s * .24, s * .14); ctx.stroke();
  ctx.restore(); ctx.restore();
}
// gelas: x,y = tengah dasar gelas; s = tinggi gelas
function drawGlass(ctx, x, y, s, o = {}) {
  const topW = s * .62, botW = s * .46, topY = y - s;
  const tea = o.tea != null ? o.tea : .82;         // level cairan 0..1 dari dasar
  const teaCol = o.teaCol || '#c96a1e';
  const glassPath = () => {
    ctx.beginPath();
    ctx.moveTo(x - topW / 2, topY); ctx.lineTo(x - botW / 2, y - 14);
    ctx.quadraticCurveTo(x - botW / 2, y, x - botW / 2 + 18, y);
    ctx.lineTo(x + botW / 2 - 18, y);
    ctx.quadraticCurveTo(x + botW / 2, y, x + botW / 2, y - 14);
    ctx.lineTo(x + topW / 2, topY); ctx.closePath();
  };
  // sedotan (di belakang es)
  if (o.straw !== false) {
    ctx.save(); ctx.translate(x + topW * .18, topY - s * .06); ctx.rotate(.3);
    rrect(ctx, -13, -s * .42, 26, s * .55, 10); fillStroke(ctx, '#e0392f', 5);
    ctx.save(); rrect(ctx, -13, -s * .42, 26, s * .55, 10); ctx.clip();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(0, -s * .42 + i * s * .12); ctx.rotate(.5); ctx.fillRect(-22, 0, 44, s * .045); ctx.restore(); }
    ctx.restore(); ctx.restore();
  }
  // cairan
  const surfY = y - tea * (s - 26);
  const surfHalf = lerp(botW, topW, tea) / 2 - 8;
  ctx.save(); glassPath(); ctx.clip();
  const g = ctx.createLinearGradient(0, surfY, 0, y);
  g.addColorStop(0, teaCol); g.addColorStop(1, o.teaDark || '#8a3f0e');
  ctx.fillStyle = g; ctx.fillRect(x - topW / 2 - 6, surfY, topW + 12, y - surfY + 6);
  // riak permukaan
  ctx.strokeStyle = 'rgba(255,230,190,.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  const wob = Math.sin((o.t || 0) * 3.2) * 4;
  ctx.beginPath(); ctx.moveTo(x - surfHalf + 12, surfY + 4 + wob);
  ctx.quadraticCurveTo(x - surfHalf * .4, surfY - 5 - wob, x, surfY + 3);
  ctx.quadraticCurveTo(x + surfHalf * .45, surfY + 9 + wob, x + surfHalf - 12, surfY + 2 - wob); ctx.stroke();
  // es di dalam gelas (mengapung: ~10% nongol di atas permukaan)
  const ices = o.ices || [[-.17, .21, -.18], [.18, .19, .22], [.0, .23, .06]];
  const melt = o.melt || 0;
  for (const [ix, isz, rot] of ices) {
    const cube = isz * s * (1 - melt * .5);
    if (cube < 8) continue;
    const bobY = Math.sin((o.t || 0) * 2.4 + ix * 9) * 5 * (o.bob == null ? 1 : o.bob);
    drawIceCube(ctx, x + ix * s, surfY + cube * .4 + bobY, cube, rot + Math.sin((o.t || 0) * 1.8 + ix * 7) * .03, melt);
  }
  // batu tenggelam di dasar
  if (o.stone) drawStone(ctx, x + (o.stoneX || 0) * s, y - s * .09, s * .3, .2);
  // kilau kaca
  ctx.fillStyle = 'rgba(255,255,255,.32)';
  path(ctx, [[x - topW * .38, topY + 22], [x - topW * .24, topY + 22], [x - botW * .3, y - 40], [x - botW * .42, y - 40]]); ctx.fill();
  ctx.restore();
  // outline gelas + bibir
  glassPath(); fillStroke(ctx, null, 8);
  ellipse(ctx, x, topY, topW / 2, s * .035); fillStroke(ctx, 'rgba(220,245,255,.35)', 7);
  // embun
  if (o.dew !== false) {
    ctx.fillStyle = 'rgba(210,240,255,.85)';
    const R = rng(17);
    for (let i = 0; i < 14; i++) {
      const dx = (R() - .5) * topW * .8, dy = topY + 40 + R() * (s - 110);
      circle(ctx, x + dx, dy, 3 + R() * 5); ctx.fill();
    }
  }
  // bayangan kontak
  ellipse(ctx, x, y + 12, botW * .62, 16); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  return { surfY, topY };
}
function drawBucket(ctx, x, y, s, t = 0) {
  // ember es kecil
  path(ctx, [[x - s * .5, y - s * .72], [x + s * .5, y - s * .72], [x + s * .38, y], [x - s * .38, y]]);
  fillStroke(ctx, '#2f63c9', 7);
  ctx.save();
  path(ctx, [[x - s * .5, y - s * .72], [x + s * .5, y - s * .72], [x + s * .38, y], [x - s * .38, y]]); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(x - s * .42, y - s * .72, s * .2, s * .72);
  ctx.fillStyle = 'rgba(10,20,60,.22)'; ctx.fillRect(x + s * .2, y - s * .72, s * .3, s * .72);
  ctx.restore();
  ellipse(ctx, x, y - s * .72, s * .5, s * .09); fillStroke(ctx, '#bfe6f8', 6);
  drawIceCube(ctx, x - s * .2, y - s * .8, s * .34, -.2);
  drawIceCube(ctx, x + s * .16, y - s * .84, s * .38, .24);
  drawIceCube(ctx, x + s * .02, y - s * .68, s * .3, .05);
  text(ctx, 'ES', x, y - s * .34, s * .3, '#fff', INK, 8);
  ellipse(ctx, x, y + 10, s * .5, 14); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
}
// cross-section molekul: freeze 0 = cair rapat acak, 1 = kristal renggang
function drawMolecules(ctx, t, freeze, o = {}) {
  const cx = o.x || 540, cy = o.y || 930, w = o.w || 860, h = o.h || 980;
  // latar panel
  const g = ctx.createLinearGradient(0, cy - h / 2, 0, cy + h / 2);
  g.addColorStop(0, mix('#7ec8ee', '#dff4ff', freeze)); g.addColorStop(1, mix('#2a7ab8', '#a8d8f2', freeze));
  rrect(ctx, cx - w / 2, cy - h / 2, w, h, 46); fillStroke(ctx, null, 0);
  ctx.save(); rrect(ctx, cx - w / 2, cy - h / 2, w, h, 46); ctx.clip();
  ctx.fillStyle = g; ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  // gelembung latar
  const RB = rng(41);
  ctx.fillStyle = 'rgba(255,255,255,.25)';
  for (let i = 0; i < 26; i++) { circle(ctx, cx - w / 2 + RB() * w, cy - h / 2 + RB() * h, 4 + RB() * 13); ctx.fill(); }
  const cols = 6, rows = 7, R = rng(23);
  const pts = [];
  for (let rI = 0; rI < rows; rI++) for (let cI = 0; cI < cols; cI++) {
    // posisi kristal: kisi renggang heksagonal
    const kx = cx + (cI - (cols - 1) / 2) * (w / cols) * .92 + (rI % 2 ? w / cols * .23 : -w / cols * .23);
    const ky = cy + (rI - (rows - 1) / 2) * (h / rows) * .9;
    // posisi cair: rapat + gerak acak
    const seed = R() * 100;
    const lx = cx + (cI - (cols - 1) / 2) * (w / cols) * .62 + Math.sin(t * 2.1 + seed) * 26;
    const ly = cy + (rI - (rows - 1) / 2) * (h / rows) * .66 + Math.cos(t * 1.7 + seed * 1.3) * 24;
    pts.push([lerp(lx, kx, freeze), lerp(ly, ky, freeze), seed]);
  }
  // ikatan antar molekul saat membeku
  if (freeze > .25) {
    ctx.strokeStyle = `rgba(255,255,255,${.75 * freeze})`; ctx.lineWidth = 9; ctx.lineCap = 'round';
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
      if (d < w / cols * 1.12) { ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke(); }
    }
  }
  // molekul air: 1 oksigen besar + 2 hidrogen kecil
  for (const [px, py, seed] of pts) {
    const jig = (1 - freeze) * 6;
    const jx = px + Math.sin(t * 5 + seed) * jig, jy = py + Math.cos(t * 4.4 + seed) * jig;
    const ang = seed + t * (1 - freeze) * .8;
    for (const da of [2.25, -2.25]) {
      const hx = jx + Math.cos(ang + da) * 34, hy = jy + Math.sin(ang + da) * 34;
      line(ctx, jx, jy, hx, hy, 9, 'rgba(255,255,255,.85)');
      circle(ctx, hx, hy, 17); fillStroke(ctx, '#ffffff', 5);
    }
    circle(ctx, jx, jy, 30); fillStroke(ctx, '#e0392f', 6);
    circle(ctx, jx - 10, jy - 11, 9); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  }
  // lingkaran ruang kosong saat kristal terbentuk
  if (freeze > .55) {
    const a = clamp((freeze - .55) / .45);
    ctx.save(); ctx.globalAlpha = a;
    for (const [ox, oy] of [[-150, -190], [150, -60], [-150, 120], [150, 250]]) {
      ctx.beginPath(); ctx.arc(cx + ox, cy + oy, 62, 0, TAU);
      ctx.setLineDash([16, 13]); ctx.lineWidth = 8; ctx.strokeStyle = '#ff9d2e'; ctx.stroke(); ctx.setLineDash([]);
    }
    ctx.restore();
  }
  ctx.restore();
  rrect(ctx, cx - w / 2, cy - h / 2, w, h, 46); fillStroke(ctx, null, 9);
}
// timbangan perbandingan volume sama: tilt -1..1 (positif = kanan turun)
function drawScale(ctx, x, y, s, tilt, t = 0) {
  // tiang + alas
  rrect(ctx, x - 17, y - s * .98, 34, s * .98, 12); fillStroke(ctx, '#6a4a2c', 6);
  path(ctx, [[x - s * .34, y], [x + s * .34, y], [x + s * .2, y - s * .12], [x - s * .2, y - s * .12]]);
  fillStroke(ctx, '#8a5a34', 6);
  ellipse(ctx, x, y + 12, s * .42, 18); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const beamY = y - s * .98, half = s * .52, ang = tilt * .16;
  const lx = x - Math.cos(ang) * half, ly = beamY - Math.sin(ang) * half;
  const rx = x + Math.cos(ang) * half, ry = beamY + Math.sin(ang) * half;
  // lengan
  ctx.save(); ctx.translate(x, beamY); ctx.rotate(ang);
  rrect(ctx, -half - 26, -15, half * 2 + 52, 30, 14); fillStroke(ctx, '#a06a38', 6);
  ctx.restore();
  circle(ctx, x, beamY, 30); fillStroke(ctx, '#e8c04a', 6);
  // piringan + isi
  for (const [px, py, kind] of [[lx, ly, 'es'], [rx, ry, 'air']]) {
    line(ctx, px, py, px - s * .17, py + s * .3, 6, INK);
    line(ctx, px, py, px + s * .17, py + s * .3, 6, INK);
    ctx.beginPath(); ctx.arc(px, py + s * .3, s * .2, .15 * Math.PI, .85 * Math.PI); ctx.closePath();
    fillStroke(ctx, '#c8a45e', 6);
    if (kind === 'es') {
      drawIceCube(ctx, px - s * .07, py + s * .16, s * .24, -.14);
      drawIceCube(ctx, px + s * .09, py + s * .18, s * .2, .2);
      text(ctx, 'ES', px, py + s * .52, 52, '#fff', INK, 10);
    } else {
      // kotak air volume sama
      const bw = s * .3;
      rrect(ctx, px - bw / 2, py + s * .3 - bw, bw, bw, 12);
      fillStroke(ctx, 'rgba(70,165,225,.92)', 7);
      ctx.save(); rrect(ctx, px - bw / 2, py + s * .3 - bw, bw, bw, 12); ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      const wob = Math.sin(t * 3.4) * 5;
      ctx.beginPath(); ctx.moveTo(px - bw / 2 + 12, py + s * .3 - bw + 20 + wob);
      ctx.quadraticCurveTo(px, py + s * .3 - bw + 8 - wob, px + bw / 2 - 12, py + s * .3 - bw + 20 + wob); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      for (const [bx, by] of [[-.25, -.45], [.12, -.62], [.28, -.3]]) { circle(ctx, px + bx * bw, py + s * .3 + by * bw, 9); ctx.fill(); }
      ctx.restore();
      text(ctx, 'AIR', px, py + s * .52, 52, '#fff', INK, 10);
    }
  }
}
// diagram garis permukaan: es besar, arsir bagian terendam + label
function drawDiagram90(ctx, x, y, s, prog, t = 0) {
  const surfY = y;
  // air
  const g = ctx.createLinearGradient(0, surfY, 0, surfY + s * 1.25);
  g.addColorStop(0, 'rgba(90,185,235,.92)'); g.addColorStop(1, 'rgba(35,120,190,.95)');
  ctx.fillStyle = g; ctx.fillRect(x - s * 1.05, surfY, s * 2.1, s * 1.25);
  // es besar mengapung (10% di atas garis)
  const cube = s * 1.05, bobY = Math.sin(t * 2.2) * 6;
  drawIceCube(ctx, x, surfY + cube * .4 + bobY, cube, .05);
  // arsir + kurung bagian bawah
  if (prog > 0) {
    ctx.save(); ctx.globalAlpha = clamp(prog);
    ctx.fillStyle = 'rgba(255,157,46,.4)';
    ctx.fillRect(x - cube * .52, surfY + 4, cube * 1.04, cube * .88 * clamp(prog));
    const bx = x + cube * .78;
    line(ctx, bx, surfY, bx, surfY + cube * .9, 9, '#ff9d2e');
    line(ctx, bx - 26, surfY, bx + 26, surfY, 9, '#ff9d2e');
    line(ctx, bx - 26, surfY + cube * .9, bx + 26, surfY + cube * .9, 9, '#ff9d2e');
    text(ctx, '±90%', bx + 118, surfY + cube * .38, 76, '#ff9d2e', INK, 12);
    text(ctx, 'di bawah', bx + 118, surfY + cube * .38 + 78, 46, '#fff', INK, 10);
    ctx.restore();
  }
  // garis permukaan
  ctx.save(); ctx.setLineDash([30, 20]); ctx.lineWidth = 9; ctx.strokeStyle = '#fff';
  ctx.beginPath(); ctx.moveTo(x - s * 1.05, surfY); ctx.lineTo(x + s * 1.05, surfY); ctx.stroke();
  ctx.setLineDash([]); ctx.restore();
  text(ctx, 'permukaan air', x - s * 1.02, surfY - 52, 44, '#fff', INK, 10, 'Poppins', 700, 'left');
}
function labelTag(ctx, x, y, str, k = 1, col = '#ffd23a', size = 54) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); const sc = .6 + .4 * backOut(clamp(k)); ctx.scale(sc, sc); ctx.rotate(-.03);
  ctx.font = `700 ${size}px Poppins`;
  const w = ctx.measureText(str).width + 56;
  rrect(ctx, -w / 2, -size * .78, w, size * 1.56, size * .5); fillStroke(ctx, col, 7);
  text(ctx, str, 0, 4, size, INK, INK, 0);
  ctx.restore();
}
