/* ==========================================================================
   TAAVA Architecture Studio — Application Script
   Vanilla JS (Zero Dependencies, GitHub Pages Ready, Zero Console Errors)
   ========================================================================== */

const initApp = () => {
  'use strict';

  /**
   * 12 Portfolio Projects from WORK PORTFOLIO-TAAVA.pdf
   * Uses relative ./assets/... paths for reliable GitHub Pages loading.
   */
  const PROJECTS = [
    {
      id: 1,
      code: '01',
      title: 'Residential Elevation Design',
      displayCategory: 'Elevation Design / Residential',
      filters: ['elevation', 'residential'],
      enquiryType: 'Elevation',
      description:
        'Contemporary residential facade concepts balancing bold cantilevered planes, glass glazing, warm timber soffits, integrated linear lighting, and landscaped terrace boundaries.',
      images: [
        './assets/elevation-res-1.jpg',
        './assets/elevation-res-2.jpg'
      ]
    },
    {
      id: 2,
      code: '02',
      title: 'Shivaleela Arcade (Commercial Elevation Design)',
      displayCategory: 'Elevation Design / Commercial',
      filters: ['elevation', 'commercial'],
      enquiryType: 'Elevation',
      description:
        'Modern commercial arcade facade featuring illuminated vertical signage, sculptural concrete framing, recessed glazing, accessible entrance ramp, perforated curved arch screen over the stairwell, and warm architectural lighting.',
      images: [
        './assets/shivaleela-arcade-1.jpg',
        './assets/shivaleela-arcade-2.jpg'
      ]
    },
    {
      id: 3,
      code: '03',
      title: 'Club Vintage',
      displayCategory: 'Commercial / Interiors',
      filters: ['commercial'],
      enquiryType: 'Interior',
      description:
        'Industrial-vintage commercial lounge and dining interior combining exposed brick archways, dark walnut paneling, fluted accent panels, motorsport-inspired wall art, cognac leather and navy seating, warm pendant/sconce lighting, and bold geometric flooring.',
      images: [
        './assets/club-vintage.jpg'
      ]
    },
    {
      id: 4,
      code: '04',
      title: 'Commercial Hospitality Suite',
      displayCategory: 'Commercial / Interiors',
      filters: ['commercial'],
      enquiryType: 'Interior',
      description:
        'Minimalist contemporary hotel/suite interiors with custom fluted wood joinery, warm cove lighting, textured headboard wall panels, integrated beverage console, lounge seating nook, and dark stone flooring.',
      images: [
        './assets/commercial-suite-1.jpg',
        './assets/commercial-suite-2.jpg'
      ]
    },
    {
      id: 5,
      code: '05',
      title: 'Residential Living & Pooja Space',
      displayCategory: 'Residential / Interiors',
      filters: ['residential'],
      enquiryType: 'Interior',
      description:
        'Calm living room interior featuring a floating fluted TV console, vertical display shelving, warm wood finishes, diffused cove lighting, and a dedicated backlit framed pooja niche.',
      images: [
        './assets/res-living-pooja.jpg',
        './assets/res-living-2.jpg'
      ]
    },
    {
      id: 6,
      code: '06',
      title: 'Contemporary Residential Bedrooms',
      displayCategory: 'Residential / Interiors',
      filters: ['residential'],
      enquiryType: 'Interior',
      description:
        'Tailored master and guest bedrooms pairing wood paneling, textured stone/marble feature walls, botanical mural accent wall, custom wardrobes, and soft ambient ceiling lighting.',
      images: [
        './assets/res-bedroom-1.jpg',
        './assets/res-bedroom-2.jpg'
      ]
    },
    {
      id: 7,
      code: '07',
      title: 'Modern Kitchen, Dining & Staircase',
      displayCategory: 'Residential / Interiors',
      filters: ['residential'],
      enquiryType: 'Interior',
      description:
        'Open-plan dining and modular kitchen anchored by a floating-tread staircase with glass balustrade, sage green backsplash and accent cabinetry, cantilevered breakfast counter, and dark veined stone flooring.',
      images: [
        './assets/res-kitchen-1.jpg',
        './assets/res-kitchen-2.jpg'
      ]
    },
    {
      id: 8,
      code: '08',
      title: 'Bespoke Theme Bedrooms & Vanity',
      displayCategory: 'Residential / Interiors',
      filters: ['residential'],
      enquiryType: 'Interior',
      description:
        'Customized private suites including a curved floral-ceiling bedroom, traditional patterned accent bedroom, modern grey-and-white study/gaming bedroom with ribbed ceiling detail, and an organic diamond-mirror powder vanity.',
      images: [
        './assets/res-suite-1.jpg',
        './assets/res-suite-2.jpg',
        './assets/res-vanity.jpg',
        './assets/res-study-bedroom.jpg'
      ]
    },
    {
      id: 9,
      code: '09',
      title: 'Lounge, Wellness Nook, Courtyard & Bath',
      displayCategory: 'Residential / Interiors / Landscape',
      filters: ['residential'],
      enquiryType: 'Landscape',
      description:
        'Pitched timber-ceiling lounge, sculptural arched-niche wellness/spa treatment room, semi-open landscaped courtyard with patterned steel pergola and stepping stones, and a marble-and-emerald contemporary shower suite.',
      images: [
        './assets/res-lounge.jpg',
        './assets/res-wellness.jpg',
        './assets/res-courtyard.jpg',
        './assets/res-bath.jpg'
      ]
    },
    {
      id: 10,
      code: '10',
      title: 'On-Site Executed Residential Interiors — Bedrooms',
      displayCategory: 'On-Site Execution / Residential',
      filters: ['onsite', 'residential'],
      enquiryType: 'Interior',
      description:
        'Realized site photography showcasing arched blush-toned headboard niche, fluted glass wardrobe sliding shutters with warm internal LED lighting, and ribbed plaster wall relief above a floating bedside console.',
      images: [
        './assets/onsite-res-bed-1.jpg',
        './assets/onsite-res-bed-2.jpg',
        './assets/onsite-res-bed-3.jpg'
      ]
    },
    {
      id: 11,
      code: '11',
      title: 'On-Site Executed Residential Interiors — Living & Kitchen',
      displayCategory: 'On-Site Execution / Residential',
      filters: ['onsite', 'residential'],
      enquiryType: 'Interior',
      description:
        'Completed site photographs featuring custom pooja/storage unit with fluted glass tall shutters, softly rounded arched kitchen pass-through opening, curved corner display niches, and layered warm lighting.',
      images: [
        './assets/onsite-res-living-1.jpg',
        './assets/onsite-res-living-2.jpg',
        './assets/onsite-res-living-3.jpg'
      ]
    },
    {
      id: 12,
      code: '12',
      title: 'On-Site Executed Commercial Office',
      displayCategory: 'On-Site Execution / Commercial',
      filters: ['onsite', 'commercial'],
      enquiryType: 'Interior',
      description:
        'Completed commercial workspace reception featuring a backlit curved teal glass accent arch, curved beige waiting sofa, olive-green suspended reception desk, and modern linear pendant lighting.',
      images: [
        './assets/onsite-commercial-office.jpg',
        './assets/onsite-commercial-office-2.jpg'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     DOM References
     ------------------------------------------------------------------------ */
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isHoverDevice =
    window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const isTouchDevice =
    'ontouchstart' in window ||
    (navigator && navigator.maxTouchPoints > 0) ||
    window.innerWidth <= 768 ||
    (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches);

  const sitePreloader = document.getElementById('sitePreloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPercent = document.getElementById('preloaderPercent');
  const scrollProgress = document.getElementById('scrollProgress');

  const cursorFxLayer = document.getElementById('cursorFxLayer');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  const siteHeader = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const heroShowcase = document.getElementById('heroShowcase');
  const founderParallax = document.getElementById('founderParallax');

  const projectsGrid = document.getElementById('projectsGrid');
  const filterTabs = document.getElementById('filterTabs');
  const filterGlide = document.getElementById('filterGlide');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const worksVisibleCount = document.getElementById('worksVisibleCount');

  // Modal Elements
  const projectModal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalStage = document.getElementById('modalStage');
  const modalMainImg = document.getElementById('modalMainImg');
  const modalFallbackPath = document.getElementById('modalFallbackPath');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');
  const modalThumbs = document.getElementById('modalThumbs');
  const modalNumber = document.getElementById('modalNumber');
  const modalCats = document.getElementById('modalCats');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalCategoryText = document.getElementById('modalCategoryText');
  const modalPlateCounter = document.getElementById('modalPlateCounter');
  const modalEnquireBtn = document.getElementById('modalEnquireBtn');
  const openLightboxBtn = document.getElementById('openLightboxBtn');

  // Lightbox Elements
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  // Hero Slider Elements
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDotBtns = document.querySelectorAll('.hero-dot-btn');
  const heroPlateIndex = document.getElementById('heroPlateIndex');

  // Form Elements
  const enquiryForm = document.getElementById('enquiryForm');
  const projectTypeSelect = document.getElementById('projectType');
  const projectMessageInput = document.getElementById('projectMessage');
  const submitBtn = document.getElementById('submitBtn');
  const submitBtnText = document.getElementById('submitBtnText');
  const formStatus = document.getElementById('formStatus');

  let activeProject = null;
  let activeImageIndex = 0;
  let heroIndex = 0;
  let heroTimer = null;
  let lenis = null;
  let filterTimeout = null;
  let modalSwitchTimer = null;
  let lightboxSwitchTimer = null;

  /* ------------------------------------------------------------------------
     1. Architectural Preloader & Hero Choreography
     ------------------------------------------------------------------------ */
  const finishPreloader = () => {
    document.body.classList.remove('is-preloading');
    if (sitePreloader) {
      sitePreloader.classList.add('is-done');
    }
    requestAnimationFrame(() => {
      document.body.classList.add('hero-ready');
    });
  };

  if (prefersReducedMotion || !sitePreloader) {
    finishPreloader();
  } else {
    const startTime = performance.now();
    const duration = 760;

    const tickPreloader = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const pct = Math.round(eased * 100);

      if (preloaderBar) {
        preloaderBar.style.transform = `scaleX(${eased.toFixed(4)})`;
      }
      if (preloaderPercent) {
        preloaderPercent.textContent = `${String(pct).padStart(3, '0')}%`;
      }

      if (progress < 1) {
        requestAnimationFrame(tickPreloader);
      } else {
        setTimeout(finishPreloader, 120);
      }
    };

    requestAnimationFrame(tickPreloader);
  }

  /* ------------------------------------------------------------------------
     2. Smooth Momentum Scrolling (Lenis with Native Fallback)
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && typeof window.Lenis === 'function') {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95
    });
    document.documentElement.classList.add('lenis');

    const rafLoop = (time) => {
      lenis.raf(time);
      requestAnimationFrame(rafLoop);
    };
    requestAnimationFrame(rafLoop);
  }

  const scrollToTarget = (selector) => {
    const el = selector === '#top' ? document.body : document.querySelector(selector);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(selector === '#top' ? 0 : el, { offset: selector === '#top' ? 0 : -10 });
    } else {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const targetEl = href === '#top' ? document.body : document.querySelector(href);
      if (!targetEl) return;
      e.preventDefault();
      scrollToTarget(href);
    });
  });

  /* ------------------------------------------------------------------------
     3. Custom Magnetic Dual-Element Cursor (Desktop Hover Only)
     ------------------------------------------------------------------------ */
  if (isHoverDevice && !isTouchDevice && !prefersReducedMotion && cursorDot && cursorRing) {
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;

    const renderCursor = () => {
      dotX += (mouseX - dotX) * 0.48;
      dotY += (mouseY - dotY) * 0.48;
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      cursorDot.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;
      cursorRing.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;

      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    document.addEventListener(
      'mousemove',
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!document.body.classList.contains('cursor-visible')) {
          document.body.classList.add('cursor-visible');
        }
      },
      { passive: true }
    );

    let holdTimer = null;
    let releaseTimer = null;
    let isPressing = false;
    let isLongHold = false;

    const spawnQuickClickFx = (x, y) => {
      if (!cursorFxLayer) return;

      const ripple = document.createElement('span');
      ripple.className = 'cursor-click-ripple';
      ripple.style.setProperty('--cx', `${x}px`);
      ripple.style.setProperty('--cy', `${y}px`);

      const tagline = document.createElement('span');
      tagline.className = 'cursor-click-tagline';
      tagline.textContent = 'architecture rooted in balance';
      tagline.style.setProperty('--cx', `${x}px`);
      tagline.style.setProperty('--cy', `${y}px`);

      cursorFxLayer.appendChild(ripple);
      cursorFxLayer.appendChild(tagline);

      const cleanNode = (node, fallbackMs) => {
        let removed = false;
        const remove = () => {
          if (removed) return;
          removed = true;
          node.remove();
        };
        node.addEventListener('animationend', remove, { once: true });
        setTimeout(remove, fallbackMs);
      };

      cleanNode(ripple, 750);
      cleanNode(tagline, 1000);
    };

    const releaseCursorHold = (triggerQuickClick, x, y) => {
      if (!isPressing) return;
      isPressing = false;
      clearTimeout(holdTimer);

      if (isLongHold) {
        isLongHold = false;
        document.body.classList.remove('cursor-holding');
        document.body.classList.add('cursor-hold-release');
        clearTimeout(releaseTimer);
        releaseTimer = setTimeout(() => {
          document.body.classList.remove('cursor-hold-release');
        }, 440);
      } else if (triggerQuickClick) {
        spawnQuickClickFx(x, y);
      }
    };

    document.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      isPressing = true;
      isLongHold = false;
      clearTimeout(holdTimer);
      clearTimeout(releaseTimer);
      document.body.classList.remove('cursor-hold-release');
      if (!document.body.classList.contains('cursor-visible')) {
        document.body.classList.add('cursor-visible');
      }

      holdTimer = setTimeout(() => {
        if (!isPressing) return;
        isLongHold = true;
        document.body.classList.add('cursor-holding');
      }, 250);
    });

    document.addEventListener('mouseup', (e) => {
      if (e.button !== 0) return;
      releaseCursorHold(true, e.clientX, e.clientY);
    });

    document.addEventListener('mouseleave', () => {
      releaseCursorHold(false, mouseX, mouseY);
      document.body.classList.remove('cursor-visible', 'cursor-hover', 'cursor-card', 'cursor-on-logo');
    });

    window.addEventListener('blur', () => {
      releaseCursorHold(false, mouseX, mouseY);
      document.body.classList.remove('cursor-visible', 'cursor-hover', 'cursor-card', 'cursor-on-logo');
    });

    document.addEventListener('mouseover', (e) => {
      if (e.target.closest('.logo-masthead')) {
        document.body.classList.add('cursor-on-logo');
        document.body.classList.remove('cursor-hover', 'cursor-card');
        return;
      }
      document.body.classList.remove('cursor-on-logo');

      const card = e.target.closest('.project-card');
      const customLabelTarget = e.target.closest('[data-cursor]');
      const interactive = e.target.closest('a, button, [role="button"], input, select, textarea');

      if (card) {
        document.body.classList.add('cursor-card');
        document.body.classList.remove('cursor-hover');
        if (cursorLabel) cursorLabel.textContent = 'VIEW';
      } else if (customLabelTarget) {
        document.body.classList.add('cursor-card');
        document.body.classList.remove('cursor-hover');
        if (cursorLabel) cursorLabel.textContent = customLabelTarget.getAttribute('data-cursor') || 'VIEW';
      } else if (interactive) {
        document.body.classList.add('cursor-hover');
        document.body.classList.remove('cursor-card');
      }
    });

    document.addEventListener('mouseout', (e) => {
      const related = e.relatedTarget;
      if (!related) {
        document.body.classList.remove('cursor-hover', 'cursor-card', 'cursor-on-logo');
        return;
      }
      if (!related.closest('.logo-masthead')) {
        document.body.classList.remove('cursor-on-logo');
      }
      if (!related.closest('.project-card, [data-cursor]')) {
        document.body.classList.remove('cursor-card');
      }
      if (!related.closest('a, button, [role="button"], input, select, textarea')) {
        document.body.classList.remove('cursor-hover');
      }
    });

    // Subtle magnetic pull on primary hero/header CTA targets
    document.querySelectorAll('.magnetic-target').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        el.style.transform = `translate3d(${relX.toFixed(1)}px, ${relY.toFixed(1)}px, 0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Sticky Header, Scroll Progress Bar, ScrollSpy & Parallax
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const spySections = ['work', 'studio', 'services', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scrollRafPending = false;

  const updateScrollEffects = () => {
    scrollRafPending = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', scrollY > 40);
    }

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    // ScrollSpy highlighting on desktop navigation links
    let currentSectionId = '';
    const spyOffset = window.innerHeight * 0.35;
    spySections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= spyOffset && rect.bottom > 100) {
        currentSectionId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      const target = link.getAttribute('href') === `#${currentSectionId}`;
      link.classList.toggle('active', target);
    });

    // GPU-accelerated parallax depth (disabled if reduced motion)
    if (!prefersReducedMotion) {
      if (heroShowcase && scrollY < window.innerHeight * 1.2) {
        const heroOffset = Math.min(48, scrollY * 0.08);
        heroShowcase.style.transform = `translate3d(0, ${heroOffset.toFixed(2)}px, 0)`;
      }

      if (founderParallax && window.innerWidth > 960) {
        const studioSec = document.getElementById('studio');
        if (studioSec) {
          const rect = studioSec.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const centerDelta = (rect.top + rect.height * 0.5 - window.innerHeight * 0.5) / window.innerHeight;
            const parallaxY = Math.max(-34, Math.min(34, centerDelta * -42));
            founderParallax.style.transform = `translate3d(0, ${parallaxY.toFixed(2)}px, 0)`;
          }
        }
      } else if (founderParallax) {
        founderParallax.style.transform = '';
      }
    }
  };

  const requestScrollUpdate = () => {
    if (!scrollRafPending) {
      scrollRafPending = true;
      requestAnimationFrame(updateScrollEffects);
    }
  };

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateScrollEffects();

  /* ------------------------------------------------------------------------
     5. Mobile Off-Canvas Drawer (Synchronized with inline fallback)
     ------------------------------------------------------------------------ */
  const isDrawerOpen = () =>
    Boolean(
      mobileDrawer &&
        (mobileDrawer.classList.contains('menu-open') ||
          mobileDrawer.classList.contains('is-open') ||
          mobileDrawer.classList.contains('active'))
    );

  const setDrawerOpen = (isOpen) => {
    if (typeof window.__taavaSetMenuOpen === 'function') {
      window.__taavaSetMenuOpen(isOpen);
    } else if (mobileDrawer && mobileBackdrop && mobileToggle) {
      ['menu-open', 'is-open', 'active'].forEach((cls) => {
        mobileDrawer.classList.toggle(cls, isOpen);
        mobileBackdrop.classList.toggle(cls, isOpen);
      });
      mobileToggle.classList.toggle('active', isOpen);
      document.body.classList.toggle('drawer-open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    }
    if (lenis) {
      if (isOpen) lenis.stop();
      else lenis.start();
    }
  };

  window.addEventListener('taava:menu-toggle', (ev) => {
    if (!lenis || !ev || !ev.detail) return;
    if (ev.detail.open) lenis.stop();
    else lenis.start();
  });

  if (!window.__taavaMobileMenuBound && (!mobileToggle || mobileToggle.dataset.menuBound !== '1')) {
    let lastMenuTouch = 0;
    const handleToggleTap = (e) => {
      if (e.type === 'touchend') {
        lastMenuTouch = Date.now();
        e.preventDefault();
      } else if (Date.now() - lastMenuTouch < 450) {
        return;
      }
      e.stopPropagation();
      setDrawerOpen(!isDrawerOpen());
    };

    if (mobileToggle) {
      mobileToggle.dataset.menuBound = '1';
      mobileToggle.addEventListener('touchend', handleToggleTap, { passive: false });
      mobileToggle.addEventListener('click', handleToggleTap);
    }
    if (drawerClose) {
      drawerClose.addEventListener('click', () => setDrawerOpen(false));
    }
    if (mobileBackdrop) {
      mobileBackdrop.addEventListener('click', () => setDrawerOpen(false));
    }
    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
    document.querySelectorAll('.drawer-footer a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
    document.addEventListener('click', (e) => {
      if (!isDrawerOpen()) return;
      if (mobileDrawer && mobileDrawer.contains(e.target)) return;
      if (mobileToggle && mobileToggle.contains(e.target)) return;
      setDrawerOpen(false);
    });
    window.__taavaMobileMenuBound = true;
  }

  /* ------------------------------------------------------------------------
     6. Hero Preview Slideshow
     ------------------------------------------------------------------------ */
  const showHeroSlide = (index) => {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === heroIndex);
    });
    heroDotBtns.forEach((dot, i) => {
      dot.classList.toggle('is-active', i === heroIndex);
    });
    if (heroPlateIndex) {
      heroPlateIndex.textContent = `0${heroIndex + 1} / 0${heroSlides.length}`;
    }
  };

  const startHeroRotation = () => {
    if (heroSlides.length <= 1) return;
    clearInterval(heroTimer);
    heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 4600);
  };

  heroDotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.getAttribute('data-goto'));
      showHeroSlide(target);
      startHeroRotation();
    });
  });

  heroSlides.forEach((slide) => {
    const img = slide.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
      });
    }
  });

  if (heroShowcase) {
    heroShowcase.addEventListener('click', () => {
      const heroProjectIds = [1, 2, 3, 12];
      openProjectModal(heroProjectIds[heroIndex] || 1);
    });
  }

  startHeroRotation();

  /* ------------------------------------------------------------------------
     7. Render Projects Grid, Sliding Filter Tabs & Animated Filtering
     ------------------------------------------------------------------------ */
  const updateFilterCounts = () => {
    const counts = {
      all: PROJECTS.length,
      commercial: PROJECTS.filter((p) => p.filters.includes('commercial')).length,
      residential: PROJECTS.filter((p) => p.filters.includes('residential')).length,
      elevation: PROJECTS.filter((p) => p.filters.includes('elevation')).length,
      onsite: PROJECTS.filter((p) => p.filters.includes('onsite')).length
    };

    Object.entries(counts).forEach(([key, count]) => {
      const badge = document.querySelector(`[data-count="${key}"]`);
      if (badge) {
        badge.textContent = count < 10 ? `0${count}` : String(count);
      }
    });
  };

  const updateFilterGlide = (activeBtn) => {
    if (!filterGlide || !filterTabs || !activeBtn) return;
    const tabsRect = filterTabs.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const offsetX = btnRect.left - tabsRect.left;
    filterGlide.style.width = `${btnRect.width}px`;
    filterGlide.style.transform = `translate3d(${offsetX.toFixed(2)}px, 0, 0)`;
  };

  const renderProjects = () => {
    if (!projectsGrid) return;
    const fragment = document.createDocumentFragment();

    PROJECTS.forEach((project, idx) => {
      const card = document.createElement('article');
      card.className = 'project-card reveal';
      card.style.transitionDelay = `${(idx % 3) * 0.06}s`;
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View ${project.title} gallery`);
      card.dataset.id = String(project.id);
      card.dataset.filters = project.filters.join(' ');

      const primaryImg = project.images[0];
      const plateLabel = project.images.length === 1 ? '01 Plate' : `0${project.images.length} Plates`;
      const categoryChips = project.displayCategory
        .split('/')
        .map((cat) => `<span class="cat-chip">${cat.trim()}</span>`)
        .join('');

      card.innerHTML = `
        <div class="project-thumb-wrap">
          <div class="project-overlay-badges">
            <span class="index-badge">${project.code}</span>
            <span class="plate-badge">${plateLabel}</span>
          </div>
          <div class="reveal-media" style="width: 100%; height: 100%;">
            <img
              src="${primaryImg}"
              alt="${project.title} — TAAVA Architecture"
              class="project-thumb"
              loading="lazy"
            />
          </div>
          <div class="project-scrim" aria-hidden="true">
            <div class="project-scrim-inner">
              <span class="mono-label">${project.displayCategory}</span>
            </div>
            <span class="mono-label project-scrim-inner">Open Gallery ↗</span>
          </div>
          <div class="image-fallback" aria-hidden="true">
            <span class="mono-label">${project.title}</span>
            <span class="fallback-code">${primaryImg}</span>
          </div>
        </div>
        <div class="project-body">
          <div>
            <div class="project-cats">${categoryChips}</div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-desc">${project.description}</p>
          </div>
          <div class="project-card-footer">
            <span>View Project Plates</span>
            <span class="project-arrow" aria-hidden="true">↗</span>
          </div>
        </div>
      `;

      const img = card.querySelector('.project-thumb');
      const thumbWrap = card.querySelector('.project-thumb-wrap');
      if (img && thumbWrap) {
        img.addEventListener('error', () => {
          thumbWrap.classList.add('thumb-missing');
        });
      }

      card.addEventListener('click', () => openProjectModal(project.id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(project.id);
        }
      });

      fragment.appendChild(card);
    });

    projectsGrid.appendChild(fragment);
  };

  const applyFilter = (filterKey) => {
    const cards = Array.from(document.querySelectorAll('.project-card'));
    let visibleCount = 0;

    filterBtns.forEach((btn) => {
      const isActive = btn.dataset.filter === filterKey;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      if (isActive) updateFilterGlide(btn);
    });

    clearTimeout(filterTimeout);

    if (prefersReducedMotion) {
      cards.forEach((card) => {
        const filters = (card.dataset.filters || '').split(' ');
        const matches = filterKey === 'all' || filters.includes(filterKey);
        card.classList.toggle('is-hidden', !matches);
        card.classList.add('is-visible');
        if (matches) visibleCount += 1;
      });
      if (worksVisibleCount) {
        worksVisibleCount.textContent = `Showing ${visibleCount} of ${PROJECTS.length} works`;
      }
      return;
    }

    // Smooth fade/scale transition out -> layout update -> fade/scale in
    cards.forEach((card) => {
      if (!card.classList.contains('is-hidden')) {
        card.classList.add('is-filtering-out');
      }
    });

    filterTimeout = setTimeout(() => {
      const incoming = [];
      cards.forEach((card) => {
        const filters = (card.dataset.filters || '').split(' ');
        const matches = filterKey === 'all' || filters.includes(filterKey);
        card.classList.remove('is-filtering-out');

        if (matches) {
          visibleCount += 1;
          card.classList.remove('is-hidden');
          card.classList.add('is-visible', 'is-filtering-in');
          const media = card.querySelector('.reveal-media');
          if (media) media.classList.add('is-visible');
          incoming.push(card);
        } else {
          card.classList.add('is-hidden');
          card.classList.remove('is-filtering-in');
        }
      });

      if (worksVisibleCount) {
        worksVisibleCount.textContent = `Showing ${visibleCount} of ${PROJECTS.length} works`;
      }

      requestAnimationFrame(() => {
        incoming.forEach((card, i) => {
          card.style.transitionDelay = `${(i % 6) * 0.04}s`;
          card.classList.remove('is-filtering-in');
          setTimeout(() => {
            card.style.transitionDelay = '';
          }, 480);
        });
      });
    }, 200);
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
    });
  });

  renderProjects();
  updateFilterCounts();

  const initialActiveFilter = document.querySelector('.filter-btn.is-active');
  if (initialActiveFilter) {
    requestAnimationFrame(() => updateFilterGlide(initialActiveFilter));
    window.addEventListener('resize', () => {
      const current = document.querySelector('.filter-btn.is-active');
      if (current) updateFilterGlide(current);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const current = document.querySelector('.filter-btn.is-active');
        if (current) updateFilterGlide(current);
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Project Detail Modal & Full-Screen Lightbox (with Image Crossfade)
     ------------------------------------------------------------------------ */
  const swapImageWithCrossfade = (imgEl, newSrc, newAlt, timerRefSetter) => {
    if (!imgEl) return;
    if (prefersReducedMotion || !imgEl.getAttribute('src')) {
      imgEl.src = newSrc;
      imgEl.alt = newAlt;
      return;
    }

    imgEl.classList.add('is-switching');
    const timer = setTimeout(() => {
      imgEl.src = newSrc;
      imgEl.alt = newAlt;
      requestAnimationFrame(() => {
        imgEl.classList.remove('is-switching');
      });
    }, 140);
    timerRefSetter(timer);
  };

  const renderModalImage = (immediate = false) => {
    if (!activeProject || !modalMainImg || !modalStage) return;
    const total = activeProject.images.length;
    const currentSrc = activeProject.images[activeImageIndex];
    const altText = `${activeProject.title} — Plate ${activeImageIndex + 1}`;

    modalStage.classList.remove('thumb-missing');
    if (modalFallbackPath) {
      modalFallbackPath.textContent = currentSrc;
    }

    clearTimeout(modalSwitchTimer);
    if (immediate) {
      modalMainImg.classList.remove('is-switching');
      modalMainImg.src = currentSrc;
      modalMainImg.alt = altText;
    } else {
      swapImageWithCrossfade(modalMainImg, currentSrc, altText, (t) => {
        modalSwitchTimer = t;
      });
    }

    if (modalPlateCounter) {
      modalPlateCounter.textContent = `${activeImageIndex + 1} / ${total}`;
    }

    const showNav = total > 1;
    if (modalPrev) modalPrev.style.display = showNav ? 'grid' : 'none';
    if (modalNext) modalNext.style.display = showNav ? 'grid' : 'none';

    const thumbButtons = modalThumbs ? modalThumbs.querySelectorAll('.modal-thumb-btn') : [];
    thumbButtons.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeImageIndex);
    });

    if (lightboxOverlay && lightboxOverlay.classList.contains('is-open')) {
      syncLightbox(immediate);
    }
  };

  if (modalMainImg && modalStage) {
    modalMainImg.addEventListener('error', () => {
      modalStage.classList.add('thumb-missing');
    });
  }

  const openProjectModal = (projectId) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !projectModal) return;

    activeProject = project;
    activeImageIndex = 0;

    if (modalNumber) modalNumber.textContent = `WORK ${project.code}`;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.description;
    if (modalCategoryText) modalCategoryText.textContent = project.displayCategory;

    if (modalCats) {
      modalCats.innerHTML = project.displayCategory
        .split('/')
        .map((cat) => `<span class="cat-chip">${cat.trim()}</span>`)
        .join('');
    }

    if (modalThumbs) {
      modalThumbs.innerHTML = '';
      if (project.images.length > 1) {
        modalThumbs.style.display = 'flex';
        project.images.forEach((src, index) => {
          const thumbBtn = document.createElement('button');
          thumbBtn.type = 'button';
          thumbBtn.className = `modal-thumb-btn${index === 0 ? ' is-active' : ''}`;
          thumbBtn.setAttribute('aria-label', `View plate ${index + 1}`);
          thumbBtn.innerHTML = `<img src="${src}" alt="" />`;
          thumbBtn.addEventListener('click', () => {
            if (activeImageIndex !== index) {
              activeImageIndex = index;
              renderModalImage(false);
            }
          });
          modalThumbs.appendChild(thumbBtn);
        });
      } else {
        modalThumbs.style.display = 'none';
      }
    }

    renderModalImage(true);

    projectModal.classList.add('is-open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenis) lenis.stop();
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('is-open');
    projectModal.setAttribute('aria-hidden', 'true');
    if (!lightboxOverlay || !lightboxOverlay.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
      if (lenis) lenis.start();
    }
  };

  const stepImage = (delta) => {
    if (!activeProject) return;
    const total = activeProject.images.length;
    if (total <= 1) return;
    activeImageIndex = (activeImageIndex + delta + total) % total;
    renderModalImage(false);
  };

  if (modalPrev) modalPrev.addEventListener('click', () => stepImage(-1));
  if (modalNext) modalNext.addEventListener('click', () => stepImage(1));
  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  // Fullscreen Lightbox Controls
  const syncLightbox = (immediate = false) => {
    if (!activeProject || !lightboxImg) return;
    const total = activeProject.images.length;
    const newSrc = activeProject.images[activeImageIndex];
    const newAlt = `${activeProject.title} — Plate ${activeImageIndex + 1}`;

    clearTimeout(lightboxSwitchTimer);
    if (immediate) {
      lightboxImg.classList.remove('is-switching');
      lightboxImg.src = newSrc;
      lightboxImg.alt = newAlt;
    } else {
      swapImageWithCrossfade(lightboxImg, newSrc, newAlt, (t) => {
        lightboxSwitchTimer = t;
      });
    }

    if (lightboxTitle) lightboxTitle.textContent = activeProject.title;
    if (lightboxCounter) lightboxCounter.textContent = `${activeImageIndex + 1} / ${total}`;
    const showNav = total > 1;
    if (lightboxPrev) lightboxPrev.style.display = showNav ? 'grid' : 'none';
    if (lightboxNext) lightboxNext.style.display = showNav ? 'grid' : 'none';
  };

  const openLightbox = () => {
    if (!activeProject || !lightboxOverlay) return;
    syncLightbox(true);
    lightboxOverlay.classList.add('is-open');
    lightboxOverlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenis) lenis.stop();
  };

  const closeLightbox = () => {
    if (!lightboxOverlay) return;
    lightboxOverlay.classList.remove('is-open');
    lightboxOverlay.setAttribute('aria-hidden', 'true');
    if (!projectModal || !projectModal.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
      if (lenis) lenis.start();
    }
  };

  if (openLightboxBtn) openLightboxBtn.addEventListener('click', openLightbox);
  if (modalMainImg) modalMainImg.addEventListener('click', openLightbox);
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepImage(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepImage(1));

  // Keyboard Accessibility (Esc, Left/Right Arrows)
  document.addEventListener('keydown', (e) => {
    const lightboxOpen = lightboxOverlay && lightboxOverlay.classList.contains('is-open');
    const modalOpen = projectModal && projectModal.classList.contains('is-open');

    if (e.key === 'Escape') {
      if (lightboxOpen) {
        closeLightbox();
      } else if (modalOpen) {
        closeProjectModal();
      } else if (isDrawerOpen()) {
        setDrawerOpen(false);
      }
      return;
    }

    if (lightboxOpen || modalOpen) {
      if (e.key === 'ArrowLeft') stepImage(-1);
      if (e.key === 'ArrowRight') stepImage(1);
    }
  });

  // Modal Enquire CTA pre-fills Contact Form
  if (modalEnquireBtn) {
    modalEnquireBtn.addEventListener('click', () => {
      if (activeProject) {
        if (projectTypeSelect) {
          projectTypeSelect.value = activeProject.enquiryType || 'Architecture';
        }
        if (projectMessageInput) {
          projectMessageInput.value = `Hello TAAVA team, I would like to enquire about a project inspired by "${activeProject.title}".`;
        }
      }
      closeProjectModal();
      setTimeout(() => scrollToTarget('#contact'), 220);
    });
  }

  // Services rows pre-fill Contact Form
  document.querySelectorAll('.service-enquire').forEach((link) => {
    link.addEventListener('click', () => {
      const discipline = link.getAttribute('data-prefill');
      if (discipline && projectTypeSelect) {
        projectTypeSelect.value = discipline;
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. IntersectionObserver Scroll Reveals (Media Wipes, Typography, Dividers)
     ------------------------------------------------------------------------ */
  const revealTargets = document.querySelectorAll('.reveal, .reveal-media, .service-row');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('project-card') && entry.target.style.transitionDelay) {
              setTimeout(() => {
                entry.target.style.transitionDelay = '';
              }, 850);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    revealTargets.forEach((node) => revealObserver.observe(node));
  } else {
    revealTargets.forEach((node) => node.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     10. Web3Forms Contact Enquiry Handler
     ------------------------------------------------------------------------ */
  const setFormStatus = (type, message) => {
    if (!formStatus) return;
    formStatus.className = `form-status is-visible ${type === 'success' ? 'is-success' : 'is-error'}`;
    formStatus.textContent = message;
  };

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
      }

      const formData = new FormData(enquiryForm);
      const accessKey = String(formData.get('access_key') || '').trim();

      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        setFormStatus(
          'error',
          'Web3Forms access_key placeholder detected. Please replace YOUR_WEB3FORMS_ACCESS_KEY in index.html or contact Ar. Akshata V directly via WhatsApp (+91 8762543032) or taava.one18@gmail.com.'
        );
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.textContent = 'Sending...';

      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(Object.fromEntries(formData.entries()))
        });

        const result = await response.json();
        if (response.ok && result.success) {
          setFormStatus(
            'success',
            'Thank you. Your project brief has been received by TAAVA. Ar. Akshata V will respond shortly.'
          );
          enquiryForm.reset();
        } else {
          setFormStatus(
            'error',
            result.message || 'Unable to submit enquiry right now. Please message us on WhatsApp (+91 8762543032).'
          );
        }
      } catch (_err) {
        setFormStatus(
          'error',
          'Network error while submitting form. Please email taava.one18@gmail.com or call +91 8762543032.'
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = 'Send Enquiry';
      }
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
