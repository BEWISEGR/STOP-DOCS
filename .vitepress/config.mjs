import { defineConfig } from 'vitepress';
import { fileURLToPath } from 'node:url';
import { sections } from '../scripts/catalog.mjs';
import { pageRoute, readPages, validateDeployment } from '../scripts/content.mjs';

const pages = readPages(fileURLToPath(new URL('../content', import.meta.url)));
const { base, site } = validateDeployment();
const sidebar = sections.map(section => ({
  text: section.title,
  collapsed: false,
  items: section.topics.map(([slug, title]) => ({
    text: title,
    link: `/${slug}/`,
    collapsed: true,
    items: pages
      .filter(page => page.file.startsWith(`${slug}/`) && page.file !== `${slug}/index.md`)
      .map(page => ({ text: page.data.title, link: pageRoute(page.file) }))
  }))
}));

export default defineConfig({
  srcDir: './content',
  base,
  lang: 'en-US',
  title: 'STOP Help',
  description: 'Practical guides for the STOP extension for Microsoft Dynamics 365 Business Central.',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,
  sitemap: site ? {
    hostname: `${site}${base}`,
    transformItems: items => items.filter(item => item.url !== '404')
  } : undefined,
  head: [
    ['meta', { name: 'theme-color', content: '#145c57' }],
    ['meta', { name: 'msvalidate.01', content: '2F6D74370C44F76003E02E303306686B' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }]
  ],
  transformPageData(pageData) {
    if (!site || pageData.relativePath === '404.md') return;
    pageData.frontmatter.head ??= [];
    pageData.frontmatter.head.push([
      'link',
      { rel: 'canonical', href: `${site}${base}${pageRoute(pageData.relativePath).slice(1)}` }
    ]);
  },
  themeConfig: {
    logo: { src: '/favicon.svg', alt: 'STOP Help' },
    siteTitle: 'STOP Help',
    nav: [
      { text: 'Guides', link: '/guides' },
      { text: 'Using this help', link: '/using-this-help' }
    ],
    sidebar,
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous guide', next: 'Next guide' },
    returnToTopLabel: 'Back to top',
    sidebarMenuLabel: 'Browse guides',
    darkModeSwitchLabel: 'Appearance',
    footer: {
      message: 'STOP extension help for Microsoft Dynamics 365 Business Central.',
      copyright: 'Confirm your environment and permissions before following a procedure.'
    }
  }
});
