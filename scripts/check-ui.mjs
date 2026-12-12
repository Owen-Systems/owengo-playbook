import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { preview } from 'astro';
const server = await preview({server:{host:'127.0.0.1',port:4383}});
let browser;
try {
  try {
    browser = await chromium.launch({executablePath:process.env.TEST_BROWSER});
  } catch(error) {
    // Local-only fallback. Playwright starts Chrome with a disposable profile.
    if(process.env.CI || process.env.TEST_BROWSER || !String(error).includes("Executable doesn't exist")) throw error;
    console.log('本机未安装匹配的 Chromium，改用独立临时配置的 Chrome。');
    browser = await chromium.launch({channel:'chrome'});
  }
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
  assert.ok(await page.isEnabled('#assessment [data-copy]'));
  await fields.nth(4).selectOption({index:2});
  assert.match(await page.innerText('#assessment p'),/停止联系/);
  await page.click('#assessment [data-reset]');
  assert.match(await page.innerText('#assessment p'),/0 \/ 5/);
  await tool('utm-builder');
  await page.click('#utm [data-fill]');
  await page.fill('#utm [name=url]','https://example.com/p?q=1&UTM_SOURCE=old&utm_term=remove#spec');
  await page.fill('#utm [name=utm_campaign]','中文 & B2B');
  const parsed=new URL(await page.innerText('#utm output'));
  assert.equal(parsed.hash,'#spec');
  assert.equal(parsed.searchParams.get('q'),'1');
  assert.equal(parsed.searchParams.get('utm_campaign'),'中文 & B2B');
  assert.ok(!parsed.searchParams.has('UTM_SOURCE')&&!parsed.searchParams.has('utm_term'));
  await page.fill('#utm [name=url]','http://example.com');
  assert.ok(await page.isDisabled('#utm [data-copy]'));
  await tool('launch-checklist');
  const items=page.locator('#launch select');
  assert.equal(await items.count(),12);
  await items.nth(0).selectOption({index:1});
  await items.nth(1).selectOption({index:2});
  assert.match(await page.innerText('#launch strong'),/1 需整改 · 10 待核实/);
  await tool('funnel-review');
  const figures=page.locator('#funnel input');
  for(const [i,v] of ['10','5','2','1','100','800','250'].entries()) await figures.nth(i).fill(v);
  assert.match(await page.innerText('#funnel [data-cost]'),/8\.00 倍.*150\.00%/);
  await figures.nth(4).fill('0');
  assert.match(await page.innerText('#funnel [data-cost]'),/ROAS —/);
  await figures.nth(2).fill('8');
  assert.ok(await page.isHidden('#funnel [data-result]'));
  await tool('form-logic-checker');
  await page.selectOption('[data-form=q1]','4');
  assert.match(await page.innerText('[data-form-route]'),/End Card B/);
  await page.fill('[data-form=q4]','private-field');
  assert.ok(!(await page.inputValue('[data-form-report]')).includes('private-field'));
  await page.selectOption('[data-form=scenario]','B');
  assert.equal(await page.inputValue('[data-form=q4]'),'');
  await tool('country-tier-builder');
  assert.equal(await page.locator('[data-country-exclusion]:checked').count(),0);
  await page.check('[data-country-group][value=US]');
  await page.fill('[data-country-extra]','US');
  assert.match(await page.innerText('[data-country-warnings]'),/重复/);
  assert.equal(await page.locator('[data-country-copy]:enabled').count(),0);
  await tool('naming-generator');
  await page.fill('#nm-product','Pilot');
  assert.match(await page.innerText('[data-naming-out=campaign]'),/Pilot/);
  await tool('capi-payload-builder');
  await page.click('[data-capi-action=nowTs]');
  assert.match(await page.inputValue('#capi-event-time'),/^\d{10}$/);
  const payload=JSON.parse(await page.innerText('[data-capi-out=capiJson]'));
  assert.ok(payload.data[0].event_time);
  assert.deepEqual(errors,[]);
  console.log(urls.length+' routes, mobile and desktop, interactive checks passed');
} finally {
  await browser?.close();
  await server.stop();
}
