(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WHATSAPP_NUMBER = '525531153104';

  document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('is-loading');

    initLoader();
    initYear();
    initNavbar();
    initHamburger();
    initMarquee();
    initReveal();
    initStatCounters();
    initHeroCanvas();
    initContactForm();
  });

  // ── Loader ──────────────────────────────────────────
  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const hide = () => {
      loader.classList.add('is-hidden');
      document.body.classList.remove('is-loading');
    };

    if (document.readyState === 'complete') {
      setTimeout(hide, 350);
    } else {
      window.addEventListener('load', () => setTimeout(hide, 350));
    }
  }

  // ── Footer year ─────────────────────────────────────
  function initYear() {
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  }

  // ── Navbar scroll state ─────────────────────────────
  function initNavbar() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    const update = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // ── Hamburger / mobile menu ─────────────────────────
  function initHamburger() {
    const hamburger = document.getElementById('hamburger');
    const mobMenu = document.getElementById('mob-menu');
    if (!hamburger || !mobMenu) return;

    const close = () => {
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
      mobMenu.classList.remove('is-open');
    };

    hamburger.addEventListener('click', () => {
      const isOpen = mobMenu.classList.toggle('is-open');
      hamburger.classList.toggle('is-active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    mobMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1020) close();
    }, { passive: true });
  }

  // ── Marquee content ─────────────────────────────────
  function initMarquee() {
    const marquee = document.getElementById('marquee');
    if (!marquee) return;

    const items = [
      'Refacciones 100% originales',
      'Samsung',
      'LG',
      'Servicio técnico especializado',
      'Línea blanca y electrónica',
      'Diagnóstico claro',
      'Atención personalizada',
      'Garantía en servicio'
    ];

    const buildSet = () => items
      .map((text) => `<span class="marquee-item">${text}</span>`)
      .join('');

    // Duplicated once so the -50% keyframe loops seamlessly.
    marquee.innerHTML = buildSet() + buildSet();
  }

  // ── Reveal on scroll ─────────────────────────────────
  function initReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach((el) => observer.observe(el));
  }

  // ── Stat counters ─────────────────────────────────────
  function initStatCounters() {
    const stats = document.querySelectorAll('.stat-num[data-count]');
    if (!stats.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      const suffix = el.dataset.suffix || '';

      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      stats.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    stats.forEach((el) => observer.observe(el));
  }

  // ── Hero canvas particles ─────────────────────────────
  function initHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    const hero = document.getElementById('hero');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    let width, height, particles, rafId;

    const palette = ['rgba(20, 184, 232,', 'rgba(6, 110, 194,', 'rgba(201, 21, 60,'];

    const resize = () => {
      width = canvas.width = hero.offsetWidth;
      height = canvas.height = hero.offsetHeight;
    };

    const makeParticles = () => {
      const count = Math.max(18, Math.min(42, Math.round((width * height) / 42000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.4 + 0.8,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        c: palette[Math.floor(Math.random() * palette.length)],
        a: Math.random() * 0.35 + 0.15
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.c}${p.a})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(draw);
    };

    resize();
    makeParticles();

    if (prefersReducedMotion) {
      draw();
      cancelAnimationFrame(rafId);
    } else {
      draw();
    }

    window.addEventListener('resize', () => {
      resize();
      makeParticles();
    }, { passive: true });
  }

  // ── Contact form → WhatsApp ─────────────────────────
  function initContactForm() {
    const form = document.getElementById('wa-form');
    if (!form) return;

    const nameField = document.getElementById('f-name');
    const interestField = document.getElementById('f-interest');
    const msgField = document.getElementById('f-msg');

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let valid = true;
      [nameField, msgField].forEach((field) => {
        if (!field.value.trim()) {
          field.classList.add('form-error');
          valid = false;
        } else {
          field.classList.remove('form-error');
        }
      });

      if (!valid) return;

      const name = nameField.value.trim();
      const interest = interestField.value;
      const detail = msgField.value.trim();

      const text = [
        `Hola, soy ${name}.`,
        `Necesito: ${interest}.`,
        `Detalle del equipo: ${detail}`
      ].join('\n');

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    [nameField, msgField].forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('form-error'));
    });
  }
})();
