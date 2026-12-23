import { useCallback, useEffect, useRef, useState } from 'react';
import { PAGES } from './data/pages.js';
import { applySeo } from './lib/seo.js';
import { currentRoute, routePath, routeUrl } from './lib/routes.js';
import useExperience from './lib/useExperience.js';
import Header from './components/Header.jsx';
import MegaMenu from './components/MegaMenu.jsx';
import Footer from './components/Footer.jsx';
import Home from './components/home/Home.jsx';
import Page from './components/Page.jsx';
import NotFound from './components/NotFound.jsx';
import Icon from './components/Icon.jsx';

export default function App() {
  const [path, setPath] = useState(currentRoute);
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('cf-theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [navCount, setNavCount] = useState(0);
  const [wiping, setWiping] = useState(false);
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  useExperience();

  /* theme */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('cf-theme', theme); } catch { /* storage can be blocked */ }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f7f4ee' : '#0a0908');
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((value) => (value === 'dark' ? 'light' : 'dark')), []);
  const toggleMenu = useCallback(() => setMenuOpen((value) => !value), []);
  const closeMenu = useCallback((refocus) => {
    setMenuOpen(false);
    if (refocus) {
      requestAnimationFrame(() => {
        const button = document.getElementById('menu-toggle');
        if (button) button.focus({ preventScroll: true });
      });
    }
  }, []);

  /* client-side navigation */
  const navigate = useCallback((to) => {
    const next = routePath(to);
    const url = routeUrl(next);
    try {
      if (window.location.pathname !== url || window.location.hash) window.history.pushState(null, '', url);
    } catch { /* sandboxed view */ }
    setMenuOpen(false);
    setPath((prev) => {
      if (prev === next) {
        window.scrollTo(0, 0);
        return prev;
      }
      return next;
    });
  }, []);

  /* one click handler for every internal link */
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest ? event.target.closest('a') : null;
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const rawHref = link.getAttribute('href') || '';
      if (rawHref.startsWith('#/')) {
        event.preventDefault();
        navigate(rawHref.slice(1));
        return;
      }
      if (rawHref.startsWith('#')) return;
      if (!/^https?:/.test(link.href) || link.origin !== window.location.origin) return;
      const url = new URL(link.href, window.location.origin);
      if (url.pathname.startsWith('/assets/')) return;
      event.preventDefault();
      navigate(url.pathname);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  /* browser back / forward */
  useEffect(() => {
    const onPop = () => {
      setPath(currentRoute());
      setMenuOpen(false);
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  /* route change: SEO, scroll, focus and the page veil */
  useEffect(() => {
    applySeo(path, PAGES[path]);
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    if (mainRef.current) mainRef.current.focus({ preventScroll: true });
    setNavCount((value) => value + 1);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setWiping(true);
  }, [path]);

  /* header state and reading progress */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setShowTop(y > 720);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [path]);

  /* reveal on scroll and video autoplay for the current page */
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups = [];

    const revealEls = Array.from(document.querySelectorAll('#app .reveal:not(.is-in)'));
    if (!('IntersectionObserver' in window) || reduceMotion) {
      revealEls.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px 60px 0px', threshold: 0.01 });
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    if (!reduceMotion) {
      const play = (video) => {
        const promise = video.play();
        if (promise && promise.catch) promise.catch(() => {});
      };
      const videos = Array.from(document.querySelectorAll('#app video'));
      const eager = videos.filter((video) => video.closest('.hero'));
      const lazy = videos.filter((video) => !video.closest('.hero'));

      let idleId;
      let timer;
      const kick = () => eager.forEach(play);
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(kick, { timeout: 1200 });
      else timer = setTimeout(kick, 300);
      cleanups.push(() => {
        if (idleId) window.cancelIdleCallback(idleId);
        if (timer) clearTimeout(timer);
      });

      if (lazy.length) {
        if (!('IntersectionObserver' in window)) lazy.forEach(play);
        else {
          const vio = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                vio.unobserve(entry.target);
                play(entry.target);
              }
            });
          }, { rootMargin: '200px 0px' });
          lazy.forEach((video) => vio.observe(video));
          cleanups.push(() => vio.disconnect());
        }
      }
    }

    return () => cleanups.forEach((fn) => fn());
  }, [path]);

  const page = PAGES[path];
  const content = path === '/' ? <Home /> : page ? <Page page={page} /> : <NotFound />;

  return (
    <>
      <a className="skip-link" href={`${routeUrl(path)}#app`}>Ga naar de inhoud</a>
      <Header path={path} scrolled={scrolled} menuOpen={menuOpen} onToggleMenu={toggleMenu} onToggleTheme={toggleTheme} />
      <MegaMenu open={menuOpen} path={path} onClose={closeMenu} />

      <main id="app" tabIndex={-1} ref={mainRef} className="page-in" key={path}>
        {content}
      </main>

      <Footer />

      <button
        className={`to-top${showTop ? ' show' : ''}`}
        id="to-top"
        type="button"
        aria-label="Naar boven"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <Icon name="up" size={18} />
      </button>

      <div
        key={navCount}
        className={`cf-veil${wiping ? ' wipe' : ''}`}
        aria-hidden="true"
        onAnimationEnd={() => setWiping(false)}
      />
    </>
  );
}
