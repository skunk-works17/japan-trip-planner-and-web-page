const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8765/';
const OUT = process.env.SHOTS || 'shots';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; pg.on('pageerror', e => errs.push('pageerror: ' + e.message)); pg.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) errs.push(m.text()); });
  await pg.goto(BASE + 'index.html?r=9#today'); await pg.waitForTimeout(1500);
  const out = { hero: await pg.evaluate(() => !!document.querySelector('.scene svg.art')) };
  for (const t of ['days', 'bookings', 'money', 'guide', 'sos', 'today']) { await pg.click(`nav.tabs a[data-tab="${t}"]`); await pg.waitForTimeout(250); out[t] = await pg.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]); }
  await pg.click('nav.tabs a[data-tab="days"]'); await pg.click('.daystrip [data-day="d7"]'); await pg.waitForTimeout(250);
  await pg.click('#v-days details.g summary >> text=Where to eat'); await pg.waitForTimeout(200);
  out.food = await pg.$$eval('#v-days details.g[open] .gitem h4', l => l.map(x => x.textContent.trim()));
  await pg.screenshot({ path: OUT + '/days-food.png' });
  await pg.click('.daystrip [data-day="d6"]'); await pg.waitForTimeout(200);
  await pg.click('[data-act="swap"]'); await pg.waitForTimeout(200); out.fuji = await pg.textContent('#v-days .collage h2, #v-days .sky h2');
  await pg.click('[data-act="swap"]'); await pg.waitForTimeout(200);
  await pg.click('#stop-d6b .tick'); out.tick = await pg.getAttribute('#stop-d6b .tick', 'aria-checked');
  await pg.click('nav.tabs a[data-tab="bookings"]'); await pg.waitForTimeout(200);
  await pg.click('#bk-kyotohotel summary'); await pg.check('input[data-bk="kyotohotel"][data-f="done"]'); await pg.waitForTimeout(900);
  out.stamp = await pg.evaluate(() => !!document.querySelector('#bk-kyotohotel .stamp svg'));
  await pg.click('nav.tabs a[data-tab="money"]'); await pg.waitForTimeout(200);
  out.total = await pg.textContent('#v-money .big');
  await pg.screenshot({ path: OUT + '/money.png' });
  out.saved = Object.keys(JSON.parse(await pg.evaluate(() => localStorage.getItem('jp27v1:all')))).join(',');
  out.sync = await pg.textContent('#syncLbl');
  out.errs = errs; console.log(JSON.stringify(out, null, 1)); await b.close();
})();
