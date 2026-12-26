// ---------- Taotaoo: Resolusi Kecil Si Kura-kura (EKSPERIMEN 40 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 40, 60fps (lib.js)
// Kemasan: Pak Darman menantang -> Tao membuktikan langkah kecil -> punchline gorengan.
const S = [0.15, 4.2, 10.0, 17.0, 26.0, 32.0];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const walkLegs = (t, sp = 5.2, amp = .3) => ({ L: [.3 + Math.sin(t * sp) * amp, -.12], R: [.3 - Math.sin(t * sp) * amp, -.12] });
const idleLegs = { L: [.16, -.05], R: [.16, -.05] };
// geografi tetap: tangga warung naik ke kanan, puncak di kanan atas
const ST_X = 400, ST_Y = 1740, STEP_W = 106, STEP_H = 124, STEPS = 6;
const TOP_X = ST_X + STEPS * STEP_W - 70, TOP_Y = ST_Y - (STEPS - 1) * STEP_H - 26;

const SHOTS = [];
// 1 — HOOK tes mute: kura-kura berikat kepala vs tangga menjulang, satu kaki terangkat
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .03, 1080);
  warungSide(ctx, t, cam);
  drawStairs(ctx, ST_X, ST_Y, STEP_W, STEP_H, STEPS);
  // Pak Darman menunjuk dari kiri, mulut menganga menantang
  drawStick(ctx, C(DARMAN, {
    x: 215, y: 1705, s: 640, lean: .05, headTilt: .1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.46, -.5], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'wide', look: [.8, .35], mouth: 'o', browUp: .8 },
  }));
  // kura-kura foreground besar menatap tangga raksasa
  drawTurtle(ctx, 455, 1785, 168, t, { legUp: true, look: [.6, -.85] });
  const k = clamp((lt - .35) / .45) * clamp((3.8 - lt) / .4);
  fitText(ctx, 'NAIK TANGGA?!', 540, 300, 108, '#ffd23a', 900, k);
} });
// 2 — Pak Darman pamer balon RESOLUSI BESAR yang membesar ke kamera
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .014, 1040);
  warungSide(ctx, t, cam);
  drawStairs(ctx, 730, 1760, 92, 104, 4);
  const grow = .55 + easeOut(clamp(lt / 2.6)) * .62 + Math.max(0, lt - 3.4) * .05;
  drawStick(ctx, C(DARMAN, {
    x: 445, y: 1715, s: 680, lean: -.03, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.3, -.78], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'smug', look: [.5, -.6], mouth: 'grin', browUp: .5, blink: blinkAt(t, [S[1] + 3.2]) },
  }));
  line(ctx, 445 + 680 * .3, 1715 - 680 * .78, 640, 640 + 215 * grow, 5, 'rgba(34,28,34,.7)');
  drawBalloonText(ctx, 650, 615, grow, 'RESOLUSI\nBESAR!', t, { strain: clamp((lt - 3) / 2) });
  drawStick(ctx, C(TAO, {
    x: 165, y: 1740, s: 560, lean: .02, headTilt: .12,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'half', look: [.75, -.55], mouth: 'flat', browAng: .25 },
  }));
  drawTurtle(ctx, 520, 1810, 105, t, { legUp: false, look: [.4, -.8] });
} });
// 3 — close-up: kura-kura naik anak tangga pertama, penanda HARI 1
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.16 + lt * .012, 1120);
  warungSide(ctx, t, cam);
  drawStairs(ctx, 380, 1780, 140, 138, 5);
  const climb = ease(clamp((lt - 1.2) / 3.4));
  const tx = lerp(440, 600, climb), ty = lerp(1805, 1780 - 138 - 26, climb) - Math.sin(climb * Math.PI) * 26;
  drawTurtle(ctx, tx, ty, 175, t, { legUp: climb > 0 && climb < 1, look: [.6, -.7] });
  drawStick(ctx, C(TAO, {
    x: 205, y: 1725, s: 620, lean: .04, headTilt: -.06,
    arms: { L: POSE.hips.arms.L, R: { ik: [.44, -.42], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, .25], mouth: 'grin', browUp: .6 },
  }));
  drawCalendar(ctx, 855, 560, 1.05, 1, clamp((lt - .5) / .4) * clamp((1.3 - lt) / .4));
  if (lt > 3.6) labelTag(ctx, 540, 905, 'satu tangga, satu hari', clamp((lt - 3.6) / .5), '#ffd23a', 52);
} });
// 4 — montase naik tangga per hari, kalender berganti, balon besar meletus kosong
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const prog = clamp(lt / 8.2);
  const cam = camBase(t, 1.0, lerp(1120, 880, ease(prog)));
  warungSide(ctx, t, cam);
  drawStairs(ctx, ST_X, ST_Y, STEP_W, STEP_H, STEPS);
  // balon resolusi besar melayang lalu meletus kosong di lt~4.2
  if (lt < 4.2) {
    const bs = .8 + Math.sin(lt * 2.4) * .03 + clamp((lt - 3.2)) * .22;
    drawBalloonText(ctx, 300, 520 - lt * 16, bs, 'RESOLUSI\nBESAR!', t, { strain: clamp((lt - 2.8) / 1.2) });
  } else if (lt < 5.1) {
    const pk = (lt - 4.2) / .9;
    burst(ctx, 300, 452, 120 + pk * 190, 12, '#ffd23a', 7);
    text(ctx, 'POP!', 300, 452, 84, '#fff', INK, 13);
    // serpihan balon jatuh
    const R = rng(4);
    for (let i = 0; i < 7; i++) {
      const a = R() * TAU, d = pk * (140 + R() * 160);
      ellipse(ctx, 300 + Math.cos(a) * d, 452 + Math.sin(a) * d + pk * pk * 260, 30, 13, a + pk * 4);
      fillStroke(ctx, '#e0392f', 4);
    }
  } else {
    labelTag(ctx, 300, 500, 'kosong...', clamp((lt - 5.1) / .5), '#bfe3ff', 54);
  }
  // kura-kura naik satu anak tangga per beat hari
  const stepF = prog * (STEPS - 1);
  const si = Math.min(STEPS - 2, Math.floor(stepF)), sf = ease(clamp(stepF - si));
  const tx = ST_X + (si + sf) * STEP_W + 95;
  const ty = ST_Y - (si + sf) * STEP_H - 34 - Math.sin(sf * Math.PI) * 20;
  drawTurtle(ctx, tx, ty, 118, t, { legUp: sf > .05 && sf < .95, look: [.6, -.6] });
  const day = 2 + Math.min(4, Math.floor(prog * 5));
  const flipK = (prog * 5) % 1 < .18 ? ((prog * 5) % 1) / .18 : 0;
  drawCalendar(ctx, 860, 1080, .92, day, flipK);
  drawStick(ctx, C(TAO, {
    x: 205, y: 1735, s: 600, lean: .03, headTilt: -.12,
    arms: { L: POSE.hips.arms.L, R: { ik: [.4, -.62], bend: -1 } }, legs: idleLegs,
    face: { eyes: 'happy', look: [.75, -.6], mouth: 'smile', browUp: .7 },
  }));
} });
// 5 — sampai puncak: bendera kecil, Miko menyambut, Tao bersorak
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.08 + lt * .012, 920);
  warungSide(ctx, t, cam);
  drawStairs(ctx, ST_X, ST_Y, STEP_W, STEP_H, STEPS);
  drawFlag(ctx, TOP_X - 275, TOP_Y + 130, .85, t);
  const hop = Math.abs(Math.sin(lt * 4.6)) * (lt < 2.6 ? 34 : 10);
  drawTurtle(ctx, TOP_X - 175, TOP_Y - hop, 140, t, { legUp: true, look: [.3, -.3] });
  drawCat(ctx, TOP_X - 360, TOP_Y + 252, 98, { pose: 'sit', t, eyes: 'happy', mouth: 'smile', look: [.7, -.2] });
  if (lt > .6) labelTag(ctx, 470, 560, 'SAMPAI DI ATAS!', clamp((lt - .6) / .45), '#ffd23a', 60);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + t * .7;
    sparkle(ctx, TOP_X - 175 + Math.cos(a) * 230, TOP_Y - 190 + Math.sin(a) * 120, 26 + Math.sin(t * 6 + i) * 7, .9);
  }
  drawStick(ctx, C(TAO, {
    x: 240, y: 1745, s: 620, bob: -Math.abs(Math.sin(lt * 4.2)) * .012, lean: -.02,
    arms: POSE.handsUp.arms, legs: idleLegs,
    face: { eyes: 'happy', look: [.7, -.8], mouth: 'grin', browUp: .9 },
  }));
} });
// 6 — punchline: Pak Darman pegang dua gorengan, negosiasi sendiri "...mulai besok"
SHOTS.push({ start: S[5], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.06 + lt * .008, 1020);
  warungSide(ctx, t, cam);
  drawStairs(ctx, 790, 1790, 96, 98, 3);
  const guilty = clamp((lt - 3.4) / .8);
  drawStick(ctx, C(DARMAN, {
    x: 470, y: 1725, s: 700, lean: -.02 + guilty * .04, headTilt: -.06 + guilty * .14,
    arms: { L: { ik: [-.34, -.42], bend: 1 }, R: { ik: [.34, -.42], bend: -1 } }, legs: idleLegs,
    face: guilty > .5
      ? { eyes: 'half', look: [-.7, .3], mouth: 'flat', browAng: .3 }
      : { eyes: 'smug', look: [.3, -.2], mouth: 'smirk', browUp: .4 },
  }));
  drawGorengan(ctx, 470 - 700 * .34, 1725 - 700 * .42, 1.05, -.25 + Math.sin(t * 2.4) * .05);
  drawGorengan(ctx, 470 + 700 * .34, 1725 - 700 * .42, 1.05, .3 - Math.sin(t * 2.4) * .05);
  if (guilty > .3) sweat(ctx, 470 + 165, 1725 - 700 * .86, 34, guilty);
  if (lt > 4.6) labelTag(ctx, 540, 470, '...mulai besok.', clamp((lt - 4.6) / .5), '#ffd23a', 62);
  // Tao dan kura-kura saling pandang
  drawStick(ctx, C(TAO, {
    x: 150, y: 1755, s: 570, lean: .03, headTilt: .16,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R }, legs: idleLegs,
    face: { eyes: 'half', look: [.85, .35], mouth: 'flat', browAng: .35 },
  }));
  drawTurtle(ctx, 855, 1805, 120, t, { flip: -1, legUp: false, look: [-.6, -.5] });
} });
