import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { checkPage, checkRendered } from './check-content.mjs';
import { pageRoute, validateDeployment } from './content.mjs';

function page(content, source = content) {
  return { file: 'items/index.md', data: { title: 'Items', description: 'Manage items.' }, content, source };
}

test('resolves sibling, parent, clean, and fragment page links', () => {
  const files = new Set(['items/index.md', 'items/variants.md', 'guides.md']);
  const input = page('# Items\n[Variants](./variants.md#codes)\n[Browse](../guides)\n[Items](/items/)');
  assert.deepEqual(checkPage(input, files), []);
});

test('rejects private sources, identifiers, unsafe protocols, and escaping links', () => {
  const input = page('# Items\n[Source](https://dev.azure.com/org/project)\n[Bad](javascript:alert)\n[Outside](../../private.md)\n01234567-89ab-cdef-0123-456789abcdef');
  const errors = checkPage(input, new Set(['items/index.md']));
  assert.ok(errors.some(error => error.includes('private source URL')));
  assert.ok(errors.some(error => error.includes('internal identifier')));
  assert.ok(errors.some(error => error.includes('escapes public content')));
});

test('rejects broken links and missing metadata rather than publishing silently', () => {
  const input = { ...page('# Items\n[Missing](./missing.md)'), data: {} };
  const errors = checkPage(input, new Set(['items/index.md']));
  assert.ok(errors.some(error => error.includes('missing title')));
  assert.ok(errors.some(error => error.includes('missing description')));
  assert.ok(errors.some(error => error.includes('broken page link')));
});

test('keeps index pages and ordinary filenames in distinct routes', () => {
  assert.equal(pageRoute('index.md'), '/');
  assert.equal(pageRoute('items/index.md'), '/items/');
  assert.equal(pageRoute('items/price-index.md'), '/items/price-index');
});

test('supports a separate GitHub Pages project and rejects unsafe help scope', () => {
  assert.deepEqual(validateDeployment({ DOCS_BASE: '/stop-help/', DOCS_SITE_URL: 'https://example.github.io' }),
    { base: '/stop-help/', site: 'https://example.github.io' });
  assert.deepEqual(validateDeployment({ DOCS_BASE: '/docs/stop/', DOCS_SITE_URL: 'https://example.com' }),
    { base: '/docs/stop/', site: 'https://example.com' });
  assert.throws(() => validateDeployment({ DOCS_BASE: '/one/two/three/' }), /two path levels/);
  assert.throws(() => validateDeployment({ DOCS_BASE: '/docs/../' }), /URL path/);
  assert.throws(() => validateDeployment({ DOCS_BASE: '/./' }), /URL path/);
  assert.throws(() => validateDeployment({ DOCS_SITE_URL: 'http://example.com' }), /HTTPS origin/);
  assert.throws(() => validateDeployment({ DOCS_SITE_URL: 'https://example.com/docs' }), /HTTPS origin/);
  assert.throws(() => validateDeployment({ GITHUB_ACTIONS: 'true' }), /require DOCS_SITE_URL/);
});

test('validates rendered project-path links, fragments, canonical URLs, and sitemap', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'stop-help-test-'));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  const input = { ...page('# Items'), file: 'index.md' };
  fs.writeFileSync(path.join(directory, 'index.html'), `<html><head>
    <meta name="description" content="Manage items.">
    <link rel="canonical" href="https://example.github.io/help/">
    </head><body><main id="content"><h1>Items</h1><p>${'User guidance. '.repeat(12)}</p>
    <a href="/help/#content">Content</a></main></body></html>`);
  fs.writeFileSync(path.join(directory, 'sitemap.xml'),
    '<urlset><url><loc>https://example.github.io/help/</loc></url></urlset>');
  assert.deepEqual(checkRendered(directory, [input], '/help/', 'https://example.github.io'), []);
});

test('rejects rendered links outside the project base and missing fragments', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'stop-help-test-'));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  fs.writeFileSync(path.join(directory, 'index.html'),
    '<html><body><a href="/outside">Outside</a><a href="/help/#missing">Missing</a></body></html>');
  const errors = checkRendered(directory, [], '/help/');
  assert.ok(errors.some(error => error.includes('escapes deployment base')));
  assert.ok(errors.some(error => error.includes('missing fragment')));
});

test('validates the client-rendered not-found shell and requires noindex', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'stop-help-test-'));
  t.after(() => fs.rmSync(directory, { recursive: true }));
  const input = { ...page('# Page not found'), file: '404.md' };
  const html = '<html><head><meta name="description" content="Find a guide.">' +
    '<meta name="robots" content="noindex"></head><body><div id="app"></div>' +
    '<script type="module" src="/help/app.js"></script></body></html>';
  fs.writeFileSync(path.join(directory, 'app.js'), '');
  fs.writeFileSync(path.join(directory, '404.html'), html);
  assert.deepEqual(checkRendered(directory, [input], '/help/'), []);
  fs.writeFileSync(path.join(directory, '404.html'), html.replace('content="noindex"', 'content="index"'));
  assert.ok(checkRendered(directory, [input], '/help/').some(error => error.includes('noindex')));
});
