// Decorative scenery: per-section weather layers and storybook rail illustrations.
(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const svg = (body, view = '0 0 1440 820') =>
    `<svg viewBox="${view}" preserveAspectRatio="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
  const star = (x, y, r, c, cls = 'glint', delay = 0) =>
    `<g transform="translate(${x} ${y})"><path class="${cls}" style="animation-delay:${delay}s" d="M0 ${-r} Q${r * 0.17} ${-r * 0.17} ${r} 0 Q${r * 0.17} ${r * 0.17} 0 ${r} Q${-r * 0.17} ${r * 0.17} ${-r} 0 Q${-r * 0.17} ${-r * 0.17} 0 ${-r}Z" fill="${c}"/></g>`;
  const leaf = (x, y, scale, c, cls = 'leaf-drift', delay = 0) =>
    `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}" style="animation-delay:${delay}s"><path d="M0 0 Q-22 -29 8 -49 Q30 -20 0 0" fill="${c}"/><path d="M0 0 Q8 -23 8 -39" stroke="#527d62" stroke-width="1.6" fill="none"/></g></g>`;
  const flower = (x, y, scale, c, cls = 'flower-sway', delay = 0) =>
    `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${cls}" style="animation-delay:${delay}s"><path d="M0 0 Q-13 -59 0 -115" stroke="#78a486" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-4 -44 Q-48 -88 -47 -55 Q-28 -36 -4 -44M-2 -75 Q35 -116 40 -85 Q26 -64 -2 -75" fill="#92b797"/>${Array.from({ length: 6 }, (_, i) => `<ellipse cx="0" cy="-136" rx="13" ry="22" fill="${c}" transform="rotate(${i * 60} 0 -115)"/>`).join('')}<circle cy="-115" r="11" fill="#f3cc79"/><circle cy="-115" r="4" fill="#e2a960"/></g></g>`;
  const butterfly = (x, y, c, delay = 0) =>
    `<g transform="translate(${x} ${y})"><g class="butterfly-flight" style="animation-delay:${delay}s"><g class="butterfly-wing"><path d="M0 0 C-48 -55 -64 -9 -20 11 C-55 36 -18 44 0 12 C18 44 55 36 20 11 C64 -9 48 -55 0 0Z" fill="${c}"/><path d="M-7 0 Q-28 -25 -32 -10M7 0 Q28 -25 32 -10" fill="none" stroke="#fff8ee" stroke-width="3" stroke-linecap="round"/></g><path d="M0 -4V18M0 -3Q-9 -16 -13 -12M0 -3Q9 -16 13 -12" stroke="#7c6679" stroke-width="2.5" stroke-linecap="round" fill="none"/></g></g>`;
  const cloud = (x, y, c) =>
    `<g transform="translate(${x} ${y})"><g class="cloud-sail" fill="${c}"><ellipse rx="76" ry="27"/><ellipse cx="-42" cy="-15" rx="44" ry="30"/><ellipse cx="15" cy="-26" rx="53" ry="38"/><ellipse cx="57" cy="-5" rx="53" ry="29"/></g></g>`;
  const sun = (x, y, c) =>
    `<g transform="translate(${x} ${y})"><g class="sun-halo"><circle r="106" fill="${c}" opacity=".13"/><circle r="82" fill="${c}" opacity=".21"/><circle r="55" fill="${c}" opacity=".82"/></g><g class="sun-ray" stroke="${c}" stroke-width="4" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M0 -79V-99" transform="rotate(${i * 30})"/>`).join('')}</g></g>`;
  const edges = [35, 82, 133, 1310, 1360, 1410];
  const weather = {
    home: () =>
      cloud(1260, 130, '#fffdf5') +
      cloud(100, 450, '#fff9ed88') +
      star(1330, 240, 14, '#e1bb66', 'glint', -1) +
      star(90, 620, 10, '#deb26d', 'glint', -2),
    journey: () =>
      sun(1300, 145, '#efb64d') +
      edges.map((x, i) => star(x, 250 + (i % 3) * 150, 9 + (i % 2) * 7, '#efb65b', 'glint', -i * 0.7)).join('') +
      cloud(70, 175, '#fff8e5'),
    framework: () =>
      `<path d="M0 0H140V820H0ZM1300 0H1440V820H1300Z" fill="#b2dfd4" opacity=".23"/>` +
      edges
        .map((x, i) =>
          Array.from(
            { length: 5 },
            (_, j) =>
              `<g transform="translate(${x + j * 8} ${j * 110 + i * 24})"><path class="rain-streak" style="animation-delay:${-((i * 7 + j * 3) % 14) / 10}s;animation-duration:${1.3 + j * 0.09}s" d="M0 0l-12 33" stroke="#71b4bd" stroke-opacity=".7" stroke-width="3" stroke-linecap="round"/></g>`,
          ).join(''),
        )
        .join('') +
      flower(43, 810, 0.7, '#f6d68c') +
      flower(1390, 800, 0.8, '#f4df9b'),
    safety: () =>
      `<g fill="#85c7ea" opacity=".45"><path d="M0 580Q65 545 130 590V820H0Z"/><path d="M1310 540Q1375 580 1440 525V820H1310Z"/></g>` +
      [0, 1, 2]
        .map(
          i =>
            `<g class="sea-foam" style="animation-delay:${-i * 1.1}s" fill="none" stroke-linecap="round"><path d="M-60 ${640 + i * 55} Q10 ${600 + i * 55} 75 ${640 + i * 55} T210 ${640 + i * 55}" stroke="#5faed7" stroke-width="9" opacity=".68"/><path d="M1240 ${530 + i * 65} Q1310 ${490 + i * 65} 1380 ${530 + i * 65} T1520 ${530 + i * 65}" stroke="#6ebde4" stroke-width="12" opacity=".72"/><path d="M1240 ${519 + i * 65} Q1310 ${479 + i * 65} 1380 ${519 + i * 65} T1520 ${519 + i * 65}" stroke="#fffefa" stroke-width="3"/></g>`,
        )
        .join('') +
      star(1360, 315, 13, '#f8cf6c', 'glint', -1),
    health: () =>
      edges
        .map((x, i) =>
          flower(
            x,
            815 - (i % 3) * 28,
            0.6 + (i % 3) * 0.23,
            ['#d87aab', '#eaa7c4', '#c29cdb'][i % 3],
            'flower-sway',
            -i * 0.65,
          ),
        )
        .join('') +
      edges
        .map(
          (x, i) =>
            `<g transform="translate(${x} ${150 + (i % 3) * 90})"><ellipse class="petal-fall" style="animation-delay:${-i * 1.2}s" rx="8" ry="14" fill="${i % 2 ? '#d98fb8' : '#eeb4d1'}"/></g>`,
        )
        .join('') +
      butterfly(1355, 300, '#e3a3c9', -1.5),
    nutrition: () =>
      sun(1360, 135, '#e8bc53') +
      edges
        .map((x, i) =>
          leaf(
            x,
            140 + (i % 3) * 150,
            0.8 + (i % 2) * 0.4,
            ['#a1be6a', '#79a76a', '#ddc269'][i % 3],
            'leaf-drift',
            -i * 0.9,
          ),
        )
        .join('') +
      flower(44, 812, 0.8, '#e9bc59') +
      flower(1405, 815, 0.9, '#e8c36e') +
      butterfly(86, 510, '#edc86a', -2),
    lab: () =>
      edges
        .map((x, i) =>
          star(x, 125 + (i % 3) * 200, 13 + (i % 2) * 6, ['#a18acb', '#e9bd79', '#b792d4'][i % 3], 'glint', -i * 0.7),
        )
        .join('') +
      `<g transform="translate(1340 135)"><circle r="46" fill="#c0addf" opacity=".6"/><path d="M15 -43 A46 46 0 1 0 36 30 A41 41 0 0 1 15 -43" fill="#f9ecce"/></g>`,
    reflection: () =>
      sun(1350, 660, '#e9ae6a') +
      edges
        .map(
          (x, i) =>
            `<g transform="translate(${x} ${280 + (i % 3) * 160})"><g class="firefly" style="animation-delay:${-i * 0.8}s"><circle r="12" fill="#f3c16b" opacity=".20"/><circle r="4.5" fill="#d6a243"/></g></g>`,
        )
        .join('') +
      leaf(55, 330, 0.7, '#c6a86b', 'leaf-drift', -3),
    evidence: () =>
      edges
        .map(
          (x, i) =>
            `<g transform="translate(${x} ${155 + (i % 3) * 190})"><g class="paper-drift" style="animation-delay:${-i * 1.4}s"><path d="M-16 -20H9L17 -12V22H-16Z" fill="#f9f9ee" stroke="#87ae9a" stroke-width="1.6"/><path d="M9 -20V-12H17M-9 -6H10M-9 2H10M-9 10H4" stroke="#87ae9a" stroke-width="1.5" fill="none"/></g></g>`,
        )
        .join(''),
    images: () =>
      butterfly(82, 245, '#d9a0c4', -2) +
      butterfly(1360, 450, '#e4bc66', -1) +
      edges.map((x, i) => flower(x, 810, 0.65, '#b9a5d7', 'flower-sway', -i * 0.8)).join(''),
  };
  const fields = [];
  $$('main>section').forEach(sec => {
    let f = document.createElement('div');
    f.className = 'weather-field';
    f.setAttribute('aria-hidden', 'true');
    f.dataset.weather = sec.id;
    f.innerHTML = svg((weather[sec.id] || weather.images)());
    sec.prepend(f);
    fields.push([sec, f]);
  });
  let framePending = false;
  function positionWeather() {
    framePending = false;
    const head = $('header').getBoundingClientRect().bottom;
    const h = Math.max(350, innerHeight - head);
    fields.forEach(([sec, f]) => {
      const r = sec.getBoundingClientRect();
      const visible = r.bottom > head && r.top < innerHeight;
      f.classList.toggle('weather-visible', visible);
      if (visible) {
        const height = Math.min(h, r.height);
        f.style.setProperty('--weather-h', height + 'px');
        f.style.setProperty('--weather-y', Math.max(0, Math.min(r.height - height, head - r.top)) + 'px');
      }
    });
  }
  function queueWeather() {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(positionWeather);
    }
  }
  addEventListener('scroll', queueWeather, { passive: true });
  addEventListener('resize', queueWeather);
  new ResizeObserver(queueWeather).observe(document.querySelector('main'));
  queueWeather();
  // Custom original storybook illustrations, no text or clinical claims.
  const child = (x, y, skin, hair, shirt, pose = 0) =>
    `<g transform="translate(${x} ${y})"><ellipse cy="86" rx="46" ry="9" fill="#75938b" opacity=".11"/><path d="M-24 42L-26 76Q-31 86 -44 83L-44 76 -36 70 -36 36M21 42L26 75Q31 86 42 82L42 75 33 70 35 34" fill="#557d96" stroke="#557d96" stroke-width="8" stroke-linejoin="round"/><path d="M-32 5Q-52 16 -48 42Q-43 51 -37 44L-26 20M32 6Q50 ${pose ? '-10' : '20'} 50 ${pose ? '-26' : '37'}" fill="none" stroke="${skin}" stroke-width="13" stroke-linecap="round"/><path d="M-31 -8Q0 -22 31 -8L37 46Q0 58 -37 46Z" fill="${shirt}"/><path d="M-12 -11Q0 1 12 -11" fill="none" stroke="#fff8e9" stroke-width="4"/><circle cy="-44" r="37" fill="${skin}"/><circle cx="-35" cy="-43" r="7" fill="${skin}"/><circle cx="35" cy="-43" r="7" fill="${skin}"/><path d="M-36 -42Q-49 -88 -4 -91Q39 -94 39 -43Q26 -48 20 -66Q-5 -45 -36 -54Z" fill="${hair}"/><path d="M-28 -65Q-21 -82 -6 -80" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="4" stroke-linecap="round"/><circle cx="-12" cy="-45" r="3" fill="#3a4d4b"/><circle cx="13" cy="-45" r="3" fill="#3a4d4b"/><path d="M-7 -31Q1 -24 9 -31" fill="none" stroke="#9b645b" stroke-width="2.8" stroke-linecap="round"/><circle cx="-22" cy="-34" r="6" fill="#e8a9a0" opacity=".55"/><circle cx="23" cy="-34" r="6" fill="#e8a9a0" opacity=".55"/></g>`;
  const heart = (x, y, c) =>
    `<g transform="translate(${x} ${y})"><path class="tiny-float" d="M0 28 C-9 18 -44 -5 -28 -23 Q-12 -36 0 -18 Q12 -36 28 -23 C44 -5 9 18 0 28Z" fill="${c}"/></g>`;
  const art = {
    framework:
      child(119, 153, '#e8b58f', '#75513b', '#e8b9ce', 1) +
      child(240, 156, '#a96f50', '#493d37', '#91c0b2', 0) +
      heart(180, 52, '#d99ab8'),
    safety:
      child(112, 142, '#d39972', '#594136', '#87b9d6', 1) +
      `<g transform="translate(251 136)"><path d="M0 -67 Q35 -47 55 -49 V-5 Q52 30 0 62Q-52 30 -55 -5V-49 Q-25 -50 0 -67Z" fill="#a0cddd" stroke="#fffdf4" stroke-width="5"/><path d="M-20 -2L-4 14 27 -21" fill="none" stroke="#fffdf4" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    health:
      child(100, 161, '#a87556', '#4a3935', '#e4a7bd', 1) +
      child(234, 162, '#f2c39f', '#8c6849', '#9bc4af', 1) +
      `<g transform="translate(169 203)"><rect x="-36" y="-26" width="72" height="54" rx="12" fill="#f8ede4" stroke="#d6b8bf" stroke-width="2"/><path d="M-15 -27V-36Q-15 -42 -8 -42H8Q15 -42 15 -36V-27" stroke="#b5798b" stroke-width="5" fill="none"/><path d="M-5 -14H5V-4H15V6H5V16H-5V6H-15V-4H-5Z" fill="#ca7e9e"/></g>` +
      heart(171, 54, '#d58db0'),
    hygiene:
      child(104, 156, '#e3ae87', '#73513d', '#95c3d8', 1) +
      `<g transform="translate(245 148)"><path d="M-51 10Q0 36 51 10L42 42Q0 60 -42 42Z" fill="#a9d0dd"/><path d="M14 7V-31Q14 -53 -9 -53Q-30 -53 -30 -29V-20" stroke="#779eae" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M-30 -14V1" stroke="#91cdea" stroke-width="5" stroke-linecap="round" stroke-dasharray="4 7"/><circle class="tiny-float" cx="-6" cy="-2" r="10" fill="#fffdf8" opacity=".85"/><circle class="tiny-float" cx="-44" cy="-45" r="11" fill="#d6eff4" stroke="#fff" stroke-width="2"/><circle class="tiny-float" cx="38" cy="-55" r="7" fill="#d6eff4"/></g>`,
    nutrition:
      child(104, 153, '#edbe94', '#91643f', '#e9bf73', 1) +
      `<g transform="translate(245 155)"><path d="M-58 13Q0 39 58 13L42 48Q0 64 -42 48Z" fill="#a5c38b"/><path d="M-40 9Q-52 -29 -27 -40Q-9 -37 -14 6M-10 7Q-4 -54 15 -45Q32 -37 12 7M22 8Q22 -26 42 -27Q61 -12 35 13" fill="#7aab79"/><circle cx="-21" cy="-6" r="14" fill="#df987e"/><circle cx="22" cy="-8" r="15" fill="#e8bd5b"/><path d="M20 -24Q36 -41 45 -31Q37 -19 20 -24" fill="#74a16a"/></g>`,
    food:
      child(115, 155, '#ad7659', '#463e38', '#9fbf9b', 1) +
      `<g transform="translate(242 166)"><rect x="-47" y="-24" width="94" height="58" rx="12" fill="#f1d6a7"/><path d="M-15 -22Q-44 -53 -31 -61Q-15 -71 0 -50Q15 -71 31 -61Q44 -53 15 -22Z" fill="#e9a789"/><path d="M0 -50Q2 -75 24 -79Q28 -61 0 -50" fill="#8fbb77"/><circle cx="-22" cy="7" r="8" fill="#e4a76c"/><circle cx="0" cy="9" r="8" fill="#d99583"/><circle cx="22" cy="7" r="8" fill="#b2c985"/></g>`,
  };
  const artColor = {
    framework: '#83b9aa',
    safety: '#91bfd7',
    health: '#d6a1c1',
    hygiene: '#a2c9db',
    nutrition: '#b5cb8b',
    food: '#dfc186',
  };
  function sceneArt(key) {
    const c = artColor[key];
    return `<svg viewBox="0 0 350 282" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><ellipse cx="175" cy="146" rx="139" ry="114" fill="#fffdf8" opacity=".5"/><path d="M0 245Q76 194 160 249Q252 208 350 248V282H0Z" fill="${c}" opacity=".28"/>${star(40, 48, 11, c, 'tiny-float', -0.7)}${star(310, 65, 10, '#e5c477', 'tiny-float', -1.9)}${star(285, 245, 7, c, 'tiny-float', -2)}${flower(32, 273, 0.45, '#e3aac3', 'tiny-sway', -0.9)}${flower(320, 273, 0.48, '#e8c777', 'tiny-sway', -1.1)}${art[key]}</svg>`;
  }
  const rails = [];
  $$('.single-evidence').forEach(g => {
    const rail = $('.rail', g),
      p = $('.prose', g),
      fig = $('figure', rail);
    if (!rail || !p || !fig) return;
    let key = g.closest('section').id;
    if (key === 'health' && fig.querySelector('img').alt.includes('hygiene')) key = 'hygiene';
    if (key === 'nutrition' && fig.querySelector('img').alt.includes('Preparing')) key = 'food';
    if (!art[key]) return;
    const d = document.createElement('div');
    d.className = 'rail-illustration';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = sceneArt(key);
    rail.append(d);
    rails.push([g, p, fig, d]);
  });
  function fitArt() {
    rails.forEach(([g, p, f, d]) => {
      const gap = p.offsetHeight - f.offsetHeight - 14;
      const show = innerWidth > 650 && !document.body.classList.contains('reading-mode') && gap > 130;
      d.hidden = !show;
      if (show) d.style.height = Math.min(gap, 640) + 'px';
    });
  }
  const ro = new ResizeObserver(fitArt);
  rails.forEach(([g, p, f]) => {
    ro.observe(p);
    ro.observe(f);
  });
  addEventListener('resize', fitArt);
  document
    .querySelectorAll('.reading-toggle')
    .forEach(b => b.addEventListener('click', () => requestAnimationFrame(fitArt)));
  fitArt();
})();
