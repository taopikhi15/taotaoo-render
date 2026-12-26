// ---------- Taotaoo: Tahun Baru di Warung Pak Darman (EKSPERIMEN ±40 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 40 dtk, 60fps (lib.js)
const S = [0.15, 4.0, 10.0, 17.0, 24.0, 31.0, 35.8];
const TOTAL = 40.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const FLOOR = 1745;
const PAGE_31 = { top: 'DESEMBER', big: '31', sub: '31 DESEMBER', col: '#2f63c9' };
const PAGE_1 = { top: 'JANUARI', big: '1', sub: '1 JANUARI', col: '#e0392f' };

const SHOTS = [];
// 1 — HOOK tes mute: halaman 31 Des terlepas, 1 Jan muncul besar, Pak Darman menunjuk panik
SHOTS.push({ start: 0, end: S[1], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.0 + lt * .02);
  warungBG(ctx, t, cam, { sunK: .55 });
  applyCam(ctx, cam, 1);
  const flipK = clamp((lt - .18) / 1.35);
  drawCalendar(ctx, 500, 600, 470, PAGE_1, { oldPage: PAGE_31, flipK: ease(flipK) });
  if (flipK > .1 && flipK < .95) { sparkle(ctx, 235, 420, 34, .9); sparkle(ctx, 770, 480, 26, .85); sparkle(ctx, 720, 800, 22, .8); }
  // Tao kiri menoleh kaget
  drawStick(ctx, C(TAO, {
    x: 205, y: FLOOR, s: 640, lean: .05, headTilt: -.12,
    arms: { L: [.35, -.2], R: { ik: [.3, -.62], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [.8, -.7], mouth: 'o', browUp: 1 },
  }));
  // Pak Darman kanan menunjuk kalender, mata melotot
  const sh = shake(t, 3.2, 1.6, 4);
  drawStick(ctx, C(DARMAN, {
    x: 858 + sh[0], y: FLOOR, s: 680, lean: -.06, headTilt: .1,
    arms: { L: { ik: [-.34, -.78], bend: 1 }, R: [1.15, -.5] },
    legs: { L: [.2, -.08], R: [.2, -.08] },
    face: { eyes: 'wide', look: [-.85, -.75], mouth: 'o', browUp: 1.2 },
  }));
  sweat(ctx, 742, 1085 + Math.sin(t * 9) * 7, 30, .95);
  sweat(ctx, 968, 1120 + Math.cos(t * 8) * 7, 24, .9);
  const k = clamp((lt - .55) / .45) * clamp((3.75 - lt) / .4);
  fitText(ctx, 'LONCAT SETAHUN?!', 540, 1015, 96, '#ffd23a', 900, k);
} });
// 2 — Pak Darman memeluk celengan ayam, takut sewa dobel
SHOTS.push({ start: S[1], end: S[2], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .012);
  warungBG(ctx, t, cam, { sunK: .62 });
  applyCam(ctx, cam, 1);
  drawCalendar(ctx, 300, 540, 300, PAGE_1, {});
  drawWallClock(ctx, 880, 470, 105, t);
  drawStick(ctx, C(TAO, {
    x: 238, y: FLOOR, s: 640, lean: .03, headTilt: .08,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [.75, -.3], mouth: 'flat', browUp: .5, blink: blinkAt(t, [S[1] + 3.2]) },
  }));
  const sh = shake(t, 4.5, 1.9, 7);
  drawStick(ctx, C(DARMAN, {
    x: 745 + sh[0], y: FLOOR, s: 700, lean: -.04, bob: Math.abs(Math.sin(t * 7)) * .006,
    arms: { L: { ik: [-.2, -.42], bend: 1 }, R: { ik: [.2, -.42], bend: -1 } },
    legs: { L: [.22, -.1], R: [.22, -.1] },
    face: { eyes: 'wide', look: [-.5, -.2], mouth: 'o', browUp: 1.1 },
  }));
  drawCelengan(ctx, 745 + sh[0], 1362, 132, t);
  for (let i = 0; i < 4; i++) {
    const ph = (t * .85 + i * .27) % 1;
    sweat(ctx, 745 + (i - 1.5) * 105 + Math.sin(t * 6 + i) * 12, 1060 - ph * 95, 25 - ph * 7, 1 - ph * .6);
  }
  const k = clamp((lt - .7) / .45);
  if (k > 0) {
    burst(ctx, 745, 905, 118 * backOut(k), 11, '#ffd23a', 8, .62);
    fitText(ctx, 'SEWA x2?!', 745, 905, 74, '#e0392f', 330, k);
  }
  if (lt > 3.4) labelTag(ctx, 430, 1010, 'sewa dobel dong?!', clamp((lt - 3.4) / .5), '#ffd23a', 50);
} });
// 3 — Tao membalik halaman satu-satu: kemarin -> hari ini -> besok
SHOTS.push({ start: S[2], end: S[3], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .01);
  warungBG(ctx, t, cam, { sunK: .7 });
  applyCam(ctx, cam, 1);
  const pages = [
    { top: 'KEMARIN', big: '30', sub: '30 DESEMBER', col: '#2f63c9' },
    { top: 'HARI INI', big: '31', sub: '31 DESEMBER', col: '#2f63c9' },
    { top: 'BESOK', big: '1', sub: '1 JANUARI', col: '#e0392f' },
  ];
  // tiga kali balik halaman pelan, tiap 2,1 dtk
  const step = Math.min(2, Math.floor(Math.max(0, lt - .8) / 2.1));
  const local = Math.max(0, lt - .8) - step * 2.1;
  const flipK = step < 2 ? ease(clamp((local - 1.15) / .85)) : ease(clamp((local - 1.3) / .8));
  const cur = pages[Math.min(2, step + (flipK > .55 ? 1 : 0))];
  const old = pages[step];
  drawCalendar(ctx, 585, 605, 500, cur, { oldPage: old, flipK: flipK > 0 && flipK < 1 ? flipK : 0 });
  // panah urutan hari di bawah kalender
  const labels = ['kemarin', 'hari ini', 'besok'];
  labels.forEach((lb, i) => {
    const on = i === Math.min(2, step + (flipK > .55 ? 1 : 0));
    labelTag(ctx, 300 + i * 245, 1018, lb, on ? 1 : .55, on ? '#ffd23a' : '#e8e0cc', 44);
    if (i < 2) drawArrow(ctx, 395 + i * 245, 1018, 440 + i * 245, 1018, '#e0392f', 13);
  });
  drawStick(ctx, C(TAO, {
    x: 212, y: FLOOR, s: 660, lean: .07, headTilt: -.08,
    arms: { L: POSE.hips.arms.L, R: { ik: [.34, -.7], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.65], mouth: 'smile', browUp: .8 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: FLOOR, s: 660, lean: -.03, headTilt: .12,
    arms: { L: { ik: [-.18, -.4], bend: 1 }, R: { ik: [.18, -.4], bend: -1 } },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'normal', look: [-.8, -.6], mouth: 'flat', browUp: .7, blink: blinkAt(t, [S[2] + 4.4]) },
  }));
  drawCelengan(ctx, 905, 1372, 108, 0);
} });
// 4 — jam berdetak normal, matahari terbit sekali, Miko menguap: hari ganti satu
SHOTS.push({ start: S[3], end: S[4], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012);
  warungBG(ctx, t, cam, { sunK: clamp(.25 + lt / 6.5) });
  applyCam(ctx, cam, 1);
  drawWallClock(ctx, 540, 520, 168, t);
  drawCalendar(ctx, 888, 565, 265, PAGE_1, {});
  // lingkaran penanda satu hari
  ctx.save(); ctx.setLineDash([22, 16]); ctx.lineWidth = 9; ctx.strokeStyle = '#3fa35b';
  ctx.beginPath(); ctx.arc(540, 520, 218, -Math.PI / 2, -Math.PI / 2 + clamp(lt / 5.6) * TAU); ctx.stroke();
  ctx.restore();
  labelTag(ctx, 540, 830, '1 hari saja', clamp((lt - 1.2) / .5), '#bfe8b0', 54);
  drawStick(ctx, C(TAO, {
    x: 262, y: FLOOR, s: 660, lean: .05, headTilt: -.1,
    arms: { L: POSE.hips.arms.L, R: { ik: [.36, -.72], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.7, -.7], mouth: 'smile', browUp: .9 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 800, y: FLOOR, s: 680, lean: -.02, headTilt: .06,
    arms: { L: [.35, -.15], R: [.35, -.15] },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'normal', look: [-.6, -.65], mouth: 'smile', browUp: .6, blink: blinkAt(t, [S[3] + 3.6]) },
  }));
  drawCelengan(ctx, 938, 1665, 98, 0);
  // Miko tidur di karpet, menguap berkala
  const yawn = (lt % 3.4) > 2.5;
  drawCat(ctx, 468, 1725, 118, { pose: 'sleep', t, eyes: 'closed', mouth: yawn ? 'yawn' : 'smile', zzz: !yawn });
} });
// 5 — Pak Darman lega, garuk kepala: cuma halaman berikutnya
SHOTS.push({ start: S[4], end: S[5], tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05 + lt * .012);
  warungBG(ctx, t, cam, { sunK: .95 });
  applyCam(ctx, cam, 1);
  drawCalendar(ctx, 315, 560, 330, PAGE_1, {});
  drawWallClock(ctx, 855, 480, 110, t);
  drawStick(ctx, C(TAO, {
    x: 245, y: FLOOR, s: 640, lean: .04, bob: Math.sin(t * 2.6) * .004,
    arms: { L: POSE.hips.arms.L, R: [.42, -.3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, -.35], mouth: 'smile', browUp: .8 },
  }));
  const scratch = Math.sin(t * 10) * .05;
  drawStick(ctx, C(DARMAN, {
    x: 740, y: FLOOR, s: 700, lean: -.03, headTilt: .14 + scratch * .4,
    arms: { L: [.35, -.15], R: { ik: [.3 + scratch, -.82], bend: -1 } },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: { eyes: 'normal', look: [-.7, -.45], mouth: 'smile', browUp: .9, blink: blinkAt(t, [S[4] + 2.8, S[4] + 5.4]) },
  }));
  drawCelengan(ctx, 955, 1665, 105, 0);
  if (lt > 1.6) labelTag(ctx, 560, 1005, 'cuma halaman berikutnya', clamp((lt - 1.6) / .5), '#bfe8b0', 48);
  sparkle(ctx, 470, 760, 30, clamp((lt - 2.2) / .6));
  sparkle(ctx, 640, 700, 22, clamp((lt - 2.7) / .6));
} });
// 6 — PUNCHLINE: bayar utang tahun lalu pakai koin cokelat, digigit separuh
SHOTS.push({ start: S[5], end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04 + lt * .01);
  warungBG(ctx, t, cam, { sunK: 1 });
  applyCam(ctx, cam, 1);
  drawCalendar(ctx, 540, 520, 340, PAGE_1, {});
  drawTable(ctx, 540, 1505, 860);
  const biteK = clamp((lt - 3.6) / .5);
  const coinX = lerp(790, 572, ease(clamp((lt - .5) / 1.1)));
  const coinY = lerp(1210, 1438, ease(clamp((lt - .5) / 1.1))) - Math.sin(clamp((lt - .5) / 1.1) * Math.PI) * 60
    - ease(clamp((lt - 2.9) / .7)) * 235 + ease(clamp((lt - 4.3) / .6)) * 95;
  drawStick(ctx, C(TAO, {
    x: 238, y: FLOOR, s: 660, lean: .05, bob: lt > 4.8 ? Math.abs(Math.sin(t * 8)) * .012 : Math.sin(t * 2.6) * .004,
    arms: lt > 4.8
      ? { L: [.8, -.4], R: { ik: [.34, -.55], bend: -1 } }
      : { L: POSE.hips.arms.L, R: [.42, -.3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: lt > 4.8
      ? { eyes: 'happy', look: [.8, -.2], mouth: 'grin', browUp: 1 }
      : { eyes: 'normal', look: [.8, -.3], mouth: 'smile', browUp: .7 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 845, y: FLOOR, s: 690, lean: -.05, headTilt: lt > 3.4 && lt < 4.4 ? -.16 : .05,
    arms: lt < 1.7
      ? { L: [.35, -.15], R: { ik: [-.3, -.5], bend: -1 } }
      : lt > 2.8 && lt < 4.5
        ? { L: [.35, -.15], R: { ik: [-.06, -.72], bend: -1 } }
        : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.18, -.06], R: [.18, -.06] },
    face: lt > 3.4 && lt < 4.5
      ? { eyes: 'happy', look: [-.4, .2], mouth: 'teeth', browUp: .8 }
      : { eyes: 'happy', look: [-.75, -.25], mouth: 'grin', browUp: .9 },
  }));
  drawCoinChoc(ctx, coinX, coinY, 92, ease(biteK), Math.sin(t * 2) * .05);
  drawCat(ctx, 540, 1740, 105, { pose: 'sit', t, eyes: lt > 4.8 ? 'wide' : 'open', mouth: lt > 4.8 ? 'o' : 'smile', look: [.5, -.6] });
  const k = clamp((lt - 4.85) / .45);
  if (k > 0) fitText(ctx, 'KOIN COKELAT!', 540, 985, 92, '#ffd23a', 860, k);
  if (lt > 6.6) labelTag(ctx, 540, 1095, 'kalender di rumahmu sudah diganti?', clamp((lt - 6.6) / .5), '#fff3cf', 44);
  // confetti tahun baru pelan
  const R = rng(31);
  for (let i = 0; i < 26; i++) {
    const cx = R() * 1080, cy = ((R() * 1500 + t * (55 + R() * 60)) % 1600) - 60;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 2 + i);
    ctx.fillStyle = ['#e0392f', '#f2b52a', '#3fa35b', '#4db2f0'][i % 4];
    ctx.globalAlpha = .8; ctx.fillRect(-11, -5, 22, 10); ctx.restore();
  }
} });
