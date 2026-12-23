// ---------- episode sepeda tua: sepeda Pak Darman, motor mogok, pasar ----------
// Desain sepeda TERKUNCI di semua shot: rangka biru tua pudar cat mengelupas,
// spakbor perak berkarat oranye tipis, sadel coklat, keranjang anyaman coklat
// di depan, bel emas di stang, lampu depan bulat kuning = wajah (satu mata
// besar + mulut di bawahnya), ban hitam garis putih pudar.
// (x,y) = tengah sepeda di tanah; s = skala (1 => lebar ~720px, roda r=150).
// o: {wheelRot, crankRot, mood 'proud'|'sad'|'brave'|'happy'|'wow', look [x,y],
//     blink, wobble (goyang derit px), shine 0..1 (baru dirawat), armWave 0..1,
//     flip, alpha, basketCat:bool (Miko duduk di keranjang, digambar di sini)}
const SEPEDA = { frame: '#2a5d8a', frameD: '#1e4466', fender: '#b9c2c9', rust: '#c96a2e',
  saddle: '#7a4a26', basket: '#c9a068', basketD: '#a8823f', lamp: '#ffe9a8', bell: '#e8c04a' };
function drawWheel(ctx, x, y, r, rot, o = {}) {
  ctx.save(); ctx.translate(x, y);
  circle(ctx, 0, 0, r); ctx.lineWidth = r * .11; ctx.strokeStyle = '#2b2b30'; ctx.stroke();
  circle(ctx, 0, 0, r * .93); ctx.lineWidth = r * .035; ctx.strokeStyle = 'rgba(240,240,230,.75)'; ctx.stroke();
  circle(ctx, 0, 0, r * .86); ctx.lineWidth = r * .045; ctx.strokeStyle = SEPEDA.fender; ctx.stroke();
  ctx.save(); ctx.rotate(rot);
  ctx.lineWidth = Math.max(3, r * .028); ctx.strokeStyle = 'rgba(90,100,110,.85)'; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const a = i / 10 * TAU;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * .84, Math.sin(a) * r * .84); ctx.stroke();
  }
  // tanda cat merah kecil di ban biar putaran terbaca
  circle(ctx, r * .9, 0, r * .07); ctx.fillStyle = '#e0392f'; ctx.fill();
  ctx.restore();
  circle(ctx, 0, 0, r * .11); fillStroke(ctx, '#78828e', Math.max(3, r * .03));
  ctx.restore();
}
function drawSepeda(ctx, x, y, s, o = {}) {
  const mood = o.mood || 'happy', look = o.look || [0, 0];
  const wob = (o.wobble || 0) * Math.sin((o.t || 0) * 9);
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip || 1) * s, s);
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  if (o.shadow !== false) { ellipse(ctx, 0, 8, 370, 34); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); }
  ctx.translate(0, wob * .4); ctx.rotate(wob * .0016);
  const R = 150, rear = [-215, -R], front = [215, -R];
  const seat = [-128, -368], head = [158, -352], bb = [-12, -172];
  const frameCol = o.shine ? '#2f7fc4' : SEPEDA.frame;
  // lengan kecil dari rangka (di belakang rangka)
  const aw = o.armWave || 0;
  if (aw > 0 || o.armOut) {
    const hx = 40 + aw * 90, hy = -300 - aw * 130 + Math.sin((o.t || 0) * 7) * aw * 18;
    ctx.beginPath(); ctx.moveTo(-30, -270); ctx.quadraticCurveTo(20, -300, hx, hy);
    ctx.lineWidth = 17; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    circle(ctx, hx, hy, 19); ctx.fillStyle = INK; ctx.fill();
  }
  drawWheel(ctx, rear[0], rear[1], R, o.wheelRot || 0);
  drawWheel(ctx, front[0], front[1], R, o.wheelRot || 0);
  // spakbor + karat tipis
  for (const [wx, wy] of [rear, front]) {
    ctx.beginPath(); ctx.arc(wx, wy, R + 17, Math.PI * 1.08, Math.PI * 1.92);
    ctx.lineWidth = 17; ctx.strokeStyle = SEPEDA.fender; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); ctx.arc(wx, wy, R + 17, Math.PI * 1.32, Math.PI * 1.55);
    ctx.lineWidth = 17; ctx.strokeStyle = o.shine ? 'rgba(201,106,46,.25)' : 'rgba(201,106,46,.8)'; ctx.stroke();
    ctx.beginPath(); ctx.arc(wx, wy, R + 26, Math.PI * 1.08, Math.PI * 1.92);
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  }
  // rangka (garis tebal biru pudar + outline tipis)
  const tube = (a, b, wdt = 21) => {
    line(ctx, a[0], a[1], b[0], b[1], wdt + 9, INK);
    line(ctx, a[0], a[1], b[0], b[1], wdt, frameCol);
    line(ctx, a[0], a[1] - wdt * .22, b[0], b[1] - wdt * .22, wdt * .3, 'rgba(255,255,255,.35)');
  };
  tube(rear, seat, 15); tube(rear, bb, 15);            // seatstay + chainstay
  tube(bb, seat, 20); tube(seat, head, 22);           // seat tube + top tube
  tube(head, bb, 22);                                  // down tube
  tube(head, front, 17);                               // fork
  // cat mengelupas (bintik perak/karat di rangka, hilang saat shine)
  if (!o.shine) {
    const chips = [[-60, -355], [40, -360], [95, -300], [30, -240], [-80, -280], [120, -352]];
    for (const [cx, cy] of chips) { ellipse(ctx, cx, cy, 11, 6, .4); ctx.fillStyle = SEPEDA.rust; ctx.fill(); }
  } else {
    for (let i = 0; i < 4; i++) sparkle(ctx, -120 + i * 95, -400 + Math.sin((o.t || 0) * 3 + i * 2) * 16, 20, .5 + .5 * Math.sin((o.t || 0) * 4 + i));
  }
  // rantai + gir + pedal berputar
  line(ctx, rear[0], rear[1] - 26, bb[0], bb[1] - 42, 8, '#4a4a52');
  line(ctx, rear[0], rear[1] + 26, bb[0], bb[1] + 42, 8, '#4a4a52');
  circle(ctx, bb[0], bb[1], 46); ctx.lineWidth = 11; ctx.strokeStyle = '#78828e'; ctx.stroke();
  circle(ctx, bb[0], bb[1], 46); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  const cr = o.crankRot || 0;
  for (const sd of [0, Math.PI]) {
    const px = bb[0] + Math.cos(cr + sd) * 74, py = bb[1] + Math.sin(cr + sd) * 74;
    line(ctx, bb[0], bb[1], px, py, 13, '#5d6672');
    rrect(ctx, px - 30, py - 9, 60, 18, 7); fillStroke(ctx, '#3a3a42', 4);
  }
  circle(ctx, bb[0], bb[1], 15); fillStroke(ctx, '#78828e', 4);
  // tiang sadel + sadel coklat
  line(ctx, seat[0], seat[1], seat[0] - 8, seat[1] - 34, 15, '#78828e');
  ctx.beginPath();
  ctx.moveTo(seat[0] - 78, seat[1] - 40);
  ctx.quadraticCurveTo(seat[0] - 30, seat[1] - 74, seat[0] + 34, seat[1] - 58);
  ctx.quadraticCurveTo(seat[0] + 82, seat[1] - 50, seat[0] + 74, seat[1] - 34);
  ctx.quadraticCurveTo(seat[0], seat[1] - 20, seat[0] - 62, seat[1] - 26);
  ctx.closePath(); fillStroke(ctx, SEPEDA.saddle, 6);
  ctx.beginPath(); ctx.moveTo(seat[0] - 52, seat[1] - 52); ctx.quadraticCurveTo(seat[0], seat[1] - 40, seat[0] + 48, seat[1] - 44);
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(60,32,10,.6)'; ctx.stroke();
  // stang melengkung + grip + bel emas
  line(ctx, head[0], head[1], head[0] + 6, head[1] - 52, 17, '#78828e');
  ctx.beginPath();
  ctx.moveTo(head[0] - 62, head[1] - 96);
  ctx.quadraticCurveTo(head[0] + 8, head[1] - 122, head[0] + 66, head[1] - 92);
  ctx.lineWidth = 16; ctx.strokeStyle = '#9aa3ae'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(head[0] - 62, head[1] - 96); ctx.quadraticCurveTo(head[0] + 8, head[1] - 122, head[0] + 66, head[1] - 92);
  ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke();
  for (const gx of [head[0] - 66, head[0] + 70]) { circle(ctx, gx, head[1] - 94, 17); fillStroke(ctx, '#5a3a22', 4); }
  const bellRing = o.bellRing ? Math.sin((o.t || 0) * 26) * .16 : 0;
  ctx.save(); ctx.translate(head[0] + 34, head[1] - 116); ctx.rotate(bellRing);
  ctx.beginPath(); ctx.arc(0, 0, 24, Math.PI, 0); ctx.closePath(); fillStroke(ctx, SEPEDA.bell, 5);
  circle(ctx, 0, -26, 7); fillStroke(ctx, '#b8860b', 3);
  ctx.restore();
  if (o.bellRing) for (let i = 0; i < 3; i++) {
    const k = ((o.t || 0) * 2.2 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = (1 - k) * .9;
    ctx.beginPath(); ctx.arc(head[0] + 34, head[1] - 116, 34 + k * 52, -.9, .5);
    ctx.lineWidth = 5; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); ctx.restore();
  }
  // keranjang anyaman depan (+ Miko di dalamnya bila basketCat)
  const bk = { x: 268, y: -392, w: 168, h: 128 };
  if (o.basketCat) {
    // Miko duduk: kepala + badan atas nongol dari keranjang (desain baku env4)
    drawCat(ctx, bk.x + 6, bk.y + 34, 92, { pose: 'sit', t: o.t || 0, eyes: o.catEyes || 'open', mouth: 'smile', look: [.5, -.2], shadow: false });
  }
  const basketShape = () => path(ctx, [[bk.x - bk.w / 2, bk.y], [bk.x + bk.w / 2, bk.y], [bk.x + bk.w / 2 - 24, bk.y + bk.h], [bk.x - bk.w / 2 + 24, bk.y + bk.h]]);
  basketShape(); fillStroke(ctx, SEPEDA.basket, 6);
  ctx.save(); basketShape(); ctx.clip();
  ctx.strokeStyle = 'rgba(120,85,35,.65)'; ctx.lineWidth = 6;
  for (let i = 0; i < 5; i++) line(ctx, bk.x - bk.w / 2, bk.y + 18 + i * 27, bk.x + bk.w / 2, bk.y + 18 + i * 27, 6, 'rgba(120,85,35,.65)');
  for (let i = -3; i <= 3; i++) line(ctx, bk.x + i * 26, bk.y, bk.x + i * 21, bk.y + bk.h, 6, 'rgba(150,105,45,.6)');
  ctx.fillStyle = 'rgba(60,35,5,.2)'; ctx.fillRect(bk.x + bk.w * .18, bk.y, bk.w, bk.h);
  ctx.restore(); basketShape(); fillStroke(ctx, null, 6);
  rrect(ctx, bk.x - bk.w / 2 - 7, bk.y - 15, bk.w + 14, 26, 9); fillStroke(ctx, SEPEDA.basketD, 5);
  line(ctx, head[0] + 10, head[1] - 30, bk.x - 40, bk.y + 60, 11, '#78828e');
  // lampu depan = wajah sepeda (mata besar + mulut)
  const lx = 196, ly = -318, lr = 47;
  line(ctx, head[0] + 4, head[1] + 6, lx - 18, ly + 8, 13, '#78828e');
  circle(ctx, lx, ly, lr); fillStroke(ctx, SEPEDA.lamp, 7);
  ctx.save(); circle(ctx, lx, ly, lr); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.65)'; ellipse(ctx, lx - 16, ly - 20, 17, 10, -.5); ctx.fill();
  ctx.fillStyle = 'rgba(190,130,30,.3)'; ctx.fillRect(lx + 14, ly - lr, lr, lr * 2);
  ctx.restore(); circle(ctx, lx, ly, lr); fillStroke(ctx, null, 7);
  const blink = o.blink || 0, er = 17;
  if (mood === 'happyClosed') {
    ctx.beginPath(); ctx.arc(lx + 4, ly - 2, 15, Math.PI * 1.1, Math.PI * 1.9);
    ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  } else {
    ctx.save();
    ellipse(ctx, lx + 4, ly - 6, er, er * (1 - blink * .92)); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    ellipse(ctx, lx + 4, ly - 6, er, er * (1 - blink * .92)); ctx.clip();
    circle(ctx, lx + 4 + look[0] * 8, ly - 6 + look[1] * 8, mood === 'wow' ? 5.5 : 7.5);
    ctx.fillStyle = INK; ctx.fill();
    circle(ctx, lx + 1 + look[0] * 8, ly - 9 + look[1] * 8, 2.6); ctx.fillStyle = '#fff'; ctx.fill();
    ctx.restore();
  }
  // alis + pipi + mulut
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  ctx.beginPath();
  if (mood === 'sad') { ctx.moveTo(lx - 16, ly - 34); ctx.quadraticCurveTo(lx + 4, ly - 44, lx + 24, ly - 30); }
  else if (mood === 'brave') { ctx.moveTo(lx - 16, ly - 30); ctx.quadraticCurveTo(lx + 4, ly - 40, lx + 24, ly - 38); }
  else { ctx.moveTo(lx - 16, ly - 38); ctx.quadraticCurveTo(lx + 4, ly - 48, lx + 24, ly - 38); }
  ctx.stroke();
  ellipse(ctx, lx - 26, ly + 16, 11, 7); ctx.fillStyle = 'rgba(240,120,120,.45)'; ctx.fill();
  ctx.lineWidth = 7;
  if (mood === 'sad') { ctx.beginPath(); ctx.arc(lx + 4, ly + 34, 13, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke(); }
  else if (mood === 'wow') { ellipse(ctx, lx + 4, ly + 24, 9, 12); fillStroke(ctx, '#5a1e24', 4); }
  else if (mood === 'grin') {
    ctx.beginPath(); ctx.moveTo(lx - 14, ly + 16); ctx.quadraticCurveTo(lx + 4, ly + 24, lx + 22, ly + 16);
    ctx.quadraticCurveTo(lx + 16, ly + 38, lx + 4, ly + 37); ctx.quadraticCurveTo(lx - 8, ly + 38, lx - 14, ly + 16);
    ctx.closePath(); fillStroke(ctx, '#7a2630', 4);
  } else { ctx.beginPath(); ctx.arc(lx + 4, ly + 12, 14, Math.PI * .15, Math.PI * .85); ctx.stroke(); }
  // garis derit "kriet" visual saat wobble
  if ((o.wobble || 0) > 2) {
    ctx.save(); ctx.globalAlpha = .75; ctx.strokeStyle = '#ffd23a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (const [sx, sy, a] of [[-215, -330, -.7], [215, -345, -.3], [-12, -255, -.5]]) {
      const off = Math.sin((o.t || 0) * 12 + sx) * 7;
      ctx.beginPath(); ctx.moveTo(sx - 26, sy + off); ctx.lineTo(sx - 4, sy - 16 + off); ctx.lineTo(sx + 16, sy + 2 + off); ctx.stroke();
    }
    ctx.restore();
  }
  ctx.restore();
}
// sepeda baru impian (siluet mengkilap di gelembung pikiran Tao)
function drawSepedaBaru(ctx, x, y, s, t) {
  ctx.save();
  ellipse(ctx, x, y - 190 * s, 330 * s, 250 * s); fillStroke(ctx, 'rgba(255,255,255,.92)', 6, 'rgba(90,140,190,.8)');
  for (const [bx, by, br] of [[-210, 30, 34], [-268, 92, 23], [-312, 140, 15]]) {
    circle(ctx, x + bx * s, y + by * s, br * s); fillStroke(ctx, 'rgba(255,255,255,.92)', 5, 'rgba(90,140,190,.8)');
  }
  drawSepeda(ctx, x, y, s * .78, { t, mood: 'grin', shine: 1, look: [.6, -.2], shadow: false });
  for (let i = 0; i < 5; i++) sparkle(ctx, x - 240 * s + i * 120 * s, y - 430 * s + Math.sin(t * 3.4 + i * 1.8) * 22, 24, .8);
  ctx.restore();
}
// motor bebek merah Pak Darman (mogok: asap + miring); (x,y) tengah di tanah
function drawMotor(ctx, x, y, s, o = {}) {
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale((o.flip || 1) * s, s); ctx.rotate(o.lean || 0);
  ellipse(ctx, 0, 8, 330, 30); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill();
  if (o.smoke) for (let i = 0; i < 5; i++) {
    const k = (t * .55 + i / 5) % 1;
    puff(ctx, -268 - k * 90, -128 - k * 190, 34 + k * 58, t + i, 'rgba(120,125,135,.9)', 7 + i, (1 - k) * .8);
  }
  drawWheel(ctx, -205, -118, 118, 0); drawWheel(ctx, 215, -118, 118, 0);
  // bodi
  ctx.beginPath();
  ctx.moveTo(-252, -190); ctx.quadraticCurveTo(-268, -300, -150, -318);
  ctx.quadraticCurveTo(-40, -332, 60, -300); ctx.quadraticCurveTo(150, -272, 196, -330);
  ctx.quadraticCurveTo(238, -338, 242, -282); ctx.quadraticCurveTo(240, -200, 168, -168);
  ctx.lineTo(-60, -150); ctx.quadraticCurveTo(-210, -148, -252, -190); ctx.closePath();
  fillStroke(ctx, '#c23b2e', 7);
  ctx.save(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.28)'; path(ctx, [[-240, -320], [-90, -332], [-150, -160], [-250, -170]]); ctx.fill();
  ctx.fillStyle = 'rgba(60,5,5,.28)'; ctx.fillRect(90, -340, 170, 210);
  ctx.restore();
  // perisai kaki depan + panel samping (biar terbaca motor bebek)
  ctx.beginPath();
  ctx.moveTo(118, -292); ctx.quadraticCurveTo(196, -300, 210, -226);
  ctx.quadraticCurveTo(214, -168, 150, -156); ctx.lineTo(92, -162);
  ctx.quadraticCurveTo(84, -240, 118, -292); ctx.closePath();
  fillStroke(ctx, '#d84a3a', 6);
  ellipse(ctx, -96, -238, 96, 44, -.08); fillStroke(ctx, '#a82e22', 5);
  ellipse(ctx, -96, -246, 62, 26, -.08); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fill();
  // jok + dek kaki + knalpot
  ctx.beginPath(); ctx.moveTo(-238, -322); ctx.quadraticCurveTo(-90, -356, 44, -330);
  ctx.quadraticCurveTo(58, -306, 20, -298); ctx.quadraticCurveTo(-110, -318, -224, -300);
  ctx.closePath(); fillStroke(ctx, '#2b2b30', 6);
  rrect(ctx, -30, -196, 190, 34, 12); fillStroke(ctx, '#3a3a42', 5);
  ctx.save(); ctx.translate(-196, -128); ctx.rotate(.1);
  rrect(ctx, -128, -21, 168, 42, 19); fillStroke(ctx, '#9aa3ae', 5);
  ellipse(ctx, -128, 0, 13, 19); fillStroke(ctx, '#2b2b30', 4);
  ctx.restore();
  // stang + spion + lampu
  line(ctx, 206, -318, 232, -408, 17, '#5d6672');
  ctx.beginPath(); ctx.moveTo(176, -428); ctx.quadraticCurveTo(234, -448, 282, -420);
  ctx.lineWidth = 16; ctx.strokeStyle = '#2b2b30'; ctx.lineCap = 'round'; ctx.stroke();
  line(ctx, 214, -432, 178, -508, 9, '#5d6672');
  ellipse(ctx, 168, -522, 34, 24, -.4); fillStroke(ctx, '#bfe6f2', 5);
  circle(ctx, 252, -336, 34); fillStroke(ctx, o.lampOn ? '#ffe9a8' : '#d9d2c2', 6);
  if (o.lampOn) { const g = ctx.createRadialGradient(252, -336, 8, 252, -336, 150); g.addColorStop(0, 'rgba(255,230,150,.75)'); g.addColorStop(1, 'rgba(255,230,150,0)'); ctx.fillStyle = g; ctx.fillRect(100, -490, 320, 320); }
  if (o.mogok) { // tanda mogok: X merah + tetes oli
    const k = 1 + Math.sin(t * 6) * .06;
    ctx.save(); ctx.translate(20, -470); ctx.scale(k, k);
    circle(ctx, 0, 0, 52); fillStroke(ctx, '#e0392f', 7);
    line(ctx, -26, -26, 26, 26, 15, '#fff'); line(ctx, 26, -26, -26, 26, 15, '#fff');
    ctx.restore();
    ellipse(ctx, -60, 2, 86, 15); ctx.fillStyle = 'rgba(30,25,35,.75)'; ctx.fill();
    ellipse(ctx, -84, -3, 30, 6); ctx.fillStyle = 'rgba(140,170,220,.6)'; ctx.fill();
  }
  ctx.restore();
}
// gerbang + lapak pasar pagi; (x,y) tengah dasar gerbang
function drawPasar(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) { rrect(ctx, sd * 330 - 26, -560, 52, 560, 9); fillStroke(ctx, '#8a5a2e', 6); }
  rrect(ctx, -400, -648, 800, 104, 20); fillStroke(ctx, '#2f9e8f', 7);
  ctx.save(); rrect(ctx, -400, -648, 800, 104, 20); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-400, -648, 800, 34);
  ctx.fillStyle = 'rgba(10,60,55,.25)'; ctx.fillRect(160, -648, 240, 104);
  ctx.restore(); rrect(ctx, -400, -648, 800, 104, 20); fillStroke(ctx, null, 7);
  text(ctx, 'PASAR PAGI', 0, -594, 72, '#fff', INK, 10);
  // bendera segitiga warna-warni
  const cols = ['#e0392f', '#ffd23a', '#2f9e8f', '#2f63c9', '#f28c28'];
  for (let i = 0; i < 9; i++) {
    const fx = -360 + i * 90, fy = -532 + Math.sin(t * 3 + i) * 6;
    path(ctx, [[fx, fy], [fx + 62, fy + 4], [fx + 30, fy + 66]]); fillStroke(ctx, cols[i % 5], 4);
  }
  // lapak kiri-kanan: meja + tenda + dagangan
  for (const sd of [-1, 1]) {
    const lx = sd * 470;
    rrect(ctx, lx - 150, -210, 300, 34, 8); fillStroke(ctx, '#a06a38', 5);
    rrect(ctx, lx - 132, -176, 264, 176, 6); fillStroke(ctx, '#8a5a2e', 5);
    for (let i = 0; i < 6; i++) {
      circle(ctx, lx - 105 + i * 42, -238 - (i % 2) * 22, 25);
      fillStroke(ctx, ['#f28c28', '#e0392f', '#57a047'][i % 3], 4);
    }
    path(ctx, [[lx - 190, -330], [lx, -452], [lx + 190, -330]]);
    fillStroke(ctx, sd < 0 ? '#e0392f' : '#2f63c9', 6);
    ctx.save(); path(ctx, [[lx - 190, -330], [lx, -452], [lx + 190, -330]]); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = -2; i <= 2; i += 2) path(ctx, [[lx + i * 62 - 24, -330], [lx + i * 20, -452], [lx + i * 62 + 24, -330]]), ctx.fill();
    ctx.restore();
    line(ctx, lx - 160, -330, lx - 160, -210, 11, '#6e4525');
    line(ctx, lx + 160, -330, lx + 160, -210, 11, '#6e4525');
  }
  if (o.clock) drawJam(ctx, 0, -740, 74, o.clockK != null ? o.clockK : 1);
  ctx.restore();
}
// jam dinding: k=1 jarum tepat di jam buka (06.00), k<1 mendekati
function drawJam(ctx, x, y, r, k = 1) {
  circle(ctx, x, y, r); fillStroke(ctx, '#fff8ea', 8);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU;
    line(ctx, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92, i % 3 ? 5 : 9, INK);
  }
  const minA = -Math.PI / 2 + (1 - k) * -2.4;         // jarum menit menuju 12
  const hrA = Math.PI / 2 - (1 - k) * .2;             // jarum jam di 6
  line(ctx, x, y, x + Math.cos(hrA) * r * .5, y + Math.sin(hrA) * r * .5, 13, INK);
  line(ctx, x, y, x + Math.cos(minA) * r * .78, y + Math.sin(minA) * r * .78, 9, '#e0392f');
  circle(ctx, x, y, 10); fillStroke(ctx, '#e0392f', 4);
}
// jalan kampung bergerak (shot kayuh): offset px, rain 0..1 gelap
function jalanBG(ctx, t, cam, o = {}) {
  const off = o.offset || 0, grey = o.grey || 0;
  applyCam(ctx, cam, .08);
  drawSky(ctx, grey > .4 ? '#5a7aa8' : '#45a8ec', grey > .4 ? '#a8c4d8' : '#d8f3e2', -300, 1050);
  if (grey < .6) drawSun(ctx, 905, 215, 74, t, .9 - grey);
  drawCloud(ctx, 200 + Math.sin(t * .3) * 18, 240, 100, 1, .95);
  drawCloud(ctx, 760 + Math.sin(t * .24 + 2) * 16, 150, 78, 2, .95);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1080);
  ctx.quadraticCurveTo(-100, 760, 420, 980); ctx.quadraticCurveTo(820, 800, 1250, 960);
  ctx.quadraticCurveTo(1550, 850, 1800, 1020); ctx.lineTo(1800, 1200); ctx.lineTo(-700, 1200); ctx.closePath();
  ctx.fillStyle = grey > .4 ? '#5d8a5e' : '#7cc47a'; ctx.fill();
  applyCam(ctx, cam, 1);
  const gy = 1240;
  const g = ctx.createLinearGradient(0, gy, 0, 2400);
  g.addColorStop(0, grey > .4 ? '#4d7a44' : '#69b854'); g.addColorStop(1, grey > .4 ? '#33592e' : '#3f7d36');
  ctx.fillStyle = g; ctx.fillRect(-900, gy, 2900, 1500);
  // rumah + pohon bergeser (parallax jalan)
  const period = 760, shift = -((off * .55) % period);
  for (let i = -1; i < 4; i++) {
    const hx = shift + i * period;
    if (i % 2 === 0) drawHouse(ctx, hx - 140, gy + 46, .82, t);
    else { drawBanana(ctx, hx + 120, gy + 60, 1.05, t); drawBambooFence(ctx, hx + 230, gy + 34, 420, 205); }
  }
  // jalan tanah lebar di bawah + garis tengah putus-putus bergerak
  ctx.beginPath();
  ctx.moveTo(-900, 1560); ctx.lineTo(2000, 1500); ctx.lineTo(2000, 2050); ctx.lineTo(-900, 2120); ctx.closePath();
  ctx.fillStyle = grey > .4 ? '#8a7256' : '#c9a068'; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(90,60,30,.45)'; ctx.stroke();
  const dashP = 300, dashShift = -((off * 1.6) % dashP);
  ctx.fillStyle = 'rgba(255,248,225,.8)';
  for (let i = -1; i < 8; i++) {
    const dx = dashShift + i * dashP;
    path(ctx, [[dx, 1806], [dx + 150, 1800], [dx + 158, 1832], [dx + 6, 1838]]); ctx.fill();
  }
  const R = rng(41);
  ctx.fillStyle = 'rgba(255,240,210,.35)';
  for (let i = 0; i < 30; i++) { ellipse(ctx, -300 + R() * 1700, 1580 + R() * 480, 8 + R() * 14, 4 + R() * 5); ctx.fill(); }
}
// botol oli + lap (shot perawatan)
function drawOli(ctx, x, y, s, tilt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  rrect(ctx, -44, -150, 88, 150, 16); fillStroke(ctx, '#2f63c9', 6);
  ctx.save(); rrect(ctx, -44, -150, 88, 150, 16); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-44, -150, 28, 150);
  ctx.fillStyle = '#ffd23a'; ctx.fillRect(-44, -104, 88, 58);
  ctx.restore(); rrect(ctx, -44, -150, 88, 150, 16); fillStroke(ctx, null, 6);
  text(ctx, 'OLI', 0, -74, 40, '#221c22', null, 0);
  path(ctx, [[-20, -150], [20, -150], [10, -196], [-10, -196]]); fillStroke(ctx, '#e8b64a', 5);
  rrect(ctx, -13, -226, 26, 34, 6); fillStroke(ctx, '#e0392f', 4);
  ctx.restore();
}
function drawLap(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 6) * .22); ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(-74, -30); ctx.quadraticCurveTo(-30, -76, 26, -58);
  ctx.quadraticCurveTo(84, -44, 72, 18); ctx.quadraticCurveTo(58, 72, -6, 62);
  ctx.quadraticCurveTo(-76, 52, -74, -30); ctx.closePath();
  fillStroke(ctx, '#7fd3e0', 6);
  ctx.beginPath(); ctx.moveTo(-50, -22); ctx.quadraticCurveTo(0, -44, 48, -20);
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(20,90,120,.55)'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-44, 26); ctx.quadraticCurveTo(4, 6, 52, 28);
  ctx.stroke();
  ctx.restore();
}
// cipratan air roda saat kayuh hujan
function drawWheelSplash(ctx, x, y, t, k = 1) {
  if (k <= 0) return;
  const R = rng(23);
  ctx.save(); ctx.strokeStyle = '#dff2ff'; ctx.lineCap = 'round';
  for (let i = 0; i < 18; i++) {
    const ph = (t * 3.2 + R()) % 1, a = Math.PI * (.95 + R() * .55);
    const d = ph * 190;
    const px = x + Math.cos(a) * d - ph * 90, py = y + Math.sin(a) * d * .55 - ph * (1 - ph) * 130;
    ctx.globalAlpha = (1 - ph) * .85 * k; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 13, py + 17); ctx.stroke();
  }
  ctx.restore();
}
