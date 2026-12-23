import { useEffect, useRef } from 'react';
import { NAV } from '../data/nav.js';
import { routeOf, routeUrl } from '../lib/routes.js';
import { NAV_LINKS, isRouteActive } from './Header.jsx';
import Button from './Button.jsx';
import Icon from './Icon.jsx';

export default function MegaMenu({ open, path, onClose }) {
  const menuRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const menu = menuRef.current;
    if (menu) menu.scrollTop = 0;
    if (closeRef.current) closeRef.current.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose(true);
        return;
      }
      if (event.key !== 'Tab' || !menu) return;
      const items = Array.from(menu.querySelectorAll('a[href], button:not([disabled])')).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = menu.contains(document.activeElement);
      if (event.shiftKey && (!inside || document.activeElement === first)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (!inside || document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <div
      className="mega"
      id="mega-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      hidden={!open}
      ref={menuRef}
    >
      <div className="container mega-inner">
        <div className="mega-top">
          <p className="mega-title">Alle pagina's van Clearfrost</p>
          <button className="mega-close" type="button" aria-label="Menu sluiten" onClick={() => onClose(true)} ref={closeRef}>
            <Icon name="close" size={18} />
          </button>
        </div>
        <nav className="mega-main" aria-label="Hoofdmenu">
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.route, path);
            return (
              <a
                key={item.route}
                href={item.href}
                data-route={item.route}
                className={active ? 'is-active' : undefined}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="mega-grid" id="mega-grid">
          {NAV.map((group) => (
            <div className="mega-col" key={group.title}>
              <h3>{group.title}</h3>
              <div className="mega-links">
                {group.items.map((item) => {
                  const route = routeOf(item.href);
                  const active = isRouteActive(route, path);
                  return (
                    <a
                      key={item.label}
                      href={routeUrl(item.href)}
                      data-route={route}
                      aria-current={active ? 'page' : undefined}
                      {...(item.ext ? { target: '_blank', rel: 'noopener' } : {})}
                    >
                      <span className="ml-title">
                        {item.label}
                        {item.ext ? <span className="ext" aria-hidden="true">↗</span> : null}
                      </span>
                      <span className="ml-desc">{item.desc}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mega-cta">
          <Button href="/samplebox/">Samplebox aanvragen</Button>
          <Button href="/account/" variant="ghost">Klantlogin</Button>
        </div>
        <div className="mega-foot">
          <a href="tel:+31852502005">085 250 2005</a>
          <a href="https://wa.me/31852502005" target="_blank" rel="noopener">WhatsApp</a>
          <a href="mailto:info@clearfrost.nl">info@clearfrost.nl</a>
          <span className="mega-foot-note">'s-Gravenweg 322-E · Nieuwerkerk aan den IJssel</span>
        </div>
      </div>
    </div>
  );
}
