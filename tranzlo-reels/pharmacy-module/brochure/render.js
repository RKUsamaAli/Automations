// Renders the brochure to PDF and page previews.
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.resolve(__dirname, 'index.html')); await p.evaluate(() => document.fonts.ready);
  const pages = p.locator('.page'); for (let i = 0; i < await pages.count(); i++) await pages.nth(i).screenshot({ path: path.join(__dirname, `page${i + 1}.png`) });
  await p.emulateMedia({ media: 'print' }); await p.pdf({ path: path.join(__dirname, 'tranzlo-pharmacy-brochure.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
  const of = await p.evaluate(() => [...document.querySelectorAll('.page')].map(pg => pg.scrollHeight - pg.clientHeight)); console.log('overflow', of);
  await b.close(); })();
