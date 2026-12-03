/**
 * animations.js
 * Intersection Observer based entrance animations.
 * Elements with .reveal / .reveal-left / .reveal-right get animated
 * when they enter the viewport.
 */

export function initAnimations() {
  // Respect reduced-motion preference
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    // Make everything visible immediately
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      el.classList.add('visible');
    });
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -80px 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, observerOptions);

  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  targets.forEach((el) => observer.observe(el));
}

/**
 * Stagger children of a container by adding incremental transition delays.
 * @param {string} containerSelector - CSS selector for parent
 * @param {string} childSelector     - CSS selector for children
 * @param {number} baseDelay         - Starting delay in ms
 * @param {number} step              - Increment per child in ms
 */
export function staggerChildren(containerSelector, childSelector, baseDelay = 0, step = 80) {
  const containers = document.querySelectorAll(containerSelector);
  containers.forEach((container) => {
    const children = container.querySelectorAll(childSelector);
    children.forEach((child, i) => {
      const existing = parseFloat(child.style.transitionDelay) * 1000 || 0;
      child.style.transitionDelay = `${existing + baseDelay + i * step}ms`;
    });
  });
}
