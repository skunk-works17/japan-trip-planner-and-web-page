const { chromium } = require('playwright');
const fs = require('fs');
const BASE = process.env.BASE || 'http://127.0.0.1:8765/';
const OUT = process.env.SHOTS || 'shots';
fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; pg.on('pageerror', e => errs.push('pageerror: ' + e.message)); pg.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text())) errs.push(m.text()); });
  await pg.goto(BASE + 'index.html#today'); await pg.waitForTimeout(3500);
  const is3d = await pg.evaluate(() => !!document.querySelector('.scene.is3d canvas.three'));
  await pg.screenshot({ path: OUT + '/today.png' });
  const out = { is3d };
  for (const t of ['days', 'bookings', 'money', 'guide', 'sos']) {
    await pg.click(`nav.tabs a[data-tab="${t}"]`); await pg.waitForTimeout(500);
    out[t] = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight }));
    await pg.screenshot({ path: `${OUT}/${t}.png` });
  }
  // interactions
  await pg.click('nav.tabs a[data-tab="days"]'); await pg.click('.daystrip [data-day="d4"]'); await pg.waitForTimeout(300);
  await pg.click('#stop-d4b .tick'); await pg.waitForTimeout(300);
  out.seen = await pg.evaluate(() => document.querySelector('#stop-d4b .tick').getAttribute('aria-checked'));
  await pg.click('nav.tabs a[data-tab="money"]'); await pg.waitForTimeout(300);
  out.money = await pg.textContent('#v-money .big');
  await pg.fill('#spAmt', '2400'); await pg.selectOption('#spCat', 'food'); await pg.click('#spendForm button[type=submit]'); await pg.waitForTimeout(300);
  await pg.click('#v-money details.mrow:nth-of-type(5) summary'); await pg.waitForTimeout(200);
  out.pace = await pg.evaluate(() => (document.querySelector('#v-money details.mrow[open]') || {}).innerText);
  out.errs = errs;
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
