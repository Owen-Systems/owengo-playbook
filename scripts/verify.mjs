import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const errors = [];
const docsDir = 'src/content/docs';

function* walk(dir) {
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else if (entry.isFile()) yield path;
  }
}

function read(path) {
  return readFileSync(join(root, path), 'utf8');
}

function isFile(path) {
  return statSync(join(root, path), { throwIfNoEntry: false })?.isFile() ?? false;
}

function* internalLinks(source) {
  const patterns = [
    /\]\(\s*<?((?:\/(?!\/)|#)[^\s<>)"'\\]*)/g,
    /^\s*\[[^\]\n]+\]:[ \t]*<?((?:\/(?!\/)|#)[^\s<>"'\\]*)/gm,
    /<[a-z][\w.:-]*\b[^<>]*?\s(?:href|src)\s*=\s*(?:["']((?:\/(?!\/)|#)[^"']*)["']|((?:\/(?!\/)|#)[^\s"'=<>]+))/gi,
    /^\s*(?:link|href|src):[ \t]*["']?((?:\/(?!\/)|#)[^\s"'<>]*)/gm,
  ];
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      const offset = match.index + match[0].indexOf(match[1] ?? match[2]);
      yield { href: match[1] ?? match[2], line: source.slice(0, offset).split('\n').length };
    }
  }
}

function checkLinks(file, source) {
  for (const { href, line } of internalLinks(source)) {
    if (href === '#') continue;
    const sourceRoute = '/' + relative(docsDir, file).split(sep).join('/').replace(/(?:^|\/)index\.mdx?$/, '').replace(/\.mdx?$/, '') + '/';
    const path = href.split(/[?#]/, 1)[0] || sourceRoute.replace(/\/+/g, '/');
    const fragment = href.includes('#') ? href.slice(href.indexOf('#') + 1) : '';
    const location = file.split(sep).join('/') + ':' + line;
    let decoded;
    try {
      decoded = decodeURIComponent(path);
    } catch {
      errors.push(location + ' 链接包含无效的 URL 编码');
      continue;
    }
    if (/[\\\x00-\x1f]/.test(decoded) || decoded.split('/').some((part) => part === '..' || part === '.')) {
      errors.push(location + ' 链接包含无效的路径段');
      continue;
    }

    const target = decoded.slice(1);
    const routeExists = isFile(join('dist', target, 'index.html'));
    const assetExists = target && !path.endsWith('/') && isFile(join('dist', target));
    const isAsset = /^\/(?:downloads|images)\//.test(path)
      || ['/llms.txt', '/og-cover.png', '/favicon.svg'].includes(path);
    // Report the source location only, so a URL containing a secret is never printed.
    if (routeExists && fragment) {
      try {
        const anchor = decodeURIComponent(fragment);
        const html = read(join('dist', target, 'index.html'));
        const ids = [...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]
          .replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code) => String.fromCodePoint(code[0].toLowerCase() === 'x' ? parseInt(code.slice(1), 16) : Number(code)))
          .replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'));
        if (!ids.includes(anchor)) errors.push(location + ' 站内链接锚点不存在');
      } catch {
        errors.push(location + ' 锚点包含无效的 URL 编码');
      }
    }
    if (!routeExists && !assetExists) errors.push(location + ' 站内链接目标不存在');
    if (!assetExists && !isAsset && !path.endsWith('/')) {
      errors.push(location + ' 文档链接须以 / 结尾');
    }
  }
}

if (!isFile('dist/index.html')) errors.push('缺少 dist/index.html，请先完成构建');
for (const file of walk(docsDir)) {
  if (!/\.mdx?$/i.test(file)) continue;
  const source = read(file);
  checkLinks(file, source);
  if (/\$\$|\\frac\{|\\text\{/.test(source)) {
    errors.push(file + ' 包含原始 LaTeX');
  }
}
checkLinks('public/llms.txt', read('public/llms.txt'));

for (const dir of ['src', 'public']) {
  for (const file of walk(dir)) {
    if (/\.docx$/i.test(file)) continue;
    if (/act_\d{8,}/.test(read(file))) errors.push(file + ' 包含疑似 Meta Ad Account ID');
    if (/EAA[A-Za-z0-9]{20,}/.test(read(file))) {
      errors.push(file + ' 包含疑似 Meta Access Token');
    }
  }
}

if (statSync(join(root, '.git'), { throwIfNoEntry: false })) {
  try {
    const trackedDocs = execFileSync('git', ['ls-files', '-z', '--', ':(icase)*.docx'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    if (trackedDocs) errors.push('Git 跟踪了 .docx 草稿文件');
  } catch {
    errors.push('git ls-files 执行失败，无法核查 .docx 草稿跟踪状态');
  }
}

const toolDir = join(docsDir, 'b2b-meta-ads/tools');
const sidebarSlugs = [...read('astro.config.mjs').matchAll(/\bslug:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
const toolIndexFile = join(toolDir, 'index.mdx');
for (const file of walk(toolDir)) {
  if (!file.endsWith('.mdx') || relative(toolDir, file) === 'index.mdx') continue;
  const name = relative(toolDir, file).split(sep).join('/').replace(/\.mdx$/, '');
  const slug = 'b2b-meta-ads/tools/' + name;
  if (!sidebarSlugs.includes(slug)) {
    errors.push(file + ' 未同步侧边栏 slug');
  }
  for (const index of ['public/llms.txt', toolIndexFile]) {
    const routes = [...internalLinks(read(index))].map(({ href }) => href);
    if (!routes.includes('/' + slug + '/')) errors.push(file + ' 未同步工具索引 ' + index);
  }
}

const toolCount = [...walk(toolDir)].filter((name) => name.endsWith('.mdx') && relative(toolDir, name) !== 'index.mdx').length;
for (const file of ['astro.config.mjs','README.md','public/llms.txt',join(docsDir,'index.mdx'),join(docsDir,'b2b-meta-ads/index.md'),toolIndexFile]) {
  if (!read(file).includes(toolCount+' 款')) errors.push(file+' 工具数量未同步');
}
const changelog = read(join(docsDir, 'b2b-meta-ads/changelog.md'));
const version = changelog.match(/^## (V\d+\.\d+(?:\.\d+)?)(?=[^\w.]|$)/m)?.[1];
if (!version) {
  errors.push('changelog.md 缺少已发布的版本标题');
} else {
  const versionPattern = new RegExp('(?<![\\w.])' + version.replaceAll('.', '\\.') + '(?![\\w.])');
  for (const file of [
    'astro.config.mjs',
    'README.md',
    'public/llms.txt',
    join(docsDir, 'index.mdx'),
    join(docsDir, 'b2b-meta-ads/index.md'),
    toolIndexFile,
  ]) {
    if (!versionPattern.test(read(file))) errors.push(file + ' 缺少当前发布版本 ' + version);
  }
}

const listed = new Set([...internalLinks(read('public/llms.txt'))].map(({href})=>href));
const titles = new Set();
const sitemap = read('dist/sitemap-0.xml');
for (const file of walk('dist')) {
  if (!file.endsWith('index.html')) continue;
  const route = '/' + relative('dist',file).split(sep).join('/').slice(0,-10);
  const canonical = 'https://playbook.owengo.space' + route;
  const html = read(file);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (!title || titles.has(title)) errors.push(route+' 标题重复或缺失');
  titles.add(title);
  if (!listed.has(route) || !sitemap.includes('<loc>'+canonical+'</loc>')) errors.push(route+' 未同步索引');
  if (!html.includes('rel="canonical" href="'+canonical+'"') || !html.includes('name="description" content="')) errors.push(route+' 元信息不完整');
  if ((html.match(/<h1\b/g)||[]).length!==1) errors.push(route+' 一级标题数量异常');
  checkLinks(file,html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/href="#/g,'href="'+route+'#'));
}
if (!read('dist/rss.xml').includes('owengo-'+version)) errors.push('RSS 未更新');

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('校验通过（' + version + '）：站内链接与锚点、工具索引与侧边栏同步、LaTeX、Meta Token / Ad Account ID、Git 草稿跟踪与版本同步。');
}
