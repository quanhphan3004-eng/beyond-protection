// Cinematic layer: film-style photo frames, count-up statistics, footer reveal.
// Purely presentational: no content is added or removed.
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.documentElement.classList.add('cine-ready');
  const calm = () =>
    reduced.matches ||
    document.body.classList.contains('motion-paused') ||
    document.body.classList.contains('reading-mode');

  /* ---------- 1. Cinematic photo frames ---------- */
  // Photographs only: posters, infographics and diagrams stay untouched.
  const isDocument = el => /infographic|poster|diagram/i.test(el.closest('figure')?.textContent || '');
  const frames = [];
  $$('.hero-photo, .wide-photo .image-open, .case-visual .image-open').forEach(f => {
    if (!isDocument(f)) frames.push(f);
  });
  // Journey cards: wrap the photo so it can carry an overlay (skip "contain" posters).
  $$('.journey-card img').forEach(img => {
    if (getComputedStyle(img).objectFit === 'contain') return;
    const wrap = document.createElement('span');
    wrap.className = 'cine-wrap';
    img.replaceWith(wrap);
    wrap.append(img);
    frames.push(wrap);
  });

  frames.forEach(f => {
    f.classList.add('cine-frame');
    const fx = document.createElement('span');
    fx.className = 'cine-fx';
    fx.setAttribute('aria-hidden', 'true');
    fx.innerHTML = '<i class="cine-grain"></i><i class="cine-leak"></i>';
    f.append(fx);
  });

  const reveal = new IntersectionObserver(
    entries =>
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.add('cine-in');
        reveal.unobserve(e.target);
      }),
    { threshold: 0.2 }
  );
  frames.forEach(f => reveal.observe(f));

  // Ken Burns only while visible, to save battery and keep it subtle.
  const live = new IntersectionObserver(entries =>
    entries.forEach(e => e.target.classList.toggle('cine-live', e.isIntersecting))
  );
  frames.forEach(f => live.observe(f));

  // Dialog: cinematic open.
  const dialog = document.querySelector('.image-dialog');
  if (dialog) {
    new MutationObserver(() => {
      if (dialog.open) {
        dialog.classList.remove('cine-open');
        void dialog.offsetWidth;
        dialog.classList.add('cine-open');
      }
    }).observe(dialog, { attributes: true, attributeFilter: ['open'] });
  }

  /* ---------- 2. Count-up statistics ---------- */
  // Animates every number inside a statistic block from 0 to its written value.
  const NUM = /\d+(?:\.\d+)?/g;
  function textNodes(root) {
    const out = [];
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n =>
        n.parentElement.closest('.figure-label, .figure-note') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    while (walk.nextNode()) if (/\d/.test(walk.currentNode.nodeValue)) out.push(walk.currentNode);
    return out;
  }
  const ease = t => 1 - Math.pow(1 - t, 4);

  function countUp(block) {
    const nodes = textNodes(block).map(n => ({ n, tpl: n.nodeValue }));
    if (!nodes.length || calm()) return;
    const duration = 1700;
    const start = performance.now();
    block.classList.add('counting');
    (function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const k = ease(t);
      nodes.forEach(({ n, tpl }) => {
        n.nodeValue = tpl.replace(NUM, v => {
          const dec = (v.split('.')[1] || '').length;
          return (parseFloat(v) * k).toFixed(dec);
        });
      });
      if (t < 1) requestAnimationFrame(frame);
      else {
        nodes.forEach(({ n, tpl }) => (n.nodeValue = tpl));
        block.classList.remove('counting');
        block.classList.add('counted');
      }
    })(start);
  }

  const stats = $$('.research-stat');
  const statObserver = new IntersectionObserver(
    entries =>
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        statObserver.unobserve(e.target);
        countUp(e.target);
      }),
    { threshold: 0.22 }
  );
  stats.forEach(s => statObserver.observe(s));

  /* ---------- 3. Footer reveal ---------- */
  const footer = document.querySelector('.footer');
  if (footer) {
    new IntersectionObserver(
      (entries, o) =>
        entries.forEach(e => {
          if (e.isIntersecting) {
            footer.classList.add('footer-in');
            o.disconnect();
          }
        }),
      { threshold: 0.15 }
    ).observe(footer);
  }
})();
