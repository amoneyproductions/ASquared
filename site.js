/* A² Studios: shared behavior for every page */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.A2 = { reduce };

  // Header turns solid once you scroll
  const hdr = document.getElementById('hdr');
  if (hdr) {
    const onS = () => hdr.classList.toggle('solid', scrollY > 30 || hdr.dataset.always === '1');
    onS(); addEventListener('scroll', onS, { passive: true });
  }

  // Reveal blocks as they come into view
  const rv = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) rv.forEach(e => e.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(e => io.observe(e));
  }

  // Muted videos play only while on screen
  const vids = document.querySelectorAll('video[data-auto]');
  if (!reduce && 'IntersectionObserver' in window) {
    const vo = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && !document.body.classList.contains('locked')) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
      else v.pause();
    }), { threshold: .25 });
    vids.forEach(v => vo.observe(v));
  }

  // Fragments: cut one photo into a grid of paper squares.
  // el gets data-src, data-cols, data-rows. Pieces start scattered and settle in when shown.
  A2.fragments = (el, seed = 7) => {
    let s = seed; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const cols = +el.dataset.cols, rows = +el.dataset.rows, src = el.dataset.src;
    el.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    const build = () => {
      const gap = parseFloat(getComputedStyle(el).columnGap) || 6;
      const W = el.clientWidth, w = (W - gap * (cols - 1)) / cols;
      const h = w * (+el.dataset.ratio || .82), H = h * rows + gap * (rows - 1);
      el.style.gridAutoRows = h + 'px';
      [...el.children].forEach((i, k) => {
        const r = Math.floor(k / cols), c = k % cols;
        i.style.backgroundSize = `${W}px ${H}px`;
        i.style.backgroundPosition = `${-(c * (w + gap))}px ${-(r * (h + gap))}px`;
      });
    };
    for (let k = 0; k < cols * rows; k++) {
      const i = document.createElement('i');
      i.style.backgroundImage = `url(${src})`;
      const rot = (rnd() - .5) * 1.4, dx = (rnd() - .5) * 3, dy = (rnd() - .5) * 3;
      i.dataset.rest = `translate(${dx}px,${dy}px) rotate(${rot}deg)`;
      i.dataset.away = `translate(${(rnd() - .5) * 160}px,${(rnd() - .3) * 120}px) rotate(${(rnd() - .5) * 24}deg)`;
      i.style.transitionDelay = (rnd() * .45) + 's';
      i.style.transform = reduce ? i.dataset.rest : i.dataset.away;
      if (!reduce) i.style.opacity = 0;
      el.appendChild(i);
    }
    build(); addEventListener('resize', build);
    const settle = () => [...el.children].forEach(i => { i.style.transform = i.dataset.rest; i.style.opacity = 1; });
    if (reduce) return;
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { requestAnimationFrame(() => requestAnimationFrame(settle)); io.disconnect(); } }, { threshold: .2 });
    io.observe(el);
    // a piece lifts when you hover it
    el.addEventListener('mouseover', e => { if (e.target.tagName === 'I') e.target.style.transform = e.target.dataset.rest + ' translateY(-6px) rotate(-1deg)'; });
    el.addEventListener('mouseout', e => { if (e.target.tagName === 'I') e.target.style.transform = e.target.dataset.rest; });
  };

  const load = src => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
  const cover = (ctx, im, W, H, ox = .5, oy = .5) => {
    const s = Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s;
    ctx.drawImage(im, (W - w) * ox, (H - h) * oy, w, h);
  };

  // Halftone: one-ink dot screen of a photo, drawn on a canvas
  A2.halftone = async (cv, src, { ink = '#8a2e42', bg = '#f3f0ea', step = 6, oy = .3 } = {}) => {
    const im = await load(src);
    const dpr = Math.min(2, devicePixelRatio || 1); step *= dpr;
    const W = cv.width = Math.round(cv.clientWidth * dpr), H = cv.height = Math.round(cv.clientHeight * dpr);
    const ctx = cv.getContext('2d');
    const t = document.createElement('canvas'); t.width = W; t.height = H; const tx = t.getContext('2d'); cover(tx, im, W, H, .5, oy);
    let d; try { d = tx.getImageData(0, 0, W, H).data; } catch (e) { cv.replaceWith(im); return; }
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); ctx.fillStyle = ink;
    for (let y = step / 2, row = 0; y < H; y += step, row++) for (let x = (row % 2 ? step : step / 2); x < W; x += step) {
      const k = (Math.round(y) * W + Math.round(x)) * 4, lum = (d[k] * .3 + d[k + 1] * .59 + d[k + 2] * .11) / 255;
      const L = Math.min(1, Math.max(0, (lum - .12) / .62)), rr = Math.pow(1 - L, 1.15) * step * .56;
      if (rr > .35) { ctx.beginPath(); ctx.arc(x, y, rr, 0, Math.PI * 2); ctx.fill(); }
    }
  };

  // Mosaic: a photo that breaks into big pixel blocks, then snaps back as you scroll
  A2.mosaic = async (cv, src, { oy = .35 } = {}) => {
    const im = await load(src);
    const fit = () => { const d = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; };
    fit();
    const ctx = cv.getContext('2d');
    let s = 3; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    let cells = [];
    const seedCells = () => { cells = []; const B = Math.max(24, Math.round(cv.width / 14)); for (let y = 0; y < cv.height; y += B) for (let x = 0; x < cv.width; x += B) cells.push([x, y, B, rnd()]); };
    seedCells();
    const small = document.createElement('canvas'), sx = small.getContext('2d');
    const draw = amt => {
      ctx.imageSmoothingEnabled = true; cover(ctx, im, cv.width, cv.height, .5, oy);
      if (amt <= 0.001) return;
      const B = cells[0][2]; small.width = Math.ceil(cv.width / B); small.height = Math.ceil(cv.height / B);
      cover(sx, im, small.width, small.height, .5, oy);
      ctx.imageSmoothingEnabled = false;
      cells.forEach(([x, y, b, r]) => {
        const bias = (x / cv.width) * .7 + r * .6;
        if (bias < amt * 1.3) ctx.drawImage(small, x / b, y / b, 1, 1, x, y, b, b);
      });
    };
    const sec = cv.closest('[data-mosaic]') || cv;
    const onS = () => {
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      // most broken when the photo enters, clean when it is centered
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      draw(reduce ? 0 : Math.max(0, Math.min(1, Math.abs(p) * 1.6 - .1)));
    };
    onS(); addEventListener('scroll', onS, { passive: true }); addEventListener('resize', () => { fit(); seedCells(); onS(); });
  };
})();
