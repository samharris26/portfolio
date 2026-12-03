// Shared driver for the case-study stack: tokens → components → design → build, then flat.
// Emits stack:layer {k} and stack:flat {flat} so a build can react (e.g. draw its chart).
(function () {  const root = document.documentElement, caseEl = document.getElementById('case'), stack = document.getElementById('stack');
  const planes = [...stack.querySelectorAll('.plane')], copy = [...document.querySelectorAll('.copy > div:not(.rail)')], rail = [...document.querySelectorAll('.rail i')];
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let lastK = -1;
  // Below 1000px the stage stacks the copy over the scene (case.css), so the layers spread less and the
  // whole spread is fitted to the scene; above it, the desktop sizing is unchanged.
  const small = matchMedia('(max-width: 1000px)');
  const spread = () => (small.matches ? { x: 70, y: 26, z: 60 } : { x: 130, y: 48, z: 90 });
  let fitSpread = 1, fitFlat = 1;
  function place(k, f) {
    const sp = spread();
    // k: index of the newest layer. Older layers step back and to the left so their edges stay visible.
    planes.forEach((pl, i) => {
      const d = k - i; // 0 = newest (face-on), 1..3 = behind
      if (f >= 1) { pl.style.transform = 'none'; pl.style.opacity = i === 3 ? 1 : 0; pl.classList.toggle('is-top', i === 3); return; }
      if (d < 0) { pl.style.transform = `translate3d(60px, 40px, 160px)`; pl.style.opacity = 0; }
      else {
        const s = 1 - f;
        pl.style.transform = `translate3d(${-d * sp.x * s}px, ${-d * sp.y * s}px, ${-d * sp.z * s}px)`;
        pl.style.opacity = d === 0 ? 1 : Math.max(0.35, 1 - d * 0.22);
        pl.style.filter = d === 0 ? 'none' : `saturate(${1 - d * .25})`;
      }
      pl.classList.toggle('is-top', d === 0);
    });
  }
  function update() {
    const r = caseEl.getBoundingClientRect();
    const p = clamp(-r.top / (r.height - innerHeight));
    const k = p < 0.13 ? 0 : p < 0.26 ? 1 : p < 0.39 ? 2 : 3;
    if (k !== lastK) { lastK = k; document.dispatchEvent(new CustomEvent('stack:layer', { detail: { k } })); }
    const f = ease(clamp((p - 0.52) / 0.16));
    root.style.setProperty('--f', f.toFixed(4));
    const sc = fitSpread + (fitFlat - fitSpread) * f;
    root.style.setProperty('--fit', sc.toFixed(3));
    // on small screens, nudge the stack right and down by half the spread so the layers behind stay in view
    const sp = spread(), n = small.matches ? k * (1 - f) * sc / 2 : 0;
    stack.style.translate = n ? `${(n * sp.x).toFixed(1)}px ${(n * sp.y).toFixed(1)}px` : '';
    place(k, f);
    if (f >= 1 !== stack.classList.contains('is-flat')) document.dispatchEvent(new CustomEvent('stack:flat', { detail: { flat: f >= 1 } }));
    stack.classList.toggle('is-flat', f >= 1);
    const c = f >= 1 ? 4 : k;
    copy.forEach((d, i) => d.classList.toggle('on', i === c));
    rail.forEach((d, i) => d.classList.toggle('on', i <= k));
  }
  
  // Fit the stack to the space it has, so every case reads at the same comfortable size.
  function fit() {
    const scene = stack.parentElement, w = stack.offsetWidth, h = stack.offsetHeight;
    if (!small.matches) {
      fitSpread = fitFlat = Math.min(1.2, (scene.clientWidth * 0.78) / w, (innerHeight - 200) / h);
      return;
    }
    // room for the layer chip above the plane where it shows (it's hidden on phones)
    const sp = spread(), W = scene.clientWidth * 0.96, H = scene.clientHeight - (innerWidth > 700 ? 56 : 12);
    fitFlat = Math.min(1, W / w, H / h);
    fitSpread = Math.min(fitFlat, W / (w + 3 * sp.x), H / (h + 3 * sp.y));
  }
  fit(); addEventListener('resize', fit);
  addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll('.strip').forEach((el) => io.observe(el));
})();
