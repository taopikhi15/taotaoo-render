// ---------- episode resolusi kura-kura: tangga warung, kura-kura, balon, kalender, gorengan ----------
// Kura-kura terkunci: hijau kecil, tempurung cokelat-hijau, ikat kepala merah konsisten.
function drawTurtle(ctx, x, y, s, t, o = {}) {
  const flip = o.flip || 1, bob = o.bob != null ? o.bob : Math.sin(t * 2.2) * s * .012;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(flip, 1);
  ellipse(ctx, 0, s * .05, s * 1.05, s * .15); ctx.fillStyle = 'rgba(40,20,30,.24)'; ctx.fill();
  // kaki belakang + depan (satu terangkat bila legUp)
  for (const [dx, up] of [[-.62, 0], [.58, o.legUp ? 1 : 0]]) {
    const lift = up ? s * .34 + Math.sin(t * 3) * s * .03 : 0;
    rrect(ctx, dx * s - s * .14, -s * .42 - lift, s * .28, s * .44, s * .12);
    fillStroke(ctx, '#5da653', s * .07);
    ellipse(ctx, dx * s + s * .08, -s * .02 - lift, s * .2, s * .1); fillStroke(ctx, '#74bd66', s * .06);
  }
  // tempurung cokelat-hijau
  const shell = () => { ctx.beginPath(); ctx.ellipse(-s * .05, -s * .52, s * .95, s * .62, 0, Math.PI, 0); ctx.quadraticCurveTo(s * .9, -s * .18, -s * 1.0, -s * .18); ctx.closePath(); };
  shell(); fillStroke(ctx, '#7a8c3f', s * .08);
  ctx.save(); shell(); ctx.clip();
  ctx.fillStyle = '#8a6b35';
  for (const [px, py, pr] of [[-.55, -.72, .3], [0, -.88, .34], [.52, -.7, .28], [-.28, -.42, .26], [.3, -.4, .24]]) {
    ctx.beginPath(); ctx.ellipse(px * s, py * s, pr * s, pr * s * .78, 0, 0, TAU); ctx.fill();
    ctx.lineWidth = s * .045; ctx.strokeStyle = 'rgba(70,50,20,.65)'; ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(-s * .4, -s * .95, s * .42, s * .16, -.3, 0, TAU); ctx.fill();
  ctx.restore(); shell(); fillStroke(ctx, null, s * .08);
  // perut krem
  ellipse(ctx, -s*.05, -s * .22, s * .72, s * .12); fillStroke(ctx, '#f2e3b8', s * .06);
  // kepala hijau menatap ke atas (look)
  const hx = s * 1.02, hy = -s * .78 + (o.headDip || 0), hr = s * .4;
  rrect(ctx, s * .62, -s * .62, s * .42, s * .3, s * .14); fillStroke(ctx, '#5da653', s * .06);
  circle(ctx, hx, hy, hr); fillStroke(ctx, '#74bd66', s * .07);
  // ikat kepala merah + ekor kain berkibar
  ctx.save(); circle(ctx, hx, hy, hr); ctx.clip();
  ctx.fillStyle = '#d8312b'; ctx.fillRect(hx - hr, hy - hr * .78, hr * 2, hr * .52);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(hx - hr, hy - hr * .78, hr * 2, hr * .14);
  ctx.restore();
  const wav = Math.sin(t * 5) * s * .05;
  path(ctx, [[hx - hr * .92, hy - hr * .55], [hx - hr * 1.7, hy - hr * .75 + wav], [hx - hr * 1.62, hy - hr * .18 + wav], [hx - hr * .9, hy - hr * .25]]);
  fillStroke(ctx, '#d8312b', s * .05);
  circle(ctx, hx - hr * .92, hy - hr * .5, s * .09); fillStroke(ctx, '#b81f1a', s * .045);
  // mata tekad menatap tangga + alis + mulut mantap
  const look = o.look || [.55, -.7];
  for (const sd of [-1, 1]) {
    const ex = hx + sd * hr * .38, ey = hy - hr * .02;
    ellipse(ctx, ex, ey, hr * .24, hr * .3); fillStroke(ctx, '#fff', s * .04);
    circle(ctx, ex + look[0] * hr * .1, ey + look[1] * hr * .13, hr * .12); ctx.fillStyle = INK; ctx.fill();
    line(ctx, ex - hr * .24, ey - hr * .48, ex + hr * .2, ey - hr * .34, s * .055);
  }
  ctx.beginPath(); ctx.arc(hx + hr * .1, hy + hr * .52, hr * .3, .25, Math.PI - .9);
  ctx.lineWidth = s * .05; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  ellipse(ctx, hx - hr * .55, hy + hr * .38, hr * .22, hr * .13); ctx.fillStyle = 'rgba(240,120,120,.4)'; ctx.fill();
  ctx.restore();
}
// tangga warung menjulang: anak tangga dari (x0,y0) naik ke kanan-atas, n anak
function drawStairs(ctx, x0, y0, stepW, stepH, n, o = {}) {
  const baseY = y0 + 420;
  // profil tangga solid
  const prof = () => { ctx.beginPath(); ctx.moveTo(x0, baseY); ctx.lineTo(x0, y0);
    for (let i = 0; i < n; i++) { ctx.lineTo(x0 + (i + 1) * stepW, y0 - i * stepH); if (i < n - 1) ctx.lineTo(x0 + (i + 1) * stepW, y0 - (i + 1) * stepH); }
    ctx.lineTo(x0 + n * stepW, baseY); ctx.closePath(); };
  prof(); fillStroke(ctx, '#b39a72', 7);
  ctx.save(); prof(); ctx.clip();
  ctx.fillStyle = 'rgba(90,70,50,.25)'; ctx.fillRect(x0 + n * stepW * .62, y0 - n * stepH, n * stepW * .4, n * stepH + 500);
  ctx.strokeStyle = 'rgba(110,85,55,.4)'; ctx.lineWidth = 4;
  for (let i = 0; i < n; i++) { line(ctx, x0 + i * stepW, y0 - i * stepH, x0 + i * stepW, baseY, 4, 'rgba(110,85,55,.35)'); }
  ctx.restore();
  // tapak tiap anak tangga terang
  for (let i = 0; i < n; i++) {
    const x = x0 + i * stepW, y = y0 - i * stepH;
    path(ctx, [[x, y], [x + stepW, y], [x + stepW + 34, y - 26], [x + 34, y - 26]]);
    fillStroke(ctx, i % 2 ? '#d8c6a8' : '#e2d2b2', 5);
  }
  const x1 = x0 + 16, y1 = y0 - 200, x2 = x0 + n * stepW - 6, y2 = y0 - (n - 1) * stepH - 200;
  line(ctx, x1, y1, x2, y2, 24, '#8a5428'); line(ctx, x1, y1 - 7, x2, y2 - 7, 8, '#c08a4e');
  for (let i = 0; i < n; i += 2) line(ctx, x0 + i * stepW + 34, y0 - i * stepH - 192, x0 + i * stepW + 34, y0 - i * stepH - 16, 16, '#8a5428');
}
function drawBalloonText(ctx, x, y, s, str, t, o = {}) {
  const wob = 1 + Math.sin(t * 6) * .015 * (o.strain || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * wob, s / wob); ctx.rotate(o.rot || -.03);
  ellipse(ctx, 0, 0, 330, 215); fillStroke(ctx, o.col || '#e0392f', 9);
  ctx.save(); ellipse(ctx, 0, 0, 330, 215); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; ellipse(ctx, -130, -95, 150, 62, -.4); ctx.fill();
  ctx.fillStyle = 'rgba(80,0,20,.2)'; ctx.fillRect(170, -230, 180, 460);
  ctx.restore();
  path(ctx, [[-26, 208], [26, 208], [0, 262]]); fillStroke(ctx, o.col || '#e0392f', 7);
  const lines = str.split('\n');
  lines.forEach((ln, i) => text(ctx, ln, 0, (i - (lines.length - 1) / 2) * 104, 96, '#fff', INK, 13));
  ctx.restore();
}
function drawCalendar(ctx, x, y, s, day, flipK = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.04);
  rrect(ctx, -105, -125, 210, 250, 16); fillStroke(ctx, '#fffdf4', 8);
  rrect(ctx, -105, -125, 210, 62, 16); fillStroke(ctx, '#d8312b', 7);
  text(ctx, 'HARI', 0, -93, 40, '#fff', INK, 0);
  for (const dx of [-62, 62]) { circle(ctx, dx, -132, 15); fillStroke(ctx, '#8a8f98', 6); }
  ctx.save(); ctx.scale(1, 1 - flipK * .85);
  text(ctx, String(day), 0, 42, 128, INK, INK, 0);
  ctx.restore();
  ctx.restore();
}
function drawGorengan(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const blob = () => { ctx.beginPath(); ctx.moveTo(-70, 26); ctx.quadraticCurveTo(-86, -38, -30, -52); ctx.quadraticCurveTo(6, -84, 44, -50); ctx.quadraticCurveTo(88, -30, 72, 28); ctx.quadraticCurveTo(30, 58, -18, 50); ctx.quadraticCurveTo(-58, 56, -70, 26); ctx.closePath(); };
  blob(); fillStroke(ctx, '#e8a33a', 7);
  ctx.save(); blob(); ctx.clip();
  ctx.fillStyle = '#c97e22'; for (const [px, py, pr] of [[-34, -18, 20], [26, -30, 24], [8, 18, 26], [52, 6, 16]]) { circle(ctx, px, py, pr); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,240,190,.5)'; ellipse(ctx, -24, -40, 34, 14, -.4); ctx.fill();
  ctx.restore(); blob(); fillStroke(ctx, null, 7);
  ctx.restore();
}
function drawFlag(ctx, x, y, s, t) {
  line(ctx, x, y, x, y - 300 * s, 13 * s, '#8a5428');
  const w = Math.sin(t * 5.2) * 16 * s;
  path(ctx, [[x, y - 300 * s], [x + 190 * s, y - 262 * s + w], [x, y - 205 * s]]);
  fillStroke(ctx, '#d8312b', 6);
  star5(ctx, x + 62 * s, y - 255 * s + w * .4, 30 * s, t * .4, '#ffe14d');
}
function warungSide(ctx, t, cam) {
  kampungBG(ctx, t, cam, { groundY: 1300 });
  applyCam(ctx, cam, 1);
}
