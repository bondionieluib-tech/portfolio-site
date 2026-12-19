/* Scroll reveal: elements below the fold fade up once as they enter the screen.
   - Nothing is hidden unless this script runs, so the page works without JS.
   - Off for visitors who prefer reduced motion.
   - Anything already on screen at load is left alone (no flash on first paint). */
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // What gets revealed. Cards in the same row/grid are staggered.
  var SINGLES = '.section-eyebrow, .section-title, .section-desc, .tools-group-title, .group-head, ' +
                '.page-lead + *, .prose, .flow, .flow-label, .detail-actions, .note-box, .meta-row, ' +
                '.connect-text, .cta-box, .feature-split > div, .store-card';
  var CARDS   = '.offer-card, .skills-card, .tool-card, .project-card, .feature-card';
  var SKIP    = '#hero, .page-hero, nav, .jumpbar, footer';

  var vh = window.innerHeight;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  function prep(el, delay) {
    if (el.closest(SKIP) || el.classList.contains('reveal')) return;
    if (el.getBoundingClientRect().top < vh * 0.9) return;   // already visible
    el.style.setProperty('--d', delay + 'ms');
    el.classList.add('reveal');
    io.observe(el);
  }

  document.querySelectorAll(SINGLES).forEach(function (el) { prep(el, 0); });

  document.querySelectorAll(CARDS).forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.matches(CARDS); });
    prep(el, Math.min(sibs.indexOf(el), 5) * 70);
  });
})();