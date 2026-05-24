// ── Navbar scroll ────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── Mobile nav ───────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navMenu   = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  navToggle.querySelector('i').className = open ? 'fas fa-times' : 'fas fa-bars';
});

navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    navToggle.querySelector('i').className = 'fas fa-bars';
  });
});

// ── Before/After slider ──────────────────────
class BASlider {
  constructor(el) {
    this.el     = el;
    this.after  = el.querySelector('.ba-after');
    this.handle = el.querySelector('.ba-handle');
    this.active = false;
    this.set(50);
    this.bind();
  }

  set(pct) {
    pct = Math.max(3, Math.min(97, pct));
    this.after.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    this.handle.style.left    = `${pct}%`;
  }

  pct(clientX) {
    const r = this.el.getBoundingClientRect();
    return ((clientX - r.left) / r.width) * 100;
  }

  bind() {
    this.el.addEventListener('mousedown',  e => { this.active = true;  this.set(this.pct(e.clientX)); });
    document.addEventListener('mousemove', e => { if (this.active) this.set(this.pct(e.clientX)); });
    document.addEventListener('mouseup',   () => { this.active = false; });

    this.el.addEventListener('touchstart', e => { this.active = true;  this.set(this.pct(e.touches[0].clientX)); }, { passive: true });
    document.addEventListener('touchmove', e => { if (this.active) this.set(this.pct(e.touches[0].clientX)); },   { passive: true });
    document.addEventListener('touchend',  () => { this.active = false; });
  }
}

document.querySelectorAll('.ba-slider').forEach(el => new BASlider(el));

// ── Scroll-in animations ─────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.service-card, .testimonial-card, .ba-item, .contact-item').forEach((el, i) => {
  el.classList.add('fade-up', `delay-${(i % 3) + 1}`);
  observer.observe(el);
});

// ── Contact form ─────────────────────────────
const form       = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  setTimeout(() => {
    btn.style.display = 'none';
    successMsg.classList.add('visible');
    form.reset();
  }, 1400);
});
