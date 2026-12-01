/* Clínica Soul — comportamentos da landing page */
(function () {
  'use strict';

  /* ---------- 1. Reveal na entrada em tela ---------- */
  function initReveal() {
    if (!('IntersectionObserver' in window)) return;
    var html = document.documentElement;
    html.classList.add('soul-js');

    var io = new IntersectionObserver(function (entries, obs) {
      entries
        .filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; })
        .forEach(function (e, i) {
          obs.unobserve(e.target);
          setTimeout(function () { e.target.classList.add('soul-in'); }, Math.min(i, 4) * 130);
        });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });

    // elementos já passados (recarga com scroll no meio da página)
    function catchUp() {
      var nodes = document.querySelectorAll('[data-reveal]:not(.soul-in)');
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].getBoundingClientRect().bottom < 0) {
          io.unobserve(nodes[i]);
          nodes[i].classList.add('soul-in');
        }
      }
    }

    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
    window.addEventListener('scroll', catchUp, { passive: true });
    window.addEventListener('resize', catchUp, { passive: true });
    catchUp();
  }

  /* ---------- 2. Corpo clínico: faixa infinita ---------- */
  // O track é duplicado no HTML; aqui só garantimos a cópia caso o HTML
  // seja editado com uma lista única de médicos.
  function initMarquee() {
    var track = document.querySelector('.marquee__track');
    if (!track || track.dataset.cloned === '1') return;
    if (track.children.length && !track.dataset.single) return; // já vem duplicado
    track.dataset.cloned = '1';
    var copy = track.innerHTML;
    track.innerHTML = copy + copy;
  }

  /* ---------- 3. Resultados: carrossel em loop ---------- */
  function initCarousel() {
    var carousel = document.querySelector('.carousel');
    if (!carousel) return;

    var slides = Array.prototype.slice.call(carousel.querySelectorAll('.slide'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('.dots button'));
    var total = slides.length;
    var current = 0;

    function render() {
      slides.forEach(function (slide, i) {
        var rel = ((i - current + 1) % total + total) % total - 1;
        slide.dataset.pos = rel === 0 ? 'active' : (rel < 0 ? 'prev' : 'next');
        slide.setAttribute('aria-hidden', rel === 0 ? 'false' : 'true');
      });
      dots.forEach(function (dot, i) {
        dot.setAttribute('aria-current', i === current ? 'true' : 'false');
      });
    }

    function goTo(i) { current = ((i % total) + total) % total; render(); }
    function step(dir) { goTo(current + dir); }

    slides.forEach(function (slide, i) {
      slide.addEventListener('click', function () { if (i !== current) goTo(i); });
    });
    dots.forEach(function (dot, i) {
      dot.addEventListener('click', function () { goTo(i); });
    });

    // arrastar no celular
    var startX = null;
    carousel.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });

    // teclado
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });

    render();
  }

  /* ---------- 4. FAQ em acordeão ---------- */
  function initFaq() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq__item'));
    if (!items.length) return;

    function setOpen(item, open) {
      item.dataset.open = open ? 'true' : 'false';
      var btn = item.querySelector('.faq__q');
      var sign = item.querySelector('.faq__sign');
      if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (sign) sign.textContent = open ? '–' : '+';
    }

    items.forEach(function (item, i) {
      setOpen(item, i === 0);
      var btn = item.querySelector('.faq__q');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var willOpen = item.dataset.open !== 'true';
        items.forEach(function (other) { setOpen(other, false); });
        setOpen(item, willOpen);
      });
    });
  }

  function boot() {
    initReveal();
    initMarquee();
    initCarousel();
    initFaq();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
