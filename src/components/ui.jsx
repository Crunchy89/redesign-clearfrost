import { forwardRef } from 'react';
import { isExternal, normalizeRich, routeUrl } from '../lib/routes.js';

// Rich text from the content files (links, <em>, <b>).
export function Rich({ as: Tag = 'span', html = '', ...rest }) {
  return <Tag dangerouslySetInnerHTML={{ __html: normalizeRich(html) }} {...rest} />;
}

// Section heading shared by every block and several home sections.
export function SectionHead({ eyebrow, title, lead, center }) {
  if (!title) return null;
  return (
    <header className={`section-head${center ? ' center' : ''} reveal`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Rich as="h2" className="display" html={title} />
      {lead ? <Rich as="p" className="lead" html={lead} /> : null}
    </header>
  );
}

export function FeatureList({ items, className = '' }) {
  if (!items || !items.length) return null;
  return (
    <ul className={`feature-list ${className}`.trim()}>
      {items.map((item, i) => <Rich as="li" key={i} html={item} />)}
    </ul>
  );
}

export const FormSuccess = forwardRef(function FormSuccess({ title, text }, ref) {
  return (
    <div className="form-success" tabIndex={-1} ref={ref}>
      <span className="tick" aria-hidden="true">✓</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
});

export function ContactCard({ label, value, href }) {
  const external = isExternal(href);
  return (
    <div className="contact-card">
      <span>{label}</span>
      {href ? (
        <a href={routeUrl(href)} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
          <Rich html={value} />
        </a>
      ) : (
        <b><Rich html={value} /></b>
      )}
    </div>
  );
}
