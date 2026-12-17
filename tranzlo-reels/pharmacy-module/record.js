// Renders index.html frame by frame to an MP4 (1080x1920, 30 fps, no audio).
// Usage: node record.js [out.mp4] [fps] [from] [to]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const out = process.argv[2] || 'pharmacy-module.mp4', fps = +(process.argv[3] || 30), from = +(process.argv[4] || 0), to = +(process.argv[5] || 9999);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: (process.env.LAND ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 }), deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?rec' + (process.env.LAND ? '&land' : ''));
  await p.waitForFunction(() => window.ready === true, null, { timeout: 30000 });
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const dur = await p.evaluate(() => DUR); const n = Math.round((Math.min(to, dur) - from) * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => window.renderAt(t), from + i / fps);
    const buf = await p.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.log('frame', i, '/', n);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('done', out);
})();
