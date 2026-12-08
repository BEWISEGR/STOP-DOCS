import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export function readPages(directory, prefix = '') {
  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, 'en'))
    .flatMap(entry => {
      const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.isDirectory()) return readPages(path.join(directory, entry.name), relative);
      if (!entry.name.endsWith('.md')) return [];
      const source = fs.readFileSync(path.join(directory, entry.name), 'utf8');
      const { data, content } = matter(source);
      return [{ file: relative, source, data, content }];
    });
}

export function pageRoute(file) {
  return `/${file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`;
}

export function validateDeployment(env = process.env) {
  const base = env.DOCS_BASE || '/';
  if (!/^\/(?:[a-zA-Z0-9._~-]+\/)*$/.test(base) ||
      base.split('/').some(segment => segment === '.' || segment === '..')) {
    throw new Error('DOCS_BASE must be a URL path with leading and trailing slashes.');
  }
  const site = env.DOCS_SITE_URL || '';
  if (site) {
    const url = new URL(site);
    if (url.protocol !== 'https:' || url.username || url.password ||
        url.search || url.hash || url.pathname !== '/') {
      throw new Error('DOCS_SITE_URL must be an HTTPS origin without a path, credentials, query, or fragment.');
    }
  }
  if (base.split('/').filter(Boolean).length > 2) {
    throw new Error('The help URL may contain at most two path levels for Copilot scoping.');
  }
  if (env.GITHUB_ACTIONS === 'true' && !site) {
    throw new Error('GitHub Pages builds require DOCS_SITE_URL to generate a sitemap and canonical URLs.');
  }
  return { base, site: site.replace(/\/$/, '') };
}
