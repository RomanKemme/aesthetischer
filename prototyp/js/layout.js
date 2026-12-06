/* Kopfzeile, Fußzeile und Anfrage-Zettel, auf allen Seiten gleich.
   In Framer werden das Komponenten. */

(function () {
  const S = window.SITE;
  const page = document.body.dataset.page;
  const cur = (name) => (page === name ? ' aria-current="page"' : '');

  const header = `
  <header class="grid hd">
    <a class="hd-logo" href="index.html">${S.brand}</a>
    <span class="hd-meta">${S.name} — Furniture, lighting &amp; objects</span>
    <nav class="hd-nav">
      <a href="index.html#index"${cur('work')}>Work</a>
      <a href="about.html"${cur('about')}>About</a>
      <a href="contact.html"${cur('contact')}>Contact</a>
      <button class="hd-req" data-open-slip>Request ↗</button>
    </nav>
  </header>`;

  const footer = `
  <footer class="ft">
    <div class="grid"><div class="ft-big"><a href="mailto:${S.mail}">${S.mail}</a></div></div>
    <div class="grid ft-cols">
      <div class="ft-c"><span class="meta-l">Contact</span><a href="mailto:${S.mail}">Email</a><a href="tel:${S.phone.replace(/\s/g, '')}">${S.phone}</a></div>
      <div class="ft-c"><span class="meta-l">Social</span><a href="${S.instagram}" target="_blank" rel="noopener">Instagram ${S.handle}</a></div>
      <div class="ft-c"><span class="meta-l">Index</span><a href="index.html#index">Work</a><a href="about.html">About</a><a href="contact.html">Contact</a></div>
      <div class="ft-c"><span class="meta-l">Legal</span><a href="imprint.html">Imprint</a><a href="privacy.html">Privacy</a></div>
    </div>
    <div class="grid ft-bottom inset">
      <span>© <span data-year></span> ${S.name} — ${S.brand}</span>
      <span>${S.coords}</span>
      <a href="#top">↑ Back to top</a>
    </div>
  </footer>`;

  const slip = `
  <div class="slip" id="slip" aria-hidden="true">
    <div class="slip-bg" data-close-slip></div>
    <form class="slip-paper" role="dialog" aria-label="Request slip" novalidate>
      <div class="slip-top"><b>Request slip</b><button type="button" data-close-slip>Close ✕</button></div>
      <div class="slip-meta">
        <div><span class="meta-l">Job no.</span><span class="meta-v" data-slip-no></span></div>
        <div><span class="meta-l">Date</span><span class="meta-v" data-slip-date></span></div>
        <div><span class="meta-l">Status</span><span class="meta-v">Draft</span></div>
      </div>
      <div class="stamp">Sent to mail</div>
      <h2 class="slip-title">Every piece<br>is made to order.</h2>
      <label class="srow"><span>Object</span><span>/</span><select name="object"></select></label>
      <div class="srow"><span>Quantity</span><span>/</span><span class="qty"><button type="button" data-q="-1" aria-label="Less">−</button><output>01</output><button type="button" data-q="1" aria-label="More">+</button></span></div>
      <label class="srow"><span>Name</span><span>/</span><input name="name" autocomplete="name" placeholder="Your name"></label>
      <label class="srow"><span>Location</span><span>/</span><input name="location" autocomplete="address-level2" placeholder="City, country"></label>
      <label class="srow col"><span>Message</span><textarea name="message" placeholder="Finish, size, timing — anything that helps."></textarea></label>
      <div class="slip-fold"><span>Dashed line indicates bend</span></div>
      <div class="slip-stub">
        <div class="thumb"></div>
        <p><b></b>The slip opens in your mail app, addressed to Paul. Nothing is stored on this website.</p>
      </div>
      <button class="btn" type="submit"><span>Send request</span><span class="arr">↗</span></button>
    </form>
  </div>`;

  document.body.id = 'top';
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer + slip);
})();
