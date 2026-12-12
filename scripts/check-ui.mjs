import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { preview } from 'astro';
const server = await preview({server:{host:'127.0.0.1',port:4383}});
let browser;
try {
  browser = await chromium.launch({executablePath:process.env.TEST_BROWSER});
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors=[];
  page.on('pageerror', err=>errors.push(err.message));
  const go=path=>page.goto('http://127.0.0.1:'+server.port+path);
  const urls=Array.from(readFileSync('dist/sitemap-0.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g),m=>new URL(m[1]).pathname);
  for(const width of [375, 1366]){
    await page.setViewportSize({width,height:830});
    for(const url of urls){
      assert.equal((await go(url)).status(),200);
      assert.equal(await page.locator('h1').count(),1,url);
      if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1)) errors.push(url+' overflow '+width);
      if(await page.locator('img:not([alt])').count()) errors.push(url+' missing alt');
    }
  }
  const tool=slug=>go('/b2b-meta-ads/tools/'+slug+'/');
  await tool('cpql-rule-calculator');
  await page.fill('#cpql-margin','1000');
  await page.fill('#cpql-cac-ratio','20');
  await page.fill('#cpql-close-rate','10');
  await page.fill('#cpql-qual-rate','50');
  assert.equal(await page.innerText('[data-out=targetCpl]'),'$10.00');
  const inputs=page.locator('[data-batch]');
  for(const [i,v] of ['75','5','0'].entries()) await inputs.nth(i).fill(v);
  assert.match(await page.innerText('[data-analysis]'),/无合格数/);
  await inputs.nth(2).fill('6');
  assert.ok(await page.isDisabled('[data-save]'));
  await inputs.nth(2).fill('3');
  assert.match(await page.innerText('[data-analysis]'),/25\.00/);
  await Promise.all([page.waitForEvent('download'),page.click('[data-save]')]);
  await page.fill('#cpql-qual-rate','101');
  assert.ok(await page.isHidden('.owen-kpi-grid'));
  await tool('wa-link-generator');
  await page.fill('#wa-phone','+1 415 555 0199');
  await page.fill('#wa-message','询价 & MOQ');
  await page.waitForSelector('[data-qr] img');
  assert.ok((await page.innerText('[data-wa-out=url]')).endsWith(encodeURIComponent('询价 & MOQ')));
  await Promise.all([page.waitForEvent('download'),page.click('[data-qr] a')]);
  await page.fill('#wa-phone','0123456789');
  assert.ok(await page.isHidden('[data-qr]'));
  await tool('lead-score');
  const fields=page.locator('#assessment select');
  for(let i=0;i<5;i++) await fields.nth(i).selectOption({index:1});
  assert.match(await page.innerText('#assessment p'),/5 \/ 5/);
  await fields.nth(4).selectOption({index:2});
  assert.match(await page.innerText('#assessment p'),/停止联系/);
  await page.click('#assessment button');
  assert.match(await page.innerText('#assessment p'),/0 \/ 5/);
  assert.deepEqual(errors,[]);
  console.log(urls.length+' routes, mobile and desktop, interactive checks passed');
} finally {
  await browser?.close();
  await server.stop();
}
