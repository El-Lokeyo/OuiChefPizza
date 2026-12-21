// Oui Chef Pizza - Menu Page Renderer
// Renders the regular menu from menu.js data

(function() {
  'use strict';

  // Category configuration
  const CATEGORIES = [
    { id: 'pizzas', label: 'Pizzas', icon: '🍕' },
    { id: 'pasta', label: 'Pasta', icon: '🍝' },
    { id: 'sandwiches', label: 'Sandwiches', icon: '🥪' },
    { id: 'wings', label: 'Wings', icon: '🍗' },
    { id: 'sides', label: 'Sides & Specials', icon: '🍟' },
    { id: 'desserts', label: 'Desserts', icon: '🍰' }
  ];

  // Current active category
  let activeCategory = 'pizzas';

  // ============================================
  // Render Functions
  // ============================================
  function renderCategoryNav() {
    const nav = document.getElementById('category-nav');
    if (!nav) return;

    const list = nav.querySelector('.category-list');
    if (!list) return;

    CATEGORIES.forEach(cat => {
      const link = document.createElement('a');
      link.className = 'category-btn' + (cat.id === activeCategory ? ' active' : '');
      link.href = `#panel-${cat.id}`;
      link.setAttribute('data-category', cat.id);
      if (cat.id === activeCategory) link.setAttribute('aria-current', 'true');
      link.innerHTML = `<span aria-hidden="true">${cat.icon}</span> ${cat.label}`;

      link.addEventListener('click', (e) => {
        e.preventDefault();
        scrollToCategory(cat.id);
      });

      list.appendChild(link);
    });
  }

  // Height of the fixed header plus the sticky category bar, so a section lands just below them
  function stickyOffset() {
    const header = document.querySelector('.header');
    const nav = document.getElementById('category-nav');
    return (header?.offsetHeight || 0) + (nav?.offsetHeight || 0);
  }

  function scrollToCategory(categoryId) {
    const section = document.getElementById(`panel-${categoryId}`);
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY - stickyOffset() + 1;
    window.scrollTo({ top, behavior: 'smooth' });
    history.replaceState(null, '', `#panel-${categoryId}`);
    setActive(categoryId);
  }

  function setActive(categoryId) {
    if (categoryId === activeCategory) return;
    activeCategory = categoryId;
    document.querySelectorAll('.category-btn').forEach(btn => {
      const isActive = btn.dataset.category === categoryId;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'true');
        // Keep the highlighted pill visible when the bar scrolls sideways on phones
        const list = btn.parentElement;
        list.scrollTo({ left: btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2, behavior: 'smooth' });
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  // Highlight the category whose section is currently under the sticky bar
  function updateActiveOnScroll() {
    const line = stickyOffset() + 8;
    let current = CATEGORIES[0].id;
    for (const cat of CATEGORIES) {
      const section = document.getElementById(`panel-${cat.id}`);
      if (section && section.getBoundingClientRect().top <= line) current = cat.id;
    }
    // At the very bottom, the last short section may never reach the bar
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = CATEGORIES[CATEGORIES.length - 1].id;
    }
    setActive(current);
  }

  function renderMenuSection(category) {
    const data = window.MENU_DATA?.[category.id];
    if (!data) return '';

    let html = `<section id="panel-${category.id}" class="menu-section">`;

    // Section title with tax note - Italian tricolor alternating colors
    const tricolorColors = ['var(--italian-green-bright)', 'var(--italian-white)', 'var(--italian-red-bright)'];
    const colorIndex = CATEGORIES.findIndex(c => c.id === category.id);
    const headingColor = tricolorColors[colorIndex % 3];

    html += `
      <header class="menu-section-title" style="--section-heading-color: ${headingColor};">
        <h2>${escapeHtml(data.title)}</h2>
        <span class="menu-tax-note">${escapeHtml(data.taxNote)}</span>
      </header>
    `;

    // Render based on category type
    switch (category.id) {
      case 'pizzas':
      case 'sandwiches':
      case 'wings':
      case 'desserts':
        html += renderItemGrid(data.items);
        break;

      case 'pasta':
        html += renderPastaBuilder(data);
        break;

      case 'sides':
        html += renderSimpleItemGrid(data.items);
        if (data.note) {
          html += `<p class="menu-note" style="margin-top: var(--space-md); font-size: 0.875rem; color: var(--color-cream-muted);">${data.note}</p>`;
        }
        break;
    }

    html += `</section>`;
    return html;
  }

  function renderItemGrid(items) {
    if (!items || !items.length) return '';

    let html = '<div class="menu-grid">';
    items.forEach(item => {
      html += `
        <article class="menu-item${item.image ? ' has-image' : ''}">
          ${item.image ? `<img class="menu-item-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy">` : ''}
          <header class="menu-item-header">
            <h3 class="menu-item-name">${escapeHtml(item.name)}</h3>
            <span class="menu-item-price">$${formatPrice(item.price)}</span>
          </header>
          <p class="menu-item-description">${escapeHtml(item.description)}</p>
          ${item.flavors ? `<ul class="flavor-options">${item.flavors.map(f => `
            <li class="flavor-option"><span class="flavor-icon" aria-hidden="true">${escapeHtml(f.icon)}</span><span class="flavor-name">${escapeHtml(f.name)}</span><span class="flavor-note">${escapeHtml(f.note)}</span></li>`).join('')}
          </ul>` : ''}
        </article>
      `;
    });
    html += '</div>';
    return html;
  }

  function renderSimpleItemGrid(items) {
    if (!items || !items.length) return '';

    let html = '<div class="menu-grid">';
    items.forEach(item => {
      html += `
        <article class="menu-item${item.image ? ' has-image' : ''}">
          ${item.image ? `<img class="menu-item-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy">` : ''}
          <header class="menu-item-header">
            <h3 class="menu-item-name">${escapeHtml(item.name)}</h3>
            <span class="menu-item-price">$${formatPrice(item.price)}</span>
          </header>
        </article>
      `;
    });
    html += '</div>';
    return html;
  }

  function renderPastaBuilder(data) {
    let html = `
      <div class="pasta-builder">
        <h3 class="pasta-builder-title">${escapeHtml(data.description)}</h3>
        <div class="pasta-options">
    `;

    // Pasta choices
    html += `
      <div class="pasta-option-group">
        <span class="pasta-option-label">Choose a pasta</span>
          ${data.images?.pastas ? `<img class="pasta-option-image" src="${escapeHtml(data.images.pastas)}" alt="" loading="lazy">` : ''}
        <div class="pasta-option-tags">
          ${data.pastas.map(p => `<span class="pasta-tag">${escapeHtml(p)}</span>`).join('')}
        </div>
      </div>
    `;

    // Sauce choices
    html += `
      <div class="pasta-option-group">
        <span class="pasta-option-label">Choose a sauce</span>
          ${data.images?.sauces ? `<img class="pasta-option-image" src="${escapeHtml(data.images.sauces)}" alt="" loading="lazy">` : ''}
        <div class="pasta-option-tags">
          ${data.sauces.map(s => `<span class="pasta-tag">${escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
    `;

    // Extra toppings
    if (data.toppings && data.toppings.length) {
      html += `
        <div class="pasta-option-group">
          <span class="pasta-option-label">Extra toppings</span>
          ${data.images?.toppings ? `<img class="pasta-option-image" src="${escapeHtml(data.images.toppings)}" alt="" loading="lazy">` : ''}
          <div class="pasta-option-tags">
            ${data.toppings.map(t => `
              <span class="pasta-tag extra">${escapeHtml(t.name)} +$${formatPrice(t.price)}</span>
            `).join('')}
          </div>
        </div>
      `;
    }

    html += `
        </div>
      </div>
    `;
    return html;
  }

  function renderAllSections() {
    const container = document.getElementById('menu-content');
    if (!container) return;

    let html = '';
    CATEGORIES.forEach(cat => {
      html += renderMenuSection(cat);
    });
    container.innerHTML = html;
  }

  // ============================================
  // Utility Functions
  // ============================================
  function escapeHtml(text) {
    if (text === null || text === undefined) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatPrice(price) {
    if (price === null || price === undefined) return '';
    const n = Number(price);
    return n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  }

  // ============================================
  // Initialize
  // ============================================
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Check if we're on the menu page
    if (!document.getElementById('category-nav') || !document.getElementById('menu-content')) {
      return;
    }

    // Wait for MENU_DATA to be available
    if (!window.MENU_DATA) {
      console.error('MENU_DATA not loaded. Ensure menu.js loads before menu-page.js');
      return;
    }

    renderCategoryNav();
    renderAllSections();

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { updateActiveOnScroll(); ticking = false; });
    }, { passive: true });

    // Opening menu.html#panel-pasta lands on that section
    const fromHash = location.hash.replace('#panel-', '');
    if (CATEGORIES.some(c => c.id === fromHash)) {
      window.addEventListener('load', () => scrollToCategory(fromHash));
    }
  }

  init();

  // Export for testing
  window.MenuPage = {
    renderCategoryNav,
    renderMenuSection,
    scrollToCategory,
    CATEGORIES
  };
})();