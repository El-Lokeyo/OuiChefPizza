// Oui Chef Pizza - Main JavaScript
// Shared functionality across all pages

(function() {
  'use strict';

  // ============================================
  // Mobile Navigation
  // ============================================
  function initMobileNav() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuBtn || !mobileNav || !mobileOverlay) return;

    function openNav() {
      menuBtn.setAttribute('aria-expanded', 'true');
      mobileNav.classList.add('open');
      mobileOverlay.classList.add('visible');
      document.body.style.overflow = 'hidden';
      // Focus first link for accessibility
      const firstLink = mobileNav.querySelector('.mobile-nav-link');
      if (firstLink) firstLink.focus();
    }

    function closeNav() {
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileOverlay.classList.remove('visible');
      document.body.style.overflow = '';
    }

    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      if (isOpen) closeNav(); else openNav();
    });

    mobileOverlay.addEventListener('click', closeNav);

    mobileLinks.forEach(link => {
      link.addEventListener('click', closeNav);
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeNav();
        menuBtn.focus();
      }
    });

    // Handle resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && mobileNav.classList.contains('open')) {
        closeNav();
      }
    });
  }

  // ============================================
  // Active Navigation Link Highlighting
  // ============================================
  function initActiveNav() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      const linkPath = href.split('/').pop();
      if (linkPath === currentPath ||
          (currentPath === '' && linkPath === 'index.html') ||
          (currentPath === 'index.html' && linkPath === 'index.html')) {
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });

          // Focus target for accessibility
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  // ============================================
  // Sticky Call Button (Mobile)
  // ============================================
  function initStickyCall() {
    const stickyCall = document.querySelector('.sticky-call');
    if (!stickyCall) return;

    // Show/hide based on scroll position on mobile
    let lastScroll = 0;
    const header = document.querySelector('.header');
    const headerHeight = header?.offsetHeight || 70;

    function toggleStickyCall() {
      const scrollY = window.scrollY;
      const isMobile = window.innerWidth < 768;

      if (isMobile && scrollY > headerHeight) {
        stickyCall.style.display = 'block';
        stickyCall.style.animation = 'slideUp 0.3s ease';
      } else {
        stickyCall.style.display = 'none';
      }
      lastScroll = scrollY;
    }

    // Add animation keyframes dynamically
    if (!document.getElementById('sticky-call-anim')) {
      const style = document.createElement('style');
      style.id = 'sticky-call-anim';
      style.textContent = `
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `;
      document.head.appendChild(style);
    }

    window.addEventListener('scroll', toggleStickyCall, { passive: true });
    window.addEventListener('resize', toggleStickyCall);
    toggleStickyCall(); // Initial check
  }

  // ============================================
  // Image Placeholder Handling
  // ============================================
  function initImagePlaceholders() {
    // Check for real images and swap placeholders
    document.querySelectorAll('.image-placeholder').forEach(placeholder => {
      const img = placeholder.querySelector('img');
      if (img) {
        img.addEventListener('load', () => {
          placeholder.classList.add('has-image');
        });
        img.addEventListener('error', () => {
          // Keep placeholder visible if image fails
          img.style.display = 'none';
        });

        // If image is already cached
        if (img.complete) {
          if (img.naturalWidth > 0) {
            placeholder.classList.add('has-image');
          }
        }
      }
    });
  }

  // ============================================
  // Lazy Load Images
  // ============================================
  function initLazyLoad() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
              img.removeAttribute('data-src');
            }
            if (img.dataset.srcset) {
              img.srcset = img.dataset.srcset;
              img.removeAttribute('data-srcset');
            }
            observer.unobserve(img);
          }
        });
      }, {
        rootMargin: '50px 0px',
        threshold: 0.01
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
      });
    } else {
      // Fallback for browsers without IntersectionObserver
      document.querySelectorAll('img[data-src]').forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }
  }

  // ============================================
  // Scroll Reveal Animations
  // ============================================
  function initScrollReveal() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      // Make all reveal elements visible immediately
      document.querySelectorAll('.reveal-ready').forEach(el => {
        el.classList.add('is-visible');
      });
      return;
    }

    if (!('IntersectionObserver' in window)) {
      // Fallback: make all visible
      document.querySelectorAll('.reveal-ready').forEach(el => {
        el.classList.add('is-visible');
      });
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    });

    // Observe all reveal-ready elements
    document.querySelectorAll('.reveal-ready').forEach(el => {
      revealObserver.observe(el);
    });
  }

  // ============================================
  // Initialize All
  // ============================================
  function init() {
    // Wait for DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    initMobileNav();
    initActiveNav();
    initSmoothScroll();
    initStickyCall();
    initImagePlaceholders();
    initLazyLoad();
    initScrollReveal();
  }

  init();

  // Export for testing
  window.OuiChefPizza = {
    initMobileNav,
    initActiveNav,
    initSmoothScroll,
    initStickyCall,
    initImagePlaceholders,
    initLazyLoad
  };
})();