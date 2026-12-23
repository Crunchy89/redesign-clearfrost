import { A } from '../../data/assets.js';
import { HOME_FAQ, INSTAGRAM, ctaSamplebox } from '../../data/content.js';
import Button from '../Button.jsx';
import Icon from '../Icon.jsx';
import { ContactCard, FeatureList, Rich, SectionHead } from '../ui.jsx';
import { CardsBlock, CtaBlock, FaqBlock, StepsBlock } from '../blocks/index.jsx';
import CatalogSection from './CatalogSection.jsx';
import QuotesSection from './QuotesSection.jsx';

const STATS = [
  ['8', 'staps omgekeerde osmose'],
  ['Tot 3×', 'langzamer smelten'],
  ['±0,5', 'mm zaagmarge'],
  ['−18°', 'vriestransport'],
];

const WHY_CLEARFROST = {
  eyebrow: 'Waarom Clearfrost',
  title: 'Meer dan <em>bevroren water</em>',
  lead: 'Ons ijs is gemaakt om de drank langer koud te houden, met zo min mogelijk verdunning.',
  alt: true,
  cols: 3,
  items: [
    { title: 'Kristalhelder & puur', text: 'Gefilterd via 8-staps omgekeerde osmose voor vrijwel puur H₂O. Kristalhelder ijs dat de smaak van de drank niet beïnvloedt en iedere serve een verfijnde uitstraling geeft.', image: A.iceShapes, alt: 'Verschillende vormen kristalhelder ijs op een zwarte achtergrond', tag: 'Puur H₂O', href: '#/voordelen', linkLabel: 'Bekijk voordelen' },
    { title: 'Smelt tot 3× trager', text: 'Door het vriesproces is ons ijs compact en vrij van luchtinsluitingen. Het koelt gelijkmatig en smelt tot 3× trager, waardoor de drank langer koud blijft met minimale verwatering.', image: A.serveCube, alt: 'Barman schenkt een drankje over een grote heldere ijsblok', tag: '3× trager', href: '#/proces', linkLabel: 'Bekijk het proces' },
    { title: 'In-house maatwerk', text: 'Standaardmaten en maatwerk, afgewerkt met een marge van ±0,5 mm. We stemmen het formaat af op het glaswerk, zodat het ijs precies past bij de serve.', image: A.iceSaw, alt: 'Clearfrost zaagt een helder ijsblok op maat', tag: '±0,5 mm', href: '#/ice/maatwerk', linkLabel: 'Open configurator' },
  ],
  note: 'Meer weten? Bekijk <a href="#/voordelen">alle voordelen</a>.',
};

const PROCESS = {
  eyebrow: 'Productie',
  title: 'Eenvoudig te volgen. <em>Precies uitgevoerd</em>.',
  cols: 2,
  items: [
    { title: 'Puur water', text: 'Gefilterd via 8-staps omgekeerde osmose. Vrijwel vrij van mineralen en onzuiverheden.' },
    { title: 'Directioneel vriezen', text: 'Langzaam vanuit één richting gevroren, zodat lucht en onzuiverheden uit het heldere ijs worden geduwd.' },
    { title: 'Precisiezagen', text: 'Cubes en sticks worden met een marge van ±0,5 mm gezaagd voor een strakke en nauwkeurige maatvoering.' },
    { title: 'Gekoeld leveren', text: 'Vriestransport op −18 °C, tot in jouw vriezer.' },
  ],
  video: A.reelVideo,
  poster: A.reelPoster,
  captionLabel: 'In het atelier',
  caption: 'Objecten en bloemen, ingevroren in kristalhelder ijs.',
  link: { label: 'Bekijk het proces', href: '#/proces' },
};

const HOME_FAQ_BLOCK = {
  eyebrow: 'Vragen over helder ijs',
  title: 'Veelgestelde <em>vragen</em>',
  lead: 'Korte antwoorden over ons ijs, bewaren, bestellen en leveren. Staat je vraag er niet bij? Bekijk <a href="#/vragen">alle vragen</a>.',
  items: HOME_FAQ,
};

const PARTNERS = [
  { icon: 'cocktail', label: 'Cocktailbars' },
  { icon: 'hotel', label: 'Hotels' },
  { icon: 'restaurant', label: 'Restaurants' },
  { icon: 'event', label: 'Evenementen' },
];

const CONTACT_CARDS = [
  { label: 'Telefoon', value: '085 250 2005', href: 'tel:+31852502005' },
  { label: 'E-mail', value: 'info@clearfrost.nl', href: 'mailto:info@clearfrost.nl' },
  { label: 'WhatsApp', value: 'Stuur een bericht', href: 'https://wa.me/31852502005' },
  { label: 'Adres (op afspraak)', value: "'s-Gravenweg 322-E<br>2911 BK Nieuwerkerk aan den IJssel" },
];

const FILM_FEATURES = [
  '<b>Maat</b> Ball Ø 55 mm, past in de meeste tumblers.',
  '<b>Vorm</b> Massief en rondom afgewerkt, zonder holle kern.',
  '<b>Serve</b> 2–3 minuten uit de vriezer voor het schenken.',
];

const EDITORIAL_FEATURES = [
  '<b>Minder verdunning.</b> Helder ijs smelt langzamer, dus de smaak blijft zuiver.',
  '<b>Precies passend.</b> Cubes, sticks en balls voor elk glas.',
  '<b>Presentatie die opvalt.</b> Het ijs trekt de blik, de drank blijft de ster.',
];

function HomeHero() {
  return (
    <section className="hero">
      <div className="hero-media" aria-hidden="true">
        <video autoPlay muted loop playsInline preload="auto" src={A.heroVideo} />
      </div>
      <div className="container hero-inner">
        <p className="eyebrow">Handgemaakt in Nederland</p>
        <h1 className="display">Kristalhelder ijs<br /><em>uit Nederland.</em></h1>
        <p className="lead">Directioneel gevroren, nauwkeurig afgewerkt en gekoeld geleverd in Nederland en België.</p>
        <div className="hero-actions">
          <Button href="#/ice">Bekijk assortiment</Button>
          <Button href="#/samplebox" variant="outline">Samplebox aanvragen</Button>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <div className="container stats-wrap">
      <div className="stats-band reveal">
        {STATS.map(([value, label]) => (
          <div className="stat" key={label}><b>{value}</b><span>{label}</span></div>
        ))}
      </div>
    </div>
  );
}

function HomeIntro() {
  return (
    <section className="home-intro">
      <div className="container">
        <div className="intro-band reveal">
          <div className="intro-copy">
            <p className="eyebrow">Over Clearfrost</p>
            <h2 className="display">Helder ijs, <em>gemaakt in Nederland</em>.</h2>
          </div>
          <div className="intro-body">
            <p>Clearfrost maakt kristalhelder ijs voor horeca, hospitality en events. Van cubes en sticks tot logo-ijs en maatwerk: alles produceren we in-house, van eigen bodem. Met 8-staps omgekeerde osmose en directioneel vriezen ontstaat puur, helder en maatvast ijs.</p>
            <Button href="#/over-ons" variant="ghost">Over ons</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoBreak() {
  return (
    <section className="section editorial">
      <div className="container editorial-grid">
        <div className="editorial-copy reveal">
          <p className="eyebrow">Gemaakt voor de serve</p>
          <h2 className="display">De drank blijft <em>centraal</em>.</h2>
          <p className="lead">Kristalhelder ijs brengt smaak en presentatie samen, zonder de aandacht van de drank weg te nemen.</p>
          <FeatureList items={EDITORIAL_FEATURES} />
        </div>
        <figure className="film-frame editorial-frame reveal">
          <img src={A.iceCover} alt="Kristalheldere ijsvormen klaar voor een verfijnde serve" loading="lazy" width="1200" height="800" />
          <figcaption><span>Clearfrost</span> IJs dat de drank laat stralen</figcaption>
        </figure>
      </div>
    </section>
  );
}

function ServeSection() {
  return (
    <section className="section">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">In de praktijk</p>
          <h2 className="display">Bij onze klanten <em>in het glas</em></h2>
          <p className="lead">Van cocktailbar tot event: ons ijs wordt geserveerd op de plekken waar presentatie telt. Een paar beelden van achter de bar.</p>
        </header>
        <div className="serve-grid">
          <figure className="serve-shot reveal">
            <img src={A.barNegroni} alt="Negroni met gegraveerd Clearfrost-ijs in een glas op de bar" loading="lazy" width="1200" height="630" />
            <figcaption><b>Negroni met gegraveerd ijs</b><span>Geserveerd achter de bar bij een klant</span></figcaption>
          </figure>
          <figure className="serve-shot reveal">
            <img src={A.barTwentieth} alt="Cocktail met logo-ijs in kristalhelder ijs op de bar van een klant" loading="lazy" width="1200" height="1600" />
            <figcaption><b>Logo-ijs in de serve</b><span>Klaargemaakt aan de bar</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function ServeFilm() {
  return (
    <section className="section film-section">
      <div className="container">
        <header className="section-head center reveal">
          <p className="eyebrow">Zuiver in het glas</p>
          <h2 className="display">Eén bol ijs. <em>Vol karakter.</em></h2>
          <p className="lead">Een bol heeft van alle vormen het minste oppervlak. Daardoor smelt onze ice ball rustig en blijft de smaak van de whisky of cocktail voorop staan.</p>
        </header>
        <figure className="film-frame reveal">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            width="1280"
            height="720"
            src={A.procesVideo}
            aria-label="Whisky wordt geschonken over een Clearfrost ice ball in een tumbler"
          />
          <figcaption><span>Op de bar</span> Clearfrost ice ball in een whiskyglas</figcaption>
        </figure>
        <div className="film-foot reveal">
          <FeatureList items={FILM_FEATURES} />
          <div className="hero-actions">
            <Button href="#/ice/balls">Bekijk ice balls</Button>
            <Button href="#/samplebox" variant="ghost">Samplebox aanvragen</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="partner-band reveal">
          <div>
            <p className="eyebrow">Partners</p>
            <h2 className="display">Ontworpen voor <em>professionals</em></h2>
            <p className="lead">Voor professionals die presentatie net zo serieus nemen als smaak. Van cocktailbar en restaurant tot hotel en event: we leveren ijs dat past bij de serve en de werkwijze achter de bar.</p>
          </div>
          <div className="partner-tags">
            {PARTNERS.map((partner) => (
              <div className="partner-card" key={partner.label}>
                <span className="partner-card-icon" aria-hidden="true"><Icon name={partner.icon} size={24} /></span>
                <span>{partner.label}</span>
              </div>
            ))}
            <Button href="#/over-ons" variant="ghost">Over Clearfrost</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeContact() {
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="split">
          <div className="split-content reveal">
            <p className="eyebrow">Service</p>
            <h2 className="display">Direct in <em>contact</em>.</h2>
            <p>Bel, mail of stuur een WhatsApp-bericht. We reageren meestal binnen één werkdag.</p>
            <div className="hero-actions">
              <Button href="tel:+31852502005" icon="phone" className="btn-icon-only" aria-label="Bel Clearfrost: 085 250 2005" title="Bel 085 250 2005" />
              <Button href="mailto:info@clearfrost.nl" variant="ghost" icon="mail" className="btn-icon-only" aria-label="Mail info@clearfrost.nl" title="info@clearfrost.nl" />
              <Button href="https://wa.me/31852502005" variant="ghost" icon="whatsapp" className="btn-icon-only" aria-label="WhatsApp Clearfrost" title="WhatsApp" />
            </div>
          </div>
          <div className="contact-stack reveal">
            {CONTACT_CARDS.map((card, i) => <ContactCard key={i} {...card} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeInstagram() {
  return (
    <section className="section section-tight section-alt insta-section" id="instagram">
      <div className="container">
        <div className="insta-head reveal">
          <div className="section-head">
            <p className="eyebrow">Instagram</p>
            <h2 className="display">Laatste van <em>@clearfrostice</em></h2>
            <p className="lead">Een kijkje in ons ijs, maatwerk en events. Wat er dagelijks uit het atelier komt.</p>
          </div>
          <Button href="https://instagram.com/clearfrostice" variant="ghost" icon="instagram" className="insta-follow">@clearfrostice</Button>
        </div>
        <div className="insta-grid">
          {INSTAGRAM.map((post) => (
            <a
              className="insta-tile reveal"
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener"
              aria-label="Bekijk deze post van Clearfrost op Instagram"
            >
              <img src={post.image} alt={post.alt} loading="lazy" width="640" height="800" />
              <span className="insta-badge" aria-hidden="true"><Icon name="instagram" size={18} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <Stats />
      <HomeIntro />
      <CatalogSection />
      <CardsBlock {...WHY_CLEARFROST} />
      <StepsBlock {...PROCESS} />
      <PhotoBreak />
      <ServeSection />
      <ServeFilm />
      <Partners />
      <QuotesSection />
      <FaqBlock {...HOME_FAQ_BLOCK} />
      <CtaBlock {...ctaSamplebox} />
      <HomeContact />
      <HomeInstagram />
    </>
  );
}
