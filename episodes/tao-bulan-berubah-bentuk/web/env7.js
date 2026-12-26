// ---------- episode Bulan Berubah Bentuk: warung malam, fase bulan, bola+senter ----------
// Tao buzzcut+lekbong+celana pendek hitam+Crocs; Pak Darman kumis+singlet+sarung kotak.
// Miko oren belang tipis ekor ujung putih kalung merah (drawCat env4).
function nightSky(ctx, t, cam) {
  applyCam(ctx, cam, .08);
  const g = ctx.createLinearGradient(0, -300, 0, 1300);
  g.addColorStop(0, '#0d1838'); g.addColorStop(.6, '#1d3263'); g.addColorStop(1, '#33507e');
  ctx.fillStyle = g; ctx.fillRect(-900, -400, 2900, 1800);
  const R = rng(77);
  for (let i = 0; i < 90; i++) {
    const x = -500 + R() * 2100, y = -200 + R() * 850, r = 2 + R() * 3.5;
    ctx.globalAlpha = .45 + .55 * Math.abs(Math.sin(t * 1.4 + i * 1.7));
    circle(ctx, x, y, r); ctx.fillStyle = '#fff6d8'; ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawCloud(ctx, 200 + Math.sin(t * .25) * 18, 520, 90, 5, .35);
  drawCloud(ctx, 880 + Math.sin(t * .2 + 2) * 16, 640, 70, 6, .3);
  applyCam(ctx, cam, .45);
  ctx.beginPath(); ctx.moveTo(-700, 1250);
  ctx.quadraticCurveTo(-100, 980, 420, 1150); ctx.quadraticCurveTo(820, 1000, 1250, 1130);
  ctx.quadraticCurveTo(1550, 1030, 1800, 1200); ctx.lineTo(1800, 1400); ctx.lineTo(-700, 1400); ctx.closePath();
  ctx.fillStyle = '#24473a'; ctx.fill();
  applyCam(ctx, cam, 1);
  const fg = ctx.createLinearGradient(0, 1420, 0, 2200);
  fg.addColorStop(0, '#4c5a4a'); fg.addColorStop(1, '#2e3d33');
  ctx.fillStyle = fg; ctx.fillRect(-900, 1420, 2900, 900);
  ctx.beginPath(); ctx.ellipse(540, 1830, 620, 190, 0, 0, TAU); ctx.fillStyle = '#6b5a43'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(540, 1830, 620, 190, 0, 0, TAU); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 6; ctx.stroke();
}
// fase bulan: k 0=sabit tipis, .5=separuh, 1=purnama. Terang dari kanan.
function drawMoonPhase(ctx, x, y, r, k, glow = 1) {
  if (glow > 0) {
    const g = ctx.createRadialGradient(x, y, r * .6, x, y, r * 2.1);
    g.addColorStop(0, `rgba(255,240,180,${.4 * glow})`); g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g; circle(ctx, x, y, r * 2.1); ctx.fill();
  }
  circle(ctx, x, y, r); fillStroke(ctx, '#f7e8b0', Math.max(5, r * .045));
  // kawah
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  ctx.fillStyle = 'rgba(200,170,100,.4)';
  for (const [dx, dy, dr] of [[-.35, -.2, .16], [.25, .3, .2], [.45, -.35, .12], [-.1, .5, .13]]) {
    circle(ctx, x + dx * r, y + dy * r, dr * r); ctx.fill();
  }
  // bayangan fase: elips gelap menyapu dari kiri
  const off = lerp(-r * .55, -r * 2.2, clamp(k));
  ctx.beginPath(); ctx.ellipse(x + off, y, r * 1.02, r * 1.05, 0, 0, TAU);
  ctx.fillStyle = 'rgba(16,28,58,.92)'; ctx.fill();
  ctx.restore();
  circle(ctx, x, y, r); fillStroke(ctx, null, Math.max(5, r * .045));
}
// bola demo: separuh terang menghadap senter (kanan), separuh gelap
function drawDemoBall(ctx, x, y, r, litK = 1) {
  circle(ctx, x, y, r); fillStroke(ctx, '#f4f1e8', 7);
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  ctx.fillStyle = '#3a4152'; ctx.fillRect(x - r, y - r, r, r * 2);
  const g = ctx.createLinearGradient(x, y, x + r, y);
  g.addColorStop(0, 'rgba(255,240,190,0)'); g.addColorStop(1, `rgba(255,225,140,${.75 * litK})`);
  ctx.fillStyle = g; ctx.fillRect(x, y - r, r, r * 2);
  ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(x - r, y + r * .45, r * 2, r * .55);
  ctx.restore();
  line(ctx, x, y - r, x, y + r, 5, 'rgba(34,28,34,.55)');
  circle(ctx, x, y, r); fillStroke(ctx, null, 7);
  ellipse(ctx, x + r * .42, y - r * .48, r * .2, r * .11, -.5); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
}
function drawJar(ctx, x, y, s, t = 0) {
  // toples jajanan bulat "stok bulan" warung
  ellipse(ctx, x, y + 8, 95 * s, 16 * s); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fill();
  rrect(ctx, x - 88 * s, y - 215 * s, 176 * s, 215 * s, 26 * s); fillStroke(ctx, 'rgba(200,230,245,.5)', 7);
  ctx.save(); rrect(ctx, x - 88 * s, y - 215 * s, 176 * s, 215 * s, 26 * s); ctx.clip();
  const cols = ['#f2b52a', '#e8703a', '#f7d774', '#d95f43'];
  let i = 0;
  for (let row = 0; row < 4; row++) for (let col = 0; col < 3; col++) {
    circle(ctx, x + (col - 1) * 56 * s + (row % 2 ? 14 : -8) * s, y - 42 * s - row * 48 * s, 27 * s);
    fillStroke(ctx, cols[i++ % 4], 4);
    circle(ctx, x + (col - 1) * 56 * s - 8 * s, y - 52 * s - row * 48 * s, 7 * s); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(x - 70 * s, y - 205 * s, 26 * s, 195 * s);
  ctx.restore();
  rrect(ctx, x - 96 * s, y - 248 * s, 192 * s, 40 * s, 14 * s); fillStroke(ctx, '#c0392b', 6);
  text(ctx, 'BULAN', x, y - 228 * s, 30 * s, '#fff', INK, 5);
}
function drawWarung(ctx, x, base, s, t, dim = 0) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  // badan warung + atap seng miring
  rrect(ctx, -300, -430, 600, 430, 10); fillStroke(ctx, '#9a6a3e', 7);
  ctx.save(); rrect(ctx, -300, -430, 600, 430, 10); ctx.clip();
  for (let yy = -380; yy < 0; yy += 54) line(ctx, -300, yy, 300, yy, 4, 'rgba(70,40,15,.45)');
  ctx.fillStyle = `rgba(8,10,40,${.18 + dim * .3})`; ctx.fillRect(-300, -430, 600, 430);
  ctx.restore();
  const roof = () => { ctx.beginPath(); ctx.moveTo(-360, -420); ctx.lineTo(-300, -540); ctx.lineTo(330, -540); ctx.lineTo(390, -420); ctx.closePath(); };
  roof(); fillStroke(ctx, '#7a4a8f', 7);
  ctx.save(); roof(); ctx.clip();
  for (let i = -6; i < 8; i++) line(ctx, i * 56, -545, i * 56 + 30, -415, 5, 'rgba(0,0,0,.3)');
  ctx.restore();
  // papan nama + lampu gantung hangat
  rrect(ctx, -190, -640, 380, 84, 16); fillStroke(ctx, '#f2b52a', 7);
  text(ctx, 'WARUNG DARMAN', 0, -596, 37, '#5a2c10', INK, 0);
  const flick = .85 + .15 * Math.sin(t * 9);
  const lg = ctx.createRadialGradient(0, -380, 30, 0, -380, 460);
  lg.addColorStop(0, `rgba(255,205,110,${.5 * flick * (1 - dim * .7)})`); lg.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = lg; ctx.fillRect(-480, -840, 960, 920);
  line(ctx, 0, -430, 0, -392, 6, INK);
  circle(ctx, 0, -372, 26); fillStroke(ctx, dim > .5 ? '#b8a888' : '#ffe9a8', 5);
  // etalase + meja counter + toples kecil
  rrect(ctx, -260, -360, 520, 190, 10); fillStroke(ctx, dim > .5 ? '#5a6a72' : '#cfe8f2', 6);
  for (let i = 0; i < 4; i++) {
    const jx = -195 + i * 130;
    rrect(ctx, jx - 42, -300, 84, 120, 12); fillStroke(ctx, 'rgba(255,255,255,.55)', 4);
    circle(ctx, jx - 16, -215, 20); fillStroke(ctx, '#f2b52a', 3);
    circle(ctx, jx + 18, -205, 20); fillStroke(ctx, '#e8703a', 3);
    circle(ctx, jx, -248, 20); fillStroke(ctx, '#f7d774', 3);
    rrect(ctx, jx - 46, -322, 92, 24, 8); fillStroke(ctx, '#c0392b', 4);
  }
  rrect(ctx, -320, -170, 640, 52, 10); fillStroke(ctx, '#7c4a24', 6);
  ctx.restore();
}
