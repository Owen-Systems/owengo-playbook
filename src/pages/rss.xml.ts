import log from '../content/docs/b2b-meta-ads/changelog.md?raw';
const escape = (s:string) => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function GET(){
  const url = 'https://playbook.owengo.space/b2b-meta-ads/changelog/';
  const items = Array.from(log.matchAll(/^## (V[\d.]+)（(\d{4}-\d\d-\d\d)）[^\n]*/gm),
    ([line,version,date])=>'<item><title>'+escape(line.slice(3))+'</title><guid isPermaLink="false">owengo-'+version+'</guid><link>'+url+'</link><pubDate>'+new Date(date+'T00:00:00+08:00').toUTCString()+'</pubDate></item>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>OwenGo Playbook</title><link>'+url+'</link><description>外贸广告手册更新</description>'+items.join('')+'</channel></rss>');
}
