// Capture frame scene Three.js via Playwright.
// Usage: node capture.js <startFrame> <endFrameExclusive>   (tulis frames/fNNNNN.jpg)
//        node capture.js stills 1,6,10,41                   (tulis stills/s_T.jpg)
// Env: CHROME = path executable Chromium (lokal); di CI pakai Playwright Chromium.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const mode = process.argv[2];
  const browser = await chromium.launch({
    ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}),
    args: ['--allow-file-access-from-files', '--no-sandbox', '--enable-webgl',
           '--ignore-gpu-blocklist', '--use-gl=angle', '--use-angle=swiftshader',
           '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  await page.goto('file://' + path.join(__dirname, 'web', 'index.html'));
  await page.evaluate(async () => { await document.fonts.load('700 60px Poppins'); await document.fonts.ready; });
  const total = await page.evaluate(() => window.TOTAL_FRAMES);
  const fps = await page.evaluate(() => window.FPS);
  console.log('total frames', total, 'fps', fps);
  if (mode === 'stills') {
    fs.mkdirSync(path.join(__dirname, 'stills'), { recursive: true });
    for (const t of process.argv[3].split(',').map(Number)) {
      const d = await page.evaluate(f => { renderFrame(f); return grab(0.92); }, Math.round(t * fps));
      fs.writeFileSync(path.join(__dirname, 'stills', `s_${t.toFixed(2)}.jpg`), Buffer.from(d.split(',')[1], 'base64'));
      console.log('still', t);
    }
  } else {
    const f0 = Number(process.argv[2]), f1 = Math.min(Number(process.argv[3]), total);
    fs.mkdirSync(path.join(__dirname, 'frames'), { recursive: true });
    const t0 = Date.now();
    for (let f = f0; f < f1; f++) {
      const d = await page.evaluate(fr => { renderFrame(fr); return grab(0.92); }, f);
      fs.writeFileSync(path.join(__dirname, 'frames', `f${String(f).padStart(5, '0')}.jpg`),
        Buffer.from(d.split(',')[1], 'base64'));
      if ((f - f0) % 200 === 0) console.log(`frame ${f}/${f1} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    console.log(`done ${f0}-${f1} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
