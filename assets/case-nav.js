// case-nav.js
// Side navigation: smooth scroll, active link tracking, staggered entry animation

(function initCaseNavOnce() {
  if (window.__caseNavInit) return;
  window.__caseNavInit = true;

  function initSidebarNav() {
    const sectionLinks = document.querySelectorAll('.side-nav-section-link');
    const sections = document.querySelectorAll('section[id]');
    if (!sectionLinks.length || !sections.length) return;

    // Smooth scrolling for section links
    sectionLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        // "Process" opens the collapsed process section, then scrolls to it
        if (targetId === 'process' && window.openProcess) window.openProcess();
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Update active section based on scroll position
    function updateActiveSection() {
      const scrollPosition = window.scrollY + 100;

      // Near top → Context (hero) active
      if (scrollPosition < 200) {
        sectionLinks.forEach(link => link.classList.remove('active'));
        const heroLink = document.querySelector('.side-nav-section-link[href="#hero"]');
        if (heroLink) heroLink.classList.add('active');
        return;
      }

      // Find current section
      let currentSection = null;
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (!section.offsetParent) continue; // skip hidden sections (e.g. collapsed process)
        if (scrollPosition >= section.offsetTop) {
          currentSection = section;
        }
      }

      sectionLinks.forEach(link => link.classList.remove('active'));
      if (currentSection) {
        let active = document.querySelector(`.side-nav-section-link[href="#${currentSection.id}"]`);
        if (active && active.hidden) active = null; // e.g. "Process" while collapsed
        // If no nav link for this section, walk backward to find the nearest one that has a link
        if (!active) {
          for (let i = Array.from(sections).indexOf(currentSection) - 1; i >= 0; i--) {
            active = document.querySelector(`.side-nav-section-link[href="#${sections[i].id}"]`);
            if (active && !active.hidden) break;
            active = null;
          }
        }
        if (active) active.classList.add('active');
      }
    }

    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection();

    // Default: Context active if none
    if (!document.querySelector('.side-nav-section-link.active')) {
      const heroLink = document.querySelector('.side-nav-section-link[href="#hero"]');
      if (heroLink) heroLink.classList.add('active');
    }

    // Staggered entry animation on first scroll
    const sectionsContainer = document.querySelector('.side-nav-sections');
    if (sectionsContainer) {
      const items = sectionsContainer.querySelectorAll('.side-nav-back, .side-nav-section-link');

      window.addEventListener('scroll', function onFirstScroll() {
        window.removeEventListener('scroll', onFirstScroll);
        sectionsContainer.classList.add('revealed');

        // Same animation as the homepage links sliding back in
        // (html.from-case in style.css); keep the two in sync
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        items.forEach((item, i) => {
          const delay = i * 40; // 40ms stagger
          const ease = 'cubic-bezier(0.33, 1, 0.68, 1)';
          item.style.transition = reduceMotion
            ? 'none'
            : `opacity 250ms ${ease} ${delay}ms, transform 250ms ${ease} ${delay}ms, color 0.2s ${ease}`;
        });
      }, { passive: true });
    }

    // Closing animation: Back / logo slide the section links out (bottom item
    // first), then navigate. Tells the homepage to animate its links in.
    const EXIT_MS = 140;   // each item's fade/slide
    const EXIT_STAGGER = 15;
    document.querySelectorAll('.side-nav-logo, .side-nav-back').forEach(link => {
      link.addEventListener('click', (e) => {
        // Let cmd/ctrl/shift-click open new tabs as usual
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        try { sessionStorage.setItem('navFromCase', '1'); } catch (err) {}

        const sideNavVisible = window.innerWidth > 1032;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!sectionsContainer || !sectionsContainer.classList.contains('revealed') || !sideNavVisible || reduceMotion) return;

        e.preventDefault();
        const items = Array.from(sectionsContainer.querySelectorAll('.side-nav-back, .side-nav-section-link')).reverse();
        items.forEach((item, i) => {
          item.style.transition = `opacity ${EXIT_MS}ms cubic-bezier(0.22, 1, 0.36, 1) ${i * EXIT_STAGGER}ms, transform ${EXIT_MS}ms cubic-bezier(0.22, 1, 0.36, 1) ${i * EXIT_STAGGER}ms`;
        });
        sectionsContainer.classList.add('closing');
        setTimeout(() => { window.location.href = link.href; }, EXIT_MS + (items.length - 1) * EXIT_STAGGER);
      });
    });

    // If the browser's Back button restores this page from cache, undo the closing state
    window.addEventListener('pageshow', (e) => {
      if (e.persisted && sectionsContainer) sectionsContainer.classList.remove('closing');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSidebarNav);
  } else {
    initSidebarNav();
  }
})();

// Process toggle: the process section is collapsed by default. The banner
// (or the side nav "Process" link, or a /page#process link) opens it.
(function initProcessToggle() {
  function setup() {
    const banner = document.querySelector('.process-banner');
    const content = document.getElementById('process-content');
    if (!banner || !content) return;
    const label = banner.querySelector('.process-banner-label');
    const navLink = document.querySelector('.side-nav-section-link[href="#process"]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function setOpen(open) {
      content.hidden = !open;
      banner.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Hide process' : 'Show process';
      // Side nav "Process" link only shows while the process is expanded
      if (navLink) navLink.hidden = !open;
      if (open && !reduceMotion) {
        // restart the fade-in each time it opens
        content.classList.remove('is-revealing');
        void content.offsetWidth;
        content.classList.add('is-revealing');
      }
    }

    window.openProcess = function () {
      if (content.hidden) setOpen(true);
    };

    banner.addEventListener('click', () => {
      const opening = content.hidden;
      setOpen(opening);
      window.dispatchEvent(new Event('scroll')); // refresh side nav highlight
      const top = banner.getBoundingClientRect().top;
      if (opening && top > window.innerHeight * 0.4) {
        // Banner is low on screen: bring it near the top so the process is in view
        window.scrollBy({ top: top - 96, behavior: reduceMotion ? 'auto' : 'smooth' });
      } else if (!opening && top < 0) {
        banner.scrollIntoView({ block: 'center' });
      }
    });

    if (window.location.hash === '#process') setOpen(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
