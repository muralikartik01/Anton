// ── MOBILE NAV TOGGLE ──
(function () {
  const nav = document.querySelector('.aos-nav');
  const burger = document.querySelector('.aos-burger');
  if (!nav || !burger) return;
  burger.addEventListener('click', () => nav.classList.toggle('menu-open'));
  nav.querySelectorAll('.aos-nav-links a').forEach(a => {
    a.addEventListener('click', () => nav.classList.remove('menu-open'));
  });
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('menu-open') && !nav.contains(e.target)) {
      nav.classList.remove('menu-open');
    }
  });
})();

// ── BOOT SEQUENCE (eye blink + typewriter brand) ──
(function () {
  const boot = document.getElementById('boot');
  const mark = document.getElementById('bootMark');
  const statusEl = document.getElementById('bootStatus');
  const brandEl = document.getElementById('bootBrand');
  const tagEl = document.getElementById('bootTag');
  if (!boot) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hideBoot() {
    boot.classList.add('hidden');
    setTimeout(() => { boot.style.display = 'none'; }, 650);
  }

  boot.addEventListener('click', hideBoot);

  if (reduceMotion) { hideBoot(); return; }

  function setStatus(text) { statusEl.textContent = text; }
  function setEyeOpen(open) { mark.classList.toggle('open', open); }

  function blink(times, done) {
    let n = 0;
    const cycle = () => {
      setEyeOpen(false);
      setTimeout(() => {
        setEyeOpen(true);
        n++;
        if (n < times) setTimeout(cycle, 240);
        else if (done) done();
      }, 140);
    };
    cycle();
  }

  function typewriter(el, text, speed, done) {
    let i = 0;
    const timer = setInterval(() => {
      el.textContent = text.slice(0, i + 1);
      i++;
      if (i >= text.length) { clearInterval(timer); if (done) done(); }
    }, speed);
  }

  // eye starts closed (lids covering) — reveal the mark container first
  setTimeout(() => { mark.classList.add('in'); }, 120);

  setTimeout(() => {
    setStatus('initializing kernel...');
  }, 200);

  setTimeout(() => {
    setStatus('loading neural runtime...');
    setEyeOpen(true); // eye opens for the first time
  }, 900);

  setTimeout(() => {
    setStatus('calibrating vision...');
    blink(2, () => {
      setStatus('scanning workspace...');
      setTimeout(() => {
        setStatus('ready.');
        tagEl.style.transition = 'opacity 0.5s';
        tagEl.style.opacity = '1';
        typewriter(brandEl, 'ANTON OS', 55, () => {
          setTimeout(hideBoot, 500);
        });
      }, 500);
    });
  }, 1700);

  // Hard fallback: never let the boot overlay block the page.
  setTimeout(hideBoot, 5500);
})();

// ── WAITLIST FORM (cosmetic — no backend wired yet) ──
(function () {
  const form = document.getElementById('waitlist-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const original = btn.textContent;
    btn.textContent = 'added ✓';
    form.querySelector('input').value = '';
    setTimeout(() => { btn.textContent = original; }, 2200);
  });
})();
