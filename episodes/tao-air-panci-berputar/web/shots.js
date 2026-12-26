// ---------- Taotaoo: Kenapa Air di Panci Berputar Saat Mendidih? (KONTROL 58 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 58, 60fps (lib.js)
// Kemasan: Pak Darman curiga diaduk/Bumi -> Tao membuktikan konveksi -> punchline mie.
const S = [0.15, 5.5, 13.5, 23.0, 34.0, 44.5, 51.5];
const TOTAL = 58.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const idleLegs = { L: [.16, -.05], R: [.16, -.05] };

const SHOTS = [];
// 1 — HOOK tes mute: panci mendidih berputar memenuhi frame, Pak Darman tunjuk sendok raksasa
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .022, 1060);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 470, 1520, 1.18, t, 1);
  drawPot(ctx, 470, 1465, 1.22, t, { boil: 1 });
  drawStick(ctx, C(DARMAN, {
    x: 890, y: 1760, s: 640, lean: -.06, headTilt: .12,
    arms: { L: { ik: [-.48, -.52], bend: 1 }, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.8, -.35], mouth: 'o', browUp: 1 },
  }));
  drawSpoonBig(ctx, 890 - 640 * .48 - 30, 1760 - 640 * .52 - 120, 1.05, -.85 + Math.sin(t * 3.2) * .06);
  const k = clamp((lt - .3) / .45) * clamp((4.9 - lt) / .4);
  fitText(ctx, 'DIADUK SIAPA?!', 540, 300, 108, '#ffd23a', 900, k);
} });
// 2 — Pak Darman memutar globe kecil, menatap panci curiga
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012, 1040);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 265, 1545, .95, t, 1);
  drawPot(ctx, 265, 1500, .98, t, { boil: .8 });
  drawStick(ctx, C(DARMAN, {
    x: 700, y: 1750, s: 680, lean: -.03, headTilt: .1,
    arms: { L: { ik: [-.36, -.46], bend: 1 }, R: { ik: [.3, -.72], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'half', look: [-.75, -.3], mouth: 'flat', browAng: .4, blink: blinkAt(t, [S[1] + 5.2]) },
  }));
  drawGlobe(ctx, 700 + 680 * .3, 1750 - 680 * .72 - 130, .92, t, 1.6);
  if (lt > 1.6) labelTag(ctx, 700, 560, 'karena Bumi?', clamp((lt - 1.6) / .45), '#ffd23a', 58);
  drawStick(ctx, C(TAO, {
    x: 150, y: 1775, s: 560, lean: .03, headTilt: .14,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'half', look: [.75, -.4], mouth: 'flat', browAng: .25 },
  }));
} });
// 3 — potongan samping panci: api di bawah, air bawah panas memerah
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012, 1050);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 540, 1560, 1.12, t, 1);
  drawPotCutaway(ctx, 540, 1505, 1.08, t, { heatGlow: clamp(lt / 3) });
  drawStick(ctx, C(TAO, {
    x: 180, y: 1765, s: 600, lean: .04, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.4], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.75, -.5], mouth: 'grin', browUp: .6 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1775, s: 580, lean: -.02, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.7, -.45], mouth: 'o', browUp: .85 },
  }));
  if (lt > 1.4) labelTag(ctx, 540, 640, 'lihat dari samping', clamp((lt - 1.4) / .5), '#ffd23a', 54);
} });
// 4 — panah merah + gelembung uap naik di tengah panci
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.08 + lt * .01, 1040);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 540, 1585, 1.18, t, 1);
  drawPotCutaway(ctx, 540, 1525, 1.14, t, { heatGlow: .8, redUp: clamp((lt - .8) / .6) });
  drawStick(ctx, C(TAO, {
    x: 165, y: 1785, s: 590, lean: .04, headTilt: -.14,
    arms: { L: POSE.hips.arms.L, R: { ik: [.44, -.68], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, -.8], mouth: 'smile', browUp: .75 },
  }));
} });
// 5 — panah biru turun di sisi, arus putar lengkap
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.08 + lt * .01, 1040);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 540, 1585, 1.18, t, 1);
  drawPotCutaway(ctx, 540, 1525, 1.14, t, {
    heatGlow: .8,
    redUp: clamp((lt - 3.4) / .6) * .0 + (lt > 3.4 ? 0 : 0),
    blueDown: clamp((lt - .8) / .6),
  });
  // panah merah tetap kecil di tengah setelah label biru muncul
  if (lt > 3.4) {
    drawArrow(ctx, 540, 1525 - 1.14 * 150, 540, 1525 - 1.14 * 420, '#ff4a2e', 30);
  }
  drawStick(ctx, C(DARMAN, {
    x: 910, y: 1785, s: 590, lean: -.02, headTilt: -.1,
    arms: { L: { ik: [-.44, -.6], bend: 1 }, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.7, -.6], mouth: 'o', browUp: .9 },
  }));
  if (lt > 4.6) labelTag(ctx, 400, 620, 'berputar deh!', clamp((lt - 4.6) / .45), '#ffd23a', 58);
} });
// 6 — globe dicoret lembut, panah konveksi menyala: bukan Bumi di panci kecil
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012, 1040);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 640, 1560, 1.05, t, 1);
  drawPotCutaway(ctx, 640, 1505, 1.02, t, { heatGlow: 1 });
  drawArrow(ctx, 640, 1505 - 1.02 * 150, 640, 1505 - 1.02 * 420, '#ff4a2e', 32);
  drawArrow(ctx, 640 - 1.02 * 215, 1505 - 1.02 * 440, 640 - 1.02 * 215, 1505 - 1.02 * 160, '#2f63c9', 30);
  drawArrow(ctx, 640 + 1.02 * 215, 1505 - 1.02 * 440, 640 + 1.02 * 215, 1505 - 1.02 * 160, '#2f63c9', 30);
  drawGlobe(ctx, 240, 1010, .95, t, .5);
  const crossK = clamp((lt - 1.2) / .7);
  if (crossK > 0) {
    ctx.save(); ctx.globalAlpha = crossK;
    line(ctx, 240 - 185 * crossK, 1010 - 185 * crossK, 240 + 185 * crossK, 1010 + 185 * crossK, 30, '#e0392f');
    line(ctx, 240 - 185 * crossK, 1010 + 185 * crossK, 240 + 185 * crossK, 1010 - 185 * crossK, 30, '#e0392f');
    ctx.restore();
  }
  if (lt > 2.2) labelTag(ctx, 470, 560, 'bukan Bumi!', clamp((lt - 2.2) / .45), '#ffd23a', 62);
  drawStick(ctx, C(TAO, {
    x: 185, y: 1775, s: 590, lean: .04, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.48], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.75, -.4], mouth: 'grin', browUp: .65 },
  }));
} });
// 7 — punchline: Pak Darman bangga silang tangan, minta mie dimasukkan Tao
SHOTS.push({ start: S[6], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .01, 1040);
  kitchenBG(ctx, t, cam);
  applyCam(ctx, cam, 1);
  drawStove(ctx, 300, 1555, .98, t, 1);
  drawPot(ctx, 300, 1505, 1.0, t, { boil: .9 });
  drawStick(ctx, C(DARMAN, {
    x: 665, y: 1755, s: 690, lean: -.02, headTilt: -.1,
    arms: lt < 3.4
      ? { L: { ik: [.22, -.42], bend: 1 }, R: { ik: [-.22, -.42], bend: -1 } }
      : { L: POSE.hips.arms.L, R: { ik: [.46, -.5], bend: -1 } },
    legs: idleLegs,
    face: lt < 3.4
      ? { eyes: 'smug', look: [-.4, -.3], mouth: 'smirk', browUp: .5, blink: blinkAt(t, [S[6] + 2.2]) }
      : { eyes: 'smug', look: [.75, -.25], mouth: 'grin', browUp: .6 },
  }));
  const laughK = clamp((lt - 3.8) / .5);
  drawStick(ctx, C(TAO, {
    x: 935, y: 1770, s: 600, bob: -Math.abs(Math.sin(lt * 7)) * .012 * laughK, lean: .03, headTilt: .1,
    arms: laughK > .4
      ? { L: { ik: [-.34, -.44], bend: 1 }, R: [.95, -2.1] }
      : { L: { ik: [-.34, -.44], bend: 1 }, R: POSE.hips.arms.R },
    legs: idleLegs,
    face: laughK > .4
      ? { eyes: 'happy', look: [-.75, -.3], mouth: 'grin', browUp: .8 }
      : { eyes: 'happy', look: [-.75, -.35], mouth: 'smile', browUp: .6 },
  }));
  drawNoodlePack(ctx, 935 - 600 * .34, 1770 - 600 * .44 - 16, .95, -.1 + Math.sin(t * 2.6) * .05);
  if (lt > 4.2) labelTag(ctx, 540, 540, 'masukkan mienya!', clamp((lt - 4.2) / .45), '#ffd23a', 60);
} });
