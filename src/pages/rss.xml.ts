import log from '../content/docs/b2b-meta-ads/changelog.md?raw';

const escape = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function summarizeSection(body: string): string {
  const plain = body
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[-*]\s+/gm, '· ')
    .replace(/\n{2,}/g, '\n')
    .trim();
  return plain.length > 500 ? `${plain.slice(0, 497)}...` : plain;
}

export function GET() {
  const url = 'https://playbook.owengo.space/b2b-meta-ads/changelog/';
  const sections = [...log.matchAll(/^## (V[\d.]+)（(\d{4}-\d\d-\d\d)）([^\n]*)\n([\s\S]*?)(?=^## |\z)/gm)];
  const items = sections.map((match) => {
    const [, version, date, rest, body] = match;
    const title = `${version}（${date}）${rest}`.trim();
    const desc = summarizeSection(body);
    return (
      '<item>' +
      '<title>' + escape(title) + '</title>' +
      '<description>' + escape(desc) + '</description>' +
      '<guid isPermaLink="false">owengo-' + version + '</guid>' +
      '<link>' + url + '</link>' +
      '<pubDate>' + new Date(date + 'T00:00:00+08:00').toUTCString() + '</pubDate>' +
      '</item>'
    );
  });

  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<rss version="2.0"><channel>' +
    '<title>OWENGO. Playbook</title>' +
    '<link>' + url + '</link>' +
    '<description>Owen 的出海实战活文档（外贸 B2B Meta 广告实战指南）版本更新订阅</description>' +
    items.join('') +
    '</channel></rss>';

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
