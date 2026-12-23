import { routeUrl, stripHtml, shorten } from './routes.js';

const SITE_URL = 'https://clearfrost.nl/';
const SITE_IMG = 'https://clearfrost.nl/assets/media/opt/501d2822c16a354e3460.webp';
const DEFAULT_DESC = 'Kristalhelder ijs voor bars, hotels, restaurants en events. Directioneel gevroren, nauwkeurig afgewerkt en gekoeld geleverd in Nederland en België.';
const HOME_PAGE = {
  title: 'Clearfrost | Kristalhelder ijs voor horeca',
  description: DEFAULT_DESC,
  hero: { image: '/assets/img/opt/501d2822c16a354e3460.webp' },
};

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function liveImage(src) {
  const m = String(src || '').match(/assets\/img\/opt\/([^/?#]+)\.webp/);
  return m ? `https://clearfrost.nl/assets/media/opt/${m[1]}.webp` : SITE_IMG;
}

// Update title, description, social tags, canonical and breadcrumbs for a route.
export function applySeo(path, page) {
  const data = path === '/' ? HOME_PAGE : page;
  const title = data ? (data.title || 'Clearfrost | Kristalhelder ijs voor horeca') : 'Pagina niet gevonden | Clearfrost';
  document.title = title;
  const hero = (data && data.hero) || {};
  const desc = data
    ? shorten(stripHtml(data.description || hero.lead || DEFAULT_DESC))
    : 'Deze pagina bestaat niet. Ga naar de homepagina of bekijk het assortiment van Clearfrost.';
  const cleanPath = path === '/account/inloggen' ? '/account' : path;
  const url = new URL(routeUrl(cleanPath).replace(/^\//, ''), SITE_URL).href;
  const image = liveImage(hero.image);

  setMeta('name', 'description', desc);
  setMeta('name', 'robots', data && !data.noindex ? 'index, follow, max-image-preview:large' : 'noindex, follow');
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', desc);
  setMeta('property', 'og:url', url);
  setMeta('property', 'og:image', image);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', desc);
  setMeta('name', 'twitter:image', image);

  let canon = document.head.querySelector('link[rel="canonical"]');
  if (!canon) {
    canon = document.createElement('link');
    canon.rel = 'canonical';
    document.head.appendChild(canon);
  }
  canon.href = url;

  let ld = document.getElementById('ld-breadcrumbs');
  if (data && data.crumbs && data.crumbs.length) {
    if (!ld) {
      ld = document.createElement('script');
      ld.type = 'application/ld+json';
      ld.id = 'ld-breadcrumbs';
      document.head.appendChild(ld);
    }
    const items = [{ name: 'Home', item: SITE_URL }].concat(data.crumbs.map((c) => ({
      name: stripHtml(c.label),
      item: c.href ? new URL(routeUrl(c.href).replace(/^\//, ''), SITE_URL).href : url,
    })));
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.item })),
    });
  } else if (ld) {
    ld.remove();
  }
}
