// ---------- props episode langit oranye (Tao vs Pak Darman) ----------
// awan senja merah muda
function sunsetCloud(ctx, x, y, s, seed = 1, alpha = .9) {
  const R = rng(seed);
  ctx.save(); ctx.globalAlpha = alpha;
  const bumps = [[-1.1, .15, .45], [-.55, -.2, .62], [.1, -.38, .72], [.75, -.12, .55], [1.2, .18, .4]];
  ctx.beginPath();
  bumps.forEach(([bx, by, br]) => { const k = .85 + R() * .3; ctx.moveTo(x + (bx + br * k) * s, y + by * s); ctx.arc(x + bx * s, y + by * s, br * k * s, 0, TAU); });
  ctx.rect(x - 1.3 * s, y + .05 * s, 2.6 * s, .4 * s);
  const g = ctx.createLinearGradient(0, y - s, 0, y + s * .6);
  g.addColorStop(0, '#f9b8a0'); g.addColorStop(.6, '#f28b82'); g.addColorStop(1, '#d96a8a');
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}
// burung pulang: lengkung "m" kecil gelap
function birds(ctx, t, n = 5, seed = 7) {
  const R = rng(seed);
  ctx.save(); ctx.strokeStyle = 'rgba(40,25,60,.8)'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const bx = ((R() * 1400 + t * (26 + R() * 20)) % 1500) - 200;
    const by = 240 + R() * 320 + Math.sin(t * 2 + i * 2.1) * 14;
    const s = 16 + R() * 14, flap = Math.sin(t * 9 + i * 1.7) * .45;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(bx - s, by + flap * s * .5);
    ctx.quadraticCurveTo(bx - s * .45, by - s * .55, bx, by);
    ctx.quadraticCurveTo(bx + s * .45, by - s * .55, bx + s, by + flap * s * .5);
    ctx.stroke();
  }
  ctx.restore();
}
// latar kampung sore: langit ungu-oranye, matahari rendah besar, siluet hangat
function sunsetBG(ctx, t, cam, o = {}) {
  const gy = o.groundY || 1240;
  applyCam(ctx, cam, .08);
  const sky = ctx.createLinearGradient(0, -300, 0, gy + 60);
  sky.addColorStop(0, '#2c2a6e'); sky.addColorStop(.38, '#7b3f8c');
  sky.addColorStop(.68, '#e2603f'); sky.addColorStop(1, '#ffb347');
  ctx.fillStyle = sky; ctx.fillRect(-2000, -2300, 5080, gy + 2360);
  applyCam(ctx, cam, .18);
  sunsetCloud(ctx, 190 + t * 4, 300, 92, 1, .85);
  sunsetCloud(ctx, 880 + t * 3, 205, 72, 2, .8);
  sunsetCloud(ctx, 520 + t * 5, 470, 58, 3, .55);
  sunsetCloud(ctx, -60 + t * 4, 620, 66, 4, .6);
  birds(ctx, t, 5, 7);
  applyCam(ctx, cam, .45);
  // bukit jauh siluet ungu
  ctx.beginPath(); ctx.moveTo(-700, gy + 40);
  ctx.quadraticCurveTo(-100, gy - 330, 420, gy - 150);
  ctx.quadraticCurveTo(820, gy - 300, 1250, gy - 140);
  ctx.quadraticCurveTo(1550, gy - 240, 1800, gy - 80);
  ctx.lineTo(1800, gy + 60); ctx.lineTo(-700, gy + 60); ctx.closePath();
  ctx.fillStyle = 'rgba(74,44,96,.75)'; ctx.fill();
  // matahari rendah + pijar (di depan bukit jauh, di belakang rumah/pagar)
  const sx = o.sunX != null ? o.sunX : 645, sy = o.sunY != null ? o.sunY : 925, sr = o.sunR || 162;
  applyCam(ctx, cam, .3);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const glow = ctx.createRadialGradient(sx, sy, sr * .3, sx, sy, sr * 3.6);
  glow.addColorStop(0, 'rgba(255,190,90,.75)'); glow.addColorStop(.4, 'rgba(255,130,60,.32)'); glow.addColorStop(1, 'rgba(255,110,50,0)');
  ctx.fillStyle = glow; ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
  ctx.restore();
  const sg = ctx.createLinearGradient(0, sy - sr, 0, sy + sr);
  sg.addColorStop(0, '#ffe29a'); sg.addColorStop(.55, '#ffb347'); sg.addColorStop(1, '#ff7a3c');
  circle(ctx, sx, sy, sr); ctx.fillStyle = sg; ctx.fill();
  applyCam(ctx, cam, 1);
  // tanah halaman hangat gelap
  const g = ctx.createLinearGradient(0, gy, 0, 2400);
  g.addColorStop(0, '#5d7a3e'); g.addColorStop(.35, '#496233'); g.addColorStop(1, '#33482c');
  ctx.fillStyle = g; ctx.fillRect(-900, gy, 2900, 1500);
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 640, 210, 0, 0, TAU); ctx.fillStyle = '#a87f52'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(560, gy + 430, 640, 210, 0, 0, TAU); ctx.strokeStyle = 'rgba(90,55,30,.4)'; ctx.lineWidth = 6; ctx.stroke();
  const R = rng(31);
  ctx.strokeStyle = 'rgba(30,60,30,.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = -500 + R() * 2100, y = gy + 30 + R() * 950, s = .5 + (y - gy) / 700;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 4 * s, y - 18 * s, x + 10 * s, y - 26 * s);
    ctx.moveTo(x + 8 * s, y); ctx.quadraticCurveTo(x + 8 * s, y - 14 * s, x + 16 * s, y - 20 * s); ctx.stroke();
  }
  drawHouse(ctx, -60, gy + 40, 1.05, t);
  drawBambooFence(ctx, 760, gy + 30, 820, 250);
  drawBanana(ctx, 1010, gy + 60, 1.15, t);
  drawPalm(ctx, 1180, gy + 20, 1.0, t);
  // selimut cahaya senja di atas latar (tokoh digambar sesudahnya, tetap terang)
  const warm = ctx.createLinearGradient(0, 200, 0, 2100);
  warm.addColorStop(0, 'rgba(70,30,110,.20)'); warm.addColorStop(.55, 'rgba(255,120,50,.14)'); warm.addColorStop(1, 'rgba(60,25,70,.22)');
  ctx.fillStyle = warm; ctx.fillRect(-900, -400, 2900, 2900);
}
// matahari berwajah: mode 'sleepy' (ngantuk) / 'awake' (segar)
function sunFace(ctx, x, y, r, t, mode = 'awake') {
  ctx.save(); ctx.translate(x, y);
  ctx.save(); ctx.rotate(Math.sin(t * .8) * .05);
  for (let i = 0; i < 12; i++) {
    ctx.rotate(TAU / 12);
    const rl = r * (1.32 + (i % 2) * .22 + Math.sin(t * 3 + i) * .04);
    path(ctx, [[-r * .16, -r * 1.02], [r * .16, -r * 1.02], [0, -rl]]);
    fillStroke(ctx, i % 2 ? '#ffb347' : '#ffd23a', Math.max(4, r * .05));
  }
  ctx.restore();
  const g = ctx.createRadialGradient(-r * .3, -r * .35, r * .2, 0, 0, r * 1.15);
  g.addColorStop(0, '#fff3b0'); g.addColorStop(.65, '#ffd23a'); g.addColorStop(1, '#ff9a3c');
  circle(ctx, 0, 0, r); ctx.fillStyle = g; ctx.fill();
  circle(ctx, 0, 0, r); fillStroke(ctx, null, Math.max(5, r * .055));
  ellipse(ctx, -r * .52, r * .22, r * .17, r * .1); ellipse(ctx, r * .52, r * .22, r * .17, r * .1);
  ctx.fillStyle = 'rgba(240,110,80,.45)'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (mode === 'sleepy') {
    ctx.lineWidth = r * .07;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * r * .34, -r * .12, r * .17, Math.PI * .15, Math.PI * .85); ctx.stroke(); }
    circle(ctx, 0, r * .3, r * .13); fillStroke(ctx, '#8a4a2a', r * .045);
    // zzz melayang
    for (let i = 0; i < 3; i++) {
      const k = (t * .4 + i / 3) % 1;
      ctx.save(); ctx.globalAlpha = .9 * (1 - k * .75);
      text(ctx, 'z', r * (.85 + k * .75), -r * (.75 + k * .8), r * (.42 + k * .34), '#bfe3ff', INK, 6);
      ctx.restore();
    }
  } else {
    for (const sd of [-1, 1]) {
      circle(ctx, sd * r * .34, -r * .14, r * .11); ctx.fillStyle = '#fff'; ctx.fill();
      circle(ctx, sd * r * .34, -r * .12, r * .055); ctx.fillStyle = INK; ctx.fill();
    }
    ctx.lineWidth = r * .07;
    ctx.beginPath(); ctx.arc(0, r * .12, r * .34, Math.PI * .18, Math.PI * .82); ctx.stroke();
  }
  ctx.restore();
}
// ikon mata penerima cahaya
function eyeIcon(ctx, x, y, s, look = [-1, 0]) {
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, -s * .78, s, 0); ctx.quadraticCurveTo(0, s * .78, -s, 0);
  ctx.closePath(); fillStroke(ctx, '#ffffff', s * .09);
  circle(ctx, look[0] * s * .3, look[1] * s * .18, s * .4); fillStroke(ctx, '#5a3a22', s * .06);
  circle(ctx, look[0] * s * .3, look[1] * s * .18, s * .19); ctx.fillStyle = INK; ctx.fill();
  circle(ctx, look[0] * s * .3 - s * .08, look[1] * s * .18 - s * .1, s * .07); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.restore();
}
// spektrum: berkas putih -> prisma -> kipas warna berlabel
function spectrumFan(ctx, t, prog) {
  const cols = [['merah', '#e0392f'], ['oranye', '#f2762e'], ['kuning', '#ffd23a'], ['hijau', '#3fa35b'], ['biru', '#2f8fd0'], ['ungu', '#7a4bc4']];
  // matahari kecil kiri
  sunFace(ctx, 205, 760, 88, t, 'awake');
  // berkas putih ke prisma
  const beam = clamp(prog * 2.2);
  if (beam > 0) {
    ctx.save(); ctx.globalAlpha = .9 * beam; ctx.globalCompositeOperation = 'lighter';
    const bx = lerp(295, 470, beam);
    path(ctx, [[295, 728], [bx, 742], [bx, 778], [295, 792]]);
    ctx.fillStyle = '#fff3c4'; ctx.fill(); ctx.strokeStyle = 'rgba(232,163,60,.9)'; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  }
  // prisma segitiga kaca
  const tri = () => path(ctx, [[470, 600], [385, 905], [560, 905]]);
  tri(); ctx.fillStyle = 'rgba(190,230,250,.55)'; ctx.fill();
  ctx.save(); tri(); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.5)'; path(ctx, [[470, 600], [430, 905], [385, 905]]); ctx.fill();
  const rg = ctx.createLinearGradient(430, 0, 560, 0);
  rg.addColorStop(0, 'rgba(224,57,47,.35)'); rg.addColorStop(.5, 'rgba(255,210,58,.35)'); rg.addColorStop(1, 'rgba(47,143,208,.4)');
  ctx.fillStyle = rg; ctx.fillRect(380, 590, 190, 330);
  ctx.restore();
  tri(); fillStroke(ctx, null, 8);
  // kipas warna + label
  const fan = clamp((prog - .32) / .55);
  if (fan > 0) {
    cols.forEach(([name, col], i) => {
      const k = clamp(fan * 1.5 - i * .09);
      if (k <= 0) return;
      const y0 = 745 + (i - 2.5) * 17, y1 = 520 + i * 108;
      const ex = lerp(520, 800, easeOut(k)), ey = lerp(y0, y1, easeOut(k));
      ctx.save(); ctx.globalAlpha = .92;
      path(ctx, [[515, y0 - 13], [ex, ey - 30], [ex, ey + 30], [515, y0 + 13]]);
      ctx.fillStyle = col; ctx.fill();
      ctx.restore();
      if (k > .85) {
        ctx.save(); ctx.globalAlpha = clamp((k - .85) * 6);
        text(ctx, name, 818, ey + 2, 42, col, INK, 8, 'Poppins', 700, 'left');
        ctx.restore();
      }
    });
  }
  sparkle(ctx, 470, 565, 24, .8); sparkle(ctx, 330, 640, 18, .7);
}
// busur bumi + lapisan atmosfer (cross-section sederhana tapi akurat arah/jarak)
// pusat bumi di bawah panel; permukaan = busur atas lingkaran besar
const EARTH = { cx: 540, cy: 2180, r: 985, atmo: 205 };
function earthArc(ctx, skyCol) {
  const { cx, cy, r, atmo } = EARTH;
  // lapisan atmosfer: pita biru tembus pandang di atas permukaan
  ctx.beginPath(); ctx.arc(cx, cy, r + atmo, Math.PI, TAU); ctx.arc(cx, cy, r, TAU, Math.PI, true); ctx.closePath();
  ctx.fillStyle = skyCol; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r + atmo, Math.PI * 1.02, Math.PI * 1.98);
  ctx.strokeStyle = 'rgba(120,200,255,.85)'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.stroke(); ctx.setLineDash([]);
  // permukaan bumi: daratan hijau + laut
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, TAU); ctx.closePath();
  const g = ctx.createLinearGradient(0, cy - r, 0, cy - r + 420);
  g.addColorStop(0, '#69b854'); g.addColorStop(.4, '#4c8a44'); g.addColorStop(1, '#2e5e3a');
  ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, TAU);
  ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
  // pohon + rumah kecil di permukaan (skala penanda pengamat)
  const R = rng(53);
  for (let i = 0; i < 14; i++) {
    const a = -Math.PI / 2 + (R() - .5) * 1.5;
    const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
    if (px < 90 || px > 990) continue;
    ctx.save(); ctx.translate(px, py); ctx.rotate(a + Math.PI / 2);
    rrect(ctx, -5, -34, 10, 34, 4); fillStroke(ctx, '#7a4a28', 3);
    circle(ctx, 0, -52, 26); fillStroke(ctx, '#3f8a44', 4);
    ctx.restore();
  }
}
function surfPoint(deg) { // titik di permukaan, deg dari vertikal (positif = kanan)
  const a = -Math.PI / 2 + deg * Math.PI / 180;
  return [EARTH.cx + Math.cos(a) * EARTH.r, EARTH.cy + Math.sin(a) * EARTH.r];
}
// titik biru tersebar menyimpang dari segmen cahaya (hamburan)
function scatterDots(ctx, x0, y0, x1, y1, t, n, spread, prog, seed = 11) {
  const R = rng(seed);
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  for (let i = 0; i < n; i++) {
    const u = .08 + .88 * R();
    const side = R() < .5 ? -1 : 1;
    const k = (t * .55 + R()) % 1;
    const d = (24 + R() * spread) * k;
    const px = x0 + dx * u + nx * side * d + Math.sin(t * 3 + i * 2.3) * 6;
    const py = y0 + dy * u + ny * side * d - k * 26;
    const a = clamp(prog * 2) * (1 - k) * .95;
    if (a <= 0) continue;
    ctx.save(); ctx.globalAlpha = a;
    circle(ctx, px, py, 11 + R() * 9); fillStroke(ctx, i % 4 ? '#3fa9e0' : '#7a4bc4', 3.5);
    ctx.restore();
  }
}
// berkas cahaya bergradasi warna sepanjang segmen (putih -> oranye)
function lightBeam(ctx, x0, y0, x1, y1, w, c0, c1, prog = 1) {
  const ex = lerp(x0, x1, prog), ey = lerp(y0, y1, prog);
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, c0); g.addColorStop(.55, c1); g.addColorStop(1, c1);
  for (const [ww, aa] of [[w * 2.6, .16], [w * 1.5, .3], [w, .95]]) {
    ctx.globalAlpha = aa;
    path(ctx, [[x0 + nx * ww / 2, y0 + ny * ww / 2], [ex + nx * ww / 2, ey + ny * ww / 2],
               [ex - nx * ww / 2, ey - ny * ww / 2], [x0 - nx * ww / 2, y0 - ny * ww / 2]]);
    ctx.fillStyle = g; ctx.fill();
  }
  ctx.restore();
  // panah arah di ujung berkas
  if (prog > .92) {
    const a = Math.atan2(dy, dx);
    ctx.save(); ctx.translate(x1, y1); ctx.rotate(a);
    path(ctx, [[26, 0], [-16, -19], [-16, 19]]); fillStroke(ctx, '#ffb347', 5);
    ctx.restore();
  }
}
// cross-section SORE: matahari rendah, berkas miring panjang menembus atmosfer
// mode 'path' = tunjukkan jarak panjang; mode 'scatter' = biru tersebar, sisa oranye
function atmoSore(ctx, t, prog, mode) {
  earthArc(ctx, 'rgba(90,160,230,.30)');
  const sun = [168, 688], eye = [858, 1168];
  sunFace(ctx, sun[0], sun[1], 92, t, 'awake');
  const beamP = clamp(prog * 1.6);
  if (mode === 'path') {
    lightBeam(ctx, sun[0] + 70, sun[1] + 26, eye[0] - 42, eye[1] - 8, 30,
      'rgba(255,252,235,1)', 'rgba(255,190,90,1)', beamP);
    // garis ukur jarak di bawah berkas
    if (prog > .45) {
      const k = clamp((prog - .45) * 2.4);
      ctx.save(); ctx.globalAlpha = k;
      line(ctx, 312, 798, 722, 1208, 7, '#ffd23a');
      for (const [px, py, a] of [[312, 798, 2.6], [722, 1208, -.54]]) {
        ctx.save(); ctx.translate(px, py); ctx.rotate(a);
        path(ctx, [[24, 0], [-14, -16], [-14, 16]]); fillStroke(ctx, '#ffd23a', 4);
        ctx.restore();
      }
      ctx.restore();
    }
  } else {
    // berkas berubah putih -> oranye-merah; biru beterbangan menyimpang
    lightBeam(ctx, sun[0] + 70, sun[1] + 26, eye[0] - 42, eye[1] - 8, 34,
      'rgba(255,252,235,1)', 'rgba(255,92,26,1)', 1);
    scatterDots(ctx, 300, 762, 790, 1130, t, 48, 235, prog, 11);
    if (prog > .55) { // pijar oranye di mata
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp((prog - .55) * 2) * .8;
      const g = ctx.createRadialGradient(eye[0], eye[1], 6, eye[0], eye[1], 150);
      g.addColorStop(0, 'rgba(255,170,70,.9)'); g.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = g; ctx.fillRect(eye[0] - 160, eye[1] - 160, 320, 320);
      ctx.restore();
    }
  }
  eyeIcon(ctx, eye[0], eye[1], 56, [-1, -.25]);
  // label lapisan atmosfer menunjuk pita biru
  if (prog > .3) {
    ctx.save(); ctx.globalAlpha = clamp((prog - .3) * 3);
    drawArrow(ctx, 655, 838, 612, 952, '#3fa9e0', 13);
    ctx.restore();
  }
}
// cross-section SIANG: matahari di atas, berkas pendek tegak, biru tersebar segala arah
function atmoSiang(ctx, t, prog) {
  earthArc(ctx, 'rgba(80,170,245,.42)');
  const sun = [540, 612], eye = [540, 1128];
  sunFace(ctx, sun[0], sun[1], 92, t, 'awake');
  lightBeam(ctx, sun[0], sun[1] + 105, eye[0], eye[1] - 48, 25,
    'rgba(255,252,235,1)', 'rgba(255,240,200,1)', clamp(prog * 1.8));
  // biru tersebar ke segala arah di dalam lapisan
  scatterDots(ctx, 470, 800, 610, 1080, t, 30, 300, prog, 23);
  scatterDots(ctx, 610, 800, 470, 1080, t + .7, 22, 300, prog, 29);
  eyeIcon(ctx, eye[0], eye[1], 56, [0, -1]);
  if (prog > .3) {
    ctx.save(); ctx.globalAlpha = clamp((prog - .3) * 3);
    drawArrow(ctx, 838, 838, 800, 952, '#3fa9e0', 13);
    ctx.restore();
  }
}
// titik biru kecil "ketinggalan" bawa koper, melambai
function blueStraggler(ctx, x, y, s, t, seed = 1) {
  const bob = Math.abs(Math.sin(t * 5 + seed * 2)) * s * .14;
  ctx.save(); ctx.translate(x, y - bob);
  ellipse(ctx, 0, bob + s * .52, s * .5, s * .13); ctx.fillStyle = 'rgba(40,20,30,.25)'; ctx.fill();
  circle(ctx, 0, 0, s * .52); fillStroke(ctx, '#3fa9e0', s * .07);
  circle(ctx, -s * .16, -s * .2, s * .15); ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fill();
  for (const sd of [-1, 1]) {
    circle(ctx, sd * s * .17, -s * .05, s * .085); ctx.fillStyle = '#fff'; ctx.fill();
    circle(ctx, sd * s * .17 + s * .03, -s * .05, s * .04); ctx.fillStyle = INK; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, s * .2, s * .14, Math.PI * 1.12, Math.PI * 1.88);
  ctx.lineWidth = s * .06; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke();
  // tangan melambai
  const wa = Math.sin(t * 9 + seed * 3) * .5;
  line(ctx, s * .48, -s * .1, s * (.78 + wa * .18), -s * (.52 - Math.abs(wa) * .1), s * .11, INK);
  circle(ctx, s * (.78 + wa * .18), -s * (.52 - Math.abs(wa) * .1), s * .1); ctx.fillStyle = '#3fa9e0'; ctx.fill();
  // koper kecil
  rrect(ctx, -s * .95, s * .08, s * .52, s * .42, s * .08); fillStroke(ctx, '#a06a38', s * .06);
  line(ctx, -s * .69, s * .08, -s * .69, -s * .1, s * .07, INK);
  ctx.restore();
}
