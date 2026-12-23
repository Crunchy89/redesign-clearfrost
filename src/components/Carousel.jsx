import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

// Shared swipeable carousel: scroll-snap track, arrows, optional dots and live status.
export default function Carousel({
  items,
  renderItem,
  ariaLabel,
  label,
  className = '',
  trackClassName = '',
  controlsClassName = '',
  statusClassName = 'carousel-status',
  prevLabel = 'Vorige',
  nextLabel = 'Volgende',
  showDots = false,
  hidden = false,
  trackHidden = false,
}) {
  const trackRef = useRef(null);
  const [state, setState] = useState({ atStart: true, atEnd: false, first: 0, last: 0, n: 0 });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.querySelectorAll('.carousel-slide'));
    const n = slides.length;
    if (!n) {
      setState({ atStart: true, atEnd: true, first: 0, last: 0, n: 0 });
      return;
    }
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft >= max - 4;
    const box = track.getBoundingClientRect();
    let first = 0;
    let last = 0;
    slides.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (r.left <= box.left + 12) first = i;
      if (r.right <= box.right + 8) last = i;
    });
    if (last < first) last = first;
    setState({ atStart, atEnd, first, last, n });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (track) track.scrollLeft = 0;
    measure();
    if (!track) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    let observer;
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(measure);
      observer.observe(track);
    }
    window.addEventListener('resize', measure);
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(raf);
    };
  }, [measure, items]);

  const step = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: dir * (track.clientWidth + gap), behavior: 'smooth' });
  };

  const goTo = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.querySelectorAll('.carousel-slide')[index];
    if (!slide) return;
    track.scrollBy({
      left: slide.getBoundingClientRect().left - track.getBoundingClientRect().left,
      behavior: 'smooth',
    });
  };

  const status = state.n === 0
    ? ''
    : state.last > state.first
      ? `${state.first + 1}–${state.last + 1} van ${state.n}`
      : `${state.first + 1} / ${state.n}`;

  return (
    <div className={`carousel ${className}`.trim()} data-car-label={label}>
      <div
        className={`${trackClassName} carousel-track`.trim()}
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-label={ariaLabel}
        hidden={trackHidden}
      >
        {items.map(renderItem)}
      </div>
      <div className={`carousel-controls ${controlsClassName}`.trim()} hidden={hidden}>
        <button type="button" className="carousel-btn" aria-label={prevLabel} onClick={() => step(-1)} disabled={state.atStart}>
          <Icon name="prev" size={18} />
        </button>
        {showDots ? (
          <div className="carousel-dots">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                className="carousel-dot"
                aria-label={`Reactie ${i + 1} van ${items.length}`}
                aria-current={i === state.first ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        ) : null}
        <p className={`${statusClassName} carousel-status`.trim()} aria-live="polite">{status}</p>
        <button type="button" className="carousel-btn" aria-label={nextLabel} onClick={() => step(1)} disabled={state.atEnd}>
          <Icon name="next" size={18} />
        </button>
      </div>
    </div>
  );
}
