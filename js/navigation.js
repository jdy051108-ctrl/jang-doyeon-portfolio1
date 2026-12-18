/* ── Navigation, Smooth Scroll & Footer Year ── */
(function () {
  'use strict';

  const header = document.getElementById('siteHeader');
  const hero = document.getElementById('hero');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = ['about', 'works', 'contact'].map((id) =>
    document.getElementById(id)
  );
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function updateHeaderState() {
    if (!header) return;

    const trigger = hero ? hero.offsetHeight - 90 : 120;
    header.classList.toggle('scrolled', window.scrollY > trigger);

    const scrollPos = window.scrollY + header.offsetHeight + 80;
    let currentId = '';
    sections.forEach((sec) => {
      if (sec && sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const id = link.getAttribute('href').slice(1);
      link.classList.toggle('active', id === currentId);
    });
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 0;
      const top =
        targetId === '#hero'
          ? 0
          : targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
