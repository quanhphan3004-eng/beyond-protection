// Core interactions: reading mode, age filters, case studies, lenses,
// flip cards, reference search, image dialog, scroll progress and scene transitions.
const qs = (s, r = document) => r.querySelector(s),
  qa = (s, r = document) => [...r.querySelectorAll(s)];
const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav = qa('.nav a');
const select = qs('.mobile-menu');
const showAge = (section, n) => {
  qa('[data-age-panel]', section).forEach(c => (c.hidden = n !== 3 && +c.dataset.agePanel !== n));
  qa('[data-age]', section).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.age === n)));
  qs('.activity-grid', section).classList.toggle('filtered', n !== 3);
};
function showCase(n) {
  qa('[data-case-panel]').forEach(c => (c.hidden = +c.dataset.casePanel !== n));
  qa('[data-case]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.case === n)));
}
showCase(0);
let reading = false;
function setReading(v) {
  reading = v;
  document.body.classList.toggle('reading-mode', v);
  qa('.reading-toggle').forEach(b => {
    b.innerHTML = v ? 'Immersive view <span>↗</span>' : 'Academic reading <span>↗</span>';
    b.setAttribute('aria-pressed', String(v));
  });
  qa('.learning').forEach(c => showAge(c, 3));
  qa('[data-case-panel]').forEach(c => {
    c.hidden = false;
    qs('details', c).open = true;
  });
  if (!v) showCase(0);
}
qa('.reading-toggle').forEach(b =>
  b.addEventListener('click', () => {
    setReading(!reading);
    if (reading) qs('#framework').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    else qs('#home').scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
  }),
);
select.addEventListener('change', () => {
  if (reading && select.value === 'journey') setReading(false);
  location.hash = select.value;
});
qa('[data-age]').forEach(b => b.addEventListener('click', () => showAge(b.closest('.learning'), +b.dataset.age)));
qa('[data-case]').forEach(b => b.addEventListener('click', () => showCase(+b.dataset.case)));
qa('[data-open-case]').forEach(b =>
  b.addEventListener('click', () => {
    if (!reading) showCase(+b.dataset.openCase);
  }),
);
qa('.lab-case').forEach(card => {
  qs('details', card).open = false;
  card.classList.add('lab-enhanced');
});
qa('[data-choice]').forEach(b =>
  b.addEventListener('click', () => {
    const card = b.closest('.case-card');
    qa('[data-choice]', card).forEach(c => c.setAttribute('aria-pressed', String(c === b)));
    qs('.feedback', card).textContent = b.dataset.feedback;
    const result = qs('.lab-result', card);
    if (result) {
      result.dataset.state = b.dataset.choice === '2' ? 'considered' : 'review';
      qs('.lab-result-heading', result).textContent = b.dataset.verdict;
      card.classList.add('lab-answered');
      result.classList.remove('lab-reveal');
      void result.offsetWidth;
      result.classList.add('lab-reveal');
    }
    if (!card.classList.contains('lab-compact') || reading) qs('details', card).open = true;
  }),
);
qa('[data-lab-next]').forEach(b => b.addEventListener('click', () => {
  const n = +b.dataset.labNext;
  showCase(n);
  const tab = qs('.lab-tabs [data-case="'+n+'"]');
  if (tab) {
    tab.focus({preventScroll:true});
    if (tab.getBoundingClientRect().top < 90 || tab.getBoundingClientRect().bottom > innerHeight) tab.scrollIntoView({block:'nearest', behavior:prefersReduced || document.body.classList.contains('motion-paused') ? 'instant' : 'smooth'});
  }
}));
qa('[data-lens]').forEach(b =>
  b.addEventListener('click', () => {
    const selected = b.dataset.lens;
    qa('[data-lens]').forEach(c => {
      const active = c === b;
      c.setAttribute('aria-pressed', String(active));
      const name = qs('strong', c)?.textContent.trim();
      const label = qs('.care-tap-label', c);
      const arrow = qs('.care-tap-arrow', c);
      if (label) label.textContent = (active ? 'Viewing ' : 'Explore ') + name;
      if (arrow) arrow.textContent = active ? '✓' : '↓';
    });
    const panel = qs('#care-judgement');
    qs('#lens-description').textContent = b.dataset.desc;
    if (panel) {
      panel.dataset.activeLens = selected;
      qs('#care-current-lens').textContent = String(Number(selected) + 1).padStart(2,'0') + ' / ' + qs('strong', b).textContent.trim();
      panel.classList.remove('is-updated');
      void panel.offsetWidth;
      panel.classList.add('is-updated');
      const rect = panel.getBoundingClientRect();
      if (rect.bottom > window.innerHeight - 24 || rect.top < 100) {
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.body.classList.contains('motion-paused') || document.body.classList.contains('reading-mode');
        panel.scrollIntoView({behavior:still?'instant':'smooth',block:'center'});
      }
    }
  }),
);
qa('.flip').forEach(b =>
  b.addEventListener('click', () => {
    const v = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(v));
    qs('strong', b).textContent = v ? b.dataset.back : b.dataset.front;
    qs('.eyebrow', b).textContent = v ? 'CRITICAL LENS' : 'VISIBLE OUTCOME';
    qs('small', b).textContent = v ? 'Return to visible outcome ↻' : 'Reveal critical lens ↻';
  }),
);
const search = qs('#ref-search');
search.addEventListener('input', () => {
  let v = search.value.trim().toLowerCase(),
    n = 0;
  qa('.reference').forEach(r => {
    r.hidden = !r.dataset.ref.includes(v);
    if (!r.hidden) n++;
  });
  qs('#ref-count').textContent = `Showing ${n} of ${qa('.reference').length} references`;
});
const dialog = qs('.image-dialog');
qa('.image-open').forEach(b =>
  b.addEventListener('click', () => {
    const im = qs('img', b);
    qs('img', dialog).src = im.src;
    qs('img', dialog).alt = im.alt;
    qs('.dialog-title', dialog).textContent = im.alt;
    qs('.dialog-credit', dialog).innerHTML = b.closest('figure').querySelector('figcaption').innerHTML;
    dialog.showModal();
  }),
);
qs('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});
const topButton = qs('.top-button');
topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' }));
function scrollUpdate() {
  const h = document.documentElement.scrollHeight - innerHeight;
  qs('.progress i').style.width = (h > 0 ? (100 * scrollY) / h : 0) + '%';
  topButton.classList.toggle('show', scrollY > 600);
  let active = 'home';
  qa('main>section').forEach(s => {
    if (s.getBoundingClientRect().height > 0 && s.getBoundingClientRect().top < innerHeight * 0.35) active = s.id;
  });
  nav.forEach(a => {
    let on = a.hash === '#' + active;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  if ([...select.options].some(o => o.value === active)) select.value = active;
}
addEventListener('scroll', scrollUpdate, { passive: true });
addEventListener('resize', scrollUpdate);
scrollUpdate();
qa('.nav a').forEach(a =>
  a.addEventListener('click', () => {
    if (reading && a.hash === '#journey') setReading(false);
  }),
);

// Cinematic scene transitions, without changing content or navigation.
(() => {
  const scenes = [...document.querySelectorAll('main>section')];
  scenes.forEach(s => {
    if (s.id !== 'home') {
      const wash = document.createElement('div');
      wash.className = 'scene-wash';
      wash.setAttribute('aria-hidden', 'true');
      wash.innerHTML = '<i></i><i></i>';
      s.prepend(wash);
    }
    const edge = document.createElement('div');
    edge.className = 'scene-edge';
    edge.setAttribute('aria-hidden', 'true');
    edge.innerHTML =
      '<svg viewBox="0 0 1440 66" preserveAspectRatio="none" focusable="false"><path d="M0 28 C230 58 335 4 565 29 S920 56 1110 21 S1320 7 1440 28 V66 H0Z" fill="currentColor" opacity=".55"/><path d="M0 43 C245 12 364 61 610 43 S920 14 1120 42 S1330 46 1440 35 V66 H0Z" fill="currentColor"/></svg>';
    s.append(edge);
  });
  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting && !document.body.classList.contains('reading-mode')) {
          e.target.classList.add('scene-enter');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.22 },
  );
  document.querySelectorAll('.chapter-head,.research-stat').forEach(el => io.observe(el));
  let scheduled = false;
  function paintProgress() {
    scheduled = false;
    let current = scenes[0];
    scenes.forEach(s => {
      if (s.offsetHeight && s.getBoundingClientRect().top < innerHeight * 0.35) current = s;
    });
    document.documentElement.style.setProperty(
      '--scene-progress',
      getComputedStyle(current).getPropertyValue('--accent').trim() || '#438c7a',
    );
  }
  addEventListener(
    'scroll',
    () => {
      if (!scheduled) {
        scheduled = true;
        requestAnimationFrame(paintProgress);
      }
    },
    { passive: true },
  );
  paintProgress();
  document.querySelectorAll('[data-age],[data-case]').forEach(b =>
    b.addEventListener('click', () => {
      const parent = b.closest('.learning') || document.querySelector('.cases');
      parent?.querySelectorAll('.activity-card:not([hidden]),.case-card:not([hidden])').forEach(c => {
        c.classList.remove('scene-switch');
        void c.offsetWidth;
        c.classList.add('scene-switch');
      });
    }),
  );
})();
