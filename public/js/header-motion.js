// Header motion: nav slider colours, compact header, photo parallax, motion toggle.
(() => {
  const head = document.querySelector('header'),
    slider = document.querySelector('.nav-slider'),
    nav = document.querySelector('.nav'),
    toggle = document.querySelector('.motion-control');
  const colors = {
    home: ['#246b60', '#e1eee7'],
    journey: ['#8c5a36', '#f1e3d1'],
    framework: ['#266e62', '#dbede4'],
    safety: ['#245d86', '#d4e9f8'],
    health: ['#86456d', '#f5deea'],
    nutrition: ['#436c3a', '#e0edcb'],
    lab: ['#69518c', '#e9e0f7'],
    reflection: ['#93633e', '#f2e2cf'],
    evidence: ['#326a62', '#dbece5'],
    images: ['#326a62', '#e5eee2'],
  };
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = mq.matches;
  let scheduled = false;
  const photos = [
    ...document.querySelectorAll('.hero-photo img,.wide-photo img,.journey-card img,.case-visual img'),
  ].filter(im => !im.closest('figure') || !im.closest('figure').textContent.match(/infographic|poster|diagram/i));
  photos.forEach(im => im.classList.add('photo-glide'));
  const setMotion = v => {
    paused = v;
    document.body.classList.toggle('motion-paused', v);
    if (!toggle) return;
    toggle.setAttribute('aria-pressed', String(v));
    toggle.setAttribute('aria-label', v ? 'Enable decorative motion' : 'Pause decorative motion');
    toggle.title = v ? 'Enable decorative motion' : 'Pause decorative motion';
    toggle.querySelector('span').textContent = v ? 'Enable motion' : 'Pause motion';
  };
  setMotion(paused);
  toggle?.addEventListener('click', () => {
    setMotion(!paused);
    update();
  });
  const sceneObserver = new IntersectionObserver(
    entries => entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting)),
    { rootMargin: '100px 0px' },
  );
  document.querySelectorAll('.landscape-scene').forEach(x => sceneObserver.observe(x));
  const enter = new IntersectionObserver(
    entries =>
      entries.forEach(e => {
        if (e.isIntersecting) {
          if (!paused && !document.body.classList.contains('reading-mode')) e.target.classList.add('photo-arrive');
          enter.unobserve(e.target);
        }
      }),
    { threshold: 0.15 },
  );
  document.querySelectorAll('.wide-photo,.journey-card,.hero-photo,.case-visual').forEach(x => enter.observe(x));
  function update() {
    scheduled = false;
    head.classList.toggle('compact', scrollY > 80);
    const active = nav.querySelector('a.active');
    if (active && nav.offsetWidth > 0) {
      const c = colors[active.hash.slice(1)] || colors.home;
      document.documentElement.style.setProperty('--nav-ink', c[0]);
      document.documentElement.style.setProperty('--nav-pale', c[1]);
      slider.style.width = active.offsetWidth + 'px';
      slider.style.transform = `translateX(${active.offsetLeft}px)`;
    }
    document.documentElement.style.setProperty('--header-clearance', (head.offsetHeight + (parseFloat(getComputedStyle(head).top) || 0) + 12) + 'px');
    const progress = document.querySelector('.progress');
    if (progress) progress.style.top = head.getBoundingClientRect().bottom + 3 + 'px';
    if (!paused && !document.body.classList.contains('reading-mode'))
      photos.forEach(im => {
        let r = im.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) {
          let offset = Math.max(-5, Math.min(5, ((innerHeight / 2 - (r.top + r.height / 2)) / innerHeight) * 12));
          im.style.setProperty('--photo-y', offset.toFixed(2) + 'px');
        }
      });
  }
  function queue() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  nav.addEventListener('click', () => requestAnimationFrame(update));
  document.querySelectorAll('.reading-toggle').forEach(x => x.addEventListener('click', queue));
  new ResizeObserver(queue).observe(head);
  queue();
})();
