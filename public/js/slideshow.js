// Photo slideshows for the hero collage and chapter galleries.
(() => {
  const $ = (sel, root = document) => root.querySelector(sel),
    $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs) {
    let e = document.createElementNS(NS, tag);
    for (let [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  }
  // Place cloud wisps on the actual scenery, not over the prose cards.
  $$('.landscape-scene svg').forEach((svg, i) => {
    const mist = svgEl('g', { class: 'moving-mist', opacity: '.67' });
    const fill = i === 4 ? '#fff3f5' : '#fffdf6';
    for (const [x, y, w, h] of [
      [1000, 83, 140, 23],
      [1085, 72, 95, 25],
      [1180, 88, 100, 18],
    ])
      mist.append(svgEl('ellipse', { cx: x, cy: y, rx: w, ry: h, fill: fill }));
    const last = svg.lastElementChild;
    svg.insertBefore(mist, last);
    if (svg.closest('.scene-garden')) {
      // Larger delicate blossoms near the margins, above the fade zone.
      [
        [45, 355, 0.83],
        [1392, 328, 1],
        [1352, 390, 0.66],
      ].forEach(([x, y, scale], j) => {
        const outer = svgEl('g', { transform: `translate(${x} ${y}) scale(${scale})`, opacity: '.78' });
        const plant = svgEl('g', { class: 'edge-breeze', style: `animation-delay:${-j * 1.1}s` });
        plant.append(
          svgEl('path', {
            d: 'M0 160 Q-13 92 0 15',
            fill: 'none',
            stroke: '#80a38a',
            'stroke-width': '5',
            'stroke-linecap': 'round',
          }),
        );
        plant.append(
          svgEl('path', {
            d: 'M-4 105 Q-49 62 -52 87 Q-30 109 -4 105M-2 78 Q45 40 45 68 Q25 85 -2 78',
            fill: '#95b49c',
          }),
        );
        for (let a = 0; a < 5; a++) {
          const r = (a * Math.PI * 2) / 5;
          plant.append(
            svgEl('ellipse', {
              cx: Math.sin(r) * 19,
              cy: 15 + Math.cos(r) * 19,
              rx: 16,
              ry: 21,
              fill: j % 2 ? '#e0a4c2' : '#e8b9cc',
              transform: `rotate(${a * 72} ${Math.sin(r) * 19} ${15 + Math.cos(r) * 19})`,
            }),
          );
        }
        plant.append(svgEl('circle', { cx: 0, cy: 15, r: 10, fill: '#f3d59d' }));
        outer.append(plant);
        svg.insertBefore(outer, last);
      });
    }
  });
  const sources = {};
  $$('#images figure').forEach(f => {
    let b = $('.image-open', f),
      im = $('img', f);
    if (b && im)
      sources[b.dataset.img] = {
        src: im.src,
        alt: im.alt,
        caption: f.querySelector('figcaption').innerHTML,
        credit: f.querySelector('figcaption a')?.textContent.replace(' ↗', '').split(' · ')[0] || '',
      };
  });
  const carousels = [];
  function makeFrame(frame, ids, original) {
    const originalImg = $('img', frame);
    if (!originalImg || ids.some(id => !sources[id])) return null;
    frame.classList.add('slide-frame');
    originalImg.classList.remove('photo-glide');
    originalImg.classList.add('slide-layer', 'is-active');
    originalImg.removeAttribute('style');
    const slides = ids.map((id, i) => {
      let im = i === 0 ? originalImg : document.createElement('img');
      im.src = sources[id].src;
      im.alt = sources[id].alt;
      im.classList.add('slide-layer');
      im.classList.toggle('is-active', i === 0);
      im.setAttribute('aria-hidden', String(i !== 0));
      if (i > 0) frame.append(im);
      return im;
    });
    return {
      frame,
      ids,
      slides,
      show(n) {
        slides.forEach((im, i) => {
          let was = im.classList.contains('is-active');
          im.classList.toggle('is-leaving', was && i !== n);
          im.classList.toggle('is-active', i === n);
          im.setAttribute('aria-hidden', String(i !== n));
        });
      },
    };
  }
  function controls(host, count, show) {
    const el = document.createElement('div');
    el.className = 'slideshow-tools';
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Photo slideshow');
    const prev = document.createElement('button');
    prev.className = 'slide-arrow';
    prev.type = 'button';
    prev.textContent = '‹';
    prev.setAttribute('aria-label', 'Previous photograph');
    el.append(prev);
    const dots = [];
    for (let i = 0; i < count; i++) {
      let b = document.createElement('button');
      b.type = 'button';
      b.className = 'slide-dot';
      b.setAttribute('aria-label', `Show photograph ${i + 1}`);
      b.addEventListener('click', () => select(i));
      dots.push(b);
      el.append(b);
    }
    const next = document.createElement('button');
    next.className = 'slide-arrow';
    next.type = 'button';
    next.textContent = '›';
    next.setAttribute('aria-label', 'Next photograph');
    el.append(next);
    const status = document.createElement('span');
    status.className = 'slide-status';
    el.append(status);
    host.append(el);
    let n = 0,
      last = performance.now(),
      hover = false,
      focused = false,
      visible = false;
    function select(i) {
      n = (i + count) % count;
      last = performance.now();
      show(n);
      dots.forEach((b, k) => {
        b.classList.toggle('is-active', k === n);
        b.setAttribute('aria-pressed', String(k === n));
      });
      status.textContent = `${n + 1} / ${count}`;
    }
    prev.onclick = () => select(n - 1);
    next.onclick = () => select(n + 1);
    // Pause while interacting, to keep images easy to inspect and credit.
    host.addEventListener('mouseenter', () => (hover = true));
    host.addEventListener('mouseleave', () => {
      hover = false;
      last = performance.now();
    });
    host.addEventListener('focusin', () => (focused = true));
    host.addEventListener('focusout', e => {
      if (!host.contains(e.relatedTarget)) {
        focused = false;
        last = performance.now();
      }
    });
    new IntersectionObserver(
      entries => {
        visible = entries[0].isIntersecting;
        last = performance.now();
      },
      { threshold: 0.15 },
    ).observe(host);
    select(0);
    carousels.push(() => {
      if (
        visible &&
        !hover &&
        !focused &&
        !document.hidden &&
        !reduced.matches &&
        !document.body.classList.contains('motion-paused') &&
        !document.body.classList.contains('reading-mode') &&
        performance.now() - last >= 5000
      )
        select(n + 1);
    });
  }
  const hero = $('.hero-collage');
  if (hero) {
    const a = makeFrame($('.hero-photo.one', hero), ['9223', '9218', '9210']);
    const b = makeFrame($('.hero-photo.two', hero), ['9221', '9210', '9223']);
    if (a && b)
      controls(hero, 3, n => {
        a.show(n);
        b.show(n);
        $('.hero-credit', hero).textContent =
          'Photography: ' + sources[a.ids[n]].credit + ' · ' + sources[b.ids[n]].credit;
      });
  }
  function chapterGallery(selector, ids) {
    const fig = $(selector);
    if (!fig) return;
    const frame = $('.image-open', fig);
    const cap = $('figcaption', fig);
    const f = makeFrame(frame, ids);
    if (!f) return;
    controls(fig, ids.length, n => {
      f.show(n);
      cap.innerHTML = sources[ids[n]].caption;
      frame.setAttribute('aria-label', 'Enlarge ' + sources[ids[n]].alt);
      frame.dataset.img = ids[n];
    });
    // Original handler reads the first image. Override with the currently visible source, keeping the same modal and credit.
    frame.addEventListener(
      'click',
      e => {
        e.stopImmediatePropagation();
        const d = $('.image-dialog'),
          im = $('.slide-layer.is-active', frame);
        $('img', d).src = im.src;
        $('img', d).alt = im.alt;
        $('.dialog-title', d).textContent = im.alt;
        $('.dialog-credit', d).innerHTML = cap.innerHTML;
        d.showModal();
      },
      true,
    );
  }
  chapterGallery('#safety .wide-photo', ['9221', '9210']);
  chapterGallery('#nutrition .wide-photo', ['9223', '9218']);
  setInterval(() => carousels.forEach(t => t()), 250);
})();
