// main.js
// Add any site-wide JavaScript here

// Arriving from a case study: flag <html> so the side nav links animate in
(function() {
  try {
    if (sessionStorage.getItem('navFromCase')) {
      sessionStorage.removeItem('navFromCase');
      if (document.querySelector('.side-nav-links')) document.documentElement.classList.add('from-case');
    }
  } catch (err) {}
})();

// First paint gate - reveal page after images load
(function() {
  if (document.readyState === 'complete') {
    // Already fully loaded
    document.documentElement.classList.add('ready');
  } else {
    // Wait for all resources (including images) to load
    window.addEventListener('load', function() {
      document.documentElement.classList.add('ready');
    });

    // Safety timeout - show page even if some images are slow
    setTimeout(function() {
      document.documentElement.classList.add('ready');
    }, 300);
  }
})();

// Hero image: decode the color copy up front so the first hover doesn't
// have to unpack the image mid-animation (the main cause of first-hover lag)
(function() {
  const heroColor = document.querySelector('.hero-image-color');
  if (heroColor && heroColor.decode) heroColor.decode().catch(() => {});
})();

// Hero image (mouse, >480px): the image is laid out at its full expanded
// width and scaled down to 288px at rest (see "Hero image" in style.css).
// That full width depends on the window (504px, or the column if narrower),
// so keep the rest scale and the push-down distance in sync with it.
(function() {
  const wrap = document.getElementById('heroImageWrap');
  if (!wrap || !window.ResizeObserver) return;
  const REST_WIDTH = 288;
  const root = document.documentElement;
  new ResizeObserver(() => {
    // offsetWidth/Height = layout size, unaffected by the scale transform
    const w = wrap.offsetWidth;
    const h = wrap.offsetHeight;
    if (!w) return;
    const scale = Math.min(1, REST_WIDTH / w);
    root.style.setProperty('--hero-scale', scale.toFixed(4));
    root.style.setProperty('--hero-push', (h * (1 - scale)).toFixed(2) + 'px');
  }).observe(wrap);
})();

// Case study thumbnails: wait until decoded, then reveal all together so
// CSS transition-delay produces a clean stagger. Prevents the flash where
// the page becomes visible before the images have painted.
(function() {
  const thumbnails = document.querySelectorAll('.work-preview');
  if (!thumbnails.length) return;

  const reveal = () => thumbnails.forEach(img => img.classList.add('loaded'));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveal();
    return;
  }

  const decodes = Array.from(thumbnails).map(img => {
    if (img.complete && img.naturalWidth > 0) return Promise.resolve();
    return img.decode().catch(() => new Promise(resolve => {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
    }));
  });

  Promise.all(decodes).then(reveal);
  setTimeout(reveal, 1200);
})();

// Homepage: start fetching a case study page when its card is hovered or
// focused, so it's partly loaded by the time it's clicked. (Browsers without
// prefetch support, like Safari, just ignore this.)
(function() {
  if (navigator.connection && navigator.connection.saveData) return;
  const fetched = new Set();
  document.querySelectorAll('.work-preview-link, .thumbnail-view-link').forEach(link => {
    const prefetch = () => {
      if (fetched.has(link.href)) return;
      fetched.add(link.href);
      const hint = document.createElement('link');
      hint.rel = 'prefetch';
      hint.href = link.href;
      document.head.appendChild(hint);
    };
    link.addEventListener('pointerenter', prefetch);
    link.addEventListener('focus', prefetch);
  });
})();

// 1) Global: contact nav — copy the footer icons into each Contact popover
// (footer is the single source of truth). Hover/reveal is handled in CSS.
document.addEventListener('DOMContentLoaded', () => {
  const footerIcons = document.querySelectorAll('.footer-right a');
  document.querySelectorAll('[data-contact-icons]').forEach(container => {
    footerIcons.forEach(icon => container.appendChild(icon.cloneNode(true)));
  });

  // Mobile drawer: tapping Contact swaps the text for the icons
  document.querySelectorAll('.mobile-menu-nav .contact-trigger').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.add('is-replaced'));
  });
});

// Reset the drawer's Contact item back to text — waits for the 300ms
// drawer fade-out so the swap isn't visible while it closes
function resetDrawerContact() {
  setTimeout(() => {
    document.querySelectorAll('.mobile-menu-nav .contact-nav').forEach(el => el.classList.remove('is-replaced'));
  }, 300);
}

// 2) Global: mobile menu controls (referenced by inline onclick handlers)
window.toggleMobileMenu = function toggleMobileMenu() {
  const overlay = document.getElementById('mobileMenuOverlay');
  const hamburger = document.querySelector('.hamburger');
  if (!overlay || !hamburger) return;
  overlay.classList.toggle('active');
  hamburger.classList.toggle('active');
  document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
  if (!overlay.classList.contains('active')) resetDrawerContact();
};

window.closeMobileMenu = function closeMobileMenu() {
  const overlay = document.getElementById('mobileMenuOverlay');
  const hamburger = document.querySelector('.hamburger');
  if (!overlay || !hamburger) return;
  overlay.classList.remove('active');
  hamburger.classList.remove('active');
  document.body.style.overflow = '';
  resetDrawerContact();
};

// 3) Global: non-breaking listeners (guarded to avoid duplicates while inline scripts still exist)
document.addEventListener('DOMContentLoaded', () => {
  // Guard to prevent duplicate attachment while inline scripts still run
  if (!window.__globalMenuInit) {
    window.__globalMenuInit = true;

    const overlay = document.getElementById('mobileMenuOverlay');
    if (overlay) {
      overlay.addEventListener('click', (e) => {
        if (e.target === e.currentTarget) window.closeMobileMenu();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.closeMobileMenu();
    });
  }

  // Logo hover (desktop side-nav only). Guard against duplicate listeners
  if (!window.__logoHoverInit) {
    window.__logoHoverInit = true;
    const logo = document.querySelector('.side-nav-logo img');
    if (logo) {
      logo.addEventListener('mouseenter', () => {
        logo.style.transform = 'rotate(10deg)';
      });
      logo.addEventListener('mouseleave', () => {
        logo.style.transform = 'rotate(0deg)';
      });
    }
  }

  // About interests photo captions - tap to reveal on mobile
  if (!window.__interestsCaptionsInit) {
    window.__interestsCaptionsInit = true;
    document.querySelectorAll('.about-interests-photo').forEach(photo => {
      photo.addEventListener('click', function() {
        if (window.innerWidth <= 480) {
          const isActive = this.classList.contains('active');
          document.querySelectorAll('.about-interests-photo').forEach(p => p.classList.remove('active'));
          if (!isActive) this.classList.add('active');
        }
      });
    });
  }

  // Hero image: tap to toggle color reveal on mobile/tablet (≤1032px)
  const heroImageWrap = document.getElementById('heroImageWrap');
  if (heroImageWrap && !window.__heroTapRevealInit) {
    window.__heroTapRevealInit = true;
    heroImageWrap.addEventListener('click', function() {
      if (window.innerWidth > 480 && window.innerWidth <= 1032) {
        this.classList.toggle('hero-image--active');
      }
    });
  }
});
