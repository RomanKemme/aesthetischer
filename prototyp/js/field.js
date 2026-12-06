/* „Sheet“: Linienfeld auf der Startseite.
   Waagrechte Linien wie auf Pauls Deckblatt. Wo der Schriftzug liegt, werden sie zu Lamellen
   (wie bei Pressed Ember). Der Mauszeiger biegt die Linien, ein Klick lässt sie schwingen.
   Ohne Maus wandert ein unsichtbarer Punkt langsam über die Fläche. */

(function () {
  const wrap = document.querySelector('.field-wrap');
  const canvas = document.getElementById('field');
  if (!canvas || !wrap) return;

  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const readout = document.querySelector('[data-readout]');
  const TEXT = (window.SITE && window.SITE.brand) || 'Aesthetischer';
  const STEP = 4;

  let W = 0, H = 0, GAP = 8, lines = [], cols = 0;
  let INK = '#0a0a0a', LINE = 'rgba(10,10,10,.14)';
  const ptr = { x: -1e4, y: -1e4, active: false, last: -1e4 };
  const cur = { x: 0, y: 0 };
  const ripples = [];
  let visible = true, running = false;

  function readColors() {
    const s = getComputedStyle(document.body);
    INK = s.getPropertyValue('--ink').trim() || INK;
    LINE = s.getPropertyValue('--line').trim() || LINE;
  }

  function build() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = wrap.getBoundingClientRect();
    W = Math.max(1, Math.floor(r.width));
    H = Math.max(1, Math.floor(r.height));
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    GAP = W < 700 ? 7 : W < 1300 ? 7 : 8;

    // Schriftzug als Maske zeichnen
    const m = document.createElement('canvas');
    m.width = W; m.height = H;
    const mc = m.getContext('2d', { willReadFrequently: true });
    const family = getComputedStyle(document.body).fontFamily;
    // Schmale Bildschirme: zweizeilig, damit die Lamellen-Schrift groß genug bleibt
    const parts = W < 700 ? [TEXT.slice(0, 6), TEXT.slice(6)] : [TEXT];
    let size = 200;
    mc.font = `500 ${size}px ${family}`;
    const widest = Math.max(...parts.map((t) => mc.measureText(t).width));
    size = Math.min(size * (W * 0.96) / widest, H * 0.95 / parts.length);
    mc.font = `500 ${size}px ${family}`;
    mc.fillStyle = '#000';
    const lh = size * 0.92;
    const asc = mc.measureText('A').actualBoundingBoxAscent || size * 0.72;
    const blockH = asc + lh * (parts.length - 1);
    parts.forEach((t, n) => {
      const x = parts.length > 1 ? W * 0.02 : (W - mc.measureText(t).width) / 2;
      mc.fillText(t, x, (H - blockH) / 2 + asc + lh * n);
    });
    const data = mc.getImageData(0, 0, W, H).data;

    cols = Math.ceil(W / STEP) + 1;
    lines = [];
    for (let y = GAP / 2; y < H; y += GAP) {
      const row = Math.min(H - 1, Math.round(y));
      const inside = new Uint8Array(cols);
      for (let i = 0; i < cols; i++) {
        const x = Math.min(W - 1, i * STEP);
        inside[i] = data[(row * W + x) * 4 + 3] > 110 ? 1 : 0;
      }
      lines.push({ y, inside, off: new Float32Array(cols), calm: true });
    }
    readColors();
    if (reduce) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const thin = new Path2D();
    const thick = new Path2D();
    for (const L of lines) {
      const { y, inside, off } = L;
      thin.moveTo(0, y + off[0]);
      let open = false;
      for (let i = 0; i < cols; i++) {
        const x = i * STEP, yy = y + off[i];
        thin.lineTo(x, yy);
        if (inside[i]) {
          if (!open) { thick.moveTo(x, yy); open = true; } else thick.lineTo(x, yy);
        } else open = false;
      }
    }
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = LINE;
    ctx.lineWidth = 1;
    ctx.stroke(thin);
    ctx.strokeStyle = INK;
    ctx.lineWidth = GAP * 0.56;
    ctx.stroke(thick);
  }

  function step(t) {
    running = visible;
    if (!running) return;

    let px = ptr.x, py = ptr.y;
    const idle = !ptr.active || t - ptr.last > 3000;
    if (idle) {
      const s = t * 0.00022;
      px = W * (0.5 + 0.4 * Math.sin(s * 1.3));
      py = H * (0.5 + 0.34 * Math.sin(s * 2.1 + 1));
    }
    cur.x += (px - cur.x) * 0.2;
    cur.y += (py - cur.y) * 0.2;

    const R = Math.max(70, Math.min(W, H) * 0.17);
    const R2 = R * R;
    const A = GAP * (idle ? 2.4 : 3.4);
    const reach = R * 2.6;

    for (let k = ripples.length - 1; k >= 0; k--) if (t - ripples[k].t > 2600) ripples.splice(k, 1);

    for (const L of lines) {
      const dy = L.y - cur.y;
      const near = Math.abs(dy) < reach;
      if (!near && L.calm && !ripples.length) continue;
      const dir = dy >= 0 ? 1 : -1;
      let moving = false;
      const off = L.off;
      for (let i = 0; i < cols; i++) {
        const x = i * STEP;
        let target = 0;
        if (near) {
          const dx = x - cur.x;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 * 7) target = dir * A * Math.exp(-d2 / R2);
        }
        for (const rp of ripples) {
          const age = t - rp.t;
          const ddx = x - rp.x, ddy = L.y - rp.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          const front = age * 0.75;
          if (d < front && d > front - 420) {
            target += Math.sin((d - front) / 22) * GAP * 1.6 * Math.exp(-age / 900) * Math.exp(-d / 700);
          }
        }
        off[i] += (target - off[i]) * 0.16;
        if (off[i] > 0.05 || off[i] < -0.05) moving = true;
      }
      L.calm = !moving;
    }
    draw();

    if (readout && !idle) {
      readout.textContent = `X ${String(Math.round(cur.x)).padStart(4, '0')}  Y ${String(Math.round(cur.y)).padStart(4, '0')}`;
    } else if (readout && idle && readout.dataset.idle !== '1') {
      readout.textContent = 'Move across the sheet';
    }
    readout && (readout.dataset.idle = idle ? '1' : '0');

    requestAnimationFrame(step);
  }

  function start() {
    if (reduce || running || !visible) return;
    running = true;
    requestAnimationFrame(step);
  }

  function setPtr(e) {
    const r = wrap.getBoundingClientRect();
    ptr.x = e.clientX - r.left;
    ptr.y = e.clientY - r.top;
    ptr.active = true;
    ptr.last = performance.now();
  }
  wrap.addEventListener('pointermove', setPtr);
  wrap.addEventListener('pointerdown', (e) => {
    setPtr(e);
    ripples.push({ x: ptr.x, y: ptr.y, t: performance.now() });
    if (ripples.length > 4) ripples.shift();
  });
  wrap.addEventListener('pointerleave', () => { ptr.active = false; });

  new IntersectionObserver(([en]) => { visible = en.isIntersecting; start(); }).observe(wrap);

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 150); });

  const go = () => { build(); start(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
})();
