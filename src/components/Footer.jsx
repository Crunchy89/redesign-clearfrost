import Icon from './Icon.jsx';

const FOOTER_COLS = [
  {
    title: 'Assortiment',
    links: [
      ['Overzicht', '/ice/'],
      ['Cubes', '/ice/cubes/'],
      ['Sticks', '/ice/sticks/'],
      ['Balls', '/ice/balls/'],
      ['Logo', '/ice/logo/'],
      ['Specials', '/ice/specials/'],
      ['Maatwerk', '/ice/maatwerk/'],
      ['Stempels', '/ice/stempels/'],
      ['Sculpturen', '/ice/sculpturen/'],
      ['Hoshizaki', '/ice/hoshizaki/'],
      ['Droogijs', '/ice/droogijs/'],
    ],
  },
  {
    title: 'Clearfrost',
    links: [
      ['Over ons', '/over-ons/'],
      ['Team', '/over-ons/team/'],
      ['Voordelen', '/voordelen/'],
      ['Proces', '/proces/'],
      ['Veelgestelde vragen', '/vragen/'],
    ],
  },
  {
    title: 'Informatie',
    links: [
      ['Logistiek', '/logistiek/'],
      ['Cocktails', '/cocktails/'],
      ['Blog', '/blog/'],
      ['Bestellen', '/bestellen/'],
      ['Samplebox', '/samplebox/'],
      ['Account', '/account/'],
      ['Contact', '/contact/'],
    ],
  },
];

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/clearfrostice', icon: 'instagram' },
  { label: 'WhatsApp', href: 'https://wa.me/31852502005', icon: 'whatsapp' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/assets/logo.svg" alt="Clearfrost" width="116" height="80" />
            <p>Kristalhelder ijs voor bars, hotels, restaurants en events. Handgemaakt in Nederland, gekoeld geleverd in Nederland en België.</p>
            <div className="footer-social">
              {SOCIALS.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener" aria-label={social.label} title={social.label}>
                  <span className="btn-ico" aria-hidden="true"><Icon name={social.icon} size={18} /></span>
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLS.map((col) => (
            <nav className="footer-col" aria-label={col.title} key={col.title}>
              <h3>{col.title}</h3>
              {col.links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </nav>
          ))}

          <div className="footer-col footer-contact">
            <h3>Contact</h3>
            <a href="tel:+31852502005">085 250 2005</a>
            <a href="mailto:info@clearfrost.nl">info@clearfrost.nl</a>
            <a href="https://wa.me/31852502005" target="_blank" rel="noopener">WhatsApp</a>
            <p className="footer-address">
              's-Gravenweg 322-E<br />2911 BK Nieuwerkerk aan den IJssel<br /><span>Atelier op afspraak</span>
            </p>
            <p className="footer-small">KvK 9143917<br />BTW NL865659837B01</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Clearfrost</p>
          <nav aria-label="Juridisch">
            <a href="https://clearfrost.nl/privacy" target="_blank" rel="noopener">Privacy</a>
            <a href="https://clearfrost.nl/voorwaarden" target="_blank" rel="noopener">Voorwaarden</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
