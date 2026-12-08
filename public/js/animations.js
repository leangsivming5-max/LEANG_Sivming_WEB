const revealSelectors = [
  '.hero-copy > *',
  '.hero-visual',
  '.page-hero > *',
  '.project-card',
  '.about-illustration',
  '.about-copy',
  '.value-item',
  '.skill-group',
  '.blog-row',
  '.resume-column',
  '.resume-items .resume-item',
  '.contact-copy',
  '.contact-form',
  '.not-found',
  '.detail-hero-inner > *',
  '.detail-meta',
  '.detail-story > *',
  '.detail-next .container > *'
];

const revealElements = document.querySelectorAll(revealSelectors.join(','));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  revealElements.forEach((element) => element.classList.add('is-visible'));
} else {
  const staggerSelectors = [
    '.hero-copy > *',
    '.project-card',
    '.value-item',
    '.skill-group',
    '.blog-row',
    '.resume-items .resume-item',
    '.detail-story > *'
  ];

  staggerSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index * 90, 270)}ms`);
    });
  });

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });

  revealElements.forEach((element) => {
    element.classList.add('reveal-on-scroll');
    observer.observe(element);
  });
}
