import { useEffect } from 'react';

// Site-wide motion layer: first-visit intro, cursor glow, magnetic primary buttons
// and the pointer spotlight on cards. All of it rests when the user asks for less motion.
export default function useExperience() {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return undefined;

    /* first-visit intro, once per browser session */
    let seen = false;
    try {
      seen = sessionStorage.getItem('cf-intro') === '1';
      sessionStorage.setItem('cf-intro', '1');
    } catch { /* storage can be blocked */ }

    let introTimer;
    if (!seen) {
      const intro = document.createElement('div');
      intro.className = 'cf-intro';
      intro.setAttribute('aria-hidden', 'true');
      intro.innerHTML = '<div class="cf-intro-inner"><span class="cf-intro-gem"></span><span class="cf-intro-name">Clearfrost</span><span class="cf-intro-rule"></span></div>';
      document.body.appendChild(intro);
      introTimer = setTimeout(() => intro.remove(), 1750);
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) {
      return () => clearTimeout(introTimer);
    }

    /* cursor glow in the page background */
    const glow = document.createElement('div');
    glow.className = 'cf-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);

    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, mag = null;
    const tick = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      glow.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.4 ? requestAnimationFrame(tick) : 0;
    };

    const onPointer = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      glow.classList.add('is-on');
      glow.classList.toggle('is-hot', !!(e.target.closest && e.target.closest('a, button, summary, .chip, input, select, textarea')));
      if (!raf) raf = requestAnimationFrame(tick);

      /* magnetic primary buttons */
      const btn = e.target.closest ? e.target.closest('.btn-primary') : null;
      if (mag && mag !== btn) {
        mag.style.removeProperty('--mag-x');
        mag.style.removeProperty('--mag-y');
        mag = null;
      }
      if (btn) {
        mag = btn;
        const r = btn.getBoundingClientRect();
        const dx = Math.max(-5, Math.min(5, (e.clientX - (r.left + r.width / 2)) * 0.12));
        const dy = Math.max(-4, Math.min(4, (e.clientY - (r.top + r.height / 2)) * 0.12));
        btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
        btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
      }

      /* spotlight on cards */
      const card = e.target.closest ? e.target.closest('.pcard, .card, .quote, .team-card, .rcard') : null;
      if (card) {
        const cr = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - cr.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - cr.top).toFixed(1)}px`);
      }
    };

    const onLeave = () => glow.classList.remove('is-on');
    document.addEventListener('pointermove', onPointer, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      clearTimeout(introTimer);
      document.removeEventListener('pointermove', onPointer);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
      glow.remove();
    };
  }, []);
}
