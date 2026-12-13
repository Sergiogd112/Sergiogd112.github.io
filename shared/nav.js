// In-page links: scroll the target's first heading (or the target itself) to just below the sticky header and move
// keyboard focus there, so screen readers and keyboard users land where the page scrolled to. The header offset
// comes from the page's scroll-padding-top, applied once. Browser Back and Forward replay the same jumps.
(() => {
  let pending = null, srcN = 0;
  const cancel = () => { if (pending) { const p = pending; pending = null; p(); } };
  const go = (id, smooth) => {
    cancel();
    // Back to top: focus the page start so the next Tab reaches the skip link and the navigation again.
    if (!id || id === 'top') {
      scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
      document.body.setAttribute('tabindex', '-1'); document.body.style.outline = 'none';
      document.body.focus({ preventScroll: true });
      return true;
    }
    const t = document.getElementById(id);
    if (!t) return false;
    const h = t.matches('h1,h2,h3') ? t : (t.querySelector('h2,h1,h3') || t);
    if (!h.hasAttribute('tabindex') && !h.matches('a[href],button,input,select,textarea')) h.setAttribute('tabindex', '-1');
    h.classList.add('nav-target');
    let top = h;
    if (t.matches('main')) top = t; // skip link: show the start of the content, not just its first heading
    else {
      // Keep a small section label (eyebrow or section number) that sits just above the heading in view too.
      const sec = h.closest('section,footer') || t, lab = sec.querySelector('.eyebrow,.n');
      const above = lab && (lab.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING) &&
        h.getBoundingClientRect().top - lab.getBoundingClientRect().bottom > -1 &&
        h.getBoundingClientRect().top - lab.getBoundingClientRect().top < 120;
      if (above) top = lab;
    }
    top.scrollIntoView({ block: 'start', behavior: smooth ? 'smooth' : 'auto' });
    h.focus({ preventScroll: true });
    // Scroll-linked reveal animations can move the target while a smooth scroll runs; once it settles, line it up
    // again. Any input from the reader (wheel, touch, pointer, key) or a new jump cancels the correction.
    if (smooth) {
      const align = () => { const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const d = top.getBoundingClientRect().top - pad; if (Math.abs(d) > 2) scrollBy({ top: d, behavior: 'instant' }); };
      // The first scrollend can be a stale one from before the jump, so a last check runs at 1.2 s unless cancelled.
      const fix = () => align();
      const timer = setTimeout(() => { cancel(); align(); }, 1200), ev = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
      const stop = () => cancel();
      addEventListener('scrollend', fix, { once: true });
      ev.forEach((n) => addEventListener(n, stop, { passive: true, capture: true }));
      pending = () => { clearTimeout(timer); removeEventListener('scrollend', fix); ev.forEach((n) => removeEventListener(n, stop, { capture: true })); };
    }
    return true;
  };
  const smooth = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = a.getAttribute('href').slice(1);
    if (!id || (id !== 'top' && !document.getElementById(id))) return;
    e.preventDefault();
    // Remember where the reader was and which link they used, so Back returns there with focus on that link, then
    // record the jump as its own history entry.
    if (!a.dataset.navsrc) a.dataset.navsrc = String(++srcN);
    history.replaceState(Object.assign({}, history.state, { y: scrollY, from: a.dataset.navsrc }), '');
    history.pushState({ nav: id }, '', '#' + id);
    go(id, smooth());
  });
  // Back and Forward return to the scroll position saved when the reader left that entry; a section jump the reader
  // never scrolled away from is replayed instead, with focus on its heading. Both run after the browser's own
  // fragment handling, which can otherwise move focus back to the page. Returning to a saved position also puts
  // keyboard focus back on the link that started the jump.
  addEventListener('popstate', (e) => {
    const st = e.state || {};
    setTimeout(() => {
      cancel();
      if (typeof st.y === 'number') {
        scrollTo({ top: st.y, behavior: 'instant' });
        const a = st.from && document.querySelector('[data-navsrc="' + st.from + '"]');
        if (a) a.focus({ preventScroll: true });
      } else if (st.nav) go(st.nav, false);
    }, 0);
  });
  // A shared link such as /#cv: land on that section once the page has rendered and measured its header.
  const deep = decodeURIComponent(location.hash.slice(1));
  const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
  if (deep && deep !== 'top' && (!nav || nav.type === 'navigate')) addEventListener('load', () => requestAnimationFrame(() => {
    if (document.getElementById(deep)) go(deep, false);
  }));
})();
