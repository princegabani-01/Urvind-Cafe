/* =========================================================================
   UNVIND CAFE — shared interactions
   ========================================================================= */

/* ---------- Preloader ---------- */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 350);
});
// safety fallback in case 'load' fires late on a slow hotlinked image
setTimeout(() => {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
}, 3500);

/* ---------- Header scroll state ---------- */
const siteHeader = document.getElementById('siteHeader');
function onScrollHeader() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

/* ---------- Mobile nav ---------- */
const burger = document.getElementById('burger');
const mobileNav = document.getElementById('mobileNav');
if (burger && mobileNav) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

/* ---------- Cursor glint ---------- */
const glint = document.getElementById('glint');
if (glint && matchMedia('(hover:hover)').matches) {
  window.addEventListener('mousemove', (e) => {
    glint.style.left = e.clientX + 'px';
    glint.style.top = e.clientY + 'px';
  });
}

/* ---------- Scroll reveal ---------- */
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealIO.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => revealIO.observe(el));

/* ---------- Broken hotlinked image fallback ---------- */
document.querySelectorAll('img.ph').forEach(img => {
  img.addEventListener('error', () => {
    const holder = img.closest('figure, .bs-card, .ambience-card, .about-media, .hero-float, .founder-card, .info-card') || img.parentElement;
    if (holder) holder.classList.add('img-fallback');
    img.style.opacity = '0';
  }, { once: true });
});

/* ---------- Testimonial carousel ---------- */
(function testimonials() {
  const track = document.getElementById('testiSlides');
  if (!track) return;
  const slides = track.children.length;
  const dotsWrap = document.getElementById('testiDots');
  let i = 0;
  let timer;

  for (let s = 0; s < slides; s++) {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (s === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Go to review ' + (s + 1));
    dot.addEventListener('click', () => go(s));
    dotsWrap.appendChild(dot);
  }

  function go(n) {
    i = (n + slides) % slides;
    track.style.transform = `translateX(-${i * 100}%)`;
    [...dotsWrap.children].forEach((d, idx) => d.classList.toggle('active', idx === i));
    resetTimer();
  }
  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => go(i + 1), 6000);
  }

  document.getElementById('testiPrev').addEventListener('click', () => go(i - 1));
  document.getElementById('testiNext').addEventListener('click', () => go(i + 1));
  resetTimer();
})();

/* ---------- Photo gallery lightbox (Gallery page) ---------- */
(function gallery() {
  const grid = document.querySelector('.gallery-grid');
  const lb = document.getElementById('lightbox');
  if (!grid || !lb) return;
  const links = [...grid.querySelectorAll('a[data-lightbox]')];
  const lbImg = document.getElementById('lbImg');
  let idx = 0;

  function open(n) {
    idx = (n + links.length) % links.length;
    lbImg.src = links[idx].getAttribute('href');
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); open(n); }));
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => open(idx - 1));
  document.getElementById('lbNext').addEventListener('click', () => open(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') open(idx - 1);
    if (e.key === 'ArrowRight') open(idx + 1);
  });
})();

/* ---------- Menu plate zoom lightbox (Menu page) ---------- */
(function menuZoom() {
  const plates = document.querySelectorAll('.menu-plate[data-zoom]');
  const lb = document.getElementById('menuLightbox');
  if (!plates.length || !lb) return;
  const lbImg = document.getElementById('menuLbImg');
  plates.forEach(p => p.addEventListener('click', () => {
    lbImg.src = p.getAttribute('data-zoom');
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }));
  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('menuLbClose').addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });
})();

/* ---------- Demo contact form (front-end only) ---------- */
document.querySelectorAll('form[data-demo-form]').forEach(form => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn');
    if (!btn) return;
    const original = btn.textContent;
    btn.textContent = 'Sending...';
    btn.style.opacity = '.7';
    setTimeout(() => {
      btn.textContent = 'Message sent ✓';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.opacity = '';
        form.reset();
      }, 2200);
    }, 900);
  });
});
