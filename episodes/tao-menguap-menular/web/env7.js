// ---------- Taotaoo menguap menular: prop khusus episode ----------
// mulut menguap besar di atas wajah tokoh (x,y = posisi kaki tokoh, s = skala tokoh)
// k 0..1 bukaan mulut; mustache=true menggambar ulang kumis Pak Darman di atasnya
function yawnMouth(ctx, x, y, s, k, mustache = false) {
  if (k <= 0.02) return;
  const mx = x, my = y - .665 * s;
  const rx = .052 * s * (0.35 + 0.65 * k), ry = .078 * s * k;
  ellipse(ctx, mx, my, rx, Math.max(ry, 4));
  fillStroke(ctx, '#5a1e24', Math.max(4, .012 * s));
  if (k > .45) { // lidah
    ctx.save();
    ellipse(ctx, mx, my, rx, Math.max(ry, 4)); ctx.clip();
    ellipse(ctx, mx, my + ry * .62, rx * .62, ry * .42);
    ctx.fillStyle = '#e8738a'; ctx.fill();
    ctx.restore();
  }
  if (mustache) {
    const ty = y - .71 * s;
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(mx, ty - .012 * s);
      ctx.quadraticCurveTo(mx + sd * .07 * s, ty - .028 * s, mx + sd * .105 * s, ty + .008 * s);
      ctx.quadraticCurveTo(mx + sd * .07 * s, ty + .032 * s, mx, ty + .018 * s); ctx.closePath();
      fillStroke(ctx, '#232025', Math.max(3, .01 * s));
    }
  }
}
// cincin "gelombang menguap" menyebar dari mulut
function yawnRings(ctx, x, y, t, k = 1, col = 'rgba(140,210,255,') {
  if (k <= 0) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const p = (t * .55 + i / 3) % 1;
    ctx.globalAlpha = k * (1 - p) * .8;
    ctx.strokeStyle = col + '1)'; ctx.lineWidth = 10 - p * 5;
    ctx.beginPath(); ctx.arc(x, y, 55 + p * 165, -0.9, 0.9); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 55 + p * 165, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke();
  }
  ctx.restore();
}
// huruf Z melayang (ngantuk)
function floatZ(ctx, x, y, t, n = 3, col = '#bfe3ff') {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const k = (t * .4 + i / n) % 1;
    ctx.globalAlpha = .9 * (1 - k * .75);
    text(ctx, 'Z', x + k * 70 + Math.sin(t * 2 + i * 2) * 10, y - k * 150, 44 + k * 40, col, INK, 7);
  }
  ctx.restore();
}
// gelembung oksigen O2
function o2Bubble(ctx, x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  const bob = Math.sin(t * 2.2 + x * .01) * 8;
  circle(ctx, x, y + bob, r);
  ctx.fillStyle = 'rgba(160,225,255,.55)'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(60,140,200,.85)'; ctx.stroke();
  circle(ctx, x - r * .35, y + bob - r * .35, r * .22); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill();
  text(ctx, 'O2', x, y + bob + 2, r * .72, '#1d5f8a', INK, 0);
  ctx.restore();
}
// tanda silang merah besar (mitos dicoret)
function crossOut(ctx, x, y, r, k) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.6); ctx.lineCap = 'round';
  const e = easeOut(clamp(k));
  line(ctx, x - r, y - r, x - r + 2 * r * e, y - r + 2 * r * e, 20, '#e0392f');
  if (k > .45) {
    const e2 = easeOut(clamp((k - .45) / .55));
    line(ctx, x + r, y - r, x + r - 2 * r * e2, y - r + 2 * r * e2, 20, '#e0392f');
  }
  ctx.restore();
}
// otak kartun dengan titik neuron menyala (sistem cermin), pulse 0..1
function drawBrain(ctx, x, y, s, t, pulse = 1) {
  ctx.save(); ctx.translate(x, y);
  const bumps = [[-.62, .18, .42], [-.45, -.28, .5], [.05, -.48, .56], [.55, -.3, .5], [.68, .2, .4], [.2, .34, .48], [-.3, .36, .46]];
  // outline luar saja: lingkaran tinta membesar di belakang, lalu isi pink di atasnya
  bumps.forEach(([bx, by, br]) => { circle(ctx, bx * s, by * s, br * s + Math.max(5, s * .04)); ctx.fillStyle = INK; ctx.fill(); });
  bumps.forEach(([bx, by, br]) => { circle(ctx, bx * s, by * s, br * s); ctx.fillStyle = '#f2a7bb'; ctx.fill(); });
  ctx.save();
  ctx.beginPath();
  bumps.forEach(([bx, by, br]) => { ctx.moveTo((bx + br) * s, by * s); ctx.arc(bx * s, by * s, br * s, 0, TAU); });
  ctx.clip();
  ctx.fillStyle = 'rgba(190,80,120,.16)'; ctx.fillRect(s * .45, -s, s, 2 * s);
  // lipatan otak
  ctx.strokeStyle = 'rgba(150,60,95,.65)'; ctx.lineWidth = Math.max(4, s * .035); ctx.lineCap = 'round';
  const folds = [[-.55, -.1, -.2, -.35], [-.1, .15, .25, -.15], [.35, .3, .6, .05], [-.45, .35, -.05, .45], [.05, -.55, .4, -.4]];
  folds.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath(); ctx.moveTo(x1 * s, y1 * s);
    ctx.quadraticCurveTo(((x1 + x2) / 2) * s, ((y1 + y2) / 2 - .18) * s, x2 * s, y2 * s); ctx.stroke();
  });
  ctx.restore();
  // neuron menyala bergantian (mirror)
  const nodes = [[-.45, -.2], [0, -.4], [.48, -.22], [-.2, .22], [.3, .18]];
  nodes.forEach(([nx, ny], i) => {
    const on = .5 + .5 * Math.sin(t * 4.2 - i * 1.25);
    const r = s * (.07 + .05 * on * pulse);
    circle(ctx, nx * s, ny * s, r * 1.9); ctx.fillStyle = `rgba(255,210,58,${.22 * on * pulse})`; ctx.fill();
    circle(ctx, nx * s, ny * s, r); fillStroke(ctx, on > .55 ? '#ffd23a' : '#ffe9a8', Math.max(3, s * .02));
  });
  // garis penghubung antar neuron
  ctx.strokeStyle = `rgba(255,180,46,${.55 * pulse})`; ctx.lineWidth = Math.max(3, s * .025);
  ctx.beginPath();
  nodes.forEach(([nx, ny], i) => { if (i === 0) ctx.moveTo(nx * s, ny * s); else ctx.lineTo(nx * s, ny * s); });
  ctx.stroke();
  ctx.restore();
}
// hati empati berdenyut
function drawHeart(ctx, x, y, s, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  const beat = 1 + Math.max(0, Math.sin(t * 4.4)) * .1;
  ctx.scale(beat, beat);
  ctx.beginPath();
  ctx.moveTo(0, s * .72);
  ctx.bezierCurveTo(-s * 1.15, -s * .05, -s * .72, -s * .95, 0, -s * .38);
  ctx.bezierCurveTo(s * .72, -s * .95, s * 1.15, -s * .05, 0, s * .72);
  ctx.closePath();
  fillStroke(ctx, '#f2607e', Math.max(5, s * .09));
  ellipse(ctx, -s * .34, -s * .34, s * .2, s * .12, -.5);
  ctx.fillStyle = 'rgba(255,255,255,.65)'; ctx.fill();
  ctx.restore();
}
// kaca pembesar (ilmuwan masih meneliti)
function drawMagnifier(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * .07 - .12);
  line(ctx, r * .62, r * .62, r * 1.45, r * 1.45, r * .34, '#8a5a2b');
  line(ctx, r * .62, r * .62, r * 1.45, r * 1.45, r * .2, '#b07a3e');
  circle(ctx, 0, 0, r);
  ctx.fillStyle = 'rgba(190,235,255,.4)'; ctx.fill();
  ctx.lineWidth = r * .16; ctx.strokeStyle = '#3a6ea8'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * .78, Math.PI * 1.05, Math.PI * 1.45);
  ctx.lineWidth = r * .12; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
  ctx.restore();
}
// kepala anjing kartun menguap (k bukaan mulut)
function drawDogHead(ctx, x, y, s, k, t) {
  ctx.save(); ctx.translate(x, y);
  // telinga terkulai
  for (const sd of [-1, 1]) {
    ellipse(ctx, sd * s * .88, s * .08, s * .32, s * .66, sd * .3);
    fillStroke(ctx, '#8a5a2b', Math.max(5, s * .05));
  }
  circle(ctx, 0, 0, s); fillStroke(ctx, '#d9a05b', Math.max(5, s * .055));
  ellipse(ctx, -s * .42, -s * .55, s * .34, s * .22, -.4);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  // mata merem saat menguap
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(5, s * .055); ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sd * s * .38, -s * .28, s * .17, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  // moncong + hidung
  ellipse(ctx, 0, s * .34, s * .52, s * .4); fillStroke(ctx, '#f3ddba', Math.max(5, s * .045));
  ellipse(ctx, 0, s * .1, s * .2, s * .14); fillStroke(ctx, '#33242a', Math.max(4, s * .035));
  if (k > .03) { // mulut menguap + lidah
    ellipse(ctx, 0, s * (.34 + .3 * k), s * .3 * (0.4 + 0.6 * k), s * .34 * k);
    fillStroke(ctx, '#5a1e24', Math.max(4, s * .04));
    if (k > .5) {
      ctx.save();
      ellipse(ctx, 0, s * (.34 + .3 * k), s * .3 * (0.4 + 0.6 * k), s * .34 * k); ctx.clip();
      ellipse(ctx, 0, s * (.34 + .52 * k), s * .17, s * .16 * k);
      ctx.fillStyle = '#e8738a'; ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
}
// kepala simpanse kartun menguap (k bukaan mulut)
function drawChimpHead(ctx, x, y, s, k, t) {
  ctx.save(); ctx.translate(x, y);
  for (const sd of [-1, 1]) { // telinga besar
    circle(ctx, sd * s * .95, -s * .05, s * .34); fillStroke(ctx, '#6b4a35', Math.max(5, s * .05));
    circle(ctx, sd * s * .95, -s * .05, s * .18); ctx.fillStyle = '#e8c39a'; ctx.fill();
  }
  circle(ctx, 0, 0, s); fillStroke(ctx, '#6b4a35', Math.max(5, s * .055));
  // wajah krem
  ellipse(ctx, 0, s * .08, s * .74, s * .8); fillStroke(ctx, '#e8c39a', Math.max(4, s * .04));
  ellipse(ctx, 0, -s * .42, s * .52, s * .3); ctx.fillStyle = '#e8c39a'; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = Math.max(5, s * .055); ctx.lineCap = 'round';
  for (const sd of [-1, 1]) { // mata merem
    ctx.beginPath(); ctx.arc(sd * s * .34, -s * .3, s * .16, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  for (const sd of [-1, 1]) { // lubang hidung
    ellipse(ctx, sd * s * .13, s * .08, s * .055, s * .075); ctx.fillStyle = '#8a6248'; ctx.fill();
  }
  if (k > .03) {
    ellipse(ctx, 0, s * (.34 + .26 * k), s * .34 * (0.4 + 0.6 * k), s * .36 * k);
    fillStroke(ctx, '#5a1e24', Math.max(4, s * .04));
    if (k > .5) { // gigi atas
      ctx.save();
      ellipse(ctx, 0, s * (.34 + .26 * k), s * .34 * (0.4 + 0.6 * k), s * .36 * k); ctx.clip();
      ctx.fillStyle = '#fff';
      ctx.fillRect(-s * .3, s * (.34 + .26 * k) - s * .36 * k, s * .6, s * .16 * k);
      ellipse(ctx, 0, s * (.34 + .5 * k), s * .19, s * .15 * k);
      ctx.fillStyle = '#e8738a'; ctx.fill(); ctx.restore();
    }
  } else {
    ctx.beginPath(); ctx.arc(0, s * .34, s * .3, Math.PI * .15, Math.PI * .85); ctx.stroke();
  }
  ctx.restore();
}
// panah rantai melengkung antar titik (menguap berantai)
function chainArrow(ctx, x1, y1, x2, y2, lift, k, col = '#ffd23a') {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5);
  const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - lift;
  const e = easeOut(clamp(k));
  ctx.strokeStyle = col; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.setLineDash([26, 20]);
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(mx, my, lerp(x1, x2, e), lerp(y1, y2, e) - Math.sin(e * Math.PI) * lift * .55);
  ctx.stroke(); ctx.setLineDash([]);
  if (e > .92) { // kepala panah
    const ang = Math.atan2(y2 - my, x2 - mx);
    ctx.save(); ctx.translate(x2, y2); ctx.rotate(ang);
    path(ctx, [[26, 0], [-16, -17], [-16, 17]]);
    fillStroke(ctx, col, 5);
    ctx.restore();
  }
  ctx.restore();
}
