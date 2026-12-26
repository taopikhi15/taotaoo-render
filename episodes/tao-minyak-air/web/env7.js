// ---------- props episode minyak-air ----------
// botol kaca minyak+air: x,y = tengah dasar botol; s = tinggi botol
// o.sep 0=tercampur keruh, 1=lapis pisah jelas; o.rot putaran; o.drop 0..1 tetes pewarna turun; o.rise 0..1 butir minyak naik
function drawOilBottle(ctx, x, y, s, o = {}) {
  const sep = o.sep != null ? o.sep : 1, t = o.t || 0;
  const bw = s * .44, neckW = s * .26, bodyTop = y - s * .74, topY = y - s;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.translate(-x, -y);
  ellipse(ctx, x, y + 14, bw * .62, 22); ctx.fillStyle = 'rgba(40,20,30,.2)'; ctx.fill();
  const bottlePath = () => {
    ctx.beginPath();
    ctx.moveTo(x - neckW / 2, topY + s * .07);
    ctx.lineTo(x - neckW / 2, bodyTop + s * .1);
    ctx.quadraticCurveTo(x - neckW / 2, bodyTop + s * .02, x - bw / 2, bodyTop + s * .1);
    ctx.lineTo(x - bw / 2, y - 26);
    ctx.quadraticCurveTo(x - bw / 2, y, x - bw / 2 + 26, y);
    ctx.lineTo(x + bw / 2 - 26, y);
    ctx.quadraticCurveTo(x + bw / 2, y, x + bw / 2, y - 26);
    ctx.lineTo(x + bw / 2, bodyTop + s * .1);
    ctx.quadraticCurveTo(x + neckW / 2, bodyTop + s * .02, x + neckW / 2, bodyTop + s * .1);
    ctx.lineTo(x + neckW / 2, topY + s * .07);
    ctx.closePath();
  };
  const liqTop = topY + s * .15, liqBot = y - 8, liqH = liqBot - liqTop;
  const iface = liqBot - liqH * .55; // batas air (bawah) / minyak (atas)
  ctx.save(); bottlePath(); ctx.clip();
  // air bawah biru
  ctx.fillStyle = '#3f9be0'; ctx.fillRect(x - bw / 2, iface, bw, liqBot - iface);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(x - bw / 2, iface, bw * .3, liqBot - iface);
  // minyak atas kuning
  ctx.fillStyle = '#f7c948'; ctx.fillRect(x - bw / 2, liqTop, bw, iface - liqTop);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x - bw / 2, liqTop, bw * .3, iface - liqTop);
  // gelombang batas lapis
  ctx.beginPath();
  for (let px = -bw / 2; px <= bw / 2; px += 12) {
    const wy = iface + Math.sin(px * .05 + t * 3) * 5 * (1 - sep * .6);
    px === -bw / 2 ? ctx.moveTo(x + px, wy) : ctx.lineTo(x + px, wy);
  }
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 5; ctx.stroke();
  // tercampur: butir minyak kuning menyebar di air + butir air di minyak (hilang saat sep->1)
  if (sep < .98) {
    const R = rng(7);
    for (let i = 0; i < 46; i++) {
      const bx = x - bw / 2 + 24 + R() * (bw - 48), by = liqTop + R() * liqH;
      const inOil = by < iface;
      ctx.globalAlpha = (1 - sep) * .85;
      circle(ctx, bx, by, 7 + R() * 15);
      ctx.fillStyle = inOil ? '#bfe3f7' : '#f7c948'; ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // butir minyak naik bergabung ke lapis atas
  if (o.rise != null && o.rise > 0 && o.rise < 1) {
    const R = rng(11);
    for (let i = 0; i < 16; i++) {
      const bx = x - bw / 2 + 36 + R() * (bw - 72);
      const p = clamp(o.rise * 1.3 - R() * .3);
      const by = lerp(liqBot - 30, iface + 16, easeOut(p));
      circle(ctx, bx + Math.sin(t * 4 + i * 2) * 6, by, 10 + (i % 4) * 4);
      ctx.fillStyle = 'rgba(247,201,72,.92)'; ctx.fill();
      ctx.strokeStyle = 'rgba(180,120,20,.5)'; ctx.lineWidth = 3; ctx.stroke();
    }
  }
  // tetes pewarna merah turun melewati minyak, menyebar di air
  if (o.drop != null && o.drop > 0) {
    const p = clamp(o.drop);
    const dy = lerp(liqTop + 26, liqBot - liqH * .22, easeIn(p));
    if (p < .92) {
      ctx.beginPath();
      ctx.moveTo(x, dy - 34);
      ctx.quadraticCurveTo(x + 20, dy - 2, x + 15, dy + 12);
      ctx.quadraticCurveTo(x, dy + 26, x - 15, dy + 12);
      ctx.quadraticCurveTo(x - 20, dy - 2, x, dy - 34);
      fillStroke(ctx, '#e0392f', 4);
    }
    if (dy > iface) {
      const spread = clamp((dy - iface) / (liqH * .3));
      ctx.save(); ctx.globalAlpha = .5 * spread;
      ellipse(ctx, x, iface + (liqBot - iface) * .45, bw * .34 * spread + 20, liqH * .2 * spread + 12);
      ctx.fillStyle = '#e0392f'; ctx.fill(); ctx.restore();
    }
  }
  // kilau kaca
  ctx.fillStyle = 'rgba(255,255,255,.4)';
  path(ctx, [[x - bw * .34, bodyTop + s * .1], [x - bw * .2, bodyTop + s * .1], [x - bw * .3, y - s * .12], [x - bw * .4, y - s * .12]]);
  ctx.fill();
  ctx.restore();
  bottlePath(); ctx.strokeStyle = '#221c22'; ctx.lineWidth = 8; ctx.stroke();
  // tutup botol merah
  rrect(ctx, x - neckW / 2 - 8, topY, neckW + 16, s * .085, 10); fillStroke(ctx, '#e0392f', 6);
  ctx.restore();
}
function drawPipette(ctx, x, y, s, rot = .5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  rrect(ctx, -s * .07, -s * .5, s * .14, s * .72, s * .06); fillStroke(ctx, 'rgba(220,240,250,.95)', 5);
  ctx.save(); rrect(ctx, -s * .07, -s * .5, s * .14, s * .72, s * .06); ctx.clip();
  ctx.fillStyle = '#e0392f'; ctx.fillRect(-s * .07, -s * .1, s * .14, s * .32); ctx.restore();
  path(ctx, [[-s * .07, s * .22], [s * .07, s * .22], [0, s * .5]]); fillStroke(ctx, 'rgba(220,240,250,.95)', 5);
  ellipse(ctx, 0, -s * .58, s * .13, s * .11); fillStroke(ctx, '#e0392f', 5);
  ctx.restore();
}
