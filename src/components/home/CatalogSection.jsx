import { useMemo, useState } from 'react';
import CoverflowCarousel from '../CoverflowCarousel.jsx';
import { CATALOG, CATS } from '../../data/content.js';
import { routeUrl } from '../../lib/routes.js';

export default function CatalogSection() {
  const [category, setCategory] = useState('all');
  const filtered = category !== 'all';

  const items = useMemo(
    () => CATALOG.filter((item) => category === 'all' || item.cat === category),
    [category],
  );

  const count = items.length;

  return (
    <section className="section" id="assortiment">
      <div className="container">
        <header className="section-head center reveal">
          <p className="eyebrow">Assortiment</p>
          <h2 className="display">Ons <em>assortiment</em></h2>
          <p className="lead">Tien ijsvormen voor elke serve, maat en presentatie. Draai door de reeks.</p>
        </header>

        <div className="catalog-toolbar reveal">
          <div className="chips" id="catalog-chips" role="group" aria-label="Filter op categorie">
            {CATS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="chip"
                aria-pressed={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {count > 0 ? (
          <CoverflowCarousel
            className="reveal"
            items={items}
            ariaLabel="Assortiment: draai links of rechts, veeg of gebruik de knoppen"
            prevLabel="Vorige ijsvormen"
            nextLabel="Volgende ijsvormen"
            renderItem={(item) => (
              <a className="pcard" href={routeUrl(item.href)} draggable={false}>
                <div className="pcard-media">
                  <img src={item.image} alt={`Clearfrost ${item.name.toLowerCase()}`} loading="lazy" width="600" height="750" draggable={false} />
                  <span className="pcard-tag">{item.tag}</span>
                </div>
                <div className="pcard-body">
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                  <span className="pcard-more">{item.linkLabel}</span>
                </div>
              </a>
            )}
          />
        ) : null}

        <p className="catalog-empty" id="catalog-empty" hidden={count !== 0}>
          Geen ijsvormen gevonden. Kies een andere categorie.
        </p>
        <p className="catalog-count" id="catalog-count" aria-live="polite">
          {filtered ? `${count} ${count === 1 ? 'ijsvorm' : 'ijsvormen'} gevonden` : `${CATALOG.length} ijsvormen`}
        </p>
      </div>
    </section>
  );
}
