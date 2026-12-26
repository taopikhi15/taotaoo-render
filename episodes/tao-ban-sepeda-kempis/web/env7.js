// ---------- episode ban sepeda kempis: pagi dingin, sepeda, pompa ----------
// Sepeda terkunci: rangka merah, ban hitam. flat 0=penuh 1=kempis gepeng.
function pagiBG(ctx, t, cam, o = {}) {
  const warm = o.warm || 0; // 0 pagi dingin kebiruan, 1 siang hangat
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1150);
  g.addColorStop(0, mix('#7fb6dd', '#4db2f0', warm));
  g.addColorStop(1, mix('#e8f2f2', '#fff3d6', warm));
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1600);
  applyCam(ctx, cam, .1);
  drawSun(ctx, lerp(180, 880, warm), lerp(560, 230, warm), lerp(58, 80, warm), t, lerp(.45, 1, warm));
  applyCam(ctx, cam, .15);
  drawCloud(ctx, 260 + Math.sin(t * .25) * 14, 300, 92, 1, .95);
  drawCloud(ctx, 760 + Math.sin(t * .2 + 2) * 14, 190, 74, 2, .95);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 800, 420, 970); ctx.quadraticCurveTo(820, 840, 1250, 970);
  ctx.quadraticCurveTo(1550, 880, 1800, 1020); ctx.lineTo(1800, 1250); ctx.lineTo(-700, 1250); ctx.closePath();
  ctx.fillStyle = mix('#8fbf8a', '#7cc47a', warm); ctx.fill();
  applyCam(ctx, cam, 1);
  // halaman tanah warung
  ctx.fillStyle = mix('#c4b49a', '#d9b878', warm); ctx.fillRect(-700, 1150, 2500, 1000);
  const R = rng(9);
  for (let i = 0; i < 40; i++) {
    ellipse(ctx, -400 + R() * 2000, 1220 + R() * 700, 20 + R() * 36, 8 + R() * 10);
    ctx.fillStyle = i % 2 ? 'rgba(160,120,60,.3)' : 'rgba(255,240,200,.3)'; ctx.fill();
  }
  if (o.house !== false) drawHouse(ctx, -130, 1520, .9, t);
  drawBanana(ctx, 1020, 1480, .92, t);
  // kabut tipis pagi dingin
  const fog = (1 - warm) * (o.fog != null ? o.fog : 1);
  if (fog > 0) {
    ctx.save();
    for (let i = 0; i < 5; i++) {
      const y = 980 + i * 130, x = 540 + Math.sin(t * .4 + i * 1.7) * 90;
      ctx.globalAlpha = fog * .34;
      ellipse(ctx, x, y, 620, 52); ctx.fillStyle = '#eef6f8'; ctx.fill();
    }
    ctx.restore();
  }
}
// roda: flat menggepengkan bagian bawah ban
function drawWheel(ctx, x, y, r, flat = 0, rot = 0) {
  ctx.save(); ctx.translate(x, y);
  const squash = 1 - flat * .34;
  ctx.scale(1 + flat * .1, squash);
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .17; ctx.strokeStyle = '#2b272c'; ctx.stroke();
  circle(ctx, 0, 0, r * .88); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke();
  circle(ctx, 0, 0, r * .8); ctx.lineWidth = 7; ctx.strokeStyle = '#c9ccd2'; ctx.stroke();
  ctx.save(); ctx.rotate(rot); ctx.lineWidth = 4.5; ctx.strokeStyle = 'rgba(120,125,135,.85)';
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU;
    line(ctx, 0, 0, Math.cos(a) * r * .8, Math.sin(a) * r * .8, 4.5, 'rgba(120,125,135,.85)');
  }
  ctx.restore();
  circle(ctx, 0, 0, r * .11); fillStroke(ctx, '#8d939e', 5);
  ctx.restore();
  if (flat > .35) { // lipatan ban gepeng di tanah
    ellipse(ctx, x, y + r * squash + 6, r * .62 * flat, 20 * flat);
    fillStroke(ctx, '#2b272c', 5);
  }
}
// sepeda samping: (x,y) titik tanah tengah; s skala (roda r=150*s)
function drawBicycle(ctx, x, y, s, o = {}) {
  const flat = o.flat || 0, flatF = o.flatF != null ? o.flatF : flat;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 8, 430, 30); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  const r = 150, rear = [-235, -r * (1 - flat * .34) - 4], front = [245, -r * (1 - flatF * .34) - 4];
  drawWheel(ctx, rear[0], rear[1], r, flat, o.rot || 0);
  drawWheel(ctx, front[0], front[1], r, flatF, o.rot || 0);
  const seat = [-95, -368], head = [178, -352], bb = [-18, -168];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const frame = (pts, w = 21, col = '#d83a2e') => {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.35)';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1] - 5);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1] - 5);
    ctx.stroke();
  };
  frame([rear, bb]); frame([rear, seat]); frame([seat, bb]);
  frame([seat, head]); frame([bb, head]); frame([head, front]);
  // rantai + gir + pedal
  line(ctx, rear[0], rear[1] - 16, bb[0], bb[1] - 30, 7, '#555b63');
  line(ctx, rear[0], rear[1] + 16, bb[0], bb[1] + 30, 7, '#555b63');
  circle(ctx, bb[0], bb[1], 36); fillStroke(ctx, '#c9ccd2', 6);
  const pa = o.pedal || .7;
  line(ctx, bb[0], bb[1], bb[0] + Math.cos(pa) * 72, bb[1] + Math.sin(pa) * 72, 11, '#3a3f46');
  line(ctx, bb[0], bb[1], bb[0] - Math.cos(pa) * 72, bb[1] - Math.sin(pa) * 72, 11, '#3a3f46');
  rrect(ctx, bb[0] + Math.cos(pa) * 72 - 34, bb[1] + Math.sin(pa) * 72 - 8, 68, 16, 7); fillStroke(ctx, '#2b272c', 4);
  // sadel + setang + bel
  ellipse(ctx, seat[0] - 6, seat[1] - 16, 62, 19, -.06); fillStroke(ctx, '#6b4226', 6);
  line(ctx, head[0], head[1], head[0] + 16, head[1] - 62, 15, '#8d939e');
  ctx.beginPath(); ctx.moveTo(head[0] - 34, head[1] - 84);
  ctx.quadraticCurveTo(head[0] + 22, head[1] - 104, head[0] + 62, head[1] - 66);
  ctx.lineWidth = 14; ctx.strokeStyle = '#3a3f46'; ctx.stroke();
  circle(ctx, head[0] + 8, head[1] - 88, 17); fillStroke(ctx, '#f2c230', 5);
  // keranjang depan
  const bk = () => { ctx.beginPath(); ctx.moveTo(196, -330); ctx.lineTo(312, -330); ctx.lineTo(292, -228); ctx.lineTo(216, -228); ctx.closePath(); };
  bk(); fillStroke(ctx, '#c9a86a', 6);
  ctx.save(); bk(); ctx.clip();
  for (let i = 0; i < 5; i++) line(ctx, 200 + i * 28, -335, 214 + i * 22, -222, 5, 'rgba(120,85,35,.6)');
  for (let i = 0; i < 3; i++) line(ctx, 192, -302 + i * 30, 316, -302 + i * 30, 5, 'rgba(120,85,35,.6)');
  ctx.restore();
  if (o.blanket) { // selimut kain menutupi roda belakang (punchline)
    const bl = () => { ctx.beginPath(); ctx.moveTo(rear[0] - 168, -30); ctx.quadraticCurveTo(rear[0] - 150, -300, rear[0] - 20, -332); ctx.quadraticCurveTo(rear[0] + 128, -316, rear[0] + 152, -60); ctx.quadraticCurveTo(rear[0] + 60, -16, rear[0] - 30, -34); ctx.quadraticCurveTo(rear[0] - 110, -52, rear[0] - 168, -30); ctx.closePath(); };
    bl(); fillStroke(ctx, '#3e9db8', 7);
    ctx.save(); bl(); ctx.clip();
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(20,80,110,.22)'; ctx.fillRect(rear[0] - 180, -340 + i * 56, 360, 26); }
    for (let i = 0; i < 7; i++) { circle(ctx, rear[0] - 120 + i * 42, -150 + (i % 2) * 70, 11); ctx.fillStyle = '#ffd23a'; ctx.fill(); }
    ctx.restore(); bl(); fillStroke(ctx, null, 7);
  }
  ctx.restore();
  return { rear: [x + rear[0] * s, y + rear[1] * s], front: [x + front[0] * s, y + front[1] * s], seat: [x + seat[0] * s, y + (seat[1] - 20) * s] };
}
function drawPump(ctx, x, y, s, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 6, 88, 16); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  rrect(ctx, -72, -26, 144, 26, 10); fillStroke(ctx, '#3a3f46', 6);
  rrect(ctx, -27, -300, 54, 278, 16); fillStroke(ctx, '#2f8fd0', 7);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-20, -292, 15, 262);
  const hy = -330 + press * 105;
  line(ctx, 0, -300, 0, hy + 16, 15, '#c9ccd2');
  rrect(ctx, -88, hy - 18, 176, 34, 15); fillStroke(ctx, '#6b4226', 6);
  // selang melengkung + jarum
  ctx.beginPath(); ctx.moveTo(24, -52); ctx.quadraticCurveTo(150, -30, 168, -128);
  ctx.lineWidth = 13; ctx.strokeStyle = '#2b272c'; ctx.lineCap = 'round'; ctx.stroke();
  circle(ctx, 168, -132, 13); fillStroke(ctx, '#f2c230', 5);
  ctx.restore();
}
// potongan ban transparan besar + titik udara; spread 0=merapat(dingin) 1=menyebar(hangat)
function drawTireCutaway(ctx, x, y, s, spread, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const flat = 1 - spread;
  ctx.scale(1 + flat * .06, 1 - flat * .2);
  circle(ctx, 0, 0, 300); ctx.lineWidth = 108; ctx.strokeStyle = 'rgba(43,39,44,.92)'; ctx.stroke();
  circle(ctx, 0, 0, 300); ctx.lineWidth = 108; ctx.strokeStyle = 'rgba(120,200,240,.20)'; ctx.stroke();
  circle(ctx, 0, 0, 352); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 0, 0, 248); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  circle(ctx, 0, 0, 205); ctx.lineWidth = 34; ctx.strokeStyle = '#c9ccd2'; ctx.stroke();
  const R = rng(71);
  for (let i = 0; i < 44; i++) {
    const a = R() * TAU, rr = 262 + R() * 76;
    const pull = lerp(.62, 1, spread); // dingin: titik merapat ke tengah cincin
    const px = Math.cos(a) * rr * pull + Math.sin(t * (1 + spread * 3) + i * 2.1) * (4 + spread * 15);
    const py = Math.sin(a) * rr * pull + Math.cos(t * (1.2 + spread * 3) + i * 1.7) * (4 + spread * 15);
    circle(ctx, px, py, lerp(11, 15, spread));
    fillStroke(ctx, mix('#5ab0e8', '#ffb03a', spread), 4);
  }
  circle(ctx, 0, 0, 42); fillStroke(ctx, '#8d939e', 6);
  ctx.restore();
}
function drawThermometer(ctx, x, y, s, level) { // level 0 dingin 1 hangat
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -30, -240, 60, 330, 30); fillStroke(ctx, 'rgba(255,255,255,.92)', 7);
  const h = lerp(70, 272, level);
  rrect(ctx, -15, 78 - h, 30, h + 30, 15); ctx.fillStyle = mix('#3e9be8', '#e8483a', level); ctx.fill();
  circle(ctx, 0, 108, 52); fillStroke(ctx, mix('#3e9be8', '#e8483a', level), 7);
  circle(ctx, -16, 92, 13); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fill();
  for (let i = 0; i < 5; i++) line(ctx, 34, -200 + i * 62, 62, -200 + i * 62, 7, INK);
  text(ctx, level < .4 ? 'DINGIN' : 'HANGAT', 0, -292, 46, level < .4 ? '#2f7fc9' : '#e8483a', INK, 8);
  ctx.restore();
}
function drawCalendar(ctx, x, y, s, day) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -105, -130, 210, 260, 16); fillStroke(ctx, '#fffaf0', 7);
  rrect(ctx, -105, -130, 210, 62, 16); fillStroke(ctx, '#e0392f', 6);
  text(ctx, 'HARI', 0, -96, 40, '#fff', null, 0);
  text(ctx, String(day), 0, 42, 128, '#33302e', null, 0);
  for (const dx of [-62, 62]) { circle(ctx, dx, -138, 15); fillStroke(ctx, '#c9ccd2', 5); }
  ctx.restore();
}
