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

    const list = document.createElement('div');
    list.className = 'category-list';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', 'Menu categories');

    CATEGORIES.forEach((cat, index) => {
      const btn = document.createElement('button');
      btn.className = 'category-btn' + (cat.id === activeCategory ? ' active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', cat.id === activeCategory);
      btn.setAttribute('aria-controls', `panel-${cat.id}`);
      btn.setAttribute('id', `tab-${cat.id}`);
      btn.setAttribute('data-category', cat.id);
      btn.innerHTML = `<span aria-hidden="true">${cat.icon}</span> ${cat.label}`;

      btn.addEventListener('click', () => switchCategory(cat.id));

      // Keyboard navigation for tabs
      btn.addEventListener('keydown', (e) => {
        let newIndex = index;
        if (e.key === 'ArrowRight') newIndex = (index + 1) % CATEGORIES.length;
        else if (e.key === 'ArrowLeft') newIndex = (index - 1 + CATEGORIES.length) % CATEGORIES.length;
        else if (e.key === 'Home') newIndex = 0;
        else if (e.key === 'End') newIndex = CATEGORIES.length - 1;
        else return;

        e.preventDefault();
        const newCat = CATEGORIES[newIndex];
        switchCategory(newCat.id);
        document.getElementById(`tab-${newCat.id}`)?.focus();
      });

      list.appendChild(btn);
    });

    nav.appendChild(list);
  }

  function switchCategory(categoryId) {
    activeCategory = categoryId;

    // Update button states
    document.querySelectorAll('.category-btn').forEach(btn => {
      const isActive = btn.dataset.category === categoryId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });

    // Update panel visibility
    document.querySelectorAll('.menu-section').forEach(section => {
      const isActive = section.id === `panel-${categoryId}`;
      section.classList.toggle('hidden', !isActive);
      section.setAttribute('aria-hidden', !isActive);
    });

    // Scroll to top of menu content on mobile
    if (window.innerWidth < 768) {
      const menuContent = document.querySelector('.menu-content');
      if (menuContent) {
        menuContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function renderMenuSection(category) {
    const data = window.MENU_DATA?.[category.id];
    if (!data) return '';

    let html = `<section id="panel-${category.id}" class="menu-section${category.id !== activeCategory ? ' hidden' : ''}" role="tabpanel" aria-labelledby="tab-${category.id}" aria-hidden="${category.id !== activeCategory}">`;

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
  }

  init();

  // Export for testing
  window.MenuPage = {
    renderCategoryNav,
    renderMenuSection,
    switchCategory,
    CATEGORIES
  };
})();