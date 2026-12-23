import Button from './Button.jsx';
import Icon from './Icon.jsx';

const NAV_LINKS = [
  { label: 'Home', href: '/', route: '/' },
  { label: 'Assortiment', href: '/ice/', route: '/ice' },
  { label: 'Over ons', href: '/over-ons/', route: '/over-ons' },
  { label: 'Voordelen', href: '/voordelen/', route: '/voordelen' },
  { label: 'Proces', href: '/proces/', route: '/proces' },
  { label: 'Cocktails', href: '/cocktails/', route: '/cocktails' },
  { label: 'Vragen', href: '/vragen/', route: '/vragen' },
];

export const isRouteActive = (route, path) => (
  route === '/' ? path === '/' : (path === route || path.startsWith(`${route}/`))
);

export default function Header({ path, scrolled, menuOpen, onToggleMenu, onToggleTheme }) {
  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="Clearfrost – naar de homepagina">
          <img src="/assets/logo.svg" alt="Clearfrost" width="128" height="89" />
        </a>

        <nav className="primary-nav" aria-label="Hoofdmenu">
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

        <div className="header-actions">
          <button
            className="icon-btn"
            id="theme-toggle"
            type="button"
            aria-label="Wissel tussen donker en licht thema"
            title="Wissel thema"
            onClick={onToggleTheme}
          >
            <Icon name="sun" size={18} className="icon-sun" />
            <Icon name="moon" size={18} className="icon-moon" />
          </button>
          <a className="header-login" href="/account/" aria-label="Inloggen op je zakelijke klantaccount">
            <Icon name="user" size={17} />
            <span>Klantlogin</span>
          </a>
          <Button href="/samplebox/" size="sm" className="header-cta">Samplebox aanvragen</Button>
          <button
            className="menu-btn"
            id="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mega-menu"
            onClick={onToggleMenu}
          >
            <span className="menu-btn-label">{menuOpen ? 'Sluit' : 'Menu'}</span>
            <span className="menu-btn-icon" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
