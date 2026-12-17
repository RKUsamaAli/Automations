const { chromium } = require('playwright'); const path = require('path');
const times = process.argv.slice(3).map(Number), dir = process.argv[2];
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: (process.env.LAND ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 }) });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'index.html') + '?rec' + (process.env.LAND ? '&land' : '')); await p.waitForFunction(() => window.ready === true);
  for (const t of times) { await p.evaluate(t => window.renderAt(t), t); await p.screenshot({ path: `${dir}/t${String(t).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 80 }); }
  await b.close(); })();
