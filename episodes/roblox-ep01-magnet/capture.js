// Capture "Tas Tahu Duluan" ep01 magnet frames via Playwright hf-seek.
// One worker encodes its own contiguous frame range to a silent mp4 segment
// (JPEG screenshots piped to ffmpeg). Deterministic: renderAt(t) is pure in t.
// Usage: node capture.js <label> <startFrame> <endFrameInclusive> <out.mp4>
// Env: WORK_DIR (folder with index.html/fonts/vendor), FPS (default 60).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const HERE = __dirname;
const ROOT = process.env.WORK_DIR || path.join(HERE, 'work');
const FPS = Number(process.env.FPS || 60);
const label = process.argv[2] || 'w';
const start = Number(process.argv[3]);
const end = Number(process.argv[4]);
const out = process.argv[5];
if (!Number.isFinite(start) || !Number.isFinite(end) || !out) {
  console.error('usage: node capture.js <label> <start> <end> <out.mp4>');
  process.exit(2);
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
  const browser = await chromium.launch({
    ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
    args: ['--no-sandbox', '--enable-webgl', '--ignore-gpu-blocklist',
           '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  let pageErrors = 0;
  page.on('pageerror', (e) => { pageErrors++; console.log(`[${label}] PAGEERROR`, e.message); });
  // First render at load = this worker's first frame (saves a wasted render).
  await page.addInitScript((t) => { window.__hfThreeTime = t; }, start / FPS);
  await page.goto(`http://127.0.0.1:${port}/index.html`, { timeout: 900000, waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  console.log(`[${label}] loaded in ${((Date.now() - t0) / 1000).toFixed(1)}s, frames ${start}-${end}`);
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS),
    '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16',
    '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  let done = 0;
  for (let f = start; f <= end; f++) {
    if (f !== start) {
      await page.evaluate((t) => window.dispatchEvent(new CustomEvent('hf-seek', { detail: { time: t } })), f / FPS);
    }
    const buf = await page.screenshot({ type: 'jpeg', quality: 92, timeout: 900000 });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    done++;
    if (done % 30 === 0 || f === end) {
      console.log(`[${label}] ${done}/${end - start + 1} frame ${f} elapsed ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
  }
  ff.stdin.end();
  const code = await new Promise((r) => ff.on('close', r));
  await browser.close();
  server.close();
  if (code !== 0) { console.error(`[${label}] ffmpeg exit ${code}`); process.exit(1); }
  if (pageErrors) { console.error(`[${label}] ${pageErrors} page errors`); process.exit(1); }
  console.log(`[${label}] done ${done} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s -> ${out}`);
})().catch((e) => { console.error(`[${label}]`, e); process.exit(1); });
