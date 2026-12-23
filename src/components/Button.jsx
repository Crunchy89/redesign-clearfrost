import Icon from './Icon.jsx';
import { isExternal, routeUrl } from '../lib/routes.js';

// One button for the whole site: link or button, variant, size and optional leading icon.
const VARIANT_CLASS = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  outline: 'btn-outline-light',
  'outline-light': 'btn-outline-light',
  light: 'btn-light',
};

function variantClass(variant) {
  if (!variant) return 'btn-primary';
  if (variant.startsWith('btn-')) return variant;
  return VARIANT_CLASS[variant] || 'btn-primary';
}

export default function Button({
  href,
  variant = 'primary',
  size,
  icon,
  children,
  className = '',
  type = 'button',
  onClick,
  ...rest
}) {
  const vClass = variantClass(variant);
  const classes = ['btn', vClass, icon ? 'has-ico' : '', size === 'sm' ? 'btn-sm' : '', className]
    .filter(Boolean)
    .join(' ');
  // Primary buttons carry the crystal mark to the left of the label.
  const gem = vClass === 'btn-primary' && !icon;
  const content = (
    <>
      {gem ? <span className="btn-gem" aria-hidden="true" /> : null}
      {icon ? <span className="btn-ico" aria-hidden="true"><Icon name={icon} size={16} /></span> : null}
      {children}
    </>
  );

  if (href) {
    const external = isExternal(href);
    return (
      <a
        className={classes}
        href={routeUrl(href)}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} type={type} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}

// Row of call-to-action buttons from page data: [{ label, href, variant }].
export function ButtonRow({ actions, className = '' }) {
  if (!actions || !actions.length) return null;
  return (
    <div className={`hero-actions ${className}`.trim()}>
      {actions.map((action, i) => (
        <Button key={i} href={action.href} variant={action.variant}>
          {action.label}
        </Button>
      ))}
    </div>
  );
}
