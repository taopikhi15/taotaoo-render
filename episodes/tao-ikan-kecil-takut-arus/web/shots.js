// ---------- Taotaoo: Ikan Kecil yang Takut Arus (EKSPERIMEN ±40 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 40.0, 60fps (lib.js)
// Kemasan: Darman mengejek -> Tao membuktikan ikan maju pelan -> punchline jembatan.
const S = [0.15, 4.0, 9.0, 16.0, 23.0, 25.0, 29.8, 34.2, 37.0];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const walkLegs = (t, sp = 5.2, amp = .3) => ({ L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12] });
function splash(ctx, x, y, t, n = 7, spread = 90) {
  for (let i = 0; i < n; i++) {
    const ph = (t * 1.7 + i / n) % 1;
    circle(ctx, x + (i - (n - 1) / 2) * spread / n + Math.sin(i * 7) * 12, y - ph * 74, 6 + ph * 9);
    ctx.save(); ctx.globalAlpha = .8 * (1 - ph); ctx.fillStyle = '#eaf9ff'; ctx.fill(); ctx.restore();
  }
}
const SHOTS = [];
// 1 HOOK: ikan pegangan daun di arus deras, Miko menonton, Darman menunjuk tertawa
SHOTS.push({ start: 0, end: 4.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  sungaiBG(ctx, t, cam, { calm: 0 });
  const shakeLeaf = Math.sin(t * 13) * .09;
  drawLeaf(ctx, 500, 1010, 1.25, -.12 + shakeLeaf);
  splash(ctx, 560, 1120, t, 9, 260);
  drawSmallFish(ctx, 585 + Math.sin(t * 11) * 9, 930 + Math.sin(t * 9) * 10, 300, t, { scared: true, rot: -.14 + Math.sin(t * 13) * .05, fin: -1.15, wig: 13 });
  drawCat(ctx, 905, 1135, 128, { pose: 'sit', t, eyes: 'wide', mouth: 'o', look: [-.8, .35] });
  drawStick(ctx, C(DARMAN, {
    x: 205, y: 1810, s: 625, bob: Math.abs(Math.sin(t * 5.4)) * .012, lean: .06, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.62, -.72], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.85, -.55], mouth: 'grin', browUp: .9 },
  }));
  fitText(ctx, 'ARUS DERAS!', 540, 320, 96, '#ffd23a', 800, clamp(lt / .4) * clamp((3.8 - lt) / .35));
} });
// 2 Tao membela, ikan melepas daun mulai berenang
SHOTS.push({ start: 4.0, end: 9.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012);
  sungaiBG(ctx, t, cam, { calm: .12 });
  const swim = clamp((lt - 1.6) / 3.1);
  const fx = lerp(430, 720, easeOut(swim)), fy = 1030 + Math.sin(t * 6) * 16 - swim * 40;
  drawLeaf(ctx, lerp(350, 120, easeOut(swim)), 1090 + swim * 60, 1.05, -.12 + Math.sin(t * 8) * .07 * (1 - swim));
  if (swim > 0 && swim < 1) splash(ctx, fx - 90, fy + 56, t, 6, 130);
  drawSmallFish(ctx, fx, fy, 255, t, { rot: Math.sin(t * 7) * .06, wig: 11 });
  drawStick(ctx, C(TAO, {
    x: 225, y: 1805, s: 615, bob: Math.sin(t * 2.8) * .006, lean: .1, headTilt: -.06,
    arms: { L: [.42, -.25], R: { ik: [.66, -.6], bend: -1 } },
    legs: { L: [.34, -.55], R: [.2, -.18] },
    face: { eyes: 'wide', look: [.85, -.35], mouth: 'grin', browUp: 1, blink: blinkAt(t, [6.4]) },
  }));
  drawCat(ctx, 920, 1145, 118, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [-.7, .3] });
  if (lt > 2.2) labelTag(ctx, 700, 760, 'dia nggak nyerah!', clamp((lt - 2.2) / .5) * clamp((4.8 - lt) / .4), '#ffd23a', 54);
} });
// 3 ikan berenang pendek-pendek, istirahat di balik batu
SHOTS.push({ start: 9.0, end: 16.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05);
  sungaiBG(ctx, t, cam, { calm: .3 });
  drawRiverRock(ctx, 760, 1120, 1.15);
  // maju-berhenti-maju: posisi ikan pakai keyframe (istirahat di balik batu = kiri batu)
  const fx = kf(lt, [[0, 250], [1.7, 470], [2.6, 500], [4.3, 565], [7, 575]]);
  const resting = lt > 4.3;
  const fy = 1065 + Math.sin(t * (resting ? 2.2 : 7)) * (resting ? 7 : 15);
  if (!resting) splash(ctx, fx - 80, fy + 52, t, 6, 120);
  drawSmallFish(ctx, fx, fy, 250, t, { happy: resting, rot: Math.sin(t * 6) * .05, wig: resting ? 4 : 11 });
  if (resting) {
    labelTag(ctx, 520, 790, 'istirahat dulu...', clamp((lt - 4.6) / .5), '#bfe9ff', 56);
    for (let i = 0; i < 3; i++) {
      const ph = (t * .8 + i / 3) % 1;
      circle(ctx, fx + 95 + ph * 30, fy - 34 - ph * 66, 7 + ph * 8);
      ctx.save(); ctx.globalAlpha = .75 * (1 - ph); ctx.fillStyle = '#eaf9ff'; ctx.fill(); ctx.restore();
    }
  }
  drawStick(ctx, C(TAO, {
    x: 195, y: 1805, s: 585, bob: Math.sin(t * 2.6) * .006, lean: .07,
    arms: { L: POSE.hips.arms.L, R: { ik: [.6, -.58], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.4], mouth: 'smile', browUp: .8 },
  }));
} });
// 4 capek pegangan daun, lalu jalan lagi, arus makin tenang
SHOTS.push({ start: 16.0, end: 23.0, tr: 'whip', draw(ctx, lt, t) {
  const calm = lerp(.35, .75, clamp(lt / 7));
  const cam = camBase(t, 1.06 - lt * .008);
  sungaiBG(ctx, t, cam, { calm });
  const hold = clamp((lt - 3.4) / 1.4); // 0 pegangan, 1 lepas lanjut
  const fx = lerp(520, 820, easeOut(hold)), fy = lerp(975, 1025, hold) + Math.sin(t * 6) * 11;
  drawLeaf(ctx, lerp(430, 210, easeOut(hold)), lerp(1065, 1140, hold), 1.2, -.1 + Math.sin(t * 7) * .06 * (1 - hold));
  drawSmallFish(ctx, fx, fy, 285, t, { happy: hold > .5, rot: -.08 + Math.sin(t * 7) * .05, fin: lerp(-1.1, -.3, hold), wig: lerp(6, 11, hold) });
  if (hold > .1 && hold < 1) splash(ctx, fx - 90, fy + 58, t, 7, 140);
  drawStick(ctx, C(TAO, {
    x: 200, y: 1805, s: 590, bob: Math.sin(t * 2.7) * .006, lean: .06,
    arms: lt > 3.4
      ? { L: [.4, -.2], R: [2.4 + Math.sin(t * 8) * .3, .25] }
      : { L: POSE.hips.arms.L, R: { ik: [.58, -.55], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: hold > .5 ? 'happy' : 'wide', look: [.85, -.4], mouth: 'grin', browUp: 1 },
  }));
  if (lt > 4.1) labelTag(ctx, 760, 740, 'jalan lagi!', clamp((lt - 4.1) / .45) * clamp((6.7 - lt) / .4), '#ffd23a', 58);
} });
// 5 sampai sungai tenang penuh makanan, Darman melongo, Tao menegaskan
SHOTS.push({ start: 23.0, end: 29.8, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01);
  sungaiBG(ctx, t, cam, { calm: 1 });
  drawFoodDots(ctx, t);
  const jump = Math.abs(Math.sin(t * 2.6));
  const fx = 600 + Math.sin(t * 1.3) * 60, fy = 1085 - jump * 150;
  if (jump < .18) splash(ctx, fx, 1115, t, 8, 170);
  drawSmallFish(ctx, fx, fy, 265, t, { happy: true, rot: -.5 + jump * .9, wig: 10 });
  drawStick(ctx, C(DARMAN, {
    x: 875, y: 1805, s: 620, flip: -1, bob: Math.sin(t * 3) * .006, lean: -.05, headTilt: .07,
    arms: lt < 2 ? { L: [1.8, .3], R: [1.8, .3] } : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.8, -.45], mouth: 'o', browUp: 1.2 },
  }));
  drawStick(ctx, C(TAO, {
    x: 215, y: 1805, s: 615, bob: Math.sin(t * 2.8) * .006, lean: .05,
    arms: { L: [.42, -.25], R: lt > 2 ? { ik: [.55, -.85], bend: -1 } : { ik: [.62, -.55], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.7, -.3], mouth: 'grin', browUp: .9, blink: blinkAt(t, [26.2]) },
  }));
  if (lt > 2.3) fitText(ctx, 'JALAN PELAN-PELAN', 540, 330, 82, '#ffd23a', 880, clamp((lt - 2.3) / .5) * clamp((6.5 - lt) / .4));
} });
// 6 PUNCHLINE jembatan bambu goyang, Darman gemetar dituntun Tao, Miko menonton
SHOTS.push({ start: 29.8, end: 37.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02);
  sungaiBG(ctx, t, cam, { calm: .55 });
  const sway = Math.sin(t * 3.4) * 17;
  const deckY = drawBambooBridge(ctx, t, sway);
  const prog = clamp(lt / 6.4);
  const dx = lerp(430, 640, easeOut(prog)), tx = dx - 235;
  const tremble = Math.sin(t * 26) * 5;
  drawStick(ctx, C(TAO, {
    x: tx, y: deckY(tx) - 12, s: 545, shadow: false, bob: Math.abs(Math.sin(t * 4.6)) * .01, lean: .09,
    arms: { L: [.45, -.3], R: { ik: [.68, -.52], bend: -1 } },
    legs: walkLegs(t, 4.6, .22),
    face: { eyes: 'happy', look: [.8, -.15], mouth: 'grin', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: dx + tremble, y: deckY(dx) - 12, s: 560, shadow: false, bob: Math.sin(t * 22) * .006, lean: -.1 + Math.sin(t * 9) * .025, headTilt: .1,
    arms: { L: { ik: [-.66, -.5], bend: 1 }, R: [1.65 + Math.sin(t * 13) * .22, .35] },
    legs: { L: [.3, -.14], R: [.3, -.14] },
    face: { eyes: 'wide', look: [.35, .65], mouth: 'o', browUp: 1.25, browAng: .3 },
  }));
  sweat(ctx, dx + 105, deckY(dx) - 500, 36, .95);
  sweat(ctx, dx - 98, deckY(dx) - 470, 30, .85);
  drawCat(ctx, 130, 1145, 112, { pose: 'sit', t, eyes: 'open', mouth: 'smile', look: [.8, -.2] });
  if (lt > .5 && lt < 4.2) labelTag(ctx, 600, 430, 'goyang banget!', clamp((lt - .5) / .45) * clamp((4.2 - lt) / .4), '#ffb03a', 58);
  if (lt > 4.7) labelTag(ctx, 430, 430, 'pelan-pelan, Pak', clamp((lt - 4.7) / .45), '#ffd23a', 56);
} });
// 7 CTA sampai seberang, Tao melambai, ikan melompat di latar
SHOTS.push({ start: 37.0, end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  sungaiBG(ctx, t, cam, { calm: .9 });
  const jump = Math.abs(Math.sin(t * 3));
  drawSmallFish(ctx, 545, 1100 - jump * 135, 230, t, { happy: true, rot: -.45 + jump * .85, wig: 10 });
  if (jump < .18) splash(ctx, 545, 1125, t, 7, 150);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1805, s: 640, bob: Math.abs(Math.sin(t * 3.4)) * .009, lean: .04,
    arms: { L: [.4, -.2], R: [2.5 + Math.sin(t * 9) * .38, .28] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [0, -.1], mouth: 'grin', browUp: 1 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 800, y: 1805, s: 625, flip: -1, bob: Math.sin(t * 2.4) * .006, lean: -.04,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.5, -.2], mouth: 'smile', browUp: .8 },
  }));
  drawCat(ctx, 565, 1820, 132, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [0, -.5] });
  fitText(ctx, 'BERANI PELAN-PELAN', 540, 320, 84, '#ffd23a', 880, clamp(lt / .45));
} });
