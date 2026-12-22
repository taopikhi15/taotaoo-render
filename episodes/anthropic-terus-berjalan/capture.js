// Capture /anthropic frames via Playwright hf-seek, one worker's strided subset.
// HyperFrames render/snapshot navigation times out (10 s) on this template in
// SwiftShader, so frames are captured directly: seek to frame/60, screenshot.
// Usage: node capture.js <worker> <workers> [totalFrames]
// Env: ONLY_FRAMES=200,201 limits capture (local smoke test).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const http = require('http');

const HERE = __dirname;
const ROOT = path.join(HERE, 'work');
const OUT = path.join(HERE, 'frames');
const FPS = 60;
const worker = Number(process.argv[2] || 0);
const workers = Number(process.argv[3] || 1);
const total = Number(process.argv[4] || 264);
const only = process.env.ONLY_FRAMES
  ? process.env.ONLY_FRAMES.split(',').map(Number)
  : null;
const frames = [];
for (let f = worker; f < total; f += workers) {
  if (!only || only.includes(f)) frames.push(f);
}
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2' };

(async () => {
  const t0 = Date.now();
  const server = http.createServer((req, res) => {
    const p = path.join(ROOT, req.url === '/' ? 'index.html' : req.url.split('?')[0]);
    fs.readFile(p, (e, d) => {
      if (e) { res.writeHead(404); res.end(); }
      else { res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); res.end(d); }
    });
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
    args: ['--no-sandbox', '--enable-webgl', '--ignore-gpu-blocklist',
           '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('pageerror', (e) => console.log(`[w${worker}] PAGEERROR`, e.message));
  await page.goto(`http://127.0.0.1:${port}/index.html`, { timeout: 900000, waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  console.log(`[w${worker}] loaded in ${((Date.now() - t0) / 1000).toFixed(1)}s, ${frames.length} frames`);
  let done = 0;
  for (const f of frames) {
    const out = path.join(OUT, `frame-${String(f).padStart(4, '0')}.png`);
    if (fs.existsSync(out) && fs.statSync(out).size > 100000) { done++; continue; }
    await page.evaluate((t) => window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t } })), f / FPS);
    await page.screenshot({ path: out, timeout: 900000 });
    done++;
    if (done % 10 === 0 || done === frames.length) {
      console.log(`[w${worker}] ${done}/${frames.length} frame ${f} elapsed ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }
  await browser.close();
  server.close();
  console.log(`[w${worker}] done ${done} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
})().catch((e) => { console.error(`[w${worker}]`, e); process.exit(1); });
