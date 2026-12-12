import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const site = 'https://playbook.owengo.space';
const file = name => readFileSync('dist/'+name, 'utf8');
const release = file('rss.xml').match(/owengo-(V[\d.]+)/)[1];
async function get(path) {
  const response = await fetch(site+path,{redirect:'error',signal:AbortSignal.timeout(20000)});
  assert.equal(response.status,200,path);
  return response.text();
}
const urls = xml=>Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1]).sort();
const paths=urls(file('sitemap-0.xml'));
assert.deepEqual(urls(await get('/sitemap-0.xml')),paths);
assert.ok((await get('/rss.xml')).includes('owengo-'+release));
const queue=paths.slice();
await Promise.all(Array.from({length:4},async()=>{
  while(queue.length){
    const url=queue.shift();
    const path=new URL(url).pathname;
    const html=await get(path);
    assert.ok(html.includes(release),path+' 未同步版本');
    assert.ok(html.includes('rel="canonical" href="'+url+'"'),path+' canonical');
    assert.ok(html.includes(file(path.slice(1)+'index.html').match(/<title>.*?<\/title>/)[0]),path+' title');
  }
}));
console.log('线上版本、RSS、站点地图与页面均通过',release,paths.length);
