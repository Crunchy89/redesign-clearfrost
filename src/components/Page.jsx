import { Fragment } from 'react';
import { Block } from './blocks/index.jsx';
import { ButtonRow } from './Button.jsx';
import { Rich } from './ui.jsx';
import { routeUrl } from '../lib/routes.js';

function Breadcrumbs({ crumbs }) {
  return (
    <nav className="breadcrumbs" aria-label="Kruimelpad">
      <a href="/">Home</a>
      {(crumbs || []).map((crumb, i) => (
        <Fragment key={i}>
          <span className="sep" aria-hidden="true">/</span>
          {crumb.href ? <a href={routeUrl(crumb.href)}>{crumb.label}</a> : <span>{crumb.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}

function PageHero({ page }) {
  const hero = page.hero || {};
  const hasBackground = hero.image || hero.video;
  return (
    <section className="page-hero">
      {hasBackground ? (
        <div className="page-hero-bg" aria-hidden="true">
          {hero.video
            ? <video muted loop playsInline preload="none" poster={hero.image || ''} src={hero.video} />
            : <img src={hero.image} alt="" />}
        </div>
      ) : null}
      <div className="container page-hero-inner">
        <div className="page-hero-content">
          <Breadcrumbs crumbs={page.crumbs} />
          {hero.eyebrow ? <p className="eyebrow">{hero.eyebrow}</p> : null}
          <Rich as="h1" className="display" html={hero.title} />
          {hero.lead ? <Rich as="p" className="lead" html={hero.lead} /> : null}
          {hero.actions ? <ButtonRow actions={hero.actions} /> : null}
          {hero.meta ? (
            <ul className="hero-meta">
              {hero.meta.map((item, i) => <Rich as="li" key={i} html={item} />)}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function Page({ page }) {
  return (
    <>
      <PageHero page={page} />
      {(page.blocks || []).map((block, i) => <Block key={i} block={block} />)}
    </>
  );
}
