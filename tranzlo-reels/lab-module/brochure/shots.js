// Captures screens from the lab video at 2x for the brochure.
const { chromium } = require('playwright'); const path = require('path');
const SH = [['result', 92.5, '#v8 .win'], ['outsource', 186.5, '#v15 .win'], ['verify', 148.5, '#v12 .win'], ['awaiting', 132.5, '#v11 .card'], ['dash', 214.5, '#v18 .dash']];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html') + '?rec'); await p.waitForFunction(() => window.ready === true);
  for (const [n, t, sel] of SH) { await p.evaluate(t => window.renderAt(t), t); const bb = await p.locator(sel).first().boundingBox(); const pad = n === 'dash' ? 60 : 0; await p.screenshot({ path: path.join(__dirname, 'shots', n + '.png'), clip: { x: bb.x - 4, y: bb.y - 4, width: bb.width + 8 + pad / 3, height: bb.height + 8 + pad } }); }
  await b.close(); })();
