// ---------- episode Burung Tepat Waktu: burung kecil, jam weker raksasa, warung ----------
// Burung sama antarshot: badan bulat biru tosca, perut krem, jambul 2 helai, paruh oren.
// Tao buzzcut+lekbong+celana pendek hitam; Pak Darman kumis+singlet+sarung kotak.
function drawBird(ctx, x, y, s, o = {}) {
  const t = o.t || 0, flip = o.flip || 1, flap = o.flap || 0; // flap 0=diam 1=kepak cepat
  const tilt = o.tilt || 0, sad = o.sad || 0, proud = o.proud || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(flip * s, s); ctx.rotate(tilt);
  if (o.shadow !== false) { ellipse(ctx, 0, 6, 62, 13); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); }
  // ekor
  ctx.save(); ctx.translate(-52, -52); ctx.rotate(-.5 + Math.sin(t * 3) * .08);
  path(ctx, [[0, 0], [-72, -26], [-80, 6], [-70, 34], [0, 22]]); fillStroke(ctx, '#1f7a8c', 6); ctx.restore();
  // kaki
  if (!o.fly) for (const dx of [-20, 22]) {
    line(ctx, dx, -16, dx, 0, 7, '#e8703a');
    line(ctx, dx, 0, dx + 16, 2, 6, '#e8703a'); line(ctx, dx, 0, dx - 12, 2, 6, '#e8703a');
  }
  // badan bulat
  ellipse(ctx, 0, -62, 64, 58); fillStroke(ctx, '#2ea8b8', 7);
  ellipse(ctx, 16, -44, 38, 36); ctx.fillStyle = '#fdf3d8'; ctx.fill();
  ctx.save(); ellipse(ctx, 0, -62, 64, 58); ctx.clip();
  ctx.fillStyle = 'rgba(0,0,0,.13)'; ctx.fillRect(-70, -30, 140, 40);
  ctx.restore();
  // sayap (kepak / menunjuk / melambai)
  const wa = o.wing != null ? o.wing : (flap ? Math.sin(t * 26) * .9 - .4 : .35 + sad * .3);
  ctx.save(); ctx.translate(-8, -84); ctx.rotate(wa);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-58, 6, -66, 52); ctx.quadraticCurveTo(-30, 58, 6, 34); ctx.closePath();
  fillStroke(ctx, '#1f8a9c', 6);
  line(ctx, -8, 12, -52, 44, 4, 'rgba(0,0,0,.25)'); line(ctx, 0, 22, -36, 52, 4, 'rgba(0,0,0,.25)');
  ctx.restore();
  if (o.wing2 != null) {
    ctx.save(); ctx.translate(30, -80); ctx.rotate(o.wing2);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(52, -6, 62, 34); ctx.quadraticCurveTo(28, 46, -2, 28); ctx.closePath();
    fillStroke(ctx, '#35b8c8', 6); ctx.restore();
  }
  // jambul
  for (const a of [-.5, -.15]) {
    ctx.save(); ctx.translate(18, -128); ctx.rotate(a + Math.sin(t * 4) * .06);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4, -34, 20, -44); ctx.quadraticCurveTo(10, -18, 12, 0); ctx.closePath();
    fillStroke(ctx, '#1f7a8c', 5); ctx.restore();
  }
  // mata + paruh
  const look = o.look || [0, 0];
  const ey = -96 + sad * 6;
  if (o.eyes === 'closed' || sad > .7) {
    ctx.beginPath(); ctx.arc(34, ey, 11, .15 * Math.PI, .85 * Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  } else {
    circle(ctx, 34, ey, 13); fillStroke(ctx, '#fff', 4);
    circle(ctx, 34 + look[0] * 5, ey + look[1] * 5, 6.5); ctx.fillStyle = INK; ctx.fill();
    circle(ctx, 36 + look[0] * 5, ey - 3 + look[1] * 5, 2.4); ctx.fillStyle = '#fff'; ctx.fill();
  }
  if (sad > .3) line(ctx, 18, ey - 22, 46, ey - 14, 6, INK);
  if (proud) line(ctx, 20, ey - 24, 48, ey - 28, 6, INK);
  ellipse(ctx, 8, -74, 13, 8); ctx.fillStyle = 'rgba(240,120,120,.5)'; ctx.fill();
  const open = o.beakOpen || 0;
  path(ctx, [[52, -92], [88, -84 + open * 4], [52, -74]]); fillStroke(ctx, '#f28c28', 5);
  if (open > .3) { path(ctx, [[52, -74], [82, -66 + open * 10], [50, -62]]); fillStroke(ctx, '#d96f14', 5); }
  ctx.restore();
}
function drawAlarmClock(ctx, x, y, r, t, o = {}) {
  const ring = o.ring || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ring ? Math.sin(t * 40) * .05 * ring : (o.tilt || 0));
  ellipse(ctx, 0, r * 1.02, r * .8, r * .14); ctx.fillStyle = 'rgba(40,20,30,.25)'; ctx.fill();
  // kaki + bel atas
  for (const sd of [-1, 1]) {
    line(ctx, sd * r * .55, r * .8, sd * r * .78, r * 1.08, r * .11, '#7a7f8a');
    ctx.save(); ctx.translate(sd * r * .62, -r * .82); ctx.rotate(sd * .6);
    ctx.beginPath(); ctx.arc(0, 0, r * .34, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#f2b52a', 6); ctx.restore();
    line(ctx, sd * r * .3, -r * .78, sd * r * .55, -r * .95, r * .07, '#7a7f8a');
  }
  circle(ctx, 0, -r * 1.12, r * .13); fillStroke(ctx, '#c0392b', 5);
  if (ring) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.arc(sd * r * .62, -r * .82, r * (.45 + i * .2 + (t * 2 % .2)), sd > 0 ? -1.2 : Math.PI - .6, sd > 0 ? .4 : Math.PI + 1.0);
    ctx.lineWidth = 6; ctx.strokeStyle = `rgba(224,57,47,${.8 - i * .25})`; ctx.stroke();
  }
  circle(ctx, 0, 0, r); fillStroke(ctx, '#e0392f', 9);
  circle(ctx, 0, 0, r * .86); fillStroke(ctx, '#fffaf0', 5);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU, big = i % 3 === 0;
    line(ctx, Math.sin(a) * r * .7, -Math.cos(a) * r * .7, Math.sin(a) * r * (big ? .8 : .77), -Math.cos(a) * r * (big ? .8 : .77), big ? 8 : 4, INK);
  }
  const hh = o.hour != null ? o.hour : 6, mm = o.min != null ? o.min : 0;
  const ha = (hh % 12 + mm / 60) / 12 * TAU, ma = mm / 60 * TAU;
  line(ctx, 0, 0, Math.sin(ha) * r * .45, -Math.cos(ha) * r * .45, r * .09, INK);
  line(ctx, 0, 0, Math.sin(ma) * r * .68, -Math.cos(ma) * r * .68, r * .06, '#c0392b');
  circle(ctx, 0, 0, r * .08); fillStroke(ctx, '#f2b52a', 4);
  ctx.restore();
}
function drawTree(ctx, x, base, s, t) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-16, -300, -6, -520); ctx.lineTo(30, -520);
  ctx.quadraticCurveTo(26, -280, 42, 0); ctx.closePath(); fillStroke(ctx, '#7a4a26', 7);
  // ranting favorit mendatar ke kanan
  ctx.beginPath(); ctx.moveTo(0, -470); ctx.quadraticCurveTo(220, -520, 430, -500); ctx.lineTo(436, -462);
  ctx.quadraticCurveTo(220, -468, 6, -420); ctx.closePath(); fillStroke(ctx, '#8a5a2e', 6);
  ctx.beginPath(); ctx.moveTo(-4, -400); ctx.quadraticCurveTo(-180, -440, -300, -410); ctx.lineTo(-296, -376);
  ctx.quadraticCurveTo(-160, -392, 0, -360); ctx.closePath(); fillStroke(ctx, '#8a5a2e', 6);
  const sway = Math.sin(t * 1.2) * 8;
  for (const [cx, cy, r, col] of [[-160, -620, 170, '#3f9a44'], [90, -700, 200, '#4da34a'], [300, -610, 150, '#3f9a44'], [0, -560, 160, '#63bb52'], [190, -540, 120, '#55b04e']]) {
    circle(ctx, cx + sway, cy, r); fillStroke(ctx, col, 7);
  }
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  circle(ctx, 20 + sway, -740, 90); ctx.fill(); circle(ctx, -200 + sway, -660, 60); ctx.fill();
  ctx.restore();
}
function drawWorm(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath();
  for (let i = 0; i <= 20; i++) {
    const px = -70 + i * 7, py = Math.sin(i * .55 + t * 6) * 16 - Math.sin(i / 20 * Math.PI) * 22;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.lineWidth = 30; ctx.strokeStyle = '#e88aa0'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.lineWidth = 30; ctx.strokeStyle = 'rgba(160,60,90,.35)';
  ctx.setLineDash([4, 16]); ctx.stroke(); ctx.setLineDash([]);
  circle(ctx, 78, -18 + Math.sin(11 + t * 6) * 8, 17); fillStroke(ctx, '#f2a0b5', 4);
  circle(ctx, 84, -24 + Math.sin(11 + t * 6) * 8, 4); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(84, -12 + Math.sin(11 + t * 6) * 8, 6, .2, 2.4); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
function drawRooster(ctx, x, y, s, t, crow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-crow * .12);
  ellipse(ctx, 0, 4, 58, 11); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  for (const dx of [-14, 18]) { line(ctx, dx, -34, dx, 0, 7, '#e8a13a'); line(ctx, dx, 0, dx + 16, 2, 6, '#e8a13a'); }
  // ekor melengkung
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(-44, -84);
    ctx.quadraticCurveTo(-120 - i * 16, -150 - i * 22, -96 - i * 20, -66 - i * 8);
    ctx.quadraticCurveTo(-70, -96, -40, -66); ctx.closePath();
    fillStroke(ctx, ['#1f7a8c', '#2a9d5c', '#f2b52a'][i], 5);
  }
  ellipse(ctx, 0, -72, 62, 50); fillStroke(ctx, '#f6f1e8', 7);
  ctx.save(); ctx.translate(-6, -80); ctx.rotate(.4);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-52, 10, -56, 48); ctx.quadraticCurveTo(-22, 52, 8, 28); ctx.closePath();
  fillStroke(ctx, '#e8dcc0', 5); ctx.restore();
  circle(ctx, 52, -126, 30); fillStroke(ctx, '#f6f1e8', 6);
  for (let i = 0; i < 3; i++) { circle(ctx, 38 + i * 16, -156 - (i === 1 ? 8 : 0), 13); fillStroke(ctx, '#e0392f', 4); }
  ellipse(ctx, 62, -100, 10, 16); fillStroke(ctx, '#e0392f', 4);
  circle(ctx, 58, -130, 5.5); ctx.fillStyle = INK; ctx.fill();
  path(ctx, [[78, -128], [112, -118 - crow * 6], [78, -110]]); fillStroke(ctx, '#f28c28', 4);
  if (crow > .3) { path(ctx, [[78, -110], [106, -100 + crow * 10], [76, -96]]); fillStroke(ctx, '#d96f14', 4); }
  ctx.restore();
}
function dawnBG(ctx, t, cam, k) { // k 0=fajar gelap 1=pagi cerah
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1250);
  g.addColorStop(0, mix('#2a3a6e', '#45a8ec', k));
  g.addColorStop(.6, mix('#c65f7e', '#a8dcf2', k));
  g.addColorStop(1, mix('#ffc46b', '#e3f6df', k));
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1800);
  const sunY = lerp(980, 300, easeOut(k));
  drawSun(ctx, 800, sunY, 86, t, .4 + .6 * k);
  drawCloud(ctx, 220 + t * 4, 300, 95, 1, .9); drawCloud(ctx, 640 + t * 3, 180, 72, 2, .9);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1150);
  ctx.quadraticCurveTo(-100, 860, 420, 1030); ctx.quadraticCurveTo(820, 900, 1250, 1020);
  ctx.quadraticCurveTo(1550, 930, 1800, 1090); ctx.lineTo(1800, 1300); ctx.lineTo(-700, 1300); ctx.closePath();
  ctx.fillStyle = mix('#2c5a44', '#7cc47a', k); ctx.fill();
  applyCam(ctx, cam, 1);
  const gy = 1240;
  const fg = ctx.createLinearGradient(0, gy, 0, 2400);
  fg.addColorStop(0, mix('#3f7d4a', '#69b854', k)); fg.addColorStop(1, mix('#2a5a34', '#3f7d36', k));
  ctx.fillStyle = fg; ctx.fillRect(-900, gy, 2900, 1500);
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 640, 210, 0, 0, TAU); ctx.fillStyle = mix('#9a7a52', '#c9a068', k); ctx.fill();
  drawHouse(ctx, -60, gy + 40, 1.05, t);
  drawBambooFence(ctx, 760, gy + 30, 820, 250);
  drawBanana(ctx, 1010, gy + 60, 1.15, t);
}
function drawWarungDay(ctx, x, base, s, t, openK) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  rrect(ctx, -310, -440, 620, 440, 10); fillStroke(ctx, '#b97e46', 7);
  ctx.save(); rrect(ctx, -310, -440, 620, 440, 10); ctx.clip();
  for (let yy = -390; yy < 0; yy += 54) line(ctx, -310, yy, 310, yy, 4, 'rgba(90,50,20,.45)');
  ctx.restore();
  const roof = () => { ctx.beginPath(); ctx.moveTo(-370, -430); ctx.lineTo(-300, -555); ctx.lineTo(330, -555); ctx.lineTo(400, -430); ctx.closePath(); };
  roof(); fillStroke(ctx, '#c44a30', 7);
  ctx.save(); roof(); ctx.clip();
  for (let i = -6; i < 8; i++) line(ctx, i * 58, -560, i * 58 + 34, -425, 5, 'rgba(90,25,15,.4)');
  ctx.restore();
  rrect(ctx, -200, -652, 400, 86, 16); fillStroke(ctx, '#f2b52a', 7);
  text(ctx, 'WARUNG DARMAN', 0, -607, 38, '#5a2c10', INK, 0);
  // etalase kaca + toples
  rrect(ctx, -280, -370, 330, 200, 10); fillStroke(ctx, '#cfe8f2', 6);
  for (let i = 0; i < 3; i++) {
    const jx = -215 + i * 112;
    rrect(ctx, jx - 40, -308, 80, 118, 12); fillStroke(ctx, 'rgba(255,255,255,.55)', 4);
    circle(ctx, jx - 14, -222, 19); fillStroke(ctx, '#f2b52a', 3);
    circle(ctx, jx + 16, -212, 19); fillStroke(ctx, '#e8703a', 3);
    rrect(ctx, jx - 44, -330, 88, 24, 8); fillStroke(ctx, '#c0392b', 4);
  }
  // pintu geser: openK 0 tertutup rapat, 1 terbuka
  rrect(ctx, 80, -380, 200, 380, 8); fillStroke(ctx, '#4a2c14', 6);
  const pw = 200 * (1 - openK * .88);
  rrect(ctx, 80, -380, pw, 380, 8); fillStroke(ctx, '#7c4a24', 6);
  if (pw > 60) { rrect(ctx, 98, -350, pw - 36, 130, 6); fillStroke(ctx, '#8f5a2e', 4); circle(ctx, 62 + pw, -190, 10); fillStroke(ctx, '#e8c04a', 4); }
  if (openK < .5) {
    rrect(ctx, 108, -300, 144, 74, 10); fillStroke(ctx, '#fff', 5);
    text(ctx, 'TUTUP', 180, -262, 42, '#c0392b', INK, 0);
  }
  rrect(ctx, -330, -172, 660, 54, 10); fillStroke(ctx, '#7c4a24', 6);
  ctx.restore();
}
