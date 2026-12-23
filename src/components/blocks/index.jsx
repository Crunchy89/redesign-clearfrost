import { useEffect, useRef, useState } from 'react';
import {
  ACCOUNT_APPLY_URL, ACCOUNT_LOGIN_URL, ACCOUNT_RESET_URL, isExternal, routeUrl,
} from '../../lib/routes.js';
import { ICE_ITEMS } from '../../data/content.js';
import Button, { ButtonRow } from '../Button.jsx';
import { ContactCard, FeatureList, FormSuccess, Rich, SectionHead } from '../ui.jsx';

/* ---------- shared helpers ---------- */

function useSuccessFocus(sent, ref) {
  useEffect(() => {
    if (!sent || !ref.current) return;
    ref.current.focus();
    ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [sent, ref]);
}

function Section({ alt, id, className = '', children }) {
  return (
    <section className={`section ${alt ? 'section-alt' : ''} ${className}`.trim()} id={id}>
      <div className="container">{children}</div>
    </section>
  );
}

/* ---------- split ---------- */

export function SplitBlock(b) {
  const media = b.video ? (
    <div className="split-media">
      <video muted loop playsInline preload="none" src={b.video} poster={b.poster || undefined} />
    </div>
  ) : b.image ? (
    <div className="split-media">
      <img src={b.image} alt={b.alt || ''} loading="lazy" width="800" height="600" />
    </div>
  ) : null;

  return (
    <Section alt={b.alt}>
      <div className={`split${b.reverse ? ' reverse' : ''}${media ? '' : ' split-solo'}`}>
        {media}
        <div className="split-content reveal">
          {b.eyebrow ? <p className="eyebrow">{b.eyebrow}</p> : null}
          <Rich as="h2" className="display" html={b.title} />
          {(b.paragraphs || []).map((text, i) => <Rich as="p" key={i} html={text} />)}
          <FeatureList items={b.list} />
          {b.actions ? <ButtonRow actions={b.actions} /> : null}
        </div>
      </div>
    </Section>
  );
}

/* ---------- cards ---------- */

export function CardsBlock(b) {
  const cols = b.cols || 3;
  const items = b.items || [];
  const hasImg = items.some((item) => item.image);
  // Honeycomb layout: 2 cells on top, 3 in the middle, 2 on the bottom.
  const honeyRows = b.honeycomb && hasImg
    ? [items.slice(0, 2), items.slice(2, 5), items.slice(5, 7)].filter((row) => row.length)
    : null;

  return (
    <Section alt={b.alt}>
      <SectionHead {...b} />
      {honeyRows ? (
        <div className="honeycomb">
          {honeyRows.map((row, r) => (
            <div className={`honey-row honey-row-${row.length}`} key={r}>
              {row.map((item, i) => {
                const Tag = item.href ? 'a' : 'article';
                const linkProps = item.href
                  ? { href: routeUrl(item.href), ...(isExternal(item.href) ? { target: '_blank', rel: 'noopener' } : {}) }
                  : {};
                return (
                  <Tag key={i} className="pcard honey-cell reveal" {...linkProps}>
                    <div className="honey-frame">
                      <div className="honey-face">
                        <div className="honey-media">
                          <img src={item.image} alt={item.alt || item.title} loading="lazy" width="600" height="375" />
                        </div>
                        {item.tag ? <span className="honey-tag">{item.tag}</span> : null}
                        <div className="honey-body">
                          <h3>{item.title}</h3>
                          {item.text ? <p>{item.text}</p> : null}
                          {item.href ? <span className="honey-more">{item.linkLabel || 'Meer bekijken'}</span> : null}
                        </div>
                      </div>
                    </div>
                  </Tag>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
      <div className={`grid cols-${cols}`}>
        {items.map((item, i) => {
          const Tag = item.href ? 'a' : 'article';
          const linkProps = item.href
            ? { href: routeUrl(item.href), ...(isExternal(item.href) ? { target: '_blank', rel: 'noopener' } : {}) }
            : {};
          if (hasImg) {
            return (
              <Tag key={i} className="pcard reveal" {...linkProps}>
                {item.image ? (
                  <div className="pcard-media">
                    <img src={item.image} alt={item.alt || item.title} loading="lazy" width="600" height="375" />
                    {item.tag ? <span className="pcard-tag">{item.tag}</span> : null}
                  </div>
                ) : null}
                <div className="pcard-body">
                  {item.eyebrow ? <span className="card-num">{item.eyebrow}</span> : null}
                  <h3>{item.title}</h3>
                  {item.text ? <p>{item.text}</p> : null}
                  {item.href ? <span className="pcard-more">{item.linkLabel || 'Meer bekijken'}</span> : null}
                </div>
              </Tag>
            );
          }
          return (
            <Tag key={i} className="card reveal" {...linkProps}>
              {item.icon ? <span className="card-icon" aria-hidden="true">{item.icon}</span> : null}
              {item.eyebrow ? <span className="card-num">{item.eyebrow}</span> : null}
              <h3>{item.title}</h3>
              {item.text ? <p>{item.text}</p> : null}
              {item.href ? <span className="card-link">{item.linkLabel || 'Meer bekijken'}</span> : null}
            </Tag>
          );
        })}
      </div>
      )}
      {b.note ? <Rich as="p" className="price-note" html={b.note} /> : null}
    </Section>
  );
}

/* ---------- steps ---------- */

export function StepsBlock(b) {
  const steps = (
    <ol className={`steps${b.cols === 2 ? ' cols-2' : ''}`}>
      {(b.items || []).map((step, i) => (
        <li className="step reveal" key={i}>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );

  return (
    <Section alt={b.alt}>
      <SectionHead {...b} />
      {b.video ? (
        <div className="steps-media-layout">
          <div className="steps-media-main reveal">
            {steps}
            {b.link ? <Button href={b.link.href} variant="ghost" className="steps-media-link">{b.link.label}</Button> : null}
          </div>
          <figure className="steps-media reveal">
            <video muted loop playsInline preload="metadata" poster={b.poster || ''} src={b.video} aria-hidden="true" />
            {b.caption ? (
              <figcaption>
                {b.captionLabel ? <span>{b.captionLabel}</span> : null}
                <b>{b.caption}</b>
              </figcaption>
            ) : null}
          </figure>
        </div>
      ) : steps}
    </Section>
  );
}

/* ---------- table ---------- */

export function TableBlock(b) {
  return (
    <Section alt={b.alt}>
      <SectionHead {...b} />
      <div className="table-wrap reveal">
        <table>
          <thead>
            <tr>{b.head.map((heading, i) => <th key={i} scope="col">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {(b.rows || []).map((row, ri) => (
              <tr key={ri} className={row.off ? 'is-off' : undefined}>
                {(row.cells || []).map((cell, ci) => (
                  <td key={ci}>{ci === 0 ? <span className="sku">{cell}</span> : <Rich html={cell} />}</td>
                ))}
                <td className="cell-action">
                  {row.action ? (
                    <a
                      className="table-link"
                      href={routeUrl(row.action.href)}
                      {...(isExternal(row.action.href) ? { target: '_blank', rel: 'noopener' } : {})}
                    >
                      {row.action.label}
                    </a>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {b.note ? <Rich as="p" className="price-note" html={b.note} /> : null}
    </Section>
  );
}

/* ---------- gallery ---------- */

export function GalleryBlock(b) {
  return (
    <Section alt={b.alt}>
      <SectionHead {...b} />
      <div className="gallery">
        {(b.images || []).map((image, i) => (
          <figure className="reveal" key={i}>
            <img src={image.src} alt={image.alt || ''} loading="lazy" width="600" height="600" />
            {image.caption ? <figcaption>{image.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </Section>
  );
}

/* ---------- FAQ ---------- */

export function FaqBlock(b) {
  const groups = b.groups || [{ name: '', items: b.items || [] }];
  const [category, setCategory] = useState('all');

  const filter = groups.length > 1 ? (
    <div className="chips faq-filter" role="group" aria-label="Filter vragen op onderwerp">
      {['Alle vragen', ...groups.map((g) => g.name)].map((name, i) => {
        const value = i === 0 ? 'all' : groups[i - 1].name;
        return (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={category === value}
            onClick={() => setCategory(value)}
          >
            {name}
          </button>
        );
      })}
    </div>
  ) : null;

  const list = groups.map((group) => (
    <div className="faq-group" key={group.name || 'all'} hidden={category !== 'all' && group.name !== category}>
      {group.name ? <h3 className="faq-group-title">{group.name}</h3> : null}
      {group.items.map((item, i) => (
        <details key={i}>
          <summary>{item.q}</summary>
          <Rich as="div" className="faq-a" html={item.a} />
        </details>
      ))}
    </div>
  ));

  return (
    <section className={`section ${b.alt ? 'section-alt' : ''}`.trim()} id="faq">
      <div className="container">
        {b.title ? (
          <div className="faq-layout">
            <div className="faq-intro"><SectionHead {...b} /></div>
            <div className="faq-main">{filter}<div className="faq">{list}</div></div>
          </div>
        ) : (
          <>
            {filter}
            <div className="faq faq-solo">{list}</div>
          </>
        )}
      </div>
    </section>
  );
}

/* ---------- configurator ---------- */

const CFG_EMPTY = { kind: 'empty' };
const CFG_CLEAR = 6; // 3 mm speling rondom het ijs

export function ConfiguratorBlock(b) {
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState(CFG_EMPTY);
  const widthRef = useRef(null);

  const calculate = (event) => {
    event.preventDefault();
    const w = parseInt(width, 10);
    const rawHeight = height.trim();
    const h = rawHeight === '' ? null : parseInt(rawHeight, 10);
    if (!w || w < 20) {
      setResult({ kind: 'warning', text: 'Vul een binnenbreedte in millimeters in, bijvoorbeeld 68.' });
      return;
    }
    if (h !== null && h < 20) {
      setResult({ kind: 'warning', text: 'Vul een geldige binnenhoogte in millimeters in, of laat het veld leeg.' });
      return;
    }
    const fits = ICE_ITEMS.filter((item) => item.width + CFG_CLEAR <= w && (h === null || item.height + CFG_CLEAR <= h));
    setResult(fits.length ? { kind: 'fits', w, h, fits } : { kind: 'none', w, h });
  };

  const reset = () => {
    setWidth('');
    setHeight('');
    setResult(CFG_EMPTY);
    if (widthRef.current) widthRef.current.focus();
  };

  let body;
  if (result.kind === 'empty') {
    body = (
      <>
        <h3>Welke maat past?</h3>
        <p className="cfg-empty">Vul de binnenmaat van je glas in. Je ziet direct welke standaard cubes, sticks en balls passen.</p>
      </>
    );
  } else if (result.kind === 'warning') {
    body = (<><h3>Welke maat past?</h3><p className="cfg-warning">{result.text}</p></>);
  } else if (result.kind === 'none') {
    body = (
      <>
        <h3>Geen standaardmaat past</h3>
        <p className="cfg-warning">
          Bij {result.w} mm{result.h !== null ? ` × ${result.h} mm` : ''} binnenmaat past geen standaard cube, stick of ball met 3 mm speling. Maatwerk is mogelijk: we zagen het ijs op de maat van jouw glas.
        </p>
        <Button href="#/ice/maatwerk" size="sm">Maatwerk bekijken</Button>
      </>
    );
  } else {
    const groups = ['Balls', 'Cubes', 'Sticks'].map((group) => {
      const items = result.fits.filter((item) => item.group === group).sort((a, c) => c.height - a.height);
      if (!items.length) return null;
      return (
        <div className="cfg-group" key={group}>
          <p className="cfg-group-title">{group}<span>{items.length} {items.length === 1 ? 'maat past' : 'maten passen'}</span></p>
          <div className="cfg-list">
            {items.map((item, i) => (
              <a className="cfg-item" href={routeUrl(item.href)} key={item.sku}>
                <span><b>{item.label}</b><span className="cfg-sku">{item.sku}</span></span>
                <span className="cfg-ok">{i === 0 ? 'Beste match' : 'Past'}</span>
              </a>
            ))}
          </div>
        </div>
      );
    });
    const notes = [];
    if (result.h === null) notes.push('Vul ook de binnenhoogte in om sticks en hoge cubes te controleren.');
    notes.push('Balls van Ø 60 mm (rose, diamond en cylinder) zijn verwacht in december.');
    body = (<><h3>Deze maten passen</h3>{groups}<p className="cfg-hint">{notes.join(' ')}</p></>);
  }

  return (
    <section className={`section ${b.alt ? 'section-alt' : ''}`.trim()} id="configurator">
      <div className="container">
        <SectionHead {...b} />
        <div className="configurator reveal">
          <form className="cfg-form" id="cfg-form" noValidate onSubmit={calculate}>
            <div className="field-row">
              <div className="field">
                <label htmlFor="cfg-width">Binnenbreedte glas <span>(mm)</span></label>
                <input
                  id="cfg-width"
                  ref={widthRef}
                  type="number"
                  inputMode="numeric"
                  min="20"
                  max="400"
                  step="1"
                  placeholder="bijv. 68"
                  value={width}
                  onChange={(event) => setWidth(event.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="cfg-height">Binnenhoogte glas <span>(mm, optioneel)</span></label>
                <input
                  id="cfg-height"
                  type="number"
                  inputMode="numeric"
                  min="20"
                  max="400"
                  step="1"
                  placeholder="bijv. 140"
                  value={height}
                  onChange={(event) => setHeight(event.target.value)}
                />
              </div>
            </div>
            <p className="cfg-hint">Meet het smalste punt waar het ijs komt te liggen. We rekenen met 3 mm speling rondom het ijs.</p>
            <div className="btn-row">
              <Button type="submit">Bereken passing</Button>
              <Button type="button" variant="ghost" onClick={reset}>Wissen</Button>
            </div>
          </form>
          <div className="cfg-result" id="cfg-result" aria-live="polite">{body}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA band ---------- */

export function CtaBlock(b) {
  return (
    <section className="section section-tight">
      <div className="container">
        <div className={`cta-band reveal${b.image ? '' : ' no-media'}`}>
          <div className="cta-copy">
            {b.badge
              ? <span className="cta-badge">{b.badge}</span>
              : b.eyebrow ? <p className="eyebrow">{b.eyebrow}</p> : null}
            <Rich as="h2" html={b.title} />
            {b.text ? <Rich as="p" html={b.text} /> : null}
            {b.actions ? <ButtonRow actions={b.actions} /> : null}
          </div>
          {b.image ? (
            <div className="cta-media">
              <img src={b.image} alt={b.alt || ''} loading="lazy" width="800" height="600" />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- related links ---------- */

export function RelatedBlock(b) {
  return (
    <section className="section section-tight">
      <div className="container">
        <header className="section-head reveal">
          <p className="eyebrow">Verder</p>
          <h2 className="display">Ook relevant</h2>
        </header>
        <div className="related-grid">
          {(b.items || []).map((item, i) => (
            <a className="rcard reveal" href={routeUrl(item.href)} key={i}>
              <img src={item.image} alt="" loading="lazy" width="64" height="64" />
              <span>
                <b>{item.title}</b>
                {item.text ? <span>{item.text}</span> : null}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- prose ---------- */

export function ProseBlock(b) {
  return (
    <Section alt={b.alt}>
      <div className="prose reveal">
        {b.eyebrow ? <p className="eyebrow">{b.eyebrow}</p> : null}
        {b.title ? <Rich as="h2" className="display" html={b.title} /> : null}
        {(b.paragraphs || []).map((text, i) => <Rich as="p" key={i} html={text} />)}
        {b.actions ? <ButtonRow actions={b.actions} /> : null}
      </div>
    </Section>
  );
}

/* ---------- team ---------- */

export function TeamBlock(b) {
  return (
    <section className="section" id="team">
      <div className="container">
        <SectionHead {...b} />
        <div className="grid cols-3">
          {(b.items || []).map((member) => (
            <article className="team-card reveal" key={member.name}>
              <div className="team-photo">
                <img src={member.image} alt={member.name} loading="lazy" width="744" height="715" />
              </div>
              <div className="team-body">
                <h3>{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <Rich as="p" html={member.text} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact cards ---------- */

export function ContactCardsBlock(b) {
  return (
    <section className="section section-tight">
      <div className="container">
        <div className="contact-grid">
          {(b.items || []).map((item, i) => <ContactCard key={i} {...item} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------- forms: samplebox and contact ---------- */

function PrivacyCheck() {
  return (
    <label className="form-check full">
      <input type="checkbox" required />
      <span>Ik ga akkoord met de <a href="https://clearfrost.nl/privacy" target="_blank" rel="noopener">privacyverklaring</a>.</span>
    </label>
  );
}

export function FormBlock(b) {
  const isSample = b.kind === 'samplebox';
  const [sent, setSent] = useState(false);
  const [land, setLand] = useState('NL');
  const successRef = useRef(null);
  useSuccessFocus(sent, successRef);

  const onSubmit = (event) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity();
      return;
    }
    setSent(true);
  };

  return (
    <Section alt={b.alt} id="aanvraag">
      <SectionHead {...b} />
      <div className="form-card reveal">
        {sent ? (
          <FormSuccess
            ref={successRef}
            title={isSample ? 'Aanvraag ontvangen' : 'Bericht ontvangen'}
            text={isSample
              ? 'Bedankt. We nemen kort contact op en sturen de samplebox op. Meestal reageren we binnen één werkdag.'
              : 'Bedankt. We reageren doorgaans binnen één werkdag.'}
          />
        ) : (
          <form className="form-grid" onSubmit={onSubmit}>
            {isSample ? (
              <>
                <div className="field"><label htmlFor="sb-bedrijf">Bedrijf</label><input id="sb-bedrijf" name="bedrijf" autoComplete="organization" required /></div>
                <div className="field">
                  <label htmlFor="sb-type">Type bedrijf</label>
                  <select id="sb-type" name="type" defaultValue="" required>
                    <option value="">Kies</option>
                    <option>Cocktailbar</option>
                    <option>Hotel</option>
                    <option>Restaurant</option>
                    <option>Eventbureau / cateraar</option>
                    <option>Anders</option>
                  </select>
                </div>
                <div className="field"><label htmlFor="sb-naam">Contactpersoon</label><input id="sb-naam" name="contactpersoon" autoComplete="name" required /></div>
                <div className="field"><label htmlFor="sb-functie">Functie</label><input id="sb-functie" name="functie" /></div>
                <div className="field"><label htmlFor="sb-email">E-mail</label><input id="sb-email" name="email" type="email" autoComplete="email" required /></div>
                <div className="field"><label htmlFor="sb-tel">Telefoon</label><input id="sb-tel" name="telefoon" type="tel" autoComplete="tel" /></div>
                <div className="field">
                  <label htmlFor="sb-land">Land</label>
                  <select id="sb-land" name="land" value={land} onChange={(event) => setLand(event.target.value)}>
                    <option value="NL">Nederland</option>
                    <option value="BE">België</option>
                  </select>
                </div>
                <div className="field"><label htmlFor="sb-postcode">Postcode</label><input id="sb-postcode" name="postcode" autoComplete="postal-code" required /></div>
                <div className="field"><label htmlFor="sb-huisnr">Huisnummer</label><input id="sb-huisnr" name="huisnummer" required /></div>
                <div className="field"><label htmlFor="sb-straat">Straat</label><input id="sb-straat" name="straat" autoComplete="address-line1" required /></div>
                <div className="field"><label htmlFor="sb-plaats">Plaats</label><input id="sb-plaats" name="plaats" autoComplete="address-level2" required /></div>
                <p className="form-note full" id="sb-be-note" hidden={land !== 'BE'}>Voor België is de verzending niet gratis: we rekenen € 39,95 verzendkosten (excl. btw).</p>
                <div className="field full">
                  <label htmlFor="sb-doel">Waar wil je het voor gebruiken?</label>
                  <textarea id="sb-doel" name="doel" placeholder="Bijv. cocktailbar met 40 zitplaatsen, nieuwe kaart in maart…" />
                </div>
                <PrivacyCheck />
                <div className="full"><Button type="submit">Aanvraag versturen</Button></div>
              </>
            ) : (
              <>
                <div className="field"><label htmlFor="ct-naam">Naam</label><input id="ct-naam" name="naam" autoComplete="name" required /></div>
                <div className="field"><label htmlFor="ct-bedrijf">Bedrijf</label><input id="ct-bedrijf" name="bedrijf" autoComplete="organization" /></div>
                <div className="field"><label htmlFor="ct-email">E-mail</label><input id="ct-email" name="email" type="email" autoComplete="email" required /></div>
                <div className="field"><label htmlFor="ct-tel">Telefoon</label><input id="ct-tel" name="telefoon" type="tel" autoComplete="tel" /></div>
                <div className="field full">
                  <label htmlFor="ct-bericht">Bericht</label>
                  <textarea id="ct-bericht" name="bericht" required placeholder="Vertel kort waar je naar zoekt, bijvoorbeeld formaat, aantallen en gewenste datum." />
                </div>
                <PrivacyCheck />
                <div className="full"><Button type="submit">Bericht versturen</Button></div>
              </>
            )}
          </form>
        )}
      </div>
    </Section>
  );
}

/* ---------- account: shared layout for login and reset ---------- */

function AuthSection({ id, alt, aside, children }) {
  return (
    <section className={`section auth-section${alt ? ' section-alt' : ''}`} id={id}>
      <div className="container">
        <div className="auth-grid">
          <aside className="auth-aside reveal">
            {aside.eyebrow ? <p className="eyebrow">{aside.eyebrow}</p> : null}
            <Rich as="h2" className="display" html={aside.title} />
            {aside.lead ? <Rich as="p" className="lead" html={aside.lead} /> : null}
            <FeatureList items={aside.list} />
            {aside.actions ? <ButtonRow actions={aside.actions} /> : null}
          </aside>
          <div className="form-card auth-card reveal">{children}</div>
        </div>
      </div>
    </section>
  );
}

function PasswordField({ id, name, label, autoComplete, minLength, placeholder, required, className = 'field' }) {
  const [show, setShow] = useState(false);
  return (
    <div className={className}>
      <label htmlFor={id}>{label}</label>
      <div className="pw-wrap">
        <input
          id={id}
          name={name}
          type={show ? 'text' : 'password'}
          autoComplete={autoComplete}
          minLength={minLength}
          placeholder={placeholder}
          required={required}
        />
        <button
          className="pw-toggle"
          type="button"
          aria-controls={id}
          aria-pressed={show}
          onClick={() => setShow((value) => !value)}
        >
          {show ? 'Verberg' : 'Toon'}
        </button>
      </div>
    </div>
  );
}

function validateForm(event) {
  event.preventDefault();
  if (!event.currentTarget.checkValidity()) {
    event.currentTarget.reportValidity();
    return false;
  }
  return true;
}

export function LoginBlock(b) {
  const [sent, setSent] = useState(false);
  const successRef = useRef(null);
  useSuccessFocus(sent, successRef);

  return (
    <AuthSection id="inloggen" alt={b.alt} aside={b}>
      {sent ? (
        <FormSuccess
          ref={successRef}
          title="Welkom terug"
          text="Je inloggegevens zijn ontvangen. In de live omgeving ga je nu naar je accountoverzicht met bestellingen, prijzen en facturen."
        />
      ) : (
        <form className="auth-form" onSubmit={(event) => { if (validateForm(event)) setSent(true); }}>
          <div className="field">
            <label htmlFor="login-email">E-mailadres</label>
            <input id="login-email" name="email" type="email" autoComplete="username" inputMode="email" placeholder="naam@bedrijf.nl" required />
          </div>
          <PasswordField id="login-password" name="password" label="Wachtwoord" autoComplete="current-password" placeholder="Je wachtwoord" required />
          <div className="auth-row">
            <label className="form-check"><input type="checkbox" name="remember" /><span>Onthoud mij</span></label>
            <a className="text-link" href={routeUrl(ACCOUNT_RESET_URL)}>Wachtwoord vergeten?</a>
          </div>
          <Button type="submit">Inloggen</Button>
          <p className="auth-alt">Nog geen account? <a href={routeUrl(ACCOUNT_APPLY_URL)}>Zakelijk account aanvragen</a></p>
        </form>
      )}
    </AuthSection>
  );
}

export function ResetBlock(b) {
  const [sent, setSent] = useState(false);
  const successRef = useRef(null);
  useSuccessFocus(sent, successRef);

  return (
    <AuthSection id="wachtwoord-reset" alt={b.alt} aside={b}>
      {sent ? (
        <FormSuccess
          ref={successRef}
          title="Check je e-mail"
          text="Als dit e-mailadres bij ons bekend is, ontvang je binnen enkele minuten een link om een nieuw wachtwoord te kiezen."
        />
      ) : (
        <form className="auth-form" onSubmit={(event) => { if (validateForm(event)) setSent(true); }}>
          <div className="field">
            <label htmlFor="reset-email">E-mailadres</label>
            <input id="reset-email" name="email" type="email" autoComplete="username" inputMode="email" placeholder="naam@bedrijf.nl" required />
          </div>
          <Button type="submit">Resetlink aanvragen</Button>
          <a className="auth-back" href={routeUrl(ACCOUNT_LOGIN_URL)}>Terug naar inloggen</a>
          <p className="auth-alt">Geen e-mail ontvangen? Check je spam of <a href={routeUrl('#/contact')}>neem contact op</a>.</p>
        </form>
      )}
    </AuthSection>
  );
}

/* ---------- account application: 3-step wizard ---------- */

const APPLY_STEPS = [
  { n: 1, title: 'Contact', sub: 'Bedrijf en wachtwoord' },
  { n: 2, title: 'Factuur', sub: 'Factuuradres' },
  { n: 3, title: 'Verzend', sub: 'Bezorgadres' },
];

function LandField({ id }) {
  return (
    <div className="field">
      <label htmlFor={`${id}-land`}>Land</label>
      <select id={`${id}-land`} name={`${id}-land`} defaultValue="NL">
        <option value="NL">Nederland</option>
        <option value="BE">België</option>
      </select>
    </div>
  );
}

export function ApplyBlock() {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const formRef = useRef(null);
  const successRef = useRef(null);
  useSuccessFocus(sent, successRef);

  useEffect(() => {
    if (sent || step === 1 || !formRef.current) return;
    const first = formRef.current.querySelector(
      `.apply-step[data-step="${step}"] input, .apply-step[data-step="${step}"] select, .apply-step[data-step="${step}"] textarea`,
    );
    if (first) first.focus({ preventScroll: true });
  }, [step, sent]);

  const validStep = (n) => {
    const form = formRef.current;
    if (!form) return false;
    const fields = Array.from(form.querySelectorAll(
      `.apply-step[data-step="${n}"] input, .apply-step[data-step="${n}"] select, .apply-step[data-step="${n}"] textarea`,
    )).filter((el) => el.willValidate);
    for (const field of fields) {
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus();
        return false;
      }
    }
    return true;
  };

  const goNext = () => { if (validStep(step)) setStep((value) => Math.min(3, value + 1)); };
  const goBack = () => setStep((value) => Math.max(1, value - 1));
  const done = () => setSent(true);

  return (
    <section className="section auth-section" id="account-aanvragen">
      <div className="container">
        <div className="apply-wrap">
          <ol className="apply-steps reveal" aria-label="Stappen">
            {APPLY_STEPS.map((item) => (
              <li key={item.n} className={item.n === step ? 'is-active' : item.n < step ? 'is-done' : undefined}>
                <span>{item.n}</span>
                <div><b>{item.title}</b><small>{item.sub}</small></div>
              </li>
            ))}
          </ol>

          <div className="form-card apply-card reveal">
            {sent ? (
              <FormSuccess
                ref={successRef}
                title="Aanvraag ontvangen"
                text="Bedankt. Je ontvangt een e-mail om je adres te bevestigen. Daarna controleren en activeren we je account doorgaans binnen één werkdag."
              />
            ) : (
              <form
                id="apply-form"
                className="auth-form"
                noValidate
                ref={formRef}
                onSubmit={(event) => { event.preventDefault(); if (validStep(step)) done(); }}
              >
                <div className={`apply-step${step === 1 ? ' is-active' : ''}`} data-step="1" role="group" aria-label="Stap 1 van 3: Contact">
                  <p className="apply-step-title">Stap 1 van 3 · <b>Contact</b></p>
                  <div className="field"><label htmlFor="ap-bedrijf">Bedrijf</label><input id="ap-bedrijf" name="bedrijf" autoComplete="organization" required /></div>
                  <div className="field"><label htmlFor="ap-naam">Naam</label><input id="ap-naam" name="naam" autoComplete="name" required /></div>
                  <div className="field"><label htmlFor="ap-email">E-mail</label><input id="ap-email" name="email" type="email" autoComplete="email" inputMode="email" required /></div>
                  <div className="field"><label htmlFor="ap-tel">Telefoon</label><input id="ap-tel" name="telefoon" type="tel" autoComplete="tel" /></div>
                  <PasswordField id="ap-wachtwoord" name="wachtwoord" label="Wachtwoord" autoComplete="new-password" minLength={8} placeholder="Minimaal 8 tekens" required className="field full" />
                  <div className="apply-actions">
                    <span />
                    <Button type="button" onClick={goNext}>Volgende</Button>
                  </div>
                </div>

                <div className={`apply-step${step === 2 ? ' is-active' : ''}`} data-step="2" role="group" aria-label="Stap 2 van 3: Factuur">
                  <p className="apply-step-title">Stap 2 van 3 · <b>Factuur</b></p>
                  <div className="field"><label htmlFor="ap-f-bedrijf">Bedrijf</label><input id="ap-f-bedrijf" name="factuur-bedrijf" autoComplete="organization" required /></div>
                  <LandField id="ap-f" />
                  <div className="field"><label htmlFor="ap-f-postcode">Postcode</label><input id="ap-f-postcode" name="factuur-postcode" autoComplete="postal-code" required /></div>
                  <div className="field"><label htmlFor="ap-f-huisnr">Huisnummer</label><input id="ap-f-huisnr" name="factuur-huisnummer" required /></div>
                  <div className="field"><label htmlFor="ap-f-straat">Straat</label><input id="ap-f-straat" name="factuur-straat" autoComplete="address-line1" required /></div>
                  <div className="field"><label htmlFor="ap-f-email">Factuur-e-mail</label><input id="ap-f-email" name="factuur-email" type="email" autoComplete="email" inputMode="email" required /></div>
                  <div className="apply-actions">
                    <Button type="button" variant="ghost" onClick={goBack}>Terug</Button>
                    <Button type="button" onClick={goNext}>Volgende</Button>
                  </div>
                </div>

                <div className={`apply-step${step === 3 ? ' is-active' : ''}`} data-step="3" role="group" aria-label="Stap 3 van 3: Verzend">
                  <p className="apply-step-title">
                    Stap 3 van 3 · <b>Verzend</b>
                    <span>Optioneel. Je kunt adressen later in je account toevoegen.</span>
                  </p>
                  <div className="field"><label htmlFor="ap-v-bedrijf">Bedrijf</label><input id="ap-v-bedrijf" name="verzend-bedrijf" autoComplete="organization" /></div>
                  <LandField id="ap-v" />
                  <div className="field"><label htmlFor="ap-v-contact">Contactpersoon</label><input id="ap-v-contact" name="verzend-contactpersoon" autoComplete="name" /></div>
                  <div className="field"><label htmlFor="ap-v-tel">Telefoon</label><input id="ap-v-tel" name="verzend-telefoon" type="tel" autoComplete="tel" /></div>
                  <div className="field"><label htmlFor="ap-v-postcode">Postcode</label><input id="ap-v-postcode" name="verzend-postcode" autoComplete="postal-code" /></div>
                  <div className="field"><label htmlFor="ap-v-huisnr">Huisnummer</label><input id="ap-v-huisnr" name="verzend-huisnummer" /></div>
                  <div className="field"><label htmlFor="ap-v-straat">Straat</label><input id="ap-v-straat" name="verzend-straat" autoComplete="address-line1" /></div>
                  <div className="field"><label htmlFor="ap-v-tnt">Track &amp; trace e-mail</label><input id="ap-v-tnt" name="verzend-track-trace-email" type="email" autoComplete="email" inputMode="email" /></div>
                  <div className="field full">
                    <label htmlFor="ap-v-notitie">Bezorgnotitie</label>
                    <textarea id="ap-v-notitie" name="verzend-bezorgnotitie" placeholder="Bijv. leveren achter de bar, tussen 10:00 en 12:00." />
                  </div>
                  <div className="apply-actions">
                    <Button type="button" variant="ghost" onClick={goBack}>Terug</Button>
                    <span className="apply-actions-end">
                      <button className="apply-skip" type="button" onClick={done}>Overslaan en aanvraag versturen</button>
                      <Button type="submit">Aanvraag versturen</Button>
                    </span>
                  </div>
                </div>
              </form>
            )}
          </div>

          <p className="form-note apply-note">Al een account? <a href={routeUrl(ACCOUNT_LOGIN_URL)}>Inloggen</a></p>
        </div>
      </div>
    </section>
  );
}

/* ---------- dispatcher ---------- */

const BLOCKS = {
  split: SplitBlock,
  cards: CardsBlock,
  steps: StepsBlock,
  table: TableBlock,
  gallery: GalleryBlock,
  faq: FaqBlock,
  configurator: ConfiguratorBlock,
  form: FormBlock,
  cta: CtaBlock,
  related: RelatedBlock,
  prose: ProseBlock,
  team: TeamBlock,
  contactcards: ContactCardsBlock,
  login: LoginBlock,
  reset: ResetBlock,
  apply: ApplyBlock,
};

export function Block({ block }) {
  const Component = BLOCKS[block.type];
  return Component ? <Component {...block} /> : null;
}
