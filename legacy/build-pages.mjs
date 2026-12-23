import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const appSource = await readFile(path.join(root, 'app.js'), 'utf8');
const indexPath = path.join(root, 'index.html');
const siteUrl = 'https://clearfrost.nl/';
const noindexRoutes = new Set(['/account', '/account/aanvragen', '/account/wachtwoord-reset']);

function decodeSourceString(value) {
  return value.replace(/\\(['"\\])/g, '$1').replace(/\\n/g, ' ').replace(/\\r/g, ' ');
}

function readField(source, pattern) {
  const match = source.match(pattern);
  return match ? decodeSourceString(match[1]) : '';
}

function textOnly(value) {
  return value.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&times;/g, '×').replace(/\s+/g, ' ').trim();
}

function shorten(value, limit = 158) {
  const text = textOnly(value);
  if (text.length <= limit) return text;
  const partial = text.slice(0, limit);
  const end = partial.lastIndexOf(' ');
  return `${(end > 60 ? partial.slice(0, end) : partial).replace(/[,.;:\s]+$/, '')}…`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function routeUrl(pathname) {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

function pageMetadata() {
  const routes = [...appSource.matchAll(/^    '(\/[^']+)': \{$/gm)];
  const pages = [{
    path: '/',
    title: 'Clearfrost | Kristalhelder ijs voor horeca',
    heading: 'Kristalhelder ijs uit Nederland.',
    description: 'Directioneel gevroren, nauwkeurig afgewerkt en gekoeld geleverd in Nederland en België.',
  }];

  for (let index = 0; index < routes.length; index++) {
    const start = routes[index].index;
    const end = routes[index + 1]?.index ?? appSource.indexOf('\n  };', start);
    const source = appSource.slice(start, end);
    const heroStart = source.indexOf('hero: {');
    const hero = heroStart < 0 ? '' : source.slice(heroStart);
    const pathname = routes[index][1];
    const title = readField(source, /^      title: '((?:\\.|[^'])*)'/m);
    const heading = readField(hero, /^        title: '((?:\\.|[^'])*)'/m);
    const description = readField(source, /^      description: '((?:\\.|[^'])*)'/m)
      || readField(hero, /^        lead: '((?:\\.|[^'])*)'/m);

    if (!title || !heading || !description) {
      throw new Error(`Missing static SEO metadata for ${pathname}`);
    }

    pages.push({ path: pathname, title, heading: textOnly(heading), description: shorten(description) });
  }

  return pages;
}

function replaceRequired(source, pattern, replacement, label) {
  if (!pattern.test(source)) throw new Error(`Could not update ${label} in index.html`);
  return source.replace(pattern, replacement);
}

function renderStaticIntro(page) {
  if (page.path === '/') {
    return `<main id="app" tabindex="-1">
      <section class="hero">
        <div class="hero-media" aria-hidden="true"><video autoplay muted loop playsinline preload="auto" src="/assets/video/hero.mp4"></video></div>
        <div class="container hero-inner">
          <p class="eyebrow">Handgemaakt in Nederland</p>
          <h1 class="display">Kristalhelder ijs<br><em>uit Nederland.</em></h1>
          <p class="lead">${escapeHtml(page.description)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/ice/">Bekijk assortiment <span class="arr" aria-hidden="true">→</span></a>
            <a class="btn btn-outline-light" href="/samplebox/">Samplebox aanvragen <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>
    </main>`;
  }

  return `<main id="app" tabindex="-1">
    <section class="page-hero page-ssr">
      <div class="container page-hero-inner">
        <div class="page-hero-content">
          <p class="eyebrow">Clearfrost</p>
          <h1>${escapeHtml(page.heading)}</h1>
          <p class="lead">${escapeHtml(page.description)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/ice/">Bekijk assortiment <span class="arr" aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>
  </main>`;
}

function renderPage(shell, page) {
  const description = shorten(page.description || defaultDescription);
  const url = new URL(routeUrl(page.path).replace(/^\//, ''), siteUrl).href;
  const robots = noindexRoutes.has(page.path) ? 'noindex, follow' : 'index, follow, max-image-preview:large';
  let html = shell;

  html = replaceRequired(html, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(page.title)}</title>`, 'title');
  html = replaceRequired(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`, 'description');
  html = replaceRequired(html, /<meta name="robots" content="[^"]*">/, `<meta name="robots" content="${robots}">`, 'robots');
  html = replaceRequired(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`, 'canonical');
  html = replaceRequired(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(page.title)}">`, 'Open Graph title');
  html = replaceRequired(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`, 'Open Graph description');
  html = replaceRequired(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`, 'Open Graph URL');
  html = replaceRequired(html, /<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeHtml(page.title)}">`, 'Twitter title');
  html = replaceRequired(html, /<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeHtml(description)}">`, 'Twitter description');
  html = replaceRequired(html, /<a class="skip-link" href="(?:\/#app|#app)">/, `<a class="skip-link" href="${routeUrl(page.path)}#app">`, 'skip link');
  html = replaceRequired(html, /<main id="app" tabindex="-1">[\s\S]*?<\/main>/, renderStaticIntro(page), 'static page content');
  html = html.replace(/href="#\/([^"]*)"/g, (_, route) => `href="${routeUrl(route)}"`);
  return html;
}

const pages = pageMetadata();
const shell = (await readFile(indexPath, 'utf8')).replace(/href="#\/([^"]*)"/g, (_, route) => `href="${routeUrl(route)}"`);
await writeFile(indexPath, renderPage(shell, pages[0]), 'utf8');

for (const page of pages.slice(1)) {
  const output = path.join(root, page.path.slice(1), 'index.html');
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, renderPage(shell, page), 'utf8');
}

const sitemap = pages
  .filter(page => !noindexRoutes.has(page.path))
  .map(page => `  <url><loc>${new URL(routeUrl(page.path).replace(/^\//, ''), siteUrl).href}</loc></url>`)
  .join('\n');
await writeFile(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`, 'utf8');

console.log(`Generated ${pages.length} static pages and sitemap.xml`);
