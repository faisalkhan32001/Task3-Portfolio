/* =============================================================
   Faisal Khan — Portfolio JS
   - Mobile menu toggle
   - Scrolled nav state (border + bg)
   - Active section highlight in nav
   - Scroll-triggered reveal animations (IntersectionObserver)
   - Smooth-close mobile menu on link tap
   ============================================================= */

(function () {
  'use strict';

  /* ──────────────────────  NAV: scrolled state  ────────────────────── */
  const topbar = document.getElementById('topbar');
  const onScroll = () => {
    if (window.scrollY > 8) topbar.classList.add('scrolled');
    else topbar.classList.remove('scrolled');
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ──────────────────────  MOBILE MENU  ────────────────────── */
  const toggle = document.querySelector('.menu-toggle');
  const menu   = document.getElementById('mobileMenu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }


  /* ──────────────────────  REVEAL ON SCROLL  ────────────────────── */
  // Only enable reveal animations when IO is supported.
  // Mark <html> with .js-reveal so the CSS knows to hide elements initially.
  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
  }

  const revealTargets = [
    '.hero-text > *',
    '.hero-photo',
    '.section-head .section-label',
    '.section-head .section-title',
    '.section-head .section-intro',
    '.skill-card',
    '.project-row',
    '.timeline-item',
    '.fav-card',
    '.fav-quote',
    '.contact-headline',
    '.contact-sub',
    '.contact-list li'
  ];

  const reveals = document.querySelectorAll(revealTargets.join(','));
  reveals.forEach((el, i) => {
    el.classList.add('reveal');
    // small staggered delay grouped by parent
    el.style.transitionDelay = `${Math.min(i * 35, 350)}ms`;
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }


  /* ──────────────────────  ACTIVE NAV LINK  ────────────────────── */
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const sections = ['home', 'about', 'skills', 'projects', 'academics', 'favourites', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const setActive = (id) => {
      navLinks.forEach(a => {
        if (a.getAttribute('href') === '#' + id) a.classList.add('active');
        else a.classList.remove('active');
      });
    };

    const navIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { threshold: 0.45 });

    sections.forEach(s => navIO.observe(s));
  }


  /* ──────────────────────  YEAR (footer)  ────────────────────── */
  // (Optional — currently year is hard-coded as 2026 in HTML. Left here for the future.)

})();
