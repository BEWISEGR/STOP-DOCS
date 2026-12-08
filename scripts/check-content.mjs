import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import { load } from 'cheerio';
import { topics } from './catalog.mjs';
import { pageRoute, readPages } from './content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const markdown = new MarkdownIt();
const privatePatterns = [
  [/dev\.azure\.com|visualstudio\.com|sharepoint\.com/gi, 'private source URL'],
  [/\b(?:bewise\.gr|stop\.gr|verusplus\.com|[a-z0-9-]+\.onmicrosoft\.com)\b/gi, 'private organization domain'],
  [/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, 'email address'],
  [/\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/gi, 'internal identifier'],
  [/\b(?:Bearer\s+[a-z0-9._~-]+|password\s*[:=]\s*\S+|client[_ -]?secret\s*[:=]\s*\S+)/gi, 'possible credential'],
  [/\.documentation-source-cache|documentation-audit|C:\\Users\\|\/Users\//g, 'private filesystem path']
];

export function checkPage(page, files) {
  const errors = [];
  const fail = message => errors.push(`${page.file}: ${message}`);
  if (typeof page.data.title !== 'string' || !page.data.title.trim()) fail('missing title');
  if (typeof page.data.description !== 'string' || !page.data.description.trim()) fail('missing description');
  const tokens = markdown.parse(page.content, {});
  const headings = tokens.filter(token => token.type === 'heading_open' && token.tag === 'h1');
  if (page.data.layout !== 'home' && headings.length !== 1) fail('must have exactly one H1');
  for (const [pattern, label] of privatePatterns) {
    pattern.lastIndex = 0;
    if (pattern.test(page.source)) fail(`contains ${label}`);
  }
  for (const token of tokens.flatMap(token => [token, ...(token.children || [])])) {
    if (token.type === 'image') fail('source screenshots and image attachments are not permitted');
    if (token.type !== 'link_open') continue;
    const href = token.attrGet('href');
    if (!href || href.startsWith('#')) continue;
    if (/^https:\/\//.test(href)) continue;
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) {
      fail(`unsupported link protocol: ${href}`);
      continue;
    }
    let target;
    try { target = decodeURIComponent(href.split(/[?#]/)[0]); }
    catch { fail(`invalid URL encoding: ${href}`); continue; }
    target = target.startsWith('/')
      ? path.posix.normalize(target.slice(1))
      : path.posix.normalize(path.posix.join(path.posix.dirname(page.file), target));
    if (target.startsWith('../')) { fail(`link escapes public content: ${href}`); continue; }
    const candidates = [target, `${target}.md`, `${target.replace(/\/$/, '')}/index.md`];
    if (!candidates.some(candidate => files.has(candidate))) fail(`broken page link: ${href}`);
  }
  return errors;
}

export function checkPages(pages) {
  const files = new Set(pages.map(page => page.file));
  const errors = pages.flatMap(page => checkPage(page, files));
  const routes = new Set();
  for (const page of pages) {
    const route = pageRoute(page.file);
    if (routes.has(route)) errors.push(`Duplicate route: ${route}`);
    routes.add(route);
  }
  for (const [slug] of topics) {
    if (!files.has(`${slug}/index.md`)) errors.push(`Missing story landing page: ${slug}/index.md`);
  }
  return errors;
}

export function checkRendered(dist, pages, base, site = '') {
  const errors = [];
  const documents = new Map();
  function walk(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (entry.name.endsWith('.html')) documents.set(file, load(fs.readFileSync(file, 'utf8')));
      else if (/\.(?:docx?|xlsx?|pdf|msg|app)$/i.test(entry.name)) errors.push(`Source attachment in output: ${file}`);
    }
  }
  walk(dist);
  for (const page of pages) {
    const file = path.join(dist, page.file.replace(/\.md$/, '.html'));
    const $ = documents.get(file);
    if (!$) { errors.push(`Missing rendered page: ${page.file}`); continue; }
    const notFound = page.file === '404.md';
    if (notFound) {
      // VitePress intentionally hydrates 404 pages from an empty app shell.
      if ($('#app').length !== 1 || !$('script[type="module"][src]').length) {
        errors.push('Not-found page is missing its client application.');
      }
      if (!/\bnoindex\b/i.test($('meta[name="robots"]').attr('content') || '')) {
        errors.push('Not-found page must be marked noindex.');
      }
    } else if (page.data.layout !== 'home' && $('h1').length !== 1) {
      errors.push(`Rendered H1 missing or duplicated: ${page.file}`);
    }
    if (!$('meta[name="description"]').attr('content')) errors.push(`Rendered description missing: ${page.file}`);
    if (site && page.file !== '404.md') {
      const expected = `${site}${base}${pageRoute(page.file).slice(1)}`;
      if ($('link[rel="canonical"]').attr('href') !== expected) {
        errors.push(`Incorrect canonical URL: ${page.file}`);
      }
    }
    if (!notFound && page.data.layout !== 'home' && !$('main').text().trim()) {
      errors.push(`Rendered content missing: ${page.file}`);
    }
  }
  for (const [file, $] of documents) {
    for (const element of $('a[href], link[href], script[src], img[src]').toArray()) {
      const href = $(element).attr('href') || $(element).attr('src');
      if (!href || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
      const url = new URL(href, `https://local.invalid${base}${path.relative(dist, file).split(path.sep).join('/')}`);
      if (!url.pathname.startsWith(base)) {
        errors.push(`${path.basename(file)}: URL escapes deployment base: ${href}`);
        continue;
      }
      const relative = decodeURIComponent(url.pathname.slice(base.length));
      const target = path.join(dist, relative);
      const candidates = [target, `${target}.html`, path.join(target, 'index.html')];
      const resolved = candidates.find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile());
      if (!resolved) { errors.push(`${path.basename(file)}: missing output link: ${href}`); continue; }
      if (url.hash && resolved.endsWith('.html')) {
        const targetDoc = documents.get(resolved);
        const id = decodeURIComponent(url.hash.slice(1));
        if (targetDoc && !targetDoc('[id]').toArray().some(node => targetDoc(node).attr('id') === id)) {
          errors.push(`${path.basename(file)}: missing fragment ${href}`);
        }
      }
    }
  }
  if (site) {
    const sitemapFile = path.join(dist, 'sitemap.xml');
    if (!fs.existsSync(sitemapFile)) errors.push('Missing production sitemap.');
    else {
      const xml = load(fs.readFileSync(sitemapFile, 'utf8'), { xmlMode: true });
      const urls = new Set(xml('url > loc').toArray().map(node => xml(node).text()));
      for (const page of pages.filter(page => page.file !== '404.md')) {
        const expected = `${site}${base}${pageRoute(page.file).slice(1)}`;
        if (!urls.has(expected)) errors.push(`Missing or incorrect sitemap URL: ${page.file}`);
      }
      if (urls.has(`${site}${base}404`)) errors.push('The not-found page must not be indexed in the sitemap.');
    }
  }
  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const pages = readPages(path.join(root, 'content'));
  const errors = checkPages(pages);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`Checked ${pages.length} pages across ${topics.length} business areas.`);
}
