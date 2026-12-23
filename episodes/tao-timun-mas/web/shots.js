// ---------- Taotaoo: Timun Mas versi 45 detik (dongeng mini) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 50.5 dtk, 60fps (lib.js)
const S = [0.15, 3.9, 10.0, 14.9, 21.4, 25.2, 28.7, 32.8, 37.0, 41.7, 46.4];
const TOTAL = 50.5;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const TIMUN = { cols: ['#1f9d74', '#1f9d74'], hat: 'bun', skin: '#e8b07d', belt: false, dress: '#1f9d74' };
const IBU = { cols: ['#c94f7c', '#c94f7c'], hat: 'bun', skin: '#e0a878', belt: false, dress: '#c94f7c' };
const RAKSASA = { cols: ['#6b4a8f', '#6b4a8f'], hat: 'bandana', hatCol: '#7a2e8f', dotCol: '#ffd23a', skin: '#c98a5a', belt: false, shorts: '#33263f' };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const walkLegs = (t, sp = 5.2, amp = .3) => ({
  L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12],
});
const runArms = t => ({ L: [.55 + Math.sin(t * 8.5) * .55, -.7], R: [.55 - Math.sin(t * 8.5) * .55, -.7] });
function dust(ctx, x, y, t, n = 5) {
  for (let i = 0; i < n; i++) {
    const ph = (t * 1.6 + i / n) % 1;
    puff(ctx, x - ph * 130, y - ph * 36, 20 + ph * 34, t, '#e8dcc0', i + 3, .55 * (1 - ph));
  }
}
function heart(ctx, x, y, s, a) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(0, 34);
  ctx.bezierCurveTo(-52, -6, -34, -48, 0, -22);
  ctx.bezierCurveTo(34, -48, 52, -6, 0, 34); ctx.closePath();
  fillStroke(ctx, '#ff5a7a', 6); ctx.restore();
}

const SHOTS = [];
// 1 — HOOK narator: Tao nanya, Pak Darman siap cerita, timun emas melayang
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .02);
  dongengBG(ctx, t, cam);
  drawGoldenCucumber(ctx, 545, 760 + Math.sin(t * 2.2) * 14, .62, 0, t);
  drawStick(ctx, C(TAO, {
    x: 255, y: 1800, s: 640, bob: Math.abs(Math.sin(t * 3.2)) * .008, lean: .05, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.58, -.78], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.8, -.5], mouth: 'grin', browUp: 1, blink: blinkAt(t, [2.2]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 845, y: 1800, s: 640, flip: -1, bob: Math.sin(t * 2.4) * .005, lean: -.04,
    arms: lt > 2.6
      ? { L: [2.35 + Math.sin(t * 7) * .22, .3], R: POSE.hips.arms.R }
      : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.7, -.3], mouth: lt > 2.6 ? 'grin' : 'smile', browUp: .8 },
  }));
  drawCat(ctx, 545, 1810, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.8] });
  const k = clamp((lt - .35) / .5) * clamp((3.55 - lt) / .4);
  fitText(ctx, 'TIMUN MAS', 540, 272, 118, '#ffd23a', 820, k);
  fitText(ctx, 'VERSI 45 DETIK?!', 540, 398, 82, '#fff', 820, k);
} });
// 2 — ibu membelah timun emas, bayi mungil muncul lalu Timun Mas kecil melambai
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .014, 1040);
  dongengBG(ctx, t, cam);
  const open = clamp((lt - 2.1) / 1.5);
  drawStick(ctx, C(IBU, {
    x: 245, y: 1800, s: 630, bob: Math.sin(t * 2.6) * .005, lean: .06, headTilt: -.08,
    arms: { L: { ik: [.52, -.62], bend: -1 }, R: { ik: [.6, -.5], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: open > .4 ? 'happy' : 'wide', look: [.85, -.25], mouth: open > .4 ? 'grin' : 'o', browUp: 1 },
    blush: true,
  }));
  drawGoldenCucumber(ctx, 590, 1150, 1.02, easeOut(open), t);
  if (lt > 4.55) {
    const k = clamp((lt - 4.55) / .6);
    drawStick(ctx, C(TIMUN, {
      x: 880, y: 1805, s: 520 * backOut(k), bob: Math.abs(Math.sin(t * 4.4)) * .01, lean: -.04,
      arms: { L: [2.45 + Math.sin(t * 9) * .3, .25], R: [.4, -.2] },
      legs: { L: [.18, -.05], R: [.18, -.05] },
      face: { eyes: 'happy', look: [-.5, -.2], mouth: 'grin', browUp: 1 },
      blush: true,
    }));
    labelTag(ctx, 760, 900, 'halo, Timun Mas!', clamp((lt - 4.8) / .5), '#ffd23a', 52);
  }
  if (lt > 1.1 && lt < 3.4) fitText(ctx, 'timun emas ajaib!', 540, 330, 72, '#ffd23a', 800, clamp((lt - 1.1) / .45) * clamp((3.4 - lt) / .4));
} });
// 3 — raksasa datang menagih janji, ibu+Timun kaget
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .016, 1000);
  dongengBG(ctx, t, cam);
  const rk = clamp(lt / 1.25), rx = lerp(1290, 800, easeOut(rk));
  const stomp = rk < 1 ? Math.abs(Math.sin(t * 5.2)) * .012 : 0;
  if (rk < 1) dust(ctx, rx + 90, 1835, t, 6);
  drawStick(ctx, C(IBU, {
    x: 205, y: 1800, s: 600, bob: Math.sin(t * 3.4) * .006, lean: -.05,
    arms: { L: { ik: [.48, -.58], bend: -1 }, R: { ik: [.55, -.72], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.9, -.7], mouth: 'o', browUp: 1, browAng: .35 },
  }));
  drawStick(ctx, C(TIMUN, {
    x: 405, y: 1805, s: 545, bob: Math.sin(t * 4.2) * .007, lean: -.07, headTilt: .08,
    arms: { L: [1.75, .35], R: [1.75, .35] },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'wide', look: [.85, -.75], mouth: 'o', browUp: 1 },
    blush: true,
  }));
  drawStick(ctx, C(RAKSASA, {
    x: rx, y: 1845, s: 1040, flip: -1, bob: stomp, lean: -.06, headTilt: .07,
    arms: rk < 1
      ? { L: [.5 + Math.sin(t * 5.2) * .4, -.3], R: [.5 - Math.sin(t * 5.2) * .4, -.3] }
      : { L: { ik: [-.62, -.72], bend: 1 }, R: POSE.hips.arms.R },
    legs: rk < 1 ? walkLegs(t, 5.2, .3) : { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'normal', look: [-.8, .45], mouth: 'teeth', browUp: .25, browAng: -.5 },
  }));
  if (lt > 1.5) labelTag(ctx, 610, 300, 'raksasa menagih janji!', clamp((lt - 1.5) / .5), '#ffb03a', 56);
} });
// 4 — ibu memberi 4 bekal, ikon muncul satu-satu, Timun siap lari
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .013, 1030);
  dongengBG(ctx, t, cam);
  drawStick(ctx, C(IBU, {
    x: 225, y: 1800, s: 620, bob: Math.sin(t * 2.6) * .005, lean: .07,
    arms: { L: { ik: [.55, -.6], bend: -1 }, R: { ik: [.62, -.48], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.85, -.1], mouth: 'smile', browUp: .8 },
    blush: true,
  }));
  const ready = clamp((lt - 4.9) / .8);
  drawStick(ctx, C(TIMUN, {
    x: lerp(500, 585, ready), y: 1805, s: 565,
    bob: ready > 0 ? Math.abs(Math.sin(t * 8.5)) * .012 : Math.sin(t * 3) * .006,
    lean: lerp(.03, .16, ready),
    arms: ready > 0 ? runArms(t) : { L: { ik: [-.42, -.55], bend: 1 }, R: { ik: [.42, -.55], bend: -1 } },
    legs: ready > 0 ? walkLegs(t, 8.5, .42) : { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [.7, -.2], mouth: ready > 0 ? 'grin' : 'o', browUp: 1 },
    blush: true,
  }));
  if (ready > 0) dust(ctx, 520, 1830, t, 5);
  // bayangan raksasa mendekat di kanan
  const sh = clamp((lt - 3.4) / 2.4);
  if (sh > 0) drawStick(ctx, C(RAKSASA, {
    x: lerp(1250, 965, sh), y: 1845, s: 1010, flip: -1, alpha: .92,
    bob: Math.abs(Math.sin(t * 4.6)) * .01, lean: -.06,
    arms: { L: [.5 + Math.sin(t * 4.6) * .38, -.3], R: [.5 - Math.sin(t * 4.6) * .38, -.3] },
    legs: walkLegs(t, 4.6, .28),
    face: { eyes: 'normal', look: [-.85, .5], mouth: 'teeth', browAng: -.5 },
  }));
  const kinds = [['biji', 'biji timun', 1.15], ['jarum', 'jarum', 2.05], ['garam', 'garam', 2.85], ['terasi', 'terasi', 3.6]];
  kinds.forEach(([kind, label, at], i) => {
    if (lt < at) return;
    const k = clamp((lt - at) / .45), x = 205 + i * 228, y = 560 + (i % 2) * 36;
    ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); ctx.translate(-x, -y);
    drawBekal(ctx, x, y, kind, .92, t);
    ctx.restore();
    labelTag(ctx, x, y + 138, label, k, '#ffd23a', 46);
  });
  if (lt > 5.15) fitText(ctx, 'LARI, TIMUN MAS!', 500, 300, 76, '#fff', 800, clamp((lt - 5.15) / .45));
} });
// 5 — Timun lempar biji (ladang tumbuh) lalu jarum (bambu mulai tumbuh)
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .018, 1030);
  dongengBG(ctx, t, cam, { house: false });
  const field = clamp((lt - .55) / 1.5), bamboo = clamp((lt - 2.25) / 1.45);
  drawStick(ctx, C(RAKSASA, {
    x: lerp(240, 330, clamp(lt / 3.8)), y: 1845, s: 1020, bob: Math.abs(Math.sin(t * 4.8)) * .011, lean: .08,
    arms: { L: [.55 + Math.sin(t * 4.8) * .42, -.35], R: [.55 - Math.sin(t * 4.8) * .42, -.35] },
    legs: walkLegs(t, 4.8, .3),
    face: { eyes: 'wide', look: [.8, .35], mouth: 'o', browUp: .9, browAng: -.3 },
  }));
  drawCucumberField(ctx, t, field);
  drawBambooForest(ctx, t, bamboo * .72);
  const tx = lerp(760, 900, clamp(lt / 3.8));
  dust(ctx, tx - 60, 1832, t, 5);
  drawStick(ctx, C(TIMUN, {
    x: tx, y: 1805, s: 565, bob: Math.abs(Math.sin(t * 8.5)) * .013, lean: .17, headTilt: -.12,
    arms: (lt > .25 && lt < .95) || (lt > 1.95 && lt < 2.65)
      ? { L: runArms(t).L, R: [2.55, .3] } : runArms(t),
    legs: walkLegs(t, 8.5, .44),
    face: { eyes: 'wide', look: [-.55, -.3], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  if (lt > .3 && lt < 1.5) labelTag(ctx, 560, 760, 'biji timun, tumbuh!', clamp((lt - .3) / .4) * clamp((1.5 - lt) / .35), '#b8f2a0', 52);
  if (lt > 2.0 && lt < 3.55) labelTag(ctx, 560, 700, 'jarum jadi hutan bambu!', clamp((lt - 2.0) / .4) * clamp((3.55 - lt) / .35), '#b8f2a0', 50);
} });
// 6 — raksasa nyangkut di hutan bambu + timun di kepala, Timun lolos
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .016, 1020);
  dongengBG(ctx, t, cam, { house: false });
  const wig = Math.sin(t * 6.5) * .035;
  drawBambooForest(ctx, t, 1);
  drawStick(ctx, C(RAKSASA, {
    x: 430, y: 1845, s: 1030, bob: Math.abs(Math.sin(t * 6.5)) * .008, lean: .05 + wig, headTilt: wig * 2.2,
    arms: { L: [2.15 + Math.sin(t * 6.5) * .4, .35], R: [.65 - Math.sin(t * 6.5) * .45, -.5] },
    legs: walkLegs(t, 6.5, .22),
    face: { eyes: 'spiral', mouth: 'o', browUp: 1, browAng: .4 },
    t,
  }));
  drawCucumberField(ctx, t, .85);
  drawCucumberOne(ctx, 430, 905 + Math.sin(t * 6.5) * 10, 1.05, .5 + wig * 3);
  const tx = lerp(845, 935, clamp(lt / 3.5));
  dust(ctx, tx - 55, 1832, t, 4);
  drawStick(ctx, C(TIMUN, {
    x: tx, y: 1805, s: 560, bob: Math.abs(Math.sin(t * 8.5)) * .013, lean: .15,
    arms: { L: [2.4 + Math.sin(t * 9) * .3, .25], R: runArms(t).R },
    legs: walkLegs(t, 8.5, .42),
    face: { eyes: 'happy', look: [-.6, -.3], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  if (lt > .7) labelTag(ctx, 500, 330, 'nyangkut di bambu!', clamp((lt - .7) / .5), '#ffb03a', 56);
} });
// 7 — garam jadi danau (raksasa berenang), terasi jadi lumpur di depannya
SHOTS.push({ start: S[6], end: S[7], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .016, 1040);
  dongengBG(ctx, t, cam, { house: false });
  const lake = clamp((lt - .45) / 1.35), mud = clamp((lt - 2.15) / 1.4);
  drawSaltLake(ctx, t, lake);
  const swimY = 1845 - lake * 150 + Math.sin(t * 3.4) * 14;
  drawStick(ctx, C(RAKSASA, {
    x: lerp(300, 470, clamp(lt / 4.1)), y: swimY, s: 1010, lean: .1, headTilt: -.06,
    arms: { L: [1.9 + Math.sin(t * 5.4) * .65, .4], R: [1.9 - Math.sin(t * 5.4) * .65, .4] },
    legs: walkLegs(t, 5.4, .34),
    face: { eyes: 'wide', look: [.8, .2], mouth: 'o', browUp: 1 },
  }));
  // riak + cipratan di badan raksasa
  if (lake > .4) for (let i = 0; i < 6; i++) {
    const a = t * 2.6 + i * 1.05;
    ellipse(ctx, 470 + Math.cos(a) * 210, 1668 + Math.sin(a * 1.4) * 22, 44, 13);
    ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
  }
  drawTerasiMud(ctx, t, mud);
  const tx = lerp(865, 945, clamp(lt / 4.1));
  drawStick(ctx, C(TIMUN, {
    x: tx, y: 1795, s: 555, bob: Math.abs(Math.sin(t * 8.5)) * .012, lean: .14, headTilt: -.1,
    arms: (lt > .2 && lt < .9) || (lt > 1.9 && lt < 2.6)
      ? { L: runArms(t).L, R: [2.55, .3] } : runArms(t),
    legs: walkLegs(t, 8.5, .42),
    face: { eyes: 'wide', look: [-.6, -.2], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  if (lt > .35 && lt < 1.75) labelTag(ctx, 500, 760, 'garam jadi danau!', clamp((lt - .35) / .4) * clamp((1.75 - lt) / .35), '#bfe3ff', 54);
  if (lt > 2.15 && lt < 3.8) labelTag(ctx, 560, 700, 'terasi jadi lumpur!', clamp((lt - 2.15) / .4) * clamp((3.8 - lt) / .35), '#ffb03a', 54);
} });
// 8 — raksasa tenggelam perlahan di lumpur terasi, dadah ramah (tanpa gore)
SHOTS.push({ start: S[7], end: S[8], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .018, 1050);
  dongengBG(ctx, t, cam, { house: false });
  drawSaltLake(ctx, t, .55);
  const sink = clamp((lt - .5) / 3.4);
  const ry = 1845 + easeOut(sink) * 430;
  drawStick(ctx, C(RAKSASA, {
    x: 560, y: ry, s: 1020, lean: Math.sin(t * 2.2) * .04 * (1 - sink), headTilt: Math.sin(t * 2.2) * .07,
    arms: sink > .55
      ? { L: [.5, -.3], R: [2.55 + Math.sin(t * 6) * .35, .3] }
      : { L: [2.1 + Math.sin(t * 5.6) * .5, .35], R: [2.1 - Math.sin(t * 5.6) * .5, .35] },
    legs: walkLegs(t, 5.6, .3),
    face: sink > .55
      ? { eyes: 'happy', look: [.7, -.2], mouth: 'smile', browUp: .7 }
      : { eyes: 'wide', look: [.6, .5], mouth: 'o', browUp: 1 },
  }));
  drawTerasiMud(ctx, t, 1);
  // tanah menutup kaki raksasa di bawah permukaan lumpur
  ctx.fillStyle = '#d9b878'; ctx.fillRect(110, 1832, 860, 300);
  ctx.beginPath(); ctx.ellipse(610, 1730, 396, 116, 0, .15 * Math.PI, .85 * Math.PI);
  ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  drawStick(ctx, C(TIMUN, {
    x: 940, y: 1795, s: 550, bob: Math.sin(t * 3) * .006, lean: -.04,
    arms: sink > .55
      ? { L: [2.45 + Math.sin(t * 7) * .3, .25], R: [.4, -.2] }
      : { L: POSE.hips.arms.L, R: { ik: [.42, -.34], bend: -1 } },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: sink > .55 ? 'happy' : 'wide', look: [-.8, .3], mouth: sink > .55 ? 'grin' : 'o', browUp: 1 },
    blush: true,
  }));
  if (lt > 2.6) fitText(ctx, 'dadah, raksasa...', 500, 430, 66, '#ffb03a', 780, clamp((lt - 2.6) / .5));
} });
// 9 — Timun Mas pulang memeluk ibu, hati + kilau
SHOTS.push({ start: S[8], end: S[9], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .016, 1030);
  dongengBG(ctx, t, cam);
  const hug = clamp(lt / 1.15), tx = lerp(900, 595, easeOut(hug));
  if (hug < 1) dust(ctx, tx - 55, 1832, t, 5);
  drawStick(ctx, C(IBU, {
    x: 355, y: 1800, s: 625, bob: Math.sin(t * 2.8) * .006, lean: .1, headTilt: .1,
    arms: hug > .55
      ? { L: { ik: [.52, -.5], bend: -1 }, R: { ik: [.58, -.66], bend: -1 } }
      : { L: [2.3 + Math.sin(t * 7) * .25, .3], R: [2.3 - Math.sin(t * 7) * .25, .3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.75, -.1], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawStick(ctx, C(TIMUN, {
    x: tx, y: 1805, s: 560,
    bob: hug < 1 ? Math.abs(Math.sin(t * 8.5)) * .013 : Math.sin(t * 3.2) * .007,
    lean: hug < 1 ? .16 : -.13, headTilt: hug < 1 ? 0 : -.16,
    arms: hug > .55
      ? { L: { ik: [-.52, -.52], bend: 1 }, R: { ik: [-.46, -.68], bend: 1 } }
      : runArms(t),
    legs: hug < 1 ? walkLegs(t, 8.5, .44) : { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [-.7, -.2], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  if (hug > .6) for (let i = 0; i < 5; i++) {
    const ph = ((t * .5 + i / 5) % 1);
    heart(ctx, 475 + Math.sin(i * 2.4 + t) * 130, 1120 - ph * 330, .75 + ph * .35, (1 - ph) * .95);
  }
  drawCat(ctx, 800, 1812, 155, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [-.6, -.5] });
  if (lt > 1.7) labelTag(ctx, 520, 700, 'pulang dengan selamat!', clamp((lt - 1.7) / .5), '#ffd23a', 54);
} });
// 10 — moral narator: Pak Darman + Tao, 4 bekal berjejer
SHOTS.push({ start: S[9], end: S[10], tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .016, 1020);
  dongengBG(ctx, t, cam);
  const kinds = ['biji', 'jarum', 'garam', 'terasi'];
  kinds.forEach((kind, i) => {
    const k = clamp((lt - .5 - i * .38) / .45);
    if (k <= 0) return;
    const x = 205 + i * 228, y = 585 + (i % 2) * 30;
    ctx.save(); ctx.translate(x, y); ctx.scale(backOut(k), backOut(k)); ctx.translate(-x, -y);
    drawBekal(ctx, x, y, kind, .88, t);
    ctx.restore();
  });
  drawStick(ctx, C(DARMAN, {
    x: 330, y: 1800, s: 645, bob: Math.sin(t * 2.4) * .005, lean: .05, headTilt: -.06,
    arms: lt > 2.2
      ? { L: POSE.hips.arms.L, R: { ik: [.6, -.85], bend: -1 } }
      : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.65, -.45], mouth: 'smile', browUp: .85 },
  }));
  drawStick(ctx, C(TAO, {
    x: 735, y: 1800, s: 640, flip: -1, bob: Math.abs(Math.sin(t * 3)) * .007, lean: -.05,
    arms: { L: { ik: [-.45, -.6], bend: 1 }, R: POSE.hips.arms.R },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'wide', look: [-.7, -.55], mouth: 'grin', browUp: 1, blink: blinkAt(t, [S[9] + 3.1]) },
  }));
  drawCat(ctx, 540, 1812, 150, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [0, -.8] });
  if (lt > 2.5) fitText(ctx, 'siapkan bekalmu!', 540, 345, 78, '#ffd23a', 820, clamp((lt - 2.5) / .5));
} });
// 11 — CTA: Tao + Pak Darman + Timun/ibu melambai, Miko
SHOTS.push({ start: S[10], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .02, 1010);
  dongengBG(ctx, t, cam);
  drawGoldenCucumber(ctx, 540, 690 + Math.sin(t * 2.2) * 12, .5, .25, t);
  drawStick(ctx, C(TAO, {
    x: 250, y: 1800, s: 645, bob: Math.abs(Math.sin(t * 4.6)) * .01, lean: .06,
    arms: { L: [2.45 + Math.sin(t * 8) * .32, .25], R: [2.45 - Math.sin(t * 8) * .32, .25] },
    legs: { L: [.2, -.05], R: [.2, -.05] },
    face: { eyes: 'happy', look: [.5, -.4], mouth: 'grin', browUp: 1 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 845, y: 1800, s: 640, flip: -1, bob: Math.sin(t * 2.8) * .006, lean: -.05,
    arms: { L: [2.4 + Math.sin(t * 7) * .28, .3], R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.6, -.4], mouth: 'grin', browUp: .9 },
  }));
  drawStick(ctx, C(TIMUN, {
    x: 425, y: 1808, s: 520, bob: Math.abs(Math.sin(t * 5)) * .01, lean: .04,
    arms: { L: [2.45 + Math.sin(t * 8.5) * .3, .25], R: [.4, -.2] },
    legs: { L: [.18, -.05], R: [.18, -.05] },
    face: { eyes: 'happy', look: [.4, -.4], mouth: 'grin', browUp: 1 },
    blush: true,
  }));
  drawStick(ctx, C(IBU, {
    x: 675, y: 1808, s: 545, flip: -1, bob: Math.sin(t * 3) * .006, lean: -.04,
    arms: { L: [2.4 + Math.sin(t * 7.5) * .28, .3], R: [.4, -.2] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.4, -.4], mouth: 'grin', browUp: .9 },
    blush: true,
  }));
  drawCat(ctx, 540, 1825, 145, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [0, -.6] });
  const cta = clamp((lt - .55) / .55);
  if (cta > 0) {
    fitText(ctx, 'Follow Taotaoo', 540, 292, 86, '#fff', 800, cta);
    fitText(ctx, 'buat dongeng kilat berikutnya!', 540, 398, 58, '#ffd23a', 860, cta);
  }
} });
