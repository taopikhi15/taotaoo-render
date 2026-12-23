// ---------- episode payung terbang: payung tua, layangan, angin ----------
// Desain payung terkunci: kanopi teal pudar tambalan mustard jahit silang,
// wajah di kanopi, gagang kayu lengkung J, ujung emas. (x,y) = tengah garis
// tepi kanopi; s = setengah lebar kanopi px. open 0..1, mood, look, armWave.
const PAYUNG = { can: '#2a9d8f', canD: '#1f7a6e', patch: '#e8b64a', wood: '#6e4525' };
function drawPayung(ctx, x, y, s, o = {}) {
  const open = o.open != null ? o.open : 1;
  const mood = o.mood || 'happy';
  const look = o.look || [0, 0];
  const flap = 1 + (o.flap || 0);
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0); ctx.scale(1, flap);
  const hw = s * (.34 + .66 * open);            // setengah lebar kanopi
  const ch = s * (1.05 - .38 * open);           // tinggi kanopi
  // lengan kecil dari batang (di belakang kanopi)
  const ay = s * .62, aw = o.armWave || 0;
  for (const sd of [-1, 1]) {
    const lift = sd > 0 ? aw : (o.armL != null ? o.armL : .25);
    const hx = sd * s * (.2 + .36 * lift), hy = ay - s * .5 * lift;
    ctx.beginPath(); ctx.moveTo(0, ay);
    ctx.quadraticCurveTo(sd * s * .3, ay - s * .18 * lift, hx, hy);
    ctx.lineWidth = s * .055; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    circle(ctx, hx, hy, s * .062); ctx.fillStyle = INK; ctx.fill();
  }
  // batang + gagang J (shaft = panjang batang dalam satuan s)
  const shaft = o.shaft || 1.42;
  line(ctx, 0, -ch * .82, 0, s * shaft, s * .062, PAYUNG.wood);
  ctx.beginPath(); ctx.arc(-s * .17, s * shaft, s * .17, 0, Math.PI);
  ctx.lineWidth = s * .062; ctx.strokeStyle = PAYUNG.wood; ctx.lineCap = 'round'; ctx.stroke();
  // kanopi bergelombang
  const can = () => {
    ctx.beginPath(); ctx.moveTo(-hw, 0);
    ctx.quadraticCurveTo(-hw * .72, -ch * .92, 0, -ch);
    ctx.quadraticCurveTo(hw * .72, -ch * .92, hw, 0);
    const n = 5;
    for (let i = 0; i < n; i++) {
      const x0 = hw - (i + .5) * (2 * hw / n), x1 = hw - (i + 1) * (2 * hw / n);
      ctx.quadraticCurveTo(x0, -ch * .2, x1, 0);
    }
    ctx.closePath();
  };
  can(); fillStroke(ctx, PAYUNG.can, Math.max(5, s * .032));
  ctx.save(); can(); ctx.clip();
  // panel berselang + bayangan kanan + kilau kiri
  ctx.fillStyle = 'rgba(255,255,255,.20)';
  path(ctx, [[-hw, 0], [-hw * .45, -ch], [-hw * .08, -ch], [-hw * .38, 0]]); ctx.fill();
  ctx.fillStyle = 'rgba(10,50,45,.22)'; ctx.fillRect(hw * .34, -ch * 1.1, hw * .8, ch * 1.2);
  ctx.strokeStyle = 'rgba(15,70,62,.55)'; ctx.lineWidth = Math.max(3, s * .018);
  for (const f of [-.8, -.4, 0, .4, .8]) {
    ctx.beginPath(); ctx.moveTo(0, -ch * .97);
    ctx.quadraticCurveTo(f * hw * .62, -ch * .5, f * hw * 1.24, 0); ctx.stroke();
  }
  // tambalan mustard jahit silang (tanda payung tua kesayangan)
  ctx.save(); ctx.translate(hw * .52, -ch * .42); ctx.rotate(.16);
  rrect(ctx, -s * .17, -s * .13, s * .34, s * .26, s * .03);
  fillStroke(ctx, PAYUNG.patch, Math.max(3, s * .016));
  ctx.strokeStyle = 'rgba(120,70,10,.8)'; ctx.lineWidth = Math.max(2.5, s * .013);
  for (let i = -2; i <= 2; i++) {
    line(ctx, i * s * .065 - s * .02, -s * .115, i * s * .065 + s * .02, -s * .07, Math.max(2.5, s * .013), 'rgba(120,70,10,.8)');
    line(ctx, i * s * .065 - s * .02, s * .07, i * s * .065 + s * .02, s * .115, Math.max(2.5, s * .013), 'rgba(120,70,10,.8)');
  }
  ctx.restore();
  ctx.restore(); can(); fillStroke(ctx, null, Math.max(5, s * .032));
  // ujung emas
  line(ctx, 0, -ch, 0, -ch - s * .17, s * .05, PAYUNG.wood);
  circle(ctx, 0, -ch - s * .2, s * .055); fillStroke(ctx, '#e8c04a', Math.max(3, s * .016));
  // wajah di kanopi
  const fy = -ch * .44, ex = s * .21 * (.5 + .5 * open), er = s * .085;
  for (const sd of [-1, 1]) {
    const exx = sd * ex, blink = o.blink || 0;
    if (mood === 'dreamy' || mood === 'happyClosed') {
      ctx.beginPath(); ctx.arc(exx, fy + er * .25, er * .82, Math.PI * 1.12, Math.PI * 1.88);
      ctx.lineWidth = s * .028; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    } else {
      ctx.save();
      ellipse(ctx, exx, fy, er, er * (1 - blink * .9)); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = s * .024; ctx.strokeStyle = INK; ctx.stroke();
      ellipse(ctx, exx, fy, er, er * (1 - blink * .9)); ctx.clip();
      circle(ctx, exx + look[0] * er * .45, fy + look[1] * er * .45, er * .42);
      ctx.fillStyle = INK; ctx.fill();
      circle(ctx, exx + look[0] * er * .45 - er * .14, fy + look[1] * er * .45 - er * .14, er * .13);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.restore();
    }
    // alis
    const browY = fy - er * 1.55 - (mood === 'worried' || mood === 'brave' ? er * .2 : 0);
    ctx.beginPath();
    ctx.moveTo(exx - er * .8, browY + (mood === 'worried' ? sd * er * .45 : mood === 'brave' ? -sd * er * .3 : 0));
    ctx.quadraticCurveTo(exx, browY - er * .3, exx + er * .8, browY + (mood === 'worried' ? -sd * er * .45 : mood === 'brave' ? sd * er * .3 : 0));
    ctx.lineWidth = s * .026; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
    // pipi merona
    ellipse(ctx, sd * ex * 1.75, fy + er * 1.25, er * .62, er * .36);
    ctx.fillStyle = 'rgba(240,120,120,.4)'; ctx.fill();
  }
  // mulut
  const my = fy + er * 1.7;
  ctx.lineWidth = s * .028; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (mood === 'sad' || mood === 'worried') {
    ctx.beginPath(); ctx.arc(0, my + er * .75, er * .72, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
  } else if (mood === 'wow') {
    ellipse(ctx, 0, my, er * .42, er * .55); fillStroke(ctx, '#5a1e24', s * .02);
  } else if (mood === 'grin') {
    ctx.beginPath(); ctx.moveTo(-er * .95, my - er * .25);
    ctx.quadraticCurveTo(0, my + er * .1, er * .95, my - er * .25);
    ctx.quadraticCurveTo(er * .7, my + er * 1.05, 0, my + er * .95);
    ctx.quadraticCurveTo(-er * .7, my + er * 1.05, -er * .95, my - er * .25);
    ctx.closePath(); ctx.fillStyle = '#7a2630'; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-er, my - er * .3, er * 2, er * .42);
    ellipse(ctx, 0, my + er * .95, er * .45, er * .34); ctx.fillStyle = '#e8707a'; ctx.fill(); ctx.restore();
    ctx.lineWidth = s * .024; ctx.strokeStyle = INK; ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(0, my - er * .55, er * .8, Math.PI * .18, Math.PI * .82); ctx.stroke();
  }
  ctx.restore();
}
// layangan diamond merah-kuning + ekor pita; (x,y) tengah, s setengah lebar
function drawLayangan(ctx, x, y, s, t, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 2.1) * .09);
  const body = () => path(ctx, [[0, -s * 1.25], [s, 0], [0, s * 1.45], [-s, 0]]);
  body(); fillStroke(ctx, '#e0392f', Math.max(4, s * .07));
  ctx.save(); body(); ctx.clip();
  ctx.fillStyle = '#ffd23a'; path(ctx, [[0, -s * 1.25], [s, 0], [0, 0]]); ctx.fill();
  ctx.fillStyle = 'rgba(90,10,10,.22)'; path(ctx, [[0, 0], [s, 0], [0, s * 1.45]]); ctx.fill();
  ctx.restore(); body(); fillStroke(ctx, null, Math.max(4, s * .07));
  line(ctx, 0, -s * 1.25, 0, s * 1.45, Math.max(3, s * .045), 'rgba(90,40,20,.65)');
  line(ctx, -s, 0, s, 0, Math.max(3, s * .045), 'rgba(90,40,20,.65)');
  // ekor pita bergelombang
  ctx.beginPath(); ctx.moveTo(0, s * 1.45);
  for (let i = 1; i <= 4; i++) ctx.quadraticCurveTo(Math.sin(t * 3 + i * 1.4) * s * .34, s * (1.45 + i * .42 - .21), Math.sin(t * 3 + i * 1.4 + .7) * s * .2, s * (1.45 + i * .42));
  ctx.lineWidth = Math.max(3, s * .04); ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 1; i <= 4; i++) {
    const bx = Math.sin(t * 3 + i * 1.4 + .7) * s * .2, by = s * (1.45 + i * .42);
    ctx.save(); ctx.translate(bx, by); ctx.rotate(Math.sin(t * 3 + i) * .5);
    path(ctx, [[0, 0], [-s * .3, -s * .13], [-s * .3, s * .13]]); fillStroke(ctx, i % 2 ? '#2f9e8f' : '#ffd23a', Math.max(2.5, s * .035));
    path(ctx, [[0, 0], [s * .3, -s * .13], [s * .3, s * .13]]); fillStroke(ctx, i % 2 ? '#ffd23a' : '#2f9e8f', Math.max(2.5, s * .035));
    ctx.restore();
  }
  ctx.restore();
}
// benang melengkung dari (x1,y1) ke (x2,y2) dengan kendur/ayun
function drawBenang(ctx, x1, y1, x2, y2, t, sag = 90) {
  const mx = (x1 + x2) / 2 + Math.sin(t * 1.8) * 26, my = (y1 + y2) / 2 + sag;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2);
  ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(40,30,30,.75)'; ctx.lineCap = 'round'; ctx.stroke();
}
// gulungan benang di tangan Tao
function drawSpool(ctx, x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .42, -s * .62, s * .84, s * 1.24, s * .1); fillStroke(ctx, '#c9a068', Math.max(3, s * .07));
  ctx.save(); rrect(ctx, -s * .42, -s * .62, s * .84, s * 1.24, s * .1); ctx.clip();
  ctx.strokeStyle = 'rgba(60,40,30,.75)'; ctx.lineWidth = Math.max(2.5, s * .05);
  for (let i = 0; i < 7; i++) line(ctx, -s * .42, -s * .45 + i * s * .15, s * .42, -s * .45 + i * s * .15, Math.max(2.5, s * .05), 'rgba(60,40,30,.75)');
  ctx.restore();
  rrect(ctx, -s * .55, -s * .78, s * 1.1, s * .2, s * .08); fillStroke(ctx, '#8a5a2e', Math.max(3, s * .06));
  rrect(ctx, -s * .55, s * .58, s * 1.1, s * .2, s * .08); fillStroke(ctx, '#8a5a2e', Math.max(3, s * .06));
  ctx.restore();
}
// garis angin + daun beterbangan; k = kekuatan 0..1
function drawWind(ctx, t, k = 1, seed = 4) {
  if (k <= 0) return;
  const R = rng(seed);
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y0 = 260 + R() * 1250, sp = 620 + R() * 480, off = R() * 1700;
    const x = ((off + t * sp) % 1750) - 320, len = 150 + R() * 190;
    ctx.globalAlpha = .34 * k;
    ctx.beginPath(); ctx.moveTo(x, y0);
    ctx.quadraticCurveTo(x + len * .55, y0 - 26 - R() * 22, x + len, y0 - 6);
    ctx.lineWidth = 7; ctx.strokeStyle = '#ffffff'; ctx.stroke();
  }
  for (let i = 0; i < 16; i++) {
    const y0 = 320 + R() * 1350, sp = 480 + R() * 520, off = R() * 1700;
    const x = ((off + t * sp) % 1750) - 320;
    const y = y0 + Math.sin(t * 3.2 + i * 1.7) * 34;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (2.4 + R() * 2) + i);
    ctx.globalAlpha = .9 * k;
    ellipse(ctx, 0, 0, 21, 10); fillStroke(ctx, i % 3 ? '#57a047' : '#e8b64a', 3.5);
    line(ctx, -19, 0, 19, 0, 3, 'rgba(30,80,30,.6)');
    ctx.restore();
  }
  ctx.restore();
}
// awan hujan gelap menggantung; k = seberapa masuk frame
function drawRainCloud(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x + Math.sin(t * .5) * 14, y);
  cloudShape(ctx, 0, 0, s, 9);
  ctx.lineWidth = Math.max(4, s * .045); ctx.strokeStyle = 'rgba(35,45,75,.8)'; ctx.stroke();
  cloudShape(ctx, 0, 0, s, 9); ctx.fillStyle = '#5a6b8c'; ctx.fill();
  ctx.save(); cloudShape(ctx, 0, 0, s, 9); ctx.clip();
  ctx.fillStyle = '#46587a'; ctx.fillRect(-1.5 * s, .12 * s, 3 * s, .55 * s);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.fillRect(-1.5 * s, -.75 * s, 3 * s, .3 * s);
  ctx.restore(); ctx.restore();
}
// selubung kelabu cuaca hujan (di atas BG, di bawah tokoh bila dipanggil duluan)
function greyWash(ctx, a) {
  if (a <= 0) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = `rgba(52,66,96,${a})`; ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
// alas kaki tokoh berdiri: Crocs hijau Tao / sandal jepit Pak Darman
function drawCrocs(ctx, x, y, s = 640) {
  for (const sd of [-1, 1]) {
    const fx = x + sd * s * .103;
    ellipse(ctx, fx + sd * 8, y + 4, s * .075, s * .03); fillStroke(ctx, '#3fa35b', 5);
    ctx.fillStyle = 'rgba(20,70,35,.75)';
    for (let i = 0; i < 3; i++) { circle(ctx, fx - s * .03 + i * s * .03, y, s * .008); ctx.fill(); }
  }
}
function drawSandal(ctx, x, y, s = 640) {
  for (const sd of [-1, 1]) {
    const fx = x + sd * s * .103;
    ellipse(ctx, fx + sd * 8, y + 6, s * .078, s * .026); fillStroke(ctx, '#7a4a26', 5);
    ctx.beginPath(); ctx.moveTo(fx + sd * 8, y - s * .012);
    ctx.lineTo(fx - s * .035, y + s * .012); ctx.moveTo(fx + sd * 8, y - s * .012);
    ctx.lineTo(fx + s * .05, y + s * .012);
    ctx.lineWidth = 6; ctx.strokeStyle = '#2a6db0'; ctx.lineCap = 'round'; ctx.stroke();
  }
}
// tetes air memantul dari kanopi (hujan kena payung)
function drawSplash(ctx, x, y, hw, t, k = 1) {
  if (k <= 0) return;
  const R = rng(21);
  ctx.save(); ctx.strokeStyle = '#dff2ff'; ctx.lineCap = 'round';
  for (let i = 0; i < 22; i++) {
    const fx = (R() * 2 - 1) * hw, ph = (t * 2.6 + R()) % 1;
    const px = x + fx + Math.sign(fx) * ph * 46, py = y - (1 - Math.abs(fx) / hw) * hw * .6 - ph * 28 + ph * ph * 64;
    ctx.globalAlpha = (1 - ph) * .85 * k; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.sign(fx) * 9, py + 15); ctx.stroke();
  }
  ctx.restore();
}
