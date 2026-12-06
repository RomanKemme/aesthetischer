/* Gemeinsames Verhalten aller Seiten. */

(function () {
  const S = window.SITE;
  const P = window.PROJECTS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

  const titleHTML = (t) => t.replace('³', '<sup>3</sup>');
  const imgTag = (src, fit, alt = '') =>
    `<img src="${src}" alt="${alt}" loading="lazy"${fit === 'contain' ? ' class="contain"' : ''}>`;

  /* ---------- Uhrzeit Regensburg ---------- */
  function clock() {
    const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
    $$('[data-clock]').forEach((el) => (el.textContent = `Regensburg ${t}`));
  }
  clock();
  setInterval(clock, 1000);
  $$('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Index: Liste + Raster ---------- */
  const list = $('#idx-list');
  const grid = $('#idx-grid');
  if (list && grid) {
    list.innerHTML = P.map((p) => `
      <a class="row" href="project.html?p=${p.slug}" data-slug="${p.slug}">
        <span class="c-no">${p.no}</span>
        <span class="c-name">${titleHTML(p.title)}</span>
        <span class="c-type">${p.type}</span>
        <span class="c-mat">${p.material}</span>
        <span class="c-year">${p.year}</span>
        <span class="row-thumb">${imgTag(p.hero.src, p.hero.fit)}</span>
      </a>`).join('');

    grid.innerHTML = P.map((p) => `
      <a class="card" href="project.html?p=${p.slug}">
        <div class="card-t"><span>${titleHTML(p.title)}</span><span>${p.no}</span></div>
        <div class="spec">
          <div class="spec-r"><span>Type</span><span>/</span><span>${p.type}</span></div>
          <div class="spec-r"><span>Material</span><span>/</span><span>${p.material}</span></div>
          <div class="spec-r"><span>Year</span><span>/</span><span>${p.year}</span></div>
        </div>
        <div class="card-img">${imgTag(p.hero.src, p.hero.fit, p.title)}</div>
      </a>`).join('');

    $$('[data-view]').forEach((b) => b.addEventListener('click', () => {
      const v = b.dataset.view;
      $$('[data-view]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      list.hidden = v !== 'list';
      $('.idx-head').hidden = v !== 'list';
      grid.hidden = v !== 'grid';
    }));

    if (finePointer) hoverImage(list);
  }

  /* Bild folgt dem Mauszeiger über der Liste */
  function hoverImage(listEl) {
    const box = document.createElement('div');
    box.className = 'hover-img';
    box.innerHTML = '<div class="hi-frame"><img alt=""></div><div class="hi-cap"><span></span><span></span></div>';
    document.body.appendChild(box);
    const img = $('img', box);
    const [capL, capR] = $$('.hi-cap span', box);
    P.forEach((p) => { const i = new Image(); i.src = p.hero.src; });

    let x = 0, y = 0, cx = 0, cy = 0, on = false, raf = 0;
    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      const tilt = Math.max(-6, Math.min(6, (x - cx) * 0.04));
      box.style.transform = `translate3d(${cx + 28}px, ${cy - box.offsetHeight / 2}px, 0) rotate(${tilt}deg)`;
      raf = on || Math.abs(x - cx) > .5 ? requestAnimationFrame(loop) : 0;
    };
    listEl.addEventListener('mousemove', (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    $$('.row', listEl).forEach((row) => row.addEventListener('mouseenter', (e) => {
      const p = P.find((q) => q.slug === row.dataset.slug);
      img.src = p.hero.src;
      img.className = p.hero.fit === 'contain' ? 'contain' : '';
      capL.textContent = `${p.no} — ${p.title}`;
      capR.textContent = p.year;
      if (!on) { cx = x = e.clientX; cy = y = e.clientY; }
      on = true;
      box.classList.add('on');
      if (!raf) raf = requestAnimationFrame(loop);
    }));
    listEl.addEventListener('mouseleave', () => { on = false; box.classList.remove('on'); });
  }

  /* ---------- Projektseite ---------- */
  const proj = $('#project');
  if (proj) {
    const slug = new URLSearchParams(location.search).get('p') || P[0].slug;
    const idx = Math.max(0, P.findIndex((p) => p.slug === slug));
    const p = P[idx];
    const next = P[(idx + 1) % P.length];
    document.title = `${p.title} — Aesthetischer`;
    if (p.theme === 'dark') {
      document.body.classList.add('theme-dark');
      const glow = document.createElement('div');
      glow.className = 'glow';
      document.body.appendChild(glow);
      window.addEventListener('pointermove', (e) => {
        glow.style.setProperty('--x', e.clientX + 'px');
        glow.style.setProperty('--y', e.clientY + 'px');
      });
    }

    const specRows = p.specs.map(([k, v]) => `<div class="spec-r"><span>${k}</span><span>/</span><span>${v}</span></div>`).join('');
    const legend = p.legend ? `<div class="legend">${p.legend.map(([k, v]) =>
      `<div class="lg-r"><span class="lg-i lg-${k}"></span><span>${v}</span></div>`).join('')}</div>` : '';

    proj.innerHTML = `
      <section class="grid p-head">
        <div class="p-no">${p.no}</div>
        <div class="p-title-c"><span class="meta-l">Object</span><h1 class="p-title">${titleHTML(p.title)}</h1></div>
        <div class="meta-c"><span class="meta-l">Type</span><span class="meta-v">${p.type}</span></div>
        <div class="meta-c"><span class="meta-l">Year</span><span class="meta-v">${p.year}</span></div>
        <div class="meta-c"><span class="meta-l">Page</span><span class="meta-v">${p.no}/${String(P.length).padStart(2, '0')}</span></div>
      </section>

      <section class="grid p-hero">
        <figure>
          <div class="frame"><img src="${p.hero.src}" alt="${p.title}" style="object-position:${p.hero.pos}"${p.hero.fit === 'contain' ? ' class="contain"' : ''}></div>
          <figcaption class="cap"><span>Fig. ${p.no}.0 — ${p.title}</span><span>${p.material}</span></figcaption>
        </figure>
      </section>

      <section class="grid p-body">
        <span class="lbl">Description</span>
        <p class="p-lead reveal">${p.lead}</p>
        <div class="p-text reveal">${p.text.map((t) => `<p>${t}</p>`).join('')}</div>
        <aside class="p-spec reveal"><span class="meta-l">Specifications</span>${specRows}${legend}</aside>
      </section>

      <section class="grid p-gallery">
        ${p.gallery.map((g, i) => `
          <figure class="gi ${g.span}${g.tall ? ' tall' : ''}${g.paper ? ' paper' : ''} reveal">
            <div class="gi-hd"><span class="gi-no">${String(i + 1).padStart(3, '0')}</span><span class="gi-cap">${g.caption}</span></div>
            <div class="frame">${imgTag(g.src, g.fit, g.caption)}</div>
          </figure>`).join('')}
      </section>

      <section class="grid p-req inset">
        <span class="lbl">Available on request</span>
        <p>${titleHTML(p.title)} is made to order. Fill in a request slip — Paul replies with details and a quote.</p>
        <button class="btn" data-open-slip="${p.slug}"><span>Request ${titleHTML(p.title)}</span><span class="arr">↗</span></button>
      </section>

      <div class="grid">
        <a class="p-next" href="project.html?p=${next.slug}" style="grid-column:1/13">
          <span class="meta-l">Next object</span>
          <span class="p-next-t"><span>${next.no} ${titleHTML(next.title)}</span><span class="arr">→</span></span>
        </a>
      </div>`;
  }

  /* ---------- Anfrage-Zettel ---------- */
  const slip = $('#slip');
  if (slip) {
    const form = $('form', slip);
    const sel = $('select[name="object"]', slip);
    const qtyOut = $('output', slip);
    const thumb = $('.slip-stub .thumb', slip);
    const stubT = $('.slip-stub b', slip);
    const stamp = $('.stamp', slip);
    let qty = 1;

    sel.innerHTML = P.map((p) => `<option value="${p.slug}">${p.no} — ${p.title}</option>`).join('') +
      '<option value="custom">Custom piece / other</option>';

    let no = sessionStorage.getItem('slipNo');
    if (!no) { no = String(Math.floor(1000 + Math.random() * 9000)); sessionStorage.setItem('slipNo', no); }
    const yy = String(new Date().getFullYear()).slice(2);
    const jobNo = `AE-${yy}-${no}`;
    $('[data-slip-no]', slip).textContent = jobNo;
    $('[data-slip-date]', slip).textContent = new Intl.DateTimeFormat('de-DE').format(new Date());

    const sync = () => {
      const p = P.find((q) => q.slug === sel.value);
      thumb.innerHTML = p ? imgTag(p.hero.src, p.hero.fit) : '';
      stubT.textContent = p ? p.title : 'Custom piece';
    };
    sel.addEventListener('change', sync);

    $$('[data-q]', slip).forEach((b) => b.addEventListener('click', () => {
      qty = Math.max(1, Math.min(99, qty + Number(b.dataset.q)));
      qtyOut.textContent = String(qty).padStart(2, '0');
    }));

    const open = (slug) => {
      if (slug && P.some((p) => p.slug === slug)) sel.value = slug;
      sync();
      stamp.classList.remove('on');
      slip.classList.add('open');
      slip.setAttribute('aria-hidden', 'false');
      setTimeout(() => $('input[name="name"]', slip).focus({ preventScroll: true }), 450);
    };
    const close = () => { slip.classList.remove('open'); slip.setAttribute('aria-hidden', 'true'); };

    document.addEventListener('click', (e) => {
      const o = e.target.closest('[data-open-slip]');
      if (o) { e.preventDefault(); open(o.dataset.openSlip); }
      if (e.target.closest('[data-close-slip]')) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const p = P.find((q) => q.slug === f.get('object'));
      const objName = p ? p.title : 'Custom piece';
      const body = [
        `Request slip ${jobNo}`,
        `Date: ${new Intl.DateTimeFormat('de-DE').format(new Date())}`,
        '',
        `Object: ${objName}`,
        `Quantity: ${qty}`,
        `Name: ${f.get('name') || '-'}`,
        `Location: ${f.get('location') || '-'}`,
        '',
        'Message:',
        f.get('message') || '-'
      ].join('\n');
      const href = `mailto:${S.mail}?subject=${encodeURIComponent(`Request ${jobNo} — ${objName}`)}&body=${encodeURIComponent(body)}`;
      stamp.classList.add('on');
      setTimeout(() => { location.href = href; }, 500);
    });
  }

  /* ---------- Einblenden ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
})();
