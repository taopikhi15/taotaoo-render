// ---------- Taotaoo: Kenapa Semut Jalan Berbaris? (KONTROL 58 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 58, 60fps (lib.js)
// Kemasan: Pak Darman mengira semut dilatih -> Tao membuktikan jejak bau -> punchline sarung.
const S = [0.15, 5.2, 12.2, 21.2, 31.2, 40.2, 49.2, 52.6];
const TOTAL = 58.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const idleLegs = { L: [.16, -.05], R: [.16, -.05] };
const TRAIL = [[60, 1560], [300, 1460], [520, 1540], [740, 1430], [1020, 1500]];

const SHOTS = [];
// 1 — HOOK tes mute: barisan semut bawa remah raksasa lewati sandal Pak Darman terangkat
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .02, 1080);
  groundCloseBG(ctx, t, cam);
  // Pak Darman di kanan, satu kaki terangkat kaget (sandal jepit besar foreground)
  const lift = clamp(lt / .6) * (1 - clamp((lt - 3.8) / 1.2) * .35);
  drawStick(ctx, C(DARMAN, {
    x: 830, y: 1560, s: 660, lean: -.05, headTilt: .14,
    arms: { L: [2.2, .3], R: { ik: [.4, -.62], bend: -1 } },
    legs: { L: [.16, -.05], R: [.95 * lift, -1.5 * lift] },
    face: { eyes: 'wide', look: [-.75, .8], mouth: 'o', browUp: 1 },
  }));
  drawSandalBig(ctx, 700, 1660 - lift * 190, 1.05, -.5 * lift - .08);
  // barisan semut rapi membawa remah raksasa melintasi frame
  for (let i = 0; i < 7; i++) {
    const x = ((i * 175 + t * 105) % 1330) - 140;
    const y = 1760 + Math.sin(x * .006) * 26;
    drawAnt(ctx, x, y, 88, t, { phase: i * 1.7, crumb: i === 3 });
  }
  drawCrumb(ctx, 330 + Math.sin(t * 2) * 8, 1615, 1.5, .12);
  const k = clamp((lt - .3) / .45) * clamp((4.6 - lt) / .4);
  fitText(ctx, 'SEMUT TENTARA?!', 540, 300, 106, '#ffd23a', 940, k);
} });
// 2 — Pak Darman hormat ke barisan semut, semut jalan terus
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .012, 1040);
  yardBG(ctx, t, cam);
  drawStick(ctx, C(DARMAN, {
    x: 400, y: 1725, s: 690, lean: -.02, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.3, -.86], bend: -2.2 } }, legs: idleLegs,
    face: { eyes: 'smug', look: [.55, .55], mouth: 'flat', browUp: .5, blink: blinkAt(t, [S[1] + 4.6]) },
  }));
  drawStick(ctx, C(TAO, {
    x: 800, y: 1745, s: 600, lean: .03, headTilt: .14,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'half', look: [-.7, .4], mouth: 'flat', browAng: .3 },
  }));
  for (let i = 0; i < 8; i++) {
    const x = ((i * 150 + t * 92) % 1280) - 110;
    drawAnt(ctx, x, 1845 + Math.sin(x * .008) * 14, 62, t, { phase: i * 1.9, crumb: i % 3 === 0 });
  }
  if (lt > 1.4) labelTag(ctx, 400, 560, 'siap, grak!', clamp((lt - 1.4) / .45), '#ffd23a', 58);
} });
// 3 — garis jejak bau berkilau muncul di jalur semut (kartun: bau asli tak terlihat)
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .014, 1100);
  groundCloseBG(ctx, t, cam);
  const reveal = clamp((lt - .8) / 2.2);
  drawTrail(ctx, TRAIL, t, 1, reveal);
  for (let i = 0; i < 8; i++) {
    const p = ((t * .045 + i / 8) % 1);
    const [x, y, ang] = antOnPath(TRAIL, p);
    drawAnt(ctx, x, y - 18, 72, t, { phase: i * 2.1, crumb: i % 3 === 1, rot: ang * .35 });
  }
  drawStick(ctx, C(TAO, {
    x: 235, y: 1245, s: 560, lean: .05, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.38], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, .6], mouth: 'grin', browUp: .6 },
  }));
  if (lt > 1.6) labelTag(ctx, 620, 1010, 'JEJAK BAU', clamp((lt - 1.6) / .45), '#ffd23a', 66);
  if (lt > 3.4) labelTag(ctx, 620, 1135, '(aslinya tak terlihat)', clamp((lt - 3.4) / .5), '#bfe3ff', 44);
} });
// 4 — semut penemu pulang meninggalkan titik bau di jalan
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .01, 1080);
  groundCloseBG(ctx, t, cam);
  drawCrumb(ctx, 905, 1420, 2.1, .1);
  labelTag(ctx, 855, 1150, 'makanan!', clamp(lt / .5), '#ffd23a', 52);
  const prog = clamp(lt / 8.6);
  const fx = lerp(830, 190, ease(prog)), fy = 1560 + Math.sin(prog * 9) * 30;
  // titik bau tertinggal di belakang semut penemu
  for (let i = 0; i < 12; i++) {
    const px = fx + 70 + i * 58;
    if (px > 880) continue;
    const pulse = .6 + Math.sin(t * 5 - i) * .4;
    circle(ctx, px, fy + 26 + Math.sin((px) * .01) * 22, 13 * pulse);
    ctx.fillStyle = 'rgba(255,210,58,.85)'; ctx.fill();
    sparkle(ctx, px, fy - 6 + Math.sin(px * .01) * 22, 16, .8);
  }
  drawAnt(ctx, fx, fy, 128, t, { flip: -1, phase: 0, crumb: true });
  drawStick(ctx, C(TAO, {
    x: 240, y: 1235, s: 550, lean: .04, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.45, -.45], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.65, .65], mouth: 'smile', browUp: .6 },
  }));
} });
// 5 — barisan makin ramai dua arah, jejak makin kuat terang
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012, 1080);
  groundCloseBG(ctx, t, cam);
  const strength = 1 + clamp(lt / 6) * .9;
  drawTrail(ctx, TRAIL, t, strength, 1);
  for (let i = 0; i < 11; i++) {
    const p = ((t * .05 + i / 11) % 1);
    const [x, y, ang] = antOnPath(TRAIL, p);
    drawAnt(ctx, x, y - 46, 66, t, { phase: i * 1.6, crumb: i % 2 === 0, rot: ang * .3 });
  }
  for (let i = 0; i < 9; i++) {
    const p = 1 - ((t * .042 + i / 9) % 1);
    const [x, y, ang] = antOnPath(TRAIL, p);
    drawAnt(ctx, x, y + 52, 60, t, { flip: -1, phase: i * 2.3, rot: -ang * .3 });
  }
  drawStick(ctx, C(DARMAN, {
    x: 855, y: 1225, s: 540, lean: -.02, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'wide', look: [-.5, .75], mouth: 'o', browUp: .9 },
  }));
  if (lt > 1.2) labelTag(ctx, 420, 990, 'makin kuat baunya!', clamp((lt - 1.2) / .5), '#ffd23a', 56);
} });
// 6 — daun menutup jejak, semut bingung berputar lalu menemukan lagi
SHOTS.push({ start: S[5], end: S[6], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.07 + lt * .01, 1100);
  groundCloseBG(ctx, t, cam);
  const leafSlide = clamp((lt - 5.6) / 1.4);
  drawTrail(ctx, TRAIL, t, 1.3, 1);
  // daun jatuh menutup jejak di tengah, lalu bergeser membuka lagi
  const leafY = lerp(900, 1495, easeOut(clamp(lt / 1.1))) - leafSlide * 330;
  const leafX = 545 + leafSlide * 300;
  drawLeaf(ctx, leafX, leafY, 1.25, -.16 + leafSlide * .5 + Math.sin(t * 1.8) * .03);
  const confused = lt > 1.2 && lt < 5.8;
  for (let i = 0; i < 7; i++) {
    if (confused && i > 1 && i < 6) {
      const a = t * 1.9 + i * 1.15;
      const x = 545 + Math.cos(a) * (120 + (i % 3) * 55), y = 1620 + Math.sin(a) * 62;
      drawAnt(ctx, x, y, 66, t, { phase: i * 2, flip: Math.cos(a) > 0 ? -1 : 1, rot: Math.sin(a) * .3 });
    } else {
      const p = ((t * .04 + i / 7) % 1);
      const [x, y, ang] = antOnPath(TRAIL, p);
      drawAnt(ctx, x, y - 30, 66, t, { phase: i * 1.8, crumb: i % 3 === 0, rot: ang * .3 });
    }
  }
  if (confused) {
    text(ctx, '?', 420, 1330 + Math.sin(t * 4) * 12, 92, '#ffd23a', INK, 13);
    text(ctx, '?', 680, 1300 + Math.cos(t * 4.4) * 12, 76, '#ffd23a', INK, 12);
  }
  if (lt > 6.2) labelTag(ctx, 540, 1010, 'ketemu lagi!', clamp((lt - 6.2) / .45), '#ffd23a', 58);
  drawStick(ctx, C(TAO, {
    x: 215, y: 1235, s: 545, lean: .04, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.45, -.42], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, .65], mouth: 'smile', browUp: .6 },
  }));
} });
// 7 — punchline: remah di sarung, Pak Darman panik melompat, remah dipindah ke tanah
SHOTS.push({ start: S[6], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .008, 1040);
  yardBG(ctx, t, cam);
  const panic = clamp((lt - 3.2) / .7);
  const hop = panic > 0 ? Math.abs(Math.sin((lt - 3.2) * 7.5)) * 95 * panic : 0;
  drawStick(ctx, C(DARMAN, {
    x: 460, y: 1735 - hop, s: 690, lean: Math.sin((lt - 3.2) * 7.5) * .07 * panic, headTilt: .1 * panic,
    arms: panic > .4 ? POSE.handsUp.arms : { L: POSE.hips.arms.L, R: { ik: [.42, -.55], bend: -1 } },
    legs: panic > .4 ? { L: [.55, -.9], R: [.2, -.3] } : idleLegs,
    face: panic > .4
      ? { eyes: 'wide', look: [0, .85], mouth: 'o', browUp: 1 }
      : { eyes: 'smug', look: [.3, .5], mouth: 'grin', browUp: .5 },
  }));
  // remah di sarung lalu dipindah ke tanah di akhir
  const moveK = clamp((lt - 6.4) / 1.1);
  const crumbX = lerp(460 + 95, 700, ease(moveK)), crumbY = lerp(1735 - 690 * .3 - hop, 1835, ease(moveK));
  drawCrumb(ctx, crumbX, crumbY, 1.05, .15);
  // semut mendekat ke sarung, lalu berbelok ke remah di tanah (aman, tak disentuh)
  for (let i = 0; i < 6; i++) {
    const approach = clamp((lt - 1.2 - i * .35) / 2.6);
    const x = lerp(1050 - i * 8, 640 + i * 62, ease(approach)) + moveK * 40;
    const y = 1855 - approach * (1 - moveK) * 60 + Math.sin(x * .01) * 10;
    drawAnt(ctx, x, y, 58, t, { flip: -1, phase: i * 2 });
  }
  const laughK = clamp((lt - 3.6) / .5);
  drawStick(ctx, C(TAO, {
    x: 190, y: 1755, s: 600, bob: -Math.abs(Math.sin(lt * 7)) * .012 * laughK, lean: .04, headTilt: .1,
    arms: laughK > .4 ? { L: [.95, -2.1], R: [.95, -2.1] } : { L: POSE.hips.arms.L, R: { ik: [.44, -.45], bend: -1 } },
    legs: idleLegs,
    face: laughK > .4
      ? { eyes: 'happy', look: [.75, .2], mouth: 'grin', browUp: .8 }
      : { eyes: 'wide', look: [.8, .35], mouth: 'o', browUp: .9 },
  }));
  if (panic > .5 && lt < 6.4) labelTag(ctx, 540, 520, 'PANIK SENDIRI!', clamp((lt - 3.7) / .4), '#ffd23a', 62);
} });
