import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkPages, checkRendered } from './check-content.mjs';
import { readPages, validateDeployment } from './content.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const { base, site } = validateDeployment();
const pages = readPages(path.join(root, 'content'));
const errors = checkPages(pages);
if (errors.length) throw new Error(`Content checks failed:\n${errors.join('\n')}`);

// Wait for the CLI process so VitePress finishes flushing its sitemap stream.
const cli = fileURLToPath(new URL('../../bin/vitepress.js', import.meta.resolve('vitepress')));
const result = spawnSync(process.execPath, [cli, 'build', root], { stdio: 'inherit' });
if (result.error) throw result.error;
if (result.status !== 0) throw new Error(`VitePress build failed (${result.signal || result.status}).`);
const dist = path.join(root, '.vitepress', 'dist');
const renderedErrors = checkRendered(dist, pages, base, site);
if (renderedErrors.length) throw new Error(`Output checks failed:\n${renderedErrors.join('\n')}`);
console.log(`Validated ${pages.length} rendered pages at ${base}.`);
if (!site) console.log('Local build: set DOCS_SITE_URL and DOCS_BASE for production canonical URLs and sitemap.');
