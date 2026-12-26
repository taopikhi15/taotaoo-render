// ---------- Taotaoo: Kenapa Ban Sepeda Kempis di Pagi Dingin? (KONTROL ±58 dtk) ----------
// S = start tiap line VO (audio/timing.json), TOTAL 58.0, 60fps (lib.js)
// Kemasan: Darman nuduh ditusuk -> Tao buktikan udara menyusut+merembes -> selimut ban.
const S = [0.15, 6.0, 12.0, 20.0, 28.0, 36.0, 44.0, 46.9, 50.5, 54.8];
const TOTAL = 58.0;
const TAO = { cols: ['#f6f1e8', '#f6f1e8'], hat: 'buzz', skin: '#d99a63', belt: false, shorts: '#232025' };
const DARMAN = { cols: ['#f8f6f0', '#f8f6f0'], hat: 'bald', skin: '#eab27e', belt: false, sarung: true, mustache: true };
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const blinkAt = (t, times) => times.some(x => t > x && t < x + .12) ? 1 : 0;
const camBase = (t, z = 1.02, y = 1010) => { const hh = handheld(t, 3); return { x: 540 + hh[0], y: y + hh[1], z, r: Math.sin(t * .5) * .004 }; };
const SHOTS = [];
// 1 HOOK Darman di sepeda ban kempis gepeng, Tao memegang pompa
SHOTS.push({ start: 0, end: 6.0, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03);
  pagiBG(ctx, t, cam, { warm: 0 });
  const bike = drawBicycle(ctx, 470, 1760, 1.02, { flat: 1, pedal: .7 });
  drawStick(ctx, C(DARMAN, {
    x: 400, y: 1495, s: 610, shadow: false, bob: Math.sin(t * 7) * .008, lean: .1, headTilt: -.07,
    arms: { L: { ik: [.58, -.42], bend: -1 }, R: { ik: [.66, -.36], bend: -1 } },
    legs: { L: [.52, -.75], R: [.3, -.3] },
    face: { eyes: 'wide', look: [.7, -.2], mouth: 'o', browUp: 1.1, browAng: -.4 },
  }));
  drawPump(ctx, 945, 1805, 1.0, 0);
  drawStick(ctx, C(TAO, {
    x: 790, y: 1805, s: 590, flip: -1, bob: Math.sin(t * 2.7) * .006, lean: -.05,
    arms: { L: { ik: [-.55, -.5], bend: 1 }, R: [.45, -.3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'wide', look: [-.8, .3], mouth: 'o', browUp: 1 },
  }));
  labelTag(ctx, 385, 1560, 'ban kempis gepeng!', clamp(lt / .45), '#ffb03a', 56);
  fitText(ctx, 'DITUSUK ORANG?!', 540, 330, 92, '#ffd23a', 860, clamp((lt - .7) / .45) * clamp((5.6 - lt) / .4));
} });
// 2 Tao menahan sepeda, menunjuk ban + pagi dingin berkabut
SHOTS.push({ start: 6.0, end: 12.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03 + lt * .01);
  pagiBG(ctx, t, cam, { warm: .12 });
  drawBicycle(ctx, 590, 1765, 1.0, { flat: .95, pedal: .7 });
  drawStick(ctx, C(TAO, {
    x: 245, y: 1805, s: 625, bob: Math.sin(t * 2.8) * .006, lean: .08,
    arms: { L: [.42, -.25], R: { ik: [.68, -.38], bend: -1 } },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, .25], mouth: 'smile', browUp: .9, blink: blinkAt(t, [8.6]) },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 915, y: 1805, s: 605, flip: -1, bob: Math.sin(t * 2.3) * .005, lean: -.05, headTilt: .06,
    arms: { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'normal', look: [-.8, .3], mouth: 'flat', browUp: .5, browAng: -.2 },
  }));
  // napas dingin Tao
  for (let i = 0; i < 3; i++) {
    const ph = (t * .9 + i / 3) % 1;
    puff(ctx, 330 + ph * 95, 1300 - ph * 26, 15 + ph * 26, t, '#eef6f8', i + 4, .55 * (1 - ph));
  }
  if (lt > 1.6) labelTag(ctx, 560, 560, 'pagi dingin berkabut', clamp((lt - 1.6) / .5) * clamp((5.6 - lt) / .4), '#bfe9ff', 56);
} });
// 3 potongan ban transparan: titik udara merapat, termometer turun
SHOTS.push({ start: 12.0, end: 20.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.02 + lt * .012, 980);
  pagiBG(ctx, t, cam, { warm: .05, house: false });
  const spread = lerp(.85, .08, clamp(lt / 5.2));
  drawTireCutaway(ctx, 480, 960, 1.02, spread, t);
  drawThermometer(ctx, 905, 950, 1.05, lerp(.75, .08, clamp(lt / 5.2)));
  // kepingan salju / hawa dingin
  const R = rng(97); ctx.save(); ctx.strokeStyle = 'rgba(190,230,255,.9)'; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const x = 60 + R() * 960, y = ((R() * 1500 + t * 130) % 1500) + 180, r = 11 + R() * 12;
    ctx.lineWidth = 4.5;
    for (let a = 0; a < 3; a++) {
      const ang = a * Math.PI / 3 + t * .4;
      line(ctx, x - Math.cos(ang) * r, y - Math.sin(ang) * r, x + Math.cos(ang) * r, y + Math.sin(ang) * r, 4.5, 'rgba(190,230,255,.9)');
    }
  }
  ctx.restore();
  if (lt > 2) fitText(ctx, 'UDARA MENYUSUT', 480, 360, 86, '#bfe9ff', 820, clamp((lt - 2) / .5));
  if (lt > 4.6) labelTag(ctx, 480, 1575, 'tekanan turun', clamp((lt - 4.6) / .5), '#ffb03a', 58);
} });
// 4 matahari naik, titik udara menyebar, ban mengembang lagi
SHOTS.push({ start: 20.0, end: 28.0, tr: 'whip', draw(ctx, lt, t) {
  const warm = clamp(lt / 6.4);
  const cam = camBase(t, 1.06 - lt * .01, 990);
  pagiBG(ctx, t, cam, { warm, house: false, fog: 1 - warm });
  const spread = lerp(.1, .95, easeOut(warm));
  drawTireCutaway(ctx, 470, 940, .98, spread, t);
  drawThermometer(ctx, 900, 940, 1.0, lerp(.1, .92, easeOut(warm)));
  if (lt > 4.6) {
    const k = clamp((lt - 4.6) / 1.6);
    ctx.save(); ctx.globalAlpha = k;
    drawBicycle(ctx, 540, 1815, .82, { flat: lerp(.8, .08, k), pedal: .7 });
    ctx.restore();
  }
  if (lt > 2.2) fitText(ctx, 'HANGAT = MENGEMBANG', 480, 350, 78, '#ffd23a', 860, clamp((lt - 2.2) / .5));
} });
// 5 zoom katup: udara merembes pelan, kalender berganti hari
SHOTS.push({ start: 28.0, end: 36.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04, 990);
  pagiBG(ctx, t, cam, { warm: .55, house: false, fog: 0 });
  // roda besar sebagian + katup menonjol
  drawWheel(ctx, 430, 1010, 360, .18, 0);
  const vx = 430 + Math.cos(-.7) * 360, vy = 1010 + Math.sin(-.7) * 360;
  ctx.save(); ctx.translate(vx, vy); ctx.rotate(-.7 + Math.PI / 2);
  rrect(ctx, -17, -96, 34, 104, 12); fillStroke(ctx, '#3a3f46', 6);
  rrect(ctx, -24, -122, 48, 34, 10); fillStroke(ctx, '#f2c230', 6);
  ctx.restore();
  // titik udara lolos satu-satu sangat pelan dari katup + dinding ban
  for (let i = 0; i < 5; i++) {
    const ph = (t * .34 + i / 5) % 1;
    circle(ctx, vx + 44 + ph * 190, vy - 74 - ph * 120 + Math.sin(t * 2 + i) * 12, 10 + ph * 13);
    ctx.save(); ctx.globalAlpha = .9 * (1 - ph); ctx.fillStyle = '#9fd8f2'; ctx.fill();
    ctx.lineWidth = 4; ctx.strokeStyle = '#2f7fc9'; ctx.stroke(); ctx.restore();
  }
  const R = rng(103);
  for (let i = 0; i < 4; i++) {
    const ph = (t * .22 + i / 4 + .13) % 1, a = -2.4 + i * .8;
    circle(ctx, 430 + Math.cos(a) * (372 + ph * 130), 1010 + Math.sin(a) * (372 + ph * 130), 8 + ph * 10);
    ctx.save(); ctx.globalAlpha = .8 * (1 - ph); ctx.fillStyle = '#9fd8f2'; ctx.fill(); ctx.restore();
  }
  const day = 1 + Math.floor(clamp(lt / 7.4) * 6.99);
  drawCalendar(ctx, 890, 560, 1.0, day);
  labelTag(ctx, 540, 420, 'merembes pelan-pelan...', clamp(lt / .5), '#ffffff', 56);
  if (lt > 3.4) labelTag(ctx, 470, 1520, 'lewat karet + katup', clamp((lt - 3.4) / .5), '#ffd23a', 54);
} });
// 6 Tao memompa sampai pas, Darman menekan ban mengangguk
SHOTS.push({ start: 36.0, end: 44.0, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.03);
  pagiBG(ctx, t, cam, { warm: .8, fog: 0 });
  const pumped = clamp(lt / 4.6);
  drawBicycle(ctx, 600, 1765, 1.0, { flat: lerp(.9, .05, easeOut(pumped)), pedal: .7 });
  const press = (Math.sin(t * 4.6) + 1) / 2;
  drawPump(ctx, 300, 1805, 1.05, lt < 4.8 ? press : 0);
  drawStick(ctx, C(TAO, {
    x: 300, y: 1805, s: 615, bob: lt < 4.8 ? press * .02 : Math.sin(t * 2.7) * .006, lean: .1,
    arms: lt < 4.8
      ? { L: { ik: [-.34, -.78 + press * .18], bend: 1 }, R: { ik: [.34, -.78 + press * .18], bend: -1 } }
      : { L: [.42, -.25], R: { ik: [.6, -.8], bend: -1 } },
    legs: { L: [.2, -.06], R: [.16, -.05] },
    face: { eyes: lt < 4.8 ? 'normal' : 'happy', look: [.6, .2], mouth: lt < 4.8 ? 'flat' : 'grin', browUp: .8 },
  }));
  drawStick(ctx, C(DARMAN, {
    x: 905, y: 1805, s: 605, flip: -1, bob: Math.sin(t * 2.5) * .006, lean: -.12,
    arms: lt > 4.8
      ? { L: { ik: [-.6, -.34], bend: 1 }, R: [2.3 + Math.sin(t * 6) * .2, .3] }
      : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: lt > 4.8 ? 'happy' : 'wide', look: [-.75, .35], mouth: lt > 4.8 ? 'grin' : 'o', browUp: 1 },
  }));
  if (lt > 4.9) labelTag(ctx, 660, 1230, 'pas! keras lagi', clamp((lt - 4.9) / .5), '#7ed957', 56);
  if (lt > 6.1) labelTag(ctx, 540, 520, 'cepat kempis lagi = curiga bocor halus', clamp((lt - 6.1) / .5), '#ffb03a', 50);
} });
// 7 Darman garuk kepala malu, Tao tersenyum (dua line)
SHOTS.push({ start: 44.0, end: 50.5, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.05, 1000);
  pagiBG(ctx, t, cam, { warm: .92, fog: 0 });
  drawBicycle(ctx, 545, 1795, .86, { flat: .05, pedal: .7 });
  drawStick(ctx, C(DARMAN, {
    x: 820, y: 1805, s: 630, flip: -1, bob: Math.sin(t * 2.2) * .005, lean: -.05, headTilt: .09,
    arms: lt < 2.9
      ? { L: { ik: [-.3, -1.02], bend: 1 }, R: POSE.hips.arms.R }
      : { L: POSE.hips.arms.L, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: lt < 2.9 ? 'wide' : 'happy', look: [-.7, -.15], mouth: lt < 2.9 ? 'o' : 'smile', browUp: 1 },
    blush: lt < 2.9,
  }));
  drawStick(ctx, C(TAO, {
    x: 260, y: 1805, s: 625, bob: Math.sin(t * 2.8) * .006, lean: .05,
    arms: { L: POSE.hips.arms.L, R: lt > 2.9 ? { ik: [.55, -.82], bend: -1 } : [.45, -.3] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.75, -.2], mouth: 'grin', browUp: .9, blink: blinkAt(t, [47.8]) },
  }));
  if (lt > 3.1) labelTag(ctx, 540, 500, 'kedinginan aja, Pak', clamp((lt - 3.1) / .45), '#bfe9ff', 58);
} });
// 8 PUNCHLINE Darman menyelimuti ban, menepuk sayang
SHOTS.push({ start: 50.5, end: 54.8, tr: 'whip', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  pagiBG(ctx, t, cam, { warm: 1, fog: 0 });
  const tuck = clamp(lt / 1.5);
  ctx.save(); ctx.globalAlpha = 1;
  drawBicycle(ctx, 500, 1765, 1.02, { flat: .05, pedal: .7, blanket: tuck > .35 });
  ctx.restore();
  if (tuck <= .35) { // selimut melayang masuk
    ctx.save(); ctx.translate(lerp(830, 290, easeOut(tuck / .35)), lerp(900, 1430, easeOut(tuck / .35))); ctx.rotate(-.2);
    rrect(ctx, -190, -130, 380, 260, 36); fillStroke(ctx, '#3e9db8', 8);
    for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.28)' : 'rgba(20,80,110,.22)'; ctx.fillRect(-190, -130 + i * 54, 380, 25); }
    ctx.restore();
  }
  drawStick(ctx, C(DARMAN, {
    x: 855, y: 1805, s: 620, flip: -1, bob: Math.sin(t * 2.4) * .006, lean: -.14, headTilt: .07,
    arms: { L: { ik: [-.66, -.36 + Math.sin(t * 3.2) * .05], bend: 1 }, R: { ik: [-.52, -.58], bend: 1 } },
    legs: { L: [.18, -.06], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.8, .4], mouth: 'smile', browUp: .8 },
    blush: true,
  }));
  drawStick(ctx, C(TAO, {
    x: 175, y: 1805, s: 580, bob: Math.abs(Math.sin(t * 4)) * .008, lean: .05,
    arms: { L: POSE.hips.arms.L, R: [.5, -.35] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [.8, .25], mouth: 'grin', browUp: 1 },
  }));
  for (let i = 0; i < 3; i++) {
    const ph = (t * .7 + i / 3) % 1;
    ctx.save(); ctx.globalAlpha = .85 * (1 - ph);
    text(ctx, 'z', 300 + ph * 60, 1280 - ph * 130, 44 + ph * 30, '#bfe3ff', INK, 6);
    ctx.restore();
  }
  if (lt > 1.2) labelTag(ctx, 470, 560, 'biar nggak kedinginan', clamp((lt - 1.2) / .45), '#ffd23a', 56);
} });
// 9 CTA Tao ke kamera, Darman masih menyelimuti ban di latar
SHOTS.push({ start: 54.8, end: TOTAL, tr: 'cut', draw(ctx, lt, t) {
  const cam = camBase(t, 1.04);
  pagiBG(ctx, t, cam, { warm: 1, fog: 0 });
  drawBicycle(ctx, 720, 1785, .88, { flat: .05, pedal: .7, blanket: true });
  drawStick(ctx, C(DARMAN, {
    x: 930, y: 1805, s: 585, flip: -1, bob: Math.sin(t * 2.3) * .005, lean: -.13,
    arms: { L: { ik: [-.62, -.38 + Math.sin(t * 3.2) * .05], bend: 1 }, R: POSE.hips.arms.R },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [-.8, .4], mouth: 'smile', browUp: .7 },
  }));
  drawStick(ctx, C(TAO, {
    x: 295, y: 1805, s: 645, bob: Math.abs(Math.sin(t * 3.4)) * .009, lean: .04,
    arms: { L: [.4, -.2], R: [2.5 + Math.sin(t * 9) * .38, .28] },
    legs: { L: [.16, -.05], R: [.16, -.05] },
    face: { eyes: 'happy', look: [0, -.1], mouth: 'grin', browUp: 1 },
  }));
  fitText(ctx, 'KEMPIS PAGI-PAGI?', 540, 320, 88, '#ffd23a', 880, clamp(lt / .45));
} });
