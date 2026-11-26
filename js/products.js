/**
 * products.js - ChalkoTEX Products Section Logic
 * Handles: Isotope filtering, WOW animations, Lightbox init
 */

(function() {
  'use strict';

  /**
   * Initialize Isotope filtering for products grid
   */
  function initProductsFilter() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    // Check if Isotope is available
    if (typeof Isotope === 'undefined') {
      console.warn('Isotope not loaded - filters disabled');
      return;
    }

    const iso = new Isotope(grid, {
      itemSelector: '.portfolio-item',
      layoutMode: 'fitRows',
      transitionDuration: '0.4s',
      stagger: 30
    });

    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const filter = this.getAttribute('data-filter');

        // Update active state
        filterButtons.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');

        // Apply filter
        iso.arrange({ filter: filter });
      });
    });

    // Re-layout on images loaded (for proper masonry)
    imagesLoaded(grid).on('progress', () => {
      iso.layout();
    });
  }

  /**
   * Initialize WOW.js animations
   */
  function initWOW() {
    if (typeof WOW === 'undefined') {
      console.warn('WOW.js not loaded - animations disabled');
      return;
    }

    new WOW({
      boxClass: 'wow',
      animateClass: 'animated',
      offset: 100,
      mobile: true,
      live: true
    }).init();
  }

  /**
   * Initialize Lightbox2
   */
  function initLightbox() {
    if (typeof lightbox === 'undefined') {
      console.warn('Lightbox2 not loaded - gallery disabled');
      return;
    }

    lightbox.option({
      'resizeDuration': 200,
      'wrapAround': true,
      'albumLabel': 'Imagen %1 de %2',
      'fadeDuration': 300,
      'imageFadeDuration': 300
    });
  }

  /**
   * Lazy load optimization - add loading="lazy" to images
   * (already in HTML, but this ensures it works)
   */
  function initLazyLoad() {
    if ('loading' in HTMLImageElement.prototype) {
      // Native lazy loading supported
      const lazyImages = document.querySelectorAll('.product-image[loading="lazy"]');
      lazyImages.forEach(img => {
        img.addEventListener('load', function() {
          this.classList.add('loaded');
        });
      });
    } else {
      // Fallback: load all images
      const lazyImages = document.querySelectorAll('.product-image[loading="lazy"]');
      lazyImages.forEach(img => img.removeAttribute('loading'));
    }
  }

  /**
   * Smooth scroll for anchor links
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  /**
   * Keyboard navigation enhancement for filter buttons
   */
  function initFilterKeyboardNav() {
    const filterContainer = document.querySelector('.product-filters');
    if (!filterContainer) return;

    filterContainer.addEventListener('keydown', function(e) {
      const buttons = Array.from(this.querySelectorAll('.filter-btn'));
      const currentIndex = buttons.findIndex(btn => btn === document.activeElement);

      if (currentIndex === -1) return;

      let nextIndex = currentIndex;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        nextIndex = (currentIndex + 1) % buttons.length;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = buttons.length - 1;
      } else {
        return;
      }

      e.preventDefault();
      buttons[nextIndex].focus();
      buttons[nextIndex].click();
    });
  }

  /**
   * Track product interactions (analytics placeholder)
   */
  function initProductTracking() {
    document.querySelectorAll('.product-card .btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productName = productCard?.querySelector('.product-title')?.textContent?.trim();
        const action = this.textContent.includes('Ver detalle') ? 'detail' : 'inquiry';

        // Analytics event placeholder
        console.log(`[Analytics] Product interaction: ${action} - ${productName}`);

        // If using gtag/dataLayer, uncomment:
        // if (typeof gtag !== 'undefined') {
        //   gtag('event', 'product_interaction', {
        //     product_name: productName,
        //     action: action
        //   });
        // }
      });
    });
  }

  /**
   * Initialize all products functionality
   */
  function init() {
    // Wait for DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    initWOW();
    initLightbox();
    initProductsFilter();
    initLazyLoad();
    initSmoothScroll();
    initFilterKeyboardNav();
    initProductTracking();

    // Trigger initial Isotope layout after everything loads
    window.addEventListener('load', () => {
      const grid = document.getElementById('productsGrid');
      if (grid && typeof Isotope !== 'undefined') {
        const iso = Isotope.data(grid);
        if (iso) iso.layout();
      }
    });
  }

  init();

})();