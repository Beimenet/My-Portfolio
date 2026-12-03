/**
 * main.js
 * Entry point. Imports and initialises all modules.
 */

import { initNavigation }   from './navigation.js';
import { initAnimations }   from './animations.js';
import { initContactForm }  from './contact.js';

// ── DOM ready ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // Core modules
  initNavigation();
  initAnimations();
  initContactForm();

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Back-to-top button ─────────────────────────────────
  const btn = document.getElementById('back-to-top');
  if (btn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        btn.classList.add('visible');
        btn.classList.remove('pointer-events-none');
      } else {
        btn.classList.remove('visible');
        btn.classList.add('pointer-events-none');
      }
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Smooth scroll for all in-page anchor links ─────────
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80; // height of fixed nav
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
