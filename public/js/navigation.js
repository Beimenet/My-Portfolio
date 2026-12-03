/**
 * navigation.js
 * Handles navbar scroll behaviour and mobile menu.
 */

export function initNavigation() {
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn   = document.getElementById('close-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!navbar) return;

  // ── Navbar scroll style ──────────────────────────────────
  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('bg-warm-white/95', 'backdrop-blur-sm', 'shadow-sm');
      navbar.classList.remove('py-5');
      navbar.classList.add('py-3');
    } else {
      navbar.classList.remove('bg-warm-white/95', 'backdrop-blur-sm', 'shadow-sm');
      navbar.classList.remove('py-3');
      navbar.classList.add('py-5');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // ── Active nav link highlight ────────────────────────────
  const sections   = document.querySelectorAll('section[id]');
  const navLinks   = document.querySelectorAll('.nav-link');

  const highlightLink = () => {
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('text-choco-brown', 'font-semibold');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-choco-brown', 'font-semibold');
      }
    });
  };

  window.addEventListener('scroll', highlightLink, { passive: true });

  // ── Mobile menu ──────────────────────────────────────────
  const openMenu = () => {
    mobileMenu.classList.add('open');
    mobileMenu.classList.remove('pointer-events-none');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    updateHamburger(true);
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    mobileMenu.classList.add('pointer-events-none');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    updateHamburger(false);
  };

  const updateHamburger = (open) => {
    const lines = hamburger.querySelectorAll('.ham-line');
    if (open) {
      lines[0].style.transform = 'translateY(8px) rotate(45deg)';
      lines[1].style.opacity   = '0';
      lines[2].style.transform = 'translateY(-8px) rotate(-45deg)';
      lines[2].style.marginLeft = '0';
      lines[2].style.width = '24px';
    } else {
      lines.forEach(l => {
        l.style.transform  = '';
        l.style.opacity    = '';
        l.style.marginLeft = '';
        l.style.width      = '';
      });
    }
  };

  hamburger.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', closeMenu);

  // Close on link click
  mobileLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}
