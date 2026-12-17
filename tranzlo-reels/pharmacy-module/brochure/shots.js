// Captures screens from the pharmacy video at 2x for the brochure.
const { chromium } = require('playwright'); const path = require('path');
const SH = [['dash', 221.4, '#v19 .dash'], ['expiry', 167.4, '#v14 .win'], ['allergy', 101.8, '#v9 .win'], ['reorder', 43.4, '#v4 .win']];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.resolve(__dirname, '..', 'index.html') + '?rec'); await p.waitForFunction(() => window.ready === true);
  await p.addStyleTag({ content: 'html,body,#v{background:transparent!important}' });
  for (const [n, t, sel] of SH) { await p.evaluate(t => window.renderAt(t), t); const bb = await p.locator(sel).first().boundingBox(); const pad = n === 'dash' ? 60 : 0; await p.screenshot({ omitBackground: true, path: path.join(__dirname, 'shots', n + '.png'), clip: { x: bb.x - 4, y: bb.y - 4, width: bb.width + 8 + pad / 3, height: bb.height + 8 + pad } }); }
  await b.close(); })();
