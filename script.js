/* =========================================================
   Sparsham — small enhancements
   The site works fully without this file. It only marks which
   section you're currently in, in the header navigation.
   ========================================================= */

(function () {
  // Find the nav links and the sections they point to.
  const links = Array.from(document.querySelectorAll('.nav-list a[href^="#"]'));
  const sections = links
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || sections.length === 0) return;

  function setCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute('href') === '#' + id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  // A section counts as "current" when it crosses the middle of the screen.
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setCurrent(entry.target.id);
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(function (section) { observer.observe(section); });
})();
