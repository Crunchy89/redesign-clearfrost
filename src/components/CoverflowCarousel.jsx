import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';

// 3D coverflow: 5 cards on desktop, 3 on tablet, 1 on mobile.
// The active card sits big in the middle; the cards beside it turn away and get smaller.
function pickRange() {
  if (typeof window === 'undefined') return 2;
  if (window.innerWidth > 960) return 2;
  if (window.innerWidth > 600) return 1;
  return 0;
}

const AUTOPLAY_MS = 5600;
const SWIPE_PX = 36;

export default function CoverflowCarousel({
  items,
  renderItem,
  ariaLabel,
  prevLabel = 'Vorige',
  nextLabel = 'Volgende',
  className = '',
}) {
  const count = items.length;
  const [range, setRange] = useState(pickRange);
  const [active, setActive] = useState(0);
  const [stageHeight, setStageHeight] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const slideRefs = useRef([]);
  const drag = useRef({ x: 0, y: 0, down: false, moved: false });
  const dragTimer = useRef(0);

  /* visible card count follows the viewport */
  useEffect(() => {
    const onResize = () => setRange(pickRange());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* a new filter or search starts at the first card again */
  useEffect(() => {
    setActive(0);
  }, [items]);

  /* the stage keeps the height of the tallest card */
  useEffect(() => {
    const measure = () => {
      const tallest = slideRefs.current.reduce((max, el) => Math.max(max, el ? el.offsetHeight : 0), 0);
      if (tallest) setStageHeight(Math.ceil(tallest));
    };
    measure();
    let observer;
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(measure);
      slideRefs.current.forEach((el) => { if (el) observer.observe(el); });
    }
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(() => {});
    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [items, range]);

  const step = useCallback((dir) => {
    if (count < 2) return;
    setManual(true);
    setActive((prev) => (((prev + dir) % count) + count) % count);
  }, [count]);

  const goTo = useCallback((index) => {
    if (count < 2) return;
    setManual(true);
    setActive(((index % count) + count) % count);
  }, [count]);

  /* slow auto rotation until the visitor takes control, on hover or with less motion off */
  useEffect(() => {
    if (manual || paused || count < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setActive((prev) => (prev + 1) % count), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [manual, paused, count]);

  useEffect(() => () => window.clearTimeout(dragTimer.current), []);

  if (!count) return null;

  const current = active % count;

  const offsetOf = (index) => {
    let d = index - current;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

  const styleFor = (d) => {
    const abs = Math.abs(d);
    const sign = Math.sign(d);
    let x = 0;
    let z = 0;
    let ry = 0;
    let scale = 1;
    let opacity = 1;
    if (abs === 1) {
      x = 78;
      z = -130;
      ry = 22 * sign;
      scale = 0.66;
      opacity = 0.88;
    } else if (abs >= 2) {
      x = 122;
      z = -300;
      ry = 30 * sign;
      scale = 0.44;
      opacity = 0.52;
    }
    const visible = abs <= range;
    return {
      transform: `translate(-50%, -50%) translateX(${sign * x}%) translateZ(${z}px) rotateY(${ry}deg) scale(${scale})`,
      opacity: visible ? opacity : 0,
      zIndex: 10 - abs,
      visibility: visible ? 'visible' : 'hidden',
      pointerEvents: visible ? 'auto' : 'none',
      transition: 'transform .75s cubic-bezier(.22, 1, .36, 1), opacity .55s ease, visibility .55s ease',
    };
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      step(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      step(1);
    }
  };

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, down: true, moved: false };
    setPaused(true);
  };

  const finishDrag = (event) => {
    if (!drag.current.down) return;
    drag.current.down = false;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
      drag.current.moved = true;
      step(dx < 0 ? 1 : -1);
      window.clearTimeout(dragTimer.current);
      dragTimer.current = window.setTimeout(() => { drag.current.moved = false; }, 80);
    }
  };

  const cancelDrag = () => { drag.current.down = false; };

  /* a click on a side card turns it to the middle; the middle card opens its page */
  const onSlideClick = (index, d) => (event) => {
    if (drag.current.moved) {
      event.preventDefault();
      drag.current.moved = false;
      return;
    }
    if (d !== 0 && event.detail !== 0) {
      event.preventDefault();
      goTo(index);
    }
  };

  return (
    <div
      className={`cf-cover ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="cf-stage"
        tabIndex={0}
        style={stageHeight ? { height: `${stageHeight}px` } : undefined}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={finishDrag}
        onPointerCancel={cancelDrag}
        onPointerLeave={cancelDrag}
      >
        {items.map((item, index) => {
          const offset = offsetOf(index);
          const visible = Math.abs(offset) <= range;
          return (
            <div
              key={item.name || index}
              ref={(el) => { slideRefs.current[index] = el; }}
              className={`cf-slide${offset === 0 ? ' is-center' : ''}`}
              style={styleFor(offset)}
              aria-hidden={visible ? undefined : 'true'}
              onClick={onSlideClick(index, offset)}
            >
              {renderItem(item, offset === 0)}
            </div>
          );
        })}
      </div>

      {count > 1 ? (
        <div className="carousel-controls cf-controls">
          <button type="button" className="carousel-btn" aria-label={prevLabel} onClick={() => step(-1)}>
            <Icon name="prev" size={18} />
          </button>
          <p className="carousel-status" aria-live="polite">{current + 1} / {count}</p>
          <button type="button" className="carousel-btn" aria-label={nextLabel} onClick={() => step(1)}>
            <Icon name="next" size={18} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
