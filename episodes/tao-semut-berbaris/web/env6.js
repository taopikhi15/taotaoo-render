// ---------- episode semut berbaris: semut cokelat, jejak bau berkilau, remah, daun, sandal ----------
// Semut terkunci: cokelat kecil konsisten, tidak disakiti/di injak.
function drawAnt(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1, ph = o.phase || 0;
  const bob = Math.abs(Math.sin(t * 9 + ph)) * s * .05;
  ctx.save(); ctx.translate(x, y - bob); ctx.scale(flip, 1); ctx.rotate(o.rot || 0);
  ellipse(ctx, 0, s * .34, s * .95, s * .14); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  // 6 kaki bergerak
  ctx.strokeStyle = '#4a2c17'; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const lx = (-.28 + i * .28) * s, sw = Math.sin(t * 11 + ph + i * 2.1) * s * .16;
    ctx.lineWidth = s * .09;
    ctx.beginPath(); ctx.moveTo(lx, s * .05); ctx.lineTo(lx - s * .22 + sw, s * .34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(lx, s * .05); ctx.lineTo(lx + s * .2 - sw, s * .34); ctx.stroke();
  }
  // perut belakang besar + dada + kepala
  ellipse(ctx, -s * .58, -s * .12, s * .52, s * .42, -.25); fillStroke(ctx, '#7a4423', s * .07);
  ctx.save(); ellipse(ctx, -s * .58, -s * .12, s * .52, s * .42, -.25); ctx.clip();
  ctx.strokeStyle = 'rgba(50,28,12,.55)'; ctx.lineWidth = s * .07;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(-s * .58 + i * s * .3, -s * .12, s * .42, -1.1, 1.1); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,220,170,.35)'; ellipse(ctx, -s * .78, -s * .34, s * .3, s * .13, -.4); ctx.fill();
  ctx.restore();
  ellipse(ctx, 0, -s * .08, s * .36, s * .3); fillStroke(ctx, '#8a5228', s * .07);
  circle(ctx, s * .52, -s * .22, s * .36); fillStroke(ctx, '#7a4423', s * .07);
  // antena
  ctx.strokeStyle = '#4a2c17'; ctx.lineWidth = s * .07;
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(s * .62, -s * .5);
    ctx.quadraticCurveTo(s * (.85 + sd * .12), -s * .85, s * (1.05 + sd * .22), -s * .78 + Math.sin(t * 7 + ph + sd) * s * .05);
    ctx.stroke();
    circle(ctx, s * (1.05 + sd * .22), -s * .78 + Math.sin(t * 7 + ph + sd) * s * .05, s * .08);
    ctx.fillStyle = '#4a2c17'; ctx.fill();
  }
  // mata + mulut
  circle(ctx, s * .62, -s * .3, s * .11); ctx.fillStyle = '#fff'; ctx.fill();
  circle(ctx, s * .66, -s * .3, s * .06); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(s * .72, -s * .08, s * .14, .3, Math.PI - .8);
  ctx.lineWidth = s * .055; ctx.strokeStyle = INK; ctx.stroke();
  if (o.crumb) drawCrumb(ctx, s * .95, -s * .72, s * .0062, Math.sin(t * 9 + ph) * .12);
  ctx.restore();
}
function drawCrumb(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const blob = () => { ctx.beginPath(); ctx.moveTo(-62, 30); ctx.quadraticCurveTo(-78, -34, -26, -48);
    ctx.quadraticCurveTo(14, -76, 48, -38); ctx.quadraticCurveTo(82, -8, 60, 34);
    ctx.quadraticCurveTo(16, 58, -30, 48); ctx.closePath(); };
  blob(); fillStroke(ctx, '#e8b45a', 7);
  ctx.save(); blob(); ctx.clip();
  ctx.fillStyle = '#c98f35';
  for (const [px, py, pr] of [[-30, -14, 15], [24, -26, 17], [6, 20, 19], [44, 8, 12]]) { circle(ctx, px, py, pr); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,244,200,.55)'; ellipse(ctx, -20, -38, 30, 12, -.4); ctx.fill();
  ctx.restore(); blob(); fillStroke(ctx, null, 7);
  ctx.restore();
}
// jalur jejak bau: garis berkilau kartun (bau asli tak terlihat)
function trailPath(ctx, pts) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2;
    ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
  }
  ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
}
function drawTrail(ctx, pts, t, strength = 1, reveal = 1) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.setLineDash([4, 2000]); ctx.lineDashOffset = 0;
  // garis dasar berkilau (digambar penuh, reveal via alpha bertahap per segmen sederhana)
  ctx.globalAlpha = .42 * reveal;
  trailPath(ctx, pts); ctx.lineWidth = 54 * strength; ctx.strokeStyle = '#ffe14d'; ctx.stroke();
  ctx.globalAlpha = .85 * reveal;
  trailPath(ctx, pts); ctx.lineWidth = 19 * strength; ctx.strokeStyle = '#ffd23a'; ctx.stroke();
  ctx.globalAlpha = reveal;
  trailPath(ctx, pts); ctx.lineWidth = 5; ctx.strokeStyle = '#fff6c4'; ctx.stroke();
  ctx.setLineDash([]);
  // titik kilau mengalir sepanjang jalur
  const total = pts.length - 1;
  for (let i = 0; i < 16; i++) {
    const p = ((t * .14 + i / 16) % 1) * total;
    const j = Math.min(total - 1, Math.floor(p)), f = p - j;
    const x = lerp(pts[j][0], pts[j + 1][0], f), y = lerp(pts[j][1], pts[j + 1][1], f);
    sparkle(ctx, x, y - 16, 15 * strength, .85 * reveal);
  }
  ctx.restore();
}
function antOnPath(pts, p) {
  const total = pts.length - 1, q = clamp(p, 0, .999) * total;
  const j = Math.floor(q), f = q - j;
  return [lerp(pts[j][0], pts[j + 1][0], f), lerp(pts[j][1], pts[j + 1][1], f),
          Math.atan2(pts[j + 1][1] - pts[j][1], pts[j + 1][0] - pts[j][0])];
}
function drawLeaf(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const leaf = () => { ctx.beginPath(); ctx.moveTo(-190, 60);
    ctx.quadraticCurveTo(-120, -150, 90, -170); ctx.quadraticCurveTo(220, -150, 205, 10);
    ctx.quadraticCurveTo(120, 130, -60, 115); ctx.quadraticCurveTo(-170, 105, -190, 60); ctx.closePath(); };
  leaf(); fillStroke(ctx, '#4da34a', 8);
  ctx.save(); leaf(); ctx.clip();
  ctx.fillStyle = 'rgba(25,90,35,.3)'; ctx.fillRect(40, -190, 190, 330);
  ctx.fillStyle = 'rgba(255,255,220,.2)'; ellipse(ctx, -80, -90, 110, 44, -.4); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(25,90,35,.7)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-185, 58); ctx.quadraticCurveTo(0, -30, 198, -6); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const bx = -120 + i * 72;
    ctx.beginPath(); ctx.moveTo(bx, 34 - i * 9); ctx.lineTo(bx + 42, -62 + i * 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx, 34 - i * 9); ctx.lineTo(bx + 38, 88 - i * 6); ctx.stroke();
  }
  line(ctx, -190, 60, -262, 108, 13, '#3f7d36');
  ctx.restore();
}
function drawSandalBig(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const sole = () => { ctx.beginPath(); ctx.moveTo(-70, -210);
    ctx.quadraticCurveTo(90, -235, 105, -90); ctx.quadraticCurveTo(118, 90, 62, 205);
    ctx.quadraticCurveTo(0, 245, -62, 205); ctx.quadraticCurveTo(-118, 80, -102, -90);
    ctx.quadraticCurveTo(-92, -195, -70, -210); ctx.closePath(); };
  sole(); fillStroke(ctx, '#2f63c9', 9);
  ctx.save(); sole(); ctx.clip();
  ctx.fillStyle = 'rgba(10,30,90,.3)'; ctx.fillRect(30, -250, 100, 520);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 6;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-110, -160 + i * 56); ctx.lineTo(115, -160 + i * 56); ctx.stroke(); }
  ctx.restore(); sole(); fillStroke(ctx, null, 9);
  // tali jepit
  ctx.strokeStyle = '#f2b52a'; ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-88, 40); ctx.quadraticCurveTo(-30, -90, 8, -148); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(92, 30); ctx.quadraticCurveTo(46, -80, 8, -148); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-88, 40); ctx.quadraticCurveTo(-30, -90, 8, -148); ctx.stroke();
  circle(ctx, 8, -148, 19); fillStroke(ctx, '#f2b52a', 6);
  ctx.restore();
}
function yardBG(ctx, t, cam, o = {}) {
  kampungBG(ctx, t, cam, { groundY: o.groundY || 1260 });
  applyCam(ctx, cam, 1);
}
function groundCloseBG(ctx, t, cam) {
  applyCam(ctx, cam, .08); drawSky(ctx, '#45a8ec', '#d8f3e2', -300, 900);
  applyCam(ctx, cam, .15); drawCloud(ctx, 240 + t * 5, 260, 96, 1); drawCloud(ctx, 800 + t * 4, 180, 74, 2);
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, 780, 0, 2200);
  g.addColorStop(0, '#8a6b42'); g.addColorStop(.4, '#a07a4a'); g.addColorStop(1, '#7c5c34');
  ctx.fillStyle = g; ctx.fillRect(-900, 780, 2900, 1600);
  ctx.fillStyle = '#69b854'; ctx.fillRect(-900, 700, 2900, 110);
  const R = rng(41);
  for (let i = 0; i < 90; i++) {
    const x = -400 + R() * 1900, y = 860 + R() * 1100, r = 5 + R() * 20;
    ellipse(ctx, x, y, r, r * .55); ctx.fillStyle = R() > .5 ? 'rgba(90,64,34,.55)' : 'rgba(210,175,120,.5)'; ctx.fill();
  }
  ctx.strokeStyle = 'rgba(40,110,45,.8)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const x = -300 + R() * 1700, y = 800 + R() * 130, s = .7 + R();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 8 * s, y - 44 * s, x + 24 * s, y - 62 * s); ctx.stroke();
  }
}
