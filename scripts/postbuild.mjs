// After `vite build`: write a static HTML copy per route (direct links and SEO) and the sitemap.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAGES } from '../src/data/pages.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const siteUrl = 'https://clearfrost.nl/';
const noindexRoutes = new Set(['/account', '/account/aanvragen', '/account/wachtwoord-reset', '/account/inloggen']);
const DEFAULT_DESC = 'Directioneel gevroren, nauwkeurig afgewerkt en gekoeld geleverd in Nederland en België.';

function textOnly(value) {
  return String(value || '').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&times;/g, '×').replace(/\s+/g, ' ').trim();
}

function shorten(value, limit = 158) {
  const text = textOnly(value);
  if (text.length <= limit) return text;
  const partial = text.slice(0, limit);
  const end = partial.lastIndexOf(' ');
  return `${(end > 60 ? partial.slice(0, end) : partial).replace(/[,.;:\s]+$/, '')}…`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[char]));
}

function routeUrl(pathname) {
  const clean = String(pathname || '/').replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

function replaceRequired(source, pattern, replacement, label) {
  if (!pattern.test(source)) throw new Error(`Could not update ${label} in dist/index.html`);
  return source.replace(pattern, replacement);
}

const shell = await readFile(path.join(dist, 'index.html'), 'utf8');

const pages = [{
  path: '/',
  title: 'Clearfrost | Kristalhelder ijs voor horeca',
  description: DEFAULT_DESC,
}];

for (const [pathname, page] of Object.entries(PAGES)) {
  pages.push({
    path: pathname,
    title: page.title,
    description: page.description || (page.hero && page.hero.lead) || DEFAULT_DESC,
    noindex: Boolean(page.noindex) || noindexRoutes.has(pathname),
  });
}

function renderPage(page) {
  const canonicalPath = page.path === '/account/inloggen' ? '/account' : page.path;
  const url = new URL(routeUrl(canonicalPath).replace(/^\//, ''), siteUrl).href;
  const description = shorten(page.description || DEFAULT_DESC);
  const robots = page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  let html = shell;

  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`, 'title');
  html = replaceRequired(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`, 'description');
  html = replaceRequired(html, /<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${robots}">`, 'robots');
  html = replaceRequired(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`, 'canonical');
  html = replaceRequired(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(page.title)}">`, 'og:title');
  html = replaceRequired(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`, 'og:description');
  html = replaceRequired(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`, 'og:url');
  html = replaceRequired(html, /<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(page.title)}">`, 'twitter:title');
  html = replaceRequired(html, /<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(description)}">`, 'twitter:description');
  return html;
}

for (const page of pages) {
  const html = renderPage(page);
  if (page.path === '/') continue;
  const output = path.join(dist, page.path.slice(1), 'index.html');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, html, 'utf8');
}
await writeFile(path.join(dist, 'index.html'), renderPage(pages[0]), 'utf8');

const sitemap = pages
  .filter((page) => !page.noindex)
  .map((page) => `  <url><loc>${new URL(routeUrl(page.path).replace(/^\//, ''), siteUrl).href}</loc></url>`)
  .join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`,
  'utf8',
);

console.log(`Generated ${pages.length} static page copies and sitemap in dist/`);
