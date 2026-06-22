(function () {
  'use strict';

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const quoteForm = document.getElementById('quoteForm');
  const formSuccess = document.getElementById('formSuccess');
  const heroVideo = document.querySelector('.hero__video');

  /* Sticky header shadow */
  function onScroll() {
    if (window.scrollY > 20) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('nav--open');
      menuToggle.classList.toggle('menu-toggle--active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('nav--open');
        menuToggle.classList.remove('menu-toggle--active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Hero video fallback */
  if (heroVideo) {
    heroVideo.addEventListener('error', () => {
      heroVideo.style.display = 'none';
    });
  }

  /* FAQ: close others when one opens */
  document.querySelectorAll('.faq__item').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      document.querySelectorAll('.faq__item').forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  /* Quote form */
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = quoteForm.querySelector('#name');
      const email = quoteForm.querySelector('#email');
      const product = quoteForm.querySelector('#product');

      let valid = true;

      [name, email, product].forEach((field) => {
        if (!field.value.trim()) {
          field.style.borderColor = '#f87171';
          valid = false;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!valid) return;

      quoteForm.reset();
      formSuccess.hidden = false;

      setTimeout(() => {
        formSuccess.hidden = true;
      }, 5000);
    });
  }

  /* Intersection observer for fade-in */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document
    .querySelectorAll(
      '.product-card, .feature-mini, .inspiration__item, .benefit-block, .faq__item'
    )
    .forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      observer.observe(el);
    });
})();