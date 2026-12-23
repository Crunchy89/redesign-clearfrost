// Routing helpers: every internal page lives at a clean path like /ice/cubes/.

export const ACCOUNT_LOGIN_URL = '#/account';
export const ACCOUNT_APPLY_URL = '#/account/aanvragen';
export const ACCOUNT_RESET_URL = '#/account/wachtwoord-reset';

export const isExternal = (href) => /^https?:/.test(href || '');

// Turn an in-app href (#/ice/cubes) into the public path (/ice/cubes/).
export function routeUrl(href) {
  if (!href) return '/';
  if (href.startsWith('#/')) {
    const clean = href.slice(1).split('?')[0].replace(/\/+$/, '');
    return clean === '' || clean === '/' ? '/' : `${clean}/`;
  }
  return href;
}

// Route key without slashes, e.g. #/ice/cubes -> /ice/cubes.
export function routeOf(href) {
  return (href || '').replace(/^#/, '').replace(/\/+$/, '') || '/';
}

export function routePath(path) {
  let clean = String(path || '/').split('?')[0].replace(/\/index\.html$/i, '').replace(/\.html$/i, '').replace(/\/+$/, '');
  if (!clean) clean = '/';
  if (clean === '/account/inloggen') clean = '/account';
  return clean;
}

export function currentRoute() {
  const hash = window.location.hash || '';
  const raw = hash.startsWith('#/') ? hash.slice(1) : window.location.pathname;
  return routePath(raw);
}

// Rich text from the content files uses #/ links. Rewrite them to public paths.
export function normalizeRich(html) {
  return String(html || '').replace(/href="#\/([^"]*)"/g, (_, rest) => `href="${routeUrl(`#/${rest}`)}"`);
}

export const stripHtml = (s) => String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

export const shorten = (s, n = 158) => {
  const text = String(s || '').trim();
  if (text.length <= n) return text;
  const cut = text.slice(0, n);
  const space = cut.lastIndexOf(' ');
  return `${(space > 60 ? cut.slice(0, space) : cut).replace(/[,.;:\s]+$/, '')}…`;
};
